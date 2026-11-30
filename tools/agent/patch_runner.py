"""Add the Vouge project to a reviewed Beelink runner copy, preserving Costa's dispatch."""

import argparse
import hashlib
from pathlib import Path

from vouge_mock_testing import PROJECT_UUID


RUNNER_SHA256 = "b90cd42ca91fc40dea30bc32914da2345ef3f591222bba52c58df09af2f09707"
VOUGE_RUNNER_SHA256 = "b5e047d7f1b60a0dbc508eb002142b2c5e5890e27686992749b8e70f3c7640f8"
PROJECT = "P-TEC-6"


def patch(source: str) -> str:
    if hashlib.sha256(source.encode()).hexdigest() == VOUGE_RUNNER_SHA256:
        return patch_thread_decisions(source)
    if "import vouge_mock_testing\n" in source:
        raise ValueError("Vouge is already installed in this runner")
    if hashlib.sha256(source.encode()).hexdigest() != RUNNER_SHA256:
        raise ValueError("Runner differs from the inspected revision. Review its dispatch before patching.")

    def append_to(anchor: str, addition: str) -> None:
        replace(anchor, anchor + addition)

    def replace(anchor: str, replacement: str) -> None:
        nonlocal source
        if source.count(anchor) != 1:
            raise ValueError("Expected one runner integration point: " + anchor.splitlines()[0])
        source = source.replace(anchor, replacement, 1)

    append_to("import website_mock_testing\n", "import vouge_mock_testing\n")
    # Keep the existing map and dispatches intact for the four other projects.
    mapping = next(line for line in source.splitlines(keepends=True)
                   if line.startswith("LINEAR_PROJECT_UUIDS = "))
    append_to(mapping, f"LINEAR_PROJECT_UUIDS[{PROJECT!r}] = {PROJECT_UUID!r}\n")
    pickup = "            pick = linear_queue.select(linear_queue.Linear(), project['linear_project'],"
    replace(pickup, "            queue_reader = linear_queue.Linear()\n"
                    "            if project['repository'] == vouge_mock_testing.REPOSITORY:\n"
                    "                queue_reader = vouge_mock_testing.QueueReader(queue_reader)\n"
                    "            pick = linear_queue.select(queue_reader, project['linear_project'],")
    lock = "    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)\n"
    replace(lock, """    try:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        lock.close()
        if args.review_only and project['repository'] == vouge_mock_testing.REPOSITORY:
            # The long-running worker already owns this repository's review tick.
            return
        raise
""")
    interrupted_read = """            current = linear.call('get_issue', id=issue, includeRelations=True,
                fields=['title','projectId','status','labels','relations','description'])
"""
    append_to(interrupted_read,
              "            if repo == vouge_mock_testing.REPOSITORY:\n"
              "                current = vouge_mock_testing.queue_issue(issue, current)\n")

    # Those seven sites implement new work, resume, handoffs, review and host
    # verification. Reuse the reviewed website branches including saved evidence.
    sites = [
        """    if repo == website_mock_testing.REPOSITORY:
        website_mock_testing.reject_host_suite(result)
        result['testing_mode'] = 'mock-only'
        return True
""",
        """            if repo == website_mock_testing.REPOSITORY:
                website_mock_testing.clear_legacy_host_requirement(saved_handoff)
                db.execute('UPDATE claims SET result=? WHERE issue=?',
                           (json.dumps(saved_handoff), issue))
""",
        """        elif repo == website_mock_testing.REPOSITORY:
            result = website_mock_testing.run(codex, prompt, tree, RESULT_SCHEMA, issue)
""",
        """        if repo == website_mock_testing.REPOSITORY:
            website_mock_testing.reject_host_suite(result)
            result['testing_mode'] = 'mock-only'
            if saved_handoff.get('historical_host_verification'):
                result['historical_host_verification'] = saved_handoff['historical_host_verification']
""",
        """            if repo == website_mock_testing.REPOSITORY:
                website_mock_testing.clear_legacy_host_requirement(result)
""",
        """    if repo == website_mock_testing.REPOSITORY:
        raise RuntimeError('Costa Logo Design uses mocks only; no host API/database suite may run')
""",
        """    if project['repository'] == website_mock_testing.REPOSITORY:
        return
""",
    ]
    for site in sites:
        vouge = site.replace("website_mock_testing", "vouge_mock_testing")
        append_to(site, vouge.replace("Costa Logo Design", "Vouge Web Design"))
    return patch_thread_decisions(source)


def patch_thread_decisions(source: str) -> str:
    """Install the same hooks from the original bootstrap or the deployed Vouge revision."""
    if hashlib.sha256(source.encode()).hexdigest() != VOUGE_RUNNER_SHA256:
        raise ValueError("Vouge runner differs from the inspected revision")

    def replace(anchor: str, updated: str) -> None:
        nonlocal source
        if source.count(anchor) != 1:
            raise ValueError("Unexpected thread integration point: " + anchor.splitlines()[0])
        source = source.replace(anchor, updated, 1)

    replace("import vouge_mock_testing\n", "import vouge_mock_testing\nimport vouge_replies\nimport vouge_threads\n")

    # Older workers also drain the shared outbox. Keep their top-level notification
    # format intact and let the Vouge adapter own creation of threaded follow-ups.
    signature = "def enqueue(db, project, issue, status, summary, pr='', checks='', revision='', *, commit=True):\n"
    replace(signature, signature + """    if project.get('repository') == vouge_mock_testing.REPOSITORY and status == 'blocked':
        return vouge_threads.record_notice(db, project, issue, summary, pr, revision, enqueue_root, commit=commit)
    return enqueue_root(db, project, issue, status, summary, pr, checks, revision, commit=commit)

""" + signature.replace("def enqueue(", "def enqueue_root("))
    anchor = "                    and not (repo == BACKOFFICE_API and result.get('blocker_type') == 'product_decision')):"
    replace(anchor, "                    and not (repo == vouge_mock_testing.REPOSITORY and result['status'] == 'blocked')\n" + anchor)
    anchor = "        enqueue(db, project, issue, 'blocked', str(exc), saved.get('pr_url', ''))"
    replace(anchor, "        if repo == vouge_mock_testing.REPOSITORY:\n"
                    "            notify_decision_block(project, db, issue)\n"
                    "        else:\n    " + anchor)

    anchor = "        decision_recovery.poll(project, db, enqueue, question_for=issue)"
    replace(anchor, """        if project['repository'] == vouge_mock_testing.REPOSITORY:
            vouge_threads.poll(project, db, enqueue_root, question_for=issue)
            event = vouge_threads.root_event(db, issue)
            if event:
                notify(db, {project['slack']['channel_id']}, only_event=event,
                       recover_channel=project['slack']['channel_id'])
            return
""" + anchor)
    replace("                    decisions = decision_recovery.poll(project, db, enqueue)",
            """                    if project['repository'] == vouge_mock_testing.REPOSITORY:
                        decisions = vouge_threads.poll(project, db, enqueue_root)
                    else:
                        decisions = decision_recovery.poll(project, db, enqueue)""")
    anchor = '                if (decision_recovery.CONFIG / "decision-users.json").is_file() and db.execute('
    replace(anchor, "                if vouge_threads.should_poll_fast(db, project):\n"
                    "                    delay = min(delay, 60)\n" + anchor.replace("if ", "elif ", 1))
    anchor = """recover_channel=(project['slack']['channel_id']
                                        if project['repository'] == BACKOFFICE_API else None)"""
    replace(anchor, anchor.replace("== BACKOFFICE_API", "in (BACKOFFICE_API, vouge_mock_testing.REPOSITORY)"))

    # A decision can explain a blocker, but the queue must still verify its linked
    # and previously recorded implementation prerequisites before reserving work.
    anchor = "                queue_reader = vouge_mock_testing.QueueReader(queue_reader)\n"
    replace(anchor, anchor + "                saved_dependencies = dependency_claims\n")
    replace("""saved_dependencies=(saved_dependencies
                                           if project['repository'] == BACKOFFICE_API else None)""",
            "saved_dependencies=saved_dependencies")

    # If the process dies just after its reservation, replay the saved input
    # through the same approval and dependency checks as the original claim.
    anchor = "                    'agent-ready' not in current['labels'] or 'blocked' in current['labels'] or"
    replace(anchor, """                    'agent-ready' not in current['labels'] or
                    ('blocked' in current['labels'] and not
                     (repo == vouge_mock_testing.REPOSITORY and saved.get('vouge_decision_input'))) or""")
    anchor = "api_saved_dependencies(saved) if repo == BACKOFFICE_API else (), merged)"
    replace(anchor, "api_saved_dependencies(saved) if repo in (BACKOFFICE_API, vouge_mock_testing.REPOSITORY) else (), merged)")

    anchor = "                vouge_mock_testing.clear_legacy_host_requirement(saved_handoff)\n"
    replace(anchor, anchor + """                if decision_answer:
                    vouge_threads.consume(db, issue, decision_answer)
                    saved_handoff['vouge_decision_input'] = vouge_replies.merge_input(
                        saved_handoff.get('vouge_decision_input', ''), decision_answer)
""")
    anchor = "        if decision_answer:\n            dependency_note += ("
    replace(anchor, """        if repo == vouge_mock_testing.REPOSITORY:
            decision_answer = saved_handoff.get('vouge_decision_input', '')
        if repo == vouge_mock_testing.REPOSITORY and decision_answer:
            dependency_note += (' Amir or Farid replied in the Slack thread for this ticket. '
                'Use the quoted replies in chronological order as product input for the stated blocker. '
                'Acknowledge all relevant replies. If they conflict or leave a question open, return '
                'blocked with a precise decision_question for the same thread. Only clear the blocked '
                'label once the input and evidence resolve the blocker. Keep permissions, release '
                'approvals and ticket boundaries intact. Replies: ' + decision_answer)
        elif decision_answer:
            dependency_note += (""")
    compile(source, "runner.py", "exec")
    return source


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("runner", type=Path, help="Inspected source runner")
    parser.add_argument("output", type=Path, help="New candidate file")
    args = parser.parse_args()
    candidate = patch(args.runner.read_text(encoding="utf-8"))
    with args.output.open("x", encoding="utf-8") as output:
        output.write(candidate)
