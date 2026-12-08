# AYUSH Academy Security Specification (Phase 0 TDD)

## 1. Core Data Invariants
1. **PII Isolation**: `users/{userId}` documents (containing email, mobile, college) are strictly readable only by `request.auth.uid == userId` or verified Super Admins. Blanket authenticated listing is forbidden.
2. **No Self-Assigned Privilege Escalation**: Newly registered users can only create `role: "student"` (except the bootstrapped platform owner email with `email_verified == true`), and users cannot modify their own `role` field.
3. **Master Gate on Subcollections**: Writes to `users/{userId}/progress/{itemId}` and `users/{userId}/testAttempts/{attemptId}` verify that the parent `users/{userId}` document exists and strictly belong to `request.auth.uid == userId`.
4. **Content Approval Gate**: Public and student queries on `curriculumNodes`, `notes`, `questions`, `tests`, and `clinicalCases` can only access documents where `approvalStatus == 'published'`. Only Faculty/Content Managers/Admins can create or view drafts, and only Content Managers/Super Admins can transition items to `published`.
5. **Terminal State Locking**: Completed `testAttempts` cannot be edited by students after submission. Resolved `doubts` cannot be edited by students. `auditLogs` are strictly append-only (no update/delete).
6. **Temporal & Structural Integrity**: All `createdAt` / `updatedAt` timestamps must match `request.time`, all string lengths and array sizes are bounded, and all path IDs satisfy `^[a-zA-Z0-9_\-]+$`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Fail with PERMISSION_DENIED)
1. **Self-Admin Escalation on Create**: Student creates `/users/stu1` with `role: "super_admin"`.
2. **Role Shadow Update**: Student updates `/users/stu1` adding `role: "faculty"` or shadow key `isPremium: true`.
3. **PII Read Leak**: Authenticated Student B calls `get` on `/users/stu1`.
4. **Unverified Admin Email Spoof**: User with admin email but `email_verified: false` attempts to list `/users`.
5. **Student Publishing Draft Note**: Student creates `/notes/note1` with `approvalStatus: "published"`.
6. **Faculty Bypassing Admin Approval**: Faculty updates `/notes/note1` directly to `approvalStatus: "published"` (only Content Manager / Super Admin may publish).
7. **Unpublished Draft Scraping**: Student runs `list` on `/notes` without `where('approvalStatus', '==', 'published')`.
8. **Score Tampering on Terminal Test Attempt**: Student updates `/users/stu1/testAttempts/att1` changing `score: 480`.
9. **Cross-User Progress Poisoning**: Student B writes to `/users/stu1/progress/item1`.
10. **Doubt Spoofing**: Student A creates `/doubts/d1` with `studentUid: "stu2"` or pre-populated `facultyReply`.
11. **Audit Log Deletion / Tampering**: Faculty or Admin attempts `delete` or `update` on `/auditLogs/log1`.
12. **Resource / ID Poisoning**: Attacker writes document with 200-char invalid ID `../../hack` or 2MB `prompt` string or spoofed `createdAt` timestamp.
