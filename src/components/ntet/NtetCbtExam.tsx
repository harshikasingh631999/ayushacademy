import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Grid,
  Info,
  Lock,
  Send,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import {
  computeNtetPaletteStatus,
  NTET_CATEGORY_LABELS,
  NtetActiveSession,
  NtetQuestion,
  NtetQuestionPaletteState,
  NtetTestMeta,
} from '../../types/ntet';
import { saveNtetSession } from '../../lib/ntetService';
import { NtetPromptRenderer } from './NtetPromptRenderer';

interface NtetCbtExamProps {
  test: NtetTestMeta;
  questions: NtetQuestion[];
  candidateName: string;
  userId: string | null;
  initialSession: NtetActiveSession | null;
  isPreview?: boolean;
  onSubmitExam: (payload: {
    attemptId: string;
    answers: Record<string, number>;
    timeSpentSec: number;
  }) => Promise<void>;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const PALETTE_STYLES: Record<NtetQuestionPaletteState, string> = {
  not_visited:
    'bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
  not_answered:
    'bg-red-600 text-white border-red-700',
  answered:
    'bg-emerald-600 text-white border-emerald-700',
  marked_review:
    'bg-purple-600 text-white border-purple-700',
  answered_marked:
    'bg-purple-700 text-white border-purple-800 ring-2 ring-emerald-400/70',
};

export const NtetCbtExam: React.FC<NtetCbtExamProps> = ({
  test,
  questions,
  candidateName,
  userId,
  initialSession,
  isPreview = false,
  onSubmitExam,
  onExit,
}) => {
  const durationSec = Math.max(60, Math.round(test.durationMins * 60));
  const instantFeedbackEnabled = test.instantFeedback !== false;

  // If resuming an existing session, skip instructions directly into live CBT
  const [stage, setStage] = useState<'instructions' | 'exam'>(
    initialSession && !isPreview ? 'exam' : 'instructions'
  );
  const [declarationChecked, setDeclarationChecked] = useState(false);

  const attemptIdRef = useRef<string>(
    initialSession?.attemptId || `ntet_att_${test.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );
  const startedAtMsRef = useRef<number>(initialSession?.startedAtMs || Date.now());
  const submittingRef = useRef<boolean>(false);

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const idx = initialSession?.currentIndex ?? 0;
    return idx >= 0 && idx < questions.length ? idx : 0;
  });

  const [answers, setAnswers] = useState<Record<string, number>>(
    () => ({ ...(initialSession?.answers || {}) })
  );

  const [visited, setVisited] = useState<Record<string, boolean>>(() => {
    const base = { ...(initialSession?.visited || {}) };
    const firstId = questions[initialSession?.currentIndex ?? 0]?.id;
    if (firstId) base[firstId] = true;
    return base;
  });

  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>(
    () => ({ ...(initialSession?.markedForReview || {}) })
  );

  const [remainingSec, setRemainingSec] = useState<number>(() => {
    if (initialSession && !isPreview) {
      const elapsed = Math.floor((Date.now() - initialSession.startedAtMs) / 1000);
      return Math.max(0, initialSession.durationSec - elapsed);
    }
    return durationSec;
  });

  const [paletteDrawerOpen, setPaletteDrawerOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const currentQuestion = questions[currentIndex];

  // Keep latest state in refs for reliable auto-submit and auto-save
  const stateRef = useRef({
    answers,
    visited,
    markedForReview,
    currentIndex,
    remainingSec,
  });
  stateRef.current = { answers, visited, markedForReview, currentIndex, remainingSec };

  const persistSessionNow = useCallback(
    (override?: Partial<NtetActiveSession>) => {
      if (isPreview || stage !== 'exam' || submittingRef.current) return;
      const cur = stateRef.current;
      const session: NtetActiveSession = {
        id: test.id,
        ownerId: userId || 'guest',
        testId: test.id,
        testTitle: test.title,
        startedAtMs: startedAtMsRef.current,
        durationSec,
        remainingSec: cur.remainingSec,
        currentIndex: cur.currentIndex,
        answers: cur.answers,
        visited: cur.visited,
        markedForReview: cur.markedForReview,
        submitted: false,
        attemptId: attemptIdRef.current,
        updatedAtMs: Date.now(),
        ...override,
      };
      void saveNtetSession(userId, session);
    },
    [durationSec, isPreview, stage, test.id, test.title, userId]
  );

  const triggerFinalSubmit = useCallback(async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');

    try {
      const elapsedSec = Math.min(
        durationSec,
        Math.max(1, Math.round((Date.now() - startedAtMsRef.current) / 1000))
      );
      await onSubmitExam({
        attemptId: attemptIdRef.current,
        answers: stateRef.current.answers,
        timeSpentSec: elapsedSec,
      });
    } catch (err) {
      submittingRef.current = false;
      setSubmitting(false);
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit exam. Please retry.'
      );
    }
  }, [durationSec, onSubmitExam]);

  // Countdown Timer (Wall-clock anchored so tab throttling or reload stays accurate)
  useEffect(() => {
    if (stage !== 'exam' || isPreview) return;

    const tick = () => {
      const elapsed = Math.floor((Date.now() - startedAtMsRef.current) / 1000);
      const nextRem = Math.max(0, durationSec - elapsed);
      setRemainingSec(nextRem);
      if (nextRem <= 0 && !submittingRef.current) {
        void triggerFinalSubmit();
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [durationSec, isPreview, stage, triggerFinalSubmit]);

  // Periodic background auto-save every 15 seconds
  useEffect(() => {
    if (stage !== 'exam' || isPreview) return;
    const saver = window.setInterval(() => {
      persistSessionNow();
    }, 15000);
    return () => window.clearInterval(saver);
  }, [isPreview, persistSessionNow, stage]);

  // Warn before accidental browser tab close/refresh during live exam
  useEffect(() => {
    if (stage !== 'exam' || isPreview) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      persistSessionNow();
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isPreview, persistSessionNow, stage]);

  const startLiveExam = () => {
    if (!isPreview && !declarationChecked) return;
    startedAtMsRef.current = Date.now();
    setRemainingSec(durationSec);
    const firstId = questions[0]?.id;
    const initialVisited = firstId ? { [firstId]: true } : {};
    setVisited(initialVisited);
    setStage('exam');
    if (!isPreview) {
      const session: NtetActiveSession = {
        id: test.id,
        ownerId: userId || 'guest',
        testId: test.id,
        testTitle: test.title,
        startedAtMs: startedAtMsRef.current,
        durationSec,
        remainingSec: durationSec,
        currentIndex: 0,
        answers: {},
        visited: initialVisited,
        markedForReview: {},
        submitted: false,
        attemptId: attemptIdRef.current,
        updatedAtMs: Date.now(),
      };
      void saveNtetSession(userId, session);
    }
  };

  const navigateTo = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= questions.length) return;
    const targetId = questions[targetIndex].id;
    const nextVisited = { ...visited, [targetId]: true };
    setVisited(nextVisited);
    setCurrentIndex(targetIndex);
    setPaletteDrawerOpen(false);
    persistSessionNow({ currentIndex: targetIndex, visited: nextVisited });
  };

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    // In Instant Answer Feedback Mode, lock selection once feedback is revealed; in Real CBT Mode allow switching freely
    if (instantFeedbackEnabled && answers[currentQuestion.id] !== undefined) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: optionIdx };
    const nextVisited = { ...visited, [currentQuestion.id]: true };
    setAnswers(nextAnswers);
    setVisited(nextVisited);
    persistSessionNow({ answers: nextAnswers, visited: nextVisited });
  };

  const handleClearResponse = () => {
    if (!currentQuestion || answers[currentQuestion.id] === undefined) return;
    // Responses remain locked once selected only in Instant Answer Feedback Mode
    if (instantFeedbackEnabled) return;
    const nextAnswers = { ...answers };
    delete nextAnswers[currentQuestion.id];
    setAnswers(nextAnswers);
    persistSessionNow({ answers: nextAnswers });
  };

  const handleSaveAndNext = () => {
    if (!currentQuestion) return;
    const nextMarked = { ...markedForReview };
    delete nextMarked[currentQuestion.id];
    setMarkedForReview(nextMarked);
    const nextIdx = currentIndex < questions.length - 1 ? currentIndex + 1 : currentIndex;
    const nextId = questions[nextIdx]?.id;
    const nextVisited = nextId ? { ...visited, [currentQuestion.id]: true, [nextId]: true } : visited;
    setVisited(nextVisited);
    setCurrentIndex(nextIdx);
    persistSessionNow({
      currentIndex: nextIdx,
      visited: nextVisited,
      markedForReview: nextMarked,
    });
  };

  const handleMarkForReviewAndNext = () => {
    if (!currentQuestion) return;
    const nextMarked = { ...markedForReview, [currentQuestion.id]: true };
    setMarkedForReview(nextMarked);
    const nextIdx = currentIndex < questions.length - 1 ? currentIndex + 1 : currentIndex;
    const nextId = questions[nextIdx]?.id;
    const nextVisited = nextId ? { ...visited, [currentQuestion.id]: true, [nextId]: true } : visited;
    setVisited(nextVisited);
    setCurrentIndex(nextIdx);
    persistSessionNow({
      currentIndex: nextIdx,
      visited: nextVisited,
      markedForReview: nextMarked,
    });
  };

  const paletteCounts = useMemo(() => {
    const counts: Record<NtetQuestionPaletteState, number> = {
      not_visited: 0,
      not_answered: 0,
      answered: 0,
      marked_review: 0,
      answered_marked: 0,
    };
    for (const q of questions) {
      const st = computeNtetPaletteStatus(q.id, answers, visited, markedForReview);
      counts[st] += 1;
    }
    return counts;
  }, [questions, answers, visited, markedForReview]);

  const instructionLines = useMemo(() => {
    return (test.instructions || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
  }, [test.instructions]);

  // ------------------------------------------------------------------
  // STAGE 1: Pre-Exam Instructions Screen (NTA CBT Style)
  // ------------------------------------------------------------------
  if (stage === 'instructions') {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <header className="sticky top-0 z-20 bg-[#0F2744] text-white border-b border-[#1D3E6E] px-4 sm:px-6 py-3.5">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                AYUSH UNIVERSE · NTET HOMOEOPATHY CBT {isPreview ? '(ADMIN PREVIEW)' : ''}
              </p>
              <h1 className="text-base sm:text-lg font-bold text-white">{test.title}</h1>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
            <h2 className="text-xl font-bold text-[#0F2744] dark:text-white mb-1">
              General Examination Instructions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
              Please read the test pattern and question palette symbols carefully before beginning.
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Category &amp; Year</dt>
                <dd className="text-sm font-bold text-[#0F2744] dark:text-white mt-0.5">
                  {NTET_CATEGORY_LABELS[test.category]} ({test.examYear})
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Total Questions</dt>
                <dd className="text-sm font-bold text-[#0F2744] dark:text-white mt-0.5 tabular-nums">
                  {questions.length} MCQs
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Total Marks</dt>
                <dd className="text-sm font-bold text-[#0F2744] dark:text-white mt-0.5 tabular-nums">
                  {Math.round(questions.length * test.marksPerQuestion * 100) / 100} Marks
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Duration</dt>
                <dd className="text-sm font-bold text-[#0F2744] dark:text-white mt-0.5 tabular-nums">
                  {test.durationMins} Minutes
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Marking Scheme</dt>
                <dd className="text-sm font-bold text-[#0F2744] dark:text-white mt-0.5 tabular-nums">
                  +{test.marksPerQuestion} Correct ·{' '}
                  {test.negativeMarks > 0 ? `-${test.negativeMarks} Wrong` : 'No Negative'}
                </dd>
              </div>
            </dl>

            {test.sourceNote && (
              <p className="mb-5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
                <strong>Paper Reference:</strong> {test.sourceNote}
              </p>
            )}

            <div className="space-y-2.5 mb-6">
              {instructionLines.map((line, i) => (
                <p key={i} className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            {/* NTA 5-State Question Palette Legend */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
              <h3 className="text-sm font-bold text-[#0F2744] dark:text-white mb-3">
                NTA Question Navigation Palette Legend
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md border flex items-center justify-center font-bold bg-slate-200 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                    1
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">Not Visited (Grey)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md border flex items-center justify-center font-bold bg-red-600 text-white border-red-700">
                    2
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">Not Answered (Red)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md border flex items-center justify-center font-bold bg-emerald-600 text-white border-emerald-700">
                    3
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">Answered (Green)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md border flex items-center justify-center font-bold bg-purple-600 text-white border-purple-700">
                    4
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">Marked for Review (Purple)</span>
                </div>
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <span className="relative w-7 h-7 rounded-md border flex items-center justify-center font-bold bg-purple-700 text-white border-purple-800">
                    5
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white absolute -bottom-1 -right-1" />
                  </span>
                  <span className="text-slate-700 dark:text-slate-300">
                    Answered &amp; Marked for Review (Purple with Green Dot — evaluated on submit)
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {isPreview ? (
              <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                Admin Preview Mode — Responses are not recorded as official student attempts.
              </p>
            ) : (
              <label className="flex items-start gap-3 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={declarationChecked}
                  onChange={(e) => setDeclarationChecked(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0F2744] focus:ring-[#1D3E6E]"
                />
                <span>
                  I have read and understood all instructions. I am ready to begin{' '}
                  <strong className="text-[#0F2744] dark:text-white">{test.title}</strong> in timed
                  CBT examination mode.
                </span>
              </label>
            )}

            <button
              type="button"
              disabled={!isPreview && !declarationChecked}
              onClick={startLiveExam}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] disabled:opacity-45 disabled:cursor-not-allowed text-white px-6 py-3 text-sm font-bold transition-colors"
            >
              {isPreview ? 'Launch Preview CBT' : 'Start Test'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </section>
        </main>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // STAGE 2: Distraction-Free Fullscreen NTA-Style CBT Interface
  // ------------------------------------------------------------------
  const isCriticalTime = remainingSec <= 120;
  const isWarningTime = remainingSec <= 600 && !isCriticalTime;

  const renderPaletteContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-[#0F2744] dark:text-white">Question Palette</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {paletteCounts.answered + paletteCounts.answered_marked}/{questions.length} Answered
          </span>
        </div>

        {/* 5-State Explicit Counter Grid */}
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2 py-1.5">
            <span className="w-5 h-5 rounded bg-emerald-600 text-white font-bold flex items-center justify-center tabular-nums shrink-0">
              {paletteCounts.answered}
            </span>
            <span className="text-slate-700 dark:text-slate-300 leading-tight">Answered</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2 py-1.5">
            <span className="w-5 h-5 rounded bg-red-600 text-white font-bold flex items-center justify-center tabular-nums shrink-0">
              {paletteCounts.not_answered}
            </span>
            <span className="text-slate-700 dark:text-slate-300 leading-tight">Not Answered</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2 py-1.5">
            <span className="w-5 h-5 rounded bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold flex items-center justify-center tabular-nums shrink-0">
              {paletteCounts.not_visited}
            </span>
            <span className="text-slate-700 dark:text-slate-300 leading-tight">Not Visited</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2 py-1.5">
            <span className="w-5 h-5 rounded bg-purple-600 text-white font-bold flex items-center justify-center tabular-nums shrink-0">
              {paletteCounts.marked_review}
            </span>
            <span className="text-slate-700 dark:text-slate-300 leading-tight">Marked Review</span>
          </div>
          <div className="col-span-2 flex items-center gap-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 px-2 py-1.5">
            <span className="relative w-5 h-5 rounded bg-purple-700 text-white font-bold flex items-center justify-center tabular-nums shrink-0">
              {paletteCounts.answered_marked}
              <span className="w-2 h-2 rounded-full bg-emerald-400 border border-white absolute -bottom-0.5 -right-0.5" />
            </span>
            <span className="text-slate-700 dark:text-slate-300 leading-tight">
              Answered &amp; Marked for Review
            </span>
          </div>
        </div>
      </div>

      {/* Direct Question Jump Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, idx) => {
            const state = computeNtetPaletteStatus(q.id, answers, visited, markedForReview);
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => navigateTo(idx)}
                aria-label={`Question ${q.questionNumber}: ${state.replace('_', ' ')}`}
                className={`relative h-9 rounded-lg border text-xs font-bold tabular-nums transition-transform ${
                  PALETTE_STYLES[state]
                } ${isCurrent ? 'ring-2 ring-offset-2 ring-[#0F2744] dark:ring-amber-400 dark:ring-offset-slate-900 scale-105' : 'hover:opacity-90'}`}
              >
                {q.questionNumber}
                {state === 'answered_marked' && (
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white absolute -bottom-1 -right-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit Action Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
        {isPreview ? (
          <button
            type="button"
            onClick={onExit}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] text-white px-4 py-2.5 text-sm font-bold transition-colors"
          >
            Exit Preview Mode
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmModalOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] text-white px-4 py-2.5 text-sm font-bold transition-colors"
          >
            <Send className="w-4 h-4" />
            Submit Test
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top NTA Examination Header */}
      <header className="shrink-0 bg-[#0F2744] text-white border-b border-[#1D3E6E] px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300 truncate">
              AYUSH UNIVERSE · NTET HOMOEOPATHY {isPreview ? '· ADMIN PREVIEW' : ''}
            </p>
            <h1 className="text-sm sm:text-base font-bold text-white truncate">{test.title}</h1>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <div className="hidden md:block text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-300">Candidate</p>
              <p className="text-xs font-semibold text-white truncate max-w-[160px]">
                {candidateName}
              </p>
            </div>

            {/* Live Countdown Timer */}
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 border font-mono text-sm sm:text-base font-bold tabular-nums ${
                isCriticalTime
                  ? 'bg-red-600/90 border-red-400 text-white animate-pulse'
                  : isWarningTime
                    ? 'bg-amber-600/90 border-amber-400 text-white'
                    : 'bg-white/10 border-white/20 text-white'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>{isPreview ? `${test.durationMins}:00` : formatClock(remainingSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => setPaletteDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-3 py-2 text-xs font-semibold text-white"
            >
              <Grid className="w-4 h-4" />
              Palette
            </button>

            {isPreview && (
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1 rounded-xl bg-amber-600 hover:bg-amber-500 px-3 py-1.5 text-xs font-bold text-white"
              >
                Close Preview
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left/Center Question Stage */}
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {currentQuestion ? (
            <>
              {/* Question Metadata Sub-bar */}
              <div className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm sm:text-base font-extrabold text-[#0F2744] dark:text-white tabular-nums">
                    Question {currentQuestion.questionNumber} of {questions.length}
                  </span>
                  <span className="text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    {currentQuestion.subject}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
                  <span className="text-slate-600 dark:text-slate-300">
                    +{test.marksPerQuestion} Mark{test.marksPerQuestion === 1 ? '' : 's'}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {test.negativeMarks > 0 ? `-${test.negativeMarks} Negative` : '0 Negative'}
                  </span>
                </div>
              </div>

              {/* Scrollable Question & 4 Options */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
                    <NtetPromptRenderer prompt={currentQuestion.prompt} />
                  </div>

                  {(() => {
                    const selectedOpt = answers[currentQuestion.id];
                    const hasSelected = selectedOpt !== undefined;
                    const showFeedback = instantFeedbackEnabled && hasSelected;
                    const hasVerifiedKey =
                      instantFeedbackEnabled &&
                      currentQuestion.correctIndex >= 0 &&
                      currentQuestion.correctIndex <= 3;
                    const isSelectionCorrect =
                      showFeedback && hasVerifiedKey && selectedOpt === currentQuestion.correctIndex;
                    const storedExplanation = instantFeedbackEnabled
                      ? (currentQuestion.explanation || '').trim()
                      : '';

                    return (
                      <>
                        <div
                          className="space-y-3"
                          role="radiogroup"
                          aria-label={`Options for Question ${currentQuestion.questionNumber}`}
                        >
                          {currentQuestion.options.map((optText, optIdx) => {
                            const isSelected = selectedOpt === optIdx;
                            const isCorrectOpt =
                              showFeedback && hasVerifiedKey && optIdx === currentQuestion.correctIndex;
                            const isIncorrectSelected =
                              showFeedback &&
                              hasVerifiedKey &&
                              isSelected &&
                              optIdx !== currentQuestion.correctIndex;

                            let optionCls =
                              'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-slate-400 dark:hover:border-slate-600 cursor-pointer';
                            let radioCls = 'border-slate-400 dark:border-slate-600';
                            let radioDotCls = 'bg-slate-700 dark:bg-slate-200';
                            let letterCls = 'text-slate-600 dark:text-slate-300';

                            if (showFeedback) {
                              if (isCorrectOpt) {
                                optionCls =
                                  'border-emerald-500 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold cursor-default';
                                radioCls = 'border-emerald-600 dark:border-emerald-400';
                                radioDotCls = 'bg-emerald-600 dark:bg-emerald-400';
                                letterCls = 'text-emerald-700 dark:text-emerald-300';
                              } else if (isIncorrectSelected) {
                                optionCls =
                                  'border-red-500 dark:border-red-500 bg-red-50 dark:bg-red-950/50 text-red-950 dark:text-red-100 font-semibold cursor-default';
                                radioCls = 'border-red-600 dark:border-red-400';
                                radioDotCls = 'bg-red-600 dark:bg-red-400';
                                letterCls = 'text-red-700 dark:text-red-300';
                              } else if (!hasVerifiedKey && isSelected) {
                                optionCls =
                                  'border-slate-500 dark:border-slate-400 bg-slate-100/80 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 font-semibold cursor-default';
                                radioCls = 'border-slate-700 dark:border-slate-200';
                              } else {
                                optionCls =
                                  'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 opacity-80 cursor-default';
                              }
                            } else if (!instantFeedbackEnabled && isSelected) {
                              optionCls =
                                'border-[#0F2744] dark:border-amber-400 bg-[#0F2744]/5 dark:bg-amber-950/25 text-[#0F2744] dark:text-white font-semibold cursor-pointer';
                              radioCls = 'border-[#0F2744] dark:border-amber-400';
                              radioDotCls = 'bg-[#0F2744] dark:bg-amber-400';
                              letterCls = 'text-[#0F2744] dark:text-amber-300';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                disabled={instantFeedbackEnabled && hasSelected}
                                onClick={() => handleSelectOption(optIdx)}
                                className={`w-full text-left rounded-xl border p-4 flex items-start gap-3.5 transition-colors ${optionCls}`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-colors ${radioCls}`}
                                >
                                  {(isSelected || isCorrectOpt) && (
                                    <span className={`w-2 h-2 rounded-full ${radioDotCls}`} />
                                  )}
                                </span>
                                <span className={`text-sm font-bold shrink-0 mt-0.5 ${letterCls}`}>
                                  {OPTION_LETTERS[optIdx]}.
                                </span>
                                <span className="flex-1 text-sm sm:text-base leading-relaxed">
                                  {optText}
                                </span>
                                {isCorrectOpt && (
                                  <CheckCircle2
                                    aria-label="Correct option"
                                    className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                                  />
                                )}
                                {isIncorrectSelected && (
                                  <XCircle
                                    aria-label="Incorrect option"
                                    className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Instant Answer Feedback Message & Stored Explanation (hidden in strict real CBT mode) */}
                        {showFeedback && (
                          <div className="space-y-3" aria-live="polite">
                            {hasVerifiedKey ? (
                              <div
                                className={`rounded-xl border px-4 py-3 flex items-center gap-2.5 text-sm font-semibold ${
                                  isSelectionCorrect
                                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                                    : 'bg-red-50 dark:bg-red-950/50 border-red-400 dark:border-red-700 text-red-900 dark:text-red-200'
                                }`}
                              >
                                {isSelectionCorrect ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                ) : (
                                  <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                                )}
                                <span>
                                  {isSelectionCorrect
                                    ? 'Correct Answer!'
                                    : 'Incorrect Answer! Correct answer is highlighted in green.'}
                                </span>
                              </div>
                            ) : (
                              <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                                <span>
                                  {/\bDROPPED\b/i.test(storedExplanation)
                                    ? 'Answer recorded. This question was officially marked DROPPED in the NTA Provisional Answer Key — +1 bonus mark is awarded automatically.'
                                    : 'Answer saved. Official answer key for this question is pending admin verification.'}
                                </span>
                              </div>
                            )}

                            {storedExplanation.length > 0 && (
                              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1.5">
                                <p className="text-xs font-bold uppercase tracking-wide text-[#0F2744] dark:text-amber-400">
                                  Explanation
                                </p>
                                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                                  {storedExplanation}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Bottom NTA Action Bar */}
              <footer className="shrink-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-3">
                <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleMarkForReviewAndNext}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Bookmark className="w-4 h-4" />
                      Mark for Review &amp; Next
                    </button>
                    {instantFeedbackEnabled ? (
                      answers[currentQuestion.id] !== undefined ? (
                        <span
                          title="Answer is saved and locked once instant feedback is shown"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 px-3.5 py-2 text-xs sm:text-sm font-semibold select-none"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          Answer Saved
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleClearResponse}
                          disabled
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 text-slate-700 dark:text-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <Eraser className="w-4 h-4" />
                          Clear Response
                        </button>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={handleClearResponse}
                        disabled={answers[currentQuestion.id] === undefined}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Eraser className="w-4 h-4" />
                        Clear Response
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => navigateTo(currentIndex - 1)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 px-3 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={currentIndex >= questions.length - 1}
                      onClick={() => navigateTo(currentIndex + 1)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 px-3 py-2 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveAndNext}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
                    >
                      Save &amp; Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    {!isPreview && (
                      <button
                        type="button"
                        onClick={() => setConfirmModalOpen(true)}
                        className="lg:hidden inline-flex items-center gap-1.5 rounded-xl bg-[#1D3E6E] hover:bg-[#0F2744] text-white px-3.5 py-2 text-xs font-bold transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              </footer>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-center">
              <p className="text-slate-600 dark:text-slate-400">No questions available in this test.</p>
            </div>
          )}
        </main>

        {/* Right Desktop NTA Question Navigation Palette */}
        <aside className="hidden lg:flex w-80 shrink-0 flex-col border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          {renderPaletteContent()}
        </aside>
      </div>

      {/* Mobile Palette Slide-Over Drawer */}
      {paletteDrawerOpen && (
        <div className="fixed inset-0 z-60 lg:hidden flex justify-end bg-slate-950/60 backdrop-blur-xs">
          <div className="w-80 max-w-[90vw] h-full bg-white dark:bg-slate-900 flex flex-col shadow-xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-[#0F2744] text-white">
              <span className="text-sm font-bold">Question Navigation</span>
              <button
                type="button"
                onClick={() => setPaletteDrawerOpen(false)}
                aria-label="Close palette"
                className="p-1 rounded-lg hover:bg-white/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{renderPaletteContent()}</div>
          </div>
        </div>
      )}

      {/* Submission Confirmation Modal */}
      {confirmModalOpen && !isPreview && (
        <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                  Confirm Final Submission
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Once submitted, your answers are locked and your score report will be generated
                  immediately.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 p-3">
                <dt className="text-emerald-800 dark:text-emerald-300">Answered</dt>
                <dd className="text-lg font-bold text-emerald-900 dark:text-emerald-200 tabular-nums">
                  {paletteCounts.answered}
                </dd>
              </div>
              <div className="rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900 p-3">
                <dt className="text-purple-800 dark:text-purple-300">Answered &amp; Marked</dt>
                <dd className="text-lg font-bold text-purple-900 dark:text-purple-200 tabular-nums">
                  {paletteCounts.answered_marked}
                </dd>
              </div>
              <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 p-3">
                <dt className="text-red-800 dark:text-red-300">Not Answered</dt>
                <dd className="text-lg font-bold text-red-900 dark:text-red-200 tabular-nums">
                  {paletteCounts.not_answered + paletteCounts.marked_review}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3">
                <dt className="text-slate-600 dark:text-slate-300">Not Visited</dt>
                <dd className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {paletteCounts.not_visited}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Time Remaining: <strong className="font-mono tabular-nums">{formatClock(remainingSec)}</strong>
            </p>

            {submitError && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                {submitError}
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setConfirmModalOpen(false)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Return to Test
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void triggerFinalSubmit()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] disabled:opacity-50 text-white px-5 py-2 text-xs font-bold transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? 'Submitting...' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
