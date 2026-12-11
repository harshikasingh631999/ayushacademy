import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { createDoubtTicket } from '../lib/firestoreService';
import { BHMS_SUBJECTS, SOURCE_TYPE_META, type QuestionItem } from '../types/academy';

type PracticeMode = 'study' | 'timed' | 'incorrect' | 'bookmarked' | 'random';

export function McqPracticeView() {
  const {
    questions,
    progressItems,
    toggleQuestionBookmark,
    recordIncorrectQuestion,
    firebaseUser,
    profile,
    showToast,
    refreshUserData,
  } = useAcademy();

  const [mode, setMode] = useState<PracticeMode>('study');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [trackFilter, setTrackFilter] = useState<'all' | 'bhms_ug' | 'aiapget'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedTimed, setSubmittedTimed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportNote, setReportNote] = useState('');
  const [submittingReport, setSubmittingReport] = useState(false);

  const bookmarkedIds = useMemo(
    () =>
      new Set(
        progressItems
          .filter((p) => p.itemType === 'question' && p.bookmarked)
          .map((p) => p.refId)
      ),
    [progressItems]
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

  const mcqPool = useMemo(() => {
    let list = questions.filter((q) => q.questionFormat === 'mcq' && q.options.length >= 2);
    if (subjectFilter !== 'all') list = list.filter((q) => q.subjectCode === subjectFilter);
    if (trackFilter !== 'all') list = list.filter((q) => q.examTrack === trackFilter);
    if (difficultyFilter !== 'all') list = list.filter((q) => q.difficulty === difficultyFilter);
    if (mode === 'incorrect') list = list.filter((q) => incorrectIds.has(q.id));
    if (mode === 'bookmarked') list = list.filter((q) => bookmarkedIds.has(q.id));

    if (mode === 'random' || shuffleSeed > 0) {
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 7 + shuffleSeed * 3) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    return list;
  }, [questions, subjectFilter, trackFilter, difficultyFilter, mode, incorrectIds, bookmarkedIds, shuffleSeed]);

  useEffect(() => {
    if (mode !== 'timed' || submittedTimed || mcqPool.length === 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmittedTimed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, submittedTimed, mcqPool.length]);

  const handleSelectOption = (q: QuestionItem, idx: number) => {
    if (mode === 'timed' && submittedTimed) return;
    // Lock selection once an answer has been chosen and instant feedback is revealed
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    const hasVerifiedKey = q.correctIndex >= 0 && q.correctIndex < q.options.length;
    if (hasVerifiedKey && idx !== q.correctIndex) {
      void recordIncorrectQuestion(q);
    }
  };

  const handleSubmitTimed = () => {
    setSubmittedTimed(true);
    showToast('Timed practice session graded.');
  };

  const resetSession = () => {
    setAnswers({});
    setSubmittedTimed(false);
    setSecondsLeft(Math.max(120, mcqPool.length * 45));
  };

  const handleReportError = async (q: QuestionItem) => {
    if (!firebaseUser || !profile) {
      showToast('Please sign in to submit an error report for faculty review.');
      return;
    }
    if (reportNote.trim().length < 5) {
      showToast('Please describe the suspected error or textbook discrepancy.');
      return;
    }
    setSubmittingReport(true);
    try {
      await createDoubtTicket(firebaseUser.uid, profile.fullName, {
        subjectCode: q.subjectCode,
        topic: q.topic,
        questionRefId: q.id,
        kind: 'error_report',
        title: `MCQ Correction Report: ${q.subjectCode} (${q.topic})`,
        body: reportNote.trim(),
      });
      await refreshUserData();
      setReportingId(null);
      setReportNote('');
      showToast('Error report routed to Faculty Review queue.');
    } finally {
      setSubmittingReport(false);
    }
  };

  const answeredCount = mcqPool.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = mcqPool.filter((q) => answers[q.id] === q.correctIndex).length;

  const formatClock = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Immediate Feedback · Timed Sprints · Error Queue · Provenance Tagged
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">MCQ Practice Bank</h2>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-ink-secondary">
          <span>
            Attempted: <strong className="text-ink">{answeredCount}</strong>/{mcqPool.length}
          </span>
          {answeredCount > 0 && (
            <span>
              Accuracy:{' '}
              <strong className="text-brand-ink">
                {Math.round((correctCount / answeredCount) * 100)}%
              </strong>
            </span>
          )}
          {mode === 'timed' && (
            <span className="inline-flex items-center gap-1.5 text-ink font-semibold">
              <Clock className="w-3.5 h-3.5 text-brand-ink" />
              {formatClock(secondsLeft)}
            </span>
          )}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-subtle border border-line rounded-xl">
          {(
            [
              { id: 'study', label: 'Untimed Study' },
              { id: 'timed', label: 'Timed Practice' },
              { id: 'random', label: 'Random Mix' },
              { id: 'incorrect', label: `Incorrect (${incorrectIds.size})` },
              { id: 'bookmarked', label: `Bookmarked (${bookmarkedIds.size})` },
            ] as { id: PracticeMode; label: string }[]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setAnswers({});
                setSubmittedTimed(false);
                setSecondsLeft(Math.max(120, mcqPool.length * 45));
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                mode === m.id
                  ? 'bg-brand text-white shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShuffleSeed((s) => s + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink bg-surface border border-line rounded-xl hover:border-brand/50 cursor-pointer transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={resetSession}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink bg-surface border border-line rounded-xl hover:border-brand/50 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Answers
          </button>
          {mode === 'timed' && !submittedTimed && mcqPool.length > 0 && (
            <button
              type="button"
              onClick={handleSubmitTimed}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              Submit Timed Practice
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All BHMS Subjects</option>
          {BHMS_SUBJECTS.map((s) => (
            <option key={s.code} value={s.code}>
              {s.code} — {s.shortName}
            </option>
          ))}
        </select>

        <select
          value={trackFilter}
          onChange={(e) => setTrackFilter(e.target.value as 'all' | 'bhms_ug' | 'aiapget')}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Exam Tracks</option>
          <option value="bhms_ug">BHMS University Track</option>
          <option value="aiapget">AIAPGET Homoeopathy Track</option>
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Difficulty Levels</option>
          <option value="Easy">Easy</option>
          <option value="Moderate">Moderate</option>
          <option value="High-Yield">High-Yield</option>
        </select>
      </div>

      {/* Question Cards */}
      {mcqPool.length === 0 ? (
        <div className="bg-surface border border-line rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-ink mb-1">
            No questions in this selection yet
          </p>
          <p className="text-sm text-ink-secondary">
            {mode === 'incorrect'
              ? 'You have no logged incorrect questions yet. Complete a practice set or CBT test to populate your error review queue.'
              : mode === 'bookmarked'
                ? 'Bookmark any MCQ while practicing to build your personal high-yield deck.'
                : 'Try broadening your subject or difficulty filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {mcqPool.map((q, qIdx) => {
            const chosen = answers[q.id];
            const hasChosen = chosen !== undefined;
            const hasVerifiedKey = q.correctIndex >= 0 && q.correctIndex < q.options.length;
            const reveal = hasChosen || (mode === 'timed' && submittedTimed);
            const isSelectionCorrect = hasChosen && hasVerifiedKey && chosen === q.correctIndex;
            const storedExplanation = (q.explanation || '').trim();
            const isBookmarked = bookmarkedIds.has(q.id);
            const sourceMeta = SOURCE_TYPE_META[q.sourceType];

            return (
              <div key={q.id} className="bg-surface border border-line rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      Q{qIdx + 1}.
                    </span>
                    <span className="font-mono font-semibold text-brand-ink">{q.subjectCode}</span>
                    <span>·</span>
                    <span>{q.topic}</span>
                    <span>·</span>
                    <span>{q.difficulty}</span>
                    <span>·</span>
                    <span className={sourceMeta.toneClass}>{sourceMeta.label}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void toggleQuestionBookmark(q)}
                      className="inline-flex items-center gap-1 hover:text-brand-ink cursor-pointer"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-3.5 h-3.5 text-brand-ink" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                      <span>{isBookmarked ? 'Saved' : 'Bookmark'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setReportingId(reportingId === q.id ? null : q.id)}
                      className="inline-flex items-center gap-1 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>Report Error</span>
                    </button>
                  </div>
                </div>

                <p className="text-base font-medium text-ink leading-relaxed mb-4">
                  {q.prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = chosen === oIdx;
                    const isCorrect = hasVerifiedKey && oIdx === q.correctIndex;
                    const isLocked = hasChosen || (mode === 'timed' && submittedTimed);
                    let cls =
                      'bg-subtle border-line text-ink hover:border-brand/60 cursor-pointer';

                    if (reveal) {
                      if (isCorrect) {
                        cls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold cursor-default';
                      } else if (isPicked && !isCorrect && hasVerifiedKey) {
                        cls =
                          'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-900 dark:text-red-200 font-semibold cursor-default';
                      } else if (isPicked) {
                        cls = 'bg-brand-soft border-brand text-brand-ink font-medium cursor-default';
                      } else {
                        cls = 'bg-subtle border-line text-ink-secondary opacity-75 cursor-default';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isLocked}
                        onClick={() => handleSelectOption(q, oIdx)}
                        className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start justify-between gap-2 ${cls}`}
                      >
                        <span>
                          <span className="font-mono text-xs mr-2">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          {opt}
                        </span>
                        {reveal && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {reveal && hasVerifiedKey && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {reveal && (
                  <div className="mt-4 space-y-2.5" aria-live="polite">
                    {hasChosen && hasVerifiedKey && (
                      <div
                        className={`rounded-xl border px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                          isSelectionCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/70 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200'
                            : 'bg-red-50 dark:bg-red-950/50 border-red-500/70 dark:border-red-600 text-red-900 dark:text-red-200'
                        }`}
                      >
                        {isSelectionCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                        )}
                        <span>
                          {isSelectionCorrect
                            ? 'Correct Answer!'
                            : 'Incorrect Answer! Correct answer is highlighted in green.'}
                        </span>
                      </div>
                    )}

                    {(storedExplanation.length > 0 || (q.reference && q.reference.trim().length > 0)) && (
                      <div className="border border-line bg-subtle p-4 rounded-xl text-sm space-y-1.5">
                        {storedExplanation.length > 0 && (
                          <>
                            <p className="text-xs font-mono font-semibold text-brand-ink">
                              Explanation
                            </p>
                            <p className="text-ink leading-relaxed">{storedExplanation}</p>
                          </>
                        )}
                        {q.reference && q.reference.trim().length > 0 && (
                          <p className="text-xs text-ink-secondary">
                            Reference: {q.reference}
                            {q.examName ? ` · ${q.examName}` : ''}
                            {q.pyqYear > 0 ? ` (${q.pyqYear})` : ''}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {reportingId === q.id && (
                  <div className="mt-4 pt-4 border-t border-line space-y-2">
                    <label className="block text-xs font-semibold text-ink">
                      Report discrepancy in answer key, explanation, or citation
                    </label>
                    <textarea
                      rows={2}
                      value={reportNote}
                      onChange={(e) => setReportNote(e.target.value)}
                      placeholder="Specify the textbook reference or suspected error..."
                      className="w-full px-3.5 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReportingId(null)}
                        className="px-3 py-1.5 text-xs text-ink-secondary hover:text-ink cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={submittingReport}
                        onClick={() => void handleReportError(q)}
                        className="px-3.5 py-1.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
                      >
                        {submittingReport ? 'Submitting...' : 'Send to Faculty'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
