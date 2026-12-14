# NixTalk Changelog

## [2026-10-27] - Premium Authentication, Gender Onboarding & Secure Messaging
### Added
- **Optional Gender Onboarding:** Added dedicated gender selection question in onboarding step 1 with attractive selection cards (Male, Female, Transgender, Non-binary, Prefer not to say) and explanatory privacy text.
- **Profile Gender Management:** Added ability to view, edit, or clear gender selection in Profile Settings / Edit Profile modal.
- **Structured Profile Schema:** Added typed `gender` field to `UserProfile` type definition and Firestore persistence.
- **Automated Testing & Build Verification:** Ran full test suite (64 tests passed), TypeScript compilation (`tsc --noEmit`), and production build (`npm run build`) with zero errors.

### Verified
- **Auth & Email Verification:** Firebase authentication, login/signup flows, password visibility toggle, forgot password flow, and email verification pending state.
- **Messaging Permissions:** Follow-based privacy policies (`mutual_followers`, `following`, `everyone`, `nobody`) and blocking enforcement.
- **Chat Interface:** 3-dot conversation menu actions, message deletion, delivery/read receipts, and attachment handling.
