# WageWise UK launch progress

Updated 29 November 2026, 16:46 GMT. **Current level: pre-A. Phase 1 awaiting approval.** On restart read this file first and check the PR state. Next checkpoint: APPROVE PHASE 1.

## Current launch track

Times exclude approvals, DNS and provider delays.

| Phase | Status | Time and exit condition |
|---|---|---|
| 0 · Setup | approved | 15 min. PR #1 merged into release/v3-rc, approved tag published at 81068f2. |
| 1 · Exposure review | awaiting approval | Within 1 hour. Local checks, history scan, findings and branch/rollback proposal recorded. |
| 2 · Must-do controls and pipeline | not started | Budget 2h; allow 4–8h engineering if tooling upgrades, durable spend accounting and CI need integration fixes. Keep the app gated while work continues. |
| 3 · Level A | not started | 1–2h. Owner approves landing copy first; verify credential rotations, GitHub deployment and rollback, HTTPS on wagewise.uk, www redirect, public landing, gated app, no-index and health. Write runbook. |
| 4 · Level B | not started | 1–2h plus tester observation. Verify all seven must-do items, live journeys, monitoring/alerts and costs. Open anonymous Ask and Budget only on OPEN PREVIEW. Keep no-index and evaluation notices. |
| 5 · Level C | not started | Multiple later PRs. Budget half a day initially for auth design/implementation and re-estimate review and QA independently. Each item requires its own approval. |

Phase 5 covers managed passwordless auth (design approval before implementation; account data limited to email and provider ID), deletion and per-user limits; shared request limits before scaling; row-level review of 66 answers and fresh evals; owner-reviewed trust pages; explicit GO PUBLIC before indexing; isolated staging, accessibility checks with screenshots, corpus work with fresh evals and scheduled dependency updates. Retain the citation panel, refusal on weak evidence, deterministic budget calculation and both themes. Avoid linking questions or budget amounts to accounts.

## Phase 1 record

- Branch launch/phase-1. PR target release/v3-rc, proposed as sole deploy branch for Phase 2. Audit covered the current local preview including existing uncommitted changes. Only findings and progress documents belong to this phase. Before merge, the owner can leave the PR open or close it. Local tag launch-phase-1-start and published launch-phase-0-approved identify the starting commit; they exclude uncommitted files. No provider, database or production changes.
- Node 22.23.5, existing dependencies. API 524/524 and web 7/7 passed. Typecheck, lint and production build passed. Database tests, browser suite, answer/retrieval evals and live performance: not measured. [Findings, evidence, historical comparison and repair order](SECURITY_FINDINGS.md).
- Gitleaks found zero matches across 11 reachable commits and zero in tracked/non-ignored working source. npm audit found zero production advisories and 2 critical plus 8 moderate affected entries in the full dependency tree. Hosted CI failed before executing any steps; GitHub cites an account billing lock.
- Open gates include rotation and revocation, CI and tested rollback, production role evidence, bot and spend controls, privacy notice, operational verification, and a public HTTPS landing with protected app. No level has been promoted. If time runs short, defer opening Ask and Budget. Keep each security gate.
- Owner preparation: GitHub → profile → Settings → Billing and licensing, review the Actions billing lock; provide only whether resolved. For Render, use the read-only steps below and return the service branch and auto-deploy setting or “no service”. Identify registrar/DNS host and monitored public contact email. Rotation and deployment instructions belong to subsequent approved phases. Do not paste secrets.

## Phase 0 evidence

- Read the project overview, release record, November public launch audit, workspace structure, package scripts, CI and local Render blueprint. Checked GitHub branches and workflow history. Local preview source includes pre-existing tracked and untracked edits. The Phase 0 commit contains this record alone. Inventory and reconcile those edits before relying on a clean-checkout baseline.
- Restore tag for committed baseline: launch-phase-0-start at 74a12aa. Starting checkout: deploy/private-demo. To return before merge, use git switch deploy/private-demo, which carries compatible edits across. The tag covers committed files only. Keep existing working files intact. No database changes.
- PR base is release/v3-rc at the starting commit. GitHub default main is six commits behind that release. At setup the plan proposed later reconciliation with main. The current deployment proposal is recorded above.
- Installed Node v25.8.0, npm 11.11.0, package-lock.json and npm workspaces. Project requires Node 22+ and both hosted CI and blueprint specify 22. Use Node 22 for comparable release measurements.
- Root commands: npm ci, npm run typecheck, npm run lint, npm test, npm run build. Database tests use npm run test:db with an isolated test database. Browser checks use npm run test:browser with a running app and Chrome. Evaluation scripts: npm run eval:retrieval, npm run eval:answers and npm run eval:conversations. Model runs require working provider access and consume budget.
- Local Render blueprint specifies one Node web service for web and API, manual deploy, branch deploy/private-demo, dependency install, production build and embedding warm-up, then node apps/api/dist/server.js. Its health check uses /api/health. The blueprint is untracked. Remote branch inventory returned main and release/v3-rc only. The Render account's actual service and branch need owner confirmation.
- CI configuration runs on pushes and PRs. Database steps are conditional on an isolated test secret. Latest visible freshness workflow on 23 November concluded failure. Current cause and release CI status require verification. Local disk showed 5.0 GiB available.
- Test output for this phase: application tests, evals, current vulnerabilities and deployment readiness **not measured**. Phase 1 owns baseline execution. Open risks from prior records include unverified credential rotation, production roles/content, answer-review records, provider limits and retention, and outstanding local deployment edits.

## Owner preparation

Have registrar and DNS management access, Render workspace access, Neon project access, Anthropic console access, GitHub Actions/billing access and a monitored contact email ready. Identify a login test inbox, trusted testers, the reviewer for the 66 answer decisions and someone to check privacy wording. Keep passwords, tokens and connection strings in the relevant secret manager.

For read-only deployment confirmation, open Render Dashboard → workspace → intended web service → Settings → Build & Deploy. Read the linked repository, branch and auto-deploy setting. If the workspace has no service for this project, record “no service”. Return only the setting names/values above, the registrar or DNS host name and the public contact address when available. Leave DNS and service settings untouched during setup.
