"""Durable blocker conversations for the Vouge Beelink worker."""

import hashlib
import html
import json
import re
import time
from urllib.error import HTTPError

import vouge_replies
from vouge_mock_testing import REPOSITORY


CHANNEL = "C0CG2A72NLD"
TEAM = "T0CGNSY0WSC"
NAME = "Vouge Web Design"
ISSUE = re.compile(r"TEC-[1-9][0-9]*")
TS = re.compile(r"[0-9]+\.[0-9]+")
MEMBER = re.compile(r"[UW][A-Z0-9]+")


def runtime():
    import decision_recovery
    return decision_recovery


def _schema(db):
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_threads (
        issue TEXT PRIMARY KEY, root_event TEXT NOT NULL, answered_root INTEGER NOT NULL DEFAULT 0)""")
    db.execute("""CREATE TABLE IF NOT EXISTS vouge_thread_questions (
        issue TEXT NOT NULL, episode TEXT NOT NULL, event TEXT NOT NULL UNIQUE, body TEXT NOT NULL,
        parent_ts TEXT, state TEXT NOT NULL, attempt_at REAL NOT NULL DEFAULT 0,
        retry_at REAL NOT NULL DEFAULT 0, PRIMARY KEY(issue,episode))""")


def _members(config):
    users = json.loads((config / "decision-users.json").read_text())
    if (not isinstance(users, dict) or set(users) != {"amir", "farid"} or
            not all(isinstance(user, str) and MEMBER.fullmatch(user) for user in users.values())
            or users["amir"] == users["farid"]):
        raise ValueError("Configure distinct Slack member IDs for Amir and Farid")
    return users["amir"], users["farid"]


def _episode(db, issue, updated):
    row = db.execute("""SELECT id FROM ticket_events WHERE issue=? AND repo=?
        AND action='claim_state' AND next_state='blocked' ORDER BY id DESC LIMIT 1""",
        (issue, REPOSITORY)).fetchone()
    if row:
        return f"block-{row[0]}"
    # Older claims may predate the audit trigger. Preserve their first identity
    # even if a reconciliation updates incidental fields on the same claim.
    first = db.execute("""SELECT episode FROM vouge_thread_questions
        WHERE issue=? AND episode NOT LIKE 'notice-%' ORDER BY rowid DESC LIMIT 1""", (issue,)).fetchone()
    return first[0] if first else f"legacy-{updated}"


def root_event(db, issue):
    row = db.execute("SELECT root_event FROM vouge_threads WHERE issue=?", (issue,)).fetchone()
    return row[0] if row else None


def _project_matches(project):
    slack = project.get("slack") or {}
    return (project.get("repository") == REPOSITORY and project.get("linear_project") == "P-TEC-6"
            and project.get("name") == NAME and slack.get("channel_id") == CHANNEL
            and slack.get("workspace_id", TEAM) == TEAM)


def should_poll_fast(db, project):
    if not _project_matches(project):
        return False
    _schema(db)
    return bool(db.execute("""SELECT 1 FROM claims c WHERE c.repo=? AND (c.status='blocked'
        OR (c.status IN ('ready','interrupted','draft','error','claimed') AND EXISTS (
        SELECT 1 FROM vouge_thread_questions q WHERE q.issue=c.issue AND q.episode LIKE 'notice-%')))
        LIMIT 1""", (REPOSITORY,)).fetchone())


def _roots(db, issue):
    # Match the notifier's entire first line and the exact channel. A ticket
    # mentioned in another issue's body never becomes a root for this one.
    prefix = f"[{issue}] {NAME}: "
    return db.execute("""SELECT event, body, delivered FROM outbox
        WHERE channel=? AND substr(body,1,instr(body,char(10))-1) IN (?,?)
        ORDER BY rowid""", (CHANNEL, prefix + "blocked", prefix + "decision requested")).fetchall()


def _question(handoff, users):
    # The runner can retain a previous handoff's decision_question while
    # reporting a new runtime exception. Ask about the exception on this run.
    runtime_failure = handoff.get("blocker_type") == "verification_or_runtime"
    question = "" if runtime_failure else str(handoff.get("decision_question") or "").strip()
    if not question:
        blocker = str(handoff.get("blockers") or handoff.get("summary") or "").strip()
        resume = str(handoff.get("resume_when") or "").strip()
        if blocker and resume:
            question = f"{blocker}\nWhat should I use or change to proceed? The recorded next step is {resume}"
        elif blocker or resume:
            question = f"What should I use or change to proceed with this blocker? {blocker or resume}"
        else:
            question = "Which input or decision should I use to resume this blocked ticket?"
    mentions = " ".join(f"<@{user}>" for user in users)
    return f"{mentions} {html.escape(question[:2400], quote=False)}\nReply in this thread."


def _first_dependency_status(db, issue, episode, handoff):
    if handoff.get("blocker_type") != "dependency" or str(handoff.get("decision_question") or "").strip():
        return None
    attempts, = db.execute("""SELECT count(*) FROM ticket_events WHERE issue=? AND repo=?
        AND action='claim_state' AND next_state='blocked'""", (issue, REPOSITORY)).fetchone()
    prior = db.execute("""SELECT 1 FROM vouge_thread_questions WHERE issue=?
        AND episode<>? AND episode NOT LIKE 'notice-%' LIMIT 1""", (issue, episode)).fetchone()
    if attempts > 1 or prior:
        return None
    reason = str(handoff.get("blockers") or handoff.get("summary") or "").strip()
    resume = str(handoff.get("resume_when") or "").strip()
    details = [html.escape(text[:2400], quote=False) for text in dict.fromkeys([reason, resume]) if text]
    prerequisites = handoff.get("prerequisite_issues")
    if isinstance(prerequisites, list):
        ids = [item for item in prerequisites if isinstance(item, str) and ISSUE.fullmatch(item)]
        if ids:
            details.append("Prerequisites: " + ", ".join(dict.fromkeys(ids)))
    return "\n".join(details) or "Waiting for a prerequisite."


def _register(db, project, issue, episode, handoff, users, enqueue):
    records = _roots(db, issue)
    active = root_event(db, issue)
    status = _first_dependency_status(db, issue, episode, handoff)
    body = status or _question(handoff, users)
    mentions = [f"<@{user}>" for user in users]
    if not active:
        # Keep the existing decision thread as the default. An actual human
        # reply can select the generic blocker thread when both were delivered.
        delivered = [r for r in records if TS.fullmatch(r[2] or "")]
        candidates = delivered or records
        already_tagged = next((r for r in candidates if all(m in r[1] for m in mentions)), None)
        chosen = already_tagged or next(iter(candidates), None)
        if chosen:
            active = chosen[0]
        else:
            active = enqueue(db, project, issue, "blocked", body, handoff.get("pr_url") or "",
                             revision="vouge-thread-" + episode, commit=False)
        db.execute("INSERT INTO vouge_threads(issue,root_event) VALUES (?,?)", (issue, active))
        db.execute("INSERT OR IGNORE INTO recoverable_slack VALUES (?)", (active,))
    registered = db.execute("SELECT state,event FROM vouge_thread_questions WHERE issue=? AND episode=?",
                            (issue, episode)).fetchone()
    if registered:
        if registered[0] == "status" and str(handoff.get("decision_question") or "").strip():
            db.execute("""UPDATE vouge_thread_questions SET state='pending',body=?
                WHERE event=? AND state='status'""", (body + "\nEvent: " + registered[1], registered[1]))
        return
    previous = db.execute("SELECT 1 FROM vouge_thread_questions WHERE issue=?", (issue,)).fetchone()
    # An already-tagged root serves only the particular blocker it represents.
    legacy = db.execute("SELECT event,claim_updated FROM human_decisions WHERE issue=?", (issue,)).fetchone()
    updated, = db.execute("SELECT updated FROM claims WHERE issue=?", (issue,)).fetchone()
    start = db.execute("""SELECT happened_at FROM ticket_events WHERE issue=? AND repo=?
        AND action='claim_state' AND next_state='blocked' ORDER BY id DESC LIMIT 1""",
        (issue, REPOSITORY)).fetchone()
    start = start[0] if start else updated
    tags = [r for r in records if all(m in r[1] for m in mentions)]
    # The shared legacy notifier escaped the question and prefixed the tags.
    question_text = body.removeprefix(" ".join(mentions) + " ").removesuffix("\nReply in this thread.")
    matching_tag = any(
        (legacy and event == legacy[0] and legacy[1] == updated and legacy[1] >= start
         and handoff.get("blocker_type") != "verification_or_runtime"
         and not _legacy_resumed(db, issue, legacy[1]))
        or (TS.fullmatch(stamp or "") and float(stamp) >= start and question_text in text)
        for event, text, stamp in tags)
    state = "pending"
    if not previous:
        matching_notice = not episode.startswith("notice-") or any(
            handoff["blockers"] in record[1] for record in records)
        if not records or (matching_tag and matching_notice):
            state = "root"
        elif not tags and matching_notice:
            state = "adopting"
    if status:
        state = "status"
    elif (records and not matching_tag and handoff.get("blocker_type") == "dependency"
          and not str(handoff.get("decision_question") or "").strip()):
        # The ledger can already show a second blocked run at first startup.
        state = "pending"
    event = hashlib.sha256(f"vouge-followup:{issue}:{episode}".encode()).hexdigest()[:24]
    db.execute("""INSERT INTO vouge_thread_questions(issue,episode,event,body,state)
        VALUES (?,?,?,?,?)""", (issue, episode, event, body + "\nEvent: " + event, state))


def record_notice(db, project, issue, summary, pr, revision, enqueue, *, commit=True):
    """Register a review/recovery question, without changing the claim or sending Slack."""
    if not _project_matches(project) or not ISSUE.fullmatch(issue):
        raise ValueError("Unexpected Vouge blocker notice identity")
    if not db.execute("SELECT 1 FROM claims WHERE repo=? AND issue=?", (REPOSITORY, issue)).fetchone():
        raise ValueError("Vouge blocker notice has no matching claim")
    users = _members(runtime().CONFIG)
    attempt = db.execute("""SELECT max(id) FROM ticket_events WHERE issue=? AND repo=?
        AND action='claim_state' AND next_state IN ('claimed','blocked')""",
        (issue, REPOSITORY)).fetchone()[0]
    signature = json.dumps([issue, attempt, summary, pr, revision], ensure_ascii=False).encode()
    episode = "notice-" + hashlib.sha256(signature).hexdigest()[:24]
    _schema(db)
    _register(db, project, issue, episode, {"blockers": summary, "pr_url": pr}, users, enqueue)
    if commit:
        db.commit()
    return root_event(db, issue)


def _legacy_resumed(db, issue, claim_updated):
    # Only consider the very next blocked -> claimed transition. The action
    # for that attempt must be resume_after_decision, never a later resume.
    first = db.execute("""SELECT id FROM ticket_events WHERE issue=? AND repo=?
        AND action='claim_state' AND previous_state='blocked' AND next_state='claimed'
        AND happened_at>=? ORDER BY id LIMIT 1""", (issue, REPOSITORY, claim_updated)).fetchone()
    if not first:
        return False
    action = db.execute("""SELECT action FROM ticket_events WHERE issue=? AND repo=?
        AND id>? ORDER BY id LIMIT 1""", (issue, REPOSITORY, first[0])).fetchone()
    return bool(action and action[0] == "resume_after_decision")


def _legacy_answer(db, issue, roots):
    row = db.execute("SELECT event,reply_ts,claim_updated FROM human_decisions WHERE issue=?",
                     (issue,)).fetchone()
    if row and row[0] in roots and TS.fullmatch(row[1] or "") and _legacy_resumed(db, issue, row[2]):
        vouge_replies.skip_consumed_decision(db, issue, CHANNEL, roots[row[0]], row[1])
        db.execute("UPDATE vouge_threads SET root_event=?,answered_root=1 WHERE issue=? AND answered_root=0",
                   (row[0], issue))


def _unconsumed(db, issue, scopes):
    batch = vouge_replies.pending(db, issue, scopes)
    if not batch:
        return batch
    # human_decisions retains only the most recent row per ticket. Its old
    # replies also have a durable three-event signature: decision observed,
    # blocked -> claimed transition, then the explicit decision resume. Match
    # the exact Slack timestamp; ordinary intervening replies remain available.
    events = db.execute("""SELECT action,previous_state,next_state,happened_at FROM ticket_events
        WHERE issue=? AND repo=? ORDER BY id""", (issue, REPOSITORY)).fetchall()
    consumed = {observed[3] for observed, claimed, resumed in zip(events, events[1:], events[2:])
                if observed[0] == "decision_reply" and claimed[:3] == ("claim_state", "blocked", "claimed")
                and resumed[0] == "resume_after_decision"}
    if consumed:
        with db:
            for item in batch:
                if float(item["ts"]) in consumed:
                    vouge_replies.skip_consumed_decision(db, issue, CHANNEL, item["parent_ts"], item["ts"])
        batch = vouge_replies.pending(db, issue, scopes)
        # Older ordinary replies inform the next decision. On their own they
        # cannot answer a new blocker raised after the previous decision ran.
        latest_decision = max(consumed)
        if not any(float(item["ts"]) > latest_decision for item in batch):
            return []
    return batch


def _bot_identity(service, token):
    auth = service.slack("auth.test", token, {})
    if auth.get("team_id") != TEAM or not MEMBER.fullmatch(auth.get("user_id") or ""):
        raise ValueError("Vouge Slack bot identity does not match its workspace")
    return auth


def _receipt(db, issue, auth, channel, parent, message):
    if (channel != CHANNEL or message.get("thread_ts") != parent or message.get("ts") == parent
            or not TS.fullmatch(message.get("ts") or "") or
            not ((auth.get("bot_id") and auth["bot_id"] == message.get("bot_id")) or
                 (message.get("user") == auth["user_id"] and message.get("bot_id")))):
        return
    marker = re.search(r"^Event: ([0-9a-f]{24})$", message.get("text") or "", re.M)
    if marker:
        db.execute("""UPDATE vouge_thread_questions SET state='sent'
            WHERE issue=? AND event=? AND parent_ts=? AND state IN ('sending','checking')""",
            (issue, marker[1], parent))


def _send(db, issue, episode, parent, caught_up, service, writer):
    row = db.execute("""SELECT event,body,state,attempt_at,retry_at,parent_ts FROM vouge_thread_questions
        WHERE issue=? AND episode=?""", (issue, episode)).fetchone()
    event, body, state, attempt, retry_at, bound = row
    now = time.time()
    if state not in ("pending", "checking") or now < retry_at:
        return
    if state == "checking" and not caught_up:
        return
    parent = bound or parent
    # CAS plus a committed reservation protects simultaneous polls and restarts.
    with db:
        reserved = db.execute("""UPDATE vouge_thread_questions SET state='sending',attempt_at=?,parent_ts=?
            WHERE event=? AND state=? AND attempt_at=?""", (now, parent, event, state, attempt))
    if reserved.rowcount != 1:
        return
    try:
        data = service.slack("chat.postMessage", writer, dict(channel=CHANNEL, thread_ts=parent,
                            text=body, unfurl_links=False, unfurl_media=False))
        if (data.get("channel") != CHANNEL or not TS.fullmatch(data.get("ts") or "") or
                data["ts"] == parent):
            return  # Ambiguous success; reconcile against the actual parent.
        with db:
            db.execute("UPDATE vouge_thread_questions SET state='sent' WHERE event=?", (event,))
    except HTTPError as exc:
        if exc.code != 429:
            return
        try:
            delay = max(1, int(exc.headers.get("Retry-After", 60)))
        except (TypeError, ValueError):
            delay = 60
        with db:
            db.execute("UPDATE vouge_thread_questions SET state='pending',retry_at=? WHERE event=?",
                       (now + delay, event))
    except RuntimeError as exc:
        # decision_recovery.slack raises this exact prefix for JSON ok=false.
        if str(exc).startswith("Slack rejected chat.postMessage: "):
            with db:
                db.execute("UPDATE vouge_thread_questions SET state='pending',retry_at=? WHERE event=?",
                           (now + 60, event))
            code = str(exc).rsplit(": ", 1)[-1]
            print("Vouge threaded question pending:", issue, code if re.fullmatch(r"[a-z_]+", code) else "rejected", flush=True)
    except (ValueError, OSError):
        pass  # A timeout can follow a successful send. Reconcile before retry.


def _check_uncertain(db, issue, questions, service, writer, reader):
    """Rewind exactly once per uncertain send before searching for the notifier receipt."""
    checking = False
    for episode, state, parent, attempt in questions:
        if state == "sending" and reader and time.time() >= attempt + 60:
            with db:
                changed = db.execute("""UPDATE vouge_thread_questions SET state='checking'
                    WHERE issue=? AND episode=? AND state='sending' AND attempt_at=?""",
                    (issue, episode, attempt))
                if changed.rowcount:
                    vouge_replies.rewind(db, issue, CHANNEL, parent, f"{max(0,attempt - 300):.6f}")
            state = "checking"
        checking |= state == "checking"
    if checking and writer:
        try:
            return _bot_identity(service, writer)
        except (ValueError, OSError, RuntimeError):
            print("Vouge threaded question awaiting Slack bot identity:", issue, flush=True)
    return None


def _poll_threads(db, issue, service, writer, reader, users, *, handoff):
    roots = {event: ts for event, _, ts in _roots(db, issue) if TS.fullmatch(ts or "")}
    if not roots:
        return []
    with db:
        _legacy_answer(db, issue, roots)
    active = root_event(db, issue)
    questions = db.execute("""SELECT episode,state,parent_ts,attempt_at FROM vouge_thread_questions
        WHERE issue=? AND state IN ('pending','adopting','sending','checking') ORDER BY rowid""",
        (issue,)).fetchall()
    if handoff:
        # Defer history reads, migration and uncertain-delivery checks to a regular poll.
        if len(roots) == 1 and active in roots and writer:
            for episode, state, *_ in questions:
                if state == "pending":
                    _send(db, issue, episode, roots[active], False, service, writer)
        return []
    auth = _check_uncertain(db, issue, questions, service, writer, reader)
    disputed = {parent for _, state, parent, _ in questions if state in ("sending", "checking")}
    scopes = [(CHANNEL, stamp) for stamp in roots.values()]
    caught_up = set()

    def receipt(conn, channel, parent_ts, message):
        if auth:
            _receipt(conn, issue, auth, channel, parent_ts, message)

    for _, parent in vouge_replies.prioritize(db, scopes):
        if not reader or (parent in disputed and not auth):
            continue
        if vouge_replies.scan(db, issue, CHANNEL, parent, reader, users, post_event=receipt):
            caught_up.add(parent)
    batch = _unconsumed(db, issue, scopes)
    if batch:
        choice = next((event for event, parent in roots.items() if parent == batch[0]["parent_ts"]), None)
        if choice:
            with db:
                db.execute("""UPDATE vouge_threads SET root_event=?,answered_root=1
                    WHERE issue=? AND answered_root=0""", (choice, issue))
            active = root_event(db, issue)
    for episode, state, sent_parent, _ in questions:
        if state == "adopting" and (batch or vouge_replies.covered(db, issue, scopes)):
            # A reply already present on a historical generic blocker answers
            # that first question. Further blocking episodes still ask afresh.
            with db:
                db.execute("""UPDATE vouge_thread_questions SET state=?
                    WHERE issue=? AND episode=? AND state='adopting'""",
                    ("covered" if batch else "pending", issue, episode))
        if active in roots and writer:
            parent = sent_parent or roots[active]
            _send(db, issue, episode, parent, bool(auth and parent in caught_up), service, writer)
    return batch


def poll(project, db, enqueue, *, question_for=None):
    if not _project_matches(project):
        return {}
    service = runtime()
    config = service.CONFIG
    users = _members(config)
    writer_path, reader_path = config / "slack-token", config / "slack-thread-reader-token"
    writer = writer_path.read_text().strip() if writer_path.is_file() else ""
    reader = reader_path.read_text().strip() if reader_path.is_file() else ""
    _schema(db)
    answers = {}
    rows = db.execute("""SELECT c.issue,c.result,c.updated,c.status FROM claims c WHERE c.repo=?
        AND (? IS NULL OR c.issue=?) AND (c.status='blocked' OR
        (c.status IN ('ready','interrupted','draft','error','claimed') AND EXISTS (
        SELECT 1 FROM vouge_thread_questions q WHERE q.issue=c.issue AND q.episode LIKE 'notice-%')))""",
        (REPOSITORY, question_for, question_for)).fetchall()
    if not question_for:
        rows.sort(key=lambda row: (vouge_replies.last_read(db, row[0]), row[0]))
    for issue, raw, updated, status in rows:
        if not ISSUE.fullmatch(issue):
            continue
        if status == "blocked":
            episode = _episode(db, issue, updated)
            with db:
                _register(db, project, issue, episode, json.loads(raw or "{}"), users, enqueue)
        batch = _poll_threads(db, issue, service, writer, reader, users, handoff=bool(question_for))
        if batch and status == "blocked" and not question_for:
            answers[issue] = json.dumps({"episode": episode, "replies": batch}, ensure_ascii=False)
    return answers


def consume(db, issue, answer):
    """Acknowledge this exact reply batch within the runner's claim transaction."""
    batch = json.loads(answer)
    current = db.execute("SELECT updated FROM claims WHERE repo=? AND issue=? AND status='blocked'",
                         (REPOSITORY, issue)).fetchone()
    if not current or batch.get("episode") != _episode(db, issue, current[0]):
        raise ValueError("Vouge blocker episode changed before claim")
    replies = batch.get("replies")
    pending = vouge_replies.pending(db, issue)
    if not isinstance(replies, list) or not replies or any(row not in pending for row in replies):
        raise ValueError("Vouge reply batch changed before claim")
    vouge_replies.ack(db, issue, replies)
