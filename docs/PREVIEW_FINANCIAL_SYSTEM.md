# Preview Financial System (Blnk + Paddle Sandbox)

Status: preview only, on branch `preview/blnk-codespaces`. It is off by default and cannot run in production.

An earlier implementation exists only in the Google AI Studio project, also in `server/previewFinancial/`. It was
compared with this one on 26 December 2026. Four of its files share names with files here but have different content, so
do not sync the two projects in either direction. This branch is the base for further work.

## Architecture

| Part | Responsibility |
| --- | --- |
| Firebase Authentication | Identity. The backend verifies the ID token and requires a verified email. |
| NixTalk backend | Authorization, business rules, idempotency. The only client of Blnk and the Paddle API. |
| Blnk 0.15.10 | Double-entry ledger. The only source of truth for balances created by this module. |
| Paddle Sandbox | Subscription billing for NixTalk Pro and AI Coach Plus. Never Diamonds. |

The existing economy (`server/economyEngine.ts`) is unchanged and still keeps live Diamond balances in Firestore.
This module does not read, copy or migrate them. Moving them to Blnk is a financial migration that needs owner approval.

### Files

| File in `server/previewFinancial/` | Purpose |
| --- | --- |
| `config.ts` | Feature switch and environment validation |
| `ledgerAdapter.ts` | `FinancialLedgerAdapter` interface and `BlnkHttpLedgerAdapter` |
| `domainService.ts` | Accounts, deposits, transfers, holds, refunds, reconciliation |
| `paddleSandboxAdapter.ts` | Paddle Sandbox API client and webhook signature check |
| `subscriptionService.ts`, `subscriptionStore.ts` | Subscription state and the durable webhook inbox |
| `keyedLock.ts` | Handles one user's spending requests one at a time |
| `auditLog.ts` | Audit records and their storage |
| `prestige.ts` | VIP and Holder standing from ledger history, using the rules in `economyConfig.ts` |
| `giftSpendingService.ts` | Spending Purchased Diamonds on gifts |
| `diamondOrderStore.ts`, `diamondPurchaseService.ts` | Preview-only Diamond purchase orders, HMAC-verified webhooks, and FIFO refunds |
| `previewFinancialRoutes.ts` | HTTP routes |

`server.ts` registers the routes only when the feature is enabled. `src/lib/paddleSandboxCheckout.ts` opens the
checkout in a browser and is not connected to a screen yet.

## Ledger model

Amounts are whole minor units: Diamonds, or cents for USD.

| Account | Asset code | Funded from |
| --- | --- | --- |
| `purchased_diamonds` | `NTPD` | `system:purchased_diamond_issuance` |
| `reward_diamonds` | `NTRD` | `system:reward_diamond_issuance` |
| `creator_earnings` | `USD` | `system:creator_earnings_accrual` |
| `system:subscription_revenue` | payment currency | `system:paddle_clearing` |

Accounts live in Blnk's General Ledger with a unique indicator, `@nt:<namespace>:user:<uid>:<kind>`. The database
enforces uniqueness, so no separate account mapping is needed.

Rules:

- User accounts can never be overdrawn. Only system accounts that mirror value in circulation can be negative.
- Every write needs an `Idempotency-Key`. A repeat returns the original result; a changed request returns 409.
- Each ledger transaction stores the actor, operation and reason. The audit log records every attempt as well.
- A transaction can be refunded or settled only if both of its accounts belong to the current namespace.
- A purchase is refunded only while all of its Diamonds are unspent, oldest purchase first. Otherwise the refund stops
  with `refund_requires_review`, so VIP progress never outlives the purchase behind it.
- Reconciliation recomputes each balance from its transactions and checks that every currency sums to zero.

### Gifts, VIP and Holder

`POST /gifts` follows `sendVirtualGift` in `server/economyEngine.ts` with `purchased_only` funding. Prices, discounts,
gift requirements and tier thresholds come from the live economy configuration; none are defined here.

- Only Purchased Diamonds are charged. Reward Diamonds are never used or counted.
- One idempotency key per sender. A repeat returns 409 `duplicate_gift`, as in the live economy.
- The recipient receives the gift, not Diamonds. The Diamonds move to `system:purchased_diamond_spent`.
- Blocked users, account standing and profiles are read from Firestore. If they cannot be read, the gift is refused.
- VIP counts Diamonds spent on gifts and is permanent once earned. The tier reached is stored with each spend.
- Holder level uses the configured calculation (currently the 7-day average) over daily ledger balances.
- `prestige.parity.test.ts` runs the live engine and this module side by side and expects the same results.

Not supported, and refused with a clear error:

| Case | Reason |
| --- | --- |
| Gift to an approved creator (`creator_gift_not_supported`) | The live rules also create the creator's 14-day pending earnings. Creator payout stages are not approved here, and dropping the earnings silently would be wrong. |
| Gifts in voice rooms and private chats (`context_not_supported`) | They depend on live room and conversation data |

This standing covers preview ledger activity only. It never reads or changes a user's live VIP tier or Holder level.

### Audit log

Each operation that moves value writes an `attempted` record first and a `succeeded`, `failed` or `denied` record
after it, linked by `operationId`. If the first record cannot be saved, nothing is changed. Refused administrator
requests and administrator reads are recorded too.

Records hold the actor and role, action, reason, outcome, error code, affected user, amount, currency, ledger
transaction ID and reference. `GET /admin/audit` returns the newest first and filters by `actorUid`, `targetUid`,
`action`, `outcome`, `transactionId`, `reference`, `operationId`, `from`, `to` and `limit` (up to 100).

### Blnk 0.15.10 behavior to know about

- It accepts a transaction whose currency differs from its accounts. The adapter blocks this.
- Its refund endpoint ignores the available balance and can push a user negative. Refunds here are normal reversing
  transactions instead, so they fail when the money has already been spent.
- It allows several ledgers with the same name, and unique indicators only in the General Ledger.

## API

All paths start with `/api/preview-financial`. Send `Authorization: Bearer <Firebase ID token>`.

| Method and path | Access |
| --- | --- |
| `GET /accounts`, `GET /transactions?kind=&limit=` | Signed-in user, own data only |
| `GET /prestige` | Signed-in user, own standing only |
| `POST /gifts` `{recipientUid, giftId, quantity?, contextType?}` | Signed-in user, spends own Purchased Diamonds |
| `POST /purchases/checkout` `{packageId, provider?, currency?, expectedAmountMinor?, expectedTotalDiamonds?}` | Signed-in user (Paddle blocked; PKR blocked by default) |
| `GET /purchases/orders` | Signed-in user, own orders only |
| `GET /purchases/orders/:orderId` | Owner or administrator |
| `POST /webhooks/purchases` | Preview HMAC signature (`X-Preview-Signature`) |
| `GET /subscriptions`, `POST /subscriptions/checkout` `{planId}` | Signed-in user |
| `GET /subscriptions/checkout/:transactionId`, `POST /subscriptions/:id/cancel` | Owner of the checkout or subscription |
| `POST /webhooks/paddle` | Paddle signature |
| `GET /admin/health`, `GET /admin/reconciliation`, `GET /admin/users/:uid/accounts`, `GET /admin/users/:uid/prestige`, `GET /admin/audit` | Administrator |
| `POST /admin/deposits`, `/admin/withdrawals` `{userId, kind, amount, reason}` | Administrator |
| `POST /admin/transfers`, `/admin/holds` `{fromUserId, toUserId, kind, amount, reason}` | Administrator |
| `POST /admin/holds/:id/commit` `{amount?, reason}`, `/admin/holds/:id/void` `{reason}` | Administrator |
| `POST /admin/refunds` `{transactionId, reason}` | Administrator |

`POST /gifts` and administrator `POST` requests also need an `Idempotency-Key` header. Withdrawals are ledger entries only: no money is
sent. Errors have the form `{ "error": "...", "code": "..." }`.

## Environment variables

Set these as Codespaces Secrets or in an ignored `.env`. Never commit secrets or prefix them with `VITE_`.

| Variable | Notes |
| --- | --- |
| `PREVIEW_FINANCIAL_ENABLED` | `true` turns the module on. Ignored in production. |
| `BLNK_API_URL` | Default `http://127.0.0.1:5001`. Other hosts must use HTTPS. |
| `BLNK_API_KEY` | Prefer a scoped key: `balances` and `transactions`, each `:read` and `:write`. The master key also works. |
| `BLNK_TIMEOUT_MS` | Default 5000 |
| `PREVIEW_FINANCIAL_NAMESPACE` | Default `preview`. Must be `preview` or `test`, optionally followed by `_name`. Separates sets of accounts in one Blnk server. |
| `PREVIEW_FINANCIAL_DATA_DIR` | Default `~/.nixtalk-preview-financial`. Subscriptions, Diamond orders, webhooks and `audit.jsonl`. |
| `PREVIEW_PURCHASE_WEBHOOK_SECRET` | HMAC-SHA256 secret for `POST /webhooks/purchases`. Route fails closed with 503 if unset. |
| `PADDLE_ALLOW_PKR_ACCOUNTING` | Default `false`. PKR payments and refunds remain blocked (`pkr_accounting_not_approved`) until approved. |
| `VITE_PREVIEW_FINANCIAL_UI` | Not a secret. `true` at build time shows the preview card in the Prestige tab. |
| `PADDLE_SANDBOX_API_KEY` | Must start with `pdl_sdbx_apikey_`. Live keys are refused. |
| `PADDLE_SANDBOX_WEBHOOK_SECRET` | From the sandbox notification destination |
| `PADDLE_SANDBOX_CLIENT_TOKEN` | Public token for Paddle.js. Must start with `test_`. |
| `PADDLE_SANDBOX_PRICE_NIXTALK_PRO`, `PADDLE_SANDBOX_PRICE_AI_COACH_PLUS` | `pri_...` IDs |

## Blnk preview server

It runs in the Codespace from `/workspaces/blnk-preview/nixtalk-blnk-preview`, outside this repository.

- Four services: Blnk server, Blnk worker, PostgreSQL 16 and Redis 7.2.4.
- Only `127.0.0.1:5001` is published. Keep the forwarded port **Private** in the Ports tab.
- Secrets are in that folder's `.env`. Keep it: the database was created with its password.
- Data is in the `pg_data` and `redis_data` Docker volumes. `docker compose down -v` deletes it.

### Resume the Codespace

```bash
cd /workspaces/blnk-preview/nixtalk-blnk-preview
docker compose up -d --wait
curl -s http://127.0.0.1:5001/health    # {"status":"UP"}
```

## Paddle Sandbox setup

1. In the Paddle **sandbox** dashboard, create the two products with recurring prices.
2. Create a sandbox API key with transaction and subscription read and write permission, and a client-side token.
3. Set a default payment link. The page it points to must load Paddle.js.
4. Add a notification destination for `https://<preview host>/api/preview-financial/webhooks/paddle` with the
   `subscription.*`, `transaction.completed`, `transaction.payment_failed` and `adjustment.*` events. Paddle must be
   able to reach this address, so a Private Codespaces port will not work. Expose only the NixTalk port, never 5001.
5. Store the values as the environment variables above.

Webhooks are verified, saved, acknowledged, then processed. Failures are retried every 30 seconds, so a short ledger
outage loses nothing.

## Tests

```bash
npx --yes bun@1 install --frozen-lockfile    # npm install fails on an existing esbuild/vite version conflict
npx vitest run server/previewFinancial       # mocked tests; the live suite is skipped

# Live suite: real HTTP against the running Blnk preview. Leaves test records in the ledger.
BLNK_LIVE_TEST=true BLNK_API_KEY="$(sed -n 's/^BLNK_SERVER_SECRET_KEY=//p' \
  /workspaces/blnk-preview/nixtalk-blnk-preview/.env)" npx vitest run server/previewFinancial/__tests__/blnk.live.test.ts
```

Tests named `MOCKED` prove NixTalk's logic only. Tests named `LIVE` use a real Blnk server. The Paddle tests sign
webhooks locally: nothing has been exchanged with Paddle yet.

Outages were tested once on a disposable Blnk 0.15.10: stopping Blnk, PostgreSQL and Redis in turn during use, then
repeating the interrupted request, left every balance correct.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| 404 on every route | The feature is off, or `NODE_ENV` is `production` |
| `ledger_unavailable` | Blnk is not running. Resume the Codespace as above. |
| `ledger_auth_failed` | `BLNK_API_KEY` is wrong, expired or lacks a scope |
| `stale_signature` | The server clock is more than five seconds from Paddle's |
| A subscription does not appear | Look at the event's `note` in `subscriptions.json` in the data directory |

## Known limitations

- Paddle has not been tested against the real sandbox because no credentials were available.
- Subscription state is a local file for one server process. This keeps test data out of the production Firestore
  project. A shared store is needed before running more than one instance.
- Refunds are for the full amount. Committed holds and gifts cannot be refunded.
- The audit log is a local file, like subscription state. It has no rotation and is not tamper-evident.
- Blnk cannot store who settled a hold or why, so only the audit log has that.
- VIP and Holder read a user's full Purchased Diamond history on each request.
- Creator earnings are in USD only; PKR is not modeled.
- Subscriptions are not connected to any app feature or screen.

## Decisions for the owner

The defaults below are deliberately cautious. None changes an existing NixTalk policy.

| Decision | Current behavior |
| --- | --- |
| Move live Diamond balances to Blnk | Not started |
| Diamond cash value and creator payouts | Diamonds cannot be withdrawn. Creator withdrawals keep the existing USD 25 minimum and send no money. |
| User-to-user transfers | Administrators only |
| Refund when Diamonds are already spent | Refused for manual review. The live economy records a debt instead. |
| Gifts to approved creators in the preview | Refused until creator earnings are approved for this ledger |
| Access while a payment is overdue | Access stops when Paddle reports `past_due` |
| Access after a refund or chargeback | Unchanged, flagged `reviewRequired` |

The existing list in `UNRESOLVED_BUSINESS_DECISIONS` (`src/lib/economyConfig.ts`) still applies.

## Before any production release

1. Owner approval for each decision above, and for the production release itself.
2. A Blnk release that contains the scoped-key and search authorization fixes, which were unreleased as of 0.15.10.
3. Blnk on private networking with TLS, managed PostgreSQL and Redis, backups and monitoring.
4. A shared store for subscriptions, webhook events and audit records.
5. A migration plan with reconciliation and rollback if live balances move.
6. Paddle live approval, separate live credentials and a security review. The production switch in `config.ts` is
   intentionally hard-coded off.

## Google AI Studio handoff

AI Studio was not changed. To bring this branch into the existing project:

1. AI Studio has its own `server/previewFinancial/` and extra server files that are not in this repository. Do not
   overwrite them: use new names or agree which version to keep first.
2. Copy `server/previewFinancial/`, `src/lib/paddleSandboxCheckout.ts`, `src/lib/previewFinancialService.ts`,
   `src/components/economy/PreviewPrestigeCard.tsx`, its use in `EconomyHubModal.tsx`, and this document.
3. In `server.ts`, add the `isPreviewFinancialEnabled` import and the block that follows `registerEconomyRoutes({...})`.
4. Leave `PREVIEW_FINANCIAL_ENABLED` unset. AI Studio cannot reach the ledger in the Codespace.
