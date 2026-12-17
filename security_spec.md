# Security Spec — YUHAM.DIGITAL · Base de Operaciones

## 1. Data Invariants
1. **Strict Owner Isolation**: Every document under `/users/{userId}` and its subcollections (`diagnoses`, `academyProgress`, `builderProjects`) can only be read or written by the authenticated verified owner (`request.auth.uid == userId`) or an authenticated verified SuperAdmin.
2. **No Self-Assigned Privileges**: A user creating `/users/{userId}` MUST set `role == 'client'` and cannot escalate to `'admin'` or grant themselves `'active'` access unless an active `/accountGrants/{grantId}` matches their verified email or they are SuperAdmin.
3. **Immutable Ownership & Temporal Integrity**: `uid` / `ownerId` and `createdAt` cannot change on update; `createdAt` and `updatedAt` must match `request.time`.
4. **SuperAdmin Separation**: Only `yuham.digital@gmail.com` (`email_verified == true`) or documents explicitly listed in `/admins/{uid}` can list all users or manage `/accountGrants/{grantId}`.
5. **Bounded Payloads**: All strings and arrays have strict `.size()` caps to prevent Denial of Wallet attacks, and all document IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars).

## 2. The "Dirty Dozen" Attack Payloads
1. Unauthenticated read of `/users/userA`. -> `PERMISSION_DENIED`
2. Authenticated User B reading `/users/userA/diagnoses/diag1`. -> `PERMISSION_DENIED`
3. User A creating `/users/userA` with `role: 'admin'`. -> `PERMISSION_DENIED`
4. User A updating `/users/userA` with a shadow field `isVerified: true`. -> `PERMISSION_DENIED`
5. User A updating `/users/userA` with `accessStatus: 'active'` when currently `'pending'`. -> `PERMISSION_DENIED`
6. Unverified email spoof claiming `yuham.digital@gmail.com` with `email_verified: false`. -> `PERMISSION_DENIED`
7. Non-admin creating `/accountGrants/victim_gmail_com`. -> `PERMISSION_DENIED`
8. User A creating `/users/userA/academyProgress/lesson-1` with `ownerId: 'userB'`. -> `PERMISSION_DENIED`
9. User A creating `/users/userA/builderProjects/bad..id` (invalid ID characters). -> `PERMISSION_DENIED`
10. User A writing a 200KB string into `headline` in `builderProjects`. -> `PERMISSION_DENIED`
11. User A backdating `createdAt` to a client timestamp instead of `request.time`. -> `PERMISSION_DENIED`
12. Authenticated User A attempting blanket `list` on `/users` or `/accountGrants`. -> `PERMISSION_DENIED`
