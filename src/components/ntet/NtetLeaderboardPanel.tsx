import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Clock,
  Crown,
  Loader2,
  LogIn,
  Medal,
  Minus,
  RefreshCw,
  Search,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import {
  fetchMyNtetPerformance,
  fetchNtetLeaderboard,
  formatDurationShort,
} from '../../lib/ntetLeaderboardService';
import type {
  NtetLeaderboardResponse,
  NtetLeaderboardTopFilter,
  NtetMyPerformanceSummary,
} from '../../types/ntetLeaderboard';

interface NtetLeaderboardPanelProps {
  isSignedIn: boolean;
  refreshKey?: number;
  initialScope?: string;
  onPromptSignIn: () => void;
}

const TOP_FILTER_OPTIONS: NtetLeaderboardTopFilter[] = [10, 50, 100];

export const NtetLeaderboardPanel: React.FC<NtetLeaderboardPanelProps> = ({
  isSignedIn,
  refreshKey = 0,
  initialScope = 'overall',
  onPromptSignIn,
}) => {
  const [scope, setScope] = useState<string>(initialScope || 'overall');
  const [topLimit, setTopLimit] = useState<NtetLeaderboardTopFilter>(50);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [leaderboard, setLeaderboard] = useState<NtetLeaderboardResponse | null>(null);
  const [myPerformance, setMyPerformance] = useState<NtetMyPerformanceSummary | null>(null);
  const [loadingBoard, setLoadingBoard] = useState(false);
  const [loadingPerf, setLoadingPerf] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialScope && initialScope !== scope) {
      setScope(initialScope);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialScope]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 220);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const loadLeaderboard = useCallback(async () => {
    if (!isSignedIn) {
      setLeaderboard(null);
      return;
    }
    setLoadingBoard(true);
    setErrorMsg(null);
    try {
      const data = await fetchNtetLeaderboard({
        scope,
        top: topLimit,
        search: debouncedSearch,
      });
      setLeaderboard(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load All India Leaderboard.');
    } finally {
      setLoadingBoard(false);
    }
  }, [isSignedIn, scope, topLimit, debouncedSearch]);

  const loadMyPerformance = useCallback(async () => {
    if (!isSignedIn) {
      setMyPerformance(null);
      return;
    }
    setLoadingPerf(true);
    try {
      const summary = await fetchMyNtetPerformance();
      setMyPerformance(summary);
    } catch {
      // Non-fatal: error shown on leaderboard if network fails
    } finally {
      setLoadingPerf(false);
    }
  }, [isSignedIn]);

  useEffect(() => {
    void loadLeaderboard();
  }, [loadLeaderboard, refreshKey]);

  useEffect(() => {
    void loadMyPerformance();
  }, [loadMyPerformance, refreshKey]);

  const handleManualRefresh = () => {
    void loadLeaderboard();
    void loadMyPerformance();
  };

  const renderRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-700 px-2.5 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-300 tabular-nums">
          <Crown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          AIR #1
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2.5 py-1 text-xs font-extrabold text-slate-700 dark:text-slate-200 tabular-nums">
          <Medal className="w-3.5 h-3.5 text-slate-500 dark:text-slate-300" />
          AIR #2
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="inline-flex items-center gap-1 rounded-lg bg-orange-100/90 dark:bg-orange-950/60 border border-orange-300/80 dark:border-orange-800 px-2.5 py-1 text-xs font-extrabold text-orange-800 dark:text-orange-300 tabular-nums">
          <Medal className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
          AIR #3
        </span>
      );
    }
    return (
      <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 text-xs font-bold text-[#0F2744] dark:text-slate-200 tabular-nums">
        AIR #{rank}
      </span>
    );
  };

  const isMyRankVisibleInList = Boolean(
    leaderboard?.myEntry &&
      leaderboard.entries.some((row) => row.isCurrentUser)
  );

  return (
    <div id="ntet-leaderboard-section" className="space-y-6">
      {/* My Performance Overview (6 Required Metrics) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#0F2744]/8 dark:bg-slate-800 flex items-center justify-center text-[#0F2744] dark:text-amber-400">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                My Performance &amp; Ranking Snapshot
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Server-verified scores, official All India Rank, and attempt-over-attempt progress.
              </p>
            </div>
          </div>
          {isSignedIn && (
            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={loadingBoard || loadingPerf}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2 text-xs font-semibold text-[#0F2744] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingBoard || loadingPerf ? 'animate-spin' : ''}`}
              />
              Refresh Live Ranks
            </button>
          )}
        </div>

        {!isSignedIn ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-950/40 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#0F2744] dark:text-white">
                Sign in to track your official All India Rank &amp; Performance Dashboard
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl leading-relaxed">
                Every submitted NTET CBT attempt under a registered student account is graded on the
                server, saved permanently to your history, and ranked live across all participants.
              </p>
            </div>
            <button
              type="button"
              onClick={onPromptSignIn}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] dark:bg-amber-600 dark:hover:bg-amber-500 text-white px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Sign In / Create Account
            </button>
          </div>
        ) : loadingPerf && !myPerformance ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800/70 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {/* 1. My Latest Score */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Latest Score
                </p>
                {myPerformance?.latestScore ? (
                  <>
                    <p className="text-xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                      {myPerformance.latestScore.score}
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        /{myPerformance.latestScore.maxScore}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {myPerformance.latestScore.percentage}% · {myPerformance.latestScore.testTitle}
                    </p>
                  </>
                ) : (
                  <p className="text-lg font-bold text-slate-400 mt-1">—</p>
                )}
              </div>

              {/* 2. My Highest Score */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Highest Score
                </p>
                {myPerformance?.highestScore ? (
                  <>
                    <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
                      {myPerformance.highestScore.score}
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        /{myPerformance.highestScore.maxScore}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {myPerformance.highestScore.percentage}% · {myPerformance.highestScore.testTitle}
                    </p>
                  </>
                ) : (
                  <p className="text-lg font-bold text-slate-400 mt-1">—</p>
                )}
              </div>

              {/* 3. My Current Rank */}
              <div className="rounded-xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/25 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Current Rank
                </p>
                {myPerformance?.currentOverallRank ? (
                  <>
                    <p className="text-xl font-extrabold text-[#0F2744] dark:text-amber-300 mt-1 tabular-nums">
                      AIR #{myPerformance.currentOverallRank}
                    </p>
                    <p className="text-[11px] text-amber-900/80 dark:text-amber-200/80 mt-0.5 tabular-nums">
                      of {myPerformance.totalOverallParticipants}{' '}
                      {myPerformance.totalOverallParticipants === 1 ? 'student' : 'students'}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-lg font-bold text-slate-400 mt-1">Unranked</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Submit a test to rank
                    </p>
                  </>
                )}
              </div>

              {/* 4. Total Tests Attempted */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tests Attempted
                </p>
                <p className="text-xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                  {myPerformance?.totalTestsAttempted ?? 0}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                  {myPerformance?.distinctTestsAttempted ?? 0} unique papers
                </p>
              </div>

              {/* 5. Average Percentage */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Average %
                </p>
                <p className="text-xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                  {myPerformance?.averagePercentage !== null &&
                  myPerformance?.averagePercentage !== undefined
                    ? `${myPerformance.averagePercentage}%`
                    : '—'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Across valid attempts
                </p>
              </div>

              {/* 6. Performance Improvement */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Improvement
                </p>
                {myPerformance?.improvementDelta !== null &&
                myPerformance?.improvementDelta !== undefined ? (
                  <>
                    <p
                      className={`text-xl font-extrabold mt-1 tabular-nums inline-flex items-center gap-1 ${
                        myPerformance.improvementDelta > 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : myPerformance.improvementDelta < 0
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {myPerformance.improvementDelta > 0 ? (
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      ) : myPerformance.improvementDelta < 0 ? (
                        <ArrowDownRight className="w-4 h-4 shrink-0" />
                      ) : (
                        <Minus className="w-4 h-4 shrink-0" />
                      )}
                      {myPerformance.improvementDelta > 0 ? '+' : ''}
                      {myPerformance.improvementDelta}%
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      vs prev ({myPerformance.improvementPreviousPct}%)
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-lg font-bold text-slate-400 mt-1">—</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {myPerformance && myPerformance.totalTestsAttempted === 1
                        ? 'Baseline recorded'
                        : 'Needs 2+ attempts'}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Best Individual Test Rank strip */}
            {myPerformance?.bestTestRank && (
              <div className="rounded-xl bg-[#0F2744]/5 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-[#0F2744] dark:text-slate-200">
                  <Award className="w-4 h-4 text-[#B88A2E]" />
                  Best Paper Rank:{' '}
                  <strong className="text-[#0F2744] dark:text-amber-300 tabular-nums">
                    AIR #{myPerformance.bestTestRank.rank} of{' '}
                    {myPerformance.bestTestRank.totalParticipants}
                  </strong>{' '}
                  in {myPerformance.bestTestRank.testTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setScope(myPerformance.bestTestRank!.testId)}
                  className="font-bold text-[#1D3E6E] dark:text-amber-400 hover:underline cursor-pointer"
                >
                  View Paper Leaderboard →
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* All India Leaderboard Section */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B88A2E]/15 flex items-center justify-center text-[#9E7524] dark:text-amber-400 shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0F2744] dark:text-white">
                All India NTET Leaderboard
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Official live ranking · Tie-breakers: Highest Marks → Higher Accuracy → Shorter
                Completion Time.
              </p>
            </div>
          </div>

          {isSignedIn && leaderboard && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-semibold text-[#0F2744] dark:text-slate-200 tabular-nums">
                <Users className="w-3.5 h-3.5 text-[#1D3E6E] dark:text-amber-400" />
                {leaderboard.totalParticipants}{' '}
                {leaderboard.totalParticipants === 1 ? 'Student' : 'Students'} Ranked
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                <Target className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {leaderboard.totalSubmissions} Valid{' '}
                {leaderboard.totalSubmissions === 1 ? 'Attempt' : 'Attempts'}
              </span>
            </div>
          )}
        </div>

        {!isSignedIn ? (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-2">
            <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
            <p className="text-sm font-bold text-[#0F2744] dark:text-white">
              Authenticated Student Access Required
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Log in with your student account to view the live Overall &amp; Test-Wise All India
              Leaderboard and see your exact AIR position.
            </p>
            <button
              type="button"
              onClick={onPromptSignIn}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] text-white px-4 py-2 text-xs font-bold cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In to View Leaderboard
            </button>
          </div>
        ) : (
          <>
            {/* Filter Controls: Scope + Top 10/50/100 + Search by Name */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScope('overall')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    scope === 'overall'
                      ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  Overall NTET Leaderboard
                </button>

                <select
                  aria-label="Select individual NTET test leaderboard"
                  value={scope === 'overall' ? '' : scope}
                  onChange={(e) => setScope(e.target.value || 'overall')}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-[#0F2744] dark:text-slate-100 max-w-full sm:max-w-[300px]"
                >
                  <option value="">Individual Test-Wise Leaderboard...</option>
                  {(leaderboard?.availableTests || []).map((t) => (
                    <option key={t.testId} value={t.testId}>
                      {t.testTitle} ({t.participantsCount}{' '}
                      {t.participantsCount === 1 ? 'student' : 'students'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Top 10 / Top 50 / Top 100 */}
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-950/60">
                  {TOP_FILTER_OPTIONS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTopLimit(n)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        topLimit === n
                          ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                          : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2744] dark:hover:text-white'
                      }`}
                    >
                      Top {n}
                    </button>
                  ))}
                </div>

                {/* Search student by name */}
                <div className="relative flex-1 sm:flex-none">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search student by name..."
                    aria-label="Search student by name"
                    className="w-full sm:w-52 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D3E6E]/30"
                  />
                </div>
              </div>
            </div>

            {/* Active Scope Title */}
            {leaderboard && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Showing:{' '}
                  <strong className="text-[#0F2744] dark:text-white">
                    {leaderboard.scopeTitle}
                  </strong>
                  {leaderboard.searchQuery ? ` · Filtered by "${leaderboard.searchQuery}"` : ''}
                </span>
                <span className="text-[11px] tabular-nums">
                  Updated{' '}
                  {new Date(leaderboard.recalculatedAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            )}

            {/* Logged-in Student's Own Rank Banner (ALWAYS visible, even if ranked outside Top 100) */}
            {leaderboard?.myEntry && (
              <div className="rounded-xl border-2 border-[#1D3E6E]/30 dark:border-amber-500/40 bg-[#0F2744]/5 dark:bg-amber-950/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {renderRankBadge(leaderboard.myEntry.rank)}
                  <div>
                    <p className="text-sm font-bold text-[#0F2744] dark:text-white">
                      Your Current Position: {leaderboard.myEntry.studentName}
                      {!isMyRankVisibleInList && !leaderboard.searchQuery && (
                        <span className="ml-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                          (Outside Top {leaderboard.topLimit})
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      Score: <strong>{leaderboard.myEntry.score}</strong>/
                      {leaderboard.myEntry.maxScore} ({leaderboard.myEntry.percentage}%) · Accuracy:{' '}
                      <strong>{leaderboard.myEntry.accuracy}%</strong> · Time:{' '}
                      <strong>{formatDurationShort(leaderboard.myEntry.timeSpentSec)}</strong>
                      {scope === 'overall' && (
                        <>
                          {' '}
                          · {leaderboard.myEntry.testsAttempted}{' '}
                          {leaderboard.myEntry.testsAttempted === 1 ? 'Paper' : 'Papers'}
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#1D3E6E] dark:text-amber-300 tabular-nums">
                  Rank {leaderboard.myEntry.rank} of {leaderboard.totalParticipants}
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-800 dark:text-rose-200">
                {errorMsg}
              </div>
            )}

            {loadingBoard && !leaderboard ? (
              <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-500">
                <Loader2 className="w-6 h-6 animate-spin text-[#0F2744] dark:text-amber-400" />
                <p className="text-xs font-semibold">Calculating official All India Ranks...</p>
              </div>
            ) : !leaderboard || leaderboard.entries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/40 p-8 text-center">
                <TrendingUp className="w-7 h-7 text-slate-400 mx-auto mb-2" />
                <p className="text-sm font-bold text-[#0F2744] dark:text-white">
                  {leaderboard?.searchQuery
                    ? `No ranked student matching "${leaderboard.searchQuery}"`
                    : 'No Submitted Attempts Ranked Yet'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  {leaderboard?.searchQuery
                    ? 'Try clearing your search query to view all ranked students.'
                    : 'Ranks appear automatically as soon as registered students submit valid NTET CBT attempts. Complete any paper above to claim AIR #1.'}
                </p>
              </div>
            ) : (
              <>
                {/* Desktop & Tablet Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        <th className="py-2.5 pr-3 font-semibold">All India Rank</th>
                        <th className="py-2.5 px-3 font-semibold">Student Name</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Marks Obtained</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Percentage</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Accuracy</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Completion Time</th>
                        {scope === 'overall' && (
                          <th className="py-2.5 pl-3 font-semibold text-right">Papers</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {leaderboard.entries.map((row) => (
                        <tr
                          key={`${row.rank}-${row.studentName}-${row.submittedAt}`}
                          className={
                            row.isCurrentUser
                              ? 'bg-[#0F2744]/8 dark:bg-amber-500/12 font-semibold'
                              : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                          }
                        >
                          <td className="py-3 pr-3">{renderRankBadge(row.rank)}</td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#0F2744] dark:text-white">
                                {row.studentName}
                              </span>
                              {row.isCurrentUser && (
                                <span className="rounded-md bg-[#0F2744] dark:bg-amber-500 text-white dark:text-slate-950 px-1.5 py-0.5 text-[10px] font-bold">
                                  YOU
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right tabular-nums font-bold text-[#0F2744] dark:text-white">
                            {row.score}
                            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                              {' '}
                              / {row.maxScore}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
                            {row.percentage}%
                          </td>
                          <td className="py-3 px-3 text-right tabular-nums text-slate-700 dark:text-slate-300">
                            {row.accuracy}%
                          </td>
                          <td className="py-3 px-3 text-right tabular-nums text-xs text-slate-600 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDurationShort(row.timeSpentSec)}
                            </span>
                          </td>
                          {scope === 'overall' && (
                            <td className="py-3 pl-3 text-right tabular-nums text-xs font-semibold text-slate-600 dark:text-slate-300">
                              {row.testsAttempted}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Compact Cards */}
                <div className="md:hidden space-y-2.5">
                  {leaderboard.entries.map((row) => (
                    <div
                      key={`${row.rank}-${row.studentName}-${row.submittedAt}`}
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        row.isCurrentUser
                          ? 'border-[#1D3E6E] dark:border-amber-500 bg-[#0F2744]/5 dark:bg-amber-950/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {renderRankBadge(row.rank)}
                          <span className="text-sm font-bold text-[#0F2744] dark:text-white truncate">
                            {row.studentName}
                          </span>
                          {row.isCurrentUser && (
                            <span className="rounded bg-[#0F2744] dark:bg-amber-500 text-white dark:text-slate-950 px-1.5 py-0.5 text-[10px] font-bold shrink-0">
                              YOU
                            </span>
                          )}
                        </div>
                        <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                          {row.percentage}%
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        <span>
                          Marks: <strong className="text-[#0F2744] dark:text-white">{row.score}</strong>/
                          {row.maxScore}
                        </span>
                        <span>Accuracy: {row.accuracy}%</span>
                        <span>Time: {formatDurationShort(row.timeSpentSec)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
};
