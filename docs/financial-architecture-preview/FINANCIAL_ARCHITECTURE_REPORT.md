# NixTalk Financial Infrastructure — Preview-First Architecture, Evaluation & QA Report

**Environment status:** Isolated Preview/Testing PoC ONLY. Zero production files, balances, Firestore rules, Diamond packages, VIP thresholds, or Creator share percentages were modified. No live payment providers were activated.

---

## 1. Existing Financial Architecture Audit

### Repository & Environment State
- **Git status:** Workspace is not initialized as a Git repository (`fatal: not a git repository`).
- **Runtime tools present:** `node`, `npm`, `bun`, `git`.
- **Runtime tools unavailable in preview container:** `docker`, `podman`, `psql`, `redis-server`.
- **Relevant secrets/env flags configured:** `PADDLE_API_KEY` (false), `PADDLE_WEBHOOK_SECRET` (false), `PADDLE_ENVIRONMENT` (false), `BLNK_API_URL` (false), `FORMANCE_API_URL` (false), `DATABASE_URL` (false), `REDIS_URL` (false), `FIREBASE_SERVICE_ACCOUNT_JSON` (false), `GOOGLE_APPLICATION_CREDENTIALS` (false).

### Existing Modules Audited (Preserved Untouched)
- `server/economyEngine.ts` — Core wallet, Diamond orders, webhooks, gifts, rewards, holder snapshots, VIP evaluation, creator applications, withdrawals, audit logs.
- `server/economyRoutes.ts` — 33 Express routes under `/api/economy/*`, `/api/rewards/*`, `/api/learning/complete-lesson`, `/api/social/sync-follow-counts`.
- `server/paymentAdapters.ts` & `server/xsollaAdapter.ts` — Payment adapter registry (Stripe, PayFast, JazzCash, EasyPaisa, Xsolla sandbox, Safepay, Raast, Google Play, Apple StoreKit).
- `server/economySandbox.ts` — Isolated sandbox simulation engine.
- `src/lib/economyConfig.ts` — `DEFAULT_DIAMOND_PACKAGES`, `DEFAULT_HOLDER_LEVELS`, `DEFAULT_VIP_TIERS`, `DEFAULT_CREATOR_POLICY`, `UNRESOLVED_BUSINESS_DECISIONS`.
- `src/lib/diamondValuation.ts` — Proposed (inactive) internal 1-cent reference model (`approved: false`, `active: false`).
- `src/lib/diamondPrestigeConfig.ts`, `src/lib/diamondLeaderboard.ts`, `src/lib/economyService.ts`, `src/lib/economyReadOnlyFallback.ts`, `src/lib/rewardService.ts`.
- `src/components/economy/*` — `EconomyHubModal.tsx`, `AdminEconomyPanel.tsx`, `CreatorReadOnlyFallback.tsx`, `DiamondLeaderboardsPanel.tsx`, `GiftPickerModal.tsx`, `PrestigeBadges.tsx`, `VipPrestigeBadge.tsx`.

### Existing Firestore Collections
- Authoritative user financial doc: `users/{uid}/private/financial` (isolated from public `users/{uid}`).
- Ledgers & history: `users/{uid}/purchasedDiamondLedger`, `users/{uid}/rewardDiamondLedger`, `users/{uid}/creatorEarningsLedger`, `users/{uid}/transactions`, `users/{uid}/giftHistory`, `users/{uid}/holderSnapshots`.
- Rewards & verification: `users/{uid}/dailyActivity`, `users/{uid}/dailyClaims`, `users/{uid}/campaignClaims`, `users/{uid}/verifiedLessons`, `users/{uid}/verifiedShares`, `users/{uid}/followerRewards`.
- Orders & compliance: `diamondOrders/{orderId}`, `paymentWebhookEvents/{provider}_{eventId}`, `giftIdempotency/{senderUid}_{key}`, `giftTransactions/{id}`, `creatorApplications/{uid}`, `creatorPayoutSecrets/{uid}`, `payoutSecrets/{withdrawalId}`, `economyConfigHistory/v_{n}`, `economyAuditLogs/{id}`.

### Root Cause of Current Failures on Firebase Free/Starter Tier
- Server runs in `adc_default` mode as `ais-sandbox@ais-asia-east1-0a0d56f4bc604e6.iam.gserviceaccount.com`.
- **Works without IAM:** `verifyIdToken(token)` (Firebase Auth JWT verification).
- **Fails with `code=7 PERMISSION_DENIED`:** ALL server-side Admin SDK Firestore reads/writes (`db.doc(...)`, `db.runTransaction(...)`) on database `ai-studio-sapphi-b1792f02-a0df-4a85-a64f-e0224692bb41` in project `concentrated-cacao-gzp2g`.
- **Fails with `auth/internal-error`:** Admin SDK Auth management (`listUsers`) hits sandbox project `313043924079` rather than `297689973321`.
- **Result:** All `/api/economy/*` write endpoints fail on Starter Tier, while `economyReadOnlyFallback.ts` keeps read-only wallet viewing working via client SDK + `firestore.rules`.

### Existing Preserved Financial Policies
- `DEFAULT_CREATOR_POLICY`: 50/50 split (`creatorSharePct: 50`), `diamondNetValueUsdCents: 0.5`, `minWithdrawalUsdCents: 2500` ($25), `minWithdrawalPkr: 10000` (PKR 10,000), `settlementHoldDays: 14`.
- `DEFAULT_DIAMOND_PACKAGES`: Starter ($0.99 / 100) through Ultimate ($79.99 / 16,000 + 2,000 bonus).
- `DEFAULT_HOLDER_LEVELS`: Levels 1–6 (5,000 to 250,000 Purchased Diamond balance). Reward Diamonds excluded.
- `DEFAULT_VIP_TIERS`: Permanent tiers earned strictly via Purchased Diamond spending.
- `firestore.rules`: Untouched — `diamondOrders`, `paymentWebhookEvents`, and private financial fields remain locked against direct client writes.

---

## 2. Blnk Finance vs Formance Open Source Ledger Comparison

| Dimension | **Blnk Finance (Apache 2.0 Core)** | **Formance Ledger (MIT Community)** |
| --- | --- | --- |
| **License & Commercial Rights** | **Apache 2.0** (free commercial use, self-host, modify) | **MIT** (free commercial use, self-host, modify) |
| **Double-Entry Accounting** | Yes (core) | Yes (core + Numscript DSL) |
| **Multi-Asset / Multi-Currency** | Yes (core) | Yes (core) |
| **Holds & Pending (`inflight`)** | **Yes — included free in Apache 2.0 core** (`inflight: true`, commit/void/expiry) | Core Numscript can model holds, but the dedicated **Wallets Module** (holds/expiring balances) is **Enterprise-only** |
| **Transaction Reversals** | Yes (`/refund-transaction/:id` + parent lineage) | Yes (via compensating Numscript / revert endpoint) |
| **Idempotency** | Yes (native unique `reference` key) | Yes (native `Idempotency-Key` header) |
| **Reconciliation & Identities** | **Yes — included free in Apache 2.0 core** | **Enterprise-only** (Reconciliation module & pre-built connectors) |
| **Audit History & RBAC UI** | Basic immutable ledger in OSS; RBAC, SQL data lakes, alerts & extended UI are Enterprise | Immutable journal in OSS; OIDC/RBAC, Console & Audit Portal are Enterprise |
| **Stack & Docker** | Go binary + **PostgreSQL** + **Redis** (`ghcr.io/blnkfinance/blnk`) | Go binary + **PostgreSQL** (+ optional Redis for multi-node) (`ghcr.io/formancehq/ledger`) |
| **Min Hosting Footprint** | ~2 vCPU / 2–4 GB RAM (API + worker + PG + Redis) | ~1–2 vCPU / 1–2 GB RAM (ledger + PG) |
| **Paid Cloud / Enterprise Pricing** | Sandbox Cloud $250/mo; Production Cloud $1,000/mo; Enterprise custom | Custom annual Enterprise contract |

---

## 3. Recommended Architecture

**Recommended Ledger Core:** **Blnk Finance (Apache 2.0, self-hosted)** behind NixTalk's Node.js/Express auth gateway.

**Why Blnk wins for NixTalk:**
1. **Free OSS holds (`inflight`):** Creator payout reservations, pending settlement holds, and refund holds work out-of-the-box in Apache 2.0 without building a custom Wallet/Hold layer or paying for Formance Enterprise.
2. **Free OSS reconciliation & identities:** Essential for reconciling external payment events (Paddle / local PSPs) against internal ledgers.
3. **Zero Firebase Admin Firestore IAM dependency:** Financial authority moves out of Starter Tier Admin Firestore into a dedicated double-entry PostgreSQL-backed ledger while **retaining Firebase Authentication** (`verifyIdToken`, which requires **no IAM**) and keeping Firestore strictly for ordinary app data (profiles, chats, rooms, learning state) with untouched `firestore.rules`.

**CRITICAL Compliance Finding — Paddle Billing Acceptable Use Policy (AUP):**
- **Paddle supports Pakistan-based merchants** (payouts via SWIFT wire or Payoneer, typically $100 minimum) and is well suited for **NixTalk SaaS Subscriptions** (e.g., NixTalk Pro / AI Coach plans).
- **Paddle's AUP restricts virtual currencies, stored value, and closed-loop tokens/credits.** Do **NOT** sell cash-convertible virtual Diamonds through Paddle without explicit written compliance approval from Paddle. Keep Paddle strictly scoped to SaaS subscription entitlements, isolated from virtual Diamonds.

---

## 4. Data Flow & Security Architecture

```text
[React Client (Browser)]
   │  Firebase ID Token (verifyIdToken — NO IAM needed)
   │  NEVER sends prices, balances, VIP tiers, or admin flags
   ▼
[NixTalk Express Auth & Policy Gateway]  ◄── Signed Webhooks (Paddle-Signature HMAC-SHA256)
   │  1. Verify Firebase JWT / Webhook HMAC
   │  2. Enforce ownership (caller.uid === resource.uid) & RBAC
   │  3. Check idempotency key & account standing
   │  4. Route to strict asset domain (NEVER cross-convert Diamonds <-> USD)
   ▼
[FinancialLedgerAdapter Interface] (server-side only; zero keys in frontend)
   ├── Local/CI Preview: IsolatedPreviewDoubleEntryLedger (preview_test_* namespace)
   └── Self-Hosted Target: BlnkHttpLedgerAdapter (X-Blnk-Key -> localhost/VPC :5001)
                              │
                              ▼
                  [PostgreSQL 16 + Redis 7]
          (Immutable double-entry postings, holds, audit trail)

[Firebase Auth]        -> Identity verification only (JWT)
[Firestore (Untouched)]-> Non-financial app data (chats, rooms, learning, public profiles)
```

---

## 5. Preview Environment Setup & Artifacts

All work lives strictly in isolated Preview/Testing files (zero edits to production files or routes):
- `server/previewFinancial/types.ts` — Isolated domain types across all 10 financial domains + Paddle entitlements.
- `server/previewFinancial/ledgerAdapter.ts` — `FinancialLedgerAdapter` interface, `IsolatedPreviewDoubleEntryLedger` (mutex-locked double-entry engine with `preview_`/`test_` namespace guard), and `BlnkHttpLedgerAdapter` (real Blnk Apache 2.0 REST client).
- `server/previewFinancial/domainService.ts` — High-level domain service reusing read-only `evaluateHolderLevel`, `evaluateVipTier`, and `UNRESOLVED_BUSINESS_DECISIONS` from `src/lib/economyConfig.ts`.
- `server/previewFinancial/paddleSandboxAdapter.ts` — Hard-locked Sandbox-only Paddle Billing v2 adapter (`https://sandbox-api.paddle.com`, blocks `pdl_live_`, HMAC-SHA256 `Paddle-Signature` verification, replay window, duplicate protection, out-of-order `occurred_at` guard, reconciliation).
- `server/previewFinancial/previewFinancialRoutes.ts` — Express test routes under `/api/preview/financial/*` (intentionally **NOT mounted** in `server.ts`).
- `docs/financial-architecture-preview/docker-compose.blnk-preview.yml` — Ready-to-run local Docker Compose stack (`postgres:16-alpine`, `redis:7-alpine`, `blnk`, `blnk-worker` bound strictly to `127.0.0.1:5001`).
- `docs/financial-architecture-preview/.env.preview.example` — Secret-free configuration template.
- `src/lib/__tests__/previewFinancialInfrastructure.test.ts` — Comprehensive automated QA suite covering categories A–G.

---

## 6. Component Status Matrix

| Component | Status | Notes |
| --- | --- | --- |
| Existing financial audit | **COMPLETED** | Verified across `server/` & `src/lib/`. |
| Blnk vs Formance evaluation | **COMPLETED** | Verified licenses, OSS vs Enterprise gaps, stack. |
| Isolated `FinancialLedgerAdapter` + double-entry PoC | **IMPLEMENTED & TESTED** | Passed all unit/race/idempotency/reversal tests. |
| `BlnkHttpLedgerAdapter` REST client | **IMPLEMENTED & CONTRACT-TESTED** | Tested via mocked `fetch`; live Docker test **BLOCKED** (no Docker in container). |
| Real Docker Blnk + Postgres + Redis runtime | **BLOCKED (Environment)** | Container lacks `docker`/`psql`/`redis-server`; Compose file ready to run locally. |
| Paddle Sandbox adapter & webhook verification | **IMPLEMENTED & TESTED (Simulated)** | Tested with signed mock payloads; live Sandbox API test **BLOCKED** (no `PADDLE_API_KEY` / `PADDLE_WEBHOOK_SECRET`). |
| Existing `/api/economy/*` production routes | **UNTOUCHED** | Zero changes; regression suite passed. |
| Firestore rules & live user data | **UNTOUCHED** | Zero modifications. |

---

## 7. Automated Test Results (Actually Executed)

Command: `npx vitest run src/lib/__tests__/previewFinancialInfrastructure.test.ts src/lib/__tests__/diamondEconomy.test.ts src/lib/__tests__/diamondEconomyHardening.test.ts src/lib/__tests__/diamondEconomyPart1Completion.test.ts src/lib/__tests__/creatorReadOnlyFallback.test.ts`

- **`previewFinancialInfrastructure.test.ts`:** **13 / 13 PASS** (140ms) — covers A (Ledger), B (Wallet), C (Diamonds), D (VIP/Holder), E (Creator Earnings), F (Paddle Sandbox), G (HTTP Security), plus Blnk REST contract test.
- **`diamondEconomy.test.ts`:** **13 / 13 PASS** (6,418ms)
- **`diamondEconomyHardening.test.ts`:** **6 / 6 PASS** (4,137ms)
- **`diamondEconomyPart1Completion.test.ts`:** **7 / 7 PASS** (3,312ms)
- **`creatorReadOnlyFallback.test.ts`:** **5 / 5 PASS** (85ms)
- **Total:** **5/5 suites, 44/44 tests PASS.**
- **Build (`compile_applet`):** **PASS.**
- **TypeScript (`tsc --noEmit`):** **PASS (0 errors).**

---

## 8. Security Model & Threat Scenarios

- **Unauthenticated / forged identity:** Rejected (`401`); backend requires Firebase ID token verified via `verifyIdToken`.
- **Cross-user access:** Rejected (`403`) + audit log entry written (`wallet.read.denied`).
- **Forged balances / prices / tiers:** Rejected (`403`); direct balance mutation endpoint and tier override endpoint are unconditionally denied; prices and asset types resolved server-side.
- **Concurrent double-spend race condition:** Serialized mutex (`IsolatedPreviewDoubleEntryLedger`) and PostgreSQL row-level locking + Redis (`Blnk`) — verified with 5 concurrent 60-cent spends on a 100-cent balance (exact result: 1 succeeded, 4 rejected, 40 cents left).
- **Replay & webhook forgery:** `Paddle-Signature` (`ts=...;h1=...`) verified with HMAC-SHA256 + `crypto.timingSafeEqual` on raw body + 300s replay tolerance + `event_id` deduplication + `occurred_at` monotonicity against out-of-order events.
- **Cross-asset laundering / Diamond cash-out:** Rejected (`asset_mismatch` / `403 diamond_cash_conversion_disallowed`).
- **Credential exposure:** Ledger & Paddle keys exist strictly server-side (`process.env`, no `VITE_` prefix); Blnk Docker port bound to `127.0.0.1:5001`.
- **Key risk to watch in real deployment:** Because `previewFinancial` memory adapter loses state on restart, **never** deploy `IsolatedPreviewDoubleEntryLedger` to production — only PostgreSQL-backed Blnk Finance.

---

## 9. Hosting & Cost Analysis (Free-Tier Reality Check)

| Option | Persistent PG + Redis + Blnk? | Cost | Reliability Assessment |
| --- | --- | --- | --- |
| **Local Docker Compose** | Yes (full stack) | $0 | Ideal for Preview/QA only (not 24/7 public uptime). |
| **Oracle Cloud Always Free ARM (up to 4 OCPU / 24 GB RAM)** | Yes (Docker Compose self-hosted Blnk + PG + Redis) | $0/mo (account verification card required) | Best $0 persistent option, though region capacity can be limited and requires self-managed backups/patching. |
| **Neon / Supabase Free Postgres + Render/Fly** | Partial (free PG DB sleeps/caps; Blnk server + worker + Redis still need always-on compute) | $0–$12/mo | Free web services sleep/spin down — **unreliable for webhook ingestion & financial ledgers** without paid always-on instances. |
| **Small VPS (Hetzner / DigitalOcean / Contabo 2 vCPU, 4 GB RAM)** | Yes (Docker Compose Blnk + PG + Redis + daily `pg_dump` backups) | ~$5–$12/mo | **Most reliable low-cost option** for a real production ledger. |
| **Blnk Cloud** | Yes (managed HA) | $250/mo Sandbox, $1,000/mo Prod | Only justified at high transaction scale. |

---

## 10. Known Limitations

1. Live Blnk Finance Docker container was **not** executed in this container because `docker`, `psql`, and `redis-server` are absent.
2. Live Paddle Sandbox HTTP calls were **not** executed because no `PADDLE_API_KEY` / `PADDLE_WEBHOOK_SECRET` secrets exist in the environment.
3. No production data migration was attempted; `IsolatedPreviewDoubleEntryLedger` is in-memory and strictly for preview testing.
4. `server/previewFinancial/previewFinancialRoutes.ts` is intentionally unmounted in `server.ts`.
5. No Git repository exists in this workspace, so snapshot backups should be taken before any future branch-based migration.

---

## 11. Unresolved Business Decisions (Preserved — NOT Invented)

All 10 items from `src/lib/economyConfig.ts` (`UNRESOLVED_BUSINESS_DECISIONS`) remain open awaiting explicit owner approval:
1. Daily activity reward threshold (30 mins live vs 120 mins proposed).
2. Final USD/PKR pricing & bonuses for Basic, Standard, Popular, and Premium Diamond packages.
3. Holder Level measurement method (instant vs 7-day rolling avg vs 14-day vs monthly).
4. VIP gift discount policy (privileges-only vs selected gifts vs capped tier discounts).
5. Gift Diamond-to-cash net revenue basis (50/50 split formula after store/payment fees).
6. Regional payout rails & settlement schedule (PK Bank/JazzCash/EasyPaisa & INTL Payoneer/Wise/etc.).
7. Legacy Diamond balance classification.
8. Creator earnings settlement hold window (default 14 days pending approval).
9. Buyer refund deficit recovery policy (`hold_and_review` vs `offset_future_purchases`).
10. Alternative graduated reward schedule (inactive).

Plus new architecture decision:
11. **Product packaging for Paddle:** Confirm which SaaS subscription tiers (e.g., NixTalk Pro / AI Coach Plus) will be sold via Paddle so NixTalk complies with Paddle's AUP prohibiting unregulated virtual currency / stored-value sales.

---

## 12. Proposed Production Migration Plan & Rollback Strategy (Requires Explicit Approval)

**Do NOT execute without explicit owner sign-off and resolved business decisions.**

1. **Stage 1 — Staging Blnk Deployment:** Provision a dedicated staging VPS/cloud instance running `docker-compose.blnk-preview.yml` (hardened TLS, encrypted `pg_dump` backups to S3/GCS, no public port 5001).
2. **Stage 2 — Live Staging QA:** Point `BlnkHttpLedgerAdapter` and `PaddleSandboxProcessor` at live staging Blnk + real Paddle Sandbox keys; run the full A–G QA suite end-to-end against real Postgres & Paddle Sandbox webhooks.
3. **Stage 3 — Shadow Dual-Write (Read-Only Switch):** Log new non-authoritative shadow entries to Blnk alongside the existing system, running daily automated reconciliation checks until zero discrepancies occur across 14+ days.
4. **Stage 4 — Controlled Cutover:** After owner approval of all business decisions, snapshot all legacy balances into opening-balance double-entry journals (`legacy_opening_balance`), audit totals to exact zero drift, and switch authoritative writes behind a feature flag.
5. **Rollback Strategy:** Retain existing Firestore collections read-only & untouched during Stages 1–4. If reconciliation drift or outages occur, flip the feature flag back immediately, pause payout execution, replay immutable Blnk journal logs for diffing, and resolve before re-enabling.
