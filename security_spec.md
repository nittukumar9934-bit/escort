# Security Specification — Kavya Atelier Models

## 1. Data Invariants
1. **Admin-Only Content Mutation**: Only verified agency admins (`request.auth.token.email == 'nittukumar9934@gmail.com'` with `email_verified == true`, or listed in `/admins/{uid}`) may create, update, or delete records in `/models`, `/blogPosts`, and `/locations`.
2. **Published-Only Public Visibility**: Unauthenticated and non-admin visitors may only read or list `/models`, `/blogPosts`, and `/locations` documents whose `status == 'published'` (enforced directly in `allow get` and `allow list` against `resource.data.status`).
3. **Immutable Ownership & Temporal Integrity**: `authorId` and `createdAt` are immutable after creation; `createdAt == request.time` on create and `updatedAt == request.time` on create/update.
4. **Strict Schema & Volumetric Guards**: Every write passes `isValidModelProfile`, `isValidBlogPost`, or `isValidLocationOffice`, enforcing `keys().hasAll(...)`, `keys().hasOnly(...)`, enum validation, regex slug/ID checks, and bounded string sizes.
5. **Admin Roster Isolation**: `/admins/{adminUid}` is readable only by the matching admin user or another admin, and writable only by an existing admin with strict field validation (`uid`, `email`, `role == 'admin'`, `createdAt == request.time`).

## 2. Adversarial "Dirty Dozen" Test Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection on Model Create**: Model payload with extra `{ isVerified: true }` -> rejected by `keys().hasOnly(...)`.
2. **Unverified Admin Email Spoof**: Signed-in user with `email: 'nittukumar9934@gmail.com'` and `email_verified: false` -> rejected by `email_verified == true`.
3. **Non-Admin Model Creation**: Signed-in non-admin user attempting to create `/models/m1` -> rejected by `isAdmin()`.
4. **Self-Assigned Admin Escalation**: Signed-in non-admin attempting to write `/admins/{theirUid}` with `role: 'admin'` -> rejected by `isAdmin()`.
5. **Oversized ID Poisoning**: Attempting to write `/models/${'a'.repeat(200)}` -> rejected by `isValidId(modelId)` (`size() <= 128`).
6. **Client Timestamp Tampering**: Admin creating a model with `createdAt` in the past instead of `request.time` -> rejected by `incoming().createdAt == request.time`.
7. **Immutable Field Mutation**: Admin updating `authorId` or `createdAt` on an existing `/models/{modelId}` -> rejected by `incoming().authorId == existing().authorId && incoming().createdAt == existing().createdAt`.
8. **Invalid City Slug Injection**: Creating a model with `citySlug: 'london'` -> rejected by enum allowlist.
9. **Draft Leak via Public List Query**: Public visitor querying `/models` without `where('status', '==', 'published')` -> rejected by `allow list: if resource.data.status == 'published' || isAdmin()`.
10. **Value Poisoning on Height**: Creating a model with `heightCm: 999` or string `"tall"` -> rejected by `data.heightCm is int && data.heightCm >= 130 && data.heightCm <= 220`.
11. **Oversized Bio Denial-of-Wallet**: Creating a model with `bioDetails` > 1200 chars -> rejected by `.size() <= 1200`.
12. **Blog Post Content Truncation / Empty Bypass**: Creating a blog post with empty `content` (`""`) -> rejected by `data.content.size() >= 20`.
