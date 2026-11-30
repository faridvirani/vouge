"""Durable, read-only Slack thread input for Vouge's registered blocker messages."""

from contextlib import contextmanager
from decimal import Decimal
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request


# Existing journals use 0 for incomplete and 1 for a fully paginated scan.
THREAD_MISSING = -1


class RateLimited(RuntimeError):
    def __init__(self, retry_after=60):
        super().__init__("Slack thread reads are rate limited")
        try:
            self.retry_after = max(1, int(retry_after))
        except (ValueError, TypeError, OverflowError):
            self.retry_after = 60


def _schema(db):
    # executescript() and the connection context manager can commit a caller's
    # open claim transaction. Keep the reply journal on the same connection.
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_reply_threads (
        channel TEXT NOT NULL, parent TEXT NOT NULL, issue TEXT NOT NULL,
        watermark TEXT NOT NULL, page_from TEXT NOT NULL, page_high TEXT NOT NULL,
        cursor TEXT NOT NULL DEFAULT '', covered INTEGER NOT NULL DEFAULT 0,
        last_page_at REAL NOT NULL DEFAULT 0, read_after REAL NOT NULL DEFAULT 0,
        PRIMARY KEY(channel,parent))""")
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_reply_messages (
        channel TEXT NOT NULL, parent TEXT NOT NULL, ts TEXT NOT NULL, actor TEXT NOT NULL,
        body TEXT NOT NULL, files TEXT NOT NULL, PRIMARY KEY(channel,parent,ts))""")
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_reply_acks (
        channel TEXT NOT NULL, parent TEXT NOT NULL, ts TEXT NOT NULL,
        PRIMARY KEY(channel,parent,ts))""")
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_reply_read_limit (
        method TEXT PRIMARY KEY, retry_at REAL NOT NULL)""")
    db.execute("CREATE TABLE IF NOT EXISTS vouge_reply_backfills (name TEXT PRIMARY KEY)")
    backfill = ("member_user_token_replies_v1",)
    if not db.execute("SELECT 1 FROM vouge_reply_backfills WHERE name=?", backfill).fetchone():
        # The previous reader advanced past member messages bearing an app_id.
        # Replay those histories once. Exact message IDs and acks survive the
        # rewind, as do Slack's read limits and pending notification receipts.
        with _atomic(db):
            first = db.execute("INSERT OR IGNORE INTO vouge_reply_backfills VALUES (?)", backfill)
            if first.rowcount == 1:
                db.execute("""UPDATE vouge_reply_threads SET watermark=parent,page_from=parent,
                    page_high=parent,cursor='',covered=0,last_page_at=0""")


@contextmanager
def _atomic(db):
    db.execute("SAVEPOINT vouge_reply_page")
    try:
        yield
    except BaseException:
        db.execute("ROLLBACK TO vouge_reply_page")
        raise
    finally:
        db.execute("RELEASE vouge_reply_page")


def _timestamp(value):
    return isinstance(value, str) and bool(re.fullmatch(r"[0-9]{1,16}\.[0-9]{1,12}", value))


def _register(db, issue, channel, parent):
    if not (re.fullmatch(r"TEC-[1-9][0-9]*", issue) and re.fullmatch(r"[CG][A-Z0-9]+", channel)
            and _timestamp(parent)):
        raise ValueError("Invalid Vouge ticket or Slack thread identity")
    _schema(db)
    with _atomic(db):
        db.execute("""INSERT OR IGNORE INTO vouge_reply_threads
            (channel,parent,issue,watermark,page_from,page_high) VALUES(?,?,?,?,?,?)""",
                   (channel, parent, issue, parent, parent, parent))
        registered = db.execute("SELECT issue FROM vouge_reply_threads WHERE channel=? AND parent=?",
                                (channel, parent)).fetchone()[0]
        if issue != registered:
            raise ValueError("Slack thread already belongs to another ticket")


def _state(db, channel, parent):
    return db.execute("""SELECT watermark,page_from,page_high,cursor,covered,last_page_at,read_after FROM vouge_reply_threads
        WHERE channel=? AND parent=?""", (channel, parent)).fetchone()


def _fetch(token, fields):
    query = urllib.parse.urlencode(fields)
    request = urllib.request.Request("https://slack.com/api/conversations.replies?" + query)
    request.add_unredirected_header("Authorization", "Bearer " + token)
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        if error.code == 429:
            raise RateLimited(error.headers.get("Retry-After", "60")) from None
        return {"ok": False, "error": f"http_{error.code}"}


def _members(user_ids):
    if isinstance(user_ids, dict):
        if set(user_ids) != {"amir", "farid"}:
            raise ValueError("Expected configured Amir and Farid member IDs")
        user_ids = user_ids.values()
    if isinstance(user_ids, str):
        raise ValueError("Expected two configured Slack member IDs")
    members = set(user_ids)
    if len(members) != 2 or not all(isinstance(member, str) and re.fullmatch(r"[UW][A-Z0-9]+", member)
                                   for member in members):
        raise ValueError("Expected two distinct configured Slack member IDs")
    return members


def _human_reply(message, members):
    # Slack can attribute a user-token message to both the author and an app.
    # Authenticate the member and reject bot authorship independently of app_id.
    if (message.get("type") != "message" or message.get("user") not in members
            or message.get("subtype") not in (None, "", "file_share", "thread_broadcast")
            or message.get("bot_id") or message.get("bot_profile") is not None or message.get("hidden")):
        return None
    body = message.get("text") or ""
    if not isinstance(body, str):
        return None
    body = re.sub(r"^\s*Decision:\s*", "", body, count=1, flags=re.I)
    files = [{key: item[key] for key in ("id", "name", "title", "mimetype")
              if isinstance(item.get(key), str)}
             for item in message.get("files") or [] if isinstance(item, dict) and item.get("id")]
    if not body.strip() and not files:
        return None
    return message["user"], body, json.dumps(files, ensure_ascii=False)


def _defer_root(db, issue, channel, parent, state, at, code):
    persistent = {"thread_not_found", "channel_not_found", "not_in_channel", "missing_scope",
                  "invalid_auth", "account_inactive", "token_revoked", "http_403", "http_404"}
    with _atomic(db):
        if _state(db, channel, parent) == state:
            coverage = THREAD_MISSING if code == "thread_not_found" else 0
            db.execute("UPDATE vouge_reply_threads SET covered=?,read_after=? WHERE channel=? AND parent=?",
                       (coverage, at + (3600 if code in persistent else 60), channel, parent))
    print(f"Vouge Slack replies deferred for {issue}: {code if code in persistent else 'read failed'}", flush=True)
    return False


def scan(db, issue, channel, parent_ts, reader_token, user_ids, *, post_event=None,
         now=None, max_pages=1, fetch=None):
    """Scan a trusted root, commit each page, and return True on full coverage.

    The caller establishes that the root is a delivered blocker for this issue.
    post_event(db, channel, parent_ts, message) can reconcile known bot events
    in the page transaction; it must make no network calls or independent commits.
    """
    members = _members(user_ids)
    _register(db, issue, channel, parent_ts)
    at = time.time() if now is None else now
    limit = db.execute("SELECT retry_at FROM vouge_reply_read_limit WHERE method='replies'").fetchone()
    if limit and limit[0] > at:
        return False
    for _ in range(min(max_pages, 10)):
        state = _state(db, channel, parent_ts)
        watermark, page_from, high, cursor, _, _, read_after = state
        if read_after > at:
            return False
        fields = {"channel": channel, "ts": parent_ts, "oldest": page_from, "limit": 15}
        if cursor:
            fields["cursor"] = cursor
        try:
            response = (fetch or _fetch)(reader_token, fields)
            if response.get("error") == "ratelimited":
                raise RateLimited(response.get("retry_after", 60))
        except RateLimited as error:
            # Slack's method limit applies across this workspace's threads.
            retry_at = (time.time() if now is None else now) + error.retry_after
            with _atomic(db):
                db.execute("""INSERT INTO vouge_reply_read_limit VALUES('replies',?)
                    ON CONFLICT(method) DO UPDATE SET retry_at=MAX(retry_at,excluded.retry_at)""", (retry_at,))
            return False
        except (OSError, RuntimeError, ValueError):
            return _defer_root(db, issue, channel, parent_ts, state, at, "read_failed")
        if response.get("error") == "invalid_cursor" and cursor:
            with _atomic(db):
                db.execute("""UPDATE vouge_reply_threads SET page_from=watermark,page_high=watermark,
                    cursor='',covered=0,read_after=0 WHERE channel=? AND parent=? AND cursor=?""",
                           (channel, parent_ts, cursor))
            return False
        if not response.get("ok") or not isinstance(response.get("messages"), list):
            return _defer_root(db, issue, channel, parent_ts, state, at, response.get("error"))

        next_cursor = (response.get("response_metadata") or {}).get("next_cursor") or ""
        with _atomic(db):
            if _state(db, channel, parent_ts) != state:
                return False  # Another scan advanced or rewound this thread.
            for message in response["messages"]:
                stamp = message.get("ts")
                if not _timestamp(stamp) or message.get("channel", channel) != channel:
                    continue
                root = stamp == parent_ts
                if not root and (message.get("thread_ts") != parent_ts or Decimal(stamp) <= Decimal(parent_ts)):
                    continue
                if post_event is not None:
                    post_event(db, channel, parent_ts, message)
                if Decimal(stamp) > Decimal(high):
                    high = stamp
                reply = None if root else _human_reply(message, members)
                if reply:
                    db.execute("INSERT OR IGNORE INTO vouge_reply_messages VALUES(?,?,?,?,?,?)",
                               (channel, parent_ts, stamp, *reply))
            more = bool(next_cursor or response.get("has_more"))
            if next_cursor and next_cursor == cursor:
                raise RuntimeError("Slack repeated its replies cursor")
            if more and not next_cursor:
                if Decimal(high) <= Decimal(page_from):
                    raise RuntimeError("Slack returned an incomplete replies page without progress")
                page_from = high  # Slack time-based pages are oldest-first.
            if not more:
                watermark = page_from = high
            read_at = time.time() if now is None else now
            db.execute("""UPDATE vouge_reply_threads SET watermark=?,page_from=?,page_high=?,cursor=?,covered=?,last_page_at=?,read_after=0
                WHERE channel=? AND parent=?""", (watermark, page_from, high, next_cursor, int(not more),
                                                  read_at, channel, parent_ts))
        if not more:
            return True
    return False


def pending(db, issue, roots=None):
    """Return an ordered, immutable-by-identity batch across the scoped threads."""
    _schema(db)
    scope = set(roots) if roots is not None else None
    threads = db.execute("""SELECT channel,parent,covered,read_after,watermark FROM vouge_reply_threads
        WHERE issue=?""", (issue,)).fetchall()
    registered = {(channel, parent) for channel, parent, *_ in threads}
    if scope is not None and not scope.issubset(registered):
        return []  # A root still awaits its first read.
    batch = []
    has_live_thread = False
    for channel, parent, coverage, read_after, watermark in threads:
        if scope is not None and (channel, parent) not in scope:
            continue
        if coverage == 1 and not read_after:
            has_live_thread = True
        elif coverage != THREAD_MISSING:
            return []  # A retry deadline does not establish complete coverage.
        rows = db.execute("""SELECT m.ts,m.actor,m.body,m.files FROM vouge_reply_messages m
            LEFT JOIN vouge_reply_acks a USING(channel,parent,ts)
            WHERE m.channel=? AND m.parent=? AND a.ts IS NULL""", (channel, parent))
        for stamp, actor, body, files in rows:
            if coverage == THREAD_MISSING and Decimal(stamp) > Decimal(watermark):
                # The deleted alias contained a reply on an unfinished page.
                # Its incomplete conversation cannot safely authorize a claim.
                return []
            batch.append(dict(channel=channel, parent_ts=parent, ts=stamp, user=actor, text=body,
                              files=json.loads(files)))
    if not has_live_thread:
        return []
    return sorted(batch, key=lambda row: (Decimal(row["ts"]), row["channel"], row["parent_ts"]))


def ack(db, issue, batch):
    """Ack the exact selected rows inside the caller's durable claim transaction."""
    _schema(db)
    for row in batch:
        db.execute("""INSERT OR IGNORE INTO vouge_reply_acks
            SELECT m.channel,m.parent,m.ts FROM vouge_reply_messages m JOIN vouge_reply_threads t USING(channel,parent)
            WHERE t.issue=? AND m.channel=? AND m.parent=? AND m.ts=?""",
                   (issue, row["channel"], row["parent_ts"], row["ts"]))


def merge_input(saved, new):
    """Carry undelivered claim input forward with any newly consumed Slack replies."""
    if not saved or not new:
        return new if new else saved
    earlier, current = json.loads(saved), json.loads(new)
    messages = {(row["channel"], row["parent_ts"], row["ts"]): row
                for batch in (earlier, current) for row in batch["replies"]}
    ordered = sorted(messages.values(), key=lambda row: (Decimal(row["ts"]), row["channel"], row["parent_ts"]))
    return json.dumps({"episode": current["episode"], "replies": ordered}, ensure_ascii=False)


def skip_consumed_decision(db, issue, channel, parent_ts, ts):
    """Tombstone only a legacy Decision reply for which actual consumption was verified."""
    if not _timestamp(ts) or not _timestamp(parent_ts) or Decimal(ts) <= Decimal(parent_ts):
        raise ValueError("Invalid historical Slack reply timestamp")
    _register(db, issue, channel, parent_ts)
    with _atomic(db):
        db.execute("INSERT OR IGNORE INTO vouge_reply_acks VALUES(?,?,?)", (channel, parent_ts, ts))


def rewind(db, issue, channel, parent_ts, since_ts):
    """Rescan from just before an ambiguous send while retaining messages and acks."""
    _register(db, issue, channel, parent_ts)
    if not _timestamp(since_ts):
        raise ValueError("Invalid Slack rescan timestamp")
    with _atomic(db):
        watermark = _state(db, channel, parent_ts)[0]
        start = min(Decimal(watermark), max(Decimal(parent_ts), Decimal(since_ts) - Decimal("0.000001")))
        start_text = format(start, "f")
        db.execute("""UPDATE vouge_reply_threads SET watermark=?,page_from=?,page_high=?,cursor='',covered=0
            WHERE channel=? AND parent=?""", (start_text, start_text, start_text, channel, parent_ts))


def prioritize(db, roots):
    """Try the least recently read (channel, parent_ts) first across poll cycles."""
    _schema(db)
    def last_page(root):
        row = db.execute("SELECT last_page_at FROM vouge_reply_threads WHERE channel=? AND parent=?", root).fetchone()
        return row[0] if row else 0
    return sorted(roots, key=last_page)


def last_read(db, issue):
    """Most recent successfully scanned page across this ticket's threads."""
    _schema(db)
    return db.execute("SELECT COALESCE(MAX(last_page_at),0) FROM vouge_reply_threads WHERE issue=?",
                      (issue,)).fetchone()[0]


def covered(db, issue, roots):
    """True when every requested root is registered, readable and fully paged."""
    _schema(db)
    scope = set(roots)
    complete = set(db.execute("""SELECT channel,parent FROM vouge_reply_threads
        WHERE issue=? AND covered=1 AND read_after=0""", (issue,)))
    return bool(scope) and scope.issubset(complete)
