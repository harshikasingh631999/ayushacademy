import React, { useCallback, useEffect, useState } from 'react';
import { CalendarClock, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import {
  evaluateNtetAttempt,
  NtetActiveSession,
  NtetAttempt,
  NtetQuestion,
  NtetTestMeta,
} from '../../types/ntet';
import {
  CourseConfig,
  CourseEnrollment,
  CoursePaymentRequest,
  DEFAULT_NTET_COURSE_CONFIG,
  formatCourseDate,
  PublicNtetOverview,
  resolveEffectiveCourseStatus,
} from '../../types/courseAccess';
import {
  fetchNtetTestQuestions,
  fetchNtetTests,
  fetchUserNtetAttempts,
  listLocalActiveSessionTestIds,
  loadNtetSession,
  submitNtetAttempt,
} from '../../lib/ntetService';
import {
  fetchMyNtetEnrollment,
  fetchMyNtetPaymentRequests,
  fetchNtetCourseConfig,
  fetchPublicNtetOverview,
} from '../../lib/courseAccessService';
import { NtetDashboard } from './NtetDashboard';
import { NtetCbtExam } from './NtetCbtExam';
import { NtetResultAnalysis } from './NtetResultAnalysis';
import { NtetAdminPanel } from './NtetAdminPanel';
import { NtetLockedCourseView } from './NtetLockedCourseView';

type NtetInternalMode = 'dashboard' | 'exam' | 'result' | 'admin';

export const NtetSectionView: React.FC = () => {
  const { firebaseUser, profile, isAdmin, signInWithGoogle, showToast, setActiveView } =
    useAcademy();
  const uid = firebaseUser?.uid ?? null;
  const candidateName = profile?.fullName || firebaseUser?.displayName || 'NTET Candidate';
  const candidateEmail = firebaseUser?.email || profile?.email || '';
  const candidateMobile = profile?.mobile || '';

  const [mode, setMode] = useState<NtetInternalMode>('dashboard');
  const [courseConfig, setCourseConfig] = useState<CourseConfig>(DEFAULT_NTET_COURSE_CONFIG);
  const [publicOverview, setPublicOverview] = useState<PublicNtetOverview | null>(null);
  const [enrollment, setEnrollment] = useState<CourseEnrollment | null>(null);
  const [myRequests, setMyRequests] = useState<CoursePaymentRequest[]>([]);
  const [accessLoading, setAccessLoading] = useState(true);

  const [tests, setTests] = useState<NtetTestMeta[]>([]);
  const [attempts, setAttempts] = useState<NtetAttempt[]>([]);
  const [activeSessionTestIds, setActiveSessionTestIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [openingExam, setOpeningExam] = useState(false);

  // Active exam state
  const [activeTest, setActiveTest] = useState<NtetTestMeta | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<NtetQuestion[]>([]);
  const [activeSession, setActiveSession] = useState<NtetActiveSession | null>(null);

  // Result view state
  const [reviewAttempt, setReviewAttempt] = useState<NtetAttempt | null>(null);
  const [reviewTest, setReviewTest] = useState<NtetTestMeta | null>(null);
  const [reviewQuestions, setReviewQuestions] = useState<NtetQuestion[]>([]);

  const effectiveStatus = resolveEffectiveCourseStatus(enrollment);
  const hasUnlockedAccess = Boolean(uid) && (isAdmin || effectiveStatus === 'ACTIVE');

  const clearProtectedState = useCallback(() => {
    setTests([]);
    setAttempts([]);
    setActiveSessionTestIds([]);
    setActiveTest(null);
    setActiveQuestions([]);
    setActiveSession(null);
    setReviewAttempt(null);
    setReviewTest(null);
    setReviewQuestions([]);
    setMode('dashboard');
  }, []);

  const loadData = useCallback(async () => {
    setAccessLoading(true);
    setLoading(true);
    try {
      const [configRes, overviewRes, enrollmentRes, requestsRes] = await Promise.all([
        fetchNtetCourseConfig().catch(() => DEFAULT_NTET_COURSE_CONFIG),
        fetchPublicNtetOverview().catch(() => null),
        uid ? fetchMyNtetEnrollment(uid).catch(() => null) : Promise.resolve(null),
        uid ? fetchMyNtetPaymentRequests(uid).catch(() => []) : Promise.resolve([]),
      ]);

      setCourseConfig(configRes);
      setPublicOverview(overviewRes);
      setEnrollment(enrollmentRes);
      setMyRequests(requestsRes);

      const nextEffectiveStatus = resolveEffectiveCourseStatus(enrollmentRes);
      const canAccessProtected = Boolean(uid) && (isAdmin || nextEffectiveStatus === 'ACTIVE');

      if (!canAccessProtected) {
        clearProtectedState();
        return;
      }

      const [catalog, userAttempts] = await Promise.all([
        fetchNtetTests(isAdmin),
        fetchUserNtetAttempts(uid),
      ]);
      setTests(catalog);
      setAttempts(userAttempts);
      setActiveSessionTestIds(listLocalActiveSessionTestIds(uid));
    } catch (err) {
      console.error('Failed loading NTET data:', err);
      clearProtectedState();
    } finally {
      setAccessLoading(false);
      setLoading(false);
    }
  }, [clearProtectedState, isAdmin, uid]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleStartTest = async (test: NtetTestMeta) => {
    if (!hasUnlockedAccess) {
      showToast('Active approved NTET course access is required to start this examination.');
      return;
    }
    if (test.status !== 'published') return;
    const priorAttempts = attempts.filter((a) => a.testId === test.id);
    if (!test.allowRetake && priorAttempts.length > 0) {
      showToast('Retake is disabled for this test. Opening your submitted result.');
      void handleReviewAttempt(priorAttempts[0]);
      return;
    }

    setOpeningExam(true);
    try {
      const [questions, savedSession] = await Promise.all([
        fetchNtetTestQuestions(test.id),
        loadNtetSession(uid, test.id),
      ]);
      if (questions.length === 0) {
        showToast('This test has no verified questions yet.');
        return;
      }
      setActiveTest(test);
      setActiveQuestions(questions);
      setActiveSession(savedSession);
      setMode('exam');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to launch CBT examination.');
      await loadData();
    } finally {
      setOpeningExam(false);
    }
  };

  const handleSubmitExam = async (payload: {
    attemptId: string;
    answers: Record<string, number>;
    timeSpentSec: number;
  }) => {
    if (!activeTest || !hasUnlockedAccess) return;
    const evaluated = evaluateNtetAttempt({
      attemptId: payload.attemptId,
      ownerId: uid || 'guest',
      test: activeTest,
      questions: activeQuestions,
      answers: payload.answers,
      timeSpentSec: payload.timeSpentSec,
    });

    const saved = await submitNtetAttempt(uid, evaluated);
    setAttempts((prev) => [saved, ...prev.filter((a) => a.id !== saved.id)]);
    setActiveSessionTestIds(listLocalActiveSessionTestIds(uid));
    setReviewAttempt(saved);
    setReviewTest(activeTest);
    setReviewQuestions(activeQuestions);
    setActiveTest(null);
    setActiveQuestions([]);
    setActiveSession(null);
    setMode('result');
    showToast(`Submitted ${saved.testTitle} · Score: ${saved.score}/${saved.maxScore}`);
  };

  const handleReviewAttempt = async (attempt: NtetAttempt) => {
    if (!hasUnlockedAccess) {
      showToast('Active approved NTET course access is required to view answer keys.');
      return;
    }
    setOpeningExam(true);
    try {
      const matchedTest = tests.find((t) => t.id === attempt.testId) ?? null;
      const questions = await fetchNtetTestQuestions(attempt.testId);
      setReviewAttempt(attempt);
      setReviewTest(matchedTest);
      setReviewQuestions(questions);
      setMode('result');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to open solution review.');
      await loadData();
    } finally {
      setOpeningExam(false);
    }
  };

  if (accessLoading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="w-7 h-7 animate-spin text-[#0F2744] dark:text-amber-400" />
        <p className="text-sm font-semibold">Checking NTET Course Access...</p>
      </div>
    );
  }

  // Strictly block all protected CBT exams, tests, questions, and answer keys unless ACTIVE or Admin
  if (!hasUnlockedAccess) {
    return (
      <NtetLockedCourseView
        config={courseConfig}
        overview={publicOverview}
        enrollment={enrollment}
        effectiveStatus={effectiveStatus}
        latestRequest={myRequests[0] ?? null}
        isSignedIn={Boolean(firebaseUser)}
        studentName={candidateName}
        studentMobile={candidateMobile}
        studentEmail={candidateEmail}
        onPromptSignIn={() => void signInWithGoogle()}
        onRefreshStatus={loadData}
        onContactSupport={() => setActiveView('contact')}
      />
    );
  }

  if (openingExam) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="w-7 h-7 animate-spin text-[#0F2744] dark:text-amber-400" />
        <p className="text-sm font-semibold">Preparing NTET Examination Environment...</p>
      </div>
    );
  }

  if (mode === 'exam' && activeTest) {
    return (
      <NtetCbtExam
        test={activeTest}
        questions={activeQuestions}
        candidateName={candidateName}
        userId={uid}
        initialSession={activeSession}
        onSubmitExam={handleSubmitExam}
        onExit={() => {
          setActiveSessionTestIds(listLocalActiveSessionTestIds(uid));
          setMode('dashboard');
        }}
      />
    );
  }

  if (mode === 'result' && reviewAttempt) {
    const canRevealAnswers = reviewTest?.allowAnswerReview !== false;
    return (
      <NtetResultAnalysis
        attempt={reviewAttempt}
        test={reviewTest}
        questions={canRevealAnswers ? reviewQuestions : []}
        onBackToDashboard={() => setMode('dashboard')}
        onRetake={
          reviewTest && reviewTest.allowRetake
            ? () => {
                void handleStartTest(reviewTest);
              }
            : undefined
        }
      />
    );
  }

  if (mode === 'admin' && isAdmin && uid) {
    return (
      <NtetAdminPanel
        tests={tests}
        actorUid={uid}
        actorName={candidateName}
        actorEmail={candidateEmail}
        onRefreshCatalog={loadData}
        onBackToDashboard={() => {
          setMode('dashboard');
          void loadData();
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      {!isAdmin && enrollment && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/90 dark:bg-emerald-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold">
              NTET Homoeopathy Course Access Active
              <span className="font-normal text-emerald-800/90 dark:text-emerald-300/90">
                {' '}
                · Verified by Admin
              </span>
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            <CalendarClock className="w-3.5 h-3.5" />
            {enrollment.expiryDate
              ? `Valid until ${formatCourseDate(enrollment.expiryDate)}`
              : 'Lifetime Access'}
          </div>
        </div>
      )}

      {isAdmin && (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/25 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
          <span className="inline-flex items-center gap-2 font-semibold">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            Admin Preview Mode · NTET Homoeopathy Course is locked for unpaid students.
          </span>
          <button
            type="button"
            onClick={() => setMode('admin')}
            className="font-bold underline hover:text-amber-700 dark:hover:text-amber-100 cursor-pointer"
          >
            Manage Approvals &amp; Enrollments →
          </button>
        </div>
      )}

      <NtetDashboard
        tests={tests}
        attempts={attempts}
        activeSessionTestIds={activeSessionTestIds}
        isAdmin={isAdmin}
        isSignedIn={Boolean(firebaseUser)}
        loading={loading}
        onStartTest={(test) => void handleStartTest(test)}
        onReviewAttempt={(attempt) => void handleReviewAttempt(attempt)}
        onOpenAdmin={() => setMode('admin')}
        onPromptSignIn={() => void signInWithGoogle()}
      />
    </div>
  );
};
