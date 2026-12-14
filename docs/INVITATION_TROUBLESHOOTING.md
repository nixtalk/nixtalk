# NixTalk: Voice Room Invitation Troubleshooting & Architecture Guide

If you or your friends encounter a **Google 403 "We're sorry, but you do not have access to this page"** error when opening a voice room invitation link, this document explains the root cause, what was fixed in code, and the required deployment steps.

---

## 1. Verified Root Cause Analysis

The Google 403 error is **NOT** a React bug, a Firestore permission error, or a microphone issue. It is a **Google Cloud IAM infrastructure access barrier**:

1. **Development URL (`ais-dev-...`)**: Only accessible by the logged-in Google AI Studio developer session.
2. **Shared Preview URL (`ais-pre-...`)**: Also hosted on internal Cloud Run preview infrastructure. By default, it is **IAM-restricted to authorized project collaborators**.
3. **The 403 Phenomenon**: When an external friend clicks an `https://ais-pre-...` or `https://ais-dev-...` link, Google Cloud's edge proxy intercepts the request **before** it reaches NixTalk's code. Because the visitor lacks project IAM credentials, Google Cloud serves:
   > *"We're sorry, but you do not have access to this page." (Error 403)*

---

## 2. Code Hardening & Architectural Fixes Implemented

We completed the following code changes to ensure links work reliably once deployed:

### A. Dynamic URL Generation (`src/lib/appConfig.ts`)
- Added `getAppBaseUrl()` which prioritizes `VITE_PUBLIC_URL` or `VITE_APP_URL`.
- If running on a public custom domain, it uses `window.location.origin` dynamically instead of hardcoding any guessed domain.
- Added `isRestrictedPreviewUrl()` to detect if the host is in an AI Studio preview environment.
- Added `buildRoomShareUrl(roomId)` to format clean, canonical links.

### B. Proactive Warning in Share Room Modal (`src/components/common/ShareRoomModal.tsx`)
- Inside the "Share Room" dialog, if NixTalk detects it is currently running on a preview URL (`ais-pre-` or `ais-dev-`), an informative banner alerts the host:
  > *"This app is currently accessed via an AI Studio preview URL. External visitors without project access will receive a Google 403 error from Google Cloud. To allow anyone to join, Publish the app in AI Studio or configure VITE_PUBLIC_URL."*
- Full URL is shown in a select-all text box with a one-click copy button.

### C. Universal Route Parsing & Page Refresh Resilience (`src/App.tsx`)
Supports multiple deep-link formats:
1. `https://your-domain.com/?room=ROOM_ID`
2. `https://your-domain.com/rooms/ROOM_ID`
3. `https://your-domain.com/#rooms?room=ROOM_ID`
4. `https://your-domain.com/#rooms/ROOM_ID`

- **Auth Preservation:** If an unauthenticated visitor opens an invitation link, NixTalk stores `pendingRoomId` in `sessionStorage` and `localStorage`, guides them through login/registration, and automatically navigates them into the room upon sign-in.
- **Page Refresh Resilience:** The active room is maintained in hash routing (`/#rooms?room=ROOM_ID`) so refreshing the page does not disconnect the user. Exiting the room cleans up the URL back to `#rooms`.

### D. Anti-Privilege-Escalation & Strict Validation (`src/lib/voiceRoomService.ts` & `RoomsScreen.tsx`)
- **No URL Host Exploits:** `joinVoiceRoom` and `handleJoinRoom` no longer grant host privileges based on ID prefixes (`room_` or `scheduled_`). Host privileges are **strictly** bound to `docData.hostUserId === currentUser.uid`.
- **Invalid Room ID Handling:** Non-existent or deleted room IDs now throw a clean exception (`'This voice room does not exist, has expired, or was closed by the host.'`) and render a graceful notice banner with a "Back to Discovery" action instead of creating ghost rooms or crashing.

---

## 3. How to Make Invitations Work for External Friends

A code change alone cannot bypass Google Cloud IAM when an app is unpublished. To allow friends to open shared links:

### Step 1: Publish the App in Google AI Studio
1. In the Google AI Studio top navigation bar, locate the **Publish** or **Share** button.
2. Select **Public Access** (allow all users without Google Cloud project sign-in).
3. Copy the canonical public deployment URL provided by AI Studio (e.g., `https://nixtalk-app-xyz.aistudio-apps.com` or custom domain).

### Step 2: Configure the Public URL in Environment Variables
1. Open the **Secrets / Environment Variables** panel in AI Studio.
2. Set:
   ```env
   VITE_PUBLIC_URL=https://your-published-domain.com
   ```
3. Restart or re-deploy the dev server.

Once configured, all generated invitations will use the public domain, completely eliminating the Google 403 error.

---

## 4. Verification & Automated Test Coverage
- **16 Automated Tests in `src/lib/__tests__/invitationLink.test.ts`**:
  - Verification of `isRestrictedPreviewUrl` on preview vs production domains.
  - Deep link extraction across `?room=`, `/rooms/`, `#rooms?room=`, and `#rooms/`.
  - Enforcement of listener role for invitees and prevention of host role spoofing.
- **All 62 unit tests pass across the codebase.**
- **TypeScript compiles cleanly (`tsc --noEmit` exit code 0).**
