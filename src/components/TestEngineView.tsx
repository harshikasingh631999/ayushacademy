import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Sliders,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BHMS_SUBJECTS, type QuestionItem, type TestDefinition } from '../types/academy';

interface ActiveExamSession {
  test: TestDefinition;
  questions: QuestionItem[];
  startedAt: number;
  durationSec: number;
  answers: Record<string, number>;
  reviewFlags: Record<string, boolean>;
  visited: Record<string, boolean>;
  currentIndex: number;
}

interface GradedResult {
  test: TestDefinition;
  questions: QuestionItem[];
  answers: Record<string, number>;
  score: number;
  maxScore: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  timeSpentSec: number;
  subjectBreakdown: { subjectCode: string; correct: number; total: number; accuracy: number }[];
}

export function TestEngineView() {
  const {
    tests,
    questions,
    progressItems,
    testAttempts,
    recordTestAttempt,
    recordIncorrectQuestion,
    showToast,
  } = useAcademy();

  const [session, setSession] = useState<ActiveExamSession | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [result, setResult] = useState<GradedResult | null>(null);

  // Custom Test Builder state
  const [showBuilder, setShowBuilder] = useState(false);
  const [customTitle, setCustomTitle] = useState('Custom BHMS Subject Drill');
  const [customTrack, setCustomTrack] = useState<'bhms_ug' | 'aiapget'>('aiapget');
  const [customSubject, setCustomSubject] = useState('all');
  const [customDuration, setCustomDuration] = useState(10);
  const [customPositive, setCustomPositive] = useState(4);
  const [customNegative, setCustomNegative] = useState(1);
  const [customCount, setCustomCount] = useState(8);
  const [customRandomize, setCustomRandomize] = useState(true);
  const [onlyIncorrect, setOnlyIncorrect] = useState(false);

  const mcqBank = useMemo(
    () => questions.filter((q) => q.questionFormat === 'mcq' && q.options.length >= 2),
    [questions]
  );

  const incorrectIds = useMemo(
    () =>
      new Set(
        progressItems
          .filter((p) => p.itemType === 'question' && p.incorrectCount > 0)
          .map((p) => p.refId)
      ),
    [progressItems]
  );

  const launchTest = (test: TestDefinition, overridePool?: QuestionItem[]) => {
    let pool = overridePool
      ? [...overridePool]
      : test.questionIds
          .map((id) => mcqBank.find((q) => q.id === id))
          .filter((q): q is QuestionItem => Boolean(q));

    if (pool.length === 0) {
      pool = mcqBank.filter((q) =>
        test.subjectCode ? q.subjectCode === test.subjectCode : true
      );
    }

    if (pool.length === 0) {
      showToast('No MCQ questions are available for this test configuration.');
      return;
    }

    if (test.randomize) {
      pool.sort(() => Math.random() - 0.5);
    }

    const durSec = Math.max(60, test.durationMins * 60);
    setResult(null);
    setConfirmSubmit(false);
    setSecondsLeft(durSec);
    setSession({
      test,
      questions: pool,
      startedAt: Date.now(),
      durationSec: durSec,
      answers: {},
      reviewFlags: {},
      visited: { [pool[0].id]: true },
      currentIndex: 0,
    });
  };

  const launchCustomTest = () => {
    let pool = [...mcqBank];
    if (customSubject !== 'all') {
      pool = pool.filter((q) => q.subjectCode === customSubject);
    }
    if (onlyIncorrect) {
      pool = pool.filter((q) => incorrectIds.has(q.id));
    }
    if (pool.length === 0) {
      showToast(
        onlyIncorrect
          ? 'No previously incorrect questions found yet to build a retest.'
          : 'No MCQs match those custom test criteria.'
      );
      return;
    }
    if (customRandomize) {
      pool.sort(() => Math.random() - 0.5);
    }
    const chosen = pool.slice(0, Math.min(customCount, pool.length));
    const customDef: TestDefinition = {
      id: `custom_${Date.now()}`,
      streamId: 'homoeopathy',
      title: customTitle.trim() || 'Custom Practice Test',
      category: 'Subject Test',
      examTrack: customTrack,
      profYear: customTrack === 'aiapget' ? 'aiapget' : 'first_prof',
      subjectCode: customSubject === 'all' ? '' : customSubject,
      durationMins: customDuration,
      positiveMarks: customPositive,
      negativeMarks: customNegative,
      randomize: customRandomize,
      questionIds: chosen.map((q) => q.id),
      description: 'Student-configured custom CBT practice assessment.',
      approvalStatus: 'published',
      authorUid: 'custom',
    };
    setShowBuilder(false);
    launchTest(customDef, chosen);
  };

  const finalizeExam = (active: ActiveExamSession) => {
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const missedIds: string[] = [];
    const bySubject = new Map<string, { correct: number; total: number }>();

    active.questions.forEach((q) => {
      const sEntry = bySubject.get(q.subjectCode) || { correct: 0, total: 0 };
      sEntry.total += 1;

      const ans = active.answers[q.id];
      if (ans === undefined) {
        unansweredCount += 1;
      } else if (ans === q.correctIndex) {
        correctCount += 1;
        sEntry.correct += 1;
      } else {
        incorrectCount += 1;
        missedIds.push(q.id);
        void recordIncorrectQuestion(q);
      }
      bySubject.set(q.subjectCode, sEntry);
    });

    const score = Number(
      (
        correctCount * active.test.positiveMarks -
        incorrectCount * active.test.negativeMarks
      ).toFixed(2)
    );
    const maxScore = active.questions.length * active.test.positiveMarks;
    const attempted = correctCount + incorrectCount;
    const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
    const timeSpentSec = Math.min(
      active.durationSec,
      Math.max(1, Math.round((Date.now() - active.startedAt) / 1000))
    );

    const subjectBreakdown = Array.from(bySubject.entries()).map(([subjectCode, v]) => ({
      subjectCode,
      correct: v.correct,
      total: v.total,
      accuracy: Math.round((v.correct / v.total) * 100),
    }));

    const graded: GradedResult = {
      test: active.test,
      questions: active.questions,
      answers: active.answers,
      score,
      maxScore,
      accuracy,
      correctCount,
      incorrectCount,
      unansweredCount,
      timeSpentSec,
      subjectBreakdown,
    };

    setSession(null);
    setConfirmSubmit(false);
    setResult(graded);

    void recordTestAttempt({
      testId: active.test.id,
      testTitle: active.test.title,
      examTrack: active.test.examTrack,
      score,
      maxScore,
      accuracy,
      correctCount,
      incorrectCount,
      unansweredCount,
      timeSpentSec,
      incorrectQuestionIds: missedIds,
    });
  };

  useEffect(() => {
    if (!session) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          finalizeExam(session);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // -------------------------------------------------------------------------
  // LIVE CBT EXAM RUNNER
  // -------------------------------------------------------------------------
  if (session) {
    const currentQ = session.questions[session.currentIndex];
    const selectedOpt = session.answers[currentQ.id];
    const isMarked = Boolean(session.reviewFlags[currentQ.id]);
    const answeredTotal = Object.keys(session.answers).length;
    const markedTotal = Object.values(session.reviewFlags).filter(Boolean).length;

    const goTo = (idx: number) => {
      const target = session.questions[idx];
      if (!target) return;
      setSession((prev) =>
        prev
          ? {
              ...prev,
              currentIndex: idx,
              visited: { ...prev.visited, [target.id]: true },
            }
          : prev
      );
    };

    return (
      <div className="space-y-6">
        {/* Sticky CBT Top Control Strip */}
        <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs dark:shadow-none">
          <div>
            <p className="text-xs font-mono font-semibold text-brand-ink">
              {session.test.category} · +{session.test.positiveMarks} / -{session.test.negativeMarks}
            </p>
            <h2 className="font-display text-lg font-bold text-ink">{session.test.title}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border font-mono text-sm font-semibold tabular-nums ${
                secondsLeft < 60
                  ? 'bg-red-50 dark:bg-red-950/50 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300'
                  : 'bg-subtle border-line text-ink'
              }`}
            >
              <Clock className="w-4 h-4 text-brand-ink" />
              {formatTimer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-ink-secondary border-b border-line pb-3">
              <span className="font-mono font-semibold text-ink tabular-nums">
                Question {session.currentIndex + 1} of {session.questions.length}
              </span>
              <span className="font-mono font-semibold text-brand-ink">
                {currentQ.subjectCode} · {currentQ.topic}
              </span>
            </div>

            <p className="text-base sm:text-lg font-medium text-ink leading-relaxed">
              {currentQ.prompt}
            </p>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const active = selectedOpt === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSession((prev) =>
                        prev
                          ? {
                              ...prev,
                              answers: { ...prev.answers, [currentQ.id]: idx },
                            }
                          : prev
                      )
                    }
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-soft border-brand text-brand-ink font-semibold'
                        : 'bg-subtle border-line text-ink hover:border-brand/60'
                    }`}
                  >
                    <span className="font-mono text-xs mr-3">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSession((prev) =>
                      prev
                        ? {
                            ...prev,
                            reviewFlags: {
                              ...prev.reviewFlags,
                              [currentQ.id]: !prev.reviewFlags[currentQ.id],
                            },
                          }
                        : prev
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border cursor-pointer transition-colors ${
                    isMarked
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-amber-800 dark:text-amber-300'
                      : 'bg-surface border-line text-ink hover:border-brand/50'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {isMarked ? 'Marked for Review' : 'Mark for Review'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSession((prev) => {
                      if (!prev) return prev;
                      const copy = { ...prev.answers };
                      delete copy[currentQ.id];
                      return { ...prev, answers: copy };
                    })
                  }
                  className="px-3 py-2 text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Clear Response
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={session.currentIndex === 0}
                  onClick={() => goTo(session.currentIndex - 1)}
                  className="px-4 py-2 text-xs font-semibold text-ink bg-surface border border-line disabled:opacity-40 rounded-xl cursor-pointer hover:border-brand/50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (session.currentIndex < session.questions.length - 1) {
                      goTo(session.currentIndex + 1);
                    } else {
                      setConfirmSubmit(true);
                    }
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
                >
                  {session.currentIndex < session.questions.length - 1
                    ? 'Save & Next'
                    : 'Review & Submit'}
                </button>
              </div>
            </div>
          </div>

          {/* Question Palette */}
          <div className="lg:col-span-4 bg-surface border border-line rounded-2xl p-5 space-y-4">
            <h3 className="font-display text-base font-bold text-ink">Question Palette</h3>
            <div className="grid grid-cols-5 gap-2">
              {session.questions.map((q, idx) => {
                const isAns = session.answers[q.id] !== undefined;
                const isRev = Boolean(session.reviewFlags[q.id]);
                const isCur = idx === session.currentIndex;

                let cellStyle = 'bg-subtle border-line text-ink-secondary';
                if (isRev)
                  cellStyle =
                    'bg-amber-100 dark:bg-amber-950/70 border-amber-500 text-amber-900 dark:text-amber-200 font-semibold';
                else if (isAns) cellStyle = 'bg-brand border-brand text-white font-semibold';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`h-10 rounded-xl border text-xs font-mono tabular-nums cursor-pointer transition-colors ${cellStyle} ${
                      isCur ? 'ring-2 ring-ink ring-offset-1 ring-offset-surface' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-line space-y-1.5 text-xs text-ink-secondary tabular-nums">
              <div className="flex justify-between">
                <span>Answered</span>
                <span className="font-mono text-brand-ink font-semibold">{answeredTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Marked for Review</span>
                <span className="font-mono text-amber-600 dark:text-amber-400 font-semibold">
                  {markedTotal}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Unanswered</span>
                <span className="font-mono text-ink">
                  {session.questions.length - answeredTotal}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Confirmation Modal */}
        {confirmSubmit && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
            <div className="bg-surface border border-line rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="font-display text-xl font-bold text-ink">
                  Submit Examination?
                </h3>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                You have answered <strong className="text-ink">{answeredTotal}</strong> of{' '}
                <strong className="text-ink">{session.questions.length}</strong> questions (
                {markedTotal} marked for review). Once submitted, answers are permanently scored.
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line rounded-xl cursor-pointer"
                >
                  Continue Exam
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(session)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
                >
                  Confirm &amp; Grade Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // POST-SUBMISSION RESULT & EXPLANATIONS
  // -------------------------------------------------------------------------
  if (result) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
              Assessment Report · +{result.test.positiveMarks} / -{result.test.negativeMarks} Scheme
            </p>
            <h2 className="font-display text-3xl font-bold text-ink">{result.test.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => launchTest(result.test, result.questions)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-ink bg-surface border border-line hover:border-brand/50 rounded-xl cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reattempt
            </button>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
            >
              Back to Test Series
            </button>
          </div>
        </div>

        {/* Genuine Quantitative KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs text-ink-secondary mb-1">Final Score</p>
            <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
              {result.score} <span className="text-sm text-ink-secondary">/ {result.maxScore}</span>
            </p>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs text-ink-secondary mb-1">Accuracy</p>
            <p className="font-mono text-2xl font-semibold text-brand-ink tabular-nums">
              {result.accuracy}%
            </p>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs text-ink-secondary mb-1">Correct</p>
            <p className="font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {result.correctCount}
            </p>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs text-ink-secondary mb-1">Incorrect</p>
            <p className="font-mono text-2xl font-semibold text-red-600 dark:text-red-400 tabular-nums">
              {result.incorrectCount}
            </p>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs text-ink-secondary mb-1">Time Taken</p>
            <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
              {formatTimer(result.timeSpentSec)}
            </p>
          </div>
        </div>

        {/* Subject-Wise Performance Table */}
        <div className="bg-surface border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="font-display text-lg font-bold text-ink">
              Subject-Wise Performance Breakdown
            </h3>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-subtle text-xs font-mono text-ink-secondary">
              <tr>
                <th className="px-6 py-3">Subject Code</th>
                <th className="px-6 py-3 text-right">Correct / Total</th>
                <th className="px-6 py-3 text-right">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {result.subjectBreakdown.map((row) => (
                <tr key={row.subjectCode}>
                  <td className="px-6 py-3 font-mono text-xs text-ink">{row.subjectCode}</td>
                  <td className="px-6 py-3 text-right font-mono tabular-nums text-ink">
                    {row.correct} / {row.total}
                  </td>
                  <td className="px-6 py-3 text-right font-mono tabular-nums font-semibold text-brand-ink">
                    {row.accuracy}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detailed Answer Key */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold text-ink">
            Answer Key &amp; Referenced Explanations
          </h3>
          {result.questions.map((q, idx) => {
            const picked = result.answers[q.id];
            const isCorrect = picked === q.correctIndex;
            const isSkipped = picked === undefined;
            return (
              <div key={q.id} className="bg-surface border border-line rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-ink-secondary">
                    Q{idx + 1} · {q.subjectCode} · {q.topic}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isSkipped
                        ? 'text-ink-secondary'
                        : isCorrect
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isCorrect && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {!isCorrect && !isSkipped && <XCircle className="w-3.5 h-3.5" />}
                    {isSkipped
                      ? 'Unattempted (0)'
                      : isCorrect
                        ? `Correct (+${result.test.positiveMarks})`
                        : `Incorrect (-${result.test.negativeMarks})`}
                  </span>
                </div>
                <p className="text-sm font-medium text-ink">{q.prompt}</p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-mono">
                  Correct: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                  {!isSkipped && !isCorrect && (
                    <span className="text-red-600 dark:text-red-400 ml-3">
                      Your choice: {String.fromCharCode(65 + picked)}. {q.options[picked]}
                    </span>
                  )}
                </p>
                <p className="text-sm text-ink-secondary leading-relaxed">{q.explanation}</p>
                <p className="text-xs text-ink-muted">Reference: {q.reference}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // TEST SERIES LOBBY & CUSTOM TEST BUILDER
  // -------------------------------------------------------------------------
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Configurable Marking Schemes · Negative Marking · Auto-Submit CBT
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Online Test Engine</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowBuilder(!showBuilder)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer self-start sm:self-auto transition-colors"
        >
          <Sliders className="w-3.5 h-3.5" />
          {showBuilder ? 'Close Custom Test Builder' : 'Build Custom Test'}
        </button>
      </div>

      {/* Custom Test Builder */}
      {showBuilder && (
        <div className="bg-surface border border-brand rounded-2xl p-6 space-y-5 shadow-xs dark:shadow-none">
          <div>
            <h3 className="font-display text-xl font-bold text-ink">Custom CBT Test Builder</h3>
            <p className="text-xs text-ink-secondary">
              Configure your own duration, marking scheme, subject scope, or generate a targeted retest from previously missed MCQs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Test Name</label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Exam Track</label>
              <select
                value={customTrack}
                onChange={(e) => {
                  const t = e.target.value as 'bhms_ug' | 'aiapget';
                  setCustomTrack(t);
                  if (t === 'aiapget') {
                    setCustomPositive(4);
                    setCustomNegative(1);
                  } else {
                    setCustomPositive(2);
                    setCustomNegative(0);
                  }
                }}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                <option value="aiapget">AIAPGET Pattern (+4 / -1)</option>
                <option value="bhms_ug">BHMS University Objective (+2 / 0)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Subject Scope</label>
              <select
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                <option value="all">All Subjects ({mcqBank.length} MCQs)</option>
                {BHMS_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.shortName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Questions Count</label>
              <input
                type="number"
                min={1}
                max={120}
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-sm font-mono bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Duration (Minutes)</label>
              <input
                type="number"
                min={1}
                max={180}
                value={customDuration}
                onChange={(e) => setCustomDuration(Number(e.target.value))}
                className="w-full px-3.5 py-2 text-sm font-mono bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">+ Marks</label>
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  max={10}
                  value={customPositive}
                  onChange={(e) => setCustomPositive(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">- Negative</label>
                <input
                  type="number"
                  step="0.25"
                  min={0}
                  max={5}
                  value={customNegative}
                  onChange={(e) => setCustomNegative(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-line">
            <div className="flex flex-wrap items-center gap-5 text-xs text-ink">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customRandomize}
                  onChange={(e) => setCustomRandomize(e.target.checked)}
                />
                Randomize question order
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyIncorrect}
                  onChange={(e) => setOnlyIncorrect(e.target.checked)}
                />
                Build strictly from previously incorrect MCQs ({incorrectIds.size})
              </label>
            </div>
            <button
              type="button"
              onClick={launchCustomTest}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              Launch Custom CBT
            </button>
          </div>
        </div>
      )}

      {/* Published Curated Tests */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {tests.map((test) => (
          <div
            key={test.id}
            className="bg-surface border border-line hover:border-brand/40 rounded-2xl p-6 flex flex-col justify-between transition-colors"
          >
            <div>
              <p className="text-xs font-mono font-semibold text-brand-ink mb-2">
                {test.category} · {test.examTrack === 'aiapget' ? 'AIAPGET Track' : 'BHMS UG'}
              </p>
              <h3 className="font-display text-lg font-bold text-ink mb-2">{test.title}</h3>
              <p className="text-xs text-ink-secondary leading-relaxed mb-5">{test.description}</p>
            </div>
            <div className="space-y-4 pt-4 border-t border-line">
              <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums text-ink-secondary">
                <div>
                  <span className="block text-ink font-semibold">{test.questionIds.length}</span>
                  <span>MCQs</span>
                </div>
                <div>
                  <span className="block text-ink font-semibold">{test.durationMins}m</span>
                  <span>Duration</span>
                </div>
                <div>
                  <span className="block text-ink font-semibold">
                    +{test.positiveMarks}/-{test.negativeMarks}
                  </span>
                  <span>Marking</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => launchTest(test)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                Begin CBT Test
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Attempt History */}
      <div className="bg-surface border border-line rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-line flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-ink">
            Your Completed Test Attempts ({testAttempts.length})
          </h3>
          <span className="text-xs text-ink-secondary">
            All-India percentile unlocks only with statistically significant participant cohorts.
          </span>
        </div>
        {testAttempts.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-secondary">
            No completed attempts recorded yet. Start any curated test above to track genuine score progression.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-subtle text-xs font-mono text-ink-secondary">
                <tr>
                  <th className="px-6 py-3">Test Name</th>
                  <th className="px-6 py-3">Track</th>
                  <th className="px-6 py-3 text-right">Score</th>
                  <th className="px-6 py-3 text-right">Accuracy</th>
                  <th className="px-6 py-3 text-right">C / I / U</th>
                  <th className="px-6 py-3 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {testAttempts.map((att) => (
                  <tr key={att.id} className="hover:bg-subtle/60 transition-colors">
                    <td className="px-6 py-3 font-medium text-ink">{att.testTitle}</td>
                    <td className="px-6 py-3 font-mono text-xs text-ink-secondary">
                      {att.examTrack === 'aiapget' ? 'AIAPGET' : 'BHMS UG'}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums font-semibold text-ink">
                      {att.score}/{att.maxScore}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-brand-ink font-semibold">
                      {att.accuracy}%
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-xs text-ink-secondary">
                      {att.correctCount} / {att.incorrectCount} / {att.unansweredCount}
                    </td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-xs text-ink-secondary">
                      {formatTimer(att.timeSpentSec)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
