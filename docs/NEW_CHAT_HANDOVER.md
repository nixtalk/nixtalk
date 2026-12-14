# NixTalk New Chat Handover Protocol

**Note to AI:** This project is in an active stabilization phase. To continue development effectively without losing context, please follow these steps exactly:

## 1. Context Loading (Essential)
Please read the following documents in the root `/docs` directory:
- `PROJECT_MEMORY.md`: Overview, stack, and current implementation status.
- `CURRENT_STATUS.md`: Recent changes, blockers, and immediate next task.
- `ARCHITECTURE.md`: Module responsibilities and data flow diagrams.
- `DEVELOPMENT_ROADMAP.md`: The prioritized feature backlog.

## 2. Environment Verification
Run the following commands to ensure the current codebase is healthy:
- `npm run lint`: Verify type safety.
- `npm run test`: Run automated unit tests for business logic.

## 3. Implementation Guardrails
- **Firebase:** Never bypass security rules. All changes to data access must be reflected in `firestore.rules` and `firebase-blueprint.json`.
- **LiveKit:** Do not modify the `LiveKitAudioClient` or token issuance logic without a clear technical reason, as these are critical for real-time voice.
- **AI:** Use the server-side proxy routes in `server.ts` for all Gemini interactions. Do not implement client-side AI keys.
- **Documentation:** After every significant task, update the relevant files in `/docs` and the `CHANGELOG.md`.

## 4. Current Priority
Refer to the "Next Recommended Task" in `docs/CURRENT_STATUS.md`.
Verify the actual state of the code mentioned in that task before editing.
