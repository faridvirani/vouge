# Vouge Web Design

This repository serves `vougewebdesign.com`. Scope each run to
`Techters-Marketing/vouge-web-design` and the **Vouge Web Design** project
(`P-TEC-6`, team `TEC`). Keep the brand spelling **Vouge**.
[Linear project](https://linear.app/techters-marketing/project/vouge-web-design-67d73b3e99cb)

## Ticket workflow

- Read the complete issue, comments, attachments, related work and current
  source. For automated pickup, use this project's `Todo` issues labeled
  `agent-ready` with clear acceptance criteria and resolved blocking
  dependencies. Ticket numbering, priority and backlog placement do not enable
  pickup. Preserve human assignment, cycle and priority.
- The Beelink dispatcher owns the durable claim and repository lock. Check for
  an existing branch, PR or prior handoff. Resume the same work on retries and
  review repairs. After claim and eligibility verification, record the plan and
  move the ticket to In Progress. Keep new tickets in Triage unless the requester
  selects a different state. Use the [issue template](.github/LINEAR_ISSUE_TEMPLATE.md).
- Branch from current `origin/dev` using `codex/tec-<number>-<summary>`. Work
  in an isolated worktree and target one PR at `dev`. Follow the
  [PR template](.github/pull_request_template.md). Preserve unrelated changes.
- Report the issue, branch, PR, tested revision, checks and evidence for each
  criterion. Record the exact dependency and what would unblock it. Keep an
  incomplete PR in draft. The dispatcher owns review transitions, notifications
  and the gated merge into `dev`. The coding worker leaves release branches
  and deployment to the release owner.
- When a blocker needs input, put the specific question in the handoff's
  `decision_question`. The dispatcher tags Amir and Farid in the ticket's
  Slack blocker thread and uses that thread for follow-up questions. Either
  person can reply in their own words. Use their replies in order when working
  on the ticket. If two replies conflict or an answer leaves a detail open,
  ask about that detail in the same thread. Verify the evidence and prerequisites
  before clearing the blocker.

## Design brief and order of work

The visual source is **Avista Home 01 / One Page**, plus the matching inner
pages identified by individual tickets. Use the supplied orange/red Vouge logo
with its original artwork, colors and transparency. Preserve the source images,
crops, typography, section order, spacing, layering, gradients, decorative
details and interaction timing. Verify asset rights before production reuse.
If an original asset, approved copy or logo is unavailable, identify the exact
dependency. Substitutions and structural deviations require approval.
[Avista reference](https://themexriver.com/wp/avista/)

| Tickets | Work and handoff |
| --- | --- |
| TEC-102 | Audit the live Home 01 first. Capture full pages, sections, hover, dropdown, sticky and scroll states and motion. Put the asset inventory, design measurements and stable capture links in an audit manifest in the ticket PR to `dev`. Store the captures in project resources and link them from the implementation tickets. The theme-author preview is only a locator. |
| TEC-103–104 | Establish the responsive shell, official logo, metadata and accessible navigation. Verify sticky navigation, keyboard focus, touch and mobile menu states. Record any staging configuration needed for the shell ticket. |
| TEC-105–109 | Implement the home hero, About/values, service cards, portfolio section and remaining reference sections. Match crops, links, reveals, marquees and hover states. Use approved business claims and portfolio material. |
| TEC-110–112 | Build About, the Services landing/dropdown and five distinct service-detail routes. Keep all five details in the existing combined TEC-112 ticket. |
| TEC-113–114 | Implement Pricing and Contact. Publishing prices requires approved packages. Contact requires an agreed recipient/backend contract, field and server errors, success behavior and spam protection. Track genuine delivery verification separately from mocked UI results. |
| TEC-115–116 | Audit animation frames and reduced motion. At release, verify every route, CTA, image, form, performance and accessibility, resolve documented differences and obtain reviewer signoff before publication. |

Navigation includes Home, About, Services, Pricing and Contact. The five
services are Web Design, Web Development, SEO, Digital Marketing and Branding.
Portfolio belongs on the homepage. Shop, Checkout, Blog and standalone Team
and Portfolio routes are outside the approved design.

## Visual and functional verification

- Use the TEC-102 captures before implementing a visual ticket. For changed
  sections compare the live reference, the base revision and the implementation
  at **1440, 768 and 390 px**. Add **1280 px** for TEC-116. Match viewport,
  scroll offset, interactive state and animation frame. Record discrepancies,
  resolutions and approved exceptions.
- Attach accessible screenshots to the issue. Video evidence is optional even
  when a Linear ticket asks for it. Verify motion and interactions in the
  browser and document the results with stills or measurements as appropriate.
  For changed UI, embed distinct before/after desktop and mobile images in
  the PR, identify revisions, and include tablet comparisons. Before/after
  videos are optional in the PR. Refresh affected evidence on revisions. For TEC-102, deliver the
  reference audit in a reviewable PR. Set the worker handoff's
  `screenshots_required` flag for changes to the site's UI. For a pure audit,
  attach the required reference captures and mark application before/after
  evidence inapplicable. For tooling-only changes, explain the scope.
- Exercise the real frontend with synthetic data and controlled mocks for
  application API calls, including retries and review/conflict repairs. Match
  the approved method, path and payload. Cover pending, validation, success,
  failure, retry and repeated-submit behavior where applicable. Stub server
  fetches separately and fail unexpected test traffic. Read-only capture of the
  public design reference is part of the audit.
- Label applicable evidence `API mocked; no real API/database used`. Cover
  keyboard, touch, focus and reduced motion in the affected routes. A mocked
  success proves the UI state only. Production confirmation requires a real
  accepted submission to the approved receiver and separate delivery evidence.

## Repository and checks

The site uses Next.js App Router, React and strict TypeScript. Routes and shared
layout live in `src/app/`, global styles in `src/app/globals.css`, scoped styles
beside the route and static assets in `public/`. Follow the npm lockfile and use
the repository's existing routing and styling conventions.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Run the relevant checks and record the actual results. CI uses Node 22.

```sh
npm run lint
./node_modules/.bin/next typegen
./node_modules/.bin/tsc --noEmit --incremental false
npm run build
python3 -B -m unittest discover -s tools/agent -p 'test_*.py' -v
git diff --check
```

Agent policy tests cover worker behavior. For site tickets, verify the requested
behavior in a browser and include the ticket-specific visual evidence.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
