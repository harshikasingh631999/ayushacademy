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
import { db, handleFirestoreError, OperationType, sanitizeDocId } from './firebase';
import type {
  AiapgetPaper,
  ApprovalStatus,
  AuditLog,
  AyushStream,
  ClinicalCase,
  CurriculumNode,
  DoubtTicket,
  QuestionItem,
  StudentProgressItem,
  StudyNote,
  TestAttempt,
  TestDefinition,
  UniversityPyqPaper,
  UserProfile,
  UserRole,
} from '../types/academy';
import {
  INITIAL_AIAPGET_PAPERS,
  INITIAL_CLINICAL_CASES,
  INITIAL_CURRICULUM_NODES,
  INITIAL_NOTES,
  INITIAL_QUESTIONS,
  INITIAL_STREAMS,
  INITIAL_TESTS,
} from '../data/seedCatalog';

const BOOTSTRAPPED_ADMIN_EMAIL = 'harshikasingh631999@gmail.com';

export async function getOrCreateUserProfile(authUser: {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified?: boolean;
}): Promise<UserProfile> {
  const path = `users/${authUser.uid}`;
  try {
    const ref = doc(db, 'users', authUser.uid);
    const snap = await getDoc(ref);
    const isBootstrappedSuperAdmin =
      authUser.emailVerified === true &&
      (authUser.email || '').trim().toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;

    if (snap.exists()) {
      const existing = snap.data() as UserProfile;
      if (isBootstrappedSuperAdmin && existing.role !== 'super_admin') {
        try {
          await updateDoc(ref, {
            role: 'super_admin',
            accountStatus: 'active',
            onboardingCompleted: true,
            profYear: 'faculty',
            profileCompletionPct: 100,
            updatedAt: serverTimestamp(),
          });
          return {
            ...existing,
            role: 'super_admin',
            accountStatus: 'active',
            onboardingCompleted: true,
            profYear: 'faculty',
            profileCompletionPct: 100,
          };
        } catch {
          // Non-fatal; return existing profile if rules/network skip elevation write
        }
      }
      return existing;
    }

    const email = (authUser.email || 'student@ayushuniverse.edu').slice(0, 160);
    const cleanName = (authUser.displayName || '').trim();
    const assignedRole: UserRole = isBootstrappedSuperAdmin ? 'super_admin' : 'student';

    const newProfile: UserProfile = {
      uid: authUser.uid,
      fullName: (
        cleanName || (isBootstrappedSuperAdmin ? 'Dr. Harshika Singh' : 'BHMS Student')
      ).slice(0, 120),
      email,
      mobile: '',
      profYear: isBootstrappedSuperAdmin ? 'faculty' : 'first_prof',
      college: '',
      session: '2026-2027',
      role: assignedRole,
      accountStatus: 'active',
      statusReason: '',
      statusUpdatedBy: '',
      studyStreak: 1,
      onboardingCompleted: isBootstrappedSuperAdmin,
      course: 'BHMS',
      academicStatus: isBootstrappedSuperAdmin ? 'other' : 'first_prof',
      admissionYear: '',
      expectedCompletionYear: '',
      learningGoals: [],
      goalTrack: 'curriculum_only',
      aiapgetTargetYear: '',
      aiapgetPrepLevel: '',
      aiapgetPreferredMode: '',
      profileCompletionPct: isBootstrappedSuperAdmin ? 100 : 25,
    };

    await setDoc(ref, {
      ...newProfile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return newProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'fullName'
      | 'mobile'
      | 'profYear'
      | 'college'
      | 'session'
      | 'studyStreak'
      | 'onboardingCompleted'
      | 'course'
      | 'academicStatus'
      | 'admissionYear'
      | 'expectedCompletionYear'
      | 'learningGoals'
      | 'goalTrack'
      | 'aiapgetTargetYear'
      | 'aiapgetPrepLevel'
      | 'aiapgetPreferredMode'
      | 'profileCompletionPct'
    >
  >
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const ref = doc(db, 'users', uid);
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.fullName !== undefined) payload.fullName = updates.fullName.trim().slice(0, 120) || 'Student';
    if (updates.mobile !== undefined) payload.mobile = updates.mobile.trim().slice(0, 20);
    if (updates.profYear !== undefined) payload.profYear = updates.profYear;
    if (updates.college !== undefined) payload.college = updates.college.trim().slice(0, 160);
    if (updates.session !== undefined) payload.session = updates.session.trim().slice(0, 40);
    if (updates.studyStreak !== undefined) payload.studyStreak = Math.max(0, Math.min(5000, updates.studyStreak));
    if (updates.onboardingCompleted !== undefined) payload.onboardingCompleted = updates.onboardingCompleted;
    if (updates.course !== undefined) payload.course = updates.course;
    if (updates.academicStatus !== undefined) payload.academicStatus = updates.academicStatus;
    if (updates.admissionYear !== undefined) payload.admissionYear = updates.admissionYear.trim().slice(0, 10);
    if (updates.expectedCompletionYear !== undefined) {
      payload.expectedCompletionYear = updates.expectedCompletionYear.trim().slice(0, 10);
    }
    if (updates.learningGoals !== undefined) {
      payload.learningGoals = Array.from(new Set(updates.learningGoals.map((g) => g.trim().slice(0, 60)).filter(Boolean))).slice(0, 20);
    }
    if (updates.goalTrack !== undefined) payload.goalTrack = updates.goalTrack;
    if (updates.aiapgetTargetYear !== undefined) payload.aiapgetTargetYear = updates.aiapgetTargetYear.trim().slice(0, 10);
    if (updates.aiapgetPrepLevel !== undefined) payload.aiapgetPrepLevel = updates.aiapgetPrepLevel;
    if (updates.aiapgetPreferredMode !== undefined) payload.aiapgetPreferredMode = updates.aiapgetPreferredMode;
    if (updates.profileCompletionPct !== undefined) {
      payload.profileCompletionPct = Math.max(0, Math.min(100, Math.round(updates.profileCompletionPct)));
    }

    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateUserRoleByAdmin(targetUid: string, role: UserRole): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listAllUsersAdmin(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const snap = await getDocs(query(collection(db, path), limit(500)));
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ---------------------------------------------------------------------------
// Catalog Queries (Published for Public/Students, All for Faculty/Admin)
// ---------------------------------------------------------------------------

export async function fetchStreams(includeInactive: boolean): Promise<AyushStream[]> {
  const path = 'ayushStreams';
  try {
    const q = includeInactive
      ? query(collection(db, path), limit(20))
      : query(collection(db, path), where('active', '==', true), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AyushStream, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function toggleAyushStream(stream: AyushStream, nextActive: boolean): Promise<void> {
  const id = sanitizeDocId(stream.id);
  const path = `ayushStreams/${id}`;
  try {
    await setDoc(
      doc(db, 'ayushStreams', id),
      {
        code: stream.code.slice(0, 24),
        name: stream.name.slice(0, 80),
        description: stream.description.slice(0, 500),
        active: nextActive,
        updatedAt: serverTimestamp(),
      },
      { merge: false }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCurriculumNodes(includeDrafts: boolean): Promise<CurriculumNode[]> {
  const path = 'curriculumNodes';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(300))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(300));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CurriculumNode, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchNotes(includeDrafts: boolean): Promise<StudyNote[]> {
  const path = 'notes';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(120))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(120));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudyNote, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchQuestions(includeDrafts: boolean): Promise<QuestionItem[]> {
  const path = 'questions';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(600))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(600));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<QuestionItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAiapgetPapers(includeDrafts: boolean): Promise<AiapgetPaper[]> {
  const path = 'aiapgetPapers';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(60))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AiapgetPaper, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchUniversityPyqPapers(includeDrafts: boolean): Promise<UniversityPyqPaper[]> {
  const path = 'universityPyqPapers';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(400))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(400));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UniversityPyqPaper, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchTests(includeDrafts: boolean): Promise<TestDefinition[]> {
  const path = 'tests';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(80))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestDefinition, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchClinicalCases(includeDrafts: boolean): Promise<ClinicalCase[]> {
  const path = 'clinicalCases';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(60))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClinicalCase, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// ---------------------------------------------------------------------------
// Student Private Progress & Test Attempts
// ---------------------------------------------------------------------------

export async function fetchStudentProgress(uid: string): Promise<StudentProgressItem[]> {
  const path = `users/${uid}/progress`;
  try {
    const q = query(collection(db, 'users', uid, 'progress'), where('ownerId', '==', uid), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<StudentProgressItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertStudentProgress(
  uid: string,
  item: Omit<StudentProgressItem, 'ownerId' | 'updatedAt'>
): Promise<void> {
  const docId = sanitizeDocId(item.id);
  const path = `users/${uid}/progress/${docId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'progress', docId), {
      ownerId: uid,
      itemType: item.itemType,
      refId: item.refId.slice(0, 128),
      subjectCode: item.subjectCode.slice(0, 40),
      status: item.status,
      bookmarked: Boolean(item.bookmarked),
      incorrectCount: Math.max(0, Math.min(1000, Number(item.incorrectCount) || 0)),
      title: item.title.slice(0, 200),
      body: item.body.slice(0, 1500),
      dueDate: item.dueDate.slice(0, 40),
      cadence: item.cadence,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteStudentProgressItem(uid: string, itemId: string): Promise<void> {
  const docId = sanitizeDocId(itemId);
  const path = `users/${uid}/progress/${docId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'progress', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchStudentTestAttempts(uid: string): Promise<TestAttempt[]> {
  const path = `users/${uid}/testAttempts`;
  try {
    const q = query(collection(db, 'users', uid, 'testAttempts'), where('ownerId', '==', uid), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestAttempt, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTestAttempt(
  uid: string,
  attempt: Omit<TestAttempt, 'id' | 'ownerId' | 'status' | 'createdAt'>
): Promise<string> {
  const attemptId = sanitizeDocId(`att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `users/${uid}/testAttempts/${attemptId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'testAttempts', attemptId), {
      ownerId: uid,
      testId: attempt.testId.slice(0, 128),
      testTitle: attempt.testTitle.slice(0, 200),
      examTrack: attempt.examTrack,
      score: Number(attempt.score),
      maxScore: Number(attempt.maxScore),
      accuracy: Math.max(0, Math.min(100, Number(attempt.accuracy))),
      correctCount: Math.max(0, Number(attempt.correctCount)),
      incorrectCount: Math.max(0, Number(attempt.incorrectCount)),
      unansweredCount: Math.max(0, Number(attempt.unansweredCount)),
      timeSpentSec: Math.max(0, Math.min(28800, Number(attempt.timeSpentSec))),
      incorrectQuestionIds: attempt.incorrectQuestionIds.slice(0, 200).map((x) => x.slice(0, 128)),
      status: 'completed',
      createdAt: serverTimestamp(),
    });
    return attemptId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------------------------------------------------------------------------
// Doubts & MCQ Error Reports
// ---------------------------------------------------------------------------

export async function fetchDoubts(uid: string, isFacultyOrAdmin: boolean): Promise<DoubtTicket[]> {
  const path = 'doubts';
  try {
    const q = isFacultyOrAdmin
      ? query(collection(db, path), limit(100))
      : query(collection(db, path), where('studentUid', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DoubtTicket, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createDoubtTicket(
  uid: string,
  studentName: string,
  input: {
    subjectCode: string;
    topic: string;
    questionRefId?: string;
    kind: 'academic_doubt' | 'error_report';
    title: string;
    body: string;
  }
): Promise<string> {
  const doubtId = sanitizeDocId(`doubt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `doubts/${doubtId}`;
  try {
    await setDoc(doc(db, 'doubts', doubtId), {
      studentUid: uid,
      studentName: studentName.slice(0, 120) || 'Student',
      subjectCode: input.subjectCode.slice(0, 40),
      topic: input.topic.slice(0, 160),
      questionRefId: (input.questionRefId || '').slice(0, 128),
      kind: input.kind,
      title: input.title.trim().slice(0, 200),
      body: input.body.trim().slice(0, 2000),
      status: 'open',
      facultyReply: '',
      repliedByName: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return doubtId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function replyToDoubt(
  doubtId: string,
  replyText: string,
  repliedByName: string,
  status: 'answered' | 'resolved' = 'answered'
): Promise<void> {
  const id = sanitizeDocId(doubtId);
  const path = `doubts/${id}`;
  try {
    await updateDoc(doc(db, 'doubts', id), {
      facultyReply: replyText.trim().slice(0, 2500),
      repliedByName: repliedByName.slice(0, 120),
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function markDoubtResolvedByStudent(doubtId: string): Promise<void> {
  const id = sanitizeDocId(doubtId);
  const path = `doubts/${id}`;
  try {
    await updateDoc(doc(db, 'doubts', id), {
      status: 'resolved',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ---------------------------------------------------------------------------
// Faculty & Admin Content Authoring + 4-Stage Approval Workflow + Audit Logs
// ---------------------------------------------------------------------------

export async function logAuditEvent(
  actor: { uid: string; email: string },
  action: string,
  targetCollection: string,
  targetId: string,
  summary: string
): Promise<void> {
  const logId = sanitizeDocId(`log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `auditLogs/${logId}`;
  try {
    await setDoc(doc(db, 'auditLogs', logId), {
      actorUid: actor.uid,
      actorEmail: actor.email.slice(0, 160),
      action: action.slice(0, 80),
      targetCollection: targetCollection.slice(0, 80),
      targetId: targetId.slice(0, 128),
      summary: summary.slice(0, 400),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAuditLogs(): Promise<AuditLog[]> {
  const path = 'auditLogs';
  try {
    const snap = await getDocs(query(collection(db, path), limit(80)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLog, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createNoteDocument(
  author: { uid: string; fullName: string; email: string },
  note: Omit<StudyNote, 'id' | 'authorUid' | 'authorName' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(`note_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `notes/${id}`;
  try {
    await setDoc(doc(db, 'notes', id), {
      streamId: sanitizeDocId(note.streamId || 'homoeopathy'),
      profYear: note.profYear,
      subjectCode: note.subjectCode.slice(0, 40),
      subjectName: note.subjectName.slice(0, 160),
      unit: note.unit.slice(0, 160),
      chapter: note.chapter.slice(0, 160),
      topic: note.topic.slice(0, 200),
      competencyCode: note.competencyCode.slice(0, 60),
      title: note.title.trim().slice(0, 200),
      category: note.category,
      format: note.format,
      accessTier: note.accessTier,
      summary: note.summary.trim().slice(0, 500),
      content: note.content.trim().slice(0, 25000),
      handwrittenRef: note.handwrittenRef.trim().slice(0, 500),
      bibliography: note.bibliography.trim().slice(0, 1000),
      version: note.version.trim().slice(0, 30) || 'v1.0',
      allowPrint: Boolean(note.allowPrint),
      approvalStatus: note.approvalStatus,
      authorUid: author.uid,
      authorName: author.fullName.slice(0, 120),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await logAuditEvent(author, 'CREATE_NOTE', 'notes', id, `Created note "${note.title.slice(0, 80)}" (${note.approvalStatus})`);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createQuestionDocument(
  author: { uid: string; email: string },
  q: Omit<QuestionItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(`q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `questions/${id}`;
  try {
    await setDoc(doc(db, 'questions', id), {
      streamId: sanitizeDocId(q.streamId || 'homoeopathy'),
      examTrack: q.examTrack,
      profYear: q.profYear,
      subjectCode: q.subjectCode.slice(0, 40),
      subjectName: q.subjectName.slice(0, 160),
      unit: q.unit.slice(0, 160) || 'General',
      chapter: q.chapter.slice(0, 160) || 'General',
      topic: q.topic.slice(0, 200) || 'General',
      competencyCode: q.competencyCode.slice(0, 60),
      questionFormat: q.questionFormat,
      sourceType: q.sourceType,
      examName: q.examName.slice(0, 120),
      pyqYear: Number(q.pyqYear) || 0,
      difficulty: q.difficulty,
      prompt: q.prompt.trim().slice(0, 2000),
      options: q.options.slice(0, 4).map((o) => o.trim().slice(0, 400)),
      correctIndex: Number(q.correctIndex),
      modelAnswer: q.modelAnswer.trim().slice(0, 4000),
      explanation: q.explanation.trim().slice(0, 3000),
      reference: q.reference.trim().slice(0, 400),
      approvalStatus: q.approvalStatus,
      authorUid: author.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await logAuditEvent(author, 'CREATE_QUESTION', 'questions', id, `Added ${q.questionFormat} in ${q.subjectCode} (${q.approvalStatus})`);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createCurriculumNodeDocument(
  author: { uid: string; email: string },
  node: Omit<CurriculumNode, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(`cbdc_${node.competencyCode}_${Date.now().toString(36)}`);
  const path = `curriculumNodes/${id}`;
  try {
    await setDoc(doc(db, 'curriculumNodes', id), {
      streamId: sanitizeDocId(node.streamId || 'homoeopathy'),
      profYear: node.profYear,
      subjectCode: node.subjectCode.slice(0, 40),
      subjectName: node.subjectName.slice(0, 160),
      unit: node.unit.slice(0, 160),
      chapter: node.chapter.slice(0, 160),
      topic: node.topic.slice(0, 200),
      competencyCode: node.competencyCode.slice(0, 60),
      description: node.description.slice(0, 1200),
      learningObjectives: node.learningObjectives.slice(0, 10).map((s) => s.slice(0, 450)),
      expectedOutcomes: node.expectedOutcomes.slice(0, 800),
      millerLevel: node.millerLevel,
      tlMethods: node.tlMethods.slice(0, 400),
      assessmentMethods: node.assessmentMethods.slice(0, 400),
      curriculumVersion: node.curriculumVersion.slice(0, 80),
      approvalStatus: node.approvalStatus,
      authorUid: author.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await logAuditEvent(author, 'CREATE_COMPETENCY', 'curriculumNodes', id, `Added CBDC node ${node.competencyCode}`);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateNoteDocument(
  actor: { uid: string; email: string },
  noteId: string,
  updates: Partial<
    Pick<
      StudyNote,
      | 'title'
      | 'subjectCode'
      | 'subjectName'
      | 'profYear'
      | 'unit'
      | 'chapter'
      | 'topic'
      | 'category'
      | 'summary'
      | 'content'
      | 'bibliography'
      | 'approvalStatus'
    >
  >
): Promise<void> {
  const id = sanitizeDocId(noteId);
  const path = `notes/${id}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.title !== undefined) payload.title = updates.title.trim().slice(0, 200);
    if (updates.subjectCode !== undefined) payload.subjectCode = updates.subjectCode.slice(0, 40);
    if (updates.subjectName !== undefined) payload.subjectName = updates.subjectName.slice(0, 160);
    if (updates.profYear !== undefined) payload.profYear = updates.profYear;
    if (updates.unit !== undefined) payload.unit = updates.unit.trim().slice(0, 160);
    if (updates.chapter !== undefined) payload.chapter = updates.chapter.trim().slice(0, 160);
    if (updates.topic !== undefined) payload.topic = updates.topic.trim().slice(0, 200);
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.summary !== undefined) payload.summary = updates.summary.trim().slice(0, 500);
    if (updates.content !== undefined) payload.content = updates.content.trim().slice(0, 25000);
    if (updates.bibliography !== undefined) payload.bibliography = updates.bibliography.trim().slice(0, 1000);
    if (updates.approvalStatus !== undefined) payload.approvalStatus = updates.approvalStatus;
    await updateDoc(doc(db, 'notes', id), payload);
    await logAuditEvent(actor, 'UPDATE_NOTE', 'notes', id, `Updated study note ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteNoteDocument(
  actor: { uid: string; email: string },
  noteId: string
): Promise<void> {
  const id = sanitizeDocId(noteId);
  const path = `notes/${id}`;
  try {
    await deleteDoc(doc(db, 'notes', id));
    await logAuditEvent(actor, 'DELETE_NOTE', 'notes', id, `Deleted study note ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteQuestionDocument(
  actor: { uid: string; email: string },
  questionId: string
): Promise<void> {
  const id = sanitizeDocId(questionId);
  const path = `questions/${id}`;
  try {
    await deleteDoc(doc(db, 'questions', id));
    await logAuditEvent(actor, 'DELETE_QUESTION', 'questions', id, `Deleted MCQ/question ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteCurriculumNodeDocument(
  actor: { uid: string; email: string },
  nodeId: string
): Promise<void> {
  const id = sanitizeDocId(nodeId);
  const path = `curriculumNodes/${id}`;
  try {
    await deleteDoc(doc(db, 'curriculumNodes', id));
    await logAuditEvent(actor, 'DELETE_COMPETENCY', 'curriculumNodes', id, `Deleted CBDC node ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createTestDocument(
  author: { uid: string; email: string },
  test: Omit<TestDefinition, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(`test_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `tests/${id}`;
  try {
    await setDoc(doc(db, 'tests', id), {
      streamId: sanitizeDocId(test.streamId || 'homoeopathy'),
      title: test.title.trim().slice(0, 200),
      category: test.category,
      examTrack: test.examTrack,
      profYear: test.profYear,
      subjectCode: test.subjectCode.slice(0, 40),
      durationMins: Math.max(1, Math.min(300, Number(test.durationMins))),
      positiveMarks: Math.max(0, Math.min(20, Number(test.positiveMarks))),
      negativeMarks: Math.max(0, Math.min(10, Number(test.negativeMarks))),
      randomize: Boolean(test.randomize),
      questionIds: test.questionIds.slice(0, 200),
      description: test.description.trim().slice(0, 800),
      approvalStatus: test.approvalStatus,
      authorUid: author.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await logAuditEvent(author, 'CREATE_TEST', 'tests', id, `Created test "${test.title.slice(0, 80)}"`);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateContentApprovalStatus(
  actor: { uid: string; email: string },
  collectionName: 'curriculumNodes' | 'notes' | 'questions' | 'tests' | 'clinicalCases' | 'aiapgetPapers',
  docId: string,
  nextStatus: ApprovalStatus
): Promise<void> {
  const id = sanitizeDocId(docId);
  const path = `${collectionName}/${id}`;
  try {
    await updateDoc(doc(db, collectionName, id), {
      approvalStatus: nextStatus,
      updatedAt: serverTimestamp(),
    });
    await logAuditEvent(actor, `SET_STATUS_${nextStatus.toUpperCase()}`, collectionName, id, `Updated ${collectionName}/${id} to ${nextStatus}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertAiapgetPaper(
  actor: { uid: string; email: string },
  paper: Omit<AiapgetPaper, 'authorUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(paper.id || `aiapget_${paper.year}`);
  const path = `aiapgetPapers/${id}`;
  try {
    const ref = doc(db, 'aiapgetPapers', id);
    const snap = await getDoc(ref);
    const baseFields = {
      year: Math.max(2015, Math.min(2035, Math.round(Number(paper.year) || 2024))),
      title: paper.title.trim().slice(0, 200),
      examBody: paper.examBody.trim().slice(0, 120) || 'National Testing Agency (NTA)',
      sourceLabel: paper.sourceLabel.trim().slice(0, 160),
      sourceUrl: paper.sourceUrl.trim().slice(0, 500),
      pdfUrl: paper.pdfUrl.trim().slice(0, 500),
      pdfFileName: paper.pdfFileName.trim().slice(0, 160),
      totalQuestions: Math.max(0, Math.min(250, Math.round(Number(paper.totalQuestions) || 120))),
      durationMins: Math.max(15, Math.min(300, Math.round(Number(paper.durationMins) || 120))),
      paperStatus: paper.paperStatus,
      answerKeyStatus: paper.answerKeyStatus,
      verificationNotes: paper.verificationNotes.trim().slice(0, 1000),
      approvalStatus: paper.approvalStatus,
      updatedAt: serverTimestamp(),
    };

    if (snap.exists()) {
      await updateDoc(ref, baseFields);
      await logAuditEvent(actor, 'UPDATE_AIAPGET_PAPER', 'aiapgetPapers', id, `Updated AIAPGET ${baseFields.year} paper (${baseFields.paperStatus}, key: ${baseFields.answerKeyStatus})`);
    } else {
      await setDoc(ref, {
        streamId: sanitizeDocId(paper.streamId || 'homoeopathy'),
        ...baseFields,
        authorUid: actor.uid,
        createdAt: serverTimestamp(),
      });
      await logAuditEvent(actor, 'CREATE_AIAPGET_PAPER', 'aiapgetPapers', id, `Created AIAPGET ${baseFields.year} paper record`);
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAiapgetPaper(
  actor: { uid: string; email: string },
  paperId: string
): Promise<void> {
  const id = sanitizeDocId(paperId);
  const path = `aiapgetPapers/${id}`;
  try {
    await deleteDoc(doc(db, 'aiapgetPapers', id));
    await logAuditEvent(actor, 'DELETE_AIAPGET_PAPER', 'aiapgetPapers', id, `Deleted AIAPGET paper ${id}`);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createUniversityPyqPaper(
  actor: { uid: string; email: string },
  paper: Omit<UniversityPyqPaper, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = sanitizeDocId(
    `uni_${paper.profYear}_${paper.examYear}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
  );
  const path = `universityPyqPapers/${id}`;
  try {
    const payload = {
      streamId: sanitizeDocId(paper.streamId || 'homoeopathy'),
      course: paper.course || 'BHMS',
      profYear: paper.profYear,
      universityName: paper.universityName.trim().slice(0, 160),
      examYear: Math.max(1990, Math.min(2035, Math.round(Number(paper.examYear)))),
      examType: paper.examType || 'Regular',
      paperNumber: (paper.paperNumber || '').trim().slice(0, 40),
      subjectCode: paper.subjectCode.trim().slice(0, 40),
      subjectName: paper.subjectName.trim().slice(0, 160),
      title: paper.title.trim().slice(0, 220),
      pdfUrl: paper.pdfUrl.trim().slice(0, 500),
      pdfFileName: paper.pdfFileName.trim().slice(0, 200),
      fileSizeBytes: Math.max(0, Math.min(20000000, Math.round(Number(paper.fileSizeBytes) || 0))),
      notes: (paper.notes || '').trim().slice(0, 500),
      approvalStatus: paper.approvalStatus,
      authorUid: actor.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'universityPyqPapers', id), payload);
    await logAuditEvent(
      actor,
      'UPLOAD_UNIVERSITY_PYQ',
      'universityPyqPapers',
      id,
      `Uploaded ${payload.universityName} ${payload.examYear} ${payload.subjectName} (${payload.profYear})`
    );
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUniversityPyqPaper(
  actor: { uid: string; email: string },
  paperId: string,
  updates: Partial<
    Pick<
      UniversityPyqPaper,
      | 'profYear'
      | 'universityName'
      | 'examYear'
      | 'examType'
      | 'paperNumber'
      | 'subjectCode'
      | 'subjectName'
      | 'title'
      | 'pdfUrl'
      | 'pdfFileName'
      | 'fileSizeBytes'
      | 'notes'
      | 'approvalStatus'
    >
  >
): Promise<void> {
  const id = sanitizeDocId(paperId);
  const path = `universityPyqPapers/${id}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.profYear !== undefined) payload.profYear = updates.profYear;
    if (updates.universityName !== undefined) payload.universityName = updates.universityName.trim().slice(0, 160);
    if (updates.examYear !== undefined) {
      payload.examYear = Math.max(1990, Math.min(2035, Math.round(Number(updates.examYear))));
    }
    if (updates.examType !== undefined) payload.examType = updates.examType;
    if (updates.paperNumber !== undefined) payload.paperNumber = updates.paperNumber.trim().slice(0, 40);
    if (updates.subjectCode !== undefined) payload.subjectCode = updates.subjectCode.trim().slice(0, 40);
    if (updates.subjectName !== undefined) payload.subjectName = updates.subjectName.trim().slice(0, 160);
    if (updates.title !== undefined) payload.title = updates.title.trim().slice(0, 220);
    if (updates.pdfUrl !== undefined) payload.pdfUrl = updates.pdfUrl.trim().slice(0, 500);
    if (updates.pdfFileName !== undefined) payload.pdfFileName = updates.pdfFileName.trim().slice(0, 200);
    if (updates.fileSizeBytes !== undefined) {
      payload.fileSizeBytes = Math.max(0, Math.min(20000000, Math.round(Number(updates.fileSizeBytes) || 0)));
    }
    if (updates.notes !== undefined) payload.notes = updates.notes.trim().slice(0, 500);
    if (updates.approvalStatus !== undefined) payload.approvalStatus = updates.approvalStatus;

    await updateDoc(doc(db, 'universityPyqPapers', id), payload);
    await logAuditEvent(
      actor,
      'UPDATE_UNIVERSITY_PYQ',
      'universityPyqPapers',
      id,
      `Updated university exam paper ${id}`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteUniversityPyqPaper(
  actor: { uid: string; email: string },
  paperId: string
): Promise<void> {
  const id = sanitizeDocId(paperId);
  const path = `universityPyqPapers/${id}`;
  try {
    await deleteDoc(doc(db, 'universityPyqPapers', id));
    await logAuditEvent(
      actor,
      'DELETE_UNIVERSITY_PYQ',
      'universityPyqPapers',
      id,
      `Deleted university exam paper ${id}`
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateQuestionDocument(
  actor: { uid: string; email: string },
  questionId: string,
  updates: Partial<
    Pick<
      QuestionItem,
      | 'subjectCode'
      | 'subjectName'
      | 'topic'
      | 'sourceType'
      | 'difficulty'
      | 'prompt'
      | 'options'
      | 'correctIndex'
      | 'explanation'
      | 'reference'
      | 'approvalStatus'
    >
  >
): Promise<void> {
  const id = sanitizeDocId(questionId);
  const path = `questions/${id}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.subjectCode !== undefined) payload.subjectCode = updates.subjectCode.slice(0, 40);
    if (updates.subjectName !== undefined) payload.subjectName = updates.subjectName.slice(0, 160);
    if (updates.topic !== undefined) payload.topic = updates.topic.trim().slice(0, 200) || 'General';
    if (updates.sourceType !== undefined) payload.sourceType = updates.sourceType;
    if (updates.difficulty !== undefined) payload.difficulty = updates.difficulty;
    if (updates.prompt !== undefined) payload.prompt = updates.prompt.trim().slice(0, 2000);
    if (updates.options !== undefined) payload.options = updates.options.slice(0, 4).map((o) => o.trim().slice(0, 480));
    if (updates.correctIndex !== undefined) {
      payload.correctIndex = Math.max(-1, Math.min(3, Math.round(Number(updates.correctIndex))));
    }
    if (updates.explanation !== undefined) {
      const exp = updates.explanation.trim().slice(0, 3000);
      payload.explanation = exp.length >= 5 ? exp : 'Answer verification pending official NTA final answer key review.';
    }
    if (updates.reference !== undefined) {
      const ref = updates.reference.trim().slice(0, 400);
      payload.reference = ref.length >= 2 ? ref : 'NTA AIAPGET Official Paper';
    }
    if (updates.approvalStatus !== undefined) payload.approvalStatus = updates.approvalStatus;

    await updateDoc(doc(db, 'questions', id), payload);
    await logAuditEvent(actor, 'UPDATE_QUESTION', 'questions', id, `Updated question ${id} verification/details`);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function bulkCreateAiapgetQuestions(
  author: { uid: string; email: string },
  year: number,
  items: Array<Omit<QuestionItem, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'>>
): Promise<number> {
  const path = `questions/aiapget_${year}_batch`;
  try {
    let savedCount = 0;
    const chunkSize = 40;
    for (let i = 0; i < items.length; i += chunkSize) {
      const slice = items.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (let j = 0; j < slice.length; j++) {
        const q = slice[j];
        const id = sanitizeDocId(`aiapget_${year}_q${i + j + 1}_${Date.now().toString(36)}_${j}`);
        const safeExplanation =
          q.explanation.trim().length >= 5
            ? q.explanation.trim().slice(0, 3000)
            : 'Answer key and detailed explanation pending official NTA final answer key verification.';
        const safeRef =
          q.reference.trim().length >= 2
            ? q.reference.trim().slice(0, 400)
            : `AIAPGET ${year} Homoeopathy Question Paper`;

        batch.set(doc(db, 'questions', id), {
          streamId: sanitizeDocId(q.streamId || 'homoeopathy'),
          examTrack: 'aiapget',
          profYear: 'aiapget',
          subjectCode: q.subjectCode.slice(0, 40),
          subjectName: q.subjectName.slice(0, 160),
          unit: (q.unit || `AIAPGET ${year} Homoeopathy`).slice(0, 160),
          chapter: (q.chapter || `AIAPGET ${year}`).slice(0, 160),
          topic: (q.topic || `AIAPGET ${year} Question`).slice(0, 200),
          competencyCode: (q.competencyCode || q.subjectCode).slice(0, 60),
          questionFormat: 'mcq',
          sourceType: q.sourceType,
          examName: (q.examName || `AIAPGET ${year} Homoeopathy`).slice(0, 120),
          pyqYear: Math.max(2015, Math.min(2035, Math.round(year))),
          difficulty: q.difficulty || 'Moderate',
          prompt: q.prompt.trim().slice(0, 2000),
          options: q.options.slice(0, 4).map((o) => o.trim().slice(0, 480)),
          correctIndex: Math.max(-1, Math.min(3, Math.round(Number(q.correctIndex)))),
          modelAnswer: '',
          explanation: safeExplanation,
          reference: safeRef,
          approvalStatus: q.approvalStatus,
          authorUid: author.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        savedCount++;
      }
      await batch.commit();
    }
    await logAuditEvent(
      author,
      'BULK_IMPORT_AIAPGET_PYQ',
      'questions',
      `aiapget_${year}`,
      `Saved ${savedCount} extracted AIAPGET ${year} Homoeopathy questions`
    );
    return savedCount;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitContactInquiry(
  sender: { uid: string; name: string; email: string },
  category: 'Academic Support' | 'Content Correction' | 'Institutional Partnership' | 'Technical Issue',
  message: string
): Promise<void> {
  const id = sanitizeDocId(`msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `contactMessages/${id}`;
  try {
    await setDoc(doc(db, 'contactMessages', id), {
      senderUid: sender.uid,
      senderName: sender.name.slice(0, 120),
      senderEmail: sender.email.slice(0, 160),
      category,
      message: message.trim().slice(0, 2000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Controlled Admin Action: Sync Official Starter Catalog into Firestore (chunked batches)
export async function syncStarterCatalogToFirestore(adminActor: { uid: string; email: string }): Promise<number> {
  let count = 0;
  try {
    const ops: Array<{ col: string; id: string; data: Record<string, unknown> }> = [];

    for (const s of INITIAL_STREAMS) {
      ops.push({
        col: 'ayushStreams',
        id: sanitizeDocId(s.id),
        data: {
          code: s.code,
          name: s.name,
          description: s.description,
          active: s.active,
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const n of INITIAL_CURRICULUM_NODES) {
      ops.push({
        col: 'curriculumNodes',
        id: sanitizeDocId(n.id),
        data: {
          streamId: n.streamId,
          profYear: n.profYear,
          subjectCode: n.subjectCode,
          subjectName: n.subjectName,
          unit: n.unit,
          chapter: n.chapter,
          topic: n.topic,
          competencyCode: n.competencyCode,
          description: n.description,
          learningObjectives: n.learningObjectives,
          expectedOutcomes: n.expectedOutcomes,
          millerLevel: n.millerLevel,
          tlMethods: n.tlMethods,
          assessmentMethods: n.assessmentMethods,
          curriculumVersion: n.curriculumVersion,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const note of INITIAL_NOTES) {
      ops.push({
        col: 'notes',
        id: sanitizeDocId(note.id),
        data: {
          streamId: note.streamId,
          profYear: note.profYear,
          subjectCode: note.subjectCode,
          subjectName: note.subjectName,
          unit: note.unit,
          chapter: note.chapter,
          topic: note.topic,
          competencyCode: note.competencyCode,
          title: note.title,
          category: note.category,
          format: note.format,
          accessTier: note.accessTier,
          summary: note.summary,
          content: note.content,
          handwrittenRef: note.handwrittenRef,
          bibliography: note.bibliography,
          version: note.version,
          allowPrint: note.allowPrint,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          authorName: note.authorName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const q of INITIAL_QUESTIONS) {
      ops.push({
        col: 'questions',
        id: sanitizeDocId(q.id),
        data: {
          streamId: q.streamId,
          examTrack: q.examTrack,
          profYear: q.profYear,
          subjectCode: q.subjectCode,
          subjectName: q.subjectName,
          unit: q.unit,
          chapter: q.chapter,
          topic: q.topic,
          competencyCode: q.competencyCode,
          questionFormat: q.questionFormat,
          sourceType: q.sourceType,
          examName: q.examName,
          pyqYear: q.pyqYear,
          difficulty: q.difficulty,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          modelAnswer: q.modelAnswer,
          explanation: q.explanation,
          reference: q.reference,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const t of INITIAL_TESTS) {
      ops.push({
        col: 'tests',
        id: sanitizeDocId(t.id),
        data: {
          streamId: t.streamId,
          title: t.title,
          category: t.category,
          examTrack: t.examTrack,
          profYear: t.profYear,
          subjectCode: t.subjectCode,
          durationMins: t.durationMins,
          positiveMarks: t.positiveMarks,
          negativeMarks: t.negativeMarks,
          randomize: t.randomize,
          questionIds: t.questionIds,
          description: t.description,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const c of INITIAL_CLINICAL_CASES) {
      ops.push({
        col: 'clinicalCases',
        id: sanitizeDocId(c.id),
        data: {
          streamId: c.streamId,
          profYear: c.profYear,
          subjectCode: c.subjectCode,
          subjectName: c.subjectName,
          title: c.title,
          patientProfile: c.patientProfile,
          chiefComplaints: c.chiefComplaints,
          hpi: c.hpi,
          pastHistory: c.pastHistory,
          clinicalExam: c.clinicalExam,
          investigations: c.investigations,
          differentials: c.differentials,
          caseAnalysis: c.caseAnalysis,
          learningQuestions: c.learningQuestions,
          discussion: c.discussion,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    for (const p of INITIAL_AIAPGET_PAPERS) {
      ops.push({
        col: 'aiapgetPapers',
        id: sanitizeDocId(p.id),
        data: {
          streamId: p.streamId,
          year: p.year,
          title: p.title,
          examBody: p.examBody,
          sourceLabel: p.sourceLabel,
          sourceUrl: p.sourceUrl,
          pdfUrl: p.pdfUrl,
          pdfFileName: p.pdfFileName,
          totalQuestions: p.totalQuestions,
          durationMins: p.durationMins,
          paperStatus: p.paperStatus,
          answerKeyStatus: p.answerKeyStatus,
          verificationNotes: p.verificationNotes,
          approvalStatus: 'published',
          authorUid: adminActor.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
      });
    }

    const chunkSize = 350;
    for (let i = 0; i < ops.length; i += chunkSize) {
      const batch = writeBatch(db);
      const slice = ops.slice(i, i + chunkSize);
      for (const op of slice) {
        batch.set(doc(db, op.col, op.id), op.data);
        count++;
      }
      await batch.commit();
    }

    await logAuditEvent(
      adminActor,
      'SYNC_STARTER_CATALOG',
      'catalog',
      'starter_v2_pharmacology',
      `Synced ${count} verified NCH CBDC & starter catalog documents (including Essentials of Pharmacology) to Firestore.`
    );
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_starter_sync');
  }
}
