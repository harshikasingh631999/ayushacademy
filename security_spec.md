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

## 3. NTET Course Manual Enrollment Approval & Access Control Invariants
1. **Server-Side + Firestore Content Gate**: Protected NTET Homoeopathy examinations (`/ntetTests/{testId}`, `/ntetTests/{testId}/questions/{questionId}`, `/users/{uid}/ntetSessions/{sessionId}`, `/users/{uid}/ntetAttempts/{attemptId}`, and `/api/ntet/tests/**`) are strictly accessible ONLY to verified Admins or students whose `/courseEnrollments/{uid}__ntet_homoeopathy` document has `accessStatus == 'ACTIVE'` AND (`expiryDate == null || expiryDate > request.time`), except for the 2 designated free open-access papers (`ntet_2024_original_paper`, `ntet_mock_test_1`).
2. **Direct Request Without Payment Receipts**: Authenticated students submit enrollment requests directly into `/coursePaymentRequests/{requestId}` with optional `courseTitle` (0–160 chars) and optional `studentMessage` (0–1000 chars); `mobileNumber`, `transactionId`, and `screenshotFileName` are optional (minLength 0).
3. **Zero Self-Approval & Super Admin Exclusivity**: Students can NEVER set `accessStatus: 'ACTIVE'`, `paymentStatus: 'APPROVED'`, `approvedAt`, `approvedBy`, `expiryDate`, or `adminNote` on their own enrollment or request. ONLY verified Super Admins (`isSuperAdmin()`) can approve, reject, revoke, or update course enrollment access.
4. **Atomic Duplicate-Pending Prevention**: Submitting a `/coursePaymentRequests/{requestId}` atomically updates `/courseEnrollments/{uid}__ntet_homoeopathy` to `PENDING` (`getAfter()`), and Firestore rules reject creating a new request whenever the student's existing enrollment is already `PENDING` or `ACTIVE` (and unexpired).
5. **Strict Cross-Student Isolation**: Student A can never read or modify Student B's `courseEnrollments`, `coursePaymentRequests`, or `courseAccessHistory`.
6. **Immediate Revocation & Automatic Expiry**: Revoking access (`accessStatus: 'REVOKED'`) or passing `expiryDate <= request.time` immediately blocks all Firestore reads/writes and server API requests to protected NTET tests and questions.
7. **Admin-Managed Per-Test Lock/Unlock (`isFree`)**: By default, only 1 PYQ (`ntet_2024_original_paper`) and 1 Mock Test (`ntet_mock_test_1`) are unlocked (`isFree: true`); all remaining NTET tests are locked (`isFree: false`, Premium Access Required). Only verified Admins can toggle `isFree` on `/ntetTests/{testId}`, and Firestore rules (`isFreeNtetTestId(testId)`) + backend APIs immediately enforce the updated lock state on `questions`, `ntetSessions`, `ntetAttempts`, and `ntetLeaderboardEntries`.
8. **NTET Enrollment & Locking Adversarial Payloads (Must All Return PERMISSION_DENIED / 403)**:
   - Unapproved or pending student reads restricted `/ntetTests/{testId}/questions/{qId}` or calls `GET /api/ntet/tests/:id/questions` or `POST /api/ntet/submit`.
   - Student attempts to update `/ntetTests/{testId}` to set `isFree: true` (must be rejected; Admin-only).
   - Pending student attempts to create a duplicate `/coursePaymentRequests/{req2}`.
   - Student attempts to create/update `/courseEnrollments/{uid}__ntet_homoeopathy` with `accessStatus: 'ACTIVE'`, `paymentStatus: 'APPROVED'`, or future `expiryDate`.
   - Student or non-Super-Admin (`faculty` / `content_manager`) attempts to update `/coursePaymentRequests/{reqId}` to `paymentStatus: 'APPROVED'` or `'REJECTED'`.
   - Student A attempts to read or update Student B's `/courseEnrollments/{uidB}__ntet_homoeopathy` or `/coursePaymentRequests/{reqB}`.
   - Revoked or expired (`expiryDate <= now`) student attempts to read restricted NTET test questions or submit an exam session.

## 4. Phase 1 EdTech Platform (Courses, Batches, Protected Classes & Enrollments) Invariants
1. **Default Locked / Coming Soon Catalog Protection**: All newly created or unreleased courses in `/edtechCourses/{courseId}` default to `isLocked: true`, `publishStatus: 'coming_soon'`, and `enrollmentEnabled: false`. Only verified Admins (`isAdmin()`) may create, edit, unlock, or publish courses.
2. **Protected Paid Class & Lecture Isolation**: `/edtechClasses/{classId}` (containing live class meeting URLs, recorded lecture URLs, and paid class PDFs) is strictly unreadable to unauthenticated or non-enrolled users. Access requires `isAdmin()`, OR assigned faculty (`isFacultyOrAdmin() && existing().facultyUid == request.auth.uid`), OR an authenticated student with an `active` enrollment document `/edtechCourseEnrollments/{uid}__{courseId}` whose parent `/edtechCourses/{courseId}` is simultaneously unlocked (`isLocked == false`) and published (`publishStatus == 'published'`).
3. **Locked Course Enrollment Rejection**: Students cannot submit even a `pending` enrollment into `/edtechCourseEnrollments/{uid}__{courseId}` when the parent course has `isLocked == true` or `publishStatus != 'published'` or `enrollmentEnabled == false`, and students can NEVER self-approve (`status == 'active'`).
4. **Faculty Batch Confinement**: Faculty members can read only batches where `facultyUid == request.auth.uid` (unless Admin) and can schedule/upload classes strictly inside their own assigned batch (`get(edtechBatches/{batchId}).data.facultyUid == request.auth.uid`).
5. **Phase 1 Adversarial Payloads (Must All Return PERMISSION_DENIED)**:
   - Student attempts to update `/edtechCourses/bhms_first_year` to set `isLocked: false` or `publishStatus: 'published'`.
   - Student attempts to create `/edtechCourseEnrollments/{uid}__bhms_first_year` while `bhms_first_year` has `isLocked: true` or `publishStatus: 'coming_soon'`.
   - Student attempts to create `/edtechCourseEnrollments/{uid}__bhms_first_year` with `status: 'active'` or `paymentStatus: 'paid'`.
   - Unenrolled student attempts `get` or `list` on `/edtechClasses` for any course.
   - Faculty A attempts to create or update a class inside Faculty B's assigned batch.
   - Student A attempts to read or list Student B's `/edtechCourseEnrollments/{uidB}__{courseId}` containing email/payment details.




