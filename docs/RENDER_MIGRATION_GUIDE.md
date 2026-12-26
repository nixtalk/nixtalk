# NixTalk — Render & Daily.co Migration & Deployment Guide

> **Safety notice:** Do not paste secrets, private keys, or service-account JSON into chat or commit them to Git. Set all sensitive values exclusively inside the Render Dashboard **Environment** panel.

## 1. Target Architecture

| Layer | Technology | Hosting / Status |
|---|---|---|
| Frontend | React 19, TypeScript, Tailwind CSS, Vite | Served from `dist/` by unified Node.js server |
| Backend | Node.js, Express, WebSocket (`ws`) | Render Web Service (`npm start`) |
| Auth & Database | Firebase Authentication + Cloud Firestore | Firebase (`firestore.rules` preserved) |
| Voice & Audio | **Daily.co ONLY** (target) | Daily.co (LiveKit retained temporarily until live QA passes) |
| Media | **Cloudinary** (preserved, no migration) | Existing Cloudinary account |
| Testing | Vitest + ESLint + TypeScript | Local / CI |

## 2. Render Service Configuration (`render.yaml`)

- **Service type:** Web Service (`runtime: node`)
- **Build command:** `npm ci && npm run build`
- **Start command:** `npm start` (runs `node dist/server.js`)
- **Health check path:** `/api/health`
- **Auto-deploy:** `false` (manual approval recommended for production cutover)
- **Port handling:** Uses `process.env.PORT` automatically via `resolveListenConfig()` in `server.ts`.
- **Reverse proxy:** `app.set('trust proxy', 1)` enabled for accurate client IP / rate limiting and forwarded proto checks.
- **Graceful shutdown:** Handles `SIGTERM` and `SIGINT`, stops background cleanup interval, closes WebSocket server, and drains HTTP connections with a 10s failsafe exit.

## 3. Environment Variables to Set in Render Dashboard

### Core & CORS
- `NODE_ENV=production`
- `APP_URL=https://<your-render-domain>`
- `VITE_PUBLIC_URL=https://<your-render-domain>`
- `ALLOWED_ORIGINS=https://<your-render-domain>` (comma-separated if adding a custom domain; **never** use `*`)
- `VITE_API_BASE_URL=` (leave empty for unified single-service hosting; set only if frontend is deployed separately)
- `VOICE_PROVIDER_DEFAULT=daily`

### Security Secrets (Server-Only — Never Prefix with `VITE_`)
- `ATTACHMENT_SECRET` (32+ random bytes hex; server refuses production start if missing/weak)
- `PAYOUT_ENCRYPTION_KEY` (32-byte key / 64 hex chars for AES-256-GCM payout encryption)
- `GEMINI_API_KEY`

### Firebase Admin SDK (Server-Only)
- `FIREBASE_SERVICE_ACCOUNT_JSON` (full single-line JSON of a dedicated service account; `\n` escapes in `private_key` are normalized automatically by `server/firebaseAdminConfig.ts`)
- `FIREBASE_PROJECT_ID`
- `FIREBASE_STORAGE_BUCKET`
- `FIREBASE_FIRESTORE_DATABASE_ID`

### Firebase Web Client (`VITE_`)
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_FIRESTORE_DATABASE_ID`

### Daily.co Voice & Calls (Server-Only)
- `DAILY_API_KEY`
- `DAILY_DOMAIN` (e.g. `nixtalk.daily.co`)

### Cloudinary (Preserved Existing Account — Server-Only)
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

### Email Delivery (Server-Only)
- `RESEND_API_KEY`
- `EMAIL_FROM`

### Temporary Rollback Fallback (Remove Only After Daily.co Live QA)
- `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `LIVEKIT_URL`, `VITE_LIVEKIT_URL`

## 4. Firebase IAM Least-Privilege & Starter Tier Note

- Create a **dedicated** service account for the Render backend (do **not** reuse a broad Editor/Owner key).
- Grant only the minimum required IAM roles:
  - `roles/datastore.user` (Cloud Firestore read/write for server-authoritative routes)
  - `roles/firebaseauth.viewer` (or `roles/firebaseauth.admin` **only** if account deletion / revocation is enabled)
- **Important about Starter Tier `PERMISSION_DENIED`:** AI Studio Starter Tier Firebase projects do not expose user-managed IAM. Moving hosting to Render alone will **not** resolve `PERMISSION_DENIED` on Admin SDK Firestore calls until the Firebase project is upgraded to a user-owned GCP project (or migrated to one you own) with the dedicated service account attached.
- Existing `firestore.rules` and user-token REST fallbacks remain preserved and unchanged.

## 5. Daily.co Cutover & LiveKit Removal Checklist

**Do NOT uninstall `livekit-client` / `livekit-server-sdk` or delete LiveKit files until every item below passes with real credentials:**

1. Configure `DAILY_API_KEY` and `DAILY_DOMAIN` on Render (verify `/api/daily/status` returns `configured: true, valid: true`).
2. Test 1:1 audio call, video call, camera flip, mute/unmute, and screen share on Desktop Chrome, iOS Safari, and Android Chrome.
3. Test Voice Room join/leave, Host/Speaker/Listener roles, speaker promotion, mute/unmute, active speaker detection, reconnect after network drop, and mic permission denial handling via `DailyRoomAudioClient`.
4. Confirm room teardown cleans up audio tracks and closes Daily presence cleanly.
5. Only after steps 1–4 pass: remove `livekit-client`, `livekit-server-sdk`, `src/lib/livekitService.ts`, `src/lib/livekitCallManager.ts`, `/api/livekit/*` routes, and the `LIVEKIT_*` env vars.

## 6. Cloudinary Preservation Checklist

- No account change or media migration is required.
- Verify signed uploads via `/api/media/sign` for profile photos, chat attachments, and stories.
- Confirm deletion via `/api/upload/delete-attachment` enforces conversation/UID ownership checks.
- Confirm `res.cloudinary.com` optimized delivery URLs remain untouched.

## 7. Verification & Rollback Procedure

### Post-Deploy Smoke Checks
1. `GET /api/health` returns HTTP `200` with `ok: true`, `status: "ok"`, and expected `services.dailyConfigured`, `services.cloudinaryConfigured`, and `services.firebaseAdminMode`.
2. Verify CORS rejects disallowed `Origin` headers on `/api/*` with HTTP `403`, while allowing same-origin and configured `ALLOWED_ORIGINS`.
3. Verify auth, Discover, Rooms, Chats, AI Teacher, Cloudinary upload, and read-only Economy views.
4. Confirm Diamond Economy invariants remain untouched (`$0.005`/Purchased Diamond, 50/50 Creator revenue share, no payments activated).

### Rollback Procedure
- In Render Dashboard, trigger **Rollback** to the previous known-good deploy.
- If rolling back voice provider only, set `VOICE_PROVIDER_DEFAULT=livekit` and keep `LIVEKIT_*` keys present until Daily.co is resolved.
- Rollback never touches Firestore user records, financial ledgers, or Cloudinary assets.
