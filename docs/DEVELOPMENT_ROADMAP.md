# NixTalk Development Roadmap

## Phase A: Reliability and Security
**Goal:** Stabilize the core engine and protect user data.
- [ ] Strengthen Firebase authorization rules for all collections.
- [ ] Implement robust error handling and retries in service layers.
- [ ] Ensure full data isolation between users.
- [ ] Add automated regression tests for critical business logic (SRS, Scoring).
- [ ] Verify data integrity for high-concurrency room updates.

## Phase B: Complete the Learning Foundation
**Goal:** Provide a complete structured learning experience.
- [ ] Finalize multilingual vocabulary master seeding.
- [ ] Complete structured Courses and Lessons UI/UX flow.
- [ ] Implement all practice modes (Fill-in-the-blank, Translation, Sentence Building).
- [ ] Refine Spaced Repetition (SRS) due-date logic and UI indicators.
- [ ] Build accurate user progress dashboard from real persisted data.

## Phase C: AI Personal Learning Plan
**Goal:** Adaptive study planning.
- [ ] Design adaptive planner based on CEFR level and goals.
- [ ] Generate study plans considering existing vocabulary performance.
- [ ] Track daily activity streaks and learning time.
- [ ] Allow users to adjust goals and schedule.

## Phase D: Adaptive AI Tutor
**Goal:** Advanced conversational feedback.
- [ ] Implement AI grammar explanations at specific learner levels.
- [ ] Add contextual example generation based on user weak points.
- [ ] Distinguish verified content from model-generated "hallucinations".
- [ ] Offer controlled conversational scenarios (e.g., ordering coffee, job interview).

## Phase E: Vocabulary Intelligence
**Goal:** Deep linguistic data integration.
- [ ] Broaden vocabulary coverage for all supported languages.
- [ ] Link vocabulary master records to lesson content.
- [ ] Add pronunciation audio support (TTS integration).
- [ ] Detect and merge duplicate user wishlist entries automatically.

## Phase F: Communication and Speaking Practice
**Goal:** High-fidelity social learning.
- [ ] Stabilize LiveKit voice room reconnect logic.
- [ ] Add structured speaking exercises inside rooms.
- [ ] Generate post-session speaking performance summaries (AI-driven).
- [ ] Improve host moderation tools and permission UI.

## Phase G: Quality and Scalability
**Goal:** Production readiness.
- [ ] Full accessibility (A11y) audit and WCAG compliance.
- [ ] Performance optimization for large Firestore collections (Pagination).
- [ ] Implement rate limiting and AI cost monitoring.
- [ ] Establish automated backup and migration procedures.
