import {
  buildOverallRankedCandidates,
  buildTestRankedCandidates,
  fetchAllCompletedLeaderboardEntries,
  getFirestoreBaseUrl,
  getFirestoreDocumentResourceName,
  type ServerFirebaseConfig,
  type StoredLeaderboardEntry,
} from './ntetRankingEngine.ts';
import type { AccountStatus, SiteAnnouncement, UserRole, WebsiteSettings } from '../types/academy.ts';
import type {
  MostAttemptedTestStat,
  PublicSiteConfigResponse,
  StudentGrowthPoint,
  SuperAdminOverviewAnalytics,
  SuperAdminStudentDetail,
  SuperAdminStudentSummary,
  VerifiedSessionResponse,
} from '../types/superAdmin.ts';

// AUTHORIZED SUPER ADMIN EMAIL — strictly verified server-side against Firebase Auth
export const BOOTSTRAPPED_SUPER_ADMIN_EMAIL = 'harshikasingh631999@gmail.com';

type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { nullValue: null }
  | { timestampValue: string }
  | { arrayValue: { values?: FirestoreValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreValue> } };

interface FirestoreDocument {
  name?: string;
  fields?: Record<string, FirestoreValue>;
  createTime?: string;
  updateTime?: string;
}

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
  id: 'main',
  bannerEnabled: false,
  bannerText: '',
  maintenanceNotice: '',
  showNtetSection: true,
  showAiapgetSection: true,
  showUniversityPyqsSection: true,
  showClinicalCasesSection: true,
  supportEmail: 'support@ayushuniverse.edu',
  supportPhone: '',
  updatedBy: 'system',
};

function toFirestoreValue(val: unknown): FirestoreValue {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    if (Number.isInteger(val)) return { integerValue: String(val) };
    return { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) {
    return { arrayValue: { values: val.map((v) => toFirestoreValue(v)) } };
  }
  if (typeof val === 'object') {
    const fields: Record<string, FirestoreValue> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

function fromFirestoreValue(val: FirestoreValue | undefined): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    return (val.arrayValue.values || []).map((item) => fromFirestoreValue(item));
  }
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

function fromFirestoreFields(fields?: Record<string, FirestoreValue>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

function extractDocId(name?: string): string {
  if (!name) return '';
  const parts = name.split('/');
  return parts[parts.length - 1] || '';
}

function sanitizeDocId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}

export function normalizeRole(raw: unknown): UserRole {
  if (
    raw === 'student' ||
    raw === 'faculty' ||
    raw === 'content_manager' ||
    raw === 'super_admin'
  ) {
    return raw;
  }
  return 'student';
}

export function normalizeAccountStatus(raw: unknown): AccountStatus {
  if (raw === 'active' || raw === 'suspended' || raw === 'blocked') {
    return raw;
  }
  return 'active';
}

export function isAuthorizedSuperAdminEmail(email: string, emailVerified: boolean): boolean {
  return emailVerified === true && email.trim().toLowerCase() === BOOTSTRAPPED_SUPER_ADMIN_EMAIL;
}

async function listCollectionDocs(
  config: ServerFirebaseConfig,
  collectionPath: string,
  idToken?: string,
  pageSize = 300
): Promise<Array<{ id: string; data: Record<string, unknown>; createTime?: string }>> {
  const baseUrl = getFirestoreBaseUrl(config);
  const docs: Array<{ id: string; data: Record<string, unknown>; createTime?: string }> = [];
  let pageToken = '';
  const headers: Record<string, string> = {};
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  for (let page = 0; page < 10; page++) {
    const url = `${baseUrl}/${collectionPath}?pageSize=${pageSize}${
      pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''
    }`;
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) break;
    const payload = (await res.json()) as {
      documents?: FirestoreDocument[];
      nextPageToken?: string;
    };
    const batch = Array.isArray(payload.documents) ? payload.documents : [];
    for (const d of batch) {
      docs.push({
        id: extractDocId(d.name),
        data: fromFirestoreFields(d.fields),
        createTime: d.createTime,
      });
    }
    if (!payload.nextPageToken) break;
    pageToken = payload.nextPageToken;
  }
  return docs;
}

async function commitFirestoreWrites(
  config: ServerFirebaseConfig,
  idToken: string,
  writes: Array<Record<string, unknown>>
): Promise<void> {
  const commitUrl = `${getFirestoreBaseUrl(config)}:commit`;
  const res = await fetch(commitUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({ writes }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore write rejected (${res.status}): ${errText.slice(0, 260)}`);
  }
}

// ---------------------------------------------------------------------------
// 1. Authoritative Session Verification & Super Admin Bootstrap
// ---------------------------------------------------------------------------

export async function verifyAndBootstrapSession(params: {
  config: ServerFirebaseConfig;
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName?: string;
  idToken: string;
}): Promise<VerifiedSessionResponse> {
  const { config, uid, email, emailVerified, displayName, idToken } = params;
  const baseUrl = getFirestoreBaseUrl(config);
  const docUrl = `${baseUrl}/users/${encodeURIComponent(uid)}`;
  const docName = getFirestoreDocumentResourceName(config, `users/${uid}`);

  const bootstrappedSuperAdmin = isAuthorizedSuperAdminEmail(email, emailVerified);

  let existingDoc: Record<string, unknown> | null = null;
  const getRes = await fetch(docUrl, {
    headers: { Authorization: `Bearer ${idToken}` },
    signal: AbortSignal.timeout(8000),
  });
  if (getRes.ok) {
    const parsed = (await getRes.json()) as FirestoreDocument;
    existingDoc = fromFirestoreFields(parsed.fields);
  }

  if (!existingDoc) {
    const assignedRole: UserRole = bootstrappedSuperAdmin ? 'super_admin' : 'student';
    const fullName =
      (displayName && displayName.trim().slice(0, 120)) ||
      (bootstrappedSuperAdmin ? 'Dr. Harshika Singh' : 'BHMS Student');

    const fields: Record<string, FirestoreValue> = {
      uid: toFirestoreValue(uid),
      fullName: toFirestoreValue(fullName),
      email: toFirestoreValue(email.slice(0, 160)),
      mobile: toFirestoreValue(''),
      profYear: toFirestoreValue(assignedRole === 'super_admin' ? 'faculty' : 'first_prof'),
      college: toFirestoreValue(''),
      session: toFirestoreValue('2026-2027'),
      role: toFirestoreValue(assignedRole),
      accountStatus: toFirestoreValue('active'),
      statusReason: toFirestoreValue(''),
      statusUpdatedBy: toFirestoreValue(''),
      studyStreak: toFirestoreValue(1),
      onboardingCompleted: toFirestoreValue(assignedRole === 'super_admin'),
      course: toFirestoreValue('BHMS'),
      academicStatus: toFirestoreValue(assignedRole === 'super_admin' ? 'other' : 'first_prof'),
      admissionYear: toFirestoreValue(''),
      expectedCompletionYear: toFirestoreValue(''),
      learningGoals: toFirestoreValue([]),
      goalTrack: toFirestoreValue('curriculum_only'),
      aiapgetTargetYear: toFirestoreValue(''),
      aiapgetPrepLevel: toFirestoreValue(''),
      aiapgetPreferredMode: toFirestoreValue(''),
      profileCompletionPct: toFirestoreValue(assignedRole === 'super_admin' ? 100 : 25),
    };

    try {
      await commitFirestoreWrites(config, idToken, [
        {
          update: {
            name: docName,
            fields,
          },
          updateTransforms: [
            { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ],
          currentDocument: { exists: false },
        },
      ]);
    } catch {
      // Document may have been concurrently created; continue with verified role
    }

    return {
      uid,
      email,
      emailVerified,
      role: assignedRole,
      isSuperAdmin: assignedRole === 'super_admin',
      isAdmin: assignedRole === 'super_admin',
      isFacultyOrAdmin: assignedRole === 'super_admin',
      accountStatus: 'active',
      statusReason: '',
      redirectView: assignedRole === 'super_admin' ? 'admin' : 'dashboard',
    };
  }

  // Existing document: if verified bootstrapped Super Admin, ensure role is super_admin & active in Firestore
  if (bootstrappedSuperAdmin) {
    const storedRole = normalizeRole(existingDoc.role);
    const storedStatus = normalizeAccountStatus(existingDoc.accountStatus);
    const storedOnboarding = existingDoc.onboardingCompleted === true;

    if (storedRole !== 'super_admin' || storedStatus !== 'active' || !storedOnboarding) {
      try {
        await commitFirestoreWrites(config, idToken, [
          {
            update: {
              name: docName,
              fields: {
                role: toFirestoreValue('super_admin'),
                accountStatus: toFirestoreValue('active'),
                onboardingCompleted: toFirestoreValue(true),
                profYear: toFirestoreValue('faculty'),
                profileCompletionPct: toFirestoreValue(100),
              },
            },
            updateMask: {
              fieldPaths: [
                'role',
                'accountStatus',
                'onboardingCompleted',
                'profYear',
                'profileCompletionPct',
              ],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            currentDocument: { exists: true },
          },
        ]);
      } catch {
        // Fallback: server still returns authoritative super_admin session
      }
    }

    return {
      uid,
      email,
      emailVerified,
      role: 'super_admin',
      isSuperAdmin: true,
      isAdmin: true,
      isFacultyOrAdmin: true,
      accountStatus: 'active',
      statusReason: '',
      redirectView: 'admin',
    };
  }

  const storedRole = normalizeRole(existingDoc.role);
  const accountStatus = normalizeAccountStatus(existingDoc.accountStatus);
  const statusReason = typeof existingDoc.statusReason === 'string' ? existingDoc.statusReason : '';
  const isActive = accountStatus === 'active';
  const effectiveRole: UserRole = isActive ? storedRole : 'student';
  const isSuperAdmin = isActive && emailVerified && effectiveRole === 'super_admin';
  const isAdmin =
    isActive && emailVerified && (effectiveRole === 'super_admin' || effectiveRole === 'content_manager');
  const isFacultyOrAdmin =
    isActive &&
    emailVerified &&
    (effectiveRole === 'super_admin' || effectiveRole === 'content_manager' || effectiveRole === 'faculty');

  return {
    uid,
    email,
    emailVerified,
    role: storedRole,
    isSuperAdmin,
    isAdmin,
    isFacultyOrAdmin,
    accountStatus,
    statusReason,
    redirectView: isSuperAdmin ? 'admin' : 'dashboard',
  };
}

// ---------------------------------------------------------------------------
// 2. Super Admin Student Status Control (Activate / Suspend / Block)
// ---------------------------------------------------------------------------

export async function updateStudentAccountStatusOnServer(params: {
  config: ServerFirebaseConfig;
  adminActor: { uid: string; email: string; idToken: string };
  targetUid: string;
  accountStatus: AccountStatus;
  reason?: string;
}): Promise<{ targetUid: string; accountStatus: AccountStatus; statusReason: string }> {
  const { config, adminActor, targetUid, accountStatus, reason } = params;

  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(targetUid)) {
    throw new Error('Invalid student account ID.');
  }
  if (targetUid === adminActor.uid) {
    throw new Error('Super Admin cannot suspend or block their own account.');
  }
  if (accountStatus !== 'active' && accountStatus !== 'suspended' && accountStatus !== 'blocked') {
    throw new Error('Invalid account status. Must be active, suspended, or blocked.');
  }

  const cleanReason =
    accountStatus === 'active'
      ? ''
      : (reason || '').replace(/\s+/g, ' ').trim().slice(0, 300);

  const userDocName = getFirestoreDocumentResourceName(config, `users/${targetUid}`);
  const logId = sanitizeDocId(`log_status_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const logDocName = getFirestoreDocumentResourceName(config, `auditLogs/${logId}`);

  await commitFirestoreWrites(config, adminActor.idToken, [
    {
      update: {
        name: userDocName,
        fields: {
          accountStatus: toFirestoreValue(accountStatus),
          statusReason: toFirestoreValue(cleanReason),
          statusUpdatedBy: toFirestoreValue(adminActor.uid),
        },
      },
      updateMask: {
        fieldPaths: ['accountStatus', 'statusReason', 'statusUpdatedBy'],
      },
      updateTransforms: [
        { fieldPath: 'statusUpdatedAt', setToServerValue: 'REQUEST_TIME' },
        { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
      ],
      currentDocument: { exists: true },
    },
    {
      update: {
        name: logDocName,
        fields: {
          actorUid: toFirestoreValue(adminActor.uid),
          actorEmail: toFirestoreValue(adminActor.email.slice(0, 160)),
          action: toFirestoreValue(`ACCOUNT_STATUS_${accountStatus.toUpperCase()}`),
          targetCollection: toFirestoreValue('users'),
          targetId: toFirestoreValue(targetUid),
          summary: toFirestoreValue(
            `Set account ${targetUid} to ${accountStatus.toUpperCase()}${
              cleanReason ? ` (${cleanReason.slice(0, 180)})` : ''
            }`
          ),
        },
      },
      updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
      currentDocument: { exists: false },
    },
  ]);

  return { targetUid, accountStatus, statusReason: cleanReason };
}

// ---------------------------------------------------------------------------
// 3. Individual Student Performance Detail (for Super Admin Drawer)
// ---------------------------------------------------------------------------

export async function fetchStudentDetailForSuperAdmin(params: {
  config: ServerFirebaseConfig;
  idToken: string;
  targetUid: string;
}): Promise<SuperAdminStudentDetail> {
  const { config, idToken, targetUid } = params;
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(targetUid)) {
    throw new Error('Invalid student UID.');
  }

  const baseUrl = getFirestoreBaseUrl(config);
  const [userRes, bhmsAttemptsDocs, allLeaderboardEntries, enrollmentRes] = await Promise.all([
    fetch(`${baseUrl}/users/${encodeURIComponent(targetUid)}`, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(8000),
    }),
    listCollectionDocs(config, `users/${encodeURIComponent(targetUid)}/testAttempts`, idToken, 100),
    fetchAllCompletedLeaderboardEntries(config, idToken),
    fetch(`${baseUrl}/courseEnrollments/${encodeURIComponent(`${targetUid}__ntet_homoeopathy`)}`, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(8000),
    }).catch(() => null),
  ]);

  if (!userRes.ok) {
    throw new Error('Student account not found.');
  }
  const userDoc = (await userRes.json()) as FirestoreDocument;
  const u = fromFirestoreFields(userDoc.fields);

  let ntetAccessStatus = 'LOCKED';
  let ntetExpiryDate: string | null = null;
  if (enrollmentRes && enrollmentRes.ok) {
    const enrollDoc = (await enrollmentRes.json()) as FirestoreDocument;
    const ef = fromFirestoreFields(enrollDoc.fields);
    if (typeof ef.accessStatus === 'string') ntetAccessStatus = ef.accessStatus;
    if (typeof ef.expiryDate === 'string') ntetExpiryDate = ef.expiryDate;
  }

  const overall = buildOverallRankedCandidates(allLeaderboardEntries);
  const myOverall = overall.ranked.find((r) => r.userId === targetUid);

  const studentEntries = allLeaderboardEntries
    .filter((e) => e.userId === targetUid)
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  const testRankCache = new Map<string, { rank: number | null; total: number }>();
  const ntetAttempts = studentEntries.map((entry) => {
    if (!testRankCache.has(entry.testId)) {
      const tr = buildTestRankedCandidates(allLeaderboardEntries, entry.testId);
      const found = tr.ranked.find((r) => r.userId === targetUid);
      testRankCache.set(entry.testId, {
        rank: found ? found.rank : null,
        total: tr.ranked.length,
      });
    }
    const rankMeta = testRankCache.get(entry.testId)!;
    return {
      attemptId: entry.attemptId,
      testId: entry.testId,
      testTitle: entry.testTitle,
      score: entry.score,
      maxScore: entry.maxScore,
      percentage: entry.percentage,
      correctCount: entry.correctCount,
      incorrectCount: entry.incorrectCount,
      unattemptedCount: entry.unattemptedCount,
      accuracy: entry.accuracy,
      timeSpentSec: entry.timeSpentSec,
      submittedAt: entry.submittedAt,
      rank: rankMeta.rank,
      totalParticipants: rankMeta.total,
    };
  });

  const bhmsAttempts = bhmsAttemptsDocs
    .map((doc) => ({
      id: doc.id,
      testId: String(doc.data.testId || ''),
      testTitle: String(doc.data.testTitle || 'BHMS / AIAPGET Test'),
      examTrack: String(doc.data.examTrack || 'bhms_ug'),
      score: Number(doc.data.score) || 0,
      maxScore: Number(doc.data.maxScore) || 0,
      accuracy: Number(doc.data.accuracy) || 0,
      correctCount: Number(doc.data.correctCount) || 0,
      incorrectCount: Number(doc.data.incorrectCount) || 0,
      unansweredCount: Number(doc.data.unansweredCount) || 0,
      timeSpentSec: Number(doc.data.timeSpentSec) || 0,
      createdAt: String(doc.data.createdAt || doc.createTime || ''),
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const avgNtetPct =
    studentEntries.length > 0
      ? Math.round(
          (studentEntries.reduce((s, e) => s + e.percentage, 0) / studentEntries.length) * 100
        ) / 100
      : 0;
  const bestNtetPct =
    studentEntries.length > 0
      ? Math.max(...studentEntries.map((e) => e.percentage))
      : 0;

  const profile: SuperAdminStudentSummary = {
    uid: targetUid,
    fullName: String(u.fullName || 'Student'),
    email: String(u.email || ''),
    mobile: String(u.mobile || ''),
    college: String(u.college || ''),
    course: String(u.course || 'BHMS'),
    profYear: String(u.profYear || ''),
    role: normalizeRole(u.role),
    accountStatus: normalizeAccountStatus(u.accountStatus),
    statusReason: String(u.statusReason || ''),
    createdAt: String(u.createdAt || userDoc.createTime || ''),
    updatedAt: String(u.updatedAt || userDoc.updateTime || ''),
    ntetAttemptsCount: studentEntries.length,
    avgNtetPct,
    bestNtetPct,
    lastActivityAt:
      studentEntries[0]?.submittedAt ||
      bhmsAttempts[0]?.createdAt ||
      String(u.updatedAt || u.createdAt || ''),
    ntetAccessStatus,
  };

  return {
    profile,
    ntetAccessStatus,
    ntetExpiryDate,
    overallRank: myOverall ? myOverall.rank : null,
    totalOverallParticipants: overall.ranked.length,
    ntetAttempts,
    bhmsAttempts,
  };
}

// ---------------------------------------------------------------------------
// 4. Platform-Wide Analytics & Growth Computation
// ---------------------------------------------------------------------------

export function computePlatformAnalyticsFromRecords(input: {
  users: Array<{ id: string; data: Record<string, unknown>; createTime?: string }>;
  entries: StoredLeaderboardEntry[];
  enrollments: Array<{ id: string; data: Record<string, unknown> }>;
  paymentRequests: Array<{ id: string; data: Record<string, unknown> }>;
  contentCounts: SuperAdminOverviewAnalytics['contentCounts'];
}): SuperAdminOverviewAnalytics {
  const { users, entries, enrollments, paymentRequests, contentCounts } = input;

  const enrollmentByUid = new Map<string, string>();
  let activeNtetEnrollments = 0;
  for (const en of enrollments) {
    const uid = String(en.data.userId || '');
    const status = String(en.data.accessStatus || 'LOCKED');
    if (uid) enrollmentByUid.set(uid, status);
    if (status === 'ACTIVE') activeNtetEnrollments += 1;
  }

  let pendingPaymentRequests = 0;
  for (const req of paymentRequests) {
    if (req.data.paymentStatus === 'PENDING') pendingPaymentRequests += 1;
  }

  const entriesByUser = new Map<string, StoredLeaderboardEntry[]>();
  const testMap = new Map<
    string,
    {
      testId: string;
      testTitle: string;
      category: string;
      attempts: number;
      users: Set<string>;
      pctSum: number;
      highestScore: number;
      maxScore: number;
    }
  >();

  let totalPctSum = 0;
  const nowMs = Date.now();
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  const activeUids30d = new Set<string>();

  for (const e of entries) {
    const list = entriesByUser.get(e.userId) || [];
    list.push(e);
    entriesByUser.set(e.userId, list);

    totalPctSum += e.percentage;

    const subMs = new Date(e.submittedAt).getTime();
    if (!Number.isNaN(subMs) && nowMs - subMs <= thirtyDaysMs) {
      activeUids30d.add(e.userId);
    }

    const existing = testMap.get(e.testId);
    if (existing) {
      existing.attempts += 1;
      existing.users.add(e.userId);
      existing.pctSum += e.percentage;
      if (e.score > existing.highestScore) existing.highestScore = e.score;
      if (e.maxScore > existing.maxScore) existing.maxScore = e.maxScore;
    } else {
      testMap.set(e.testId, {
        testId: e.testId,
        testTitle: e.testTitle,
        category: e.category,
        attempts: 1,
        users: new Set([e.userId]),
        pctSum: e.percentage,
        highestScore: e.score,
        maxScore: e.maxScore,
      });
    }
  }

  let totalRegisteredStudents = 0;
  let activeStudents = 0;
  let suspendedAccounts = 0;
  let blockedAccounts = 0;

  const growthMap = new Map<string, { label: string; newStudents: number; testAttempts: number }>();

  const toMonthBucket = (iso: string): { key: string; label: string } | null => {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    const year = dt.getUTCFullYear();
    const month = dt.getUTCMonth();
    const key = `${year}-${String(month + 1).padStart(2, '0')}`;
    const label = dt.toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    return { key, label };
  };

  const students: SuperAdminStudentSummary[] = users.map((uDoc) => {
    const u = uDoc.data;
    const uid = String(u.uid || uDoc.id);
    const role = normalizeRole(u.role);
    const accountStatus = normalizeAccountStatus(u.accountStatus);
    const createdAt = String(u.createdAt || uDoc.createTime || '');
    const updatedAt = String(u.updatedAt || createdAt);

    if (role === 'student') {
      totalRegisteredStudents += 1;
      if (accountStatus === 'active') activeStudents += 1;
    }
    if (accountStatus === 'suspended') suspendedAccounts += 1;
    if (accountStatus === 'blocked') blockedAccounts += 1;

    const updatedMs = new Date(updatedAt).getTime();
    if (accountStatus === 'active' && !Number.isNaN(updatedMs) && nowMs - updatedMs <= thirtyDaysMs) {
      activeUids30d.add(uid);
    }

    const bucket = toMonthBucket(createdAt);
    if (bucket) {
      const curr = growthMap.get(bucket.key) || {
        label: bucket.label,
        newStudents: 0,
        testAttempts: 0,
      };
      curr.newStudents += 1;
      growthMap.set(bucket.key, curr);
    }

    const userEntries = (entriesByUser.get(uid) || []).sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
    const avgNtetPct =
      userEntries.length > 0
        ? Math.round(
            (userEntries.reduce((s, item) => s + item.percentage, 0) / userEntries.length) * 100
          ) / 100
        : 0;
    const bestNtetPct =
      userEntries.length > 0 ? Math.max(...userEntries.map((item) => item.percentage)) : 0;

    return {
      uid,
      fullName: String(u.fullName || 'Student'),
      email: String(u.email || ''),
      mobile: String(u.mobile || ''),
      college: String(u.college || ''),
      course: String(u.course || 'BHMS'),
      profYear: String(u.profYear || ''),
      role,
      accountStatus,
      statusReason: String(u.statusReason || ''),
      createdAt,
      updatedAt,
      ntetAttemptsCount: userEntries.length,
      avgNtetPct,
      bestNtetPct,
      lastActivityAt: userEntries[0]?.submittedAt || updatedAt || createdAt,
      ntetAccessStatus: enrollmentByUid.get(uid) || (role === 'super_admin' ? 'ACTIVE' : 'LOCKED'),
    };
  });

  for (const e of entries) {
    const bucket = toMonthBucket(e.submittedAt);
    if (bucket) {
      const curr = growthMap.get(bucket.key) || {
        label: bucket.label,
        newStudents: 0,
        testAttempts: 0,
      };
      curr.testAttempts += 1;
      growthMap.set(bucket.key, curr);
    }
  }

  const sortedGrowthKeys = Array.from(growthMap.keys()).sort();
  let cumulative = 0;
  const studentGrowth: StudentGrowthPoint[] = sortedGrowthKeys.slice(-8).map((key) => {
    const g = growthMap.get(key)!;
    cumulative += g.newStudents;
    return {
      periodKey: key,
      periodLabel: g.label,
      newStudents: g.newStudents,
      testAttempts: g.testAttempts,
      cumulativeStudents: cumulative,
    };
  });

  const mostAttemptedTests: MostAttemptedTestStat[] = Array.from(testMap.values())
    .map((t) => ({
      testId: t.testId,
      testTitle: t.testTitle,
      category: t.category,
      totalAttempts: t.attempts,
      uniqueStudents: t.users.size,
      avgPercentage: t.attempts > 0 ? Math.round((t.pctSum / t.attempts) * 100) / 100 : 0,
      highestScore: t.highestScore,
      maxScore: t.maxScore,
    }))
    .sort((a, b) => b.totalAttempts - a.totalAttempts || b.uniqueStudents - a.uniqueStudents);

  const averageScorePct =
    entries.length > 0 ? Math.round((totalPctSum / entries.length) * 100) / 100 : 0;

  students.sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );

  return {
    generatedAt: new Date().toISOString(),
    metrics: {
      totalRegisteredStudents,
      totalAccounts: users.length,
      activeStudents,
      recentlyActiveStudents30d: activeUids30d.size,
      suspendedAccounts,
      blockedAccounts,
      totalTestAttempts: entries.length,
      averageScorePct,
      activeNtetEnrollments,
      pendingPaymentRequests,
    },
    contentCounts,
    mostAttemptedTests,
    studentGrowth,
    students,
  };
}

export async function fetchPlatformOverviewAnalytics(
  config: ServerFirebaseConfig,
  idToken: string
): Promise<SuperAdminOverviewAnalytics> {
  const [
    users,
    entries,
    enrollments,
    paymentRequests,
    notesDocs,
    questionsDocs,
    testsDocs,
    ntetTestsDocs,
    aiapgetDocs,
    uniPyqDocs,
    announcementsDocs,
  ] = await Promise.all([
    listCollectionDocs(config, 'users', idToken, 500),
    fetchAllCompletedLeaderboardEntries(config, idToken),
    listCollectionDocs(config, 'courseEnrollments', idToken, 500),
    listCollectionDocs(config, 'coursePaymentRequests', idToken, 300),
    listCollectionDocs(config, 'notes', idToken, 200),
    listCollectionDocs(config, 'questions', idToken, 400),
    listCollectionDocs(config, 'tests', idToken, 100),
    listCollectionDocs(config, 'ntetTests', idToken, 100),
    listCollectionDocs(config, 'aiapgetPapers', idToken, 100),
    listCollectionDocs(config, 'universityPyqPapers', idToken, 300),
    listCollectionDocs(config, 'announcements', idToken, 100),
  ]);

  const activeAnnouncements = announcementsDocs.filter((d) => d.data.active === true).length;

  return computePlatformAnalyticsFromRecords({
    users,
    entries,
    enrollments,
    paymentRequests,
    contentCounts: {
      notes: notesDocs.length,
      questions: questionsDocs.length,
      tests: testsDocs.length,
      ntetTests: ntetTestsDocs.length,
      aiapgetPapers: aiapgetDocs.length,
      universityPyqPapers: uniPyqDocs.length,
      activeAnnouncements,
    },
  });
}

// ---------------------------------------------------------------------------
// 5. Announcements & Website Settings Management
// ---------------------------------------------------------------------------

export async function fetchAnnouncementsFromServer(
  config: ServerFirebaseConfig,
  options: { idToken?: string; activeOnly?: boolean }
): Promise<SiteAnnouncement[]> {
  const baseUrl = getFirestoreBaseUrl(config);
  if (options.activeOnly) {
    // Public query must filter active == true to satisfy Firestore list rule
    const queryUrl = `${baseUrl}:runQuery`;
    const res = await fetch(queryUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(options.idToken ? { Authorization: `Bearer ${options.idToken}` } : {}),
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'announcements' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'active' },
              op: 'EQUAL',
              value: { booleanValue: true },
            },
          },
          limit: 30,
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{ document?: FirestoreDocument }>;
    return rows
      .filter((r) => Boolean(r.document?.fields))
      .map((r) => {
        const d = fromFirestoreFields(r.document!.fields);
        return {
          id: extractDocId(r.document!.name),
          title: String(d.title || ''),
          message: String(d.message || ''),
          category: (['general', 'ntet', 'exam', 'maintenance'].includes(String(d.category))
            ? d.category
            : 'general') as SiteAnnouncement['category'],
          priority: d.priority === 'high' ? 'high' : 'normal',
          active: d.active === true,
          authorUid: String(d.authorUid || ''),
          createdAt: String(d.createdAt || r.document!.createTime || ''),
          updatedAt: String(d.updatedAt || r.document!.updateTime || ''),
        } satisfies SiteAnnouncement;
      })
      .sort(
        (a, b) =>
          new Date(String(b.createdAt || 0)).getTime() - new Date(String(a.createdAt || 0)).getTime()
      );
  }

  const docs = await listCollectionDocs(config, 'announcements', options.idToken, 100);
  return docs
    .map((doc) => {
      const d = doc.data;
      return {
        id: doc.id,
        title: String(d.title || ''),
        message: String(d.message || ''),
        category: (['general', 'ntet', 'exam', 'maintenance'].includes(String(d.category))
          ? d.category
          : 'general') as SiteAnnouncement['category'],
        priority: d.priority === 'high' ? 'high' : 'normal',
        active: d.active === true,
        authorUid: String(d.authorUid || ''),
        createdAt: String(d.createdAt || doc.createTime || ''),
        updatedAt: String(d.updatedAt || doc.createTime || ''),
      } satisfies SiteAnnouncement;
    })
    .sort(
      (a, b) =>
        new Date(String(b.createdAt || 0)).getTime() - new Date(String(a.createdAt || 0)).getTime()
    );
}

export async function saveAnnouncementOnServer(params: {
  config: ServerFirebaseConfig;
  adminActor: { uid: string; idToken: string };
  id?: string;
  title: string;
  message: string;
  category: SiteAnnouncement['category'];
  priority: SiteAnnouncement['priority'];
  active: boolean;
}): Promise<SiteAnnouncement> {
  const { config, adminActor, title, message, category, priority, active } = params;
  const cleanTitle = title.trim().slice(0, 160);
  const cleanMessage = message.trim().slice(0, 1500);
  if (cleanTitle.length < 2) throw new Error('Announcement title must be at least 2 characters.');
  if (cleanMessage.length < 4) throw new Error('Announcement message must be at least 4 characters.');

  const safeCategory: SiteAnnouncement['category'] = ['general', 'ntet', 'exam', 'maintenance'].includes(
    category
  )
    ? category
    : 'general';
  const safePriority: SiteAnnouncement['priority'] = priority === 'high' ? 'high' : 'normal';

  const isEdit = Boolean(params.id && /^[a-zA-Z0-9_-]{1,128}$/.test(params.id));
  const id = isEdit
    ? params.id!
    : sanitizeDocId(`ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const docName = getFirestoreDocumentResourceName(config, `announcements/${id}`);

  if (isEdit) {
    await commitFirestoreWrites(config, adminActor.idToken, [
      {
        update: {
          name: docName,
          fields: {
            title: toFirestoreValue(cleanTitle),
            message: toFirestoreValue(cleanMessage),
            category: toFirestoreValue(safeCategory),
            priority: toFirestoreValue(safePriority),
            active: toFirestoreValue(Boolean(active)),
          },
        },
        updateMask: {
          fieldPaths: ['title', 'message', 'category', 'priority', 'active'],
        },
        updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: { exists: true },
      },
    ]);
  } else {
    await commitFirestoreWrites(config, adminActor.idToken, [
      {
        update: {
          name: docName,
          fields: {
            title: toFirestoreValue(cleanTitle),
            message: toFirestoreValue(cleanMessage),
            category: toFirestoreValue(safeCategory),
            priority: toFirestoreValue(safePriority),
            active: toFirestoreValue(Boolean(active)),
            authorUid: toFirestoreValue(adminActor.uid),
          },
        },
        updateTransforms: [
          { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
          { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
        ],
        currentDocument: { exists: false },
      },
    ]);
  }

  const nowIso = new Date().toISOString();
  return {
    id,
    title: cleanTitle,
    message: cleanMessage,
    category: safeCategory,
    priority: safePriority,
    active: Boolean(active),
    authorUid: adminActor.uid,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export async function deleteAnnouncementOnServer(params: {
  config: ServerFirebaseConfig;
  adminActor: { idToken: string };
  id: string;
}): Promise<void> {
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(params.id)) {
    throw new Error('Invalid announcement ID.');
  }
  const url = `${getFirestoreBaseUrl(params.config)}/announcements/${encodeURIComponent(params.id)}`;
  const res = await fetch(url, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${params.adminActor.idToken}` },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Unable to delete announcement (${res.status}).`);
  }
}

export async function fetchWebsiteSettingsFromServer(
  config: ServerFirebaseConfig,
  idToken?: string
): Promise<WebsiteSettings> {
  const url = `${getFirestoreBaseUrl(config)}/siteSettings/main`;
  const headers: Record<string, string> = {};
  if (idToken) headers.Authorization = `Bearer ${idToken}`;
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ...DEFAULT_WEBSITE_SETTINGS };
    const doc = (await res.json()) as FirestoreDocument;
    const d = fromFirestoreFields(doc.fields);
    return {
      id: 'main',
      bannerEnabled: d.bannerEnabled === true,
      bannerText: String(d.bannerText || ''),
      maintenanceNotice: String(d.maintenanceNotice || ''),
      showNtetSection: d.showNtetSection !== false,
      showAiapgetSection: d.showAiapgetSection !== false,
      showUniversityPyqsSection: d.showUniversityPyqsSection !== false,
      showClinicalCasesSection: d.showClinicalCasesSection !== false,
      supportEmail: String(d.supportEmail || DEFAULT_WEBSITE_SETTINGS.supportEmail),
      supportPhone: String(d.supportPhone || ''),
      updatedBy: String(d.updatedBy || 'system'),
      updatedAt: String(d.updatedAt || doc.updateTime || ''),
    };
  } catch {
    return { ...DEFAULT_WEBSITE_SETTINGS };
  }
}

export async function saveWebsiteSettingsOnServer(params: {
  config: ServerFirebaseConfig;
  adminActor: { uid: string; idToken: string };
  input: Partial<WebsiteSettings>;
}): Promise<WebsiteSettings> {
  const { config, adminActor, input } = params;
  const docName = getFirestoreDocumentResourceName(config, 'siteSettings/main');

  const payload: WebsiteSettings = {
    id: 'main',
    bannerEnabled: Boolean(input.bannerEnabled),
    bannerText: String(input.bannerText || '').trim().slice(0, 300),
    maintenanceNotice: String(input.maintenanceNotice || '').trim().slice(0, 500),
    showNtetSection: input.showNtetSection !== false,
    showAiapgetSection: input.showAiapgetSection !== false,
    showUniversityPyqsSection: input.showUniversityPyqsSection !== false,
    showClinicalCasesSection: input.showClinicalCasesSection !== false,
    supportEmail: String(input.supportEmail || '').trim().slice(0, 160),
    supportPhone: String(input.supportPhone || '').trim().slice(0, 40),
    updatedBy: adminActor.uid,
    updatedAt: new Date().toISOString(),
  };

  await commitFirestoreWrites(config, adminActor.idToken, [
    {
      update: {
        name: docName,
        fields: {
          bannerEnabled: toFirestoreValue(payload.bannerEnabled),
          bannerText: toFirestoreValue(payload.bannerText),
          maintenanceNotice: toFirestoreValue(payload.maintenanceNotice),
          showNtetSection: toFirestoreValue(payload.showNtetSection),
          showAiapgetSection: toFirestoreValue(payload.showAiapgetSection),
          showUniversityPyqsSection: toFirestoreValue(payload.showUniversityPyqsSection),
          showClinicalCasesSection: toFirestoreValue(payload.showClinicalCasesSection),
          supportEmail: toFirestoreValue(payload.supportEmail),
          supportPhone: toFirestoreValue(payload.supportPhone),
          updatedBy: toFirestoreValue(payload.updatedBy),
        },
      },
      updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
    },
  ]);

  return payload;
}

export async function fetchPublicSiteConfig(
  config: ServerFirebaseConfig
): Promise<PublicSiteConfigResponse> {
  const [settings, announcements] = await Promise.all([
    fetchWebsiteSettingsFromServer(config),
    fetchAnnouncementsFromServer(config, { activeOnly: true }),
  ]);
  return { settings, announcements };
}
