# NixTalk Preview Financial System — Integration & GitHub Transfer Guide

> **Environment Status:** Google AI Studio workspace does **not** have a `.git` repository, `gh` CLI, or GitHub credentials, and has **no** live `BLNK_*`, `PADDLE_*`, or `XSOLLA_*` secrets configured.
> Therefore, this guide documents what was verified locally in Google AI Studio and the exact safe steps to merge into GitHub `nixtalk/nixtalk` branch `preview/blnk-codespaces` without losing commit `8f811603fb04daf967a98ed44aa21f5c370190e7` or touching `main`.

---

## 1. Policy & Compliance Boundaries (Preserved)

- **Paddle Acceptable Use Policy (AUP):** Paddle strictly prohibits selling virtual currency, stored value, store credits, vouchers, and gaming coins without explicit written approval.
  - **Enforced:** `provider: 'paddle_sandbox'` is blocked (`403 paddle_virtual_currency_prohibited`) for Diamond purchases.
  - **Allowed in Sandbox:** Approved SaaS subscriptions only (`nixtalk_pro`, `ai_coach_plus`) via `POST /api/preview/financial/paddle/subscriptions/checkout` targeting `https://sandbox-api.paddle.com`.
- **Existing NixTalk Economy:** Zero changes to `DEFAULT_DIAMOND_PACKAGES` prices/bonuses, `DEFAULT_HOLDER_LEVELS`, `DEFAULT_VIP_TIERS`, `DEFAULT_GIFT_CATALOG`, `DEFAULT_CREATOR_POLICY` (50/50 split), or `firestore.rules`.
- **Creator Valuation & Payouts:** Diamond monetary valuation (`$0.005` proposed live policy vs `$0.01` unapproved reference in `diamondValuation.ts`) remains **unapproved** for real-money settlement. Creator payouts remain disabled.
- **Production Gate:** All `/api/preview/financial/*` routes are strictly skipped in `server.ts` when `isProduction === true` and independently return `403 preview_only`.

---

## 2. Files Added / Modified in Google AI Studio

### Added
- `server/previewFinancial/diamondPurchaseService.ts` — Verified preview Diamond purchase order lifecycle, HMAC-SHA256 webhook verification (`ts=...;v1=...`, 300s replay guard), Paddle AUP guard, idempotent crediting, compensating refund/chargeback reversals, refund deficit hold (`refund_deficit_review_required`), and unified transaction history.
- `src/lib/previewFinancialService.ts` — Zero-secret frontend client wrapper using Firebase ID token (`Authorization: Bearer`).
- `src/components/economy/PreviewFinancialSection.tsx` — Preview ledger & Paddle compliance UI integrated into `EconomyHubModal.tsx` (`packages` and `ledgers` tabs).
- `src/lib/__tests__/diamondPurchaseAndPaddleFlow.test.ts` — End-to-end mocked test suite covering Diamond purchases, Paddle AUP compliance, webhook security, idempotency, refunds/chargebacks, production gate, and `BlnkHttpLedgerAdapter` settlement.
- `docs/financial-architecture-preview/PREVIEW_INTEGRATION_GUIDE.md` — This integration guide.

### Modified
- `server/previewFinancial/ledgerAdapter.ts` — Stage 2 hardened `BlnkHttpLedgerAdapter` (`POST /ledgers` single-flight bootstrap, `sys_*` → `@<namespace>_sys_*` overdraft mapping, enhanced refunds with `description`/`meta_data`/`Idempotency-Key`, `POST /search/transactions`, injectable `BlnkAuditStore` / bounded in-memory preview buffer, 3-layer `ensureAccount` duplicate prevention, `AbortController` request timeouts).
- `server/previewFinancial/previewFinancialRoutes.ts` — Added production gate, `/status`, `/history`, `/purchases/*`, and `/paddle/subscriptions/checkout` routes.
- `src/components/economy/EconomyHubModal.tsx` — Minimal embed of `<PreviewFinancialSection />` in `Get 💎` and `History` tabs.
- `server.ts` — Deterministic `await` mount of `/api/preview/financial/*` strictly when `!isProduction` (uses `BLNK_API_URL`/`BLNK_API_KEY` when set, else `IsolatedPreviewDoubleEntryLedger`).
- `.env.example` — Added uncommented server-only placeholders (`BLNK_*`, `PADDLE_*`, `PREVIEW_*`).

---

## 3. Safe Transfer to GitHub (`nixtalk/nixtalk`, branch `preview/blnk-codespaces`)

Do **not** blindly overwrite either codebase, push to `main`, or force-push.

```bash
# 1. Clone or open your existing local/Codespace checkout
git fetch origin
git checkout preview/blnk-codespaces
git pull --ff-only origin preview/blnk-codespaces
git log -n 3 --oneline   # Confirm 8f811603fb04daf967a98ed44aa21f5c370190e7 is in history

# 2. Diff before copying! Compare Claude's existing modules against AI Studio files:
#    - server/previewFinancial/*
#    - src/lib/previewFinancialService.ts
#    - src/components/economy/PreviewFinancialSection.tsx
#    - src/components/economy/EconomyHubModal.tsx
#    - server.ts
#    - .env.example

# 3. Copy/merge ONLY reviewed files (never copy .env or firebase-applet-config secrets)
git status
git diff --stat

# 4. Run checks on the Codespace (with real Blnk 0.15.10 running if configured)
npx tsc --noEmit
npm run build
npx vitest run src/lib/__tests__/diamondPurchaseAndPaddleFlow.test.ts src/lib/__tests__/previewFinancialInfrastructure.test.ts src/lib/__tests__/diamondEconomy.test.ts

# 5. Commit and push ONLY to preview/blnk-codespaces
git add server/previewFinancial/ src/lib/previewFinancialService.ts src/components/economy/PreviewFinancialSection.tsx src/components/economy/EconomyHubModal.tsx server.ts .env.example src/lib/__tests__/diamondPurchaseAndPaddleFlow.test.ts docs/financial-architecture-preview/PREVIEW_INTEGRATION_GUIDE.md
git commit -m "feat(preview-financial): harden Blnk adapter, add verified Diamond purchase boundary and Paddle SaaS AUP guard"
git push origin preview/blnk-codespaces
```

---

## 4. Test Coverage Honesty Matrix

| Category | Executed in AI Studio | Requires External Environment |
| --- | --- | --- |
| **Mocked Unit & Integration Tests** | Yes (Vitest, in-process & mocked `fetch`) | — |
| **Real Blnk `0.15.10` + Postgres 16 + Redis 7** | No (no Docker/Blnk running here) | Run in GitHub Codespace with `BLNK_API_URL` / `BLNK_API_KEY` |
| **Real Paddle Billing v2 Sandbox Checkout & Webhooks** | No (no Paddle Sandbox credentials here) | Configure `PADDLE_API_KEY`, `PADDLE_WEBHOOK_SECRET`, `PADDLE_PRO_PRICE_ID`, `PADDLE_AI_COACH_PLUS_PRICE_ID` |
| **Real Xsolla Sandbox Virtual Currency Flow** | No (no Xsolla Sandbox credentials or merchant approval) | Complete Xsolla onboarding & configure `XSOLLA_*` env vars |

---

## 5. Remaining Decisions Before Production

1. Written payment-provider approval for selling virtual Diamonds (Xsolla MoR vs. Paddle written exception vs. Google Play/Apple StoreKit IAP).
2. Final Diamond monetary valuation & Creator 50/50 net-revenue basis after processor/store fees and taxes.
3. Intermediate Diamond package pricing & PKR FX approval.
4. Holder calculation method confirmation, VIP gift discount policy, settlement hold window, refund deficit recovery mode, and legacy balance classification.
5. Production least-privilege Firebase Admin IAM + durable Blnk + PostgreSQL audit store hosting.
