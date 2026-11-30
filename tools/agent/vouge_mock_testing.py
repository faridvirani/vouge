"""Vouge Web Design policy for the existing Beelink ticket runner."""

from pathlib import Path
import re


REPOSITORY = "Techters-Marketing/vouge-web-design"
PROJECT_UUID = "f16d7ea7-22f7-450e-8570-81c3caaccc91"
ORIGINAL_BRIEFS = {f"TEC-{number}" for number in range(102, 117)}
POLICY = """
Work only on the selected Vouge Web Design (P-TEC-6) ticket. Use the approved
Vouge logo and the ticket's Avista reference. For the reference audit, read the
public reference site in a browser and record actual dimensions, scroll states
and interactions. Link the resulting artifacts from the Linear project and its
dependent tickets. Complete the TEC-102 audit before visual implementation.
For the original TEC-102 through TEC-116 briefs, the ticket-specific opening
requirements and Evidence gate are the acceptance criteria. For implementation,
compare against the actual audit captures at 1440,
768 and 390 px; include 1280 px for final QA. Identify outstanding asset rights
and missing approvals explicitly. Respect reduced motion and keyboard access.

Vouge application verification is mock-only. Run the real frontend with
synthetic data and intercepted requests. Block unexpected test traffic. The
runner provides a reserved loopback API origin with no listening service.
Intercept server-side requests separately when testing a proxy or form handler.
Exercise contact validation, pending, success, failure and retry against the
approved contract. Do not send mail, access a real application database or API,
or deploy. Record unconfirmed recipient, spam protection or actual delivery as
dependencies. Keep mocks in tests and report the scope of verification honestly.
Leave host_smoke_suite empty on new work, resumed work and review repairs.

Keep visual PR summaries focused on pinned before/after screenshots and tested
revisions. Video evidence is optional in PRs and Linear, even when a ticket
asks for it. Do not block or delay work to produce or upload a video. Still
verify motion and interactions in the browser and document the results with
stills or measurements as appropriate. For audit-only work, link the reference
audit manifest and project resources.

When creating a Vouge ticket, use the project template below.
"""


def legacy_criteria(description: str) -> str:
    """Read the acceptance requirements in the original design brief format."""
    description = description.replace("\r\n", "\n")
    if re.search(r"^#{1,6}[ \t]+Acceptance criteria[ \t]*$", description, re.I | re.M):
        return ""
    lead, heading, gates = description.partition("\n### Reference and quality gate\n")
    if not heading or not re.search(r"\w", lead) or re.search(r"^#{1,6}[ \t]", lead, re.M):
        return ""
    evidence = re.search(r"^\*\*Evidence gate:\*\*[ \t]+(\S[^\n]*)$", gates, re.M)
    if not evidence or not re.search(r"\w", evidence[1]):
        return ""
    return lead.strip() + "\n\n" + evidence[0]


def queue_issue(issue: str, record: dict) -> dict:
    """Expose the original briefs' criteria and documented audit prerequisite on read."""
    if issue not in ORIGINAL_BRIEFS or record.get("projectId") != PROJECT_UUID:
        return record
    description = record.get("description")
    criteria = legacy_criteria(description) if isinstance(description, str) else ""
    if criteria:
        record = {**record, "description": description + "\n\n## Acceptance criteria\n" + criteria}
    relations = record.get("relations") or {}
    blockers = relations.get("blockedBy")
    if issue != "TEC-102" and isinstance(blockers, list) and not any(item["id"] == "TEC-102" for item in blockers):
        record = {**record, "relations": {**relations, "blockedBy": [*blockers, {"id": "TEC-102"}]}}
    return record


class QueueReader:
    """Read-only view for linear_queue.select, including its prerequisite reads."""

    def __init__(self, linear):
        self.linear = linear

    def call(self, method, **args):
        if method not in ("list_issues", "get_issue"):
            raise ValueError("Queue selection only reads issues")
        record = self.linear.call(method, **args)
        if method == "get_issue":
            return queue_issue(args["id"], record)
        return record


def template_text() -> str:
    directory = Path(__file__).resolve().parent
    installed = directory / "vouge-ticket-template.md"
    if installed.is_file():
        return installed.read_text(encoding="utf-8")
    # Development/test fallback is relative to this module in a source
    # checkout. An installed worker must always have its own template.
    if directory.parts[-2:] == ("tools", "agent"):
        return (directory.parents[1] / ".github" / "LINEAR_ISSUE_TEMPLATE.md").read_text(encoding="utf-8")
    raise FileNotFoundError(f"Missing installed Vouge ticket template: {installed}")


def project_prompt(prompt: str) -> str:
    # This generic blocked-ticket clause names a Costa Billing exception.
    # Retain every shared gate and the ticket-specific context around it.
    billing_exception = (" For TEC-26 only, if the verified dependency note is "
                         "present and all other blockers are clear, remove the blocked label when starting.")
    prompt = prompt.replace(billing_exception, "")
    prompt = prompt.replace("nested rules, RELEASING.md and the PR template",
                            "nested rules, the PR template and any repository release instructions")
    return prompt + "\n" + POLICY + "\n" + template_text()


def scrub_database_environment(env: dict[str, str]) -> None:
    from website_mock_testing import scrub_database_environment as scrub_website_environment

    scrub_website_environment(env)
    env.pop("TECHTERS_WEBSITE_MOCK_ONLY", None)
    env["TECHTERS_VOUGE_MOCK_ONLY"] = "1"


def run(codex, prompt: str, tree: Path, schema: dict, issue: str) -> dict:
    from website_mock_testing import mock_api_origin, without_legacy_fixture_instructions

    prompt = project_prompt(without_legacy_fixture_instructions(prompt))
    with mock_api_origin() as origin:
        return codex(prompt, tree, schema, issue, writable=True, timeout=3600,
                     fixture_url=origin, mock_only=True, mock_environment=scrub_database_environment)


def clear_legacy_host_requirement(handoff: dict) -> None:
    from website_mock_testing import clear_legacy_host_requirement as preserve_history

    preserve_history(handoff)


def reject_host_suite(handoff: dict) -> None:
    if handoff.get("host_smoke_suite"):
        raise RuntimeError("Vouge Web Design uses mocks only; no host API/database suite may run")
