import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider, sanitizeDocId, testFirestoreConnection } from '../lib/firebase';
import {
  deleteStudentProgressItem,
  fetchAiapgetPapers,
  fetchClinicalCases,
  fetchCurriculumNodes,
  fetchDoubts,
  fetchNotes,
  fetchQuestions,
  fetchStreams,
  fetchStudentProgress,
  fetchStudentTestAttempts,
  fetchTests,
  fetchUniversityPyqPapers,
  getOrCreateUserProfile,
  saveTestAttempt,
  updateUserProfile,
  upsertStudentProgress,
} from '../lib/firestoreService';
import {
  INITIAL_AIAPGET_PAPERS,
  INITIAL_CLINICAL_CASES,
  INITIAL_CURRICULUM_NODES,
  INITIAL_NOTES,
  INITIAL_QUESTIONS,
  INITIAL_STREAMS,
  INITIAL_TESTS,
} from '../data/seedCatalog';
import { VERIFIED_UPLOADED_UNIVERSITY_PAPERS } from '../data/verifiedUniversityPapers';
import { isLegacyAnatomyThoraxNote } from '../data/anatomyThoraxNotes';
import { isLegacyPathologyNote } from '../data/pathologyInflammationNotes';
import {
  buildAppPath,
  parsePathname,
  type CurriculumRouteState,
} from '../lib/curriculumRoutes';
import {
  calculateProfileCompletion,
  deriveLegacyProfYear,
  getCurriculumAccessPolicy,
  type AcademicStatusId,
  type AiapgetPaper,
  type AiapgetPreferredMode,
  type AiapgetPrepLevel,
  type AppView,
  type AyushCourseId,
  type AyushStream,
  type BhmsProfYear,
  type ClinicalCase,
  type CompetencyProgressStatus,
  type CurriculumNode,
  type DoubtTicket,
  type GoalTrackId,
  type QuestionItem,
  type StudentProgressItem,
  type StudyNote,
  type TestAttempt,
  type TestDefinition,
  type UniversityPyqPaper,
  type UserProfile,
} from '../types/academy';

export interface StudentProfileUpdatePayload {
  fullName: string;
  mobile: string;
  course: AyushCourseId;
  academicStatus: AcademicStatusId;
  college: string;
  admissionYear: string;
  session: string;
  expectedCompletionYear: string;
  goalTrack: GoalTrackId;
  learningGoals: string[];
  aiapgetTargetYear: string;
  aiapgetPrepLevel: AiapgetPrepLevel;
  aiapgetPreferredMode: AiapgetPreferredMode;
}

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
  curriculumRoute: CurriculumRouteState;
  navigateCurriculum: (route: CurriculumRouteState, options?: { replace?: boolean }) => void;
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
  aiapgetPapers: AiapgetPaper[];
  universityPyqPapers: UniversityPyqPaper[];
  liveCurriculumNodes: CurriculumNode[];
  liveNotes: StudyNote[];
  liveQuestions: QuestionItem[];
  liveTests: TestDefinition[];
  liveAiapgetPapers: AiapgetPaper[];
  liveUniversityPyqPapers: UniversityPyqPaper[];
  progressItems: StudentProgressItem[];
  testAttempts: TestAttempt[];
  doubts: DoubtTicket[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshCatalog: () => Promise<void>;
  refreshUserData: () => Promise<void>;
  manualOnboardingOpen: boolean;
  setManualOnboardingOpen: (open: boolean) => void;
  saveOnboardingProfile: (
    updates: StudentProfileUpdatePayload,
    options?: { toastLabel?: string }
  ) => Promise<void>;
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

  const initialParsed = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parsePathname(window.location.pathname)
        : { view: 'home' as AppView, curriculumRoute: { level: 'select' } as CurriculumRouteState },
    []
  );

  const [activeViewState, setActiveViewState] = useState<AppView>(initialParsed.view);
  const [curriculumRoute, setCurriculumRoute] = useState<CurriculumRouteState>(
    initialParsed.curriculumRoute
  );
  const [selectedYearFilter, setSelectedYearFilter] = useState<BhmsProfYear | 'all'>(
    initialParsed.curriculumRoute.level !== 'select'
      ? initialParsed.curriculumRoute.year
      : 'first_prof'
  );
  const [activeStreamId, setActiveStreamId] = useState<string>('homoeopathy');

  const pushPathIfChanged = useCallback((nextPath: string, replace = false) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname === nextPath) return;
    try {
      if (replace) {
        window.history.replaceState({ path: nextPath }, '', nextPath);
      } else {
        window.history.pushState({ path: nextPath }, '', nextPath);
      }
    } catch {
      // Ignore history API restrictions in sandboxed environments
    }
  }, []);

  const isSuperAdmin = profile?.role === 'super_admin';
  const isAdmin = profile?.role === 'super_admin' || profile?.role === 'content_manager';
  const isFacultyOrAdmin = isAdmin || profile?.role === 'faculty';

  const setActiveView = useCallback(
    (view: AppView) => {
      const normalizedView: AppView = view === 'programs' ? 'cbdc' : view;
      setActiveViewState(normalizedView);
      if (normalizedView === 'cbdc') {
        const policy = getCurriculumAccessPolicy(profile, isFacultyOrAdmin);
        const nextRoute: CurriculumRouteState = policy.defaultProfYear
          ? { level: 'year', year: policy.defaultProfYear }
          : { level: 'select' };
        setCurriculumRoute(nextRoute);
        if (nextRoute.level !== 'select') {
          setSelectedYearFilter(nextRoute.year);
        }
        pushPathIfChanged(buildAppPath('cbdc', nextRoute));
      } else {
        pushPathIfChanged(buildAppPath(normalizedView));
      }
    },
    [pushPathIfChanged, profile, isFacultyOrAdmin]
  );

  const navigateCurriculum = useCallback(
    (route: CurriculumRouteState, options?: { replace?: boolean }) => {
      setActiveViewState('cbdc');
      setCurriculumRoute(route);
      if (route.level !== 'select') {
        setSelectedYearFilter(route.year);
      }
      pushPathIfChanged(buildAppPath('cbdc', route), Boolean(options?.replace));
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pushPathIfChanged]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const parsed = parsePathname(window.location.pathname);
      setActiveViewState(parsed.view);
      setCurriculumRoute(parsed.curriculumRoute);
      if (parsed.curriculumRoute.level !== 'select') {
        setSelectedYearFilter(parsed.curriculumRoute.year);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeView = activeViewState;

  const [liveStreams, setLiveStreams] = useState<AyushStream[]>([]);
  const [liveCurriculumNodes, setLiveCurriculumNodes] = useState<CurriculumNode[]>([]);
  const [liveNotes, setLiveNotes] = useState<StudyNote[]>([]);
  const [liveQuestions, setLiveQuestions] = useState<QuestionItem[]>([]);
  const [liveTests, setLiveTests] = useState<TestDefinition[]>([]);
  const [liveClinicalCases, setLiveClinicalCases] = useState<ClinicalCase[]>([]);
  const [liveAiapgetPapers, setLiveAiapgetPapers] = useState<AiapgetPaper[]>([]);
  const [liveUniversityPyqPapers, setLiveUniversityPyqPapers] = useState<UniversityPyqPaper[]>([]);

  const [progressItems, setProgressItems] = useState<StudentProgressItem[]>([]);
  const [testAttempts, setTestAttempts] = useState<TestAttempt[]>([]);
  const [doubts, setDoubts] = useState<DoubtTicket[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [manualOnboardingOpen, setManualOnboardingOpen] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
  }, []);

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
          const effectiveStatus = prof.academicStatus || prof.profYear;
          if (
            effectiveStatus === 'first_prof' ||
            effectiveStatus === 'second_prof' ||
            effectiveStatus === 'third_prof' ||
            effectiveStatus === 'final_prof'
          ) {
            setSelectedYearFilter(effectiveStatus);
          } else if (effectiveStatus === 'intern' || effectiveStatus === 'passout') {
            setSelectedYearFilter('all');
          }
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
      const [s, c, n, q, t, cases, papers, uniPapers] = await Promise.all([
        fetchStreams(Boolean(authReady && isAdmin)).catch(() => []),
        fetchCurriculumNodes(includeDrafts).catch(() => []),
        fetchNotes(includeDrafts).catch(() => []),
        fetchQuestions(includeDrafts).catch(() => []),
        fetchTests(includeDrafts).catch(() => []),
        fetchClinicalCases(includeDrafts).catch(() => []),
        fetchAiapgetPapers(includeDrafts).catch(() => []),
        fetchUniversityPyqPapers(includeDrafts).catch(() => []),
      ]);
      setLiveStreams(s);
      setLiveCurriculumNodes(c);
      setLiveNotes(n);
      setLiveQuestions(q);
      setLiveTests(t);
      setLiveClinicalCases(cases);
      setLiveAiapgetPapers(papers);
      setLiveUniversityPyqPapers(uniPapers);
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
    const cleanedLiveNotes = liveNotes.filter(
      (n) => !isLegacyAnatomyThoraxNote(n) && !isLegacyPathologyNote(n)
    );
    const merged = mergeById(INITIAL_NOTES, cleanedLiveNotes);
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

  const aiapgetPapers = useMemo(() => {
    const map = new Map<string, AiapgetPaper>();
    for (const item of INITIAL_AIAPGET_PAPERS) map.set(item.id, item);
    for (const item of liveAiapgetPapers) {
      const existing = map.get(item.id);
      if (
        existing &&
        existing.pdfUrl &&
        existing.paperStatus !== 'awaiting_pdf' &&
        !item.pdfUrl &&
        item.paperStatus === 'awaiting_pdf'
      ) {
        continue;
      }
      map.set(item.id, item);
    }
    return Array.from(map.values())
      .filter((p) => p.streamId === activeStreamId && (p.approvalStatus === 'published' || isFacultyOrAdmin))
      .sort((a, b) => b.year - a.year);
  }, [liveAiapgetPapers, activeStreamId, isFacultyOrAdmin]);

  // Verified user-uploaded University Examination PYQs merged with live Firestore uploads
  const universityPyqPapers = useMemo(() => {
    const merged = mergeById(VERIFIED_UPLOADED_UNIVERSITY_PAPERS, liveUniversityPyqPapers);
    return merged
      .filter((p) => p.streamId === activeStreamId && (p.approvalStatus === 'published' || isFacultyOrAdmin))
      .sort((a, b) => {
        if (b.examYear !== a.examYear) return b.examYear - a.examYear;
        const uniCmp = a.universityName.localeCompare(b.universityName);
        if (uniCmp !== 0) return uniCmp;
        return a.subjectName.localeCompare(b.subjectName);
      });
  }, [liveUniversityPyqPapers, activeStreamId, isFacultyOrAdmin]);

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
    async (updates: StudentProfileUpdatePayload, options?: { toastLabel?: string }) => {
      if (!firebaseUser?.uid) return;
      const derivedProfYear = deriveLegacyProfYear(
        updates.academicStatus,
        updates.goalTrack,
        profile?.role
      );
      const { pct } = calculateProfileCompletion({
        ...profile,
        ...updates,
        profYear: derivedProfYear,
      });

      const fullUpdate = {
        ...updates,
        profYear: derivedProfYear,
        profileCompletionPct: pct,
        onboardingCompleted: true,
      };

      await updateUserProfile(firebaseUser.uid, fullUpdate);
      setProfile((prev) => (prev ? { ...prev, ...fullUpdate } : prev));
      setManualOnboardingOpen(false);

      if (
        updates.academicStatus === 'first_prof' ||
        updates.academicStatus === 'second_prof' ||
        updates.academicStatus === 'third_prof' ||
        updates.academicStatus === 'final_prof'
      ) {
        setSelectedYearFilter(updates.academicStatus);
        setCurriculumRoute({ level: 'year', year: updates.academicStatus });
      } else if (updates.academicStatus === 'intern' || updates.academicStatus === 'passout') {
        setSelectedYearFilter('all');
        setCurriculumRoute({ level: 'select' });
      }

      showToast(options?.toastLabel || 'Personalised learning profile saved to your account.');
    },
    [firebaseUser?.uid, profile, showToast]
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
    curriculumRoute,
    navigateCurriculum,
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
    aiapgetPapers,
    universityPyqPapers,
    liveCurriculumNodes,
    liveNotes,
    liveQuestions,
    liveTests,
    liveAiapgetPapers,
    liveUniversityPyqPapers,
    progressItems,
    testAttempts,
    doubts,
    toastMessage,
    showToast,
    signInWithGoogle,
    signOutUser,
    refreshCatalog,
    refreshUserData,
    manualOnboardingOpen,
    setManualOnboardingOpen,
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
