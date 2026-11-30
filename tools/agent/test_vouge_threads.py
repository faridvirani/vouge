import hashlib
import json
import sqlite3
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import vouge_replies as replies
import vouge_threads as threads


ISSUE = "TEC-103"
CHANNEL = "C0CG2A72NLD"
PARENT = "1700000000.000001"
USERS = {"amir": "UAMIR", "farid": "UFARID"}
PROJECT = {"repository": "Techters-Marketing/vouge-web-design", "name": "Vouge Web Design",
           "linear_project": "P-TEC-6", "slack": {"channel_id": CHANNEL}}


def message(ts, user, text, **extra):
    return {"type": "message", "thread_ts": PARENT, "ts": ts,
            "user": user, "text": text, **extra}


def page(*messages, cursor=""):
    return {"ok": True, "messages": list(messages), "has_more": bool(cursor),
            "response_metadata": {"next_cursor": cursor}}


class ReplyTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.database = Path(folder.name) / "state.sqlite"
        self.connect()

    def connect(self):
        self.db = sqlite3.connect(self.database)
        self.addCleanup(self.db.close)

    def scan(self, fetch, now=1700000500):
        return replies.scan(self.db, ISSUE, CHANNEL, PARENT, "synthetic-reader", USERS,
                            now=now, fetch=fetch)

    def pending(self):
        return replies.pending(self.db, ISSUE, [(CHANNEL, PARENT)])

    def test_only_human_replies_from_approved_people_in_the_ticket_thread_count(self):
        amir = message("1700000100.000001", USERS["amir"], "Please use the transparent PNG.")
        farid = message("1700000100.000002", USERS["farid"], "Approved for staging.", app_id="ASLACK")
        self.scan(Mock(return_value=page(
            message(PARENT, USERS["amir"], "Root announcement"),
            message("1700000090.000001", "UOTHER", "Do something unrelated"),
            message("1700000091.000001", USERS["amir"], "Automated text", bot_id="BTEST"),
            message("1700000092.000001", USERS["farid"], "From another thread",
                    thread_ts="1699000000.000001"),
            message("1700000093.000001", "UOTHER", "Unrelated member via client app", app_id="ASLACK"),
            message("1700000094.000001", USERS["amir"], "Bot send", app_id="ASLACK", bot_id="BTEST"),
            message("1700000095.000001", USERS["farid"], "Bot profile", app_id="ASLACK",
                    bot_profile={"id": "BTEST"}),
            message("1700000096.000001", USERS["amir"], "Bot message", app_id="ASLACK", subtype="bot_message"),
            amir, farid,
        )))
        items = self.pending()
        self.assertEqual([(item["ts"], item["user"], item["text"]) for item in items],
                         [(m["ts"], m["user"], m["text"]) for m in [amir, farid]])
        self.assertEqual(replies.pending(self.db, ISSUE, [(CHANNEL, "1699000000.000001")]), [])
        self.assertEqual(replies.pending(self.db, "TEC-104", [(CHANNEL, PARENT)]), [])

    def test_upgrade_recovers_skipped_app_reply_once_without_replaying_an_acknowledged_decision(self):
        # Start from the actual reader state shape before app-attributed human replies were supported.
        self.db.executescript("""
            CREATE TABLE vouge_reply_threads (
                channel TEXT, parent TEXT, issue TEXT, watermark TEXT, page_from TEXT, page_high TEXT,
                cursor TEXT DEFAULT '', covered INTEGER DEFAULT 0, last_page_at REAL DEFAULT 0,
                read_after REAL DEFAULT 0, PRIMARY KEY(channel,parent));
            CREATE TABLE vouge_reply_messages (channel TEXT, parent TEXT, ts TEXT, actor TEXT, body TEXT,
                files TEXT, PRIMARY KEY(channel,parent,ts));
            CREATE TABLE vouge_reply_acks (channel TEXT, parent TEXT, ts TEXT, PRIMARY KEY(channel,parent,ts));
        """)
        known = message("1700000100.000001", USERS["amir"], "Use the original logo.")
        missed = message("1700000200.000001", USERS["farid"], "Use the transparent variant.", app_id="ASLACK")
        watermark = "1700000300.000001"
        with self.db:
            self.db.execute("INSERT INTO vouge_reply_threads VALUES (?,?,?,?,?,?,?,?,?,?)",
                            (CHANNEL, PARENT, ISSUE, watermark, watermark, "1700000400.000001",
                             "obsolete-page", 0, 1700000401, 0))
            self.db.execute("INSERT INTO vouge_reply_messages VALUES (?,?,?,?,?,?)",
                            (CHANNEL, PARENT, known["ts"], known["user"], known["text"], "[]"))
            self.db.execute("INSERT INTO vouge_reply_acks VALUES (?,?,?)", (CHANNEL, PARENT, known["ts"]))

        backfill = Mock(return_value=page(known, cursor="backfill-next"))
        self.assertFalse(self.scan(backfill))
        request = backfill.call_args.args[1]
        self.assertEqual(request["oldest"], PARENT)
        self.assertNotIn("cursor", request)
        self.db.close()
        self.connect()
        more = Mock(return_value=page(missed))
        self.assertTrue(self.scan(more))
        self.assertEqual(more.call_args.args[1]["cursor"], "backfill-next")
        batch = self.pending()
        self.assertEqual([(r["ts"], r["text"]) for r in batch], [(missed["ts"], missed["text"])])
        with self.db:
            replies.ack(self.db, ISSUE, batch)

        self.db.close()
        self.connect()
        incremental = Mock(return_value=page(known, missed))
        self.assertTrue(self.scan(incremental))
        self.assertEqual(incremental.call_args.args[1]["oldest"], missed["ts"])
        self.assertEqual(self.pending(), [])
        self.assertEqual(self.db.execute("SELECT ts FROM vouge_reply_acks ORDER BY ts").fetchall(),
                         [(known["ts"],), (missed["ts"],)])

    def test_restart_continues_pagination_and_replays_cannot_reopen_acked_replies(self):
        first = message("1700000100.000001", USERS["amir"], "Keep the original colors.")
        second = message("1700000101.000001", USERS["farid"], "Use this approved artwork.")
        fetch = Mock(return_value=page(first, cursor="next-page"))
        self.assertFalse(self.scan(fetch))
        self.assertEqual(fetch.call_count, 1)
        self.db.close()
        self.connect()
        fetch = Mock(return_value=page(first, second))
        self.assertTrue(self.scan(fetch, now=1700000800))
        self.assertEqual(fetch.call_args.args[1]["cursor"], "next-page")
        items = self.pending()
        self.assertEqual([item["ts"] for item in items], [first["ts"], second["ts"]])
        with self.db:
            replies.ack(self.db, ISSUE, items[:1])
        self.scan(Mock(return_value=page(first, second)), now=1700001100)
        self.assertEqual([item["ts"] for item in self.pending()], [second["ts"]])

    def test_file_reply_keeps_useful_metadata_without_forwarding_private_urls(self):
        file = {"id": "FSAMPLE", "name": "approved.png", "mimetype": "image/png",
                "title": "Approved transparent logo", "url_private": "https://files.invalid/private"}
        attachment = message("1700000100.000001", USERS["farid"], "", files=[file],
                             subtype="file_share")
        self.scan(Mock(return_value=page(attachment)))
        items = self.pending()
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]["files"][0]["id"], file["id"])
        self.assertEqual(items[0]["files"][0]["name"], file["name"])
        self.assertNotIn("url_private", items[0]["files"][0])

    def test_rate_limited_scan_waits_and_keeps_the_outstanding_cursor(self):
        fetch = Mock(side_effect=[page(cursor="resume-page"), replies.RateLimited(60),
                                  page(message("1700000100.000001", USERS["amir"], "Use option A."))])
        self.assertFalse(self.scan(fetch, now=1700000500))
        self.assertFalse(self.scan(fetch, now=1700000800))
        self.assertFalse(self.scan(fetch, now=1700000810))
        self.assertEqual(fetch.call_count, 2)
        self.assertTrue(self.scan(fetch, now=1700000900))
        self.assertEqual(fetch.call_args.args[1]["cursor"], "resume-page")
        self.assertEqual([item["text"] for item in self.pending()], ["Use option A."])


class ThreadFixture(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.executescript("""
            CREATE TABLE claims (issue TEXT PRIMARY KEY, repo TEXT, status TEXT, branch TEXT,
                                 result TEXT, updated REAL);
            CREATE TABLE ticket_events (id INTEGER PRIMARY KEY, issue TEXT, repo TEXT,
                happened_at REAL, action TEXT, actor TEXT, previous_state TEXT, next_state TEXT,
                head_sha TEXT, elapsed_seconds REAL);
            CREATE TABLE outbox (event TEXT PRIMARY KEY, channel TEXT, body TEXT, delivered TEXT,
                                 attempts INTEGER DEFAULT 0);
            CREATE TABLE human_decisions (issue TEXT PRIMARY KEY, claim_updated REAL,
                                          event TEXT, answer TEXT, reply_ts TEXT);
            CREATE TABLE slack_send_times (event TEXT PRIMARY KEY, sent_at REAL);
            CREATE TABLE recoverable_slack (event TEXT PRIMARY KEY);
        """)
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        config = Path(directory.name)
        (config / "decision-users.json").write_text(json.dumps(USERS))
        (config / "slack-thread-reader-token").write_text("synthetic-reader")
        (config / "slack-token").write_text("synthetic-writer")
        self.posts = []
        self.timeout_after_send = False

        def slack(method, token, fields):
            if method == "auth.test":
                return {"ok": True, "team_id": "T0CGNSY0WSC", "user_id": "UBOT", "bot_id": "BBOT"}
            if method == "chat.postMessage":
                self.posts.append(fields.copy())
                if self.timeout_after_send:
                    self.timeout_after_send = False
                    raise TimeoutError("simulated lost Slack response")
                return {"ok": True, "ts": f"1700000400.{len(self.posts):06d}", "channel": CHANNEL}
            self.fail(f"Unexpected Slack API method {method}")

        self.runtime = Mock(CONFIG=config, slack=Mock(side_effect=slack))
        runtime = patch.object(threads, "runtime", return_value=self.runtime)
        runtime.start()
        self.addCleanup(runtime.stop)
        transport = patch.object(replies, "_fetch", return_value=page())
        self.fetch = transport.start()
        self.addCleanup(transport.stop)

    def block(self, when, question):
        handoff = json.dumps({"blocker_type": "product_decision", "decision_question": question,
                              "summary": "The team needs to choose the exact link."})
        with self.db:
            self.db.execute("INSERT OR REPLACE INTO claims VALUES (?,?,?,?,?,?)",
                            (ISSUE, PROJECT["repository"], "blocked", "codex/tec-103", handoff, when))
            self.db.execute("""INSERT INTO ticket_events
                (issue,repo,happened_at,action,actor,previous_state,next_state)
                VALUES (?,?,?,'claim_state','observed','claimed','blocked')""",
                            (ISSUE, PROJECT["repository"], when))

    def enqueue(self, db, project, issue, status, summary, pr="", checks="", revision="", *, commit=True):
        key = f"{issue}:{status}:{pr}:{revision}"
        event = hashlib.sha256(key.encode()).hexdigest()[:24]
        body = f"[{issue}] {project['name']}: {status}\n{summary}\n{pr}\nValidation: {checks}\nEvent: {event}"
        db.execute("INSERT OR IGNORE INTO outbox (event,channel,body) VALUES (?,?,?)",
                   (event, project["slack"]["channel_id"], body))
        if commit:
            db.commit()
        return event

    def ask(self):
        return threads.poll(PROJECT, self.db, self.enqueue, question_for=ISSUE)

    def poll(self):
        return threads.poll(PROJECT, self.db, self.enqueue)



class ThreadTests(ThreadFixture):
    def test_prior_block_notification_is_reused_and_ordinary_replies_resume_together(self):
        self.block(1699999900, "Which variant should appear?")
        original = self.enqueue(self.db, PROJECT, ISSUE, "blocked", "Waiting for the approved variant.")
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, original))
        self.ask()
        self.assertEqual(threads.root_event(self.db, ISSUE), original)
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
        approved = message("1700000450.000001", USERS["amir"], "Use the approved variant.")
        clarification = message("1700000450.000002", USERS["farid"], "Preserve the original crop.")
        self.fetch.return_value = page(approved, clarification)
        answer = self.poll()[ISSUE]
        batch = json.loads(answer)["replies"]
        self.assertEqual([r["text"] for r in batch], [approved["text"], clarification["text"]])
        # A failed claim transaction must leave all of its answers available.
        with self.assertRaisesRegex(RuntimeError, "simulated claim rollback"):
            with self.db:
                threads.consume(self.db, ISSUE, answer)
                raise RuntimeError("simulated claim rollback")
        self.assertEqual(json.loads(self.poll()[ISSUE]), json.loads(answer))
        with self.db:
            threads.consume(self.db, ISSUE, answer)
        self.assertNotIn(ISSUE, self.poll())
        with self.assertRaises(ValueError):
            threads.consume(self.db, ISSUE, answer)

    def test_ambiguous_send_is_reconciled_only_with_the_notifiers_thread_receipt(self):
        self.block(1699999900, "Which variant?")
        original = self.enqueue(self.db, PROJECT, ISSUE, "blocked", "Waiting on design.")
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, original))
        self.timeout_after_send = True
        with patch.object(threads.time, "time", return_value=1700000400):
            self.poll()
        self.assertEqual(len(self.posts), 1)
        body = self.posts[0]["text"]
        self.fetch.return_value = page(message("1700000401.000001", "UOTHERBOT", body, bot_id="BOTHER"),
                                      cursor="more-receipts")
        with patch.object(threads.time, "time", return_value=1700000470):
            self.poll()
        self.assertEqual(len(self.posts), 1)
        [(status,)] = self.db.execute("SELECT state FROM vouge_thread_questions")
        self.assertNotEqual(status, "sent")
        self.fetch.return_value = page(message("1700000402.000001", "UBOT", body, bot_id="BBOT"))
        with patch.object(threads.time, "time", return_value=1700000540):
            self.poll()
            self.poll()
        self.assertEqual(len(self.posts), 1)
        [(status,)] = self.db.execute("SELECT state FROM vouge_thread_questions")
        self.assertEqual(status, "sent")

    def test_two_existing_roots_accept_a_reply_in_either_and_follow_the_answered_thread(self):
        initial = "Which logo size?"
        self.block(1699999900, initial)
        generic = self.enqueue(self.db, PROJECT, ISSUE, "blocked", initial)
        tagged = self.enqueue(self.db, PROJECT, ISSUE, "decision requested", "<@UAMIR> <@UFARID> " + initial)
        other_parent = "1700000100.000001"
        with self.db:
            self.db.executemany("UPDATE outbox SET delivered=? WHERE event=?",
                                [(PARENT, generic), (other_parent, tagged)])
        self.ask()
        self.assertEqual(self.posts, [])
        approved = message("1700000150.000001", USERS["farid"], "Use 140 px.")
        self.fetch.side_effect = lambda token, fields: page(approved) if fields["ts"] == PARENT else page()
        answer = self.poll()[ISSUE]
        self.assertEqual(json.loads(answer)["replies"][0]["text"], approved["text"])
        self.assertEqual(threads.root_event(self.db, ISSUE), generic)
        with self.db:
            threads.consume(self.db, ISSUE, answer)
        self.block(1700000200, "Which mobile size?")
        with self.assertRaises(ValueError):
            threads.consume(self.db, ISSUE, answer)
        self.assertNotIn(ISSUE, self.poll())
        self.assertEqual([post["thread_ts"] for post in self.posts], [PARENT])
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 2)

    def test_review_notice_reuses_the_root_and_retains_input_until_the_claim_blocks(self):
        with self.db:
            self.db.execute("INSERT INTO claims VALUES (?,?,?,?,?,?)",
                            (ISSUE, PROJECT["repository"], "ready", "codex/tec-103", "{}", 1))
        url = "https://example.test/pull/1"

        def notice(summary, revision):
            return threads.record_notice(self.db, PROJECT, ISSUE, summary, url, revision, self.enqueue)

        root = notice("Which navigation state requires revision?", "review-1")
        self.assertEqual(root, notice("Which navigation state requires revision?", "review-1"))
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, root))
        self.assertEqual(root, notice("Which CTA label is approved?", "review-2"))
        self.fetch.return_value = page(message("1700000250.000001", USERS["farid"], "Use the shorter label."))
        self.assertNotIn(ISSUE, self.poll())
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
        self.assertEqual([post["thread_ts"] for post in self.posts], [PARENT])
        for expected in ("Which CTA label is approved?", "<@UAMIR>", "<@UFARID>"):
            self.assertIn(expected, self.posts[0]["text"])
        self.assertEqual([r["text"] for r in replies.pending(self.db, ISSUE)], ["Use the shorter label."])
        self.block(1700000300, "Which CTA label is approved?")
        self.assertEqual(json.loads(self.poll()[ISSUE])["replies"][0]["text"], "Use the shorter label.")

    def test_repeated_block_changes_the_question_inside_the_original_ticket_thread(self):
        initial = "Which destination should the CTA use?"
        followup = "Should that destination open in a new tab?"
        self.block(1699999900, initial)
        self.ask()
        self.ask()
        root_event = threads.root_event(self.db, ISSUE)
        self.assertIsNotNone(root_event)
        [(body,)] = self.db.execute("SELECT body FROM outbox").fetchall()
        for fragment in [initial, "<@UAMIR>", "<@UFARID>"]:
            self.assertIn(fragment, body)
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, root_event))
        self.block(1700000200, followup)
        self.ask()
        self.ask()
        self.assertEqual(threads.root_event(self.db, ISSUE), root_event)
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
        self.assertEqual(len(self.posts), 1)
        self.assertEqual((self.posts[0]["channel"], self.posts[0]["thread_ts"]), (CHANNEL, PARENT))
        for fragment in [followup, "<@UAMIR>", "<@UFARID>"]:
            self.assertIn(fragment, self.posts[0]["text"])


class NoticeAndMigrationTests(ThreadFixture):
    def test_same_review_notice_after_an_actual_attempt_and_rollback_of_uncommitted_notice(self):
        with self.db:
            self.db.execute("INSERT INTO claims VALUES (?,?,?,?,?,?)",
                            (ISSUE, PROJECT["repository"], "ready", "codex/tec-103", "{}", 1))

        def notice(commit=True):
            return threads.record_notice(self.db, PROJECT, ISSUE, "Review did not finish.", "",
                                         "same-sha", self.enqueue, commit=commit)

        first = notice()
        self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, first))
        self.db.commit()
        self.assertEqual(notice(), first)
        self.assertEqual(self.poll(), {})
        self.assertEqual(len(self.posts), 0)
        with self.db:
            self.db.execute("""INSERT INTO ticket_events(issue,repo,happened_at,action,previous_state,next_state)
                VALUES (?,?,2,'claim_state','ready','claimed')""", (ISSUE, PROJECT["repository"]))
        with self.assertRaisesRegex(RuntimeError, "rollback"):
            with self.db:
                notice(commit=False)
                raise RuntimeError("rollback")
        self.assertEqual(self.db.execute("SELECT count(*) FROM vouge_thread_questions").fetchone()[0], 1)
        self.assertEqual(notice(), first)
        self.assertEqual(self.poll(), {})
        self.assertEqual([p["thread_ts"] for p in self.posts], [PARENT])

    def test_legacy_decision_receipts_survive_replacement_of_the_single_human_decisions_row(self):
        old_reply = "1700000050.000123"
        recent_reply = "1700000150.000002"
        other_parent = "1700000100.000001"
        ordinary_reply = "1700000160.000001"
        self.block(1699999900, "First question")
        first_root = self.enqueue(self.db, PROJECT, ISSUE, "decision requested",
                                  "<@UAMIR> <@UFARID> First question?", revision="old")
        second_root = self.enqueue(self.db, PROJECT, ISSUE, "decision requested",
                                   "<@UAMIR> <@UFARID> Second question?", revision="new")
        with self.db:
            self.db.executemany("UPDATE outbox SET delivered=? WHERE event=?",
                                [(PARENT, first_root), (other_parent, second_root)])
            for stamp in (old_reply, recent_reply):
                self.db.executemany("""INSERT INTO ticket_events(issue,repo,happened_at,action,previous_state,next_state)
                    VALUES (?,?,?,?,?,?)""", [
                    (ISSUE, PROJECT["repository"], float(stamp), "decision_reply", None, None),
                    (ISSUE, PROJECT["repository"], float(stamp)+1, "claim_state", "blocked", "claimed"),
                    (ISSUE, PROJECT["repository"], float(stamp)+1, "resume_after_decision", None, None),
                    (ISSUE, PROJECT["repository"], float(stamp)+2, "claim_state", "claimed", "blocked")])
            self.db.execute("INSERT INTO human_decisions VALUES(?,?,?,?,?)",
                            (ISSUE, float(old_reply)+2, second_root, "B", recent_reply))

        def fetch(token, fields):
            if fields["ts"] == PARENT:
                return page(message(old_reply, USERS["amir"], "Decision: A"),
                            message(ordinary_reply, USERS["amir"], "Keep the current icon."))
            return page(message(recent_reply, USERS["farid"], "Decision: B", thread_ts=other_parent))
        self.fetch.side_effect = fetch
        answer = self.poll()[ISSUE]
        self.assertEqual([r["ts"] for r in json.loads(answer)["replies"]], [ordinary_reply])
        with self.db:
            threads.consume(self.db, ISSUE, answer)
        self.assertEqual(self.poll(), {})

    def test_old_tagged_roots_cannot_satisfy_a_new_runtime_question(self):
        self.block(1700000300, "Where is the approved logo?")
        earlier = self.enqueue(self.db, PROJECT, ISSUE, "decision requested",
                               "<@UAMIR> <@UFARID> First logo option?", revision="earlier")
        latest = self.enqueue(self.db, PROJECT, ISSUE, "decision requested",
                              "<@UAMIR> <@UFARID> Where is the approved logo?", revision="latest")
        handoff = {"blocker_type": "verification_or_runtime",
                   "blockers": "Chromium cannot start in this checkout.",
                   "resume_when": "Restore its shared library before rerunning the audit.",
                   "decision_question": "Where is the approved logo?"}
        with self.db:
            self.db.executemany("UPDATE outbox SET delivered=? WHERE event=?",
                                [(PARENT, earlier), ("1700000200.000001", latest)])
            self.db.execute("UPDATE claims SET result=? WHERE issue=?", (json.dumps(handoff), ISSUE))
            self.db.execute("INSERT INTO human_decisions VALUES (?,?,?,?,?)",
                            (ISSUE, 1700000100, latest, "Already supplied", "1700000250.000001"))
        self.poll()
        self.poll()
        self.assertEqual(len(self.posts), 1)
        text = self.posts[0]["text"]
        self.assertIn("<@UAMIR> <@UFARID>", text)
        self.assertIn("Chromium cannot start", text)
        self.assertIn("Restore its shared library", text)
        self.assertNotIn("logo", text)


    def test_older_unread_context_waits_for_a_new_reply_after_a_consumed_legacy_decision(self):
        old = message("1700000020.000001", USERS["farid"], "The artwork has transparency.")
        chosen = message("1700000030.000001", USERS["amir"], "Decision: Use that artwork.")
        new = message("1700000090.000001", USERS["farid"], "The missing library is ready.")
        self.block(1699999900, "Which artwork?")
        root = self.enqueue(self.db, PROJECT, ISSUE, "decision requested", "<@UAMIR> <@UFARID> Which artwork?")
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, root))
            self.db.execute("INSERT INTO human_decisions VALUES(?,?,?,?,?)",
                            (ISSUE, 1699999900, root, "Use that artwork.", chosen["ts"]))
            self.db.executemany("""INSERT INTO ticket_events(issue,repo,happened_at,action,previous_state,next_state)
                VALUES (?,?,?,?,?,?)""", [
                (ISSUE, PROJECT["repository"], float(chosen["ts"]), "decision_reply", None, None),
                (ISSUE, PROJECT["repository"], 1700000040, "claim_state", "blocked", "claimed"),
                (ISSUE, PROJECT["repository"], 1700000040, "resume_after_decision", None, None)])
        self.block(1700000050, "Which library can I use to restart the browser?")
        self.fetch.return_value = page(old, chosen)
        self.assertEqual(self.poll(), {})
        self.assertEqual([item["ts"] for item in replies.pending(self.db, ISSUE)], [old["ts"]])
        self.assertEqual([post["thread_ts"] for post in self.posts], [PARENT])
        self.assertEqual(self.poll(), {})
        self.fetch.return_value = page(new)
        answer = self.poll()[ISSUE]
        self.assertEqual([item["ts"] for item in json.loads(answer)["replies"]], [old["ts"], new["ts"]])
        with self.db:
            threads.consume(self.db, ISSUE, answer)
        self.assertEqual(self.poll(), {})
        with self.assertRaises(ValueError):
            threads.consume(self.db, ISSUE, answer)


class DependencyStatusTests(ThreadFixture):
    def dependency(self, when, ids=None, question=None):
        self.block(when, question or "")
        handoff = {"blocker_type": "dependency", "blockers": "Waiting for the approved route map.",
                   "resume_when": "Resume after the map is attached.", "decision_question": question}
        if ids is not None:
            handoff["prerequisite_issues"] = ids
        with self.db:
            self.db.execute("UPDATE claims SET result=? WHERE issue=?", (json.dumps(handoff), ISSUE))

    def test_first_dependency_status_lists_prerequisites_without_pinging_and_reads_ordinary_replies(self):
        self.dependency(1699999900, ["TEC-102"])
        self.ask()
        [(event, body)] = self.db.execute("SELECT event,body FROM outbox").fetchall()
        for item in ("Waiting for the approved route map.", "Resume after the map", "TEC-102"):
            self.assertIn(item, body)
        self.assertNotIn("<@", body)
        self.assertNotIn("?", body)
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, event))
        self.fetch.return_value = page(message("1700000100.000001", USERS["farid"], "The route map is attached."))
        answer = self.poll()[ISSUE]
        self.assertEqual(json.loads(answer)["replies"][0]["text"], "The route map is attached.")
        self.assertEqual(self.posts, [])
        with self.db:
            threads.consume(self.db, ISSUE, answer)
        self.dependency(1700000200, ["TEC-102"])
        self.ask()
        self.poll()
        self.assertEqual(len(self.posts), 1)
        self.assertEqual(self.posts[0]["thread_ts"], PARENT)
        self.assertIn("<@UAMIR> <@UFARID>", self.posts[0]["text"])
        self.assertEqual(threads.root_event(self.db, ISSUE), event)

    def test_legacy_dependency_without_ids_remains_quiet_until_an_explicit_question(self):
        self.dependency(1699999900)
        root = self.enqueue(self.db, PROJECT, ISSUE, "blocked", "Waiting for the approved route map.")
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, root))
            self.db.execute("DELETE FROM ticket_events WHERE issue=?", (ISSUE,))
        self.ask()
        self.poll()
        self.poll()
        self.assertEqual(self.posts, [])
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)
        raw, = self.db.execute("SELECT result FROM claims WHERE issue=?", (ISSUE,)).fetchone()
        handoff = dict(json.loads(raw), decision_question="Which route map is approved?")
        with self.db:
            self.db.execute("UPDATE claims SET result=? WHERE issue=?", (json.dumps(handoff), ISSUE))
        self.ask()
        self.poll()
        self.assertEqual(len(self.posts), 1)
        self.assertIn("<@UAMIR> <@UFARID> Which route map is approved?", self.posts[0]["text"])
        self.assertEqual(self.posts[0]["thread_ts"], PARENT)

    def test_two_attempts_before_installation_ask_inside_existing_untagged_root(self):
        self.dependency(1699999900)
        root = self.enqueue(self.db, PROJECT, ISSUE, "blocked", "Waiting for the route map.")
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?", (PARENT, root))
        self.dependency(1700000200)
        self.ask()
        self.poll()
        self.assertEqual(len(self.posts), 1)
        self.assertEqual(self.posts[0]["thread_ts"], PARENT)
        self.assertIn("<@UAMIR> <@UFARID>", self.posts[0]["text"])
