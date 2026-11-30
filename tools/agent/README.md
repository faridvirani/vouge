# Vouge Beelink worker

Vouge uses the same dispatcher, systemd template, review gate and SQLite
claim store as Costa Logo Design. Its service instance is
`techters-agent@vouge-web-design.service`. The instance has its own lock,
checkout, ticket queue and review log. The runner polls Linear project
`P-TEC-6` (UUID `f16d7ea7-22f7-450e-8570-81c3caaccc91`) and sends handoffs
through Techters Agents to `#p-vouge-web-design` (`C0CG2A72NLD`) in the
Techters Marketing workspace (`T0CGNSY0WSC`).

The [project instructions](../../AGENTS.md) describe the design brief and
verification requirements. The [repository template](../../.github/LINEAR_ISSUE_TEMPLATE.md)
also has a [Linear project copy](https://linear.app/techters-marketing/document/vouge-web-design-agent-ticket-template-9fe94e84b3e9).

## Answer a blocker

Reply underneath the worker's blocker message for the ticket. Amir and Farid
can each reply in ordinary Slack messages, including multiple replies or a
file attachment. The worker reads both people's replies in order when the
ticket is eligible to resume. It tags both people when it needs clarification
or encounters another blocker on that ticket. Repeated polling and restarts
reuse the recorded thread and question. A first dependency wait with no
question is posted as a status. Replies there still count, and a second
blocked attempt can ask both people for help in that thread.

For a ticket with both an older blocker post and a separate decision request,
the worker checks replies under both. The configured Slack member IDs live
in the worker account's `decision-users.json`; the existing thread reader
reads replies and the Techters Agents bot sends questions.

## Validate a runner update

Run the standalone policy tests in a checkout. To exercise the shared runner
as well, set `VOUGE_RUNNER_SOURCE` to an inspected copy of the original
runner or the first deployed Vouge revision, with its production Python modules
alongside it. Tests use synthetic
tickets, a temporary claim database and stubbed external actions.

```sh
python3 -B -m unittest discover -s tools/agent -p 'test_*.py' -v
VOUGE_RUNNER_SOURCE=/path/to/inspected/runner.py \
  python3 -B -m unittest discover -s tools/agent -p 'test_*.py' -v
python3 tools/agent/patch_runner.py /path/to/inspected/runner.py /path/to/new/runner.py
```

The patcher verifies the source digest and writes a new file. Run the control
directory's `test_gate.py` and `test_runner.py` against the candidate with its
sibling modules before installation. Install `vouge_mock_testing.py`,
`vouge_threads.py`, `vouge_replies.py` and the issue template
`vouge-ticket-template.md` beside the shared runner before replacing its entry
point. For a thread-handling update, restart the Vouge instance when idle.
Keep a private copy of the previous entry point, project map and review schedule.
Recheck the installed digests before atomic replacement.

## Register and operate the instance

1. Clone the repository's `dev` branch into `~/agents/repos/vouge-web-design`.
   In `~/agents/control/projects.json`, register `Techters-Marketing/vouge-web-design`
   with project `P-TEC-6`, its display name and its Slack destination above.
   Stage the mapping with `enabled` set to `false`.
2. From `~/agents/control`, run `python3 runner.py vouge-web-design --preflight`.
   This checks the actual queue without claiming a ticket. With an empty queue,
   the expected result is `eligible: false`.
3. Set Vouge's entry to enabled. Enable and start its systemd instance, and
   add its `--review-only` entry to the worker account's crontab using Costa's
   two-minute schedule. Verify the service, checkout, project mapping, channel
   membership and GitHub review access. Ticket PRs target `dev` and the review
   gate checks **Promotion policy** and **Typecheck and build** on the latest SHA.
4. Check `systemctl status techters-agent@vouge-web-design.service` and its
   journal for health. The first planned ticket is the reference audit,
   TEC-102. The project owner controls pickup by selecting Todo and adding
   `agent-ready`. A successful preflight is separate from a completed ticket.

To roll back, confirm Vouge has no active implementation, disable and stop its
service, remove its review cron entry and disable its project mapping. Restore
the previous runner from the installation backup only after verifying no
subsequent runtime changes would be overwritten. Preserve existing claims,
worktrees and the other projects' service configuration.
