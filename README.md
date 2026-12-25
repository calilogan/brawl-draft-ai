# BrawlDraftAI

Live anonymous HTTPS: **https://brawldraftai.onrender.com**, on Render Free with Neon Free persistence. See the [deployment and recovery guide](docs/RENDER_NEON_DEPLOYMENT.md) and [measured verification report](docs/RENDER_NEON_VERIFICATION.md). No visitor login or payment is required. Original Windows files and recovery materials are preserved; the final check found its previous public supervisor stopped.

Open **Draft chat** for typo-tolerant setup, grouped bans, natural corrections, guided conversation and actionable Top 3 picks/pairs (expand to five). Chat and voice share one validated command session and batch undo history. See the [friendly chat guide](docs/FRIENDLY_CHAT.md) and [evaluation and verification report](docs/FRIENDLY_CHAT_REPORT.md). Run its desktop/mobile browser suite with `npm run test:friendly`; the previous chat suite remains available with `npm run test:chat`.

Press **Start Voice Coach** for an opt-in hands-free drafting session, or **Open voice coach** for typed commands and settings. The conversational coach supports grouped bans, corrections, undo/redo, current map selection, actual optimizer pairs and full snake drafts. Audio replies are optional. See [commands, privacy and browser limitations](docs/CONVERSATIONAL_VOICE.md) and the [conversational verification report](docs/CONVERSATIONAL_VOICE_REPORT.md). No account or paid speech API is required.

A working, season-aware Brawl Stars draft assistant built with Next.js, TypeScript, React and Tailwind CSS. Phase 5 adds a deployable private beta, immediate local draft actions, durable seasonal refresh, explicit-consent match feedback, private pregame research logging, deletion controls and deployment/backup tooling. Existing datasets, models, draft rules and public probability gates are preserved.

## Free public access on Windows — current mode

Earlier Oracle Always Free preparation remains available as an unused alternative in [the Oracle guide](docs/ORACLE_DEPLOYMENT.md) and [its verification report](docs/ORACLE_VERIFICATION.md). The newer Render + Neon request supersedes that target.

Anyone with the generated URL can open the dashboard and draft immediately: **no login, email, password, account, subscription or visitor API key**. Browser saves, current-season selection, bans, both snake-draft orders, recommendations, joint pairs, simulations and team comparison remain available. Public match-result collection and public win probabilities are disabled.

```powershell
Set-Location C:\Users\HP\Desktop\Brawl_Stars
npm run public:up
```

This workspace is installed and initialized. The launcher discovers the real temporary HTTPS hostname, configures the exact public origin, then opens the protected loopback gateway on 3001 in front of Next on 3100. Cloudflare starts **without `--allowed-mail`**. Stop cleanly with `npm run public:stop`; take an encrypted snapshot with `npm run public:backup`. Stop before rebuilding. Do not forward raw backend ports from the router.

See [beginner startup, security and migration instructions](docs/PUBLIC_FREE_ACCESS.md) and [actual verification results](docs/PUBLIC_FREE_REPORT.md). The PC must stay awake/online; each launch creates a new hostname. Quick Tunnel is temporary test hosting.

The latest [interface review and test report](docs/UI_REVIEW_REPORT.md) covers persistent selected-mode/map context, explicit defaults, the five-step workflow, visible Top 5 picks, counterpick warnings, evidence attribution and desktop/mobile/WebKit checks. Run the focused browser suite with `npm run test:ui` against the isolated public preview.

## Free private beta on Windows — optional historical mode

The current free-first option uses the existing PC and Cloudflare's **email-protected** Quick Tunnel. A fresh stable secret, real-beta databases and encrypted backups live under `.data/private-beta`, separately from verification previews. The launcher requires individual approved emails and locks the exact temporary HTTPS origin before forwarding traffic. No anonymous fallback, public win percentages, hosting purchase or domain purchase is enabled.

```powershell
node scripts/install-staging-tools.mjs
node scripts/install-cloudflared.mjs
npm run beta:init
npm run beta:testers -- add
npm run build
npm run beta:up
```

This workspace is already initialized with the two owner-approved addresses. For later launches use `npm run beta:up`; to stop safely use `npm run beta:stop`, and for an encrypted snapshot use `npm run beta:backup`. A new tunnel means a new URL and browser storage/cookie origin. Do not rebuild while testers are connected.

See [exact beginner PowerShell steps and privacy/recovery limits](docs/FREE_PRIVATE_BETA.md), [actual verification and remaining remote acceptance](docs/FREE_BETA_REPORT.md), and [conditional Oracle Arm64 migration/x86 fallback](docs/ORACLE_FREE_MIGRATION.md). The Oracle path has not been executed and no cloud resources were created.

## Phase 5.1 private staging

An authenticated Caddy HTTPS preview, isolated staging Compose stack, recipient-encrypted backups, tested local recovery/previous-build rollback, worker health/scheduling and measured concurrent usage are now included. **No remote/public deployment or purchase occurred. Linux container execution and off-host recovery still require a supplied host.** Public win probabilities remain disabled.

```powershell
node scripts/install-staging-tools.mjs
npm run staging:init
npm run build
npm run staging:local
```

Run `staging:init` only for a first setup; skip it when `.data/staging/server.env` already exists (initialized in this workspace). Open **https://localhost:3443** using credentials from the private local `.data/staging/tester-credentials.json` file. The internal CA is not system-trusted; the staging guide explains the local browser warning and secure tester access. Nothing binds to a public interface. Next uses loopback port 3002 behind the proxy.

Read the [Phase 5.1 readiness decision](docs/PHASE51_REPORT.md), [exact staging setup and Linux verification](docs/PHASE51_STAGING.md), [beginner official API setup](docs/PHASE51_OFFICIAL_API.md), [encrypted recovery runbook](docs/PHASE51_RECOVERY.md) and [beta acceptance checklist](docs/PHASE51_BETA_CHECKLIST.md). Checkpoint: `phase5-checkpoint` (`e68c94f`).

## Phase 5 private beta

Manual drafting needs no official token or Python service. Submitted series results remain **user-reported**; authorized battle-log checks verify official records without asserting game/series granularity. Public numerical win probabilities remain disabled. No hosting was purchased or public deployment performed.

```powershell
cd C:\Users\HP\Desktop\Brawl_Stars
npm ci
Copy-Item .env.example .env.local
npm run dev -- --port 3001
```

Open [BrawlDraftAI locally](http://127.0.0.1:3001). Copy the environment template only for a first installation; preserve an existing `.env.local`. For production mode, set a private random `BRAWLDRAFT_BETA_SECRET` of at least 32 characters and the exact `BRAWLDRAFT_PUBLIC_ORIGIN` in `.env.local`, then run `npm run build` and `npm run start -- --port 3001`. Without that production secret, manual drafting remains available and beta writes are disabled.

After completing a draft, the optional feedback panel can lock a private pregame research score, record a genuine result and delete this browser's stored data. Optional player-tag consent is separate. Do not submit test outcomes to the real beta database; browser tests use isolated preview storage.

- [Deployment, costs, Docker/HTTPS, refresh, backups and recovery](docs/PHASE5_DEPLOYMENT.md)
- [Official API token and IP setup](docs/PHASE5_OFFICIAL_API.md)
- [Beta data provenance, prospective limits and security assessment](docs/PHASE5_DATA_AND_SECURITY.md)
- [Phase 5 delivery and verification report](docs/PHASE5_REPORT.md)

Commands: `npm run data:season`, `npm run ops:watch`, `npm run ops:backup`, `npm run ops:restore -- BACKUP_FOLDER NEW_EMPTY_FOLDER`, `npm run beta:evaluate`, and `npm run ml:prospective -- check-config`. Python research tools require the pinned Python 3.12 environment described below. No automatic retraining or promotion is configured.

Verify with `npm run typecheck`, `npm test`, `npm run ml:test`, and `npm run build`. For the isolated production browser suite, start `node scripts/preview.mjs`, then in a separate PowerShell set `$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:3001'` and run `npm run test:e2e`. The harness uses loopback, no official token, a temporary test key and `.data/phase5-verification/` databases. Before this phase: `phase45-checkpoint` (`ae3ec3a`).

## Phase 4.5 competitive intelligence

- Keep the legal greedy baseline unless a separate multi-policy sample supports a proposed replacement. Exact final picks use one complete-team score; response search retains distinct opponent branches.
- Compare two legal decisions, inspect vulnerability changes and dangerous responses, and see why a baseline was retained or a search proposal accepted. Four opponent policies remain clearly separated from observed pick rates.
- Frozen suite: **208 positions**, 104 development / 104 held-out, all **26 catalog maps / six modes**. Held-out simulator mean gains over greedy: **+1.31 to +1.46 index points**, with one regression position under three policies. Mean comparison against Phase 4A remains mixed; these results establish no actual match-win improvement.
- Isolated 104-position latency: **175 ms mean / 403 ms p95**, cached mean **12 ms**. Public win probabilities remain disabled.
- Official outcome collection now requires an explicit operator consent flag. `npm run ml:prospective -- check-config` makes no network request and prints only redacted readiness.
- Verification: **134 TypeScript tests, 35 Python tests and 20 browser/API tests passed**, plus type checking and the production build.

See the [Phase 4.5 delivery report](docs/PHASE45_REPORT.md), [full competitive benchmark and failure analysis](docs/PHASE45_BENCHMARK.md), [official API/consent guide](docs/PHASE45_OFFICIAL_API.md), [acceptance protocol](config/competitive-acceptance.json) and [saved results](data/strategy/phase45/benchmark.json). Pre-change checkpoint: **`phase4a-checkpoint`** (`9a5e437`).

Reproduce with `npm run strategy:competitive:develop`, `npm run strategy:competitive:benchmark`, then run `npm run strategy:competitive:latency` in isolation and `npm run strategy:competitive:report`. Future tuning requires a new held-out scenario set. All older phase scripts remain available.

## Phase 4A strategy lab

- Top 5 opening/single picks, jointly evaluated two-brawler combinations with player-slot assignments, and exhaustive eligible final-pick analysis.
- Realistic and adversarial stochastic enemy policies, seeded Monte Carlo continuations, bounded beam search, contextual whole-team roles/objectives/counters, complementary ban-set search and freshness-aware caching.
- Balanced, defensive and aggressive styles; independent scenario exploration, enemy simulation, alternative picks, undo/replay/reset, style comparison and hypothetical complete tactical reports.
- All results are **heuristic/evidence strategic indices**. No public game/series win odds were enabled. Policy sampling weights, observed pick rates and simulated frequencies are separately labeled.
- Six predefined development positions selected a scoring profile; eight separate positions show mixed gains/regressions against greedy. An isolated 27-run latency check measured 273 ms mean / 581 ms p95, with cached mean 13 ms. These checks do not establish real Ranked win improvement or professional expert validation.

See the [full Phase 4A delivery report](docs/PHASE4A_REPORT.md), [API/search design](docs/PHASE4A_API.md), [fixed scenario definitions](config/strategy-scenarios.json), [benchmark](data/strategy/phase4a/benchmark.json) and [latency measurements](data/strategy/phase4a/latency.json). Pre-change checkpoint: **`phase375-checkpoint`** (`3ecff3a`).

Run `npm run strategy:develop`, then `npm run strategy:benchmark` to reproduce the fixed study; `npm run strategy:latency` measures latency separately. New tuning requires new held-out positions. No Python service is needed for strategy analysis.

## Phase 3.75 validation and readiness

- Audited all **99,999** individual-game records again: no remaining invalid/duplicate events; **zero observations after model freeze**. The public release remains unchanged. Ranked classification stays publisher-preserved, exact patches/ranks stay unknown, and these records cannot supply a new untouched prospective test.
- Completed **four fixed rolling origins** and **62,560 nonoverlapping evaluation games**, comparing CatBoost, regularized Logistic Regression, LightGBM, constant, map-prior and smoothed-composition baselines. Pooled CatBoost diagnostics: AUC **0.61417**, log loss **0.67220**, Brier **0.23976**, accuracy **58.30%**, ECE **0.00568**. Refitted procedure diagnostics are not one frozen model's independent future results.
- Time/player-component bootstrap ranges, per-map/mode/unknown-patch calibration, rare/new-brawler support, player-disjoint subsets and distribution-shift diagnostics are retained. **97.82%** of pooled games lie in one player-connected component; independent match ESS is unknown. Narrow time-only ranges cannot certify generalization.
- A release flag alone can no longer enable percentages. Artifact identity, exact patch/rank/outcome scope, prospective validation, uncertainty/calibration, map/brawler support, freshness and a train-fitted composition-distribution screen must pass. Otherwise the app states: **“Insufficient reliable data for a calibrated win-probability prediction.”** Existing statistical/mechanics recommendations remain active.
- A real empty future final cohort is registered locally. Immutable shadow forecasts, authorized official outcome matching, separate monitoring/final datasets, sealing and one-time final evaluation are implemented. **Zero real prospective forecasts/outcomes were collected**; the official token/seeds are unconfigured. The optional worker collects/monitors every six hours and proposes retraining weekly without automatically training, inspecting final metrics or promoting models.
- Legal candidates, enemy responses, next-slot-safe double picks, bounded beam search, seeded Monte Carlo continuations and risk-sensitive empirical/heuristic indices are ready for Phase 4 research. **Prediction-driven optimization remains unjustified.** No serving weights were replaced.

Read [delivery/readiness report](docs/PHASE375_REPORT.md), [full validation results](docs/PHASE375_VALIDATION_REPORT.md), [dataset re-audit](docs/PHASE375_DATA_REPORT.md) and [prospective/lifecycle operations](docs/PHASE375_OPERATIONS.md). The pre-change state is saved as **`phase35-checkpoint`** (`a19222e`).

## Phase 3.5 data and model study

- **99,999 unique decisive individual-game records** from a public downstream release in the MIT-licensed `mctatge/Brawlstars-Draft-Tool` repository; **99,954 do not overlap the original Phase 3 IDs**. Competitive battle types are preserved by the publisher, not independently authenticated by this application against the official API. Coverage: 25 maps, six modes and 107 brawlers, 15–19 October 2026. All exact patches and verified historical skill remain unknown.
- Separately retained **83,360 Hugging Face source-set observations**, including **78,606 additional set records**. Those outcomes have different semantics and are never pooled into the main per-game experiment. The two cohorts overlap in 819 canonical events; the inventory union is not an independent training sample count.
- Source-byte digests, normalized gzip digests, source/version/license attribution, cross-source/perspective deduplication, conflicting-event quarantine, missingness and effective-sample indicators are saved in `data/expanded/`. Raw player tags are hashed in retained artifacts. The original `data/baseline/` and `data/models/` remain unchanged.
- New fixed model comparisons use a common retrospective out-of-time test after the original observed period. Model selection, calibration fitting, calibration-method selection and final testing use separate chronological partitions, with repeated six-player groups and original Phase 3 IDs excluded from holdout overlap.
- All **18 candidates** completed. On **8,224 identical test games**, the frozen Phase 3 model versus the validation-selected CatBoost experiment scored AUC **0.5746 → 0.6065**, log loss **0.68801 → 0.67556**, Brier **0.24736 → 0.24134**, accuracy **55.25% → 57.96%**, and ECE **0.03747 → 0.00657**. These are improved point estimates; only three six-hour test blocks and substantial repeated-player dependence prevent a robust generalization claim. Temperature calibration improved the new model's test ECE from **0.01033 to 0.00657**, with a very small log-loss improvement.
- Raw per-game map rates now support the existing recommendations. Other-map brawler priors smooth sparse map cells; matchup and synergy residuals remain distinct from individual map strength. Published BrawlZone aggregates keep separate denominators. Source freshness is based on actual observation dates as well as retrieval times.
- The prediction panel exposes a **Phase 3.5 study** with common-test comparisons and an all-experiment report. No experiment automatically replaces the preserved public model or enables lineup percentages. The statistical priority indices remain explicitly uncalibrated.

Read [Phase 3.5 delivery report](docs/PHASE35_REPORT.md), [source research](docs/PHASE35_SOURCE_RESEARCH.md), [actual collection/quality report](docs/PHASE35_DATA_REPORT.md) and [model comparison](docs/PHASE35_MODEL_REPORT.md). The original Phase 3 state is preserved in Git as **`phase3-checkpoint`** (`147ba9fc`).

**Current release status:** the active Phase 3 CatBoost model retains its **selected last-observed-game** target. The new Phase 3.5 CatBoost research bundle uses actual aligned per-game compositions/outcomes but still lacks representative sampling, verified patch/rank context and prospective validation. Neither qualifies for public game/series probabilities. Evidence/mechanics recommendations remain active with expanded real per-game support. Prediction-driven Phase 4 optimization is not ready for deployment.

## Phase 3 delivery

- Independently audited 4,754 retained records: 4,745 decided games, nine draws, zero duplicate canonical identities, 25/26 maps and 107/108 released brawlers; all patch IDs unknown.
- Four chronological partitions after a 30-minute embargo: **2,546 training / 643 model-selection / 644 calibration / 669 untouched test** games. Match IDs and timestamp groups do not overlap. Historical features freeze at the training cutoff; player IDs, series results and undocumented skill fields are excluded.
- Eight bounded candidates across logistic regression, CatBoost and LightGBM. CatBoost depth 5 won validation selection. Its calibrated test ROC-AUC is **0.5761**, log loss **0.6883**, Brier score **0.2475**, accuracy **54.41%**, ECE **0.0514**. Calibration improved its fitting holdout but worsened untouched-test log loss/ECE relative to the raw model; no test-informed replacement was selected.
- Exported model weights, frozen histories, actual held-out predictions, calibration bins, split membership, Python/TypeScript parity fixtures and reproducible scripts.
- Prediction APIs, bounded batches and legal candidate completion analysis enforce release, season, patch, freshness and sample-support checks. Missing support retains explicit fallback. The IID BO3 formula is implemented and tested but requires a qualified single-game probability.

See [Phase 3 report](docs/PHASE3_REPORT.md), [independent dataset audit](docs/PHASE3_DATA_AUDIT.md), [model evaluation](docs/PHASE3_MODEL_REPORT.md) and [machine-readable evaluation](data/models/evaluation.json).

## Phase 2 delivery

- **6,000 real source rows retrieved; 4,754 canonical observed games retained**, including 9 draws. Incompatible mirrored lineups and out-of-pool maps are counted as exclusions.
- **25 maps / 250 published brawler rows** from BrawlZone, kept separate from the raw match sample. Exact source attribution, timestamps, denominators, rounded-rate limits and unknown patches are visible.
- Local normalized SQLite history, a PostgreSQL migration design, persistent provider cache and a separate periodic refresh worker.
- Top-five live evidence-assisted priorities, legal joint double-pick companions, contextual observed matchup residuals, and bounded complementary ban-set search.
- Leakage-aware chronological feature CSV/JSONL exports and actual baseline evaluation for later CatBoost/LightGBM work.

See [Phase 2 sources and pipeline](docs/PHASE2_DATA_PIPELINE.md), [implementation plan](docs/PHASE2_PLAN.md) and [real baseline provenance](data/baseline/README.md). All original draft, roster, save, share, rewind and lower-rank workflows remain available.

## Install and launch

Use Node.js **24+** (Node 24 LTS recommended) and npm. Native SQLite is included in Node; no database server is needed. On Windows PowerShell:

```powershell
cd C:\Users\HP\Desktop\Brawl_Stars
npm ci
npm run dev
```

Open **http://127.0.0.1:3000**. No API key, Python service, external database or account is required to use the bundled evidence, trained-model runtime and draft workspace. If PowerShell blocks npm.ps1, use `npm.cmd` for the same commands. If another app already uses port 3000, run `npm run dev -- --port 3001` or `npm start -- --port 3001`.

For the production build:

```powershell
npm run build
npm start
```

The dev/build scripts explicitly select Webpack: the installed Turbopack compiler crashed while creating its PostCSS subprocess on the development machine. The supported Webpack compiler successfully builds the same Next.js application.

## Use the application

1. Choose a game mode and map. Inspect the actual layout and the editorial terrain profile.
2. Choose your rank. Mythic and above use Best-of-3 bans and a 1-2-2-1 snake draft. Diamond uses bans and All Pick; lower ranks use All Pick without bans. All Pick is recorded one selection at a time without implying turn advantage.
3. Use all-maxed simulation or configure **three independent friendly-slot rosters** of confirmed Power 11 brawlers. Seasonal trials are automatically eligible. This conservative personal mode uses Power 11 even at lower ranks that permit Power 9.
4. Start drafting. Enter three bans per team, where applicable. Opposing teams may reveal the same blind ban; same-team duplicates are disallowed. Enemy bans remain unknown until entered.
5. Indicate which team picks first. Pick cards and the timeline identify the next team automatically.
6. Select from the searchable legal pool or the top five evidence-assisted suggestions. Review raw/smoothed observed rates, counts, source links, uncertainty and remaining-counter risks. Consecutive friendly turns show a jointly evaluated companion that is legal for the next roster slot.
7. Review the final team reports, role coverage, contextual matchup matrix and model panel. Inspect version, observed-data age, held-out metrics and release reasons. The bundled model withholds win probabilities because its observed-last-game target is not a validated ordinary single-game outcome sample.

Undo reopens the previous step. Clicking an earlier pick removes it **and all subsequent picks** so the draft can be replayed legally. Reset keeps map, rank, and roster preferences. Changing these preferences requires a reset.

Sessions autosave in localStorage. Save up to 20 named-by-context draft snapshots, restore or delete them, export/import JSON, or share a URL with the draft in its fragment. Share links include roster selections but no player tags or API tokens. Browser-only saves do not sync between devices.

## Current data and refresh

The initial snapshot was independently checked on **19 October 2026**: Ranked Season 50, Brawl Ball featured, 26 maps, Pearl/Byron/Sirius trials, and 108 released brawlers in the metadata catalog. Season information is **community sourced**, not an official Supercell seasonal API response.

- [BrawlZone season pool](https://brawlzone.net/ranked)
- [Supercell rank-format rules](https://support.supercell.com/brawl-stars/en/articles/about-ranked-3.html)
- [BrawlAPI metadata documentation](https://brawlapi.com/new)
- [2026 Championship rulebook, §6.5.3](https://assets.blast.tv/rulebook/Brawl_Stars_Championship_2026.pdf), documenting blind-ban overlap semantics; tournament global bans/release restrictions are not applied to Ranked.

The browser checks sources on opening and hourly. The backend caches successful results for 30 minutes, coalesces concurrent refreshes, times out sources, and preserves the previous snapshot on failure. The freshness window is 36 hours. **Fetching ordinary map metadata does not verify a Ranked pool.** Effective date means observed active, not an asserted season start date. Balance patch identity is unknown and no patch-strength adjustment is applied.

Refresh the committed catalog and download available portraits/layouts:

```powershell
npm run data:refresh
```

Rebuild/restart after a disk snapshot update. Source parsing fails closed if the provider layout changes. Missing portraits use a labeled fallback; at implementation time the provider returned 404 for Cosmo and Vince portraits. See [data sources and manual updates](docs/DATA_SOURCES.md).

Refresh statistical evidence and export features from the preserved baseline:

```powershell
npm run data:evidence -- --rows 6000
npm run data:features
```

Keep statistical data updated in a separate terminal:

```powershell
npm run data:watch
```

The worker runs on start and every 12 hours (minimum configurable interval six hours). It uses a persistent local cache, bounded requests and atomic publication. A compatible Phase 3.5 per-game cohort is preserved while published provider quotations refresh; new HF set labels remain separate in SQLite. The web server reloads the snapshot on a 30-second cache and the browser refreshes selected-map evidence every 15 minutes. Data rows expire for ranking after 72 hours, including the expanded cohort's original observation cutoff. Fresh provider quotations can remain usable after the match cohort expires. A source failure retains timestamps or leaves an explicit fallback, never fabricated statistics. The original metadata/assets command remains `npm run data:refresh`.

When trained model weights exist, routine collection exports to ignored `.data/evidence-refresh/`, preserving the frozen `data/baseline/` and its reproducibility hashes. Explicit `npm run data:evidence -- --write-baseline` replaces that reference cohort for a deliberate new baseline experiment; the periodic worker never passes this flag. To advance the expanded game cohort itself, explicitly collect, audit and publish a new source version using the Phase 3.5 commands below. The worker does not automatically redownload the large release or retrain models.

Hugging Face data is publisher-attested Ranked and MIT-licensed. Direct official battle-log collection is optional: configure the existing server token plus comma-separated `BRAWL_STARS_SEED_TAGS` in `.env.local`. Generic API battle type `ranked` is quarantined as ambiguous; it is never automatically treated as competitive. Public map statistics and independently normalized match counts are never pooled.

## Reproduce ML training (optional)

The app serves portable numerical models in Node.js; Python is needed only for training and Python pipeline checks. Use **Python 3.12**, independently of the Node requirement. From the repository root on Windows:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r ml/requirements.lock.txt
npm run ml:test
npm run ml:train
npm test
npm run build
```

On Linux/macOS use `python3.12 -m venv .venv` and `.venv/bin/python -m pip install -r ml/requirements.lock.txt`, followed by the same npm commands. `ml/requirements.txt` lists direct dependencies; the lock file records the verified environment. The training seed is 24019 with four CPU threads. Exact floating-point results can vary across hardware/library platforms. Model hashes depend on data and environment; inspect regenerated metrics before promotion.

`npm run ml:train` audits/splits the baseline, trains all three families, selects using validation only, calibrates on a separate holdout and then evaluates test. It writes `data/models/`; restart/rebuild the app to use a new bundled model. This does not change the dataset's target limitations or automatically authorize releasing probabilities. Retained source rows remain `data/baseline/observed-games.jsonl`; Phase 2 feature exports are preserved but Phase 3 rebuilds its own features and four-way split. Refreshing Phase 2 evidence does not retrain the model or advance its data cutoff.

### Phase 3.5 reproduction

The compressed, normalized datasets are included, so no provider key or source download is required to reproduce the model study. From the repository root, using the same Python 3.12 `.venv`:

```powershell
npm run data:profiles
npm run ml:improve
npm run ml:plot-improvement
npm run ml:test
npm test
```

`ml:improve` writes `data/experiments/phase35/` and preserves all 18 model candidates' held-out results, calibration methods and frozen Phase 3 comparison. Its selected research bundle is Python/joblib, not an automatically deployed web model. It does not overwrite `data/models/`. The included per-game `.jsonl.gz` is read directly; an ignored uncompressed working copy is optional. Re-running after a test has been viewed is reproduction, not a new untouched experiment.

For optional source recollection (network required, no API token needed for these public providers):

```powershell
.\.venv\Scripts\python.exe -m pip install -r ml/requirements-phase35.txt
npm run data:expand -- --rows 100000
npm run data:collect-games -- --rows 100000 --release-metadata data/expanded/release-manifest.json
npm run data:audit-expanded
npm run data:publish-expanded
```

The Hugging Face collector verifies the public MIT dataset card and Parquet digest; Parquet sampling needs pinned PyArrow 26.0.0. The per-game collector verifies the public release's full SHA-256 digest and pinned repository license before parsing, filters queue/map/mode/outcome eligibility, then selects a bounded deterministic outcome-independent hash sample. The approximately 400 MB raw source stays in ignored `.data/`; committed normalized gzip files are much smaller. A rolling release may change: use the recorded pinned release metadata/cache to reproduce the original collection, and fail closed on a digest mismatch. No token workaround is used if a public source becomes unavailable.

`data:publish-expanded` writes the existing evidence snapshot atomically. It retains published provider statistics separately and caps per-map counter/pair/trio payloads by sample support, not extreme outcomes. The server/browser use the existing reload intervals. New evidence never silently retrains or promotes a probability model.

## Optional authorized player roster import

Copy `.env.example` to `.env.local` and set a token from [the official developer portal](https://developer.brawlstars.com/). Restrict the token to the server’s public IP. Restart the application.

```dotenv
BRAWL_STARS_API_TOKEN=your_server_side_token
```

In Configure roster → Personal rosters, select a friendly slot and enter a player tag. The server imports only released brawlers explicitly reported at Power 11. Missing token, invalid tags, API failures, incomplete rosters, and unauthorized token/IP combinations show actionable errors. Tokens never enter the client bundle. Import does not infer Hypercharges, Buffies, equipped gears, or proficiency from absent API fields. Manual roster selection always works.

## Tests and verification

```powershell
npm test
npm run typecheck
npm run build
```

The unit tests cover exact turn order in both orientations, three picks per team, ban capacities and overlap semantics, banned/duplicate/unreleased/roster exclusions, invalid state rejection, rank formats, undo/rewind, source parser failures, freshness expiry, context-sensitive recommendations, null probability contracts, and **80 complete legal-draft round trips**.

With a server running in another terminal:

```powershell
npm run test:e2e
```

On Windows the tests use installed Microsoft Edge. On Linux/macOS install the test browser once with `npx playwright install chromium`. `PLAYWRIGHT_BASE_URL` can point at another local port. Browser tests exercise the real server, complete a full ban/draft flow, check save/restore and rewind, verify personal-roster filtering and mobile overflow, and reject illegal API actions. Screenshots are written to `docs/screenshots/` and failure traces to `test-results/`.

For deterministic tests that must keep the committed season/trials, start the server with `$env:BRAWLDRAFT_OFFLINE='1'` in PowerShell (or `BRAWLDRAFT_OFFLINE=1 npm start` on Linux/macOS). This mode visibly labels the bundled snapshot and never advances its verification timestamp. CI uses it so seasonal rotation changes cannot make browser expectations flaky.

Windows managed sandboxes may deny compiler subprocesses, browser launches, loopback networking, or Vitest temporary renames. Run the same commands in a normal local terminal if that happens; no application permissions are required.

## Architecture and API

- `src/lib/draft.ts`: pure, deterministic state transitions and replay validation, shared by browser and server.
- `src/lib/engine.ts`: map fit, mechanics-based matchup signals, complementary roles and remaining-counter risk.
- `src/lib/evidence/`: canonical ingestion, SQLite storage, published-stat parsing, statistical estimates, evidence indexes, joint draft optimization and feature extraction.
- `src/lib/profiles.ts`: documented ordinal map profiles and curated mechanics, with explicit class priors for unreviewed brawlers.
- `src/lib/season.ts`: live verification, freshness, cache, and last-snapshot fallback.
- `src/lib/prediction.ts`: server prediction provider with legality, release, freshness, season, patch and coverage gates.
- `src/lib/ml/runtime.ts`: portable logistic/tree inference and unordered, team-symmetric feature extraction using frozen training history.
- `src/lib/model-draft.ts`: all-legal-candidate assessment, bounded map-priority completions, exact final-pick scoring and labeled fallback.
- `ml/`: reproducible training, metrics, held-out calibration and leakage tests. `data/models/` contains the trained artifacts and evaluation evidence.
- `src/app/api/[...path]/route.ts`: stateless REST endpoints with schema validation and server-enforced legality.
- `src/components/`: responsive, accessible draft workspace, board, roster/pool, coach and analysis components.
- `src/data/catalog.json` and `public/assets/`: portable offline fallback.

See [architecture and API contracts](docs/ARCHITECTURE.md), [heuristic rules](docs/HEURISTICS.md), and the unmodified [complete project brief](docs/PROJECT_BRIEF.md).

New Phase 3 endpoints (all prediction requests replay-validate draft legality):

| Endpoint                                               | Purpose                                                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `GET /api/model/status`                                | Trained model version, release reasons, sample counts and held-out metrics                      |
| `GET /api/model/report`                                | Full machine-readable evaluation and provenance                                                 |
| `GET /api/model/improvement`                           | Phase 3.5 cohort and common-test comparison; separate from the active model                     |
| `GET /api/model/improvement/report`                    | All 18 experiments, calibration results, uncertainty, splits and release decision               |
| `GET /api/model/validation`                            | Phase 3.75 rolling periods, cluster limitations and production decisions                        |
| `GET /api/model/validation/report`                     | Complete period/model/map/mode/patch validation with exploratory cluster ranges                 |
| `GET /api/model/reliability`                           | Artifact-bound reliability evidence; currently rejected                                         |
| `POST /api/predict/lineup` or `/series` with `{state}` | Qualified complete-lineup probabilities or explicit nulls/reason                                |
| `POST /api/predict/batch` with `{states}`              | Up to 32 validated states, one loaded model and observation time                                |
| `POST /api/predict/candidates` with `{state}`          | Every legal next pick, component indices, remaining positions and qualified completion analysis |
| `POST /api/recommend/picks` with `{state}`             | Existing Top 5 plus model assessment; exact qualified final-pick shortlist may be reranked      |

Public endpoints never expose the internal research target score as an ordinary win probability. Partial completion means/ranges are labeled scenario sensitivity, not expected draft win rates. The UI uses abortable server advice with immediate local fallback; early-stage evidence ordering remains unchanged. Scenario scoring is bounded to 384 attempted complete lineups, uses one shared map-priority pool and reapplies actual roster/ban rules at every position. The lower-level research scorer supports batches of 256 complete lineups for future simulations; it does not assert deployment eligibility.

## Phase 4 and later

Phase 3.75 now supplies legal heuristic/empirical simulation foundations in `src/lib/draft-simulation.ts`. They can support Phase 4 research without predicted win probabilities: candidate/enemy enumeration, joint double picks, bounded beam exploration, seeded Monte Carlo continuations and risk-sensitive scenario indices. These functions never import a model probability. See [operations](docs/PHASE375_OPERATIONS.md) for prospective logging, final-holdout protection, monitoring and the disabled-until-qualified retraining/promotion architecture.

Next: collect unbiased per-game outcomes through authorized sources, verify patch and rank attribution, expand map/brawler interaction coverage, evaluate across longer unseen-player/patch windows and validate calibration before releasing odds. Only then use qualified model scores in Monte Carlo continuations or game-theoretic search. A learned opponent policy, true series targets and a neural experiment require more suitable data.

Phase 3 has trained research weights and a fitted calibrator, but **no released calibrated victory model**. Neural training was skipped because the sample does not support it. There is no learned enemy-pick policy, full minimax search, account authentication, cloud synchronization, background model retraining or public deployment. Joint picks/bans retain bounded evidence-assisted searches. Source partition numbering differs from the app's Ranked label and is preserved; active date/map matching is provisional. Patch IDs and exact historical rank tiers remain unknown. No direct official match collection was performed without a configured token.

Before public multi-instance deployment, replace the per-process request limiter with a shared trusted-proxy-aware limiter, establish a persistent refresh store and observability, and review provider terms and the [Supercell Fan Content Policy](https://supercell.com/en/fan-content-policy/). Phase 1 stores no draft or player tag on the server.

## Attribution

This material is unofficial and is not endorsed by Supercell. For more information see [Supercell’s Fan Content Policy](https://supercell.com/en/fan-content-policy/). Game assets © Supercell. Metadata and images: BrawlAPI / Brawlify. Season pool: BrawlZone, citing Brawl Stars Wiki (CC BY-SA). Published statistical quotations: BrawlZone, with source links. Source-set compilation: EliF77, MIT license retained. Per-game export: [mctatge/Brawlstars-Draft-Tool](https://github.com/mctatge/Brawlstars-Draft-Tool), published downstream release in an MIT repository; repository license retained, no separate data-specific license file found. Full source scope and caveats are recorded in the Phase 3.5 source report. No proprietary model weights were copied.
