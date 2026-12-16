import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  auth,
  authPersistenceReady,
  googleProvider,
  sanitizeDocId,
  testFirestoreConnection,
} from '../lib/firebase';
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
import {
  fetchPublicSiteConfig,
  verifySessionWithServer,
} from '../lib/superAdminApi';
import {
  DEFAULT_PUBLIC_SITE_CONFIG,
  normalizePublicSiteConfig,
  type PublicSiteConfigResponse,
  type VerifiedSessionResponse,
} from '../types/superAdmin';
import type { EdTechCourse } from '../types/edtech';
import {
  buildDefaultEdTechCourses,
  fetchEdTechCourses,
} from '../lib/edtechService';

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

export type AuthModalMode = 'login' | 'signup';

export interface AuthActionResult {
  ok: boolean;
  error?: string;
}

function mapFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const rawMessage = err instanceof Error ? err.message : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please switch to Login.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a few minutes or reset your password.';
    case 'auth/user-disabled':
      return 'This student account has been disabled. Please contact AYUSH Universe support.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups for this site and click "Continue with Google" again.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completing login. Please try again.';
    case 'auth/cancelled-popup-request':
      return 'Another sign-in popup was already open. Please try clicking again.';
    case 'auth/unauthorized-domain': {
      const host =
        typeof window !== 'undefined' && window.location?.hostname
          ? window.location.hostname
          : 'this domain';
      return `The domain "${host}" is not yet authorized in Firebase Authentication. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`;
    }
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method. Please sign in with the method you originally used.';
    case 'auth/missing-password':
      return 'Please enter your password to continue.';
    case 'auth/invalid-api-key':
    case 'auth/app-not-authorized':
      return 'Firebase Authentication configuration is not authorized for this app. Please verify the Firebase project settings.';
    case 'auth/internal-error':
      return 'Authentication service encountered a temporary error. Please refresh and try again.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to authentication service. Please check your internet connection and try again.';
    case 'auth/operation-not-allowed':
      return 'Email & Password sign-in is not yet enabled in Firebase Console. Please use "Continue with Google" above, or enable Email/Password under Firebase Console → Authentication → Sign-in method.';
    default:
      if (rawMessage.includes('PASSWORD_LOGIN_DISABLED')) {
        return 'Email & Password sign-in is not yet enabled in Firebase Console. Please use "Continue with Google" above, or enable Email/Password under Firebase Console → Authentication → Sign-in method.';
      }
      return rawMessage || 'Authentication failed. Please try again.';
  }
}

interface AcademyContextValue {
  authReady: boolean;
  firebaseUser: User | null;
  profile: UserProfile | null;
  verifiedSession: VerifiedSessionResponse | null;
  publicSiteConfig: PublicSiteConfigResponse;
  accountBlockedMessage: string | null;
  clearAccountBlockedMessage: () => void;
  refreshPublicSiteConfig: () => Promise<void>;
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
  authModalOpen: boolean;
  authModalMode: AuthModalMode;
  openAuthModal: (mode?: AuthModalMode, options?: { stayOnCurrentView?: boolean }) => void;
  closeAuthModal: () => void;
  signInWithGoogle: (options?: { suppressErrorToast?: boolean }) => Promise<AuthActionResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthActionResult>;
  signUpWithEmail: (fullName: string, email: string, password: string) => Promise<AuthActionResult>;
  sendPasswordReset: (email: string) => Promise<AuthActionResult>;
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
  edtechCourses: EdTechCourse[];
  refreshEdTechCourses: () => Promise<void>;
  recordTestAttempt: (
    attempt: Omit<TestAttempt, 'id' | 'ownerId' | 'status' | 'createdAt'>
  ) => Promise<string | null>;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [verifiedSession, setVerifiedSession] = useState<VerifiedSessionResponse | null>(null);
  const [publicSiteConfig, setPublicSiteConfig] = useState<PublicSiteConfigResponse>(
    () => normalizePublicSiteConfig(DEFAULT_PUBLIC_SITE_CONFIG)
  );
  const [accountBlockedMessage, setAccountBlockedMessage] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const verifiedRoleRef = useRef({
    isAdmin: false,
    isSuperAdmin: false,
    isFacultyOrAdmin: false,
  });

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

  // Authoritative role flags derived strictly from server-verified session (/api/auth/verify-session)
  const isSuperAdmin = Boolean(verifiedSession?.isSuperAdmin);
  const isAdmin = Boolean(verifiedSession?.isAdmin);
  const isFacultyOrAdmin = Boolean(verifiedSession?.isFacultyOrAdmin);

  const clearAccountBlockedMessage = useCallback(() => {
    setAccountBlockedMessage(null);
  }, []);

  const refreshPublicSiteConfig = useCallback(async () => {
    try {
      const config = await fetchPublicSiteConfig();
      setPublicSiteConfig(normalizePublicSiteConfig(config));
    } catch {
      // Keep default site config gracefully on transient errors
    }
  }, []);

  const setActiveView = useCallback(
    (view: AppView) => {
      const normalizedView: AppView = view === 'programs' ? 'cbdc' : view;
      if (normalizedView === 'admin' && !verifiedRoleRef.current.isAdmin) {
        setActiveViewState('dashboard');
        pushPathIfChanged(buildAppPath('dashboard'));
        return;
      }
      setActiveViewState(normalizedView);
      if (normalizedView === 'cbdc') {
        const policy = getCurriculumAccessPolicy(profile, verifiedRoleRef.current.isFacultyOrAdmin);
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
    [pushPathIfChanged, profile]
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
  const [edtechCourses, setEdtechCourses] = useState<EdTechCourse[]>(() =>
    buildDefaultEdTechCourses()
  );

  const [progressItems, setProgressItems] = useState<StudentProgressItem[]>([]);
  const [testAttempts, setTestAttempts] = useState<TestAttempt[]>([]);
  const [doubts, setDoubts] = useState<DoubtTicket[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [manualOnboardingOpen, setManualOnboardingOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const stayOnCurrentViewAfterAuthRef = useRef(false);

  const openAuthModal = useCallback(
    (mode: AuthModalMode = 'login', options?: { stayOnCurrentView?: boolean }) => {
      stayOnCurrentViewAfterAuthRef.current = Boolean(options?.stayOnCurrentView);
      setAuthModalMode(mode);
      setAuthModalOpen(true);
    },
    []
  );

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3800);
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    void refreshPublicSiteConfig();
  }, [refreshPublicSiteConfig]);

  const activeLoginInFlightRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (activeLoginInFlightRef.current) {
        return;
      }
      setFirebaseUser(user);
      if (user) {
        try {
          const session = await verifySessionWithServer(user.displayName || undefined);
          if (session.accountStatus === 'suspended' || session.accountStatus === 'blocked') {
            const statusLabel = session.accountStatus === 'blocked' ? 'blocked' : 'suspended';
            const reasonSuffix = session.statusReason ? ` Reason: ${session.statusReason}` : '';
            const msg = `Your account has been ${statusLabel} by the administrator.${reasonSuffix} Please contact AYUSH Universe support.`;
            setAccountBlockedMessage(msg);
            verifiedRoleRef.current = { isAdmin: false, isSuperAdmin: false, isFacultyOrAdmin: false };
            setVerifiedSession(null);
            setProfile(null);
            setFirebaseUser(null);
            await signOut(auth).catch(() => {});
            setAuthReady(true);
            return;
          }

          setAccountBlockedMessage(null);
          verifiedRoleRef.current = {
            isAdmin: session.isAdmin,
            isSuperAdmin: session.isSuperAdmin,
            isFacultyOrAdmin: session.isFacultyOrAdmin,
          };
          setVerifiedSession(session);

          const prof = await getOrCreateUserProfile(user);
          const mergedProfile: UserProfile = {
            ...prof,
            role: session.role,
            accountStatus: session.accountStatus,
            statusReason: session.statusReason,
            onboardingCompleted: session.isAdmin ? true : prof.onboardingCompleted,
          };
          setProfile(mergedProfile);

          if (!session.isAdmin && window.location.pathname === '/admin') {
            setActiveViewState('dashboard');
            pushPathIfChanged(buildAppPath('dashboard'), true);
            showToast('Administrator access is restricted to authorized administrators.');
          }

          const effectiveStatus = mergedProfile.academicStatus || mergedProfile.profYear;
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
          console.error('Failed to verify session or load profile:', err);
          verifiedRoleRef.current = { isAdmin: false, isSuperAdmin: false, isFacultyOrAdmin: false };
          setVerifiedSession(null);
        }
      } else {
        verifiedRoleRef.current = { isAdmin: false, isSuperAdmin: false, isFacultyOrAdmin: false };
        setVerifiedSession(null);
        setProfile(null);
        setProgressItems([]);
        setTestAttempts([]);
        setDoubts([]);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [pushPathIfChanged, showToast]);

  const refreshEdTechCourses = useCallback(async () => {
    try {
      const liveCourses = await fetchEdTechCourses();
      setEdtechCourses(liveCourses);
    } catch {
      // Retain default locked catalog safely if offline or unavailable
    }
  }, []);

  const refreshCatalog = useCallback(async () => {
    setCatalogLoading(true);
    try {
      const includeDrafts = Boolean(authReady && isFacultyOrAdmin);
      const [s, c, n, q, t, cases, papers, uniPapers, coursesList] = await Promise.all([
        fetchStreams(Boolean(authReady && isAdmin)).catch(() => []),
        fetchCurriculumNodes(includeDrafts).catch(() => []),
        fetchNotes(includeDrafts).catch(() => []),
        fetchQuestions(includeDrafts).catch(() => []),
        fetchTests(includeDrafts).catch(() => []),
        fetchClinicalCases(includeDrafts).catch(() => []),
        fetchAiapgetPapers(includeDrafts).catch(() => []),
        fetchUniversityPyqPapers(includeDrafts).catch(() => []),
        fetchEdTechCourses().catch(() => buildDefaultEdTechCourses()),
      ]);
      setLiveStreams(s);
      setLiveCurriculumNodes(c);
      setLiveNotes(n);
      setLiveQuestions(q);
      setLiveTests(t);
      setLiveClinicalCases(cases);
      setLiveAiapgetPapers(papers);
      setLiveUniversityPyqPapers(uniPapers);
      setEdtechCourses(coursesList);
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

  const completeAuthenticatedSession = useCallback(
    async (
      user: User,
      options?: { displayNameOverride?: string; welcomePrefix?: string }
    ): Promise<UserProfile> => {
      activeLoginInFlightRef.current = true;
      try {
        const session = await verifySessionWithServer(
          options?.displayNameOverride || user.displayName || undefined
        );

        if (session.accountStatus === 'suspended' || session.accountStatus === 'blocked') {
          const statusLabel = session.accountStatus === 'blocked' ? 'blocked' : 'suspended';
          const reasonSuffix = session.statusReason ? ` Reason: ${session.statusReason}` : '';
          const msg = `Your account has been ${statusLabel} by the administrator.${reasonSuffix} Please contact AYUSH Universe support.`;
          setAccountBlockedMessage(msg);
          verifiedRoleRef.current = { isAdmin: false, isSuperAdmin: false, isFacultyOrAdmin: false };
          setVerifiedSession(null);
          setProfile(null);
          setFirebaseUser(null);
          await signOut(auth).catch(() => {});
          throw new Error(msg);
        }

        setAccountBlockedMessage(null);
        verifiedRoleRef.current = {
          isAdmin: session.isAdmin,
          isSuperAdmin: session.isSuperAdmin,
          isFacultyOrAdmin: session.isFacultyOrAdmin,
        };
        setVerifiedSession(session);

        const prof = await getOrCreateUserProfile({
          uid: user.uid,
          email: user.email,
          displayName: options?.displayNameOverride || user.displayName,
          emailVerified: user.emailVerified === true,
        });
        const mergedProfile: UserProfile = {
          ...prof,
          role: session.role,
          accountStatus: session.accountStatus,
          statusReason: session.statusReason,
          onboardingCompleted: session.isAdmin ? true : prof.onboardingCompleted,
        };

        setFirebaseUser(user);
        setProfile(mergedProfile);
        setAuthReady(true);
        setAuthModalOpen(false);

        const effectiveStatus = mergedProfile.academicStatus || mergedProfile.profYear;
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

        const shouldStay = stayOnCurrentViewAfterAuthRef.current;
        stayOnCurrentViewAfterAuthRef.current = false;

        if (session.isSuperAdmin) {
          setActiveViewState('admin');
          pushPathIfChanged(buildAppPath('admin'));
          showToast('Welcome Super Admin! Redirected to the Admin Portal.');
        } else if (!shouldStay) {
          setActiveViewState('dashboard');
          pushPathIfChanged(buildAppPath('dashboard'));
          showToast(`${options?.welcomePrefix || 'Signed in as'} ${mergedProfile.fullName}`);
        } else {
          showToast(`${options?.welcomePrefix || 'Signed in as'} ${mergedProfile.fullName}`);
        }

        return mergedProfile;
      } finally {
        activeLoginInFlightRef.current = false;
      }
    },
    [pushPathIfChanged, showToast]
  );

  const signInWithGoogle = useCallback(
    async (options?: { suppressErrorToast?: boolean }): Promise<AuthActionResult> => {
      setAuthLoading(true);
      try {
        await authPersistenceReady;
        const result = await signInWithPopup(auth, googleProvider);
        await completeAuthenticatedSession(result.user, { welcomePrefix: 'Signed in as' });
        return { ok: true };
      } catch (err) {
        const friendlyError = mapFirebaseAuthError(err);
        if (!options?.suppressErrorToast) {
          showToast(friendlyError);
        }
        return { ok: false, error: friendlyError };
      } finally {
        setAuthLoading(false);
      }
    },
    [completeAuthenticatedSession, showToast]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      setAuthLoading(true);
      try {
        await authPersistenceReady;
        const result = await signInWithEmailAndPassword(auth, email.trim(), password);
        await completeAuthenticatedSession(result.user, { welcomePrefix: 'Welcome back,' });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      } finally {
        setAuthLoading(false);
      }
    },
    [completeAuthenticatedSession]
  );

  const signUpWithEmail = useCallback(
    async (fullName: string, email: string, password: string): Promise<AuthActionResult> => {
      setAuthLoading(true);
      try {
        await authPersistenceReady;
        const cleanName = fullName.trim().slice(0, 120);
        const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
        try {
          await updateProfile(result.user, { displayName: cleanName });
        } catch {
          // Non-fatal; fullName is also persisted directly in Firestore profile
        }
        void sendEmailVerification(result.user).catch(() => {
          // Non-fatal if email verification delivery is unavailable
        });
        await completeAuthenticatedSession(result.user, {
          displayNameOverride: cleanName,
          welcomePrefix: 'Account created! Welcome,',
        });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: mapFirebaseAuthError(err) };
      } finally {
        setAuthLoading(false);
      }
    },
    [completeAuthenticatedSession]
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthActionResult> => {
    setAuthLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthModalOpen(false);
    setManualOnboardingOpen(false);
    verifiedRoleRef.current = { isAdmin: false, isSuperAdmin: false, isFacultyOrAdmin: false };
    setVerifiedSession(null);
    await signOut(auth);
    setFirebaseUser(null);
    setProfile(null);
    setProgressItems([]);
    setTestAttempts([]);
    setDoubts([]);
    setActiveViewState('home');
    pushPathIfChanged(buildAppPath('home'));
    showToast('Signed out cleanly.');
  }, [pushPathIfChanged, showToast]);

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
      openAuthModal('login', { stayOnCurrentView: true });
      showToast('Please sign in with your account to save study progress.');
      return null;
    }
    return firebaseUser.uid;
  }, [firebaseUser?.uid, openAuthModal, showToast]);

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
    verifiedSession,
    publicSiteConfig,
    accountBlockedMessage,
    clearAccountBlockedMessage,
    refreshPublicSiteConfig,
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
    authModalOpen,
    authModalMode,
    openAuthModal,
    closeAuthModal,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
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
    edtechCourses,
    refreshEdTechCourses,
    recordTestAttempt,
  };

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
}

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used within AcademyProvider');
  return ctx;
}
