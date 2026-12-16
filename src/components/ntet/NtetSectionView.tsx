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
  isFreeNtetTest,
  resolveEffectiveCourseStatus,
} from '../../types/courseAccess';
import {
  clearNtetSession,
  fetchNtetTestQuestions,
  fetchNtetTests,
  fetchUserNtetAttempts,
  listLocalActiveSessionTestIds,
  loadNtetSession,
  submitNtetAttempt,
} from '../../lib/ntetService';
import {
  submitNtetAttemptServer,
  syncMyNtetAttemptsServer,
} from '../../lib/ntetLeaderboardService';
import {
  fetchMyNtetEnrollment,
  fetchMyNtetPaymentRequests,
  fetchNtetCourseConfig,
} from '../../lib/courseAccessService';
import { NtetDashboard } from './NtetDashboard';
import { NtetCbtExam } from './NtetCbtExam';
import { NtetResultAnalysis } from './NtetResultAnalysis';
import { NtetAdminPanel } from './NtetAdminPanel';
import { NtetPurchaseModal } from './NtetPurchaseModal';

type NtetInternalMode = 'dashboard' | 'exam' | 'result' | 'admin';

export const NtetSectionView: React.FC = () => {
  const { firebaseUser, profile, isAdmin, openAuthModal, showToast, setActiveView } =
    useAcademy();
  const uid = firebaseUser?.uid ?? null;
  const candidateName = profile?.fullName || firebaseUser?.displayName || 'NTET Candidate';
  const candidateEmail = firebaseUser?.email || profile?.email || '';
  const candidateMobile = profile?.mobile || '';

  const [mode, setMode] = useState<NtetInternalMode>('dashboard');
  const [courseConfig, setCourseConfig] = useState<CourseConfig>(DEFAULT_NTET_COURSE_CONFIG);
  const [enrollment, setEnrollment] = useState<CourseEnrollment | null>(null);
  const [myRequests, setMyRequests] = useState<CoursePaymentRequest[]>([]);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);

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
  const [reviewRankInfo, setReviewRankInfo] = useState<{
    testRank: number | null;
    totalTestParticipants: number;
    overallRank: number | null;
    totalOverallParticipants: number;
  } | null>(null);
  const [leaderboardRefreshKey, setLeaderboardRefreshKey] = useState(0);
  const [leaderboardFocusScope, setLeaderboardFocusScope] = useState<string>('overall');

  const effectiveStatus = resolveEffectiveCourseStatus(enrollment);
  const hasPaidAccess = Boolean(uid) && (isAdmin || effectiveStatus === 'ACTIVE');

  const canAccessTestId = useCallback(
    (testId: string, isFreeFlag?: boolean) => {
      const effectiveFree =
        typeof isFreeFlag === 'boolean' ? isFreeFlag : isFreeNtetTest(testId);
      return hasPaidAccess || effectiveFree;
    },
    [hasPaidAccess]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [configRes, enrollmentRes, requestsRes, catalog, userAttempts] = await Promise.all([
        fetchNtetCourseConfig().catch(() => DEFAULT_NTET_COURSE_CONFIG),
        uid ? fetchMyNtetEnrollment(uid).catch(() => null) : Promise.resolve(null),
        uid ? fetchMyNtetPaymentRequests(uid).catch(() => []) : Promise.resolve([]),
        fetchNtetTests(isAdmin).catch((err) => {
          console.error('Failed fetching NTET tests:', err);
          return [];
        }),
        fetchUserNtetAttempts(uid).catch(() => []),
      ]);

      setCourseConfig(configRes);
      setEnrollment(enrollmentRes);
      setMyRequests(requestsRes);
      setTests(catalog);
      setAttempts(userAttempts);
      setActiveSessionTestIds(listLocalActiveSessionTestIds(uid));
    } catch (err) {
      console.error('Failed loading NTET data:', err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin, uid]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Silently sync any prior completed attempts for signed-in students into the server leaderboard
  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    void syncMyNtetAttemptsServer()
      .then((res) => {
        if (!cancelled && res.syncedCount > 0) {
          setLeaderboardRefreshKey((k) => k + 1);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [uid]);

  const handleOpenPurchase = useCallback(() => {
    if (!firebaseUser) {
      showToast('Please log in or sign up to request NTET Course Access.');
      openAuthModal('login', { stayOnCurrentView: true });
      return;
    }
    if (effectiveStatus === 'PENDING') {
      showToast(
        'Your enrollment request is pending Super Admin approval. Course access will unlock automatically once approved.'
      );
      return;
    }
    setPurchaseModalOpen(true);
  }, [effectiveStatus, firebaseUser, showToast, openAuthModal]);

  const handleStartTest = async (test: NtetTestMeta) => {
    if (!canAccessTestId(test.id, test.isFree)) {
      showToast(
        'Premium Access Required: This NTET test is locked. Request NTET Course Access to unlock.'
      );
      handleOpenPurchase();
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
      showToast(
        err instanceof Error
          ? err.message
          : 'This test is locked. Request NTET Course Access and wait for Super Admin approval to unlock.'
      );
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
    if (!activeTest || !canAccessTestId(activeTest.id, activeTest.isFree)) return;

    let saved: NtetAttempt;
    let rankInfo: {
      testRank: number | null;
      totalTestParticipants: number;
      overallRank: number | null;
      totalOverallParticipants: number;
    } | null = null;

    if (uid) {
      try {
        const serverRes = await submitNtetAttemptServer({
          attemptId: payload.attemptId,
          testId: activeTest.id,
          answers: payload.answers,
          timeSpentSec: payload.timeSpentSec,
        });
        saved = serverRes.attempt;
        rankInfo = {
          testRank: serverRes.testRank,
          totalTestParticipants: serverRes.totalTestParticipants,
          overallRank: serverRes.overallRank,
          totalOverallParticipants: serverRes.totalOverallParticipants,
        };
        await clearNtetSession(uid, activeTest.id);
        setLeaderboardRefreshKey((k) => k + 1);
      } catch (err) {
        console.warn('Server NTET submission failed, using fallback save:', err);
        const evaluated = evaluateNtetAttempt({
          attemptId: payload.attemptId,
          ownerId: uid,
          test: activeTest,
          questions: activeQuestions,
          answers: payload.answers,
          timeSpentSec: payload.timeSpentSec,
        });
        saved = await submitNtetAttempt(
          uid,
          evaluated,
          profile?.fullName || firebaseUser?.displayName || undefined
        );
        setLeaderboardRefreshKey((k) => k + 1);
      }
    } else {
      // Guest on FREE open-access paper: local scorecard only (never written to All India Leaderboard)
      const evaluated = evaluateNtetAttempt({
        attemptId: payload.attemptId,
        ownerId: 'guest',
        test: activeTest,
        questions: activeQuestions,
        answers: payload.answers,
        timeSpentSec: payload.timeSpentSec,
      });
      saved = await submitNtetAttempt(null, evaluated);
    }

    setAttempts((prev) => [saved, ...prev.filter((a) => a.id !== saved.id)]);
    setActiveSessionTestIds(listLocalActiveSessionTestIds(uid));
    setReviewAttempt(saved);
    setReviewTest(activeTest);
    setReviewQuestions(activeQuestions);
    setReviewRankInfo(rankInfo);
    setActiveTest(null);
    setActiveQuestions([]);
    setActiveSession(null);
    setMode('result');
    showToast(
      rankInfo?.testRank
        ? `Submitted ${saved.testTitle} · Score: ${saved.score}/${saved.maxScore} · AIR #${rankInfo.testRank}`
        : `Submitted ${saved.testTitle} · Score: ${saved.score}/${saved.maxScore}`
    );
  };

  const handleReviewAttempt = async (attempt: NtetAttempt) => {
    const matchedTest = tests.find((t) => t.id === attempt.testId) ?? null;
    if (!canAccessTestId(attempt.testId, matchedTest?.isFree)) {
      showToast(
        'Premium Access Required: Request NTET Course Access and wait for Super Admin approval to review locked papers.'
      );
      handleOpenPurchase();
      return;
    }
    setOpeningExam(true);
    try {
      const questions = await fetchNtetTestQuestions(attempt.testId);
      setReviewAttempt(attempt);
      setReviewTest(matchedTest);
      setReviewQuestions(questions);
      setReviewRankInfo(null);
      setMode('result');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to open solution review.');
      await loadData();
    } finally {
      setOpeningExam(false);
    }
  };

  if (openingExam) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
        <Loader2 className="w-7 h-7 animate-spin text-[#0F2744] dark:text-amber-400" />
        <p className="text-sm font-semibold">Preparing NTET Examination Environment...</p>
      </div>
    );
  }

  if (mode === 'exam' && activeTest && canAccessTestId(activeTest.id, activeTest.isFree)) {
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

  if (mode === 'result' && reviewAttempt && canAccessTestId(reviewAttempt.testId, reviewTest?.isFree)) {
    const canRevealAnswers = reviewTest?.allowAnswerReview !== false;
    return (
      <NtetResultAnalysis
        attempt={reviewAttempt}
        test={reviewTest}
        questions={canRevealAnswers ? reviewQuestions : []}
        isSignedIn={Boolean(firebaseUser)}
        rankInfo={reviewRankInfo}
        onPromptSignIn={() => openAuthModal('login', { stayOnCurrentView: true })}
        onViewLeaderboard={(testScope) => {
          setLeaderboardFocusScope(testScope || 'overall');
          setLeaderboardRefreshKey((k) => k + 1);
          setMode('dashboard');
          window.setTimeout(() => {
            document
              .getElementById('ntet-leaderboard-section')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 120);
        }}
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
      {!isAdmin && hasPaidAccess && enrollment && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/90 dark:bg-emerald-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold">
              NTET Homoeopathy Test Series Active
              <span className="font-normal text-emerald-800/90 dark:text-emerald-300/90">
                {' '}
                · All PYQs, Mock Tests, Answer Keys &amp; Explanations Unlocked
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

      {isAdmin && (() => {
        const publishedList = tests.filter((t) => t.status === 'published');
        const unlockedPyqs = publishedList.filter(
          (t) =>
            t.category === 'previous_year' &&
            (typeof t.isFree === 'boolean' ? t.isFree : isFreeNtetTest(t.id))
        ).length;
        const unlockedMocks = publishedList.filter(
          (t) =>
            t.category !== 'previous_year' &&
            (typeof t.isFree === 'boolean' ? t.isFree : isFreeNtetTest(t.id))
        ).length;
        const lockedCount = Math.max(0, publishedList.length - unlockedPyqs - unlockedMocks);
        return (
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/25 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
            <span className="inline-flex items-center gap-2 font-semibold">
              <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              Admin Preview · {unlockedPyqs} PYQ + {unlockedMocks} Mock Test Unlocked for Students ·{' '}
              {lockedCount} Test{lockedCount === 1 ? '' : 's'} Locked (Premium Access Required).
            </span>
            <button
              type="button"
              onClick={() => setMode('admin')}
              className="font-bold underline hover:text-amber-700 dark:hover:text-amber-100 cursor-pointer"
            >
              Manage Test Locks &amp; Approvals →
            </button>
          </div>
        );
      })()}

      <NtetDashboard
        tests={tests}
        attempts={attempts}
        activeSessionTestIds={activeSessionTestIds}
        isAdmin={isAdmin}
        isSignedIn={Boolean(firebaseUser)}
        loading={loading}
        hasPaidAccess={hasPaidAccess}
        courseConfig={courseConfig}
        effectiveStatus={effectiveStatus}
        enrollment={enrollment}
        latestRequest={myRequests[0] ?? null}
        leaderboardRefreshKey={leaderboardRefreshKey}
        leaderboardFocusScope={leaderboardFocusScope}
        onStartTest={(test) => void handleStartTest(test)}
        onReviewAttempt={(attempt) => void handleReviewAttempt(attempt)}
        onOpenAdmin={() => setMode('admin')}
        onPromptSignIn={() => openAuthModal('login', { stayOnCurrentView: true })}
        onOpenPurchase={handleOpenPurchase}
        onRefreshAccess={loadData}
        onContactSupport={() => setActiveView('contact')}
      />

      {firebaseUser && (
        <NtetPurchaseModal
          open={purchaseModalOpen}
          config={courseConfig}
          defaultName={candidateName}
          defaultMobile={candidateMobile}
          studentEmail={candidateEmail}
          onClose={() => setPurchaseModalOpen(false)}
          onSubmitted={async () => {
            await loadData();
          }}
        />
      )}
    </div>
  );
};
