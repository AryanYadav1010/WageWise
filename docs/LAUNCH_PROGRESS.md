# WageWise UK portfolio launch

Updated 29 November 2026, 18:08 GMT. Phase 3 approved. PR #4 merged into release/v3-rc at 6981c64; approved tag published. Phase 4 is waiting for the owner to review the Render Blueprint. No service or verified live domain yet.

## Remaining phases

| Phase | Status | Outcome and approval |
|---|---|---|
| 3 · Merge and portfolio preview | Approved | 45–90 minutes excluding approvals. Confirm whether merging could trigger a deploy. Merge the approved Phase 2 PR when safe and tag it. Approve the copy, implement the anonymous entry point and short privacy notice, wire the profile links, and verify the candidate locally. Review the Phase 3 PR before merging with APPROVE PHASE 3. |
| 4 · Deploy and domain | In progress | 45–90 minutes plus provider and DNS waits. Owner confirms rotation, provider cap, bot keys, runtime DB role, single-instance limits and recovery point. Deploy the approved revision, set up apex/www, verify HTTPS and preserve no-index. Obtain explicit permission before changing production or DNS. Stop for APPROVE PHASE 4. |
| 5 · Live verification | Not started | 30–60 minutes. Verify public entry without sign-in, citations and refusal, payday maths, privacy, bot rejection, spending controls, no-index and HTTPS on the intended host. Record evidence and rollback instructions. Stop for APPROVE PHASE 5. |

This scope supersedes the earlier A/B/C plan, login, staging, UK GDPR review and email requirements. A public GitHub profile/repository and owner-supplied LinkedIn link identify the author. No mailbox is required. The no-index header stays on. Preserve bot verification, spend reservations and provider cap, request limits, safe logging, precise allowed origins, validation, security headers and restricted database permissions. Do not enable public chat until credential rotations and provider controls are evidenced.

## Phase 4 checkpoint

- Approved deployment candidate and Git restore point: launch-phase-3-approved at 6981c64. The Phase 3 local-check fallback is documented below. No new tests, provider operations or DNS edits in this checkpoint.
- Owner confirmed no Render service. Next: Render Dashboard → New → Blueprint → connect AryanYadav1010/WageWise → select release/v3-rc and render.yaml → review proposed service and price. Pause before Deploy Blueprint. Return the service name, instance type and displayed price, or the validation error with secret values omitted.
- Before provisioning, confirm the acceptable hosting cost and the safety settings, including credential rotation, least-privilege database access, bot configuration and spend limits. Get the DNS host name before issuing account-specific record instructions. No earlier Render deployment exists for rollback.

## Approved Phase 3 copy

**WageWise UK** · Evaluation preview
Portfolio project by Aryan Yadav · GitHub · LinkedIn

Understand UK tax codes, Income Tax and National Insurance, or work out what you have left until payday. Answers are generated from approved GOV.UK guidance and can contain mistakes. Check the linked source.

**Open the preview** · Read the official guidance on GOV.UK

**How it works.** WageWise finds passages that match your question, UK nation and tax year. A model drafts an answer from those passages. The app checks the citations and figures before showing an answer and can decline when the evidence is weak. The payday calculator uses arithmetic and UK bank holidays.

**Evaluation.** In an October 2026 test on 20 previously unseen questions, 14 passed the automated checks. The other six received refusals. This result describes that test set.

Independent portfolio project. No government affiliation. General information only, not financial advice. Privacy notice near Ask: questions, relevant guidance and sometimes earlier questions go to Anthropic. Do not enter names or National Insurance numbers. Preserve the existing specific details about budget data, browser storage and draft caching.

## Phase 3 implementation checkpoint

On branch launch/phase-3 at cd6c79a, the production app accepts anonymous requests and preserves no-index, validation, rate limits and server-side chat verification. Removed the inbox requirement, draft contact UI and staging configuration. Local unit/HTTP checks passed (512 API, 7 web); typecheck, lint and build passed. The lower test count reflects retired password-gate cases. Owner approved the landing copy and confirmed the GitHub URL. The root now shows the portfolio page and Open the preview opens the anonymous app. LinkedIn is omitted pending the owner’s URL. Local checks after implementation: 512 API + 7 web tests, typecheck, lint and production build passed. Ten Chrome navigation checks passed at desktop and mobile widths, covering preview entry, browser Back, GitHub destination, privacy and horizontal overflow. Public deployment, live provider controls and real-domain behavior are unverified.

## Merge checkpoint

- Fresh detached checkout of PR #3 head 912c7bd, 29 November 2026, Node 22.23.5: npm ci exited 0, npm test passed 532 API and 7 web tests, npm run typecheck, npm run lint and npm run build each exited 0, Vite build 1.35s. This run used no provider credentials.
- PR #3 head 912c7bd. Hosted CI failed before execution; GitHub's annotation cites an account billing lock. Owner permits local verification as the merge fallback. This checks a local macOS checkout; it leaves Linux runner behavior, GitHub permissions and the automatic deployment trigger unverified. Render's checksPass setting still prevents an automatic release on failed checks. Any later manual deploy must use an explicitly approved, verified commit.
- Local Phase 3 starting tag launch-phase-3-start records 912c7bd. A merge to a watched branch can deploy; owner confirmed no service. The authorised local-check fallback was used for the Phase 2 merge. GitHub identified the repository as https://github.com/AryanYadav1010/WageWise. LinkedIn URL pending.
- Prior output and prior release assumptions below are historical. The current plan above controls.

## Phase 2 record

- Branch launch/phase-2 against release/v3-rc. Starting restore tag launch-phase-2-start points to 542bfc2 (also the published Phase 1 approval tag). Close the PR to discard the proposal before merge; after merge use a revert PR. Existing unrelated working files were left out. No provider or production configuration was changed.
- Added bot verification before chat, throttling of failed logins, exact browser origins, safer error logging, stricter readiness, a draft privacy/contact view, advisory fixes and a PostgreSQL model-spend ledger covering both rewrites and answers. Spend defaults to zero. Request throttles still reset on restart and are single-instance. The ledger shares durable reservations across processes. Headers, validation, citations, weak-evidence refusals, themes and budget maths are retained.
- Tracked the gated preview and Render blueprint. Configured release/v3-rc with checksPass and an unconditional isolated database CI job. GitHub is still blocking jobs before execution due to account billing. Live deploy-on-green and rollback await the owner and Phase 3.
- Local evidence: clean npm ci on Node 22.23.5. Unit/HTTP tests 532 API + 7 web. Isolated PostgreSQL 16/pgvector integration tests 89/89. Typecheck, lint and production build passed. Full and production-only npm audits reported zero. A local Chrome check rendered the contact/retention notice. Synthetic boundary cases cover overridden instructions, prompt disclosure and personal advice. Live provider verification, model evaluations, staging and real-domain journeys: not measured.
- Applied the migrations and exact role SQL only on a disposable local database. Confirmed the web role reads the approved view, lacks raw chunk read and guidance update, and can reserve spend. Refresh role can update guidance and lacks counter-write access. Production grants remain unverified.
- Owner reports no connected contact inbox. Draft shows TO CONFIRM. Remaining evidence: monitored inbox, credential rotation/revocation, hard monthly provider cap and verified pricing, widget hostname and credentials, effective production roles, restore branch, retention, actual Render settings, working hosted CI and recovery drill. The measured local fixes do not close those release gates.
- [Owner steps, recovery and non-secret evidence](PHASE_2_OWNER_CHECKLIST.md) · [Exact role SQL](../db/launch-roles.sql). Review existing Render branch/auto-deploy binding before any merge that could affect production. Do not expose Ask, Budget or indexing on this approval.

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
