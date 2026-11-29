# WageWise UK

A source-grounded chatbot for UK money questions. It answers only from licence-approved GOV.UK guidance, cites every claim and says so when it doesn't know. It also includes guidance search, a link directory and a payday budget calculator.

**Independent portfolio project, not affiliated with or endorsed by GOV.UK, the UK Government, MoneyHelper or the FCA. General information only, not financial advice.**

The full explanation (product, architecture, sources, results, limitations) is in **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)**. A 60–90 second walkthrough is in [docs/DEMO.md](docs/DEMO.md).

For the current release branch, spending controls, deployment gates and owner settings, see [launch progress](docs/LAUNCH_PROGRESS.md) and the [Phase 2 checklist](docs/PHASE_2_OWNER_CHECKLIST.md). Chat requires a migrated spend ledger, verified model rates and positive daily and monthly limits.

## Run it

Needs Node.js 22+, a [Neon](https://neon.tech) Postgres database with pgvector, and an Anthropic API key.

```bash
npm install
cp .env.example .env     # then fill it in; never commit it or paste it anywhere
npm run db:migrate       # create the schema
npm run ingest           # fetch and store the 25 GOV.UK guides
npm run ingest:check     # later: compare GOV.UK with the store, changing nothing
npm run embed            # embed approved guides (downloads a 133 MB model once)
npm run dev              # API on :3001, web on :5173
```

## Checks

```bash
npm run typecheck && npm run lint && npm test && npm run build
npm run test:db          # needs TEST_DATABASE_URL on a separate Neon branch
npm run test:browser     # needs Chrome and `npm run dev` running; makes 10 chat requests
```

## Working on content

```bash
npm run licence:review -- --list
npm run licence:review -- --path /guide --decision approved --reviewer "Your Name"
npm run ingest && npm run embed && npm run eval:retrieval
npm run eval:answers -- --label my-change    # answer quality, real model; small API cost
npm run eval:conversations -- --label my-change    # multi-turn quality, real model
npm run review:sheet -- --commit <hash>    # rebuild the priority human review after answers change
```

**Status:** a release candidate for private demos, verified as described in [docs/RELEASE.md](docs/RELEASE.md). It isn't deployed. The owner reports reviewing the 66 priority answers, but the decisions aren't recorded. Before a public release, that review must be recorded, the rest of [docs/ANSWER_REVIEW_CHECKLIST.md](docs/ANSWER_REVIEW_CHECKLIST.md) completed, and the Neon password reset.

After changing the approved guides, recheck `SEARCH_MIN_SIMILARITY` and `ANSWER_MIN_SIMILARITY` against the benchmarks. See [docs/LICENCE_REVIEW.md](docs/LICENCE_REVIEW.md) and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

GOV.UK content: *Contains public sector information licensed under the Open Government Licence v3.0.*
