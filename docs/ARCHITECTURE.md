# NixTalk Architecture

## System Overview
NixTalk is a hybrid social-learning application. It combines real-time communication (voice/chat) with asynchronous learning tools (SRS/Courses).

## Data Flow Diagram
```mermaid
graph TD
    User((User))
    Web[Frontend React/Vite]
    Server[Express Node.js Server]
    Firebase[(Cloud Firestore)]
    Auth[Firebase Auth]
    LiveKit[LiveKit Cloud Audio]
    Gemini[Google Gemini AI]
    Cloudinary[Cloudinary Media]

    User <--> Web
    Web <--> Auth
    Web <--> Firebase
    Web <--> Server
    Server <--> LiveKit
    Server <--> Gemini
    Server <--> Cloudinary
    Server <--> Firebase
```

## Module Responsibilities
### 1. Frontend (`src/`)
- **UI Components:** Reusable atoms (Button, Avatar) and organisms (Sidebar, ChatWindow).
- **Screens:** High-level page containers managing screen-specific state.
- **Lib Services:** Client-side wrappers for Firebase SDK, storage, and server API calls.
- **Contexts:** Global state for Authentication and Theme.

### 2. Backend (`server.ts`)
- **Gateways:** Proxies to 3rd party APIs (LiveKit, Gemini, Resend) to keep keys secure.
- **Lifecycle Management:** Background tasks that monitor room presence and perform cleanups.
- **Authoritative Logic:** Verifying user roles before issuing LiveKit tokens.

### 3. Database (Firestore)
- **Zero-Trust Rules:** `firestore.rules` enforces that users only touch their own data or data they have clear permission to (e.g., as a room host).
- **Relational Mapping:** 
    - Users have subcollections for private learning data (`vocabulary_wishlist`, `courseProgress`).
    - Rooms have subcollections for transient data (`presence`, `messages`).
    - Master data is kept in root collections (`vocabulary_master`, `courses`).

## Voice Communication Flow
1. User clicks "Join Room".
2. Frontend calls `/api/livekit/token` with Room ID and User UID.
3. Server verifies User role in Firestore `rooms/{roomId}`.
4. Server generates JWT token with appropriate publish/subscribe grants.
5. Frontend uses `LiveKit-Client` to connect to the audio cloud.
6. Frontend starts a periodic heartbeat update to Firestore `rooms/{roomId}/presence/{userId}`.
7. Background worker on server periodically scans `presence` and closes empty rooms.

## AI Interaction Flow
1. User sends message in `LearnScreen`.
2. Frontend calls `/api/ai/coach/chat` with conversation history.
3. Server builds a system prompt using `coachLanguagePolicy.ts`.
4. Server calls Gemini 3.8 Flash with a strict JSON response schema.
5. Server returns structured feedback (Reply, Correction, Grammar Tip, New Vocab).
6. Frontend saves the interaction to Firestore for persistence.

## Direct Messaging & Delivery Receipts Architecture
1. **Permission Gatekeeper:**
   - Server-side authoritative evaluation via `/api/messages/check-permission` and `/api/messages/send-direct`.
   - Four distinct policies: `mutual_followers` (default for all new users), `following`, `everyone`, `nobody`.
   - Validates bidirectional block lists (`users/{uid}/blocks/{targetUid}`) before permitting contact.
   - Client and Firestore rules security synchronization (`firestore.rules` enforces recipient-only status/delivered/read updates).
2. **Three-State Message Lifecycle:**
   - **Sent:** Persisted to Firestore (`status: 'sent'`, `deliveredTo: []`, `readBy: [senderId]`).
   - **Delivered:** Recipient client automatically calls `/api/messages/acknowledge-delivery` (`status: 'delivered'`, `deliveredTo: [recipientUid]`, server timestamp in `deliveredAtMap`).
   - **Read:** Recipient views active conversation with `sendReadReceipts === true` (`status: 'read'`, `readBy: [recipientUid]`, server timestamp in `readAtMap`).
   - **Privacy Respect:** If recipient sets `sendReadReceipts = false`, unread counters reset locally for reader while message status stays `delivered` to sender.
3. **Idempotence & Network Protection:**
   - In-memory de-duplication caches (`inFlightDeliveredAcks`, `inFlightReadAcks`) in `src/lib/messagingService.ts` prevent repeated or redundant network requests during snapshot changes.

