# WageWise UK launch progress

Updated 29 November 2026, 16:36 GMT. Resume here after an interruption. Phase 0 is awaiting approval. Resume at the approval checkpoint. Check the open PR and working tree before changing branches.

## Scope and schedule

| Phase | Status | Working estimate and exit evidence |
|---|---|---|
| 0 · Setup | awaiting approval | 15 minutes. Scope, repository baseline, deployment discrepancy and owner preparation recorded. |
| 1 · Baseline | not started | 1 hour initial audit. Allow extra time for database, model and conversation evaluations. Record each result and proposed fix. |
| 2 · Hardening | not started | 2 hours initial allocation. Verify fixes, shared limits, spend controls, credential rotation and restore drill. Re-estimate after findings. |
| 3 · Login | not started | 2 hours plus provider setup. Owner approves design before coding. Demonstrate server checks, expiry, sign-out and deletion. |
| 4 · Trust pages | not started | 1 hour plus owner review of wording and retention evidence. |
| 5 · Staging | not started | 2 hours plus provider and CI waits. Exercise complete journeys, alerts and rollback in isolation. |
| 6 · Domain | not started | 1 hour plus DNS, HTTPS and tester waits. Record each launch gate and supporting evidence. |
| 7 · Handover | not started | Several hours of observation. Deliver operating thresholds, residual risks and backlog. |

The nominal allocation through Phase 6 is 9h15 before approvals, DNS or retries. From a 16:35 GMT start it crosses midnight. Target verified progress today. Defer indexing and promotion when evidence is missing. Finish A requires every owner gate and a separate GO PUBLIC instruction. Finish B requires a working login on wagewise.uk and no-index. If login, safe hosting or domain setup is blocked, keep the last safe state and report deployment pending.

Preserve citations, refusal on weak evidence, deterministic budgeting and both themes. Managed passwordless login, email and provider ID only for account data, no question or budget history attached to users. Each phase gets its own branch, PR and exact owner approval before merging and applying its approved tag. Obtain a Git restore tag and, before database risk, an owner-created Neon branch with verified recovery instructions.

## Phase 0 evidence

- Read the project overview, release record, November public launch audit, workspace structure, package scripts, CI and local Render blueprint. Checked GitHub branches and workflow history. Local preview source includes pre-existing tracked and untracked edits. The Phase 0 commit contains this record alone. Inventory and reconcile those edits before relying on a clean-checkout baseline.
- Restore tag for committed baseline: launch-phase-0-start at 74a12aa. Starting checkout: deploy/private-demo. To return before merge, use git switch deploy/private-demo, which carries compatible edits across. The tag covers committed files only. Keep existing working files intact. No database changes.
- PR base is release/v3-rc at the starting commit. GitHub default main is six commits behind that release. Reconcile the reviewed candidate with main in Phase 5.
- Installed Node v25.8.0, npm 11.11.0, package-lock.json and npm workspaces. Project requires Node 22+ and both hosted CI and blueprint specify 22. Use Node 22 for comparable release measurements.
- Root commands: npm ci, npm run typecheck, npm run lint, npm test, npm run build. Database tests use npm run test:db with an isolated test database. Browser checks use npm run test:browser with a running app and Chrome. Evaluation scripts: npm run eval:retrieval, npm run eval:answers and npm run eval:conversations. Model runs require working provider access and consume budget.
- Local Render blueprint specifies one Node web service for web and API, manual deploy, branch deploy/private-demo, dependency install, production build and embedding warm-up, then node apps/api/dist/server.js. Its health check uses /api/health. The blueprint is untracked. Remote branch inventory returned main and release/v3-rc only. The Render account's actual service and branch need owner confirmation.
- CI configuration runs on pushes and PRs. Database steps are conditional on an isolated test secret. Latest visible freshness workflow on 23 November concluded failure. Current cause and release CI status require verification. Local disk showed 5.0 GiB available.
- Test output for this phase: application tests, evals, current vulnerabilities and deployment readiness **not measured**. Phase 1 owns baseline execution. Open risks from prior records include unverified credential rotation, production roles/content, answer-review records, provider limits and retention, and outstanding local deployment edits.

## Owner preparation

Have registrar and DNS management access, Render workspace access, Neon project access, Anthropic console access, GitHub Actions/billing access and a monitored contact email ready. Identify a login test inbox, trusted testers, the reviewer for the 66 answer decisions and someone to check privacy wording. Keep passwords, tokens and connection strings in the relevant secret manager.

For read-only deployment confirmation, open Render Dashboard → workspace → intended web service → Settings → Build & Deploy. Read the linked repository, branch and auto-deploy setting. If the workspace has no service for this project, record “no service”. Return only the setting names/values above, the registrar or DNS host name and the public contact address when available. Leave DNS and service settings untouched during setup.

Next owner checkpoint: APPROVE PHASE 0.
