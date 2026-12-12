import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, sanitizeDocId } from './firebase';
import type { AccountStatus, SiteAnnouncement, UserRole, WebsiteSettings } from '../types/academy';
import type { NtetCategory } from '../types/ntet';
import type {
  NtetAdminAnalyticsResponse,
  NtetAdminAttemptRecord,
  NtetAdminLeaderboardRow,
  NtetAdminRegisteredStudent,
  NtetLeaderboardResponse,
  NtetLeaderboardRow,
  NtetLeaderboardTestOption,
  NtetLeaderboardTopFilter,
  NtetMyPerformanceSummary,
} from '../types/ntetLeaderboard';
import {
  DEFAULT_PUBLIC_SITE_CONFIG,
  DEFAULT_WEBSITE_SETTINGS,
  normalizePublicSiteConfig,
  normalizeWebsiteSettings,
  type MostAttemptedTestStat,
  type PublicSiteConfigResponse,
  type StudentGrowthPoint,
  type SuperAdminOverviewAnalytics,
  type SuperAdminStudentDetail,
  type SuperAdminStudentSummary,
} from '../types/superAdmin';

interface RawLeaderboardEntry {
  attemptId: string;
  userId: string;
  studentName: string;
  testId: string;
  testTitle: string;
  category: NtetCategory;
  examYear: number;
  score: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracy: number;
  timeSpentSec: number;
  submittedAt: string;
  verifiedByServer: boolean;
  suspiciousFlags: string[];
}

export function toIsoTimestamp(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (val instanceof Date) return Number.isNaN(val.getTime()) ? '' : val.toISOString();
  if (typeof val === 'object') {
    const maybeTs = val as { toDate?: () => Date; seconds?: number; _seconds?: number };
    if (typeof maybeTs.toDate === 'function') {
      try {
        const dt = maybeTs.toDate();
        return Number.isNaN(dt.getTime()) ? '' : dt.toISOString();
      } catch {
        return '';
      }
    }
    const secs =
      typeof maybeTs.seconds === 'number'
        ? maybeTs.seconds
        : typeof maybeTs._seconds === 'number'
          ? maybeTs._seconds
          : null;
    if (secs !== null) {
      return new Date(secs * 1000).toISOString();
    }
  }
  return '';
}

function normalizeRole(raw: unknown): UserRole {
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

function normalizeAccountStatus(raw: unknown): AccountStatus {
  if (raw === 'active' || raw === 'suspended' || raw === 'blocked') {
    return raw;
  }
  return 'active';
}

function sanitizeCategory(raw: unknown): NtetCategory {
  if (
    raw === 'previous_year' ||
    raw === 'full_mock' ||
    raw === 'subject_wise' ||
    raw === 'practice'
  ) {
    return raw;
  }
  return 'full_mock';
}

function parseLeaderboardEntry(id: string, d: Record<string, unknown>): RawLeaderboardEntry {
  const score = Number(d.score) || 0;
  const maxScore = Math.max(1, Number(d.maxScore) || 100);
  const percentage =
    typeof d.percentage === 'number'
      ? Math.round(Math.max(0, Math.min(100, d.percentage)) * 100) / 100
      : Math.round(Math.max(0, Math.min(100, (score / maxScore) * 100)) * 100) / 100;
  const correctCount = Number(d.correctCount) || 0;
  const incorrectCount = Number(d.incorrectCount) || 0;
  const unattemptedCount = Number(d.unattemptedCount) || 0;
  const attempted = correctCount + incorrectCount;
  const accuracy =
    typeof d.accuracy === 'number'
      ? Math.round(d.accuracy * 100) / 100
      : attempted > 0
        ? Math.round((correctCount / attempted) * 10000) / 100
        : 0;

  return {
    attemptId: String(d.attemptId || id),
    userId: String(d.userId || ''),
    studentName: String(d.studentName || 'Student'),
    testId: String(d.testId || ''),
    testTitle: String(d.testTitle || 'NTET Mock Test'),
    category: sanitizeCategory(d.category),
    examYear: Number(d.examYear) || 0,
    score,
    maxScore,
    percentage,
    correctCount,
    incorrectCount,
    unattemptedCount,
    accuracy,
    timeSpentSec: Math.max(0, Math.round(Number(d.timeSpentSec) || 0)),
    submittedAt: toIsoTimestamp(d.submittedAt || d.createdAt),
    verifiedByServer: d.verifiedByServer === true,
    suspiciousFlags: Array.isArray(d.suspiciousFlags)
      ? d.suspiciousFlags.map((x) => String(x))
      : [],
  };
}

function compareRankCandidates(
  a: { score: number; accuracy: number; timeSpentSec: number; submittedAt: string },
  b: { score: number; accuracy: number; timeSpentSec: number; submittedAt: string }
): number {
  if (b.score !== a.score) return b.score - a.score;
  if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
  if (a.timeSpentSec !== b.timeSpentSec) return a.timeSpentSec - b.timeSpentSec;
  return new Date(a.submittedAt || 0).getTime() - new Date(b.submittedAt || 0).getTime();
}

interface RankedCandidate {
  rank: number;
  userId: string;
  studentName: string;
  score: number;
  maxScore: number;
  percentage: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeSpentSec: number;
  testsAttempted: number;
  attemptsCount: number;
  submittedAt: string;
}

function buildTestRankedList(entries: RawLeaderboardEntry[], testId: string): RankedCandidate[] {
  const bestByUser = new Map<string, { best: RawLeaderboardEntry; count: number }>();
  for (const e of entries) {
    if (e.testId !== testId || !e.userId) continue;
    const prev = bestByUser.get(e.userId);
    if (!prev) {
      bestByUser.set(e.userId, { best: e, count: 1 });
    } else {
      const nextCount = prev.count + 1;
      const better = compareRankCandidates(e, prev.best) < 0 ? e : prev.best;
      bestByUser.set(e.userId, { best: better, count: nextCount });
    }
  }

  const list = Array.from(bestByUser.values()).map(({ best, count }) => ({
    rank: 0,
    userId: best.userId,
    studentName: best.studentName,
    score: best.score,
    maxScore: best.maxScore,
    percentage: best.percentage,
    accuracy: best.accuracy,
    correctCount: best.correctCount,
    incorrectCount: best.incorrectCount,
    unattemptedCount: best.unattemptedCount,
    timeSpentSec: best.timeSpentSec,
    testsAttempted: 1,
    attemptsCount: count,
    submittedAt: best.submittedAt,
  }));

  list.sort(compareRankCandidates);
  list.forEach((item, idx) => {
    item.rank = idx + 1;
  });
  return list;
}

function buildOverallRankedList(entries: RawLeaderboardEntry[]): RankedCandidate[] {
  const byUser = new Map<
    string,
    {
      bestByTest: Map<string, RawLeaderboardEntry>;
      attemptsCount: number;
      latestName: string;
      latestSubmittedAt: string;
    }
  >();

  for (const e of entries) {
    if (!e.userId) continue;
    let bucket = byUser.get(e.userId);
    if (!bucket) {
      bucket = {
        bestByTest: new Map(),
        attemptsCount: 0,
        latestName: e.studentName,
        latestSubmittedAt: e.submittedAt,
      };
      byUser.set(e.userId, bucket);
    }
    bucket.attemptsCount += 1;
    if (
      new Date(e.submittedAt || 0).getTime() >=
      new Date(bucket.latestSubmittedAt || 0).getTime()
    ) {
      bucket.latestSubmittedAt = e.submittedAt;
      if (e.studentName) bucket.latestName = e.studentName;
    }
    const existingBest = bucket.bestByTest.get(e.testId);
    if (!existingBest || compareRankCandidates(e, existingBest) < 0) {
      bucket.bestByTest.set(e.testId, e);
    }
  }

  const list: RankedCandidate[] = [];
  for (const [userId, bucket] of byUser.entries()) {
    const bestEntries = Array.from(bucket.bestByTest.values());
    const score = bestEntries.reduce((s, x) => s + x.score, 0);
    const maxScore = bestEntries.reduce((s, x) => s + x.maxScore, 0);
    const correctCount = bestEntries.reduce((s, x) => s + x.correctCount, 0);
    const incorrectCount = bestEntries.reduce((s, x) => s + x.incorrectCount, 0);
    const unattemptedCount = bestEntries.reduce((s, x) => s + x.unattemptedCount, 0);
    const timeSpentSec = bestEntries.reduce((s, x) => s + x.timeSpentSec, 0);
    const attempted = correctCount + incorrectCount;
    const accuracy =
      attempted > 0 ? Math.round((correctCount / attempted) * 10000) / 100 : 0;
    const percentage =
      maxScore > 0 ? Math.round((score / maxScore) * 10000) / 100 : 0;

    list.push({
      rank: 0,
      userId,
      studentName: bucket.latestName || 'Student',
      score,
      maxScore,
      percentage,
      accuracy,
      correctCount,
      incorrectCount,
      unattemptedCount,
      timeSpentSec,
      testsAttempted: bestEntries.length,
      attemptsCount: bucket.attemptsCount,
      submittedAt: bucket.latestSubmittedAt,
    });
  }

  list.sort(compareRankCandidates);
  list.forEach((item, idx) => {
    item.rank = idx + 1;
  });
  return list;
}

async function fetchCompletedLeaderboardEntriesFromFirestore(): Promise<RawLeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, 'ntetLeaderboardEntries'),
      where('status', '==', 'completed'),
      limit(1000)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) =>
      parseLeaderboardEntry(d.id, d.data() as Record<string, unknown>)
    );
  } catch {
    // Fallback if composite/status query fails for admin
    try {
      const snap = await getDocs(query(collection(db, 'ntetLeaderboardEntries'), limit(1000)));
      return snap.docs
        .filter((d) => (d.data() as Record<string, unknown>).status === 'completed')
        .map((d) => parseLeaderboardEntry(d.id, d.data() as Record<string, unknown>));
    } catch {
      return [];
    }
  }
}

async function safeCollectionCount(colName: string, maxDocs = 400): Promise<number> {
  try {
    const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
    return snap.size;
  } catch {
    return 0;
  }
}

// ---------------------------------------------------------------------------
// 1. Platform Overview Analytics & Student Roster (Firestore Client SDK)
// ---------------------------------------------------------------------------

export async function fetchPlatformOverviewFromFirestore(): Promise<SuperAdminOverviewAnalytics> {
  // Primary query: must succeed so we never silently mask permission/auth failures as 0 students
  const usersSnap = await getDocs(query(collection(db, 'users'), limit(500)));

  const [
    entries,
    enrollmentsSnap,
    paymentReqSnap,
    notesCount,
    questionsCount,
    testsCount,
    ntetTestsCount,
    aiapgetCount,
    uniPyqCount,
    announcementsSnap,
  ] = await Promise.all([
    fetchCompletedLeaderboardEntriesFromFirestore(),
    getDocs(query(collection(db, 'courseEnrollments'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'coursePaymentRequests'), limit(300))).catch(() => null),
    safeCollectionCount('notes', 200),
    safeCollectionCount('questions', 400),
    safeCollectionCount('tests', 100),
    safeCollectionCount('ntetTests', 100),
    safeCollectionCount('aiapgetPapers', 100),
    safeCollectionCount('universityPyqPapers', 300),
    getDocs(query(collection(db, 'announcements'), limit(100))).catch(() => null),
  ]);

  const enrollmentByUid = new Map<string, string>();
  let activeNtetEnrollments = 0;
  if (enrollmentsSnap) {
    for (const d of enrollmentsSnap.docs) {
      const data = d.data() as Record<string, unknown>;
      const uid = String(data.userId || '');
      const status = String(data.accessStatus || 'LOCKED');
      if (uid) enrollmentByUid.set(uid, status);
      if (status === 'ACTIVE') activeNtetEnrollments += 1;
    }
  }

  let pendingPaymentRequests = 0;
  if (paymentReqSnap) {
    for (const d of paymentReqSnap.docs) {
      if ((d.data() as Record<string, unknown>).paymentStatus === 'PENDING') {
        pendingPaymentRequests += 1;
      }
    }
  }

  const activeAnnouncements = announcementsSnap
    ? announcementsSnap.docs.filter((d) => (d.data() as Record<string, unknown>).active === true)
        .length
    : 0;

  const entriesByUser = new Map<string, RawLeaderboardEntry[]>();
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
    const label = dt.toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    return { key, label };
  };

  const students: SuperAdminStudentSummary[] = usersSnap.docs.map((uDoc) => {
    const u = uDoc.data() as Record<string, unknown>;
    const uid = String(u.uid || uDoc.id);
    const role = normalizeRole(u.role);
    const accountStatus = normalizeAccountStatus(u.accountStatus);
    const createdAt = toIsoTimestamp(u.createdAt);
    const updatedAt = toIsoTimestamp(u.updatedAt) || createdAt;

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
      (a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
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
      ntetAccessStatus:
        enrollmentByUid.get(uid) || (role === 'super_admin' ? 'ACTIVE' : 'LOCKED'),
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
      totalAccounts: usersSnap.size,
      activeStudents,
      recentlyActiveStudents30d: activeUids30d.size,
      suspendedAccounts,
      blockedAccounts,
      totalTestAttempts: entries.length,
      averageScorePct,
      activeNtetEnrollments,
      pendingPaymentRequests,
    },
    contentCounts: {
      notes: notesCount,
      questions: questionsCount,
      tests: testsCount,
      ntetTests: ntetTestsCount,
      aiapgetPapers: aiapgetCount,
      universityPyqPapers: uniPyqCount,
      activeAnnouncements,
    },
    mostAttemptedTests,
    studentGrowth,
    students,
  };
}

// ---------------------------------------------------------------------------
// 2. Individual Student Performance Detail (Firestore Client SDK)
// ---------------------------------------------------------------------------

export async function fetchStudentDetailFromFirestore(
  targetUid: string
): Promise<SuperAdminStudentDetail> {
  const [userSnap, bhmsAttemptsSnap, personalNtetSnap, allEntries, enrollSnap] =
    await Promise.all([
      getDoc(doc(db, 'users', targetUid)),
      getDocs(query(collection(db, 'users', targetUid, 'testAttempts'), limit(100))).catch(
        () => null
      ),
      getDocs(query(collection(db, 'users', targetUid, 'ntetAttempts'), limit(100))).catch(
        () => null
      ),
      fetchCompletedLeaderboardEntriesFromFirestore(),
      getDoc(doc(db, 'courseEnrollments', `${targetUid}__ntet_homoeopathy`)).catch(() => null),
    ]);

  if (!userSnap.exists()) {
    throw new Error('Student account not found in Firestore.');
  }

  const u = userSnap.data() as Record<string, unknown>;
  let ntetAccessStatus = normalizeRole(u.role) === 'super_admin' ? 'ACTIVE' : 'LOCKED';
  let ntetExpiryDate: string | null = null;
  if (enrollSnap && enrollSnap.exists()) {
    const ef = enrollSnap.data() as Record<string, unknown>;
    if (typeof ef.accessStatus === 'string') ntetAccessStatus = ef.accessStatus;
    const expIso = toIsoTimestamp(ef.expiryDate);
    if (expIso) ntetExpiryDate = expIso;
  }

  const overallRanked = buildOverallRankedList(allEntries);
  const myOverall = overallRanked.find((r) => r.userId === targetUid);

  const studentEntries = allEntries.filter((e) => e.userId === targetUid);
  const seenAttemptIds = new Set(studentEntries.map((e) => e.attemptId));

  // Merge any personal ntetAttempts not yet synced to ntetLeaderboardEntries
  if (personalNtetSnap) {
    for (const d of personalNtetSnap.docs) {
      if (seenAttemptIds.has(d.id)) continue;
      const data = d.data() as Record<string, unknown>;
      if (data.status && data.status !== 'completed') continue;
      studentEntries.push(
        parseLeaderboardEntry(d.id, {
          ...data,
          attemptId: d.id,
          userId: targetUid,
          studentName: String(u.fullName || 'Student'),
          submittedAt: data.submittedAt || data.createdAt,
        })
      );
    }
  }

  studentEntries.sort(
    (a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
  );

  const testRankCache = new Map<string, { rank: number | null; total: number }>();
  const ntetAttempts = studentEntries.map((entry) => {
    if (!testRankCache.has(entry.testId)) {
      const tr = buildTestRankedList(allEntries, entry.testId);
      const found = tr.find((r) => r.userId === targetUid);
      testRankCache.set(entry.testId, {
        rank: found ? found.rank : null,
        total: tr.length,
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

  const bhmsAttempts = bhmsAttemptsSnap
    ? bhmsAttemptsSnap.docs
        .map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: d.id,
            testId: String(data.testId || ''),
            testTitle: String(data.testTitle || 'BHMS / AIAPGET Test'),
            examTrack: String(data.examTrack || 'bhms_ug'),
            score: Number(data.score) || 0,
            maxScore: Number(data.maxScore) || 0,
            accuracy: Number(data.accuracy) || 0,
            correctCount: Number(data.correctCount) || 0,
            incorrectCount: Number(data.incorrectCount) || 0,
            unansweredCount: Number(data.unansweredCount) || 0,
            timeSpentSec: Number(data.timeSpentSec) || 0,
            createdAt: toIsoTimestamp(data.createdAt),
          };
        })
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
    : [];

  const avgNtetPct =
    studentEntries.length > 0
      ? Math.round(
          (studentEntries.reduce((s, e) => s + e.percentage, 0) / studentEntries.length) * 100
        ) / 100
      : 0;
  const bestNtetPct =
    studentEntries.length > 0 ? Math.max(...studentEntries.map((e) => e.percentage)) : 0;

  const createdAt = toIsoTimestamp(u.createdAt);
  const updatedAt = toIsoTimestamp(u.updatedAt) || createdAt;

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
    createdAt,
    updatedAt,
    ntetAttemptsCount: studentEntries.length,
    avgNtetPct,
    bestNtetPct,
    lastActivityAt:
      studentEntries[0]?.submittedAt || bhmsAttempts[0]?.createdAt || updatedAt || createdAt,
    ntetAccessStatus,
  };

  return {
    profile,
    ntetAccessStatus,
    ntetExpiryDate,
    overallRank: myOverall ? myOverall.rank : null,
    totalOverallParticipants: overallRanked.length,
    ntetAttempts,
    bhmsAttempts,
  };
}

// ---------------------------------------------------------------------------
// 3. Student Account Status Update (Firestore Client SDK — Atomic Batch)
// ---------------------------------------------------------------------------

export async function updateStudentAccountStatusInFirestore(
  targetUid: string,
  accountStatus: AccountStatus,
  reason = ''
): Promise<{ ok: boolean; targetUid: string; accountStatus: AccountStatus; reason: string }> {
  const actor = auth.currentUser;
  if (!actor) {
    throw new Error('Authentication required. Please sign in.');
  }
  if (targetUid === actor.uid) {
    throw new Error('Super Admin cannot suspend or block their own account.');
  }

  const cleanReason =
    accountStatus === 'active'
      ? ''
      : reason.replace(/\s+/g, ' ').trim().slice(0, 300);

  const batch = writeBatch(db);
  batch.update(doc(db, 'users', targetUid), {
    accountStatus,
    statusReason: cleanReason,
    statusUpdatedBy: actor.uid,
    statusUpdatedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const logId = sanitizeDocId(`log_status_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  batch.set(doc(db, 'auditLogs', logId), {
    actorUid: actor.uid,
    actorEmail: (actor.email || 'admin@ayushuniverse.in').slice(0, 160),
    action: `ACCOUNT_STATUS_${accountStatus.toUpperCase()}`,
    targetCollection: 'users',
    targetId: targetUid,
    summary: `Set account ${targetUid} to ${accountStatus.toUpperCase()}${
      cleanReason ? ` (${cleanReason.slice(0, 180)})` : ''
    }`.slice(0, 400),
    createdAt: serverTimestamp(),
  });

  await batch.commit();
  return { ok: true, targetUid, accountStatus, reason: cleanReason };
}

// ---------------------------------------------------------------------------
// 4. Announcements & Website Settings (Firestore Client SDK)
// ---------------------------------------------------------------------------

function mapAnnouncementDoc(id: string, d: Record<string, unknown>): SiteAnnouncement {
  const cat = String(d.category || 'general');
  return {
    id,
    title: String(d.title || ''),
    message: String(d.message || ''),
    category: (['general', 'ntet', 'exam', 'maintenance'].includes(cat)
      ? cat
      : 'general') as SiteAnnouncement['category'],
    priority: d.priority === 'high' ? 'high' : 'normal',
    active: d.active === true,
    authorUid: String(d.authorUid || ''),
    createdAt: toIsoTimestamp(d.createdAt),
    updatedAt: toIsoTimestamp(d.updatedAt),
  };
}

export async function fetchPublicSiteConfigFromFirestore(): Promise<PublicSiteConfigResponse> {
  try {
    const [settingsSnap, annSnap] = await Promise.all([
      getDoc(doc(db, 'siteSettings', 'main')).catch(() => null),
      getDocs(
        query(collection(db, 'announcements'), where('active', '==', true), limit(30))
      ).catch(() => null),
    ]);

    const rawSettings =
      settingsSnap && settingsSnap.exists()
        ? (settingsSnap.data() as Partial<WebsiteSettings>)
        : DEFAULT_WEBSITE_SETTINGS;
    const announcements = annSnap
      ? annSnap.docs
          .map((d) => mapAnnouncementDoc(d.id, d.data() as Record<string, unknown>))
          .sort(
            (a, b) =>
              new Date(String(b.createdAt || 0)).getTime() -
              new Date(String(a.createdAt || 0)).getTime()
          )
      : [];

    return normalizePublicSiteConfig({
      settings: normalizeWebsiteSettings(rawSettings),
      announcements,
    });
  } catch {
    return normalizePublicSiteConfig(DEFAULT_PUBLIC_SITE_CONFIG);
  }
}

export async function fetchAdminAnnouncementsFromFirestore(): Promise<SiteAnnouncement[]> {
  const snap = await getDocs(query(collection(db, 'announcements'), limit(100)));
  return snap.docs
    .map((d) => mapAnnouncementDoc(d.id, d.data() as Record<string, unknown>))
    .sort(
      (a, b) =>
        new Date(String(b.createdAt || 0)).getTime() -
        new Date(String(a.createdAt || 0)).getTime()
    );
}

export async function saveAdminAnnouncementInFirestore(payload: {
  id?: string;
  title: string;
  message: string;
  category: SiteAnnouncement['category'];
  priority: SiteAnnouncement['priority'];
  active: boolean;
}): Promise<SiteAnnouncement> {
  const actor = auth.currentUser;
  if (!actor) throw new Error('Authentication required.');

  const title = payload.title.trim().slice(0, 160);
  const message = payload.message.trim().slice(0, 1500);
  if (title.length < 2) throw new Error('Announcement title must be at least 2 characters.');
  if (message.length < 4) throw new Error('Announcement message must be at least 4 characters.');

  const id = payload.id
    ? sanitizeDocId(payload.id)
    : sanitizeDocId(`ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const ref = doc(db, 'announcements', id);
  const existingSnap = await getDoc(ref);
  const nowIso = new Date().toISOString();

  if (existingSnap.exists()) {
    await updateDoc(ref, {
      title,
      message,
      category: payload.category,
      priority: payload.priority,
      active: Boolean(payload.active),
      updatedAt: serverTimestamp(),
    });
    const prev = existingSnap.data() as Record<string, unknown>;
    return {
      id,
      title,
      message,
      category: payload.category,
      priority: payload.priority,
      active: Boolean(payload.active),
      authorUid: String(prev.authorUid || actor.uid),
      createdAt: toIsoTimestamp(prev.createdAt) || nowIso,
      updatedAt: nowIso,
    };
  }

  await setDoc(ref, {
    title,
    message,
    category: payload.category,
    priority: payload.priority,
    active: Boolean(payload.active),
    authorUid: actor.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return {
    id,
    title,
    message,
    category: payload.category,
    priority: payload.priority,
    active: Boolean(payload.active),
    authorUid: actor.uid,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}

export async function deleteAdminAnnouncementInFirestore(id: string): Promise<void> {
  await deleteDoc(doc(db, 'announcements', sanitizeDocId(id)));
}

export async function fetchAdminSiteSettingsFromFirestore(): Promise<WebsiteSettings> {
  const snap = await getDoc(doc(db, 'siteSettings', 'main'));
  if (!snap.exists()) {
    return normalizeWebsiteSettings(DEFAULT_WEBSITE_SETTINGS);
  }
  return normalizeWebsiteSettings(snap.data() as Partial<WebsiteSettings>);
}

export async function saveAdminSiteSettingsInFirestore(
  payload: Partial<WebsiteSettings>
): Promise<WebsiteSettings> {
  const actor = auth.currentUser;
  if (!actor) throw new Error('Authentication required.');

  const normalized = normalizeWebsiteSettings({
    ...payload,
    updatedBy: actor.uid,
  });

  const firestorePayload = {
    bannerEnabled: normalized.bannerEnabled,
    bannerText: normalized.bannerText.slice(0, 300),
    maintenanceNotice: normalized.maintenanceNotice.slice(0, 500),
    showNtetSection: normalized.showNtetSection,
    showAiapgetSection: normalized.showAiapgetSection,
    showUniversityPyqsSection: normalized.showUniversityPyqsSection,
    showClinicalCasesSection: normalized.showClinicalCasesSection,
    supportEmail: normalized.supportEmail.slice(0, 160),
    supportPhone: normalized.supportPhone.slice(0, 40),
    updatedBy: actor.uid,
    updatedAt: serverTimestamp(),
  };

  const ref = doc(db, 'siteSettings', 'main');
  const existing = await getDoc(ref);
  if (existing.exists()) {
    await updateDoc(ref, firestorePayload);
  } else {
    await setDoc(ref, firestorePayload);
  }

  return {
    ...normalized,
    updatedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// 5. NTET Leaderboard, My Performance & Admin Analytics (Firestore Fallback)
// ---------------------------------------------------------------------------

function buildAvailableTestOptions(entries: RawLeaderboardEntry[]): NtetLeaderboardTestOption[] {
  const map = new Map<
    string,
    {
      testId: string;
      testTitle: string;
      category: NtetCategory;
      examYear: number;
      users: Set<string>;
      submissions: number;
    }
  >();
  for (const e of entries) {
    const existing = map.get(e.testId);
    if (existing) {
      existing.users.add(e.userId);
      existing.submissions += 1;
    } else {
      map.set(e.testId, {
        testId: e.testId,
        testTitle: e.testTitle,
        category: e.category,
        examYear: e.examYear,
        users: new Set([e.userId]),
        submissions: 1,
      });
    }
  }
  return Array.from(map.values())
    .map((m) => ({
      testId: m.testId,
      testTitle: m.testTitle,
      category: m.category,
      examYear: m.examYear,
      participantsCount: m.users.size,
      submissionsCount: m.submissions,
    }))
    .sort((a, b) => b.participantsCount - a.participantsCount);
}

export async function fetchNtetLeaderboardFromFirestore(params: {
  scope?: string;
  top?: NtetLeaderboardTopFilter;
  search?: string;
}): Promise<NtetLeaderboardResponse> {
  const uid = auth.currentUser?.uid || '';
  const scope = params.scope || 'overall';
  const topLimit: NtetLeaderboardTopFilter = params.top || 50;
  const searchQuery = (params.search || '').trim();

  const allEntries = await fetchCompletedLeaderboardEntriesFromFirestore();
  const availableTests = buildAvailableTestOptions(allEntries);

  const ranked =
    scope === 'overall'
      ? buildOverallRankedList(allEntries)
      : buildTestRankedList(allEntries, scope);

  const scopeTitle =
    scope === 'overall'
      ? 'Overall NTET Performance Leaderboard'
      : availableTests.find((t) => t.testId === scope)?.testTitle || scope;

  const toRow = (c: RankedCandidate): NtetLeaderboardRow => ({
    rank: c.rank,
    studentName: c.studentName,
    score: c.score,
    maxScore: c.maxScore,
    percentage: c.percentage,
    accuracy: c.accuracy,
    correctCount: c.correctCount,
    incorrectCount: c.incorrectCount,
    unattemptedCount: c.unattemptedCount,
    timeSpentSec: c.timeSpentSec,
    testsAttempted: c.testsAttempted,
    attemptsCount: c.attemptsCount,
    submittedAt: c.submittedAt,
    isCurrentUser: c.userId === uid,
  });

  const myCand = ranked.find((c) => c.userId === uid);
  const myEntry = myCand ? toRow(myCand) : null;

  const searchLower = searchQuery.toLowerCase();
  const filtered = searchLower
    ? ranked.filter((c) => c.studentName.toLowerCase().includes(searchLower))
    : ranked;

  const entries = filtered.slice(0, topLimit).map(toRow);

  const totalSubmissions =
    scope === 'overall'
      ? allEntries.length
      : allEntries.filter((e) => e.testId === scope).length;

  return {
    scope,
    scopeTitle,
    topLimit,
    searchQuery,
    totalParticipants: ranked.length,
    totalSubmissions,
    entries,
    myEntry,
    availableTests,
    recalculatedAt: new Date().toISOString(),
  };
}

export async function fetchMyNtetPerformanceFromFirestore(): Promise<NtetMyPerformanceSummary> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in to view your NTET performance.');
  }

  const allEntries = await fetchCompletedLeaderboardEntriesFromFirestore();
  const overall = buildOverallRankedList(allEntries);
  const myOverall = overall.find((r) => r.userId === uid);

  const myEntries = allEntries
    .filter((e) => e.userId === uid)
    .sort((a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());

  const distinctTests = new Set(myEntries.map((e) => e.testId));
  const latest = myEntries[0] || null;
  const highest =
    myEntries.length > 0
      ? myEntries.reduce((best, cur) => (cur.percentage > best.percentage ? cur : best), myEntries[0])
      : null;

  const averagePercentage =
    myEntries.length > 0
      ? Math.round(
          (myEntries.reduce((s, e) => s + e.percentage, 0) / myEntries.length) * 100
        ) / 100
      : null;

  const previous = myEntries[1] || null;
  const improvementDelta =
    latest && previous ? Math.round((latest.percentage - previous.percentage) * 100) / 100 : null;

  const testRankCache = new Map<string, { rank: number; total: number }>();
  let bestTestRank: NtetMyPerformanceSummary['bestTestRank'] = null;

  const recentTestRanks = myEntries.slice(0, 15).map((e) => {
    if (!testRankCache.has(e.testId)) {
      const tr = buildTestRankedList(allEntries, e.testId);
      const found = tr.find((r) => r.userId === uid);
      testRankCache.set(e.testId, {
        rank: found ? found.rank : tr.length + 1,
        total: tr.length,
      });
    }
    const meta = testRankCache.get(e.testId)!;
    if (!bestTestRank || meta.rank < bestTestRank.rank) {
      bestTestRank = {
        rank: meta.rank,
        totalParticipants: meta.total,
        testId: e.testId,
        testTitle: e.testTitle,
      };
    }
    return {
      testId: e.testId,
      testTitle: e.testTitle,
      score: e.score,
      maxScore: e.maxScore,
      percentage: e.percentage,
      accuracy: e.accuracy,
      timeSpentSec: e.timeSpentSec,
      rank: meta.rank,
      totalParticipants: meta.total,
      submittedAt: e.submittedAt,
    };
  });

  return {
    totalTestsAttempted: myEntries.length,
    distinctTestsAttempted: distinctTests.size,
    latestScore: latest
      ? {
          score: latest.score,
          maxScore: latest.maxScore,
          percentage: latest.percentage,
          testId: latest.testId,
          testTitle: latest.testTitle,
          submittedAt: latest.submittedAt,
        }
      : null,
    highestScore: highest
      ? {
          score: highest.score,
          maxScore: highest.maxScore,
          percentage: highest.percentage,
          testId: highest.testId,
          testTitle: highest.testTitle,
          submittedAt: highest.submittedAt,
        }
      : null,
    currentOverallRank: myOverall ? myOverall.rank : null,
    totalOverallParticipants: overall.length,
    bestTestRank,
    averagePercentage,
    improvementDelta,
    improvementPreviousPct: previous ? previous.percentage : null,
    recentTestRanks,
    recalculatedAt: new Date().toISOString(),
  };
}

export async function fetchNtetAdminAnalyticsFromFirestore(): Promise<NtetAdminAnalyticsResponse> {
  const currentUid = auth.currentUser?.uid || '';
  const [usersSnap, allEntries] = await Promise.all([
    getDocs(query(collection(db, 'users'), limit(500))),
    fetchCompletedLeaderboardEntriesFromFirestore(),
  ]);

  const userByUid = new Map<string, Record<string, unknown>>();
  for (const d of usersSnap.docs) {
    const data = d.data() as Record<string, unknown>;
    userByUid.set(String(data.uid || d.id), data);
  }

  const overall = buildOverallRankedList(allEntries);
  const overallRankByUid = new Map<string, number>();
  for (const r of overall) overallRankByUid.set(r.userId, r.rank);

  const availableTests = buildAvailableTestOptions(allEntries);
  const testLeaderboards: NtetAdminAnalyticsResponse['testLeaderboards'] = {};
  const testRankLookup = new Map<string, Map<string, number>>();

  for (const t of availableTests) {
    const ranked = buildTestRankedList(allEntries, t.testId);
    const uidMap = new Map<string, number>();
    const rows: NtetAdminLeaderboardRow[] = ranked.map((r) => {
      uidMap.set(r.userId, r.rank);
      const u = userByUid.get(r.userId);
      return {
        ...r,
        isCurrentUser: r.userId === currentUid,
        studentEmail: String(u?.email || ''),
      };
    });
    testRankLookup.set(t.testId, uidMap);
    testLeaderboards[t.testId] = {
      testId: t.testId,
      testTitle: t.testTitle,
      totalParticipants: rows.length,
      rows,
    };
  }

  const overallLeaderboard: NtetAdminLeaderboardRow[] = overall.map((r) => {
    const u = userByUid.get(r.userId);
    return {
      ...r,
      isCurrentUser: r.userId === currentUid,
      studentEmail: String(u?.email || ''),
    };
  });

  const entriesByUid = new Map<string, RawLeaderboardEntry[]>();
  for (const e of allEntries) {
    const list = entriesByUid.get(e.userId) || [];
    list.push(e);
    entriesByUid.set(e.userId, list);
  }

  const students: NtetAdminRegisteredStudent[] = usersSnap.docs.map((d) => {
    const u = d.data() as Record<string, unknown>;
    const uid = String(u.uid || d.id);
    const list = (entriesByUid.get(uid) || []).sort(
      (a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime()
    );
    const distinct = new Set(list.map((e) => e.testId));
    const bestPercentage =
      list.length > 0 ? Math.max(...list.map((e) => e.percentage)) : null;
    const averagePercentage =
      list.length > 0
        ? Math.round((list.reduce((s, e) => s + e.percentage, 0) / list.length) * 100) / 100
        : null;

    return {
      uid,
      fullName: String(u.fullName || 'Student'),
      email: String(u.email || ''),
      mobile: String(u.mobile || ''),
      college: String(u.college || ''),
      course: String(u.course || 'BHMS'),
      profYear: String(u.profYear || ''),
      role: normalizeRole(u.role),
      createdAt: toIsoTimestamp(u.createdAt),
      testsAttempted: list.length,
      distinctTests: distinct.size,
      bestPercentage,
      averagePercentage,
      overallRank: overallRankByUid.get(uid) ?? null,
      lastAttemptAt: list[0]?.submittedAt || null,
    };
  });

  const attempts: NtetAdminAttemptRecord[] = allEntries
    .map((e) => {
      const u = userByUid.get(e.userId);
      return {
        attemptId: e.attemptId,
        userId: e.userId,
        studentName: e.studentName,
        studentEmail: String(u?.email || ''),
        testId: e.testId,
        testTitle: e.testTitle,
        score: e.score,
        maxScore: e.maxScore,
        percentage: e.percentage,
        correctCount: e.correctCount,
        incorrectCount: e.incorrectCount,
        unattemptedCount: e.unattemptedCount,
        accuracy: e.accuracy,
        timeSpentSec: e.timeSpentSec,
        testRank: testRankLookup.get(e.testId)?.get(e.userId) ?? null,
        submittedAt: e.submittedAt,
        verifiedByServer: e.verifiedByServer,
        suspiciousFlags: e.suspiciousFlags,
      };
    })
    .sort((a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());

  const suspiciousSubmissions = attempts.filter((a) => a.suspiciousFlags.length > 0);
  const averageOverallPercentage =
    allEntries.length > 0
      ? Math.round(
          (allEntries.reduce((s, e) => s + e.percentage, 0) / allEntries.length) * 100
        ) / 100
      : null;

  return {
    summary: {
      totalRegisteredStudents: usersSnap.size,
      activeParticipants: overall.length,
      totalSubmittedAttempts: attempts.length,
      suspiciousSubmissionCount: suspiciousSubmissions.length,
      averageOverallPercentage,
    },
    students,
    attempts,
    suspiciousSubmissions,
    overallLeaderboard,
    testLeaderboards,
    availableTests,
    generatedAt: new Date().toISOString(),
  };
}
