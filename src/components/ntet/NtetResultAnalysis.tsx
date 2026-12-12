import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  LogIn,
  MinusCircle,
  RotateCcw,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import { NtetAttempt, NtetQuestion, NtetTestMeta } from '../../types/ntet';
import { NtetPromptRenderer } from './NtetPromptRenderer';

interface NtetResultRankInfo {
  testRank: number | null;
  totalTestParticipants: number;
  overallRank: number | null;
  totalOverallParticipants: number;
}

interface NtetResultAnalysisProps {
  attempt: NtetAttempt;
  test: NtetTestMeta | null;
  questions: NtetQuestion[];
  isSignedIn?: boolean;
  rankInfo?: NtetResultRankInfo | null;
  onPromptSignIn?: () => void;
  onViewLeaderboard?: (testScope?: string) => void;
  onBackToDashboard: () => void;
  onRetake?: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unattempted';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatTime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export const NtetResultAnalysis: React.FC<NtetResultAnalysisProps> = ({
  attempt,
  test,
  questions,
  isSignedIn = false,
  rankInfo = null,
  onPromptSignIn,
  onViewLeaderboard,
  onBackToDashboard,
  onRetake,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const answerReviewEnabled = test?.allowAnswerReview !== false;

  const percentage =
    attempt.maxScore > 0
      ? Math.max(0, Math.round((attempt.score / attempt.maxScore) * 1000) / 10)
      : 0;

  const subjects = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => set.add(q.subject));
    return Array.from(set);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (subjectFilter !== 'all' && q.subject !== subjectFilter) return false;
      const hasValidKey = q.correctIndex >= 0 && q.correctIndex <= 3;
      const isDropped = !hasValidKey && /\bDROPPED\b/i.test(q.explanation || '');
      const picked = attempt.answers[q.id];
      const isUnattempted = typeof picked !== 'number' || picked < 0 || picked > 3;
      const isCorrect = isDropped || (hasValidKey && !isUnattempted && picked === q.correctIndex);
      if (filter === 'correct') return isCorrect;
      if (filter === 'incorrect') return hasValidKey && !isUnattempted && !isCorrect;
      if (filter === 'unattempted') return !isDropped && (!hasValidKey || isUnattempted);
      return true;
    });
  }, [questions, attempt.answers, filter, subjectFilter]);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Result Banner */}
      <section className="rounded-2xl bg-[#0F2744] text-white p-6 sm:p-8 border border-[#1D3E6E] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to NTET Homoeopathy Dashboard
            </button>
            <h1 className="text-2xl font-extrabold text-white">{attempt.testTitle}</h1>
            <p className="text-xs text-slate-300 mt-1">
              Submitted on{' '}
              {new Date(attempt.createdAt).toLocaleString(undefined, {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
            {test?.sourceNote && (
              <p className="text-xs text-amber-200/90 mt-1.5">{test.sourceNote}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onRetake && test?.allowRetake !== false && (
              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B88A2E] hover:bg-[#9E7524] text-white px-4 py-2.5 text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Test
              </button>
            )}
          </div>
        </div>

        {/* Core Result Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-5 border-t border-white/15">
          <div className="rounded-xl bg-white/10 border border-white/15 p-3.5">
            <p className="text-[11px] text-slate-300">Total Score</p>
            <p className="text-xl font-extrabold text-white mt-1 tabular-nums">
              {attempt.score}
              <span className="text-sm font-semibold text-slate-300">/{attempt.maxScore}</span>
            </p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3.5">
            <p className="text-[11px] text-slate-300">Percentage</p>
            <p className="text-xl font-extrabold text-amber-300 mt-1 tabular-nums">{percentage}%</p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3.5">
            <p className="text-[11px] text-slate-300">Accuracy</p>
            <p className="text-xl font-extrabold text-white mt-1 tabular-nums">
              {attempt.accuracy}%
            </p>
          </div>
          <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/30 p-3.5">
            <p className="text-[11px] text-emerald-200">Correct</p>
            <p className="text-xl font-extrabold text-emerald-200 mt-1 tabular-nums">
              {attempt.correctCount}
            </p>
          </div>
          <div className="rounded-xl bg-red-500/20 border border-red-400/30 p-3.5">
            <p className="text-[11px] text-red-200">Incorrect</p>
            <p className="text-xl font-extrabold text-red-200 mt-1 tabular-nums">
              {attempt.incorrectCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-3.5">
            <p className="text-[11px] text-slate-300">Unattempted</p>
            <p className="text-xl font-extrabold text-slate-200 mt-1 tabular-nums">
              {attempt.unattemptedCount}
            </p>
          </div>
          <div className="rounded-xl bg-white/8 border border-white/10 p-3.5 col-span-2 sm:col-span-1">
            <p className="text-[11px] text-slate-300 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Time Taken
            </p>
            <p className="text-lg font-extrabold text-white mt-1 tabular-nums">
              {formatTime(attempt.timeSpentSec)}
            </p>
          </div>
        </div>

        {/* All India Rank (AIR) Strip */}
        <div className="mt-4 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {isSignedIn ? (
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400/20 border border-amber-300/40 px-3 py-1.5 font-bold text-amber-200 tabular-nums">
                <Trophy className="w-4 h-4 text-amber-300" />
                {rankInfo?.testRank
                  ? `Test Rank: AIR #${rankInfo.testRank} of ${rankInfo.totalTestParticipants}`
                  : 'Recorded on All India Leaderboard'}
              </span>
              {rankInfo?.overallRank && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/15 px-3 py-1.5 font-semibold text-white tabular-nums">
                  Overall NTET Rank: AIR #{rankInfo.overallRank} of{' '}
                  {rankInfo.totalOverallParticipants}
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs text-amber-200">
              <Trophy className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                Sign in with a student account to save official attempts and unlock your All India
                Rank.
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            {isSignedIn && onViewLeaderboard ? (
              <button
                type="button"
                onClick={() => onViewLeaderboard(attempt.testId)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-300" />
                View All India Leaderboard →
              </button>
            ) : (
              !isSignedIn &&
              onPromptSignIn && (
                <button
                  type="button"
                  onClick={onPromptSignIn}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In for AIR Rank
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Subject-Wise Performance Analysis */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <BarChart3 className="w-5 h-5 text-[#0F2744] dark:text-amber-400" />
          <div>
            <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
              Subject-Wise Performance Analysis
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Domain-level breakdown across NCH &amp; NCISM NTET syllabus sections.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Subject / Domain</th>
                <th className="py-2.5 px-3 font-semibold text-center">Total</th>
                <th className="py-2.5 px-3 font-semibold text-center">Correct</th>
                <th className="py-2.5 px-3 font-semibold text-center">Incorrect</th>
                <th className="py-2.5 px-3 font-semibold text-center">Unattempted</th>
                <th className="py-2.5 px-3 font-semibold text-right">Score</th>
                <th className="py-2.5 pl-4 font-semibold w-44">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {attempt.subjectStats.map((row) => (
                <tr key={row.subject}>
                  <td className="py-3 pr-4 font-semibold text-[#0F2744] dark:text-white">
                    {row.subject}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums text-slate-600 dark:text-slate-300">
                    {row.total}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                    {row.correct}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums font-semibold text-red-600 dark:text-red-400">
                    {row.incorrect}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums text-slate-500 dark:text-slate-400">
                    {row.unattempted}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums font-bold text-[#0F2744] dark:text-white">
                    {row.score}/{row.maxScore}
                  </td>
                  <td className="py-3 pl-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1D3E6E] dark:bg-amber-500"
                          style={{ width: `${Math.min(100, Math.max(0, row.accuracy))}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tabular-nums w-12 text-right">
                        {row.accuracy}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Question-Wise Solution & Review (Only When Admin Enabled Answer Review) */}
      {!answerReviewEnabled ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F2744] dark:text-white">
              Answer Key &amp; Solution Review Disabled
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Your complete score and subject-wise performance summary are recorded above. The
              question-wise answer key and explanations are currently withheld by the administrator
              for this examination.
            </p>
          </div>
        </section>
      ) : (
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 text-[#0F2744] dark:text-amber-400" />
            <div>
              <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                Question-Wise Solution &amp; Answer Key Review
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Compare your selected response with the verified correct answer and explanation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All (${questions.length})`],
                ['correct', `Correct (${attempt.correctCount})`],
                ['incorrect', `Incorrect (${attempt.incorrectCount})`],
                ['unattempted', `Unattempted (${attempt.unattemptedCount})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === key
                    ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}

            {subjects.length > 1 && (
              <select
                aria-label="Filter solutions by subject"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <option value="all">All Subjects</option>
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {questions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-sm text-slate-600 dark:text-slate-400">
            Question details for this archived test are unavailable.
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
            No questions match the selected filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const hasValidKey = q.correctIndex >= 0 && q.correctIndex <= 3;
              const isDropped = !hasValidKey && /\bDROPPED\b/i.test(q.explanation || '');
              const picked = attempt.answers[q.id];
              const isUnattempted = typeof picked !== 'number' || picked < 0 || picked > 3;
              const isCorrect = hasValidKey && !isUnattempted && picked === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-extrabold text-[#0F2744] dark:text-white tabular-nums">
                        Q{q.questionNumber}.
                      </span>
                      <span className="text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                        {q.subject}
                      </span>
                    </div>

                    {isDropped ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        <Award className="w-4 h-4" /> Officially Dropped (+1 Bonus)
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    ) : !hasValidKey || isUnattempted ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                        <MinusCircle className="w-4 h-4" /> Unattempted
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    )}
                  </div>

                  <NtetPromptRenderer prompt={q.prompt} compact />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = hasValidKey && idx === q.correctIndex;
                      const isPickedOpt = !isUnattempted && idx === picked;

                      let cls =
                        'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 text-slate-700 dark:text-slate-300';
                      if (isCorrectOpt) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200';
                      } else if (isPickedOpt && hasValidKey && !isCorrectOpt) {
                        cls =
                          'border-red-400 bg-red-50 dark:bg-red-950/40 text-red-950 dark:text-red-200';
                      } else if (isPickedOpt && !hasValidKey) {
                        cls =
                          'border-amber-400 bg-amber-50 dark:bg-amber-950/30 text-amber-950 dark:text-amber-200';
                      }

                      return (
                        <div
                          key={idx}
                          className={`rounded-xl border px-3.5 py-2.5 text-sm flex items-start justify-between gap-2 ${cls}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="font-bold shrink-0">{OPTION_LETTERS[idx]}.</span>
                            <span>{opt}</span>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0 text-[11px] font-bold">
                            {isCorrectOpt && (
                              <span className="text-emerald-700 dark:text-emerald-400">
                                Correct Answer
                              </span>
                            )}
                            {isPickedOpt && (
                              <span
                                className={
                                  isCorrectOpt
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : !hasValidKey
                                      ? 'text-amber-700 dark:text-amber-400'
                                      : 'text-red-700 dark:text-red-400'
                                }
                              >
                                Your Answer
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation ? (
                    <div className="rounded-xl bg-[#0F2744]/5 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 p-3.5 text-sm">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0F2744] dark:text-amber-400 mb-1 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" /> Verified Explanation
                      </p>
                      <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Verified Answer Key: Option {OPTION_LETTERS[q.correctIndex] || '—'}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
      )}
    </div>
  );
};
