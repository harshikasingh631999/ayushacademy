import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider, sanitizeDocId, testFirestoreConnection } from '../lib/firebase';
import {
  deleteStudentProgressItem,
  fetchClinicalCases,
  fetchCurriculumNodes,
  fetchDoubts,
  fetchNotes,
  fetchQuestions,
  fetchStreams,
  fetchStudentProgress,
  fetchStudentTestAttempts,
  fetchTests,
  getOrCreateUserProfile,
  saveTestAttempt,
  updateUserProfile,
  upsertStudentProgress,
} from '../lib/firestoreService';
import {
  INITIAL_CLINICAL_CASES,
  INITIAL_CURRICULUM_NODES,
  INITIAL_NOTES,
  INITIAL_QUESTIONS,
  INITIAL_STREAMS,
  INITIAL_TESTS,
} from '../data/seedCatalog';
import type {
  AppView,
  AyushStream,
  BhmsProfYear,
  ClinicalCase,
  CompetencyProgressStatus,
  CurriculumNode,
  DoubtTicket,
  QuestionItem,
  StudentProgressItem,
  StudyNote,
  TestAttempt,
  TestDefinition,
  UserProfile,
} from '../types/academy';

function mergeById<T extends { id: string }>(baseline: T[], live: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of baseline) map.set(item.id, item);
  for (const item of live) map.set(item.id, item);
  return Array.from(map.values());
}

interface AcademyContextValue {
  authReady: boolean;
  firebaseUser: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isFacultyOrAdmin: boolean;
  authLoading: boolean;
  catalogLoading: boolean;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  selectedYearFilter: BhmsProfYear | 'all';
  setSelectedYearFilter: (year: BhmsProfYear | 'all') => void;
  activeStreamId: string;
  setActiveStreamId: (streamId: string) => void;
  streams: AyushStream[];
  curriculumNodes: CurriculumNode[];
  notes: StudyNote[];
  questions: QuestionItem[];
  tests: TestDefinition[];
  clinicalCases: ClinicalCase[];
  liveCurriculumNodes: CurriculumNode[];
  liveNotes: StudyNote[];
  liveQuestions: QuestionItem[];
  liveTests: TestDefinition[];
  progressItems: StudentProgressItem[];
  testAttempts: TestAttempt[];
  doubts: DoubtTicket[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshCatalog: () => Promise<void>;
  refreshUserData: () => Promise<void>;
  saveOnboardingProfile: (updates: {
    fullName: string;
    mobile: string;
    profYear: UserProfile['profYear'];
    college: string;
    session: string;
  }) => Promise<void>;
  setCompetencyStatus: (node: CurriculumNode, status: CompetencyProgressStatus) => Promise<void>;
  toggleNoteBookmark: (note: StudyNote) => Promise<void>;
  markNoteRead: (note: StudyNote) => Promise<void>;
  toggleQuestionBookmark: (q: QuestionItem) => Promise<void>;
  recordIncorrectQuestion: (q: QuestionItem) => Promise<void>;
  addFlashcard: (input: { subjectCode: string; front: string; back: string }) => Promise<void>;
  addPlannerTask: (input: {
    title: string;
    subjectCode: string;
    dueDate: string;
    cadence: StudentProgressItem['cadence'];
  }) => Promise<void>;
  togglePlannerTask: (item: StudentProgressItem) => Promise<void>;
  removeProgressItem: (itemId: string) => Promise<void>;
  recordTestAttempt: (
    attempt: Omit<TestAttempt, 'id' | 'ownerId' | 'status' | 'createdAt'>
  ) => Promise<string | null>;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedYearFilter, setSelectedYearFilter] = useState<BhmsProfYear | 'all'>('first_prof');
  const [activeStreamId, setActiveStreamId] = useState<string>('homoeopathy');

  const [liveStreams, setLiveStreams] = useState<AyushStream[]>([]);
  const [liveCurriculumNodes, setLiveCurriculumNodes] = useState<CurriculumNode[]>([]);
  const [liveNotes, setLiveNotes] = useState<StudyNote[]>([]);
  const [liveQuestions, setLiveQuestions] = useState<QuestionItem[]>([]);
  const [liveTests, setLiveTests] = useState<TestDefinition[]>([]);
  const [liveClinicalCases, setLiveClinicalCases] = useState<ClinicalCase[]>([]);

  const [progressItems, setProgressItems] = useState<StudentProgressItem[]>([]);
  const [testAttempts, setTestAttempts] = useState<TestAttempt[]>([]);
  const [doubts, setDoubts] = useState<DoubtTicket[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
  }, []);

  const isSuperAdmin = profile?.role === 'super_admin';
  const isAdmin = profile?.role === 'super_admin' || profile?.role === 'content_manager';
  const isFacultyOrAdmin = isAdmin || profile?.role === 'faculty';

  useEffect(() => {
    void testFirestoreConnection();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const prof = await getOrCreateUserProfile(user);
          setProfile(prof);
        } catch (err) {
          console.error('Failed to load profile:', err);
        }
      } else {
        setProfile(null);
        setProgressItems([]);
        setTestAttempts([]);
        setDoubts([]);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const includeDrafts = Boolean(authReady && isFacultyOrAdmin);
      const [s, c, n, q, t, cases] = await Promise.all([
        fetchStreams(Boolean(authReady && isAdmin)).catch(() => []),
        fetchCurriculumNodes(includeDrafts).catch(() => []),
        fetchNotes(includeDrafts).catch(() => []),
        fetchQuestions(includeDrafts).catch(() => []),
        fetchTests(includeDrafts).catch(() => []),
        fetchClinicalCases(includeDrafts).catch(() => []),
      ]);
      setLiveStreams(s);
      setLiveCurriculumNodes(c);
      setLiveNotes(n);
      setLiveQuestions(q);
      setLiveTests(t);
      setLiveClinicalCases(cases);
    } finally {
      setCatalogLoading(false);
    }
  }, [authReady, isAdmin, isFacultyOrAdmin]);

  const refreshUserData = useCallback(async () => {
    if (!authReady || !firebaseUser?.uid) return;
    const uid = firebaseUser.uid;
    try {
      const [prog, attempts, doubtList] = await Promise.all([
        fetchStudentProgress(uid).catch(() => []),
        fetchStudentTestAttempts(uid).catch(() => []),
        fetchDoubts(uid, isFacultyOrAdmin).catch(() => []),
      ]);
      setProgressItems(prog);
      setTestAttempts(attempts);
      setDoubts(doubtList);
    } catch (err) {
      console.error('Error loading user workspace:', err);
    }
  }, [authReady, firebaseUser?.uid, isFacultyOrAdmin]);

  useEffect(() => {
    if (!authReady) return;
    void refreshCatalog();
  }, [authReady, refreshCatalog]);

  useEffect(() => {
    if (!authReady || !firebaseUser?.uid) return;
    void refreshUserData();
  }, [authReady, firebaseUser?.uid, refreshUserData]);

  const streams = useMemo(() => mergeById(INITIAL_STREAMS, liveStreams), [liveStreams]);

  const curriculumNodes = useMemo(() => {
    const merged = mergeById(INITIAL_CURRICULUM_NODES, liveCurriculumNodes);
    return merged.filter(
      (n) => n.streamId === activeStreamId && (n.approvalStatus === 'published' || isFacultyOrAdmin)
    );
  }, [liveCurriculumNodes, activeStreamId, isFacultyOrAdmin]);

  const notes = useMemo(() => {
    const merged = mergeById(INITIAL_NOTES, liveNotes);
    return merged.filter(
      (n) => n.streamId === activeStreamId && (n.approvalStatus === 'published' || isFacultyOrAdmin)
    );
  }, [liveNotes, activeStreamId, isFacultyOrAdmin]);

  const questions = useMemo(() => {
    const merged = mergeById(INITIAL_QUESTIONS, liveQuestions);
    return merged.filter(
      (q) => q.streamId === activeStreamId && (q.approvalStatus === 'published' || isFacultyOrAdmin)
    );
  }, [liveQuestions, activeStreamId, isFacultyOrAdmin]);

  const tests = useMemo(() => {
    const merged = mergeById(INITIAL_TESTS, liveTests);
    return merged.filter(
      (t) => t.streamId === activeStreamId && (t.approvalStatus === 'published' || isFacultyOrAdmin)
    );
  }, [liveTests, activeStreamId, isFacultyOrAdmin]);

  const clinicalCases = useMemo(() => {
    const merged = mergeById(INITIAL_CLINICAL_CASES, liveClinicalCases);
    return merged.filter(
      (c) => c.streamId === activeStreamId && (c.approvalStatus === 'published' || isFacultyOrAdmin)
    );
  }, [liveClinicalCases, activeStreamId, isFacultyOrAdmin]);

  const signInWithGoogle = useCallback(async () => {
    setAuthLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const prof = await getOrCreateUserProfile(result.user);
      setProfile(prof);
      showToast(`Signed in as ${prof.fullName}`);
      if (activeView === 'home') {
        setActiveView('dashboard');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in was cancelled or blocked.';
      showToast(msg);
    } finally {
      setAuthLoading(false);
    }
  }, [activeView, showToast]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setProfile(null);
    setProgressItems([]);
    setTestAttempts([]);
    setDoubts([]);
    setActiveView('home');
    showToast('Signed out cleanly.');
  }, [showToast]);

  const saveOnboardingProfile = useCallback(
    async (updates: {
      fullName: string;
      mobile: string;
      profYear: UserProfile['profYear'];
      college: string;
      session: string;
    }) => {
      if (!firebaseUser?.uid) return;
      await updateUserProfile(firebaseUser.uid, { ...updates, onboardingCompleted: true });
      setProfile((prev) =>
        prev ? { ...prev, ...updates, onboardingCompleted: true } : prev
      );
      showToast('Student academic profile saved.');
    },
    [firebaseUser?.uid, showToast]
  );

  const requireSignedIn = useCallback((): string | null => {
    if (!firebaseUser?.uid) {
      showToast('Please sign in with your account to save study progress.');
      return null;
    }
    return firebaseUser.uid;
  }, [firebaseUser?.uid, showToast]);

  const setCompetencyStatus = useCallback(
    async (node: CurriculumNode, status: CompetencyProgressStatus) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`comp_${node.id}`);
      const existing = progressItems.find((p) => p.id === id);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'competency',
        refId: node.id,
        subjectCode: node.subjectCode,
        status,
        bookmarked: existing?.bookmarked ?? false,
        incorrectCount: 0,
        title: `${node.competencyCode}: ${node.topic}`.slice(0, 200),
        body: node.subjectName.slice(0, 300),
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [...prev.filter((p) => p.id !== id), nextItem]);
      await upsertStudentProgress(uid, nextItem);
      showToast(`${node.competencyCode} marked as ${status.replace('_', ' ')}.`);
    },
    [progressItems, requireSignedIn, showToast]
  );

  const toggleNoteBookmark = useCallback(
    async (note: StudyNote) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`note_${note.id}`);
      const existing = progressItems.find((p) => p.id === id);
      const nextBookmarked = !(existing?.bookmarked ?? false);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'note',
        refId: note.id,
        subjectCode: note.subjectCode,
        status: existing?.status ?? 'in_progress',
        bookmarked: nextBookmarked,
        incorrectCount: 0,
        title: note.title.slice(0, 200),
        body: note.category,
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [...prev.filter((p) => p.id !== id), nextItem]);
      await upsertStudentProgress(uid, nextItem);
      showToast(nextBookmarked ? 'Note bookmarked to Revision Centre.' : 'Bookmark removed.');
    },
    [progressItems, requireSignedIn, showToast]
  );

  const markNoteRead = useCallback(
    async (note: StudyNote) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`note_${note.id}`);
      const existing = progressItems.find((p) => p.id === id);
      const nextStatus = existing?.status === 'completed' ? 'in_progress' : 'completed';
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'note',
        refId: note.id,
        subjectCode: note.subjectCode,
        status: nextStatus,
        bookmarked: existing?.bookmarked ?? false,
        incorrectCount: 0,
        title: note.title.slice(0, 200),
        body: note.category,
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [...prev.filter((p) => p.id !== id), nextItem]);
      await upsertStudentProgress(uid, nextItem);
      showToast(nextStatus === 'completed' ? 'Note marked as read.' : 'Note marked in progress.');
    },
    [progressItems, requireSignedIn, showToast]
  );

  const toggleQuestionBookmark = useCallback(
    async (q: QuestionItem) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`q_${q.id}`);
      const existing = progressItems.find((p) => p.id === id);
      const nextBookmarked = !(existing?.bookmarked ?? false);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'question',
        refId: q.id,
        subjectCode: q.subjectCode,
        status: existing?.status ?? 'in_progress',
        bookmarked: nextBookmarked,
        incorrectCount: existing?.incorrectCount ?? 0,
        title: q.prompt.slice(0, 190),
        body: q.topic.slice(0, 200),
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [...prev.filter((p) => p.id !== id), nextItem]);
      await upsertStudentProgress(uid, nextItem);
      showToast(nextBookmarked ? 'Question bookmarked for revision.' : 'Question bookmark removed.');
    },
    [progressItems, requireSignedIn, showToast]
  );

  const recordIncorrectQuestion = useCallback(
    async (q: QuestionItem) => {
      if (!firebaseUser?.uid) return;
      const uid = firebaseUser.uid;
      const id = sanitizeDocId(`q_${q.id}`);
      const existing = progressItems.find((p) => p.id === id);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'question',
        refId: q.id,
        subjectCode: q.subjectCode,
        status: 'in_progress',
        bookmarked: existing?.bookmarked ?? false,
        incorrectCount: (existing?.incorrectCount ?? 0) + 1,
        title: q.prompt.slice(0, 190),
        body: q.topic.slice(0, 200),
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [...prev.filter((p) => p.id !== id), nextItem]);
      await upsertStudentProgress(uid, nextItem);
    },
    [firebaseUser?.uid, progressItems]
  );

  const addFlashcard = useCallback(
    async (input: { subjectCode: string; front: string; back: string }) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`fc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'flashcard',
        refId: id,
        subjectCode: input.subjectCode,
        status: 'in_progress',
        bookmarked: true,
        incorrectCount: 0,
        title: input.front.trim().slice(0, 200),
        body: input.back.trim().slice(0, 1500),
        dueDate: '',
        cadence: 'none',
      };
      setProgressItems((prev) => [nextItem, ...prev]);
      await upsertStudentProgress(uid, nextItem);
      showToast('Flashcard saved to Revision Centre.');
    },
    [requireSignedIn, showToast]
  );

  const addPlannerTask = useCallback(
    async (input: {
      title: string;
      subjectCode: string;
      dueDate: string;
      cadence: StudentProgressItem['cadence'];
    }) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const id = sanitizeDocId(`plan_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
      const nextItem: StudentProgressItem = {
        id,
        ownerId: uid,
        itemType: 'planner_task',
        refId: id,
        subjectCode: input.subjectCode,
        status: 'pending',
        bookmarked: false,
        incorrectCount: 0,
        title: input.title.trim().slice(0, 200),
        body: '',
        dueDate: input.dueDate.slice(0, 40),
        cadence: input.cadence,
      };
      setProgressItems((prev) => [nextItem, ...prev]);
      await upsertStudentProgress(uid, nextItem);
      showToast('Study target added to Academic Planner.');
    },
    [requireSignedIn, showToast]
  );

  const togglePlannerTask = useCallback(
    async (item: StudentProgressItem) => {
      const uid = requireSignedIn();
      if (!uid) return;
      const nextStatus: StudentProgressItem['status'] = item.status === 'done' ? 'pending' : 'done';
      const updated: StudentProgressItem = { ...item, status: nextStatus };
      setProgressItems((prev) => prev.map((p) => (p.id === item.id ? updated : p)));
      await upsertStudentProgress(uid, updated);
    },
    [requireSignedIn]
  );

  const removeProgressItem = useCallback(
    async (itemId: string) => {
      const uid = requireSignedIn();
      if (!uid) return;
      setProgressItems((prev) => prev.filter((p) => p.id !== itemId));
      await deleteStudentProgressItem(uid, itemId);
      showToast('Item removed.');
    },
    [requireSignedIn, showToast]
  );

  const recordTestAttempt = useCallback(
    async (attempt: Omit<TestAttempt, 'id' | 'ownerId' | 'status' | 'createdAt'>) => {
      if (!firebaseUser?.uid) {
        showToast('Test evaluated locally. Sign in to save attempt history to your cloud dashboard.');
        return null;
      }
      const uid = firebaseUser.uid;
      const id = await saveTestAttempt(uid, attempt);
      const saved: TestAttempt = {
        id,
        ownerId: uid,
        status: 'completed',
        ...attempt,
      };
      setTestAttempts((prev) => [saved, ...prev]);
      showToast('Test attempt saved to your performance analytics.');
      return id;
    },
    [firebaseUser?.uid, showToast]
  );

  const value: AcademyContextValue = {
    authReady,
    firebaseUser,
    profile,
    isAdmin,
    isSuperAdmin,
    isFacultyOrAdmin,
    authLoading,
    catalogLoading,
    activeView,
    setActiveView,
    selectedYearFilter,
    setSelectedYearFilter,
    activeStreamId,
    setActiveStreamId,
    streams,
    curriculumNodes,
    notes,
    questions,
    tests,
    clinicalCases,
    liveCurriculumNodes,
    liveNotes,
    liveQuestions,
    liveTests,
    progressItems,
    testAttempts,
    doubts,
    toastMessage,
    showToast,
    signInWithGoogle,
    signOutUser,
    refreshCatalog,
    refreshUserData,
    saveOnboardingProfile,
    setCompetencyStatus,
    toggleNoteBookmark,
    markNoteRead,
    toggleQuestionBookmark,
    recordIncorrectQuestion,
    addFlashcard,
    addPlannerTask,
    togglePlannerTask,
    removeProgressItem,
    recordTestAttempt,
  };

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
}

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used within AcademyProvider');
  return ctx;
}
