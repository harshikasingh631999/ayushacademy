import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  History,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { NtetLeaderboardPanel } from './NtetLeaderboardPanel';
import {
  NTET_CATEGORY_LABELS,
  NtetAttempt,
  NtetCategory,
  NtetTestMeta,
} from '../../types/ntet';
import {
  CourseConfig,
  CourseEffectiveStatus,
  CourseEnrollment,
  CoursePaymentRequest,
  formatCourseDate,
  formatCourseDateTime,
  getStatusDisplayMeta,
  isFreeNtetTest,
} from '../../types/courseAccess';

interface NtetDashboardProps {
  tests: NtetTestMeta[];
  attempts: NtetAttempt[];
  activeSessionTestIds: string[];
  isAdmin: boolean;
  isSignedIn: boolean;
  loading: boolean;
  hasPaidAccess: boolean;
  courseConfig: CourseConfig;
  effectiveStatus: CourseEffectiveStatus;
  enrollment: CourseEnrollment | null;
  latestRequest: CoursePaymentRequest | null;
  leaderboardRefreshKey?: number;
  leaderboardFocusScope?: string;
  onStartTest: (test: NtetTestMeta) => void;
  onReviewAttempt: (attempt: NtetAttempt) => void;
  onOpenAdmin: () => void;
  onPromptSignIn: () => void;
  onOpenPurchase: () => void;
  onRefreshAccess: () => Promise<void>;
  onContactSupport: () => void;
}

type CategoryFilter = 'all' | NtetCategory;

function formatDurationMinutes(mins: number): string {
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h 00m`;
  }
  return `${mins} min`;
}

function formatTimeSpent(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export const NtetDashboard: React.FC<NtetDashboardProps> = ({
  tests,
  attempts,
  activeSessionTestIds,
  isAdmin,
  isSignedIn,
  loading,
  hasPaidAccess,
  courseConfig,
  effectiveStatus,
  enrollment,
  latestRequest,
  leaderboardRefreshKey = 0,
  leaderboardFocusScope = 'overall',
  onStartTest,
  onReviewAttempt,
  onOpenAdmin,
  onPromptSignIn,
  onOpenPurchase,
  onRefreshAccess,
  onContactSupport,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefreshAccess();
    } finally {
      setRefreshing(false);
    }
  };

  const statusMeta = getStatusDisplayMeta(effectiveStatus);
  const showOriginalStrike = courseConfig.originalPriceInr > courseConfig.priceInr;

  const publishedTests = useMemo(
    () => tests.filter((t) => t.status === 'published'),
    [tests]
  );

  const upcomingTests = useMemo(
    () => tests.filter((t) => t.status === 'upcoming'),
    [tests]
  );

  const mockTests = useMemo(
    () => publishedTests.filter((t) => t.category !== 'previous_year'),
    [publishedTests]
  );

  const previousYearPapers = useMemo(
    () => publishedTests.filter((t) => t.category === 'previous_year'),
    [publishedTests]
  );

  const isTestUnlockedForStudents = (test: NtetTestMeta): boolean =>
    typeof test.isFree === 'boolean' ? test.isFree : isFreeNtetTest(test.id);

  const testsById = useMemo(() => {
    const map = new Map<string, NtetTestMeta>();
    for (const t of tests) {
      map.set(t.id, t);
    }
    return map;
  }, [tests]);

  const unlockedPyqCount = useMemo(
    () => previousYearPapers.filter((t) => isTestUnlockedForStudents(t)).length,
    [previousYearPapers]
  );

  const unlockedMockCount = useMemo(
    () => mockTests.filter((t) => isTestUnlockedForStudents(t)).length,
    [mockTests]
  );

  const lockedPublishedCount = Math.max(
    0,
    publishedTests.length - unlockedPyqCount - unlockedMockCount
  );

  const availableYears = useMemo(() => {
    const years = new Set<number>();
    tests.forEach((t) => {
      if (t.examYear) years.add(t.examYear);
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [tests]);

  const stats = useMemo(() => {
    const attemptedCount = attempts.length;
    const percentages = attempts
      .filter((a) => a.maxScore > 0)
      .map((a) => Math.max(0, Math.round((a.score / a.maxScore) * 1000) / 10));

    const bestPct = percentages.length > 0 ? Math.max(...percentages) : null;
    const avgPct =
      percentages.length > 0
        ? Math.round((percentages.reduce((acc, v) => acc + v, 0) / percentages.length) * 10) / 10
        : null;

    return {
      availableMocks: mockTests.length,
      availablePyqs: previousYearPapers.length,
      attemptedTests: attemptedCount,
      bestScore: bestPct !== null ? `${bestPct}%` : '—',
      averageScore: avgPct !== null ? `${avgPct}%` : '—',
      upcomingCount: upcomingTests.length,
    };
  }, [attempts, mockTests.length, previousYearPapers.length, upcomingTests.length]);

  const attemptsByTestId = useMemo(() => {
    const map = new Map<string, NtetAttempt[]>();
    for (const a of attempts) {
      const list = map.get(a.testId) ?? [];
      list.push(a);
      map.set(a.testId, list);
    }
    return map;
  }, [attempts]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...publishedTests, ...upcomingTests].filter((t) => {
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (selectedYear !== 'all' && String(t.examYear) !== selectedYear) return false;
      if (q) {
        const hay = `${t.title} ${t.description} ${t.examYear} ${NTET_CATEGORY_LABELS[t.category]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publishedTests, upcomingTests, categoryFilter, selectedYear, searchQuery]);

  // Subject-wise cumulative student performance across attempts
  const subjectAnalytics = useMemo(() => {
    const map = new Map<string, { total: number; correct: number; incorrect: number }>();
    for (const attempt of attempts) {
      for (const s of attempt.subjectStats || []) {
        const cur = map.get(s.subject) ?? { total: 0, correct: 0, incorrect: 0 };
        cur.total += s.total;
        cur.correct += s.correct;
        cur.incorrect += s.incorrect;
        map.set(s.subject, cur);
      }
    }
    return Array.from(map.entries())
      .map(([subject, v]) => {
        const attempted = v.correct + v.incorrect;
        const accuracy = attempted > 0 ? Math.round((v.correct / attempted) * 1000) / 10 : 0;
        return { subject, ...v, accuracy };
      })
      .sort((a, b) => b.total - a.total);
  }, [attempts]);

  const renderTestCard = (test: NtetTestMeta) => {
    const testAttempts = attemptsByTestId.get(test.id) ?? [];
    const latestAttempt = testAttempts[0];
    const hasActiveSession = activeSessionTestIds.includes(test.id);
    const isUpcoming = test.status === 'upcoming';
    const canRetake = test.allowRetake || testAttempts.length === 0;
    const isFreePaper = isTestUnlockedForStudents(test);
    const isLocked = !hasPaidAccess && !isFreePaper;

    return (
      <article
        key={test.id}
        className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-colors ${
          isLocked
            ? 'border-amber-200/90 dark:border-amber-900/50 bg-slate-50/70 dark:bg-slate-900/90 hover:border-amber-400/70'
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1D3E6E]/40 dark:hover:border-amber-500/40'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1D3E6E] dark:text-amber-400">
              {NTET_CATEGORY_LABELS[test.category]} · {test.examYear}
            </span>
            {isUpcoming ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 px-2 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                <Calendar className="w-3.5 h-3.5" /> Upcoming
              </span>
            ) : isFreePaper ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" /> FREE – Open Access
              </span>
            ) : isLocked ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                <Lock className="w-3 h-3" /> Premium Access Required
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked · Verified Key
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-[#0F2744] dark:text-white leading-snug mb-2 flex items-start gap-2">
            {isLocked && (
              <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
            )}
            <span>{test.title}</span>
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-4">
            {test.description}
          </p>

          <dl className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 p-3 text-center mb-4">
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Questions</dt>
              <dd className="text-sm font-bold text-[#0F2744] dark:text-white tabular-nums">
                {test.totalQuestions}
              </dd>
            </div>
            <div className="border-x border-slate-200 dark:border-slate-800">
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Duration</dt>
              <dd className="text-sm font-bold text-[#0F2744] dark:text-white tabular-nums">
                {formatDurationMinutes(test.durationMins)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Marking</dt>
              <dd className="text-sm font-bold text-[#0F2744] dark:text-white tabular-nums">
                +{test.marksPerQuestion} / {test.negativeMarks > 0 ? `-${test.negativeMarks}` : '0'}
              </dd>
            </div>
          </dl>

          {isLocked && (
            <div className="mb-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-3 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong>Premium Access Required</strong> —{' '}
                {effectiveStatus === 'PENDING'
                  ? 'Your enrollment request is pending Super Admin approval. This test unlocks automatically once approved.'
                  : 'This NTET test is locked. Request NTET Course Access to unlock this paper, verified answer key & explanations.'}
              </span>
            </div>
          )}

          {latestAttempt && !isLocked && (
            <div className="mb-4 flex items-center justify-between rounded-xl bg-[#0F2744]/5 dark:bg-slate-800/60 px-3 py-2 text-xs">
              <span className="text-slate-600 dark:text-slate-300">
                Last Score:{' '}
                <strong className="text-[#0F2744] dark:text-white tabular-nums">
                  {latestAttempt.score}/{latestAttempt.maxScore}
                </strong>{' '}
                ({latestAttempt.accuracy}% accuracy)
              </span>
              <button
                type="button"
                onClick={() => onReviewAttempt(latestAttempt)}
                className="font-semibold text-[#1D3E6E] dark:text-amber-400 hover:underline cursor-pointer"
              >
                {test.allowAnswerReview === false ? 'Scorecard' : 'Review'}
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {isUpcoming ? (
            <button
              type="button"
              disabled
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-500 dark:text-slate-400 cursor-not-allowed"
            >
              <Clock className="w-4 h-4" />
              Scheduled Upcoming Test
            </button>
          ) : isLocked ? (
            effectiveStatus === 'PENDING' ? (
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 px-4 py-2.5 text-sm font-semibold cursor-not-allowed"
              >
                <Lock className="w-4 h-4" />
                <span>Premium Access Required · Pending Approval</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenPurchase}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2744] to-[#1D3E6E] hover:opacity-95 text-white px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer"
              >
                <Lock className="w-4 h-4 text-amber-300" />
                <span>Premium Access Required</span>
              </button>
            )
          ) : hasActiveSession ? (
            <button
              type="button"
              onClick={() => onStartTest(test)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#B88A2E] hover:bg-[#9E7524] text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Resume In-Progress Exam
            </button>
          ) : canRetake ? (
            <button
              type="button"
              onClick={() => onStartTest(test)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] dark:bg-amber-600 dark:hover:bg-amber-500 text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              {latestAttempt ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {latestAttempt
                ? 'Retake CBT Test'
                : isFreePaper
                  ? 'Start Free CBT Examination'
                  : 'Start CBT Examination'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => latestAttempt && onReviewAttempt(latestAttempt)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-semibold text-[#0F2744] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <BarChart3 className="w-4 h-4" />
              View Submitted Result
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Institutional Exam Header */}
      <section className="rounded-2xl bg-[#0F2744] text-white p-6 sm:p-8 shadow-sm border border-[#1D3E6E]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-300 mb-2">
              <Award className="w-4 h-4" />
              AYUSH UNIVERSE · Computer-Based Test Center
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              NTET HOMOEOPATHY
            </h1>
            <p className="text-base sm:text-lg font-medium text-amber-200/95 mt-1">
              National Teachers Eligibility Test Preparation
            </p>
            <p className="text-sm text-slate-200/90 mt-2.5 leading-relaxed">
              Practice like a real examination. Prepare for your teaching career.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('ntet-leaderboard-section')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              All India Leaderboard
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B88A2E] hover:bg-[#a17825] text-white px-4 py-2.5 text-sm font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Panel · Papers &amp; Rankings
              </button>
            )}
            {!isSignedIn && (
              <button
                type="button"
                onClick={onPromptSignIn}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign In to Sync Scores
              </button>
            )}
          </div>
        </div>

        {/* 6 Required Dashboard KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-7 pt-6 border-t border-white/15">
          {[
            { label: 'Available Mock Tests', value: String(stats.availableMocks) },
            { label: 'Previous Year Papers', value: String(stats.availablePyqs) },
            { label: 'Attempted Tests', value: String(stats.attemptedTests) },
            { label: 'Best Score', value: stats.bestScore },
            { label: 'Average Score', value: stats.averageScore },
            { label: 'Upcoming Tests', value: String(stats.upcomingCount) },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white/8 border border-white/10 px-3.5 py-3"
            >
              <p className="text-[11px] font-medium text-slate-300 leading-tight">{kpi.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-white mt-1 tabular-nums">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* NTET Course Access & Enrollment Approval Card (Visible to Unapproved / Pending / Rejected / Expired Students) */}
      {!hasPaidAccess && (
        <section
          aria-label="NTET Course Enrollment Approval"
          className="rounded-2xl border-2 border-[#B88A2E]/40 bg-gradient-to-br from-amber-50/90 via-white to-emerald-50/60 dark:from-[#132336] dark:via-[#111E2C] dark:to-[#102620] p-5 sm:p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#B88A2E] text-white px-2.5 py-1 text-xs font-extrabold tracking-wide shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  Manual Enrollment Approval
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {unlockedPyqCount} PYQ + {unlockedMockCount} Mock Test Unlocked · {lockedPublishedCount} Locked
                </span>
                {isSignedIn && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2744] dark:text-white leading-snug">
                Unlock Complete NTET Homoeopathy Course &amp; Test Series
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Practice <strong>NTET 2024 Original PYQ</strong> and{' '}
                <strong>NTET Mock Test 1</strong> completely free right below. Request NTET Course
                Access directly from your student account to unlock all remaining Original PYQ
                papers (2025 &amp; 2026), full-length Mock Tests, verified answer keys, and
                detailed explanations once approved by the Super Admin.
              </p>
            </div>

            {/* Direct Enrollment Request CTA Card */}
            <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 p-4 sm:p-5 lg:min-w-[290px] space-y-3 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Course Access
                </span>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  {courseConfig.defaultValidityDays > 0
                    ? `${courseConfig.defaultValidityDays} Days Access`
                    : 'Lifetime Access'}
                </span>
              </div>

              {showOriginalStrike ? (
                <div className="flex items-baseline gap-2.5">
                  <span
                    aria-label={`Original fee rupees ${courseConfig.originalPriceInr}`}
                    className="text-base sm:text-lg font-semibold text-slate-400 line-through tabular-nums"
                  >
                    ₹{courseConfig.originalPriceInr.toLocaleString('en-IN')}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#0F2744] dark:text-amber-300 tabular-nums">
                    ₹{courseConfig.priceInr.toLocaleString('en-IN')}
                  </span>
                  <span className="rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    Admin Approved
                  </span>
                </div>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Direct enrollment request — no receipt upload required.
                </p>
              )}

              {effectiveStatus === 'PENDING' ? (
                <button
                  type="button"
                  disabled
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 px-4 py-2.5 text-sm font-bold cursor-not-allowed"
                >
                  <Clock className="w-4 h-4" />
                  Pending Approval
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenPurchase}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F2744] to-[#0D5944] hover:opacity-95 text-white px-4 py-2.5 text-sm font-bold shadow-sm transition-all cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-amber-300" />
                  Request NTET Course Access
                </button>
              )}

              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <button
                  type="button"
                  onClick={onContactSupport}
                  className="inline-flex items-center gap-1 font-semibold text-[#1D3E6E] dark:text-amber-400 hover:underline cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Contact Support
                </button>
                {isSignedIn && (
                  <button
                    type="button"
                    disabled={refreshing}
                    onClick={() => void handleRefresh()}
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F2744] dark:hover:text-white cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                    Refresh Status
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Enrollment Request Status Feedback Strip */}
          {isSignedIn && effectiveStatus === 'PENDING' && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    Your enrollment request has been submitted successfully. Please wait for admin
                    approval.
                  </p>
                  {latestRequest && (
                    <p className="text-xs opacity-90 mt-0.5">
                      Course:{' '}
                      <span className="font-semibold">
                        {latestRequest.courseTitle || courseConfig.title}
                      </span>{' '}
                      · Requested: {formatCourseDateTime(latestRequest.submittedAt)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {isSignedIn &&
            (effectiveStatus === 'REJECTED' ||
              effectiveStatus === 'REVOKED' ||
              effectiveStatus === 'EXPIRED') && (
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-4 py-3 text-xs sm:text-sm text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">
                    {effectiveStatus === 'REJECTED'
                      ? 'Your previous NTET enrollment request was rejected.'
                      : effectiveStatus === 'REVOKED'
                        ? 'Your NTET course access has been revoked by the administrator.'
                        : `Your NTET course access expired on ${formatCourseDate(enrollment?.expiryDate)}.`}
                  </p>
                  {enrollment?.adminNote && (
                    <p className="text-xs mt-0.5">Admin Note: {enrollment.adminNote}</p>
                  )}
                  <p className="text-xs opacity-90 mt-0.5">
                    You can still attempt the 2 FREE – Open Access papers, or click{' '}
                    <strong>Request NTET Course Access</strong> to submit a fresh enrollment
                    request.
                  </p>
                </div>
              </div>
            )}
        </section>
      )}

      {/* Two Primary Categories: Previous Year Papers & Mock Test Series */}
      <section aria-label="NTET Examination Categories" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category 1: Previous Year Papers */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#0F2744]/8 dark:bg-slate-800 flex items-center justify-center text-[#0F2744] dark:text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                    1. Previous Year Papers
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Official year-wise NTA NTET original question papers
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-[#0F2744] dark:text-white tabular-nums">
                {previousYearPapers.length} Published
              </span>
            </div>

            {previousYearPapers.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50 p-4">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Official NTET Previous Year Papers
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  No official NTET previous year paper has been published yet. To uphold strict academic
                  accuracy, verified year-wise NTET question papers are published here only after complete
                  question and answer-key verification by the administrator.
                </p>
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5">
                {previousYearPapers.slice(0, 4).map((pyq) => {
                  const isFreePaper = isTestUnlockedForStudents(pyq);
                  const isLocked = !hasPaidAccess && !isFreePaper;
                  return (
                    <li
                      key={pyq.id}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                        isLocked
                          ? 'bg-amber-50/40 dark:bg-slate-950/60 border-amber-200/70 dark:border-amber-900/50'
                          : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200/70 dark:border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {isLocked && (
                            <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                          )}
                          <p className="text-sm font-semibold text-[#0F2744] dark:text-white truncate">
                            {pyq.title}
                          </p>
                          {isFreePaper ? (
                            <span className="inline-flex items-center rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                              FREE – Open Access
                            </span>
                          ) : isLocked ? (
                            <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-300 shrink-0">
                              <Lock className="w-2.5 h-2.5" />
                              Premium Access Required
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                          {pyq.examYear} · {pyq.totalQuestions} MCQs · {pyq.totalMarks} Marks ·{' '}
                          {formatDurationMinutes(pyq.durationMins)}
                        </p>
                      </div>
                      {isLocked ? (
                        <button
                          type="button"
                          onClick={onOpenPurchase}
                          className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          Locked
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onStartTest(pyq)}
                          className="shrink-0 rounded-lg bg-[#0F2744] hover:bg-[#1D3E6E] dark:bg-amber-600 dark:hover:bg-amber-500 text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {activeSessionTestIds.includes(pyq.id) ? 'Resume' : 'Start CBT'}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCategoryFilter('previous_year')}
              className="text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 hover:underline"
            >
              Filter Previous Year Papers →
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-xs font-semibold text-[#B88A2E] hover:underline"
              >
                + Upload Verified PYQ
              </button>
            )}
          </div>
        </div>

        {/* Category 2: Mock Test Series */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#B88A2E]/15 flex items-center justify-center text-[#9E7524] dark:text-amber-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                    2. Mock Test Series
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Full-length CBT simulations, subject-wise drills &amp; practice sets
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-[#0F2744] dark:text-white tabular-nums">
                {mockTests.length} Live
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {mockTests.slice(0, 6).map((mock) => {
                const isFreePaper = isTestUnlockedForStudents(mock);
                const isLocked = !hasPaidAccess && !isFreePaper;
                return (
                  <li
                    key={mock.id}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 ${
                      isLocked
                        ? 'bg-amber-50/40 dark:bg-slate-950/60 border-amber-200/70 dark:border-amber-900/50'
                        : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200/70 dark:border-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {isLocked && (
                          <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                        )}
                        <p className="text-sm font-semibold text-[#0F2744] dark:text-white truncate">
                          {mock.title}
                        </p>
                        {isFreePaper ? (
                          <span className="inline-flex items-center rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                            FREE – Open Access
                          </span>
                        ) : isLocked ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-1.5 py-0.5 text-[10px] font-bold text-amber-900 dark:text-amber-300 shrink-0">
                            <Lock className="w-2.5 h-2.5" />
                            Premium Access Required
                          </span>
                        ) : null}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                        {mock.totalQuestions} Verified MCQs · {formatDurationMinutes(mock.durationMins)} · +
                        {mock.marksPerQuestion} / {mock.negativeMarks > 0 ? `-${mock.negativeMarks}` : 'No Negative'}
                      </p>
                    </div>
                    {isLocked ? (
                      <button
                        type="button"
                        onClick={onOpenPurchase}
                        className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Lock className="w-3 h-3" />
                        Locked
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartTest(mock)}
                        className="shrink-0 rounded-lg bg-[#0F2744] hover:bg-[#1D3E6E] dark:bg-amber-600 dark:hover:bg-amber-500 text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {activeSessionTestIds.includes(mock.id) ? 'Resume' : 'Start CBT'}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCategoryFilter('full_mock')}
              className="text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 hover:underline"
            >
              Browse All Mock Tests →
            </button>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              NTA-style 5-state palette &amp; live timer
            </span>
          </div>
        </div>
      </section>

      {/* Full Test Catalog with Filters & Search */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0F2744] dark:text-white">
              Examination Catalog
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Select a verified examination below to enter the distraction-free CBT interface.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NTET papers..."
                className="w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D3E6E]/30"
              />
            </div>

            {availableYears.length > 0 && (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <select
                  aria-label="Filter by examination year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="bg-transparent text-slate-700 dark:text-slate-200 text-xs font-semibold focus:outline-none"
                >
                  <option value="all">All Years</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={String(yr)}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          {(
            [
              ['all', 'All Tests'],
              ['previous_year', 'Previous Year Papers'],
              ['full_mock', 'Full-Length Mock Tests'],
              ['subject_wise', 'Subject-Wise Tests'],
              ['practice', 'Practice Tests'],
            ] as const
          ).map(([key, label]) => {
            const active = categoryFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCategoryFilter(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-64 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 animate-pulse"
              />
            ))}
          </div>
        ) : filteredCatalog.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
            <p className="text-base font-semibold text-[#0F2744] dark:text-white">
              {categoryFilter === 'previous_year'
                ? 'No Verified Previous Year Papers Published Yet'
                : 'No Matching NTET Tests Found'}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-lg mx-auto">
              {categoryFilter === 'previous_year'
                ? 'Official NTET previous year papers (2024, 2025, and future years) will appear here once uploaded and verified by the administrator. Meanwhile, practice with NTET Mock Test 1 and NTET Mock Test 2.'
                : 'Try clearing your search filter or switch to All Tests to view available verified NTET mock tests.'}
            </p>
            {categoryFilter !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('all');
                  setSearchQuery('');
                  setSelectedYear('all');
                }}
                className="mt-4 rounded-xl bg-[#0F2744] text-white px-4 py-2 text-xs font-semibold hover:bg-[#1D3E6E] transition-colors"
              >
                Show All Available Tests
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCatalog.map(renderTestCard)}
          </div>
        )}
      </section>

      {/* Live All India Leaderboard & My Performance Overview */}
      <NtetLeaderboardPanel
        isSignedIn={isSignedIn}
        refreshKey={leaderboardRefreshKey}
        initialScope={leaderboardFocusScope}
        onPromptSignIn={onPromptSignIn}
      />

      {/* Student Performance Dashboard & Attempt History */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <History className="w-5 h-5 text-[#0F2744] dark:text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                Student Performance &amp; Attempt History
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real attempt records, domain accuracy analytics, and complete question-wise solution review.
              </p>
            </div>
          </div>
          {!isSignedIn && attempts.length > 0 && (
            <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">
              Saved locally on this device · Sign in to sync across devices
            </span>
          )}
        </div>

        {attempts.length === 0 ? (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200/70 dark:border-slate-800 p-6 text-center">
            <TrendingUp className="w-7 h-7 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No NTET Attempts Recorded Yet
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Complete the NTET 2026 Original Question Paper or any NTET Mock Test to unlock your
              personal score analytics, subject-wise breakdown, and detailed solution review.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Attempt History Table */}
            <div className="xl:col-span-2 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3 font-semibold">Test</th>
                    <th className="py-2.5 px-3 font-semibold">Score</th>
                    <th className="py-2.5 px-3 font-semibold">Accuracy</th>
                    <th className="py-2.5 px-3 font-semibold">Time</th>
                    <th className="py-2.5 pl-3 font-semibold text-right">Solutions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {attempts.map((attempt) => {
                    const pct =
                      attempt.maxScore > 0
                        ? Math.max(0, Math.round((attempt.score / attempt.maxScore) * 1000) / 10)
                        : 0;
                    return (
                      <tr key={attempt.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#0F2744] dark:text-white">
                            {attempt.testTitle}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {new Date(attempt.createdAt).toLocaleString(undefined, {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </td>
                        <td className="py-3 px-3 tabular-nums">
                          <span className="font-bold text-[#0F2744] dark:text-white">
                            {attempt.score}/{attempt.maxScore}
                          </span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400">
                            {pct}%
                          </span>
                        </td>
                        <td className="py-3 px-3 tabular-nums">
                          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                            {attempt.accuracy}%
                          </span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400">
                            {attempt.correctCount}C · {attempt.incorrectCount}W · {attempt.unattemptedCount}U
                          </span>
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {formatTimeSpent(attempt.timeSpentSec)}
                        </td>
                        <td className="py-3 pl-3 text-right">
                          {!hasPaidAccess &&
                          !(testsById.has(attempt.testId)
                            ? isTestUnlockedForStudents(testsById.get(attempt.testId)!)
                            : isFreeNtetTest(attempt.testId)) ? (
                            <button
                              type="button"
                              onClick={onOpenPurchase}
                              className="inline-flex items-center gap-1 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 cursor-pointer"
                            >
                              <Lock className="w-3 h-3" />
                              Premium Access Required
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onReviewAttempt(attempt)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              Review
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Domain Mastery Analytics */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
              <h3 className="text-sm font-bold text-[#0F2744] dark:text-white mb-3">
                Subject-Wise Accuracy Trend
              </h3>
              <div className="space-y-3">
                {subjectAnalytics.slice(0, 8).map((item) => (
                  <div key={item.subject}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-slate-700 dark:text-slate-300 truncate pr-2">
                        {item.subject}
                      </span>
                      <span className="font-bold text-[#0F2744] dark:text-white tabular-nums shrink-0">
                        {item.accuracy}% ({item.correct}/{item.total})
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D3E6E] dark:bg-amber-500 transition-all"
                        style={{ width: `${Math.min(100, Math.max(0, item.accuracy))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
