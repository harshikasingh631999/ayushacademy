import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType, sanitizeDocId } from './firebase';
import {
  isTestReadyToPublish,
  NtetActiveSession,
  NtetAttempt,
  NtetCategory,
  NtetQuestion,
  NtetTest,
  NtetTestMeta,
  NtetTestStatus,
} from '../types/ntet';
import { isFreeNtetTest } from '../types/courseAccess';

const LOCAL_SESSION_PREFIX = 'ayush_ntet_session_v1_';
const LOCAL_ATTEMPTS_KEY = 'ayush_ntet_guest_attempts_v1';

function toIsoString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function getSessionStorageKey(uid: string | null, testId: string): string {
  return `${LOCAL_SESSION_PREFIX}${uid || 'guest'}_${testId}`;
}

const SEED_PAPER_ID_SET = new Set([
  'ntet_mock_test_1',
  'ntet_mock_test_2',
  'ntet_mock_test_3',
  'ntet_mock_test_4',
  'ntet_mock_test_5',
  'ntet_2024_original_paper',
  'ntet_2025_original_paper',
  'ntet_2026_original_paper',
]);

const BOOTSTRAPPED_SUPER_ADMIN_EMAIL = 'harshikasingh631999@gmail.com';

async function getOptionalBearerAuthHeaders(): Promise<Record<string, string>> {
  try {
    const token = await auth.currentUser?.getIdToken();
    if (!token) return {};
    return { Authorization: `Bearer ${token}` };
  } catch {
    return {};
  }
}

async function parseJsonObjectSafe<T>(res: Response): Promise<(Partial<T> & { error?: string }) | null> {
  const ct = res.headers.get('content-type') || '';
  if (!ct.toLowerCase().includes('application/json')) {
    return null;
  }
  try {
    const parsed = await res.json();
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as Partial<T> & { error?: string };
  } catch {
    return null;
  }
}

async function loadBuiltInSeedTests(): Promise<NtetTest[]> {
  const mod = await import('../data/ntetSeedPapers');
  return Array.isArray(mod.NTET_SEED_TESTS) ? mod.NTET_SEED_TESTS : [];
}

async function hasClientVerifiedNtetAccess(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;

  const email = (user.email || '').trim().toLowerCase();
  if (user.emailVerified === true && email === BOOTSTRAPPED_SUPER_ADMIN_EMAIL) {
    return true;
  }

  try {
    const userSnap = await getDoc(doc(db, 'users', user.uid));
    if (userSnap.exists()) {
      const u = userSnap.data();
      const role = typeof u.role === 'string' ? u.role : 'student';
      const status = typeof u.accountStatus === 'string' ? u.accountStatus : 'active';
      if (status === 'suspended' || status === 'blocked') {
        return false;
      }
      if (role === 'super_admin' || role === 'content_manager') {
        return true;
      }
    }
  } catch {
    // Continue to enrollment check
  }

  try {
    const enrollSnap = await getDoc(doc(db, 'courseEnrollments', `${user.uid}__ntet_homoeopathy`));
    if (!enrollSnap.exists()) return false;
    const e = enrollSnap.data();
    if (e.accessStatus !== 'ACTIVE') return false;
    if (e.expiryDate instanceof Timestamp) {
      return e.expiryDate.toMillis() > Date.now();
    }
    if (typeof e.expiryDate === 'string' && e.expiryDate.trim()) {
      const expMs = new Date(e.expiryDate).getTime();
      if (!Number.isNaN(expMs)) return expMs > Date.now();
    }
    return true;
  } catch {
    return false;
  }
}

export async function fetchNtetTests(includeAdminDrafts = false): Promise<NtetTestMeta[]> {
  const map = new Map<string, NtetTestMeta>();

  // 1. Fetch verified built-in NTET catalog METADATA ONLY (zero questions/keys/explanations)
  //    Try backend API first; if unavailable (e.g., static SPA hosting on ayushuniverse.in),
  //    fall back seamlessly to the verified built-in NTET paper catalog.
  let loadedFromApi = false;
  try {
    const headers = await getOptionalBearerAuthHeaders();
    const serverRes = await fetch('/api/ntet/tests', { headers });
    const serverData = await parseJsonObjectSafe<{ tests?: NtetTestMeta[] }>(serverRes);
    if (serverRes.ok && serverData && Array.isArray(serverData.tests) && serverData.tests.length > 0) {
      for (const seedMeta of serverData.tests) {
        map.set(seedMeta.id, {
          ...seedMeta,
          isFree: typeof seedMeta.isFree === 'boolean' ? seedMeta.isFree : isFreeNtetTest(seedMeta.id),
        });
      }
      loadedFromApi = true;
    }
  } catch (err) {
    console.warn('NTET API catalog unavailable, loading verified built-in catalog:', err);
  }

  if (!loadedFromApi) {
    const seedTests = await loadBuiltInSeedTests();
    for (const seed of seedTests) {
      if (!includeAdminDrafts && seed.status !== 'published' && seed.status !== 'upcoming') {
        continue;
      }
      const { questions: _questions, ...meta } = seed;
      map.set(meta.id, {
        ...meta,
        isFree: isFreeNtetTest(meta.id),
      });
    }
  }

  // 2. Merge admin-uploaded or customized Firestore test metadata (questions subcollection stays locked)
  try {
    const q = includeAdminDrafts
      ? query(collection(db, 'ntetTests'), limit(100))
      : query(
          collection(db, 'ntetTests'),
          where('status', 'in', ['published', 'upcoming']),
          limit(100)
        );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (d.deleted === true) {
        map.delete(docSnap.id);
        return;
      }
      const status: NtetTestStatus =
        d.status === 'published' || d.status === 'upcoming' || d.status === 'draft'
          ? d.status
          : 'draft';
      const category: NtetCategory =
        d.category === 'previous_year' ||
        d.category === 'full_mock' ||
        d.category === 'subject_wise' ||
        d.category === 'practice'
          ? d.category
          : 'full_mock';

      const meta: NtetTestMeta = {
        id: docSnap.id,
        title: String(d.title || 'Untitled NTET Test'),
        description: String(d.description || ''),
        category,
        examYear: Number(d.examYear) || new Date().getFullYear(),
        status,
        durationMins: Number(d.durationMins) || 120,
        marksPerQuestion: Number(d.marksPerQuestion) || 1,
        negativeMarks: Number(d.negativeMarks) || 0,
        allowRetake: d.allowRetake !== false,
        allowAnswerReview: d.allowAnswerReview !== false,
        instantFeedback: d.instantFeedback !== false,
        instructions: String(d.instructions || ''),
        totalQuestions: Number(d.totalQuestions) || 0,
        totalMarks: Number(d.totalMarks) || 0,
        allVerified: d.allVerified === true,
        sourceNote: typeof d.sourceNote === 'string' ? d.sourceNote : undefined,
        authorUid: typeof d.authorUid === 'string' ? d.authorUid : undefined,
        isSeed: d.isSeed === true,
        isFree: typeof d.isFree === 'boolean' ? d.isFree : isFreeNtetTest(docSnap.id),
        createdAt: toIsoString(d.createdAt),
        updatedAt: toIsoString(d.updatedAt),
      };
      map.set(docSnap.id, meta);
    });
  } catch (err) {
    console.warn('NTET Firestore custom catalog sync skipped:', err);
  }

  const all = Array.from(map.values()).filter((t) =>
    includeAdminDrafts ? true : t.status === 'published' || t.status === 'upcoming'
  );

  return all.sort((a, b) => {
    if (a.status === 'published' && b.status !== 'published') return -1;
    if (a.status !== 'published' && b.status === 'published') return 1;
    if (b.examYear !== a.examYear) return b.examYear - a.examYear;
    return a.title.localeCompare(b.title);
  });
}

export async function fetchNtetTestQuestions(testId: string): Promise<NtetQuestion[]> {
  // 1. Check Firestore for admin-uploaded / customized test questions (enforced by Firestore rules)
  try {
    const qRef = query(
      collection(db, 'ntetTests', testId, 'questions'),
      orderBy('questionNumber', 'asc'),
      limit(300)
    );
    const snap = await getDocs(qRef);
    if (!snap.empty) {
      return snap.docs.map((docSnap, idx) => {
        const d = docSnap.data();
        const opts = Array.isArray(d.options) ? d.options.map((x: unknown) => String(x || '')) : [];
        return {
          id: docSnap.id,
          questionNumber: Number(d.questionNumber) || idx + 1,
          subject: String(d.subject || 'Teaching & Training Methods'),
          prompt: String(d.prompt || ''),
          options: [opts[0] || '', opts[1] || '', opts[2] || '', opts[3] || ''],
          correctIndex: typeof d.correctIndex === 'number' ? d.correctIndex : -1,
          explanation: String(d.explanation || ''),
          verified: d.verified === true,
        };
      });
    }
  } catch {
    // Non-existent Firestore subcollection falls through to verified seed paper loader
  }

  // 2. Try protected backend API first (enforced when Express server is running)
  class ExplicitNtetApiError extends Error {}
  try {
    const headers = await getOptionalBearerAuthHeaders();
    const res = await fetch(`/api/ntet/tests/${encodeURIComponent(testId)}/questions`, { headers });
    const data = await parseJsonObjectSafe<{ questions?: NtetQuestion[] }>(res);
    if (res.ok && data && Array.isArray(data.questions)) {
      return data.questions.map((q) => ({
        ...q,
        options: [...q.options] as [string, string, string, string],
      }));
    }
    if (
      data &&
      typeof data.error === 'string' &&
      (res.status === 401 || res.status === 403 || res.status === 404)
    ) {
      throw new ExplicitNtetApiError(data.error);
    }
  } catch (err) {
    if (err instanceof ExplicitNtetApiError) {
      throw err;
    }
    // Non-JSON / network error (e.g. static SPA hosting): fall through to Step 3
  }

  // 3. Static SPA fallback: load verified built-in NTET paper with live Firestore lock & access check
  const seedTests = await loadBuiltInSeedTests();
  const found = seedTests.find((t) => t.id === testId);
  if (!found) {
    throw new Error('NTET test paper not found.');
  }

  let effectiveIsFree = isFreeNtetTest(testId);
  let effectiveStatus: string = found.status;
  let firestoreDeleted = false;
  try {
    const metaSnap = await getDoc(doc(db, 'ntetTests', testId));
    if (metaSnap.exists()) {
      const d = metaSnap.data();
      if (typeof d.isFree === 'boolean') {
        effectiveIsFree = d.isFree;
      }
      if (typeof d.status === 'string') {
        effectiveStatus = d.status;
      }
      if (d.deleted === true) {
        firestoreDeleted = true;
      }
    }
  } catch {
    // Doc does not exist yet or is restricted draft — fall back to built-in lock defaults
  }

  if (firestoreDeleted) {
    throw new Error('NTET test paper not found.');
  }

  if (effectiveIsFree && effectiveStatus === 'published') {
    return found.questions.map((q) => ({
      ...q,
      options: [...q.options] as [string, string, string, string],
    }));
  }

  if (!auth.currentUser) {
    throw new Error(
      'Premium Access Required: Please sign in and request NTET Course Access to unlock this test.'
    );
  }

  const authorized = await hasClientVerifiedNtetAccess();
  if (!authorized) {
    throw new Error(
      'Premium Access Required: This NTET test is locked. Request NTET Course Access and wait for Super Admin approval to unlock.'
    );
  }

  return found.questions.map((q) => ({
    ...q,
    options: [...q.options] as [string, string, string, string],
  }));
}

export async function saveNtetTestWithQuestions(
  test: NtetTest,
  actorUid: string
): Promise<NtetTestMeta> {
  const verification = isTestReadyToPublish(test.questions);
  if (test.status === 'published' && !verification.ready) {
    throw new Error(
      'Cannot publish until every question has a complete stem, 4 options, a verified answer key, and admin verification checked.'
    );
  }

  const testId = sanitizeDocId(test.id || `ntet_${Date.now()}`);
  const testRef = doc(db, 'ntetTests', testId);

  try {
    const existingSnap = await getDoc(testRef);
    const normalizedQuestions = test.questions.map((q, index) => ({
      ...q,
      id: sanitizeDocId(q.id || `${testId}_q${String(index + 1).padStart(3, '0')}`),
      questionNumber: index + 1,
      subject: q.subject.trim() || 'Teaching & Training Methods',
      prompt: q.prompt.trim(),
      options: [
        q.options[0].trim(),
        q.options[1].trim(),
        q.options[2].trim(),
        q.options[3].trim(),
      ] as [string, string, string, string],
      explanation: q.explanation.trim(),
    }));

    const totalQuestions = normalizedQuestions.length;
    const totalMarks = Math.round(totalQuestions * test.marksPerQuestion * 100) / 100;
    const allVerified = verification.ready;

    const effectiveIsFree =
      typeof test.isFree === 'boolean' ? test.isFree : isFreeNtetTest(testId);

    const payload: Record<string, unknown> = {
      title: test.title.trim(),
      description: test.description.trim(),
      category: test.category,
      examYear: Number(test.examYear) || new Date().getFullYear(),
      status: test.status,
      durationMins: Math.max(5, Math.min(360, Number(test.durationMins) || 120)),
      marksPerQuestion: Math.max(0.25, Math.min(10, Number(test.marksPerQuestion) || 1)),
      negativeMarks: Math.max(0, Math.min(5, Number(test.negativeMarks) || 0)),
      allowRetake: Boolean(test.allowRetake),
      allowAnswerReview: test.allowAnswerReview !== false,
      instantFeedback: test.instantFeedback !== false,
      instructions: test.instructions.trim(),
      totalQuestions,
      totalMarks,
      allVerified,
      sourceNote: (test.sourceNote || '').trim().slice(0, 300),
      isSeed: Boolean(test.isSeed),
      isFree: effectiveIsFree,
      deleted: false,
      authorUid: existingSnap.exists() ? String(existingSnap.data().authorUid || actorUid) : actorUid,
      createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(testRef, payload);

    // Sync subcollection questions (delete stale IDs, batch upsert current)
    const oldSnap = await getDocs(query(collection(db, 'ntetTests', testId, 'questions'), limit(350)));
    const newIdSet = new Set(normalizedQuestions.map((q) => q.id));

    const ops: Array<{ type: 'set'; q: NtetQuestion } | { type: 'delete'; id: string }> = [];
    oldSnap.forEach((oldDoc) => {
      if (!newIdSet.has(oldDoc.id)) {
        ops.push({ type: 'delete', id: oldDoc.id });
      }
    });
    normalizedQuestions.forEach((q) => ops.push({ type: 'set', q }));

    // Firestore batch limit is 500; chunk at 350 for safety
    for (let i = 0; i < ops.length; i += 350) {
      const batch = writeBatch(db);
      const chunk = ops.slice(i, i + 350);
      for (const op of chunk) {
        if (op.type === 'delete') {
          batch.delete(doc(db, 'ntetTests', testId, 'questions', op.id));
        } else {
          batch.set(doc(db, 'ntetTests', testId, 'questions', op.q.id), {
            questionNumber: op.q.questionNumber,
            subject: op.q.subject,
            prompt: op.q.prompt,
            options: op.q.options,
            correctIndex: op.q.correctIndex,
            explanation: op.q.explanation,
            verified: op.q.verified,
            updatedAt: serverTimestamp(),
          });
        }
      }
      await batch.commit();
    }

    return {
      ...test,
      id: testId,
      isFree: effectiveIsFree,
      totalQuestions,
      totalMarks,
      allVerified,
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `ntetTests/${testId}`);
  }
}

/**
 * Updates ONLY the lock/unlock status (`isFree`) on an NTET test metadata document.
 * Never deletes or modifies questions, answer keys, explanations, or student attempt history.
 */
export async function toggleNtetTestLockStatus(
  test: NtetTestMeta,
  shouldUnlock: boolean,
  actorUid: string
): Promise<NtetTestMeta> {
  const testId = sanitizeDocId(test.id);
  const testRef = doc(db, 'ntetTests', testId);

  try {
    const existingSnap = await getDoc(testRef);
    const existing = existingSnap.exists() ? existingSnap.data() : null;
    const isSeedPaper = Boolean(test.isSeed) || SEED_PAPER_ID_SET.has(testId);
    const totalQuestions = Math.max(
      0,
      Math.min(300, Number(existing?.totalQuestions ?? test.totalQuestions) || 0)
    );
    const marksPerQuestion = Math.max(
      0.25,
      Math.min(10, Number(existing?.marksPerQuestion ?? test.marksPerQuestion) || 1)
    );
    const totalMarks = Math.max(
      0,
      Math.min(
        3000,
        Number(existing?.totalMarks ?? test.totalMarks) ||
          Math.round(totalQuestions * marksPerQuestion * 100) / 100
      )
    );

    const payload: Record<string, unknown> = {
      title: String(existing?.title || test.title || 'NTET Test').trim().slice(0, 180),
      description: String(existing?.description ?? test.description ?? '').trim().slice(0, 1200),
      category: existing?.category || test.category || 'full_mock',
      examYear: Number(existing?.examYear ?? test.examYear) || new Date().getFullYear(),
      status: existing?.status || test.status || 'published',
      durationMins: Math.max(5, Math.min(360, Number(existing?.durationMins ?? test.durationMins) || 120)),
      marksPerQuestion,
      negativeMarks: Math.max(0, Math.min(5, Number(existing?.negativeMarks ?? test.negativeMarks) || 0)),
      allowRetake: existing ? Boolean(existing.allowRetake) : Boolean(test.allowRetake),
      allowAnswerReview: existing ? existing.allowAnswerReview !== false : test.allowAnswerReview !== false,
      instantFeedback: existing ? existing.instantFeedback !== false : test.instantFeedback !== false,
      instructions: String(existing?.instructions ?? test.instructions ?? '').trim().slice(0, 3000),
      totalQuestions,
      totalMarks,
      allVerified: existing ? existing.allVerified === true : Boolean(test.allVerified),
      sourceNote: String(existing?.sourceNote ?? test.sourceNote ?? '').trim().slice(0, 300),
      isSeed: existing ? Boolean(existing.isSeed) : isSeedPaper,
      isFree: Boolean(shouldUnlock),
      deleted: false,
      authorUid: existing?.authorUid ? String(existing.authorUid) : actorUid,
      createdAt: existing?.createdAt ?? serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(testRef, payload);

    return {
      ...test,
      id: testId,
      isFree: Boolean(shouldUnlock),
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `ntetTests/${testId}`);
  }
}

export async function deleteNtetTest(
  test: NtetTestMeta,
  actorUid: string
): Promise<void> {
  const testRef = doc(db, 'ntetTests', test.id);
  const isSeedPaper = Boolean(test.isSeed) || SEED_PAPER_ID_SET.has(test.id);

  try {
    if (isSeedPaper) {
      // Soft-delete tombstone so built-in seed paper stays hidden across reloads
      const existingSnap = await getDoc(testRef);
      await setDoc(testRef, {
        title: test.title,
        description: test.description,
        category: test.category,
        examYear: test.examYear,
        status: 'draft',
        durationMins: test.durationMins,
        marksPerQuestion: test.marksPerQuestion,
        negativeMarks: test.negativeMarks,
        allowRetake: test.allowRetake,
        allowAnswerReview: test.allowAnswerReview !== false,
        instructions: test.instructions,
        totalQuestions: 0,
        totalMarks: 0,
        allVerified: false,
        sourceNote: test.sourceNote || '',
        isSeed: true,
        deleted: true,
        authorUid: existingSnap.exists() ? String(existingSnap.data().authorUid || actorUid) : actorUid,
        createdAt: existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return;
    }

    const qSnap = await getDocs(query(collection(db, 'ntetTests', test.id, 'questions'), limit(350)));
    for (let i = 0; i < qSnap.docs.length; i += 350) {
      const batch = writeBatch(db);
      qSnap.docs.slice(i, i + 350).forEach((d) => batch.delete(d.ref));
      await batch.commit();
    }
    await deleteDoc(testRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `ntetTests/${test.id}`);
  }
}

// ------------------------------------------------------------------
// Active CBT Exam Sessions (Timer Persistence + Auto-Save Across Reloads)
// ------------------------------------------------------------------

export async function loadNtetSession(
  uid: string | null,
  testId: string
): Promise<NtetActiveSession | null> {
  const key = getSessionStorageKey(uid, testId);
  let localSession: NtetActiveSession | null = null;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as NtetActiveSession;
      if (parsed && parsed.testId === testId && !parsed.submitted) {
        localSession = parsed;
      }
    }
  } catch {
    localSession = null;
  }

  if (uid && auth.currentUser?.uid === uid) {
    try {
      const ref = doc(db, 'users', uid, 'ntetSessions', sanitizeDocId(testId));
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const d = snap.data();
        if (!d.submitted) {
          const remote: NtetActiveSession = {
            id: snap.id,
            ownerId: String(d.ownerId),
            testId: String(d.testId),
            testTitle: String(d.testTitle || ''),
            startedAtMs: Number(d.startedAtMs),
            durationSec: Number(d.durationSec),
            remainingSec: Number(d.remainingSec),
            currentIndex: Number(d.currentIndex) || 0,
            answers: (d.answers as Record<string, number>) || {},
            visited: (d.visited as Record<string, boolean>) || {},
            markedForReview: (d.markedForReview as Record<string, boolean>) || {},
            submitted: Boolean(d.submitted),
            attemptId: String(d.attemptId),
            updatedAtMs: Number(d.updatedAtMs) || Date.now(),
          };
          if (!localSession || remote.updatedAtMs >= localSession.updatedAtMs) {
            return remote;
          }
        }
      }
    } catch {
      // Fallback to localStorage session
    }
  }

  return localSession;
}

export async function saveNtetSession(
  uid: string | null,
  session: NtetActiveSession
): Promise<void> {
  const key = getSessionStorageKey(uid, session.testId);
  try {
    localStorage.setItem(key, JSON.stringify(session));
  } catch {
    // Ignore quota errors
  }

  if (uid && auth.currentUser?.uid === uid) {
    try {
      const ref = doc(db, 'users', uid, 'ntetSessions', sanitizeDocId(session.testId));
      await setDoc(ref, {
        ownerId: uid,
        testId: session.testId,
        testTitle: session.testTitle.slice(0, 180),
        startedAtMs: session.startedAtMs,
        durationSec: session.durationSec,
        remainingSec: Math.max(0, Math.round(session.remainingSec)),
        currentIndex: session.currentIndex,
        answers: session.answers,
        visited: session.visited,
        markedForReview: session.markedForReview,
        submitted: session.submitted,
        attemptId: session.attemptId,
        updatedAtMs: session.updatedAtMs,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // LocalStorage backup already saved
    }
  }
}

export async function clearNtetSession(uid: string | null, testId: string): Promise<void> {
  const key = getSessionStorageKey(uid, testId);
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }

  if (uid && auth.currentUser?.uid === uid) {
    try {
      await deleteDoc(doc(db, 'users', uid, 'ntetSessions', sanitizeDocId(testId)));
    } catch {
      // ignore if already removed
    }
  }
}

export function listLocalActiveSessionTestIds(uid: string | null): string[] {
  const prefix = `${LOCAL_SESSION_PREFIX}${uid || 'guest'}_`;
  const result: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as NtetActiveSession;
        if (parsed && !parsed.submitted && parsed.testId) {
          result.push(parsed.testId);
        }
      }
    }
  } catch {
    // ignore
  }
  return result;
}

// ------------------------------------------------------------------
// Completed Attempts (Firestore + Guest Local Backup, Idempotent Submit)
// ------------------------------------------------------------------

function readGuestAttempts(): NtetAttempt[] {
  try {
    const raw = localStorage.getItem(LOCAL_ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NtetAttempt[]) : [];
  } catch {
    return [];
  }
}

function writeGuestAttempts(attempts: NtetAttempt[]): void {
  try {
    localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(attempts.slice(0, 60)));
  } catch {
    // ignore
  }
}

export async function fetchUserNtetAttempts(uid: string | null): Promise<NtetAttempt[]> {
  if (!uid) {
    return readGuestAttempts().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  try {
    const qRef = query(
      collection(db, 'users', uid, 'ntetAttempts'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(qRef);
    const remote = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ownerId: String(d.ownerId || uid),
        testId: String(d.testId || ''),
        testTitle: String(d.testTitle || 'NTET Test'),
        category: (d.category as NtetCategory) || 'full_mock',
        examYear: Number(d.examYear) || new Date().getFullYear(),
        score: Number(d.score) || 0,
        maxScore: Number(d.maxScore) || 0,
        correctCount: Number(d.correctCount) || 0,
        incorrectCount: Number(d.incorrectCount) || 0,
        unattemptedCount: Number(d.unattemptedCount) || 0,
        accuracy: Number(d.accuracy) || 0,
        timeSpentSec: Number(d.timeSpentSec) || 0,
        totalDurationSec: Number(d.totalDurationSec) || 7200,
        answers: (d.answers as Record<string, number>) || {},
        subjectStats: Array.isArray(d.subjectStats) ? d.subjectStats : [],
        status: 'completed' as const,
        createdAt: toIsoString(d.createdAt),
      };
    });
    return remote;
  } catch (err) {
    console.warn('NTET attempts Firestore fallback:', err);
    return readGuestAttempts().filter((a) => a.ownerId === uid);
  }
}

export async function submitNtetAttempt(
  uid: string | null,
  attempt: NtetAttempt,
  studentName?: string
): Promise<NtetAttempt> {
  const safeAttemptId = sanitizeDocId(attempt.id);

  if (uid && auth.currentUser?.uid === uid) {
    const ref = doc(db, 'users', uid, 'ntetAttempts', safeAttemptId);
    try {
      // Idempotent guard: prevent duplicate submission for the same attemptId
      const existing = await getDoc(ref);
      if (!existing.exists()) {
        await setDoc(ref, {
          ownerId: uid,
          testId: attempt.testId,
          testTitle: attempt.testTitle.slice(0, 180),
          category: attempt.category,
          examYear: attempt.examYear,
          score: attempt.score,
          maxScore: attempt.maxScore,
          correctCount: attempt.correctCount,
          incorrectCount: attempt.incorrectCount,
          unattemptedCount: attempt.unattemptedCount,
          accuracy: attempt.accuracy,
          timeSpentSec: attempt.timeSpentSec,
          totalDurationSec: attempt.totalDurationSec,
          answers: attempt.answers,
          subjectStats: attempt.subjectStats,
          status: 'completed',
          createdAt: serverTimestamp(),
        });
      }

      // Also mirror into ntetLeaderboardEntries so student ranks and Super Admin analytics update live
      try {
        const lbRef = doc(db, 'ntetLeaderboardEntries', safeAttemptId);
        const lbSnap = await getDoc(lbRef);
        if (!lbSnap.exists()) {
          const safeMax = Math.max(1, Math.min(3000, Number(attempt.maxScore) || 100));
          const safeScore = Math.max(-1500, Math.min(safeMax, Number(attempt.score) || 0));
          const pct = Math.round(Math.max(0, Math.min(100, (safeScore / safeMax) * 100)) * 100) / 100;
          const safeYear =
            attempt.examYear >= 2015 && attempt.examYear <= 2040
              ? attempt.examYear
              : new Date().getFullYear();
          const safeDuration = Math.max(60, Math.min(21600, Number(attempt.totalDurationSec) || 7200));
          const safeTime = Math.max(0, Math.min(21600, Math.round(Number(attempt.timeSpentSec) || 0)));
          const cleanName = (
            studentName ||
            auth.currentUser.displayName ||
            auth.currentUser.email?.split('@')[0] ||
            'BHMS Student'
          )
            .trim()
            .slice(0, 120) || 'BHMS Student';

          await setDoc(lbRef, {
            attemptId: safeAttemptId,
            userId: uid,
            studentName: cleanName,
            testId: sanitizeDocId(attempt.testId),
            testTitle: attempt.testTitle.slice(0, 180),
            category: attempt.category,
            examYear: safeYear,
            score: safeScore,
            maxScore: safeMax,
            percentage: pct,
            correctCount: Math.max(0, Math.min(500, Math.round(attempt.correctCount))),
            incorrectCount: Math.max(0, Math.min(500, Math.round(attempt.incorrectCount))),
            unattemptedCount: Math.max(0, Math.min(500, Math.round(attempt.unattemptedCount))),
            accuracy: Math.round(Math.max(0, Math.min(100, Number(attempt.accuracy) || 0)) * 100) / 100,
            timeSpentSec: safeTime,
            totalDurationSec: safeDuration,
            status: 'completed',
            verifiedByServer: false,
            serverSig: '',
            submittedAt: serverTimestamp(),
          });
        }
      } catch {
        // Non-fatal if leaderboard entry already exists or rules reject duplicate
      }

      await clearNtetSession(uid, attempt.testId);
      return { ...attempt, id: safeAttemptId };
    } catch (err) {
      // If Firestore rejects (e.g., offline), persist locally so student never loses result
      console.warn('Firestore NTET attempt save failed, backing up locally:', err);
    }
  }

  const localList = readGuestAttempts();
  if (!localList.some((item) => item.id === safeAttemptId)) {
    writeGuestAttempts([{ ...attempt, id: safeAttemptId }, ...localList]);
  }
  await clearNtetSession(uid, attempt.testId);
  return { ...attempt, id: safeAttemptId };
}

// ------------------------------------------------------------------
// Admin Question Paper Extraction Helpers (Extraction Only - Never Shown to Students)
// ------------------------------------------------------------------

export function parseNtetMcqTextDeterministic(rawText: string, defaultSubject = 'Teaching & Training Methods'): {
  questions: NtetQuestion[];
  duplicatesRemoved: number;
} {
  const text = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!text) return { questions: [], duplicatesRemoved: 0 };

  // Split by numbered question blocks like "1. ", "Q1. ", "Q.1 ", "12) "
  const blocks = text.split(/(?=(?:^|\n)\s*(?:Q\.?\s*)?\d{1,3}[.)]\s+)/g);
  const questions: NtetQuestion[] = [];
  const seen = new Set<string>();
  let duplicatesRemoved = 0;

  for (const rawBlock of blocks) {
    const block = rawBlock.trim();
    if (!block) continue;
    if (!/^(?:Q\.?\s*)?\d{1,3}[.)]\s+/i.test(block)) continue;

    const withoutNum = block.replace(/^(?:Q\.?\s*)?\d{1,3}[.)]\s+/i, '');

    // Extract optional Explanation and Answer lines
    let working = withoutNum;
    let explanation = '';
    const expMatch = working.match(/(?:^|\n)\s*Explanation\s*[:\-]\s*([\s\S]+)$/i);
    if (expMatch) {
      explanation = expMatch[1].trim();
      working = working.slice(0, expMatch.index).trim();
    }

    let correctIndex = -1;
    const ansMatch = working.match(
      /(?:^|\n)\s*(?:Answer|Ans|Correct\s*Answer)\s*[:\-]\s*\(?([a-dA-D])\)?[^\n]*/i
    );
    if (ansMatch) {
      const letter = ansMatch[1].toUpperCase();
      correctIndex = ['A', 'B', 'C', 'D'].indexOf(letter);
      working = working.slice(0, ansMatch.index).trim();
    }

    // Extract options A, B, C, D
    const optRegex =
      /(?:^|\n|\s)\(?([aA])\)[.\s]+([\s\S]*?)(?=(?:\n|\s)\(?[bB]\)[.\s]+)(?:\n|\s)\(?([bB])\)[.\s]+([\s\S]*?)(?=(?:\n|\s)\(?[cC]\)[.\s]+)(?:\n|\s)\(?([cC])\)[.\s]+([\s\S]*?)(?=(?:\n|\s)\(?[dD]\)[.\s]+)(?:\n|\s)\(?([dD])\)[.\s]+([\s\S]*)$/;
    const dotOptRegex =
      /(?:^|\n)\s*([aA])\.\s+([\s\S]*?)(?=\n\s*[bB]\.\s+)\n\s*([bB])\.\s+([\s\S]*?)(?=\n\s*[cC]\.\s+)\n\s*([cC])\.\s+([\s\S]*?)(?=\n\s*[dD]\.\s+)\n\s*([dD])\.\s+([\s\S]*)$/;

    const match = working.match(optRegex) || working.match(dotOptRegex);
    if (!match || match.index === undefined) continue;

    const prompt = working.slice(0, match.index).trim();
    const optA = match[2].replace(/\s+/g, ' ').trim();
    const optB = match[4].replace(/\s+/g, ' ').trim();
    const optC = match[6].replace(/\s+/g, ' ').trim();
    const optD = match[8].replace(/\s+/g, ' ').trim();

    if (!prompt || !optA || !optB || !optC || !optD) continue;

    const norm = prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (seen.has(norm)) {
      duplicatesRemoved += 1;
      continue;
    }
    seen.add(norm);

    const qNum = questions.length + 1;
    questions.push({
      id: `ntet_parsed_${Date.now()}_${String(qNum).padStart(3, '0')}`,
      questionNumber: qNum,
      subject: defaultSubject,
      prompt,
      options: [optA, optB, optC, optD],
      correctIndex,
      explanation,
      verified: false,
    });
  }

  return { questions, duplicatesRemoved };
}

export async function extractNtetPaperViaServer(params: {
  fileName: string;
  fileType: 'pdf' | 'docx' | 'text';
  fileBase64?: string;
  rawText?: string;
}): Promise<{
  questions: NtetQuestion[];
  duplicatesRemoved: number;
  notes?: string;
}> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Please sign in with an administrator account to extract question papers.');
  }

  const res = await fetch('/api/ntet/extract-paper', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(params),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to extract questions from the uploaded paper.');
  }

  return {
    questions: Array.isArray(data.questions) ? data.questions : [],
    duplicatesRemoved: Number(data.duplicatesRemoved) || 0,
    notes: typeof data.notes === 'string' ? data.notes : undefined,
  };
}
