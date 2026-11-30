import contextlib
import importlib.util
import io
import json
import os
from pathlib import Path
import socket
import sqlite3
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch
from urllib.parse import urlsplit
import warnings

import patch_runner
import vouge_mock_testing as policy


BRIEF = ("Capture the navigation at three breakpoints, including the open mobile menu.\n\n"
         "### Reference and quality gate\n\n* Record hover and focus states.\n\n"
         "## Visual lock\n\n**Evidence gate:** Link matching screenshots and the interaction recording.")


class PolicyTests(unittest.TestCase):
    def test_original_briefs_expose_both_existing_requirements_without_writing(self):
        original = {"description": BRIEF, "projectId": policy.PROJECT_UUID}
        client = Mock()
        client.call.return_value = original
        reader = policy.QueueReader(client)
        for i in range(102, 117):
            issue = f"TEC-{i}"
            result = reader.call("get_issue", id=issue)
            criteria = result["description"].split("## Acceptance criteria\n")[-1]
            self.assertIn("Capture the navigation", criteria)
            self.assertIn("Link matching screenshots", criteria)
        with self.assertRaises(ValueError):
            reader.call("save_issue", id="TEC-102")
        self.assertTrue(all(entry.args == ("get_issue",) for entry in client.call.call_args_list))
        self.assertEqual(original["description"], BRIEF)

    def test_legacy_read_is_limited_to_the_original_tickets_and_project(self):
        for issue, uuid in [("TEC-117", policy.PROJECT_UUID), ("TEC-103", "OTHER")]:
            with self.subTest(issue=issue, uuid=uuid):
                original = {"description": BRIEF, "projectId": uuid}
                self.assertIs(policy.queue_issue(issue, original), original)

    def test_standard_criteria_take_precedence_and_partial_briefs_are_ignored(self):
        for text in ["## Acceptance criteria\nVerify keyboard focus.", BRIEF + "\n\n## Acceptance criteria\n",
                     "", None, "Implement it please.", BRIEF.split("\n", 1)[1],
                     BRIEF.replace("Reference and quality gate", "Unrelated heading"),
                     BRIEF.split("**Evidence gate:**")[0], BRIEF.split("**Evidence gate:**")[0] + "**Evidence gate:**   "]:
            with self.subTest(description=text):
                original = {"description": text, "projectId": policy.PROJECT_UUID}
                self.assertIs(policy.queue_issue("TEC-102", original), original)

    def test_audit_prerequisite_preserves_other_relations_without_duplicates_or_source_edits(self):
        original = {"projectId": policy.PROJECT_UUID, "relations": {"blockedBy": [{"id": "TEC-99"}], "blocks": []}}
        self.assertIs(policy.queue_issue("TEC-102", original), original)
        updated = policy.queue_issue("TEC-103", original)
        self.assertEqual(updated["relations"], {"blockedBy": [{"id": "TEC-99"}, {"id": "TEC-102"}], "blocks": []})
        self.assertEqual(original["relations"]["blockedBy"], [{"id": "TEC-99"}])
        self.assertIs(policy.queue_issue("TEC-103", updated), updated)

    def test_project_prompt_keeps_ticket_and_uses_vouge_template(self):
        prompt = policy.project_prompt("Existing ticket evidence and review instructions")
        for expected in ("Existing ticket evidence", "P-TEC-6", "Avista", "1280", "mock-only",
                         "## Acceptance criteria", "Techters-Marketing/vouge-web-design"):
            self.assertIn(expected, prompt)
        self.assertNotIn("Costa", prompt)

    def test_installed_worker_uses_its_template_and_fails_if_missing(self):
        with tempfile.TemporaryDirectory() as folder:
            install = Path(folder) / "control"
            install.mkdir()
            with patch.object(policy, "__file__", str(install / "vouge_mock_testing.py")):
                with self.assertRaises(FileNotFoundError):
                    policy.template_text()
                (install / "vouge-ticket-template.md").write_text("Trusted operator copy")
                self.assertEqual(policy.template_text(), "Trusted operator copy")

    def test_unknown_runner_is_refused(self):
        with self.assertRaisesRegex(ValueError, "inspected revision"):
            patch_runner.patch("def main(): pass\n")

    def test_host_integration_requests_are_rejected(self):
        policy.reject_host_suite({"host_smoke_suite": ""})
        with self.assertRaisesRegex(RuntimeError, "Vouge"):
            policy.reject_host_suite({"host_smoke_suite": "api-disposable"})


@unittest.skipUnless(os.getenv("VOUGE_RUNNER_SOURCE"), "Set VOUGE_RUNNER_SOURCE to the inspected host runner.py")
class RunnerIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        original = Path(os.environ["VOUGE_RUNNER_SOURCE"]).resolve()
        source = patch_runner.patch(original.read_text(encoding="utf-8"))
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "runner.py"
            path.write_text(source)
            spec = importlib.util.spec_from_file_location("vouge_test_runner", path)
            cls.runner = importlib.util.module_from_spec(spec)
            sys.path.insert(0, str(original.parent))
            try:
                spec.loader.exec_module(cls.runner)
            finally:
                sys.path.remove(str(original.parent))

    def test_second_install_is_refused(self):
        source = Path(os.environ["VOUGE_RUNNER_SOURCE"]).read_text(encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "already installed"):
            patch_runner.patch(patch_runner.patch(source))

    def setUp(self):
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        self.enter = stack.enter_context
        self.root = Path(self.enter(tempfile.TemporaryDirectory()))
        self.control = self.root / "control"
        self.control.mkdir()
        self.enter(patch.object(self.runner, "ROOT", self.root))
        self.enter(patch.object(self.runner, "CONTROL", self.control))
        self.db = self.runner.connect()
        self.addCleanup(self.db.close)
        self.project = {"name": "Vouge Web Design", "linear_project": patch_runner.PROJECT,
                        "repository": policy.REPOSITORY, "slack": {"channel_id": "SYNTHETIC"}}

    def test_queue_preflight_keeps_exact_project_label_and_dependency_gates(self):
        runner = self.runner
        (self.control / "projects.json").write_text(json.dumps({"workers": [self.project]}))
        calls = []

        def linear_call(method, **args):
            calls.append((method, args))
            if method == "list_issues":
                return {"issues": [{"id": f"TEC-{i}", "createdAt": "2026-01-01"} for i in range(101, 105)]}
            if args["id"] == "TEC-99":
                return {"status": "In Progress"}
            if args["id"] == "TEC-102" and args["fields"] == ["status"]:
                return {"status": "In Testing"}
            current = {"id": args["id"], "projectId": patch_runner.PROJECT_UUID, "title": "Synthetic",
                       "status": "Todo", "labels": ["agent-ready"], "description": BRIEF,
                       "relations": {"blockedBy": []}}
            if args["id"] == "TEC-101":
                current["projectId"] = runner.LINEAR_PROJECT_UUIDS["P-TEC-1"]
            if args["id"] == "TEC-102":
                current["labels"] = []
            if args["id"] == "TEC-103":
                current["relations"]["blockedBy"] = [{"id": "TEC-99"}]
            return current

        client = Mock()
        client.call.side_effect = linear_call
        with patch.object(runner.linear_queue, "Linear", return_value=client), \
                patch.object(runner, "work") as work, patch.object(runner, "connect", return_value=self.db), \
                patch.object(runner.os, "umask"), warnings.catch_warnings(), \
                patch.object(sys, "argv", ["runner.py", "vouge-web-design", "--preflight"]), \
                contextlib.redirect_stdout(io.StringIO()) as output:
            # The host runner deliberately retains its flock until process exit.
            warnings.filterwarnings("ignore", "unclosed file .+vouge-web-design.lock", ResourceWarning)
            runner.main()
        work.assert_not_called()
        self.assertEqual(json.loads(output.getvalue()), {"repository": "vouge-web-design",
                                                       "eligible": True, "issue": "TEC-104"})
        self.assertEqual((calls[0][1]["project"], calls[0][1]["state"], calls[0][1]["label"]),
                         ("P-TEC-6", "Todo", "agent-ready"))
        self.assertEqual(self.db.execute("SELECT count(*) FROM claims").fetchone()[0], 0)

    def test_selector_requires_audit_for_original_batch_and_accepts_regular_future_tickets(self):
        select = self.runner.linear_queue.select
        current = {"id": "TEC-103", "title": "Legacy brief", "projectId": policy.PROJECT_UUID,
                   "status": "Todo", "labels": ["agent-ready"], "relations": {"blockedBy": []}, "description": BRIEF}
        audit = {"status": "In Progress"}

        def read(method, **args):
            if method == "list_issues":
                return {"issues": [{"id": current["id"], "createdAt": "2026-01-01"}]}
            return audit if args["id"] == "TEC-102" else current

        client = Mock()
        client.call.side_effect = read
        reader = policy.QueueReader(client)

        def select_ticket(merged=()):
            return select(reader, "P-TEC-6", policy.PROJECT_UUID, set(), set(merged), set())

        self.assertFalse(select_ticket())
        self.assertEqual(select_ticket(["TEC-102"])["cleared_dependencies"], ["TEC-102"])
        audit["status"] = "In Testing"
        self.assertIn("Link matching screenshots", select_ticket()["acceptance_criteria"])
        current.update(id="TEC-117", description="## Acceptance criteria\nVerify navigation semantics.")
        audit["status"] = "In Progress"
        self.assertEqual(select_ticket()["acceptance_criteria"], "Verify navigation semantics.")
        current.update(id="TEC-103", description=BRIEF, projectId=self.runner.LINEAR_PROJECT_UUIDS["P-TEC-1"])
        self.assertFalse(select(client, "P-TEC-1", current["projectId"], set(), set(), set()))

    def test_interrupted_legacy_claim_recovers_only_with_current_approval(self):
        runner = self.runner
        issue, branch = "TEC-103", "codex/tec-103-navigation"
        (self.root / "worktrees" / issue.lower()).mkdir(parents=True)
        with self.db:
            self.db.execute("INSERT INTO claims VALUES(?,?,?,?,?,?)",
                            (issue, policy.REPOSITORY, "claimed", branch, "{}", 1))
        current = {"title": "Navigation", "projectId": policy.PROJECT_UUID, "status": "In Progress",
                   "labels": [], "relations": {"blockedBy": []}, "description": BRIEF}
        client = Mock()
        audit = {"status": "In Progress"}
        client.call.side_effect = lambda method, **args: audit if args["id"] == "TEC-102" else current

        def command(argv, cwd=None, timeout=120):
            if argv[0] == "gh":
                return "[]"
            if argv[1] == "branch":
                return branch
            return ""

        with patch.object(runner.linear_queue, "Linear", return_value=client), \
                patch.object(runner, "command", side_effect=command), patch.object(runner, "work") as work:
            self.assertFalse(runner.recover_interrupted(self.project, self.db))
            work.assert_not_called()
            current["labels"] = ["agent-ready"]
            self.assertFalse(runner.recover_interrupted(self.project, self.db))
            work.assert_not_called()
            audit["status"] = "Done"
            self.assertTrue(runner.recover_interrupted(self.project, self.db))
            work.assert_called_once_with(self.project, {"issue": issue, "title": "Navigation"}, self.db,
                                         resume=True, cleared_dependencies=["TEC-102"])
        self.assertNotIn("## Acceptance criteria", current["description"])

    def blocked_claim_with_reply(self):
        runner = self.runner
        threads = runner.vouge_threads
        issue, channel, parent = "TEC-103", threads.CHANNEL, "1700000000.000001"
        self.project["slack"]["channel_id"] = channel
        (self.control / "decision-users.json").write_text(json.dumps({"amir": "UAMIR", "farid": "UFARID"}))
        (self.control / "slack-thread-reader-token").write_text("synthetic")
        with self.db:
            self.db.execute("INSERT INTO claims VALUES(?,?,?,?,?,?)",
                            (issue, policy.REPOSITORY, "blocked", "codex/tec-103-navigation",
                             json.dumps({"decision_question": "Which logo size?"}), 1))
        message = {"type": "message", "thread_ts": parent, "ts": "1700000050.000001",
                   "user": "UAMIR", "text": "Use 140 px."}
        self.enter(patch.object(threads, "runtime", return_value=Mock(CONFIG=self.control)))
        self.enter(patch.object(runner, "notify"))
        fetch = self.enter(patch.object(threads.vouge_replies, "_fetch",
                                        return_value={"ok": True, "messages": [message]}))
        runner.notify_decision_block(self.project, self.db, issue)
        with self.db:
            self.db.execute("UPDATE outbox SET delivered=? WHERE event=?",
                            (parent, threads.root_event(self.db, issue)))
        reply = threads.poll(self.project, self.db, runner.enqueue_root)[issue]
        return {"issue": issue, "title": "Navigation"}, message, fetch, reply

    def test_slack_ack_and_decision_survive_only_a_committed_claim_reservation(self):
        runner = self.runner
        threads = runner.vouge_threads
        pick, message, _, reply = self.blocked_claim_with_reply()
        issue = pick["issue"]
        self.db.execute("""CREATE TRIGGER fail_reservation BEFORE UPDATE OF status ON claims
            WHEN NEW.status='claimed' BEGIN SELECT RAISE(ABORT,'synthetic claim failure'); END""")
        with self.assertRaisesRegex(sqlite3.IntegrityError, "synthetic claim failure"):
            runner.work(self.project, pick, self.db, resume=True, decision_answer=reply)
        self.assertEqual(threads.vouge_replies.pending(self.db, issue)[0]["text"], message["text"])
        status, saved = self.db.execute("SELECT status,result FROM claims WHERE issue=?", (issue,)).fetchone()
        self.assertEqual(status, "blocked")
        self.assertNotIn("vouge_decision_input", json.loads(saved))

        self.db.execute("DROP TRIGGER fail_reservation")
        # Terminate after the real reservation commits and before coding starts.
        with patch.object(runner, "flush_api_progress", side_effect=KeyboardInterrupt), \
                self.assertRaises(KeyboardInterrupt):
            runner.work(self.project, pick, self.db, resume=True, decision_answer=reply)
        with contextlib.closing(sqlite3.connect(self.control / "state.sqlite")) as restart:
            status, saved = restart.execute("SELECT status,result FROM claims WHERE issue=?", (issue,)).fetchone()
            self.assertEqual(status, "claimed")
            self.assertEqual(json.loads(saved)["vouge_decision_input"], reply)
            self.assertEqual(threads.vouge_replies.pending(restart, issue), [])

    def test_checkout_failure_retains_earlier_reply_alongside_fresh_reply_until_coding_handoff(self):
        runner = self.runner
        threads = runner.vouge_threads
        pick, first, fetch, reply = self.blocked_claim_with_reply()
        issue = pick["issue"]
        (self.root / "worktrees" / issue.lower()).mkdir(parents=True)
        self.enter(patch.object(runner, "flush_linear_blocked"))
        coding = self.enter(patch.object(runner, "codex", return_value={"issue": issue, "status": "blocked",
            "pr_url": "", "checks": "", "summary": "Need a mobile size.", "blocker_type": "product_decision",
            "blockers": "Mobile sizing unspecified", "decision_question": "Which mobile size?",
            "resume_when": "Approved mobile size"}))
        def failed_git_fetch(argv, cwd=None, timeout=120):
            if argv[:3] == ["gh", "pr", "list"]:
                return "[]"
            self.assertEqual(argv, ["git", "fetch", "origin", "dev"])
            raise RuntimeError("synthetic Git fetch failed")

        with patch.object(runner, "command", side_effect=failed_git_fetch):
            runner.work(self.project, pick, self.db, resume=True, decision_answer=reply)
        coding.assert_not_called()
        status, saved = self.db.execute("SELECT status,result FROM claims WHERE issue=?", (issue,)).fetchone()
        self.assertEqual(status, "blocked")
        self.assertEqual(json.loads(saved)["vouge_decision_input"], reply)
        self.assertEqual(threads.vouge_replies.pending(self.db, issue), [])
        second = dict(first, ts="1700000051.000001", user="UFARID", text="Keep the PNG transparent.")
        fetch.return_value = {"ok": True, "messages": [first, second]}
        new = threads.poll(self.project, self.db, runner.enqueue_root)[issue]
        self.assertEqual([r["ts"] for r in json.loads(new)["replies"]], [second["ts"]])

        def command(argv, cwd=None, timeout=120):
            if argv[:3] == ["gh", "pr", "list"]:
                return "[]"
            return "codex/tec-103-navigation" if argv[:3] == ["git", "branch", "--show-current"] else ""

        with patch.object(runner, "command", side_effect=command), \
                patch.object(runner.website_mock_testing, "mock_api_origin",
                             return_value=contextlib.nullcontext("http://127.0.0.1:54321")):
            runner.work(self.project, pick, self.db, resume=True, decision_answer=new)
        coding.assert_called_once()
        prompt = coding.call_args.args[0]
        self.assertLess(prompt.index(first["text"]), prompt.index(second["text"]))
        self.assertEqual(self.db.execute("SELECT ts FROM vouge_reply_acks ORDER BY ts").fetchall(),
                         [(first["ts"],), (second["ts"],)])
        status, saved = self.db.execute("SELECT status,result FROM claims WHERE issue=?", (issue,)).fetchone()
        self.assertEqual(status, "blocked")
        self.assertNotIn("vouge_decision_input", json.loads(saved))

    def test_interrupted_decision_with_blocked_label_requires_current_scope_criteria_and_dependencies(self):
        runner = self.runner
        issue, branch = "TEC-103", "codex/tec-103-navigation"
        (self.root / "worktrees" / issue.lower()).mkdir(parents=True)
        saved = {"vouge_decision_input": '{"episode":"block-1","replies":[{"text":"Approved"}]}',
                 "prerequisite_issues": ["TEC-98"]}
        with self.db:
            self.db.execute("INSERT INTO claims VALUES(?,?,?,?,?,?)",
                            (issue, policy.REPOSITORY, "claimed", branch, json.dumps(saved), 1))
        approved = {"title": "Navigation", "projectId": policy.PROJECT_UUID, "status": "Todo",
                    "labels": ["agent-ready", "blocked"], "description": BRIEF,
                    "relations": {"blockedBy": [{"id": "TEC-99"}]}}
        current = approved.copy()
        dependency_status = {"TEC-98": "Done", "TEC-99": "In Testing", "TEC-102": "Done"}
        client = Mock()
        client.call.side_effect = lambda method, **args: (current if args["id"] == issue
                                                          else {"status": dependency_status[args["id"]]})

        def command(argv, cwd=None, timeout=120):
            if argv[0] == "gh":
                return "[]"
            return branch if argv[1] == "branch" else ""

        with patch.object(runner.linear_queue, "Linear", return_value=client), \
                patch.object(runner, "command", side_effect=command), patch.object(runner, "work") as work:
            for change in [{"projectId": "wrong-project"}, {"status": "Canceled"},
                           {"labels": ["blocked"]}, {"description": "Missing criteria"}]:
                with self.subTest(change=change):
                    current = dict(approved, **change)
                    self.assertFalse(runner.recover_interrupted(self.project, self.db))
            current = approved
            for dependency, status in dependency_status.copy().items():
                with self.subTest(dependency=dependency):
                    dependency_status[dependency] = "In Progress"
                    self.assertFalse(runner.recover_interrupted(self.project, self.db))
                    dependency_status[dependency] = status
            work.assert_not_called()
            self.assertTrue(runner.recover_interrupted(self.project, self.db))
            work.assert_called_once_with(self.project, {"issue": issue, "title": "Navigation"}, self.db,
                                         resume=True, cleared_dependencies=sorted(dependency_status))

    def test_costa_decision_request_still_uses_its_original_handler(self):
        runner = self.runner
        costa = dict(self.project, repository=runner.website_mock_testing.REPOSITORY)
        with patch.object(runner.decision_recovery, "poll") as existing, \
                patch.object(runner.vouge_threads, "poll") as vouge:
            runner.notify_decision_block(costa, self.db, "TEC-103")
        existing.assert_called_once_with(costa, self.db, runner.enqueue, question_for="TEC-103")
        vouge.assert_not_called()

    def test_only_vouge_review_cron_yields_to_a_live_owner(self):
        runner = self.runner
        costa = dict(self.project, repository=runner.website_mock_testing.REPOSITORY, linear_project="P-TEC-1")
        (self.control / "projects.json").write_text(json.dumps({"workers": [self.project, costa]}))
        with patch.object(runner.os, "umask"), patch.object(runner, "connect") as connect:
            for slug, flags, skip in [("vouge-web-design", ["--review-only"], True),
                                      ("vouge-web-design", [], False),
                                      ("costalogodesign", ["--review-only"], False)]:
                with self.subTest(slug=slug, flags=flags), (self.control / (slug + ".lock")).open("a") as owner, \
                        patch.object(sys, "argv", ["runner.py", slug, *flags]):
                    runner.fcntl.flock(owner, runner.fcntl.LOCK_EX | runner.fcntl.LOCK_NB)
                    if skip:
                        self.assertIsNone(runner.main())
                    else:
                        with self.assertRaises(BlockingIOError):
                            runner.main()
            connect.assert_not_called()

    def exercise_work(self, mode, answer=""):
        runner = self.runner
        issue, branch = "TEC-103", "codex/tec-103-synthetic"
        review = mode in ("review", "conflict")
        tree = self.root / "worktrees" / issue.lower()
        tree.mkdir(parents=True)
        handoff = {"issue": issue, "status": "blocked", "pr_url": "https://example.test/pr" if review else "",
                   "summary": "Missing approved contract", "checks": "", "blockers": "Need a contract",
                   "host_smoke_suite": "", "blocker_type": "product_decision", "resume_when": "Contract approved"}
        if mode != "new":
            saved = dict(handoff, host_smoke_suite="api-disposable", host_smoke_evidence={"passed": True})
            prior_status = "ready" if review else "blocked"
            if mode == "interrupted":
                prior_status = "interrupted"
                saved.update(vouge_decision_input=answer, restart_attempted=True)
            with self.db:
                self.db.execute("INSERT INTO claims VALUES(?,?,?,?,?,?)",
                                (issue, policy.REPOSITORY, prior_status, branch,
                                 json.dumps(saved), 1))

        def command(argv, cwd=None, timeout=120):
            if argv[:3] == ["gh", "pr", "list"]:
                return "[]"
            if argv[:3] == ["gh", "pr", "view"]:
                return json.dumps({"baseRefName": "dev", "headRefName": branch, "headRefOid": "abc", "isDraft": True})
            if argv[:3] == ["git", "branch", "--show-current"]:
                return branch
            if argv[:3] == ["git", "rev-parse", "HEAD"]:
                return "abc"
            return ""

        self.enter(patch.object(runner, "command", side_effect=command))
        self.enter(patch.object(runner, "flush_linear_blocked"))
        self.enter(patch.object(runner, "notify_decision_block"))
        self.enter(patch.object(runner, "reconcile", return_value=({"head": {"sha": "abc"}, "mergeable": False},
                                                                  "findings", [])))
        fixture = self.enter(patch.object(runner.run_fixture, "provision"))
        coding = self.enter(patch.object(runner, "codex", return_value=handoff))
        self.enter(patch.object(runner.website_mock_testing, "mock_api_origin",
                                return_value=contextlib.nullcontext("http://127.0.0.1:54321")))
        consume = self.enter(patch.object(runner.vouge_threads, "consume"))
        runner.work(self.project, {"issue": issue, "title": "Synthetic"}, self.db,
                    resume=mode != "new", review_fix=review, conflict_fix=mode == "conflict",
                    decision_answer=answer if mode == "decision" else "")
        if mode == "decision":
            consume.assert_called_once_with(self.db, issue, answer)
        else:
            consume.assert_not_called()
        fixture.assert_not_called()
        status, raw = self.db.execute("SELECT status, result FROM claims WHERE issue=?", (issue,)).fetchone()
        coding.assert_called_once()
        self.assertEqual(status, "blocked", raw)
        saved = json.loads(raw)
        self.assertEqual(saved["testing_mode"], "mock-only")
        if mode != "new":
            self.assertEqual(saved["historical_host_verification"]["host_smoke_suite"], "api-disposable")
            self.assertEqual(saved["host_smoke_suite"], "")
        prompt = coding.call_args.args[0]
        if answer:
            self.assertIn(answer, prompt)
            self.assertIn("blocked", prompt)
        for expected in ("P-TEC-6", policy.REPOSITORY, "Avista", "same branch" if mode == "review" else branch):
            self.assertIn(expected, prompt)
        for unwanted in ("Costa", "TEC-26 only", "Use only a disposable database", "tec16_fixture"):
            self.assertNotIn(unwanted, prompt)
        if mode == "conflict":
            self.assertIn("Resolve the conflict", prompt)
        options = coding.call_args.kwargs
        self.assertTrue(options["mock_only"])
        self.assertEqual(options["fixture_url"], "http://127.0.0.1:54321")
        env = {"DB_HOST": "synthetic", "SMTP_HOST": "synthetic", "TECHTERS_PANEL_MOCK_ONLY": "1", "PATH": "/bin"}
        options["mock_environment"](env)
        self.assertEqual(env, {"PATH": "/bin", "TECHTERS_VOUGE_MOCK_ONLY": "1"})

    def test_new_work(self):
        self.exercise_work("new")

    def test_resume(self):
        self.exercise_work("resume")

    def test_resume_passes_the_slack_reply_batch_to_the_coding_worker(self):
        answer = json.dumps({"episode": "block-1", "replies": [{"user": "UFARID", "text": "Use 140 px."}]})
        self.exercise_work("decision", answer)

    def test_interrupted_work_reuses_its_saved_decision_without_consuming_it_twice(self):
        answer = json.dumps({"episode": "block-1", "replies": [{"user": "UAMIR", "text": "Use the PNG."}]})
        self.exercise_work("interrupted", answer)

    def test_review_repair(self):
        self.exercise_work("review")

    def test_conflict_repair(self):
        self.exercise_work("conflict")

    def test_coding_process_receives_reserved_loopback_and_no_provider_or_database_credentials(self):
        runner = self.runner
        observed = {}

        class SyntheticProcess:
            returncode = 0

            def __init__(self, argv, **options):
                observed["env"] = options["env"]
                observed["profile"] = next(value for value in argv if value.startswith("permissions.ticket="))
                Path(argv[argv.index("--output-last-message") + 1]).write_text("{}")

            def communicate(self, prompt, timeout):
                origin = urlsplit(observed["env"]["NEXT_PUBLIC_BASE_URL_EXTERNAL"])
                self_address = (origin.hostname, origin.port)
                with socket.socket() as client:
                    client.settimeout(1)
                    if client.connect_ex(self_address) == 0:
                        raise AssertionError("Mock test origin unexpectedly serves traffic")
                with socket.socket() as probe:
                    try:
                        probe.bind(self_address)
                    except OSError:
                        return
                    raise AssertionError("Mock test origin was not reserved during the coding process")

        with patch.object(runner, "command", return_value=str(self.root / ".git")), \
                patch.object(runner, "cleanup_run_helpers"), patch.object(runner.subprocess, "Popen", SyntheticProcess), \
                patch.dict(os.environ, {"DB_HOST": "synthetic", "STRIPE_SECRET_KEY": "synthetic",
                                        "TECHTERS_WEBSITE_MOCK_ONLY": "1", "SMTP_HOST": "synthetic"}):
            policy.run(runner.codex, "Ticket", self.root, {}, "TEC-103")
        env = observed["env"]
        self.assertEqual(env["TECHTERS_VOUGE_MOCK_ONLY"], "1")
        self.assertTrue({"DB_HOST", "SMTP_HOST", "STRIPE_SECRET_KEY", "TECHTERS_WEBSITE_MOCK_ONLY"}.isdisjoint(env))
        origin = env["NEXT_PUBLIC_BASE_URL_EXTERNAL"]
        self.assertEqual(urlsplit(origin).hostname, "127.0.0.1")
        self.assertEqual(env["TECHTERS_FIXTURE_API_URL"], origin)
        self.assertEqual(env["NEXT_PUBLIC_BASE_URL"], origin + "/")
        for denied in ("control", "test-mysql", "testdb", "fixtures"):
            self.assertIn(f'"{self.root / denied}"="deny"', observed["profile"])

    def test_host_gates_preserve_other_workers(self):
        runner = self.runner
        self.assertEqual(runner.website_mock_testing.REPOSITORY, "Techters-Marketing/costalogodesign")
        self.assertEqual(runner.billing_mock_testing.REPOSITORY, "Techters-Marketing/costa-logo-design-billing")
        with patch.object(runner.host_smoke, "execute", return_value={"passed": False, "summary": "synthetic"}) as host:
            runner.process_host_smoke(self.project, self.db)
            with self.assertRaisesRegex(RuntimeError, "Vouge"):
                runner.run_host_smoke(self.project, self.db, "TEC-103")
            self.assertTrue(runner.require_current_host_test({}, {"host_smoke_suite": "api-disposable"},
                                                             policy.REPOSITORY, self.root, "sha"))
            with self.assertRaisesRegex(RuntimeError, "Vouge"):
                runner.require_current_host_test({"host_smoke_suite": "api-disposable"}, {},
                                                 policy.REPOSITORY, self.root, "sha")
            host.assert_not_called()
            with patch.object(runner, "command", return_value="app/Controllers/Synthetic.ts"):
                self.assertFalse(runner.require_current_host_test({}, {}, runner.BACKOFFICE_API, self.root, "sha"))
            host.assert_called_once()


if __name__ == "__main__":
    unittest.main()
