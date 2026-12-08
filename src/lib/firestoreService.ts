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
  UserProfile,
  UserRole,
} from '../types/academy';
import {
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
}): Promise<UserProfile> {
  const path = `users/${authUser.uid}`;
  try {
    const ref = doc(db, 'users', authUser.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const email = (authUser.email || 'student@ayushuniverse.edu').slice(0, 160);
    const role: UserRole =
      email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL ? 'super_admin' : 'student';

    const newProfile: UserProfile = {
      uid: authUser.uid,
      fullName: (authUser.displayName || 'BHMS Student').slice(0, 120),
      email,
      mobile: '',
      profYear: role === 'super_admin' ? 'faculty' : 'first_prof',
      college: '',
      session: '2026-2027',
      role,
      studyStreak: 1,
      onboardingCompleted: role === 'super_admin',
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
      'fullName' | 'mobile' | 'profYear' | 'college' | 'session' | 'studyStreak' | 'onboardingCompleted'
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
    const snap = await getDocs(query(collection(db, path), limit(100)));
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
      ? query(collection(db, path), limit(120))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(120));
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
      ? query(collection(db, path), limit(200))
      : query(collection(db, path), where('approvalStatus', '==', 'published'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<QuestionItem, 'id'>) }));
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
  collectionName: 'curriculumNodes' | 'notes' | 'questions' | 'tests' | 'clinicalCases',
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

// Controlled Admin Action: Sync Official Starter Catalog into Firestore
export async function syncStarterCatalogToFirestore(adminActor: { uid: string; email: string }): Promise<number> {
  let count = 0;
  try {
    const batch = writeBatch(db);

    for (const s of INITIAL_STREAMS) {
      batch.set(doc(db, 'ayushStreams', sanitizeDocId(s.id)), {
        code: s.code,
        name: s.name,
        description: s.description,
        active: s.active,
        updatedAt: serverTimestamp(),
      });
      count++;
    }

    for (const n of INITIAL_CURRICULUM_NODES.slice(0, 10)) {
      batch.set(doc(db, 'curriculumNodes', sanitizeDocId(n.id)), {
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
      });
      count++;
    }

    for (const note of INITIAL_NOTES) {
      batch.set(doc(db, 'notes', sanitizeDocId(note.id)), {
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
      });
      count++;
    }

    for (const q of INITIAL_QUESTIONS) {
      batch.set(doc(db, 'questions', sanitizeDocId(q.id)), {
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
      });
      count++;
    }

    for (const t of INITIAL_TESTS) {
      batch.set(doc(db, 'tests', sanitizeDocId(t.id)), {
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
      });
      count++;
    }

    for (const c of INITIAL_CLINICAL_CASES) {
      batch.set(doc(db, 'clinicalCases', sanitizeDocId(c.id)), {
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
      });
      count++;
    }

    await batch.commit();
    await logAuditEvent(adminActor, 'SYNC_STARTER_CATALOG', 'catalog', 'starter_v1', `Synced ${count} verified starter documents to Firestore.`);
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_starter_sync');
  }
}
