import crypto from 'crypto';
import { NTET_SEED_TESTS } from '../data/ntetSeedPapers.ts';
import {
  evaluateNtetAttempt,
  NtetAttempt,
  NtetCategory,
  NtetQuestion,
  NtetTest,
} from '../types/ntet.ts';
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
  NtetMyTestRankItem,
  NtetScoreHighlight,
} from '../types/ntetLeaderboard.ts';

export interface ServerFirebaseConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId?: string;
}

export interface StoredLeaderboardEntry {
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
  totalDurationSec: number;
  status: 'completed';
  verifiedByServer: boolean;
  serverSig: string;
  submittedAt: string;
}

export interface StoredUserProfile {
  uid: string;
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  course: string;
  profYear: string;
  role: string;
  createdAt: string;
}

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

// Ephemeral fallback secret if NTET_RANKING_SECRET is not set in env (never hardcoded or written to disk)
const RUNTIME_RANKING_SECRET =
  (process.env.NTET_RANKING_SECRET && process.env.NTET_RANKING_SECRET.trim().length >= 16
    ? process.env.NTET_RANKING_SECRET.trim()
    : crypto.randomBytes(32).toString('hex'));

export function computeEntrySignature(payload: {
  attemptId: string;
  userId: string;
  testId: string;
  score: number;
  maxScore: number;
  accuracy: number;
  timeSpentSec: number;
}): string {
  const canonical = [
    payload.attemptId,
    payload.userId,
    payload.testId,
    payload.score.toFixed(2),
    payload.maxScore.toFixed(2),
    payload.accuracy.toFixed(2),
    String(Math.round(payload.timeSpentSec)),
  ].join('|');
  return crypto
    .createHmac('sha256', RUNTIME_RANKING_SECRET)
    .update(canonical)
    .digest('hex')
    .slice(0, 64);
}

export function getFirestoreBaseUrl(config: ServerFirebaseConfig): string {
  const dbId = config.firestoreDatabaseId || '(default)';
  return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(config.projectId)}/databases/${encodeURIComponent(dbId)}/documents`;
}

export function getFirestoreDocumentResourceName(
  config: ServerFirebaseConfig,
  relativePath: string
): string {
  const dbId = config.firestoreDatabaseId || '(default)';
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `projects/${config.projectId}/databases/${dbId}/documents/${cleanPath}`;
}

export function toFirestoreValue(val: unknown): FirestoreValue {
  if (val === null || val === undefined) {
    return { nullValue: null };
  }
  if (typeof val === 'boolean') {
    return { booleanValue: val };
  }
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return { integerValue: '0' };
    if (Number.isInteger(val) && Math.abs(val) <= Number.MAX_SAFE_INTEGER) {
      return { integerValue: String(val) };
    }
    return { doubleValue: val };
  }
  if (typeof val === 'string') {
    return { stringValue: val };
  }
  if (Array.isArray(val)) {
    return {
      arrayValue: {
        values: val.map((item) => toFirestoreValue(item)),
      },
    };
  }
  if (typeof val === 'object') {
    const fields: Record<string, FirestoreValue> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) {
        fields[k] = toFirestoreValue(v);
      }
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function fromFirestoreValue(v: FirestoreValue | undefined): unknown {
  if (!v) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) {
    const arr = v.arrayValue?.values || [];
    return arr.map((item) => fromFirestoreValue(item));
  }
  if ('mapValue' in v) {
    const out: Record<string, unknown> = {};
    const fields = v.mapValue?.fields || {};
    for (const [k, val] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(val);
    }
    return out;
  }
  return undefined;
}

export function fromFirestoreFields(
  fields: Record<string, FirestoreValue> | undefined
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [k, v] of Object.entries(fields)) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

export function extractDocId(resourceName?: string): string {
  if (!resourceName) return '';
  const parts = resourceName.split('/');
  return parts[parts.length - 1] || '';
}

function clampPercentage(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0;
  const pct = (score / maxScore) * 100;
  const clamped = Math.max(0, Math.min(100, pct));
  return Math.round(clamped * 100) / 100;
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

function normalizeStudentName(name: unknown, fallbackEmail?: string): string {
  const trimmed = typeof name === 'string' ? name.replace(/\s+/g, ' ').trim() : '';
  if (trimmed.length >= 2) {
    return trimmed.slice(0, 100);
  }
  if (fallbackEmail && fallbackEmail.includes('@')) {
    const local = fallbackEmail.split('@')[0].replace(/[._-]+/g, ' ').trim();
    if (local.length >= 2) {
      return local
        .split(' ')
        .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
        .join(' ')
        .slice(0, 100);
    }
  }
  return 'NTET Aspirant';
}

export async function fetchUserDisplayName(
  config: ServerFirebaseConfig,
  uid: string,
  email: string,
  idToken: string
): Promise<string> {
  try {
    const url = `${getFirestoreBaseUrl(config)}/users/${encodeURIComponent(uid)}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const doc = (await res.json()) as FirestoreDocument;
      const data = fromFirestoreFields(doc.fields);
      return normalizeStudentName(data.fullName, email);
    }
  } catch {
    // Fall back to email-derived display name
  }
  return normalizeStudentName('', email);
}

export async function resolveAuthoritativeNtetTest(
  config: ServerFirebaseConfig,
  testId: string,
  idToken: string
): Promise<NtetTest | null> {
  // 1. Check Firestore custom/admin-edited test first
  try {
    const baseUrl = getFirestoreBaseUrl(config);
    const testRes = await fetch(`${baseUrl}/ntetTests/${encodeURIComponent(testId)}`, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(8000),
    });
    if (testRes.ok) {
      const testDoc = (await testRes.json()) as FirestoreDocument;
      const meta = fromFirestoreFields(testDoc.fields);
      if (meta.deleted !== true) {
        const qRes = await fetch(
          `${baseUrl}/ntetTests/${encodeURIComponent(testId)}/questions?pageSize=300`,
          {
            headers: { Authorization: `Bearer ${idToken}` },
            signal: AbortSignal.timeout(10000),
          }
        );
        if (qRes.ok) {
          const qPayload = (await qRes.json()) as { documents?: FirestoreDocument[] };
          const docs = Array.isArray(qPayload.documents) ? qPayload.documents : [];
          if (docs.length > 0) {
            const questions: NtetQuestion[] = docs
              .map((d, idx) => {
                const f = fromFirestoreFields(d.fields);
                const rawOpts = Array.isArray(f.options)
                  ? f.options.map((o) => String(o || ''))
                  : [];
                return {
                  id: extractDocId(d.name) || `${testId}_q${idx + 1}`,
                  questionNumber: Number(f.questionNumber) || idx + 1,
                  subject: String(f.subject || 'Teaching & Training Methods'),
                  prompt: String(f.prompt || ''),
                  options: [
                    rawOpts[0] || '',
                    rawOpts[1] || '',
                    rawOpts[2] || '',
                    rawOpts[3] || '',
                  ] as [string, string, string, string],
                  correctIndex: typeof f.correctIndex === 'number' ? f.correctIndex : -1,
                  explanation: String(f.explanation || ''),
                  verified: f.verified === true,
                };
              })
              .sort((a, b) => a.questionNumber - b.questionNumber);

            const marksPerQuestion = Number(meta.marksPerQuestion) || 1;
            const totalMarks = Math.round(questions.length * marksPerQuestion * 100) / 100;
            return {
              id: testId,
              title: String(meta.title || 'NTET Homoeopathy Test'),
              description: String(meta.description || ''),
              category: sanitizeCategory(meta.category),
              examYear: Number(meta.examYear) || new Date().getFullYear(),
              status:
                meta.status === 'published' || meta.status === 'upcoming' || meta.status === 'draft'
                  ? meta.status
                  : 'published',
              durationMins: Number(meta.durationMins) || 120,
              marksPerQuestion,
              negativeMarks: Number(meta.negativeMarks) || 0,
              allowRetake: meta.allowRetake !== false,
              allowAnswerReview: meta.allowAnswerReview !== false,
              instantFeedback: meta.instantFeedback !== false,
              instructions: String(meta.instructions || ''),
              totalQuestions: questions.length,
              totalMarks,
              allVerified: meta.allVerified === true,
              questions,
            };
          }
        }
      }
    }
  } catch {
    // Fall through to verified built-in seed papers
  }

  // 2. Fallback to built-in authoritative seed papers
  const seed = NTET_SEED_TESTS.find((t) => t.id === testId);
  return seed || null;
}

export async function fetchAllCompletedLeaderboardEntries(
  config: ServerFirebaseConfig,
  idToken: string
): Promise<StoredLeaderboardEntry[]> {
  const baseUrl = getFirestoreBaseUrl(config);
  const queryUrl = `${baseUrl}:runQuery`;

  // IMPORTANT: Include status == 'completed' filter so Firestore security rules
  // (allow list: if isSignedIn() && (existing().status == 'completed' || isAdmin()))
  // authorize the query for every signed-in student.
  const body = {
    structuredQuery: {
      from: [{ collectionId: 'ntetLeaderboardEntries' }],
      where: {
        fieldFilter: {
          field: { fieldPath: 'status' },
          op: 'EQUAL',
          value: { stringValue: 'completed' },
        },
      },
      limit: 5000,
    },
  };

  const res = await fetch(queryUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${idToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Failed to load leaderboard entries (${res.status}): ${errText.slice(0, 200)}`);
  }

  const rows = (await res.json()) as Array<{ document?: FirestoreDocument }>;
  const entries: StoredLeaderboardEntry[] = [];

  for (const row of Array.isArray(rows) ? rows : []) {
    const doc = row.document;
    if (!doc?.fields) continue;
    const f = fromFirestoreFields(doc.fields);
    if (f.status !== 'completed') continue;

    const maxScore = Number(f.maxScore) || 0;
    if (maxScore <= 0) continue;

    const score = Number(f.score) || 0;
    const accuracy = Math.max(0, Math.min(100, Number(f.accuracy) || 0));
    const timeSpentSec = Math.max(0, Number(f.timeSpentSec) || 0);
    const totalDurationSec = Math.max(60, Number(f.totalDurationSec) || 7200);
    const attemptId = String(f.attemptId || extractDocId(doc.name));
    const userId = String(f.userId || '');
    const testId = String(f.testId || '');
    if (!attemptId || !userId || !testId) continue;

    entries.push({
      attemptId,
      userId,
      studentName: normalizeStudentName(f.studentName),
      testId,
      testTitle: String(f.testTitle || testId),
      category: sanitizeCategory(f.category),
      examYear: Number(f.examYear) || new Date().getFullYear(),
      score: Math.round(score * 100) / 100,
      maxScore: Math.round(maxScore * 100) / 100,
      percentage:
        typeof f.percentage === 'number'
          ? Math.max(0, Math.min(100, Math.round(f.percentage * 100) / 100))
          : clampPercentage(score, maxScore),
      correctCount: Math.max(0, Math.round(Number(f.correctCount) || 0)),
      incorrectCount: Math.max(0, Math.round(Number(f.incorrectCount) || 0)),
      unattemptedCount: Math.max(0, Math.round(Number(f.unattemptedCount) || 0)),
      accuracy: Math.round(accuracy * 100) / 100,
      timeSpentSec: Math.round(timeSpentSec),
      totalDurationSec: Math.round(totalDurationSec),
      status: 'completed',
      verifiedByServer: f.verifiedByServer === true,
      serverSig: typeof f.serverSig === 'string' ? f.serverSig : '',
      submittedAt:
        typeof f.submittedAt === 'string'
          ? f.submittedAt
          : doc.createTime || new Date().toISOString(),
    });
  }

  return entries;
}

export async function fetchAllRegisteredUsersForAdmin(
  config: ServerFirebaseConfig,
  idToken: string
): Promise<StoredUserProfile[]> {
  const baseUrl = getFirestoreBaseUrl(config);
  const users: StoredUserProfile[] = [];
  let nextPageToken: string | undefined;

  for (let page = 0; page < 10; page += 1) {
    const qs = new URLSearchParams({ pageSize: '500' });
    if (nextPageToken) qs.set('pageToken', nextPageToken);

    const res = await fetch(`${baseUrl}/users?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Failed to fetch registered users (${res.status}): ${errText.slice(0, 200)}`);
    }

    const data = (await res.json()) as {
      documents?: FirestoreDocument[];
      nextPageToken?: string;
    };

    for (const doc of Array.isArray(data.documents) ? data.documents : []) {
      const f = fromFirestoreFields(doc.fields);
      const uid = String(f.uid || extractDocId(doc.name));
      if (!uid) continue;
      const email = String(f.email || '');
      users.push({
        uid,
        fullName: normalizeStudentName(f.fullName, email),
        email,
        mobile: String(f.mobile || ''),
        college: String(f.college || ''),
        course: String(f.course || ''),
        profYear: String(f.profYear || ''),
        role: String(f.role || 'student'),
        createdAt:
          typeof f.createdAt === 'string' ? f.createdAt : doc.createTime || new Date().toISOString(),
      });
    }

    if (!data.nextPageToken) break;
    nextPageToken = data.nextPageToken;
  }

  return users;
}

export async function fetchExistingUserAttempts(
  config: ServerFirebaseConfig,
  uid: string,
  idToken: string
): Promise<Array<{ id: string; data: Record<string, unknown>; createTime?: string }>> {
  const baseUrl = getFirestoreBaseUrl(config);
  const url = `${baseUrl}/users/${encodeURIComponent(uid)}/ntetAttempts?pageSize=200`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${idToken}` },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    return [];
  }
  const payload = (await res.json()) as { documents?: FirestoreDocument[] };
  return (Array.isArray(payload.documents) ? payload.documents : []).map((doc) => ({
    id: extractDocId(doc.name),
    data: fromFirestoreFields(doc.fields),
    createTime: doc.createTime,
  }));
}

export async function commitAttemptAndLeaderboardEntry(params: {
  config: ServerFirebaseConfig;
  idToken: string;
  attempt: NtetAttempt;
  studentName: string;
  writeUserAttemptDoc: boolean;
  writeLeaderboardDoc: boolean;
}): Promise<{ created: boolean; alreadyExists: boolean }> {
  const { config, idToken, attempt, studentName, writeUserAttemptDoc, writeLeaderboardDoc } = params;
  if (!writeUserAttemptDoc && !writeLeaderboardDoc) {
    return { created: false, alreadyExists: true };
  }

  const writes: Array<Record<string, unknown>> = [];

  if (writeUserAttemptDoc) {
    const attemptDocName = getFirestoreDocumentResourceName(
      config,
      `users/${attempt.ownerId}/ntetAttempts/${attempt.id}`
    );
    const attemptFields: Record<string, FirestoreValue> = {
      ownerId: toFirestoreValue(attempt.ownerId),
      testId: toFirestoreValue(attempt.testId),
      testTitle: toFirestoreValue(attempt.testTitle.slice(0, 180)),
      category: toFirestoreValue(attempt.category),
      examYear: toFirestoreValue(attempt.examYear),
      score: toFirestoreValue(attempt.score),
      maxScore: toFirestoreValue(attempt.maxScore),
      correctCount: toFirestoreValue(attempt.correctCount),
      incorrectCount: toFirestoreValue(attempt.incorrectCount),
      unattemptedCount: toFirestoreValue(attempt.unattemptedCount),
      accuracy: toFirestoreValue(attempt.accuracy),
      timeSpentSec: toFirestoreValue(attempt.timeSpentSec),
      totalDurationSec: toFirestoreValue(attempt.totalDurationSec),
      answers: toFirestoreValue(attempt.answers),
      subjectStats: toFirestoreValue(attempt.subjectStats.slice(0, 50)),
      status: toFirestoreValue('completed'),
    };
    writes.push({
      update: {
        name: attemptDocName,
        fields: attemptFields,
      },
      currentDocument: { exists: false },
      updateTransforms: [
        {
          fieldPath: 'createdAt',
          setToServerValue: 'REQUEST_TIME',
        },
      ],
    });
  }

  if (writeLeaderboardDoc) {
    const entryDocName = getFirestoreDocumentResourceName(
      config,
      `ntetLeaderboardEntries/${attempt.id}`
    );
    const percentage = clampPercentage(attempt.score, attempt.maxScore);
    const serverSig = computeEntrySignature({
      attemptId: attempt.id,
      userId: attempt.ownerId,
      testId: attempt.testId,
      score: attempt.score,
      maxScore: attempt.maxScore,
      accuracy: attempt.accuracy,
      timeSpentSec: attempt.timeSpentSec,
    });

    const entryFields: Record<string, FirestoreValue> = {
      attemptId: toFirestoreValue(attempt.id),
      userId: toFirestoreValue(attempt.ownerId),
      studentName: toFirestoreValue(normalizeStudentName(studentName)),
      testId: toFirestoreValue(attempt.testId),
      testTitle: toFirestoreValue(attempt.testTitle.slice(0, 180)),
      category: toFirestoreValue(attempt.category),
      examYear: toFirestoreValue(attempt.examYear),
      score: toFirestoreValue(attempt.score),
      maxScore: toFirestoreValue(attempt.maxScore),
      percentage: toFirestoreValue(percentage),
      correctCount: toFirestoreValue(attempt.correctCount),
      incorrectCount: toFirestoreValue(attempt.incorrectCount),
      unattemptedCount: toFirestoreValue(attempt.unattemptedCount),
      accuracy: toFirestoreValue(attempt.accuracy),
      timeSpentSec: toFirestoreValue(attempt.timeSpentSec),
      totalDurationSec: toFirestoreValue(attempt.totalDurationSec),
      status: toFirestoreValue('completed'),
      verifiedByServer: toFirestoreValue(true),
      serverSig: toFirestoreValue(serverSig),
    };
    writes.push({
      update: {
        name: entryDocName,
        fields: entryFields,
      },
      currentDocument: { exists: false },
      updateTransforms: [
        {
          fieldPath: 'submittedAt',
          setToServerValue: 'REQUEST_TIME',
        },
      ],
    });
  }

  const commitUrl = `${getFirestoreBaseUrl(config)}:commit`;
  const res = await fetch(commitUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${idToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ writes }),
    signal: AbortSignal.timeout(12000),
  });

  if (res.ok) {
    return { created: true, alreadyExists: false };
  }

  const errText = await res.text().catch(() => '');
  if (
    res.status === 409 ||
    (res.status === 400 && /ALREADY_EXISTS|FAILED_PRECONDITION/i.test(errText))
  ) {
    return { created: false, alreadyExists: true };
  }

  throw new Error(`Failed to persist NTET submission (${res.status}): ${errText.slice(0, 240)}`);
}

// ------------------------------------------------------------------
// Ranking Rules (Official & Deterministic):
// 1. Highest marks (score) -> Rank 1
// 2. Tie-breaker 1: Higher accuracy (%)
// 3. Tie-breaker 2: Shorter completion time (timeSpentSec)
// 4. Deterministic fallback: Earlier submission timestamp
// ------------------------------------------------------------------
interface RankedCandidate {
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

function compareRankCandidates(a: RankedCandidate, b: RankedCandidate): number {
  if (b.score !== a.score) return b.score - a.score;
  if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
  if (a.timeSpentSec !== b.timeSpentSec) return a.timeSpentSec - b.timeSpentSec;
  return Date.parse(a.submittedAt) - Date.parse(b.submittedAt);
}

function isBetterEntryForSameStudent(a: StoredLeaderboardEntry, b: StoredLeaderboardEntry): boolean {
  if (a.score !== b.score) return a.score > b.score;
  if (a.accuracy !== b.accuracy) return a.accuracy > b.accuracy;
  if (a.timeSpentSec !== b.timeSpentSec) return a.timeSpentSec < b.timeSpentSec;
  return Date.parse(a.submittedAt) < Date.parse(b.submittedAt);
}

function assignCompetitionRanks<T extends RankedCandidate>(
  sorted: T[]
): Array<T & { rank: number }> {
  const result: Array<T & { rank: number }> = [];
  let prevRank = 1;

  for (let i = 0; i < sorted.length; i += 1) {
    const cur = sorted[i];
    if (i === 0) {
      prevRank = 1;
    } else {
      const prev = sorted[i - 1];
      const exactTie =
        cur.score === prev.score &&
        cur.accuracy === prev.accuracy &&
        cur.timeSpentSec === prev.timeSpentSec;
      if (!exactTie) {
        prevRank = i + 1;
      }
    }
    result.push({ ...cur, rank: prevRank });
  }
  return result;
}

export function buildTestRankedCandidates(
  entries: StoredLeaderboardEntry[],
  testId: string
): {
  ranked: Array<RankedCandidate & { rank: number }>;
  totalSubmissions: number;
} {
  const matching = entries.filter((e) => e.testId === testId && e.status === 'completed');
  const bestByUser = new Map<string, { best: StoredLeaderboardEntry; count: number }>();

  for (const entry of matching) {
    const existing = bestByUser.get(entry.userId);
    if (!existing) {
      bestByUser.set(entry.userId, { best: entry, count: 1 });
    } else {
      existing.count += 1;
      if (isBetterEntryForSameStudent(entry, existing.best)) {
        existing.best = entry;
      }
    }
  }

  const candidates: RankedCandidate[] = Array.from(bestByUser.values()).map(({ best, count }) => ({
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

  candidates.sort(compareRankCandidates);
  return {
    ranked: assignCompetitionRanks(candidates),
    totalSubmissions: matching.length,
  };
}

export function buildOverallRankedCandidates(entries: StoredLeaderboardEntry[]): {
  ranked: Array<RankedCandidate & { rank: number }>;
  totalSubmissions: number;
} {
  const completed = entries.filter((e) => e.status === 'completed');
  const byUser = new Map<
    string,
    {
      studentName: string;
      latestSubmittedAt: string;
      attemptsCount: number;
      bestPerTest: Map<string, StoredLeaderboardEntry>;
    }
  >();

  for (const entry of completed) {
    let bucket = byUser.get(entry.userId);
    if (!bucket) {
      bucket = {
        studentName: entry.studentName,
        latestSubmittedAt: entry.submittedAt,
        attemptsCount: 0,
        bestPerTest: new Map(),
      };
      byUser.set(entry.userId, bucket);
    }

    bucket.attemptsCount += 1;
    if (Date.parse(entry.submittedAt) >= Date.parse(bucket.latestSubmittedAt)) {
      bucket.latestSubmittedAt = entry.submittedAt;
      bucket.studentName = entry.studentName;
    }

    const existingBest = bucket.bestPerTest.get(entry.testId);
    if (!existingBest || isBetterEntryForSameStudent(entry, existingBest)) {
      bucket.bestPerTest.set(entry.testId, entry);
    }
  }

  const candidates: RankedCandidate[] = [];
  for (const [userId, bucket] of byUser.entries()) {
    const bestList = Array.from(bucket.bestPerTest.values());
    if (bestList.length === 0) continue;

    let totalScore = 0;
    let totalMaxScore = 0;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalUnattempted = 0;
    let totalTimeSec = 0;

    for (const item of bestList) {
      totalScore += item.score;
      totalMaxScore += item.maxScore;
      totalCorrect += item.correctCount;
      totalIncorrect += item.incorrectCount;
      totalUnattempted += item.unattemptedCount;
      totalTimeSec += item.timeSpentSec;
    }

    const totalAttemptedQs = totalCorrect + totalIncorrect;
    const accuracy =
      totalAttemptedQs > 0 ? Math.round((totalCorrect / totalAttemptedQs) * 10000) / 100 : 0;

    candidates.push({
      userId,
      studentName: bucket.studentName,
      score: Math.round(totalScore * 100) / 100,
      maxScore: Math.round(totalMaxScore * 100) / 100,
      percentage: clampPercentage(totalScore, totalMaxScore),
      accuracy,
      correctCount: totalCorrect,
      incorrectCount: totalIncorrect,
      unattemptedCount: totalUnattempted,
      timeSpentSec: Math.round(totalTimeSec),
      testsAttempted: bestList.length,
      attemptsCount: bucket.attemptsCount,
      submittedAt: bucket.latestSubmittedAt,
    });
  }

  candidates.sort(compareRankCandidates);
  return {
    ranked: assignCompetitionRanks(candidates),
    totalSubmissions: completed.length,
  };
}

export function buildAvailableTestOptions(
  entries: StoredLeaderboardEntry[]
): NtetLeaderboardTestOption[] {
  const byTest = new Map<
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

  // Always include published seed tests in the filter list (with real 0 counts if not attempted yet)
  for (const seed of NTET_SEED_TESTS) {
    if (seed.status !== 'published') continue;
    byTest.set(seed.id, {
      testId: seed.id,
      testTitle: seed.title,
      category: seed.category,
      examYear: seed.examYear,
      users: new Set(),
      submissions: 0,
    });
  }

  for (const entry of entries) {
    let bucket = byTest.get(entry.testId);
    if (!bucket) {
      bucket = {
        testId: entry.testId,
        testTitle: entry.testTitle,
        category: entry.category,
        examYear: entry.examYear,
        users: new Set(),
        submissions: 0,
      };
      byTest.set(entry.testId, bucket);
    }
    bucket.users.add(entry.userId);
    bucket.submissions += 1;
  }

  return Array.from(byTest.values())
    .map((b) => ({
      testId: b.testId,
      testTitle: b.testTitle,
      category: b.category,
      examYear: b.examYear,
      participantsCount: b.users.size,
      submissionsCount: b.submissions,
    }))
    .sort((a, b) => {
      if (b.participantsCount !== a.participantsCount) {
        return b.participantsCount - a.participantsCount;
      }
      if (b.examYear !== a.examYear) return b.examYear - a.examYear;
      return a.testTitle.localeCompare(b.testTitle);
    });
}

function toPublicLeaderboardRow(
  item: RankedCandidate & { rank: number },
  currentUid: string
): NtetLeaderboardRow {
  // Strictly strip userId / email / mobile — return display-safe fields only
  return {
    rank: item.rank,
    studentName: item.studentName,
    score: item.score,
    maxScore: item.maxScore,
    percentage: item.percentage,
    accuracy: item.accuracy,
    correctCount: item.correctCount,
    incorrectCount: item.incorrectCount,
    unattemptedCount: item.unattemptedCount,
    timeSpentSec: item.timeSpentSec,
    testsAttempted: item.testsAttempted,
    attemptsCount: item.attemptsCount,
    submittedAt: item.submittedAt,
    isCurrentUser: item.userId === currentUid,
  };
}

export function buildLeaderboardResponse(params: {
  entries: StoredLeaderboardEntry[];
  scope: string;
  topLimit: NtetLeaderboardTopFilter;
  searchQuery: string;
  currentUid: string;
}): NtetLeaderboardResponse {
  const { entries, scope, topLimit, searchQuery, currentUid } = params;
  const availableTests = buildAvailableTestOptions(entries);
  const normalizedSearch = searchQuery.trim().toLowerCase();

  let ranked: Array<RankedCandidate & { rank: number }>;
  let totalSubmissions = 0;
  let scopeTitle = 'Overall NTET Homoeopathy Performance';

  if (scope === 'overall') {
    const overall = buildOverallRankedCandidates(entries);
    ranked = overall.ranked;
    totalSubmissions = overall.totalSubmissions;
  } else {
    const testMeta = availableTests.find((t) => t.testId === scope);
    scopeTitle = testMeta?.testTitle || scope;
    const perTest = buildTestRankedCandidates(entries, scope);
    ranked = perTest.ranked;
    totalSubmissions = perTest.totalSubmissions;
  }

  const myRanked = ranked.find((r) => r.userId === currentUid) || null;
  const filtered = normalizedSearch
    ? ranked.filter((r) => r.studentName.toLowerCase().includes(normalizedSearch))
    : ranked;

  const sliced = filtered.slice(0, topLimit).map((item) => toPublicLeaderboardRow(item, currentUid));

  return {
    scope,
    scopeTitle,
    topLimit,
    searchQuery: searchQuery.trim(),
    totalParticipants: ranked.length,
    totalSubmissions,
    entries: sliced,
    myEntry: myRanked ? toPublicLeaderboardRow(myRanked, currentUid) : null,
    availableTests,
    recalculatedAt: new Date().toISOString(),
  };
}

export function buildMyPerformanceSummary(
  entries: StoredLeaderboardEntry[],
  currentUid: string
): NtetMyPerformanceSummary {
  const myEntries = entries
    .filter((e) => e.userId === currentUid && e.status === 'completed')
    .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));

  const overall = buildOverallRankedCandidates(entries);
  const myOverall = overall.ranked.find((r) => r.userId === currentUid) || null;

  if (myEntries.length === 0) {
    return {
      totalTestsAttempted: 0,
      distinctTestsAttempted: 0,
      latestScore: null,
      highestScore: null,
      currentOverallRank: null,
      totalOverallParticipants: overall.ranked.length,
      bestTestRank: null,
      averagePercentage: null,
      improvementDelta: null,
      improvementPreviousPct: null,
      recentTestRanks: [],
      recalculatedAt: new Date().toISOString(),
    };
  }

  const latest = myEntries[0];
  const latestScore: NtetScoreHighlight = {
    score: latest.score,
    maxScore: latest.maxScore,
    percentage: latest.percentage,
    testId: latest.testId,
    testTitle: latest.testTitle,
    submittedAt: latest.submittedAt,
  };

  let highest = myEntries[0];
  for (const e of myEntries) {
    if (
      e.percentage > highest.percentage ||
      (e.percentage === highest.percentage && e.score > highest.score)
    ) {
      highest = e;
    }
  }
  const highestScore: NtetScoreHighlight = {
    score: highest.score,
    maxScore: highest.maxScore,
    percentage: highest.percentage,
    testId: highest.testId,
    testTitle: highest.testTitle,
    submittedAt: highest.submittedAt,
  };

  const avgPct =
    Math.round(
      (myEntries.reduce((acc, e) => acc + e.percentage, 0) / myEntries.length) * 100
    ) / 100;

  let improvementDelta: number | null = null;
  let improvementPreviousPct: number | null = null;
  if (myEntries.length >= 2) {
    improvementPreviousPct = myEntries[1].percentage;
    improvementDelta = Math.round((myEntries[0].percentage - myEntries[1].percentage) * 100) / 100;
  }

  // Compute rank per distinct test the student attempted
  const distinctTestIds = Array.from(new Set(myEntries.map((e) => e.testId)));
  const testRankItems: NtetMyTestRankItem[] = [];
  let bestTestRank: NtetMyPerformanceSummary['bestTestRank'] = null;

  for (const testId of distinctTestIds) {
    const perTest = buildTestRankedCandidates(entries, testId);
    const mine = perTest.ranked.find((r) => r.userId === currentUid);
    if (!mine) continue;
    const latestForTest = myEntries.find((e) => e.testId === testId)!;
    const item: NtetMyTestRankItem = {
      testId,
      testTitle: latestForTest.testTitle,
      score: mine.score,
      maxScore: mine.maxScore,
      percentage: mine.percentage,
      accuracy: mine.accuracy,
      timeSpentSec: mine.timeSpentSec,
      rank: mine.rank,
      totalParticipants: perTest.ranked.length,
      submittedAt: mine.submittedAt,
    };
    testRankItems.push(item);

    if (
      !bestTestRank ||
      item.rank < bestTestRank.rank ||
      (item.rank === bestTestRank.rank && item.totalParticipants > bestTestRank.totalParticipants)
    ) {
      bestTestRank = {
        rank: item.rank,
        totalParticipants: item.totalParticipants,
        testId: item.testId,
        testTitle: item.testTitle,
      };
    }
  }

  testRankItems.sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));

  return {
    totalTestsAttempted: myEntries.length,
    distinctTestsAttempted: distinctTestIds.length,
    latestScore,
    highestScore,
    currentOverallRank: myOverall ? myOverall.rank : null,
    totalOverallParticipants: overall.ranked.length,
    bestTestRank,
    averagePercentage: avgPct,
    improvementDelta,
    improvementPreviousPct,
    recentTestRanks: testRankItems,
    recalculatedAt: new Date().toISOString(),
  };
}

export function buildAdminAnalyticsResponse(params: {
  entries: StoredLeaderboardEntry[];
  users: StoredUserProfile[];
  currentAdminUid: string;
}): NtetAdminAnalyticsResponse {
  const { entries, users, currentAdminUid } = params;
  const userMap = new Map<string, StoredUserProfile>();
  for (const u of users) {
    userMap.set(u.uid, u);
  }

  const availableTests = buildAvailableTestOptions(entries);
  const overall = buildOverallRankedCandidates(entries);
  const overallRankByUid = new Map<string, number>();
  for (const r of overall.ranked) {
    overallRankByUid.set(r.userId, r.rank);
  }

  // Per-test leaderboards & lookup map
  const testLeaderboards: NtetAdminAnalyticsResponse['testLeaderboards'] = {};
  const perTestRankByUid = new Map<string, Map<string, number>>();

  for (const testOpt of availableTests) {
    const perTest = buildTestRankedCandidates(entries, testOpt.testId);
    const uidRankMap = new Map<string, number>();
    const rows: NtetAdminLeaderboardRow[] = perTest.ranked.map((r) => {
      uidRankMap.set(r.userId, r.rank);
      return {
        ...toPublicLeaderboardRow(r, currentAdminUid),
        userId: r.userId,
        studentEmail: userMap.get(r.userId)?.email || '',
      };
    });
    perTestRankByUid.set(testOpt.testId, uidRankMap);
    testLeaderboards[testOpt.testId] = {
      testId: testOpt.testId,
      testTitle: testOpt.testTitle,
      totalParticipants: perTest.ranked.length,
      rows,
    };
  }

  // Detect suspicious or duplicate submissions using objective automated rules
  const chronological = [...entries].sort(
    (a, b) => Date.parse(a.submittedAt) - Date.parse(b.submittedAt)
  );
  const flagsByAttemptId = new Map<string, Set<string>>();
  const byUserAndTest = new Map<string, StoredLeaderboardEntry[]>();

  for (const entry of chronological) {
    const flags = new Set<string>();
    const key = `${entry.userId}__${entry.testId}`;
    const prevList = byUserAndTest.get(key) || [];

    if (!entry.verifiedByServer) {
      flags.add('Unverified submission (missing server grading flag)');
    }

    if (entry.maxScore >= 50 && entry.percentage >= 70 && entry.timeSpentSec < 15) {
      flags.add('Impossibly fast high-score completion (<15s)');
    }

    const curMs = Date.parse(entry.submittedAt);
    for (const prev of prevList) {
      const prevMs = Date.parse(prev.submittedAt);
      const diffSec = Math.abs(curMs - prevMs) / 1000;
      if (Number.isFinite(diffSec) && diffSec <= 300) {
        flags.add('Rapid duplicate submission on same test (<5 min)');
      }
      if (
        prev.score === entry.score &&
        prev.accuracy === entry.accuracy &&
        prev.timeSpentSec === entry.timeSpentSec
      ) {
        flags.add('Exact duplicate score, accuracy & completion time');
      }
    }

    prevList.push(entry);
    byUserAndTest.set(key, prevList);
    flagsByAttemptId.set(entry.attemptId, flags);
  }

  const attempts: NtetAdminAttemptRecord[] = [...entries]
    .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt))
    .map((e) => ({
      attemptId: e.attemptId,
      userId: e.userId,
      studentName: e.studentName,
      studentEmail: userMap.get(e.userId)?.email || '',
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
      testRank: perTestRankByUid.get(e.testId)?.get(e.userId) ?? null,
      submittedAt: e.submittedAt,
      verifiedByServer: e.verifiedByServer,
      suspiciousFlags: Array.from(flagsByAttemptId.get(e.attemptId) || []),
    }));

  const suspiciousSubmissions = attempts.filter((a) => a.suspiciousFlags.length > 0);

  // Per-student rollup across all registered accounts
  const entriesByUid = new Map<string, StoredLeaderboardEntry[]>();
  for (const e of entries) {
    const arr = entriesByUid.get(e.userId) || [];
    arr.push(e);
    entriesByUid.set(e.userId, arr);
  }

  // Ensure any participant UID missing from users list still appears
  const allStudentProfiles: StoredUserProfile[] = [...users];
  for (const [uid, uidEntries] of entriesByUid.entries()) {
    if (!userMap.has(uid) && uidEntries.length > 0) {
      allStudentProfiles.push({
        uid,
        fullName: uidEntries[0].studentName,
        email: '',
        mobile: '',
        college: '',
        course: '',
        profYear: '',
        role: 'student',
        createdAt: uidEntries[0].submittedAt,
      });
    }
  }

  const students: NtetAdminRegisteredStudent[] = allStudentProfiles
    .map((u) => {
      const my = entriesByUid.get(u.uid) || [];
      const distinctTests = new Set(my.map((e) => e.testId)).size;
      const bestPct =
        my.length > 0 ? Math.max(...my.map((e) => e.percentage)) : null;
      const avgPct =
        my.length > 0
          ? Math.round((my.reduce((acc, e) => acc + e.percentage, 0) / my.length) * 100) / 100
          : null;
      const lastAttemptAt =
        my.length > 0
          ? [...my].sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt))[0]
              .submittedAt
          : null;

      return {
        uid: u.uid,
        fullName: u.fullName,
        email: u.email,
        mobile: u.mobile,
        college: u.college,
        course: u.course,
        profYear: u.profYear,
        role: u.role,
        createdAt: u.createdAt,
        testsAttempted: my.length,
        distinctTests,
        bestPercentage: bestPct,
        averagePercentage: avgPct,
        overallRank: overallRankByUid.get(u.uid) ?? null,
        lastAttemptAt,
      };
    })
    .sort((a, b) => {
      if (a.overallRank !== null && b.overallRank !== null) {
        return a.overallRank - b.overallRank;
      }
      if (a.overallRank !== null) return -1;
      if (b.overallRank !== null) return 1;
      return Date.parse(b.createdAt) - Date.parse(a.createdAt);
    });

  const overallLeaderboard: NtetAdminLeaderboardRow[] = overall.ranked.map((r) => ({
    ...toPublicLeaderboardRow(r, currentAdminUid),
    userId: r.userId,
    studentEmail: userMap.get(r.userId)?.email || '',
  }));

  const averageOverallPercentage =
    overall.ranked.length > 0
      ? Math.round(
          (overall.ranked.reduce((acc, r) => acc + r.percentage, 0) / overall.ranked.length) * 100
        ) / 100
      : null;

  return {
    summary: {
      totalRegisteredStudents: students.length,
      activeParticipants: overall.ranked.length,
      totalSubmittedAttempts: entries.length,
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

export function gradeNtetSubmissionOnServer(params: {
  test: NtetTest;
  uid: string;
  attemptId: string;
  rawAnswers: Record<string, unknown>;
  rawTimeSpentSec: number;
}): NtetAttempt {
  const { test, uid, attemptId, rawAnswers, rawTimeSpentSec } = params;
  const allowedQuestionIds = new Set(test.questions.map((q) => q.id));
  const sanitizedAnswers: Record<string, number> = {};

  if (rawAnswers && typeof rawAnswers === 'object') {
    for (const [qId, val] of Object.entries(rawAnswers)) {
      if (!allowedQuestionIds.has(qId)) continue;
      const idx = typeof val === 'number' ? Math.trunc(val) : Number.NaN;
      if (idx >= 0 && idx <= 3) {
        sanitizedAnswers[qId] = idx;
      }
    }
  }

  const totalDurationSec = Math.max(60, Math.min(21600, Math.round(test.durationMins * 60)));
  const safeTimeSpentSec = Math.max(
    1,
    Math.min(totalDurationSec, Math.round(Number.isFinite(rawTimeSpentSec) ? rawTimeSpentSec : 1))
  );

  return evaluateNtetAttempt({
    attemptId,
    ownerId: uid,
    test,
    questions: test.questions,
    answers: sanitizedAnswers,
    timeSpentSec: safeTimeSpentSec,
  });
}
