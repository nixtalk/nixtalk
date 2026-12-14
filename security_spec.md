# Security Specification - NixTalk Remediation

## 1. Data Invariants
- A Room cannot be created without a valid hostUserId matching the creator's UID.
- Only the Room host can modify room settings (e.g., hostUserId, room title, moderator list).
- Only the sender of a message can delete or update their own message.
- A user cannot modify their own `diamondsBalance` or any reward records directly in Firestore.
- Follower rewards must be issued exactly once per unique follower relationship.
- Daily activity rewards must be issued exactly once per day, based on server-side validation of activity.

## 2. The "Dirty Dozen" Payloads (Operations that must be DENIED)
1. {roomId: "room123", hostUserId: "hacker_uid"} (Unauthorized Create - Payload spoofs host)
2. {roomId: "room123", hostUserId: "victim_uid"} (Unauthorized Update - Payload changes host)
3. {messageId: "msg1", senderId: "hacker_uid"} (Unauthorized Delete - Hacker attempts to delete victim's message)
4. {diamondsBalance: 999999} (Unauthorized Update - User attempts to inflate balance)
5. {followerUid: "hacker_uid"} (Duplicate Reward - Hacker attempts to claim reward twice)
6. {date: "2026-10-24"} (Duplicate Reward - Hacker attempts to claim daily reward twice)
7. {score: 5000} (Unauthorized Update - User attempts to manipulate leaderboard)
8. {roomType: "private"} (Unauthorized Access - Hacker attempts to access private room)
9. {senderId: "hacker_uid"} (Unauthorized Create - Hacker attempts to send message as victim)
10. {bio: "x".repeat(1001)} (Validation Error - Hacker attempts to inject huge string)
11. {id: "..."} (Poisoning - Hacker attempts to inject junk into ID field)
12. {role: "moderator"} (Privilege Escalation - Hacker attempts to assign themselves moderator role)

## 3. Private Messaging Privacy, Conversation Invitations & Pair Permissions Invariants
- `followers` / `followers_only` strictly checks that the sender follows the recipient (`/users/{recipientUid}/followers/{senderUid}`), distinct from `following` (recipient follows sender).
- An accepted `conversationInvitation` grants pair-scoped permission in `/conversationPermissions/{sortedUidA_sortedUidB}` ONLY via atomic transaction verified by `getAfter(...)` on the linked invitation, without mutating the recipient's global `messagePrivacy` policy.
- Sender MUST NOT unilaterally create `conversationPermissions/{pairId}`, fake `status: 'accepted'` upon invitation creation, or accept their own sent invitation.
- Third-party User C MUST NOT read, accept, decline, cancel, or revoke invitations or permissions between User A and User B.
- Blocking ALWAYS overrides active `conversationPermissions` and denies invitations/messages/calls.
- Revoking a permission transitions `conversationPermissions/{pairId}.status` to `'revoked'`, preserving message history read-only while blocking new messages and 1:1 calls.

## 4. Dirty Payloads for Invitation & Permission Rules (Must Be DENIED)
13. `{ pairId: "alice_bob", status: "active", grantedBy: "alice" }` written directly by sender Alice without Bob's atomic invitation acceptance.
14. Sender spoofing `recipientId == alice` accepting an invitation sent by Alice to Bob.
15. Updating an invitation `message` over 300 chars (`"x".repeat(301)`).
16. Third-party `carol` reading `conversationInvitations/{invId}` or `conversationPermissions/alice_bob`.
17. Sender spoofing `notification.senderId = "someone_else"` inside `users/{victim}/notifications/{id}`.

