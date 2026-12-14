# NixTalk Current Status

## Project State
**Current Phase:** Premium Authentication, Gender Onboarding & Secure Messaging Upgrade (Completed)
**Last Updated:** 2026-10-27 (Current)

## Verified Capabilities & Features
- [x] **Premium Authentication & Registration UI:** Polished welcome screen with branding, email/password validation, password visibility toggle, forgot password flow, error diagnostics, and Google sign-in.
- [x] **Email Verification Flow:** Robust verification pending screen with masked email, resend button with cooldown, verification status check using Firebase Auth `emailVerified`, and spam/junk guidance.
- [x] **Optional Gender Onboarding & Profile Editing:** Integrated optional gender question ("What is your gender?") in onboarding with selection cards (Male, Female, Transgender, Non-binary, Prefer not to say), stored as structured profile data (`gender`), editable and clearable in Profile Settings.
- [x] **New Chat Privacy & Permission Enforcement:** Follow-based messaging permissions (`mutual_followers`, `following`, `everyone`, `nobody`), blocking rules, and Firestore security rules enforcement. Retention options (Saved History vs Temporary Session) do not bypass messaging permissions.
- [x] **Complete Chat Interface & Menu Actions:** Active chat header with recipient avatar, display name, status, attachment control, and 3-dot conversation menu (Search, Mute, Archive, Clear Chat, Block, Report). Message deletion (Delete for Me & Delete for Everyone).
- [x] **Automated Test Suite:** 64 automated unit tests passing across 7 test files (`invitationLink.test.ts`, `messagingPermission.test.ts`, `coachLanguagePolicy.test.ts`, `storageService.test.ts`, `aiCoach2.test.ts`, `roomLifecycle.test.ts`, `livekitAudio.test.ts`).
- [x] **Build & Type Safety:** `npm run build` and `tsc --noEmit` pass successfully with zero errors.

## Remaining Deployment Requirements & External Blockers
- **LiveKit Cloud Credentials:** Real-time multi-peer audio rooms operate in Sandbox/Simulation mode until valid LiveKit Cloud API keys and server URL are provided.
- **Google 403 Preview URL Limitation:** Google Cloud Run preview URLs enforce strict IAM collaboration rules, requiring the app to be published and deployed to a custom public domain to allow external invitees to open room invitation links without Google 403 authentication screens.
- **Email Verification OTP:** Requires `RESEND_API_KEY` for live transactional email delivery.

## Manual Two-Account Verification Needed
- End-to-end multi-user voice room audio testing using two distinct browser profiles or devices with provisioned LiveKit credentials.
- Real-time direct messaging delivery and read receipt synchronization between two authenticated accounts.
