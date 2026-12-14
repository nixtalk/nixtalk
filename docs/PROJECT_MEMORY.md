# NixTalk Project Memory

## Project Overview
**Name:** NixTalk
**Purpose:** A premium social communication platform for language learning.
**Vision:** Connect people globally through live voice rooms, community chat, and AI-powered language coaching to improve speaking skills.
**Target Users:** Language learners (A1-C2 CEFR levels), teachers, and social communicators.

## Technology Stack
- **Frontend:** React 19, Vite 8, TypeScript, Tailwind CSS, Lucide React (icons), Motion (animations).
- **Backend:** Express.js (Node.js) server.
- **Database:** Firebase Firestore.
- **Authentication:** Firebase Authentication (Google Sign-In, Email/Password with OTP).
- **Real-time Audio:** LiveKit Cloud.
- **AI Integration:** Google Gemini 3.8 Flash (Server-side).
- **Media Storage:** Cloudinary (for chat attachments).
- **Hosting:** Google Cloud Run (assumed from URL).

## Application Architecture
### Frontend Structure
- **Root:** `src/App.tsx` handles main navigation and high-level state.
- **Contexts:** `AuthContext` (Firebase), `ThemeContext` (Dark/Light mode).
- **Screens (`src/components/screens`):**
  - `AuthScreen`: Login/Register.
  - `OnboardingScreen`: Initial profile setup.
  - `ChatsScreen`: Direct and group messaging.
  - `RoomsScreen`: Live voice rooms (LiveKit).
  - `DiscoverScreen`: Community and user discovery.
  - `LearnScreen`: AI Coach, Vocabulary, Courses.
  - `ProfileScreen`: User profile and stats.
  - `SettingsScreen`: App configuration.
- **Services (`src/lib`):** Modular service functions for Firestore, LiveKit, AI, etc.

### Backend Structure (`server.ts`)
- **LiveKit Gateway:** issues tokens and checks status.
- **Gemini AI Proxy:** handles AI Coach and Explanation requests with built-in fallbacks.
- **Auth Proxy:** handles custom Email OTP verification.
- **Room Lifecycle:** periodic worker reconciles presence and cleans up abandoned rooms.
- **Asset Cleanup:** deletes Cloudinary assets and Firestore messages when rooms close.

## Data Model (Firestore)
- `/users/{userId}`: Profiles, preferences, and stats.
- `/users/{userId}/vocabulary_wishlist/{vocabId}`: User's personal SRS deck.
- `/vocabulary_master/{vocabId}`: Shared, read-only vocabulary database.
- `/rooms/{roomId}`: Active/Scheduled voice rooms.
- `/rooms/{roomId}/messages/{messageId}`: In-room chat history.
- `/rooms/{roomId}/presence/{userId}`: Real-time heartbeat records.
- `/conversations/{convId}`: Direct/Group chat metadata.
- `/conversations/{convId}/messages/{msgId}`: Chat messages.
- `/courses/{courseId}`: Structured learning paths.
- `/courses/{courseId}/lessons/{lessonId}`: Lesson content.

## AI Capabilities
- **AI Language Coach:** Interactive chat in target languages with personality settings (Enthusiastic, Calm, Playful).
- **Dynamic Corrections:** AI provides gentle grammar and vocabulary feedback.
- **Smart Vocabulary Extraction:** AI suggests key terms to save from conversations.
- **Explanation Engine:** Breakdowns of grammar, alternatives, and cultural nuance for selected text.

## Features & Verification Status
| Feature | Status | Verification |
| :--- | :--- | :--- |
| Firebase Auth | Implemented | Manually Verified |
| Direct Messaging & Delivery Receipts | Implemented | Unit Tested (13 tests) & Verified |
| Message Privacy Policies (4 types) | Implemented | Unit Tested & Verified |
| Read Receipts & Presence Decoupling | Implemented | Unit Tested & Verified |
| Voice Rooms (LiveKit) | Implemented | Manually Verified (Keys Required) |
| AI Coach | Implemented | Manually Verified |
| Vocabulary SRS | Implemented | Code Inspected (SM-2 Algorithm) |
| Course Progress | Implemented | Code Inspected |
| Room Cleanup Worker | Implemented | Code Inspected |

## Known Technical Debt & Issues
- **LiveKit Configuration:** Requires environment variables for full functionality.
- **Mock Data:** Some initial state still relies on `src/data/mockData.ts` if Firebase isn't populated.
- **Manual Verification:** Voice communication requires two-device testing for end-to-end confirmation.
- **Indexes:** Firestore compound indexes may be needed for advanced filtering as data grows.

## Environment Variables (Required)
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `GEMINI_API_KEY`
- `LIVEKIT_URL`
- `LIVEKIT_API_KEY`
- `LIVEKIT_API_SECRET`
- `CLOUDINARY_URL` (or Cloud Name, API Key, API Secret)
- `RESEND_API_KEY` / `SENDGRID_API_KEY` (for OTP)

## Development Commands
- `npm run dev`: Start dev server with Vite middlewares.
- `npm run build`: Build frontend and backend.
- `npm run lint`: Type-check.
- `npm run test`: Run Vitest suite.
