import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart2,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Grid,
  HelpCircle,
  Info,
  Lock,
  Menu,
  Play,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  Trash2,
  WifiOff,
  X,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  AIAPGET_SUBJECT_BLUEPRINT,
  BHMS_SUBJECTS,
  type QuestionItem,
  type TestDefinition,
} from '../types/academy';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const STORAGE_PREFIX = 'ayush_nta_cbt_session_v1:';
const ACTIVE_EXAM_POINTER_KEY = 'ayush_nta_cbt_active_test_id';
const ACTIVE_TAB_LOCK_KEY = 'ayush_nta_cbt_tab_lock_v1';
const LOCK_CHANNEL_NAME = 'ayush_nta_cbt_lock_channel';
const TAB_LOCK_STALE_MS = 18000;

export interface PersistedCbtSession {
  testId: string;
  testTitle: string;
  examYear?: number;
  subjectLabel?: string;
  startedAt: number;
  endTimestamp: number;
  durationSec: number;
  answers: Record<string, number>;
  reviewFlags: Record<string, boolean>;
  visited: Record<string, boolean>;
  currentIndex: number;
  questionCount: number;
}

export interface SavedCbtSessionSummary {
  testId: string;
  testTitle: string;
  examYear?: number;
  subjectLabel?: string;
  remainingSec: number;
  expired: boolean;
  answeredCount: number;
  questionCount: number;
  currentIndex: number;
}

interface TabLockPayload {
  testId: string;
  tabId: string;
  updatedAt: number;
}

export function getCbtStorageKey(testId: string): string {
  return `${STORAGE_PREFIX}${testId}`;
}

export function readSavedCbtSession(testId: string): PersistedCbtSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getCbtStorageKey(testId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedCbtSession;
    if (
      !parsed ||
      parsed.testId !== testId ||
      typeof parsed.endTimestamp !== 'number' ||
      typeof parsed.startedAt !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getSavedCbtSessionSummary(testId: string): SavedCbtSessionSummary | null {
  const saved = readSavedCbtSession(testId);
  if (!saved) return null;
  const remainingSec = Math.max(0, Math.ceil((saved.endTimestamp - Date.now()) / 1000));
  return {
    testId: saved.testId,
    testTitle: saved.testTitle,
    examYear: saved.examYear,
    subjectLabel: saved.subjectLabel,
    remainingSec,
    expired: remainingSec <= 0,
    answeredCount: Object.keys(saved.answers || {}).length,
    questionCount: saved.questionCount,
    currentIndex: saved.currentIndex || 0,
  };
}

export function getActiveCbtTestId(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(ACTIVE_EXAM_POINTER_KEY);
  } catch {
    return null;
  }
}

export function getActiveCbtSessionSummary(): SavedCbtSessionSummary | null {
  const activeId = getActiveCbtTestId();
  if (!activeId) return null;
  const summary = getSavedCbtSessionSummary(activeId);
  if (!summary) {
    try {
      window.localStorage.removeItem(ACTIVE_EXAM_POINTER_KEY);
    } catch {
      // ignore
    }
    return null;
  }
  return summary;
}

export function clearSavedCbtSession(testId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getCbtStorageKey(testId));
    if (window.localStorage.getItem(ACTIVE_EXAM_POINTER_KEY) === testId) {
      window.localStorage.removeItem(ACTIVE_EXAM_POINTER_KEY);
    }
    const rawLock = window.localStorage.getItem(ACTIVE_TAB_LOCK_KEY);
    if (rawLock) {
      const parsed = JSON.parse(rawLock) as TabLockPayload;
      if (parsed.testId === testId) {
        window.localStorage.removeItem(ACTIVE_TAB_LOCK_KEY);
      }
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function formatExamClock(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatDurationReadable(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function subjectGroupForCode(code: string): string {
  const group = AIAPGET_SUBJECT_BLUEPRINT.find((g) => g.subjectCodes.includes(code));
  return group ? group.subject : BHMS_SUBJECTS.find((s) => s.code === code)?.shortName || code;
}

function extractQuestionIdLabel(q: QuestionItem): string | null {
  const idMatch = q.chapter.match(/ID\s+(\d+)/i) || q.examName.match(/ID\s+(\d+)/i);
  return idMatch ? idMatch[1] : null;
}

function readTabLock(): TabLockPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_TAB_LOCK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TabLockPayload;
    if (!parsed || typeof parsed.tabId !== 'string' || typeof parsed.updatedAt !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

interface GradedCbtResult {
  score: number;
  maxScore: number;
  accuracy: number;
  attemptedCount: number;
  verifiedAttemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  unverifiedCount: number;
  timeSpentSec: number;
  autoSubmitted: boolean;
  answers: Record<string, number>;
  reviewFlags: Record<string, boolean>;
  subjectBreakdown: Array<{
    subject: string;
    total: number;
    attempted: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    unverified: number;
    score: number;
    accuracy: number;
  }>;
}

export interface NtaCbtExamEngineProps {
  test: TestDefinition;
  questions: QuestionItem[];
  examName?: string;
  examYear?: number;
  examModeLabel?: string;
  examSubtitle?: string;
  examDateLabel?: string;
  markingSchemeNote?: string;
  onExit: () => void;
  autoResumeIfSaved?: boolean;
}

type ExamStage = 'instructions' | 'active' | 'submitted';
type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unattempted' | 'marked' | 'unverified';

export function NtaCbtExamEngine({
  test,
  questions,
  examName,
  examYear,
  examModeLabel,
  examSubtitle,
  examDateLabel,
  markingSchemeNote,
  onExit,
  autoResumeIfSaved = true,
}: NtaCbtExamEngineProps) {
  const { profile, recordTestAttempt, recordIncorrectQuestion } = useAcademy();

  const resolvedExamName =
    examName || (test.examTrack === 'aiapget' ? 'AIAPGET Homoeopathy' : test.title);
  const resolvedModeBadge = examYear
    ? `AIAPGET ${examYear} · ${(examModeLabel || 'FULL-LENGTH TEST').toUpperCase()}`
    : (examModeLabel || test.category).toUpperCase();

  const durationSec = Math.max(60, Math.round(test.durationMins * 60));
  const verifiedQuestionsCount = useMemo(
    () => questions.filter((q) => q.correctIndex >= 0 && q.correctIndex <= 3).length,
    [questions]
  );
  const unverifiedQuestionsCount = questions.length - verifiedQuestionsCount;
  const maxMarks = verifiedQuestionsCount * test.positiveMarks;
  const totalPaperMarks = questions.length * test.positiveMarks;
  const candidateName = profile?.fullName || 'Candidate';

  const tabIdRef = useRef<string>(
    `tab_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
  );
  const channelRef = useRef<BroadcastChannel | null>(null);

  const [stage, setStage] = useState<ExamStage>('instructions');
  // Mandatory unchecked declaration checkbox before starting exam
  const [acknowledged, setAcknowledged] = useState(false);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');

  // Active exam state
  const [startedAt, setStartedAt] = useState<number>(0);
  const [endTimestamp, setEndTimestamp] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(durationSec);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [reviewFlags, setReviewFlags] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});

  // Duplicate session / offline protection
  const [duplicateTabBlocked, setDuplicateTabBlocked] = useState(false);
  const [sessionRefreshTick, setSessionRefreshTick] = useState(0);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  // UI overlays
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);

  // Submitted report state
  const [result, setResult] = useState<GradedCbtResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [reviewSubject, setReviewSubject] = useState<string>('all');
  const [reviewSearch, setReviewSearch] = useState<string>('');

  const submittedRef = useRef(false);
  const latestAnswersRef = useRef<Record<string, number>>({});
  const latestReviewRef = useRef<Record<string, boolean>>({});
  const latestStartedAtRef = useRef<number>(0);

  useEffect(() => {
    latestAnswersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    latestReviewRef.current = reviewFlags;
  }, [reviewFlags]);

  useEffect(() => {
    latestStartedAtRef.current = startedAt;
  }, [startedAt]);

  // Lock body scroll behind the dedicated full-screen CBT portal
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Track browser online / offline connectivity honestly
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const claimTabLock = useCallback(() => {
    if (typeof window === 'undefined') return;
    const payload: TabLockPayload = {
      testId: test.id,
      tabId: tabIdRef.current,
      updatedAt: Date.now(),
    };
    try {
      window.localStorage.setItem(ACTIVE_TAB_LOCK_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
    try {
      channelRef.current?.postMessage({ type: 'CLAIM_EXAM', ...payload });
    } catch {
      // ignore
    }
    setDuplicateTabBlocked(false);
  }, [test.id]);

  const releaseTabLockIfOwned = useCallback(() => {
    if (typeof window === 'undefined') return;
    const lock = readTabLock();
    if (lock && lock.tabId === tabIdRef.current) {
      try {
        window.localStorage.removeItem(ACTIVE_TAB_LOCK_KEY);
      } catch {
        // ignore
      }
    }
  }, []);

  // Prevent accidental tab close while a live CBT exam is active
  useEffect(() => {
    if (stage !== 'active') return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [stage]);

  // Multi-tab duplicate exam prevention via BroadcastChannel + localStorage events
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let channel: BroadcastChannel | null = null;
    if ('BroadcastChannel' in window) {
      try {
        channel = new BroadcastChannel(LOCK_CHANNEL_NAME);
        channelRef.current = channel;
        channel.onmessage = (evt: MessageEvent) => {
          const data = evt.data as { type?: string; testId?: string; tabId?: string } | null;
          if (
            data?.type === 'CLAIM_EXAM' &&
            data.tabId &&
            data.tabId !== tabIdRef.current
          ) {
            if (stage === 'active') {
              setDuplicateTabBlocked(true);
            } else {
              setSessionRefreshTick((t) => t + 1);
            }
          }
        };
      } catch {
        channel = null;
      }
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === ACTIVE_TAB_LOCK_KEY && e.newValue && stage === 'active') {
        try {
          const parsed = JSON.parse(e.newValue) as TabLockPayload;
          if (parsed.tabId !== tabIdRef.current) {
            setDuplicateTabBlocked(true);
          }
        } catch {
          // ignore
        }
      } else if (
        stage === 'instructions' &&
        (e.key === ACTIVE_EXAM_POINTER_KEY ||
          e.key === ACTIVE_TAB_LOCK_KEY ||
          (e.key && e.key.startsWith(STORAGE_PREFIX)))
      ) {
        setSessionRefreshTick((t) => t + 1);
      }
    };

    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      if (channel) {
        channel.close();
      }
      channelRef.current = null;
      releaseTabLockIfOwned();
    };
  }, [test.id, stage, releaseTabLockIfOwned]);

  // Keep active tab heartbeat alive while exam is running
  useEffect(() => {
    if (stage !== 'active' || duplicateTabBlocked) return;
    const intervalId = window.setInterval(() => {
      const currentLock = readTabLock();
      if (!currentLock || currentLock.tabId === tabIdRef.current) {
        try {
          window.localStorage.setItem(
            ACTIVE_TAB_LOCK_KEY,
            JSON.stringify({
              testId: test.id,
              tabId: tabIdRef.current,
              updatedAt: Date.now(),
            } satisfies TabLockPayload)
          );
        } catch {
          // ignore
        }
      }
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, [stage, duplicateTabBlocked, test.id]);

  const persistSession = useCallback(
    (payload: PersistedCbtSession) => {
      if (typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(getCbtStorageKey(test.id), JSON.stringify(payload));
        window.localStorage.setItem(ACTIVE_EXAM_POINTER_KEY, test.id);
      } catch {
        // Ignore storage quota errors
      }
    },
    [test.id]
  );

  const finalizeExam = useCallback(
    (
      finalAnswers: Record<string, number>,
      finalReviewFlags: Record<string, boolean>,
      examStartedAt: number,
      autoSubmitted: boolean
    ) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      clearSavedCbtSession(test.id);
      releaseTabLockIfOwned();
      setDuplicateTabBlocked(false);
      setShowSubmitModal(false);
      setShowMobilePalette(false);

      let attemptedCount = 0;
      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;
      let unverifiedCount = 0;
      const missedIds: string[] = [];

      const bySubject = new Map<
        string,
        {
          subject: string;
          total: number;
          attempted: number;
          correct: number;
          incorrect: number;
          unattempted: number;
          unverified: number;
          score: number;
        }
      >();

      for (const q of questions) {
        const subj = subjectGroupForCode(q.subjectCode);
        const bucket = bySubject.get(subj) || {
          subject: subj,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          unverified: 0,
          score: 0,
        };
        bucket.total += 1;

        const chosen = finalAnswers[q.id];
        const hasVerifiedKey = q.correctIndex >= 0 && q.correctIndex <= 3;

        if (chosen !== undefined) {
          attemptedCount += 1;
          bucket.attempted += 1;
        } else {
          unansweredCount += 1;
          bucket.unattempted += 1;
        }

        if (!hasVerifiedKey) {
          unverifiedCount += 1;
          bucket.unverified += 1;
          bySubject.set(subj, bucket);
          continue;
        }

        if (chosen === undefined) {
          // 0 marks for unanswered
        } else if (chosen === q.correctIndex) {
          correctCount += 1;
          bucket.correct += 1;
          bucket.score += test.positiveMarks;
        } else {
          incorrectCount += 1;
          bucket.incorrect += 1;
          bucket.score -= test.negativeMarks;
          missedIds.push(q.id);
          void recordIncorrectQuestion(q).catch(() => undefined);
        }
        bySubject.set(subj, bucket);
      }

      const verifiedCount = questions.length - unverifiedCount;
      const verifiedAttemptedCount = correctCount + incorrectCount;
      const score = Number(
        (correctCount * test.positiveMarks - incorrectCount * test.negativeMarks).toFixed(2)
      );
      const computedMaxScore = verifiedCount * test.positiveMarks;
      const accuracy =
        verifiedAttemptedCount > 0
          ? Number(((correctCount / verifiedAttemptedCount) * 100).toFixed(1))
          : 0;
      const rawElapsed =
        examStartedAt > 0 ? Math.round((Date.now() - examStartedAt) / 1000) : durationSec;
      const timeSpentSec = autoSubmitted
        ? durationSec
        : Math.min(durationSec, Math.max(1, rawElapsed));

      const subjectBreakdown = Array.from(bySubject.values())
        .map((row) => {
          const verifiedSubjAttempted = row.correct + row.incorrect;
          return {
            ...row,
            score: Number(row.score.toFixed(2)),
            accuracy:
              verifiedSubjAttempted > 0
                ? Number(((row.correct / verifiedSubjAttempted) * 100).toFixed(1))
                : 0,
          };
        })
        .sort((a, b) => b.total - a.total);

      setResult({
        score,
        maxScore: computedMaxScore,
        accuracy,
        attemptedCount,
        verifiedAttemptedCount,
        correctCount,
        incorrectCount,
        unansweredCount,
        unverifiedCount,
        timeSpentSec,
        autoSubmitted,
        answers: { ...finalAnswers },
        reviewFlags: { ...finalReviewFlags },
        subjectBreakdown,
      });
      setStage('submitted');

      void recordTestAttempt({
        testId: test.id,
        testTitle: test.title,
        examTrack: test.examTrack,
        score,
        maxScore: computedMaxScore,
        accuracy: Math.round(accuracy),
        correctCount,
        incorrectCount,
        unansweredCount,
        timeSpentSec,
        incorrectQuestionIds: missedIds,
      }).catch(() => undefined);
    },
    [
      durationSec,
      questions,
      recordIncorrectQuestion,
      recordTestAttempt,
      releaseTabLockIfOwned,
      test,
    ]
  );

  // Restore saved session cleanly (never resetting the timer!)
  const restoreSavedSession = useCallback(
    (saved: PersistedCbtSession, forceClaim = false) => {
      const remSec = Math.max(0, Math.ceil((saved.endTimestamp - Date.now()) / 1000));
      const safeIndex = Math.min(Math.max(0, saved.currentIndex || 0), questions.length - 1);
      const firstQId = questions[safeIndex]?.id;
      const restoredVisited = {
        ...(saved.visited || {}),
        ...(firstQId ? { [firstQId]: true } : {}),
      };

      setStartedAt(saved.startedAt);
      setEndTimestamp(saved.endTimestamp);
      setAnswers(saved.answers || {});
      setReviewFlags(saved.reviewFlags || {});
      setVisited(restoredVisited);
      setCurrentIndex(safeIndex);
      setSecondsLeft(remSec);

      if (remSec <= 0) {
        finalizeExam(saved.answers || {}, saved.reviewFlags || {}, saved.startedAt, true);
        return;
      }

      const existingLock = readTabLock();
      const lockedByAnotherLiveTab =
        !forceClaim &&
        existingLock &&
        existingLock.testId === test.id &&
        existingLock.tabId !== tabIdRef.current &&
        Date.now() - existingLock.updatedAt < TAB_LOCK_STALE_MS;

      submittedRef.current = false;
      setStage('active');

      if (lockedByAnotherLiveTab) {
        setDuplicateTabBlocked(true);
      } else {
        claimTabLock();
      }
    },
    [claimTabLock, finalizeExam, questions, test.id]
  );

  // Auto-resume refresh-persisted session on mount (or auto-submit if time expired during reload)
  useEffect(() => {
    if (!autoResumeIfSaved || questions.length === 0) return;
    const saved = readSavedCbtSession(test.id);
    if (!saved) return;
    restoreSavedSession(saved, false);
  }, [autoResumeIfSaved, questions.length, restoreSavedSession, test.id]);

  // Persist every active exam state change immediately to localStorage
  useEffect(() => {
    if (stage !== 'active' || !endTimestamp || submittedRef.current || duplicateTabBlocked) return;
    persistSession({
      testId: test.id,
      testTitle: test.title,
      examYear,
      subjectLabel: examModeLabel,
      startedAt,
      endTimestamp,
      durationSec,
      answers,
      reviewFlags,
      visited,
      currentIndex,
      questionCount: questions.length,
    });
  }, [
    stage,
    duplicateTabBlocked,
    test.id,
    test.title,
    examYear,
    examModeLabel,
    startedAt,
    endTimestamp,
    durationSec,
    answers,
    reviewFlags,
    visited,
    currentIndex,
    questions.length,
    persistSession,
  ]);

  // Wall-clock accurate countdown timer (never restarts on refresh, immune to tab sleep & disconnects)
  useEffect(() => {
    if (stage !== 'active' || !endTimestamp || duplicateTabBlocked) return;

    const tick = () => {
      const rem = Math.max(0, Math.ceil((endTimestamp - Date.now()) / 1000));
      setSecondsLeft(rem);
      if (rem <= 0 && !submittedRef.current) {
        finalizeExam(
          latestAnswersRef.current,
          latestReviewRef.current,
          latestStartedAtRef.current,
          true
        );
      }
    };

    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [stage, endTimestamp, duplicateTabBlocked, finalizeExam]);

  const startFreshTest = () => {
    if (questions.length === 0) return;

    // Prevent timer restart if an active unfinished session already exists for this exam
    const existing = readSavedCbtSession(test.id);
    if (existing) {
      restoreSavedSession(existing, true);
      return;
    }

    const now = Date.now();
    const end = now + durationSec * 1000;
    const initialVisited = { [questions[0].id]: true };

    submittedRef.current = false;
    setResult(null);
    setReviewFilter('all');
    setReviewSubject('all');
    setReviewSearch('');
    setShowSubmitModal(false);
    setStartedAt(now);
    setEndTimestamp(end);
    setSecondsLeft(durationSec);
    setAnswers({});
    setReviewFlags({});
    setVisited(initialVisited);
    setCurrentIndex(0);
    setStage('active');
    claimTabLock();

    persistSession({
      testId: test.id,
      testTitle: test.title,
      examYear,
      subjectLabel: examModeLabel,
      startedAt: now,
      endTimestamp: end,
      durationSec,
      answers: {},
      reviewFlags: {},
      visited: initialVisited,
      currentIndex: 0,
      questionCount: questions.length,
    });
  };

  const goToQuestion = useCallback(
    (idx: number) => {
      const clamped = Math.min(Math.max(0, idx), questions.length - 1);
      const targetQ = questions[clamped];
      if (!targetQ) return;
      setCurrentIndex(clamped);
      setVisited((prev) => (prev[targetQ.id] ? prev : { ...prev, [targetQ.id]: true }));
    },
    [questions]
  );

  const handleSelectOption = useCallback((questionId: string, optionIdx: number) => {
    setAnswers((prev) => {
      // Lock selection once an answer has been chosen and instant feedback is revealed
      if (prev[questionId] !== undefined) return prev;
      return { ...prev, [questionId]: optionIdx };
    });
    setVisited((prev) => (prev[questionId] ? prev : { ...prev, [questionId]: true }));
  }, []);

  // Keyboard navigation during active exam (A-D / 1-4 / Left / Right)
  useEffect(() => {
    if (
      stage !== 'active' ||
      duplicateTabBlocked ||
      showSubmitModal ||
      showInstructionsModal
    ) {
      return;
    }
    const currentQ = questions[currentIndex];
    if (!currentQ) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const key = e.key.toLowerCase();
      if (key === 'arrowleft' && currentIndex > 0) {
        e.preventDefault();
        goToQuestion(currentIndex - 1);
      } else if (key === 'arrowright' && currentIndex < questions.length - 1) {
        e.preventDefault();
        goToQuestion(currentIndex + 1);
      } else if (key === 'a' || key === '1') {
        handleSelectOption(currentQ.id, 0);
      } else if (key === 'b' || key === '2') {
        handleSelectOption(currentQ.id, 1);
      } else if (key === 'c' || key === '3') {
        handleSelectOption(currentQ.id, 2);
      } else if (key === 'd' || key === '4') {
        handleSelectOption(currentQ.id, 3);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    stage,
    duplicateTabBlocked,
    showSubmitModal,
    showInstructionsModal,
    currentIndex,
    questions,
    goToQuestion,
    handleSelectOption,
  ]);

  // Live 5-state NTA palette counts
  const paletteStats = useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let notVisited = 0;
    let markedOnly = 0;
    let answeredAndMarked = 0;

    for (const q of questions) {
      const isAns = answers[q.id] !== undefined;
      const isRev = Boolean(reviewFlags[q.id]);
      const isVis = Boolean(visited[q.id]);

      if (isRev && isAns) {
        answeredAndMarked += 1;
      } else if (isRev) {
        markedOnly += 1;
      } else if (isAns) {
        answered += 1;
      } else if (isVis) {
        notAnswered += 1;
      } else {
        notVisited += 1;
      }
    }

    return {
      answeredPure: answered,
      totalAnswered: answered + answeredAndMarked,
      notAnswered,
      notVisited,
      markedOnly,
      answeredAndMarked,
      totalMarked: markedOnly + answeredAndMarked,
    };
  }, [questions, answers, reviewFlags, visited]);

  const reviewSubjects = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => set.add(subjectGroupForCode(q.subjectCode)));
    return Array.from(set).sort();
  }, [questions]);

  const filteredReviewQuestions = useMemo(() => {
    if (!result) return [];
    const term = reviewSearch.trim().toLowerCase();
    return questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        const chosen = result.answers[q.id];
        const verified = q.correctIndex >= 0 && q.correctIndex <= 3;
        const isCorrect = verified && chosen === q.correctIndex;
        const isIncorrect = verified && chosen !== undefined && chosen !== q.correctIndex;
        const isUnattempted = chosen === undefined;
        const isMarked = Boolean(result.reviewFlags[q.id]);

        if (reviewFilter === 'correct' && !isCorrect) return false;
        if (reviewFilter === 'incorrect' && !isIncorrect) return false;
        if (reviewFilter === 'unattempted' && !isUnattempted) return false;
        if (reviewFilter === 'marked' && !isMarked) return false;
        if (reviewFilter === 'unverified' && verified) return false;

        if (reviewSubject !== 'all' && subjectGroupForCode(q.subjectCode) !== reviewSubject) {
          return false;
        }
        if (term) {
          const hay = `${q.prompt} ${q.options.join(' ')} ${q.topic} ${q.subjectName}`.toLowerCase();
          if (!hay.includes(term)) return false;
        }
        return true;
      });
  }, [questions, result, reviewFilter, reviewSubject, reviewSearch]);

  const promptFontClass =
    fontScale === 'sm'
      ? 'text-sm leading-relaxed'
      : fontScale === 'lg'
        ? 'text-lg leading-relaxed'
        : 'text-[15.5px] sm:text-[16.5px] leading-[1.65]';

  const optionFontClass =
    fontScale === 'sm' ? 'text-xs sm:text-sm' : fontScale === 'lg' ? 'text-base' : 'text-[14.5px]';

  // =========================================================================
  // STAGE 1: SEPARATE EXAMINATION INSTRUCTIONS PAGE
  // =========================================================================
  if (stage === 'instructions') {
    void sessionRefreshTick;
    const existingSaved = getSavedCbtSessionSummary(test.id);
    const otherActive = getActiveCbtSessionSummary();
    const hasDifferentActiveSession = Boolean(
      otherActive && otherActive.testId !== test.id && !otherActive.expired
    );

    return (
      <div className="fixed inset-0 z-50 bg-[#F2F7F4] dark:bg-[#0B1410] text-ink overflow-y-auto">
        {/* Clean Full-Width NTA Examination Portal Header */}
        <header className="sticky top-0 z-20 bg-white dark:bg-[#111E18] border-b border-[#DCEAE0] dark:border-[#21372C] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#154A30] dark:text-[#A4E4C2] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2E24] rounded-lg cursor-pointer transition-colors shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            <span className="h-5 w-px bg-[#DCEAE0] dark:bg-[#264033] shrink-0" aria-hidden="true" />
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-[#113D27] dark:text-[#ECF5F0] truncate">
              AYUSH UNIVERSE | {resolvedExamName.toUpperCase()} CBT INSTRUCTIONS
            </span>
          </div>
          <span className="hidden sm:inline-block text-xs font-mono font-semibold text-[#184F34] dark:text-[#CBEFD9] bg-[#EDF5D4] dark:bg-[#1C3528] border border-[#D4E2B6] dark:border-[#2B4E3C] px-3 py-1 rounded-full whitespace-nowrap shrink-0">
            {resolvedModeBadge}
          </span>
        </header>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
          {/* Exam Identity & Verified Official Parameters Card */}
          <div className="bg-[#144B30] text-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#1E6241]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs font-mono text-[#BCE6CE]">
                  Official NTA-Style Computer-Based Examination Portal
                  {examDateLabel ? ` · ${examDateLabel}` : ''}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {resolvedExamName}
                  {examYear ? ` — ${examYear} Examination` : ''}
                </h1>
                {examSubtitle && (
                  <p className="text-sm text-[#D7F0E2] leading-relaxed">{examSubtitle}</p>
                )}
              </div>
              <div className="text-left sm:text-right text-xs font-mono text-[#BCE6CE] space-y-0.5">
                <p>Candidate</p>
                <p className="text-sm font-semibold text-white">{candidateName}</p>
              </div>
            </div>

            {/* Required Official Exam Parameters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-5 border-t border-white/15">
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Examination</p>
                <p className="text-sm font-bold text-white mt-0.5">{resolvedExamName}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Selected Year</p>
                <p className="font-mono text-lg font-bold tabular-nums text-white mt-0.5">
                  {examYear || 'Custom'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Total Questions</p>
                <p className="font-mono text-lg font-bold tabular-nums text-white mt-0.5">
                  {questions.length} MCQs
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Total Duration</p>
                <p className="font-mono text-lg font-bold tabular-nums text-white mt-0.5">
                  {test.durationMins} Minutes
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Correct / Negative</p>
                <p className="font-mono text-lg font-bold tabular-nums text-[#C9F7D6] mt-0.5">
                  +{test.positiveMarks} / −{test.negativeMarks}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono text-[#B7E1C9]">Unanswered</p>
                <p className="font-mono text-lg font-bold tabular-nums text-white mt-0.5">
                  0 Marks
                </p>
              </div>
            </div>
          </div>

          {/* Resume Notice if an Unfinished Session Already Exists (Timer Never Resets!) */}
          {existingSaved && !existingSaved.expired && (
            <div className="bg-amber-50 dark:bg-amber-950/35 border border-amber-400/70 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-amber-900 dark:text-amber-300">
                  Unfinished Examination Session In Progress
                </p>
                <p className="text-sm text-ink">
                  Your previous session for this paper is still running with{' '}
                  <strong className="font-mono tabular-nums">
                    {formatExamClock(existingSaved.remainingSec)}
                  </strong>{' '}
                  remaining and{' '}
                  <strong className="font-mono tabular-nums">
                    {existingSaved.answeredCount}/{existingSaved.questionCount}
                  </strong>{' '}
                  responses saved. To preserve exam integrity, the countdown timer cannot be reset
                  before submission.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const saved = readSavedCbtSession(test.id);
                  if (saved) restoreSavedSession(saved, true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                Resume Examination
              </button>
            </div>
          )}

          {/* Cross-Exam Duplicate Session Guard */}
          {hasDifferentActiveSession && otherActive && (
            <div className="bg-rose-50 dark:bg-rose-950/35 border border-rose-400/60 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="text-xs font-mono font-semibold text-rose-800 dark:text-rose-300">
                  Another Timed Examination Session Is Currently Active
                </p>
                <p className="text-sm text-ink">
                  <strong>{otherActive.testTitle}</strong> still has{' '}
                  <strong className="font-mono tabular-nums">
                    {formatExamClock(otherActive.remainingSec)}
                  </strong>{' '}
                  left ({otherActive.answeredCount}/{otherActive.questionCount} answered). Only one
                  CBT session may run at a time to prevent duplicate attempts.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onExit}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
                >
                  Return to Active Exam
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearSavedCbtSession(otherActive.testId);
                    setAcknowledged(false);
                    setSessionRefreshTick((t) => t + 1);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-rose-800 dark:text-rose-300 bg-white dark:bg-[#192820] border border-rose-300 dark:border-rose-700 rounded-xl cursor-pointer"
                >
                  End Previous Session
                </button>
              </div>
            </div>
          )}

          {/* Main Instructions + Marking & Palette Guide Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-6 sm:p-7 shadow-xs space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-[#113D27] dark:text-[#ECF5F0] pb-3 border-b border-[#E4EFE8] dark:border-[#22392E]">
                  Examination Instructions — Please Read Carefully
                </h2>

                {/* Detailed Official Marking Scheme Box */}
                <div className="mt-4 bg-[#F3F8F5] dark:bg-[#172820] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#154A30] dark:text-[#98E2BC]">
                    Verified Marking Scheme {examYear ? `(AIAPGET ${examYear})` : ''}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#233A2F] rounded-lg px-3 py-2.5">
                      <span className="block text-ink-muted">Correct Answer</span>
                      <span className="font-mono text-base font-bold text-[#1A7A43] dark:text-emerald-400 tabular-nums">
                        +{test.positiveMarks} Marks
                      </span>
                    </div>
                    <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#233A2F] rounded-lg px-3 py-2.5">
                      <span className="block text-ink-muted">Incorrect Answer (Negative)</span>
                      <span className="font-mono text-base font-bold text-[#C83737] dark:text-rose-400 tabular-nums">
                        −{test.negativeMarks} Mark{test.negativeMarks === 1 ? '' : 's'}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#233A2F] rounded-lg px-3 py-2.5">
                      <span className="block text-ink-muted">Unanswered Question</span>
                      <span className="font-mono text-base font-bold text-ink tabular-nums">
                        0 Marks
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-secondary">
                    {markingSchemeNote ||
                      `Maximum obtainable score for this paper: ${totalPaperMarks} marks (${questions.length} stored questions × ${test.positiveMarks} marks).`}
                    {unverifiedQuestionsCount > 0 && (
                      <>
                        {' '}
                        Note: {verifiedQuestionsCount} of {questions.length} questions currently
                        have verified official answer keys ({maxMarks} scorable marks);{' '}
                        {unverifiedQuestionsCount} unverified question
                        {unverifiedQuestionsCount === 1 ? ' is' : 's are'} clearly marked in the
                        post-exam review without fabricated keys.
                      </>
                    )}
                  </p>
                </div>

                <ol className="mt-5 space-y-3 text-sm text-ink-secondary list-decimal pl-5 leading-relaxed">
                  <li>
                    The countdown timer of{' '}
                    <strong className="text-ink">{test.durationMins} minutes</strong> starts{' '}
                    <strong className="text-ink">only after</strong> you check the declaration below
                    and click <strong className="text-ink">START EXAM</strong>.
                  </li>
                  <li>
                    The examination displays{' '}
                    <strong className="text-ink">one question at a time</strong> with four single-choice
                    options (A, B, C, D) in their exact original sequence ({questions.length}{' '}
                    questions stored for this paper).
                  </li>
                  <li>
                    Your selected responses and remaining countdown time are saved automatically
                    after every action. An accidental page refresh or brief internet disconnection
                    will <strong className="text-ink">not</strong> reset the timer or erase your
                    answers.
                  </li>
                  <li>
                    Use <strong className="text-ink">Save &amp; Next</strong>,{' '}
                    <strong className="text-ink">Previous Question</strong>,{' '}
                    <strong className="text-ink">Clear Response</strong>,{' '}
                    <strong className="text-ink">Mark for Review</strong>, or click any question
                    number directly in the Question Palette to jump freely before final submission.
                  </li>
                  <li>
                    Questions marked <strong className="text-ink">Answered &amp; Marked for Review</strong>{' '}
                    (green with purple indicator) have a saved option and{' '}
                    <strong className="text-ink">are evaluated</strong> in final scoring unless
                    cleared.
                  </li>
                  <li>
                    <strong className="text-ink">Instant Answer Feedback Mode:</strong> Selecting an
                    option immediately highlights whether your response is correct (green) or
                    incorrect (red, with the verified correct answer in green), saves your answer
                    automatically, and locks that question so answers cannot be changed after
                    feedback is revealed. When the timer reaches{' '}
                    <strong className="text-ink font-mono">00:00:00</strong>, the test submits
                    automatically with your full scorecard and analytics.
                  </li>
                </ol>
              </div>

              {/* Mandatory Declaration Checkbox + START EXAM CTA */}
              <div className="pt-5 border-t border-[#E4EFE8] dark:border-[#22392E] space-y-4">
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F4FAF6] dark:bg-[#172820] border border-[#CFE4D6] dark:border-[#264134] text-sm text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#145334] cursor-pointer shrink-0"
                  />
                  <span className="font-medium">
                    I have read and understood the examination instructions.
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={
                      !acknowledged || questions.length === 0 || hasDifferentActiveSession
                    }
                    onClick={startFreshTest}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold tracking-wide text-white bg-[#145334] hover:bg-[#0E3E26] disabled:opacity-45 disabled:cursor-not-allowed rounded-xl cursor-pointer transition-colors shadow-xs"
                  >
                    <Play className="w-4 h-4" />
                    {existingSaved && !existingSaved.expired ? 'RESUME EXAM' : 'START EXAM'}
                  </button>
                  <button
                    type="button"
                    onClick={onExit}
                    className="px-5 py-3.5 text-xs font-semibold text-ink-secondary hover:text-ink bg-[#F3F8F5] dark:bg-[#182921] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl cursor-pointer"
                  >
                    Cancel &amp; Return
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar: 5-Color Question Palette Status Key */}
            <aside className="lg:col-span-4 bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl overflow-hidden shadow-xs">
              <div className="bg-[#165336] text-white px-5 py-3.5">
                <h3 className="font-display text-sm font-bold tracking-wide">
                  QUESTION PALETTE LEGEND
                </h3>
              </div>
              <div className="p-5 space-y-3.5 text-xs text-ink-secondary">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#1F8A4C] text-white flex items-center justify-center font-mono font-bold shrink-0">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Answered</p>
                    <p>Option selected and saved for evaluation.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#D64545] text-white flex items-center justify-center font-mono font-bold shrink-0">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Not Answered</p>
                    <p>Visited, but no option has been selected.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#7C5AC2] text-white flex items-center justify-center font-mono font-bold shrink-0">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Marked for Review</p>
                    <p>Flagged to revisit later (not answered yet).</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#EFF2F0] dark:bg-[#1B2C24] border border-[#D8E1DC] dark:border-[#2C4237] text-[#2F4037] dark:text-[#C5D9CE] flex items-center justify-center font-mono font-bold shrink-0">
                    4
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Not Visited</p>
                    <p>You have not opened this question yet.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="relative w-8 h-8 rounded-lg bg-[#1F8A4C] text-white flex items-center justify-center font-mono font-bold shrink-0">
                    5
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#7C5AC2] border-2 border-white dark:border-[#122019]" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Answered &amp; Marked for Review</p>
                    <p>Saved and flagged — counted in final scoring.</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#E4EFE8] dark:border-[#22392E] text-[11px] text-ink-muted flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#165336] dark:text-[#8CE0B3] shrink-0 mt-0.5" />
                  <span>
                    Keyboard shortcuts active during exam: press A/B/C/D (or 1–4) to choose an
                    option and ← / → arrows to move between questions.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: FINAL SUBMISSION RESULT ANALYTICS & COMPLETE ANSWER REVIEW
  // =========================================================================
  if (stage === 'submitted' && result) {
    return (
      <div className="fixed inset-0 z-50 bg-[#F2F7F4] dark:bg-[#0B1410] text-ink overflow-y-auto">
        <header className="sticky top-0 z-20 bg-white dark:bg-[#111E18] border-b border-[#DCEAE0] dark:border-[#21372C] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#154A30] dark:text-[#A4E4C2] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2E24] rounded-lg cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Archive
            </button>
            <span className="h-5 w-px bg-[#DCEAE0] dark:bg-[#264033] shrink-0" aria-hidden="true" />
            <span className="font-display text-sm sm:text-base font-bold text-[#113D27] dark:text-[#ECF5F0] truncate">
              {resolvedExamName} {examYear ? `${examYear} ` : ''}· CBT Result &amp; Answer Review
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setAcknowledged(false);
                setStage('instructions');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#145334] dark:text-[#A4E4C2] bg-[#EAF4EE] dark:bg-[#182E23] hover:bg-[#DDF0E4] rounded-xl cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retake Exam
            </button>
          </div>
        </header>

        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-7">
          {/* Top Scorecard Summary Banner */}
          <div className="bg-[#144B30] text-white rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#BCE6CE]">
                <span>Official CBT Evaluation · Marking +{test.positiveMarks} / −{test.negativeMarks}</span>
                {result.autoSubmitted && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-300 font-semibold">
                      Time Expired — Automatically Submitted
                    </span>
                  </>
                )}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {test.title}
              </h1>
              <p className="text-xs text-[#D5EFE0]">
                Candidate: <strong className="text-white">{candidateName}</strong> · Completed in{' '}
                <strong className="font-mono tabular-nums text-white">
                  {formatDurationReadable(result.timeSpentSec)}
                </strong>
                {result.unverifiedCount > 0 && (
                  <>
                    {' '}
                    · {result.unverifiedCount} unverified key question
                    {result.unverifiedCount === 1 ? '' : 's'} excluded from marks
                  </>
                )}
              </p>
            </div>

            <div className="flex items-center gap-5 bg-white/10 border border-white/20 rounded-2xl px-5 py-4 shrink-0">
              <div>
                <p className="text-[11px] font-mono text-[#BCE6CE]">Total Marks</p>
                <p className="font-mono text-3xl font-bold tabular-nums text-white">
                  {result.score}{' '}
                  <span className="text-base font-normal text-[#BCE6CE]">/ {result.maxScore}</span>
                </p>
              </div>
              <div className="h-10 w-px bg-white/20" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-mono text-[#BCE6CE]">Accuracy</p>
                <p className="font-mono text-3xl font-bold tabular-nums text-[#C9F7D6]">
                  {result.accuracy}%
                </p>
              </div>
            </div>
          </div>

          {/* All 9 Required Numeric Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Total Questions</p>
              <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
                {questions.length}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">Stored in paper</p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Attempted Questions</p>
              <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
                {result.attemptedCount}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">
                {questions.length > 0
                  ? `${Math.round((result.attemptedCount / questions.length) * 100)}% attempted`
                  : '0%'}
              </p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Correct Answers</p>
              <p className="font-mono text-2xl font-bold text-[#1A7A43] dark:text-emerald-400 tabular-nums mt-1">
                {result.correctCount}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5 tabular-nums">
                +{result.correctCount * test.positiveMarks} marks
              </p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Incorrect Answers</p>
              <p className="font-mono text-2xl font-bold text-[#C83737] dark:text-rose-400 tabular-nums mt-1">
                {result.incorrectCount}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5 tabular-nums">
                −{Number((result.incorrectCount * test.negativeMarks).toFixed(2))} marks
              </p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Unattempted</p>
              <p className="font-mono text-2xl font-bold text-ink-secondary tabular-nums mt-1">
                {result.unansweredCount}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">0 marks</p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#145334]/40 dark:border-emerald-500/40 rounded-2xl p-4">
              <p className="text-[11px] font-mono text-[#145334] dark:text-emerald-400">
                Total Marks
              </p>
              <p className="font-mono text-2xl font-bold text-[#145334] dark:text-emerald-400 tabular-nums mt-1">
                {result.score}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">Net score</p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Maximum Marks</p>
              <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
                {result.maxScore}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">Verified scorable</p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4">
              <p className="text-[11px] font-mono text-ink-muted">Accuracy Percentage</p>
              <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
                {result.accuracy}%
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">Correct / verified attempted</p>
            </div>
            <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-4 col-span-2">
              <p className="text-[11px] font-mono text-ink-muted">Time Taken</p>
              <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
                {formatExamClock(result.timeSpentSec)}
              </p>
              <p className="text-[11px] text-ink-secondary mt-0.5">
                {formatDurationReadable(result.timeSpentSec)} out of {test.durationMins} minutes
              </p>
            </div>
          </div>

          {/* Subject-Wise Performance Table */}
          <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E4EFE8] dark:border-[#22392E] flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">
                Subject-Wise Performance
              </h2>
              <span className="text-xs font-mono text-ink-secondary">
                {result.subjectBreakdown.length} Subjects
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F3F8F5] dark:bg-[#172820] text-xs font-mono text-ink-secondary">
                  <tr>
                    <th className="px-6 py-3">Subject</th>
                    <th className="px-4 py-3 text-right">Total</th>
                    <th className="px-4 py-3 text-right">Attempted</th>
                    <th className="px-4 py-3 text-right">Correct</th>
                    <th className="px-4 py-3 text-right">Incorrect</th>
                    <th className="px-4 py-3 text-right">Unattempted</th>
                    <th className="px-4 py-3 text-right">Net Marks</th>
                    <th className="px-6 py-3 text-right">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4EFE8] dark:divide-[#22392E]">
                  {result.subjectBreakdown.map((row) => (
                    <tr key={row.subject} className="hover:bg-[#F7FBF8] dark:hover:bg-[#17271F]">
                      <td className="px-6 py-3 font-medium text-ink">{row.subject}</td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-ink">
                        {row.total}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-ink-secondary">
                        {row.attempted}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-[#1A7A43] dark:text-emerald-400 font-semibold">
                        {row.correct}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-[#C83737] dark:text-rose-400 font-semibold">
                        {row.incorrect}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums text-ink-muted">
                        {row.unattempted}
                      </td>
                      <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-ink">
                        {row.score}
                      </td>
                      <td className="px-6 py-3 text-right font-mono tabular-nums font-semibold text-[#145334] dark:text-emerald-400">
                        {row.correct + row.incorrect > 0 ? `${row.accuracy}%` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Answer Review */}
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  Complete Answer Review
                </h2>
                <p className="text-xs text-ink-secondary">
                  Showing {filteredReviewQuestions.length} of {questions.length} original questions.
                  Unverified official answer keys are never guessed or invented.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-white dark:bg-[#122019] p-1 rounded-xl border border-[#DCEAE0] dark:border-[#22392E]">
                {(
                  [
                    { id: 'all', label: `All (${questions.length})` },
                    { id: 'correct', label: `Correct (${result.correctCount})` },
                    { id: 'incorrect', label: `Incorrect (${result.incorrectCount})` },
                    { id: 'unattempted', label: `Unattempted (${result.unansweredCount})` },
                    {
                      id: 'marked',
                      label: `Marked (${Object.values(result.reviewFlags).filter(Boolean).length})`,
                    },
                    ...(result.unverifiedCount > 0
                      ? [
                          {
                            id: 'unverified' as const,
                            label: `Unverified (${result.unverifiedCount})`,
                          },
                        ]
                      : []),
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                      reviewFilter === tab.id
                        ? 'bg-[#145334] text-white'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-7 relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  placeholder="Search question text, option, or topic..."
                  className="w-full pl-9 pr-3.5 py-2.5 text-xs bg-white dark:bg-[#122019] text-ink placeholder:text-ink-muted border border-[#DCEAE0] dark:border-[#22392E] rounded-xl focus:outline-none focus:border-[#145334]"
                />
              </div>
              <div className="md:col-span-5">
                <select
                  value={reviewSubject}
                  onChange={(e) => setReviewSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#122019] text-ink border border-[#DCEAE0] dark:border-[#22392E] rounded-xl focus:outline-none focus:border-[#145334]"
                >
                  <option value="all">All Subjects ({questions.length})</option>
                  {reviewSubjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredReviewQuestions.length === 0 ? (
              <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-8 text-center text-sm text-ink-secondary">
                No questions match this filter combination.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReviewQuestions.map(({ q, idx }) => {
                  const chosen = result.answers[q.id];
                  const verified = q.correctIndex >= 0 && q.correctIndex <= 3;
                  const isCorrect = verified && chosen === q.correctIndex;
                  const isWrong = verified && chosen !== undefined && chosen !== q.correctIndex;
                  const qid = extractQuestionIdLabel(q);
                  const wasMarked = Boolean(result.reviewFlags[q.id]);

                  return (
                    <article
                      key={q.id}
                      className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#E4EFE8] dark:border-[#22392E] pb-3">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-ink-secondary">
                          <span className="font-bold text-[#145334] dark:text-[#8CE0B3]">
                            Question {idx + 1}
                          </span>
                          {qid && (
                            <>
                              <span className="text-ink-muted">·</span>
                              <span>ID {qid}</span>
                            </>
                          )}
                          <span className="text-ink-muted">·</span>
                          <span>{subjectGroupForCode(q.subjectCode)}</span>
                          {wasMarked && (
                            <>
                              <span className="text-ink-muted">·</span>
                              <span className="text-[#7C5AC2] dark:text-violet-300 font-semibold">
                                Marked for Review
                              </span>
                            </>
                          )}
                        </div>

                        {verified ? (
                          isCorrect ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#1A7A43] dark:text-emerald-400">
                              <CheckCircle2 className="w-4 h-4" />
                              Correct (+{test.positiveMarks})
                            </span>
                          ) : isWrong ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#C83737] dark:text-rose-400">
                              <XCircle className="w-4 h-4" />
                              Incorrect (−{test.negativeMarks})
                            </span>
                          ) : (
                            <span className="font-mono font-medium text-ink-muted">
                              Unattempted (0)
                            </span>
                          )
                        ) : q.modelAnswer?.toLowerCase().includes('dropped') ? (
                          <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-700 dark:text-amber-300">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Officially Dropped by NTA
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-700 dark:text-amber-300">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Answer Key Unverified
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-[15px] font-medium text-ink leading-relaxed whitespace-pre-line">
                        {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.slice(0, 4).map((opt, optIdx) => {
                          const isRightOpt = verified && optIdx === q.correctIndex;
                          const isPickedWrong = isWrong && optIdx === chosen;
                          const isPickedUnverified = !verified && optIdx === chosen;

                          return (
                            <div
                              key={optIdx}
                              className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                                isRightOpt
                                  ? 'bg-[#E6F5EA] dark:bg-emerald-950/50 border-[#5DB075] dark:border-emerald-500 text-ink font-semibold'
                                  : isPickedWrong
                                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 dark:border-rose-500 text-ink font-medium'
                                    : isPickedUnverified
                                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-ink font-medium'
                                      : 'bg-[#F7FAF8] dark:bg-[#17261F] border-[#E2ECE6] dark:border-[#243B30] text-ink-secondary'
                              }`}
                            >
                              <span className="font-mono font-bold shrink-0">
                                {OPTION_LETTERS[optIdx]}.
                              </span>
                              <span className="flex-1">{opt}</span>
                              {isRightOpt && (
                                <CheckCircle2 className="w-4 h-4 text-[#1A7A43] dark:text-emerald-400 shrink-0 mt-0.5" />
                              )}
                              {isPickedWrong && (
                                <XCircle className="w-4 h-4 text-[#C83737] dark:text-rose-400 shrink-0 mt-0.5" />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {verified ? (
                        <div className="bg-[#F3F8F5] dark:bg-[#172820] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl p-4 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                            <span className="font-semibold text-[#1A7A43] dark:text-emerald-400">
                              Correct Answer: Option {OPTION_LETTERS[q.correctIndex]}
                            </span>
                            <span
                              className={
                                chosen === undefined
                                  ? 'text-ink-muted'
                                  : isCorrect
                                    ? 'text-[#1A7A43] dark:text-emerald-400'
                                    : 'text-[#C83737] dark:text-rose-400'
                              }
                            >
                              Your Answer:{' '}
                              {chosen !== undefined
                                ? `Option ${OPTION_LETTERS[chosen]}`
                                : 'Not Attempted'}
                            </span>
                          </div>
                          {q.explanation && q.explanation.trim().length > 0 ? (
                            <p className="text-xs sm:text-sm text-ink leading-relaxed">
                              {q.explanation}
                            </p>
                          ) : (
                            <p className="text-xs text-ink-muted italic">
                              Detailed explanation is not available for this question yet.
                            </p>
                          )}
                          {q.reference && q.reference.trim().length > 0 && (
                            <p className="text-[11px] font-mono text-ink-muted">
                              Reference: {q.reference}
                            </p>
                          )}
                        </div>
                      ) : q.modelAnswer?.toLowerCase().includes('dropped') ? (
                        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/60 rounded-xl p-4 space-y-1.5 text-xs">
                          <p className="font-semibold text-amber-900 dark:text-amber-300">
                            {q.modelAnswer} · Excluded from Negative Marking
                          </p>
                          <p className="text-ink-secondary">
                            Your selected response:{' '}
                            <strong className="font-mono text-ink">
                              {chosen !== undefined
                                ? `Option ${OPTION_LETTERS[chosen]}`
                                : 'Not Attempted'}
                            </strong>
                            .
                          </p>
                          {q.explanation && q.explanation.trim().length > 0 && (
                            <p className="text-ink leading-relaxed">{q.explanation}</p>
                          )}
                          {q.reference && q.reference.trim().length > 0 && (
                            <p className="text-[11px] font-mono text-ink-muted">
                              Reference: {q.reference}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/60 rounded-xl p-4 space-y-1 text-xs">
                          <p className="font-semibold text-amber-900 dark:text-amber-300">
                            Unverified Official Answer Key · Excluded from Scoring
                          </p>
                          <p className="text-ink-secondary">
                            Your selected response:{' '}
                            <strong className="font-mono text-ink">
                              {chosen !== undefined
                                ? `Option ${OPTION_LETTERS[chosen]}`
                                : 'Not Attempted'}
                            </strong>
                            . An official NTA final answer key has not been verified for this
                            question yet; AYUSH Universe never guesses or fabricates answer keys.
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 2: INTERACTIVE CBT INTERFACE (INSTANT ANSWER FEEDBACK MODE)
  // =========================================================================
  const currentQ = questions[currentIndex];
  if (!currentQ) return null;

  const selectedOpt = answers[currentQ.id];
  const hasSelected = selectedOpt !== undefined;
  const hasVerifiedKey = currentQ.correctIndex >= 0 && currentQ.correctIndex <= 3;
  const isSelectionCorrect = hasSelected && hasVerifiedKey && selectedOpt === currentQ.correctIndex;
  const storedExplanation = (currentQ.explanation || '').trim();
  const isMarked = Boolean(reviewFlags[currentQ.id]);
  const currentQid = extractQuestionIdLabel(currentQ);
  const isLowTime = secondsLeft <= 600 && secondsLeft > 120;
  const isCriticalTime = secondsLeft <= 120;

  const renderPaletteCardContent = () => (
    <div className="p-4 sm:p-5 space-y-4">
      {/* Scrollable 5-Column Numbered Question Palette */}
      <div className="grid grid-cols-5 gap-2.5 max-h-[340px] overflow-y-auto pr-1 pt-1">
        {questions.map((q, idx) => {
          const isAns = answers[q.id] !== undefined;
          const isRev = Boolean(reviewFlags[q.id]);
          const isVis = Boolean(visited[q.id]);
          const isCur = idx === currentIndex;

          // Required 5-color NTA status palette:
          // Green = Answered
          // Red = Not Answered
          // Purple = Marked for Review
          // Grey = Not Visited
          // Green with purple indicator = Answered and Marked for Review
          let cellClass =
            'bg-[#EFF2F0] dark:bg-[#1B2C24] border-[#D8E1DC] dark:border-[#2C4237] text-[#2F4037] dark:text-[#C5D9CE] hover:border-[#165336]';
          let statusLabel = 'Not Visited';

          if (isRev && isAns) {
            cellClass = 'bg-[#1F8A4C] border-[#17703C] text-white font-bold';
            statusLabel = 'Answered and Marked for Review';
          } else if (isRev) {
            cellClass = 'bg-[#7C5AC2] border-[#6645AB] text-white font-bold';
            statusLabel = 'Marked for Review';
          } else if (isAns) {
            cellClass = 'bg-[#1F8A4C] border-[#17703C] text-white font-bold';
            statusLabel = 'Answered';
          } else if (isVis) {
            cellClass = 'bg-[#D64545] border-[#BC3333] text-white font-bold';
            statusLabel = 'Not Answered';
          }

          return (
            <button
              key={q.id}
              type="button"
              aria-label={`Question ${idx + 1} (${statusLabel})`}
              aria-current={isCur ? 'step' : undefined}
              onClick={() => {
                goToQuestion(idx);
                setShowMobilePalette(false);
              }}
              className={`relative h-10 rounded-lg border font-mono text-sm tabular-nums transition-all cursor-pointer flex items-center justify-center ${cellClass} ${
                isCur
                  ? 'ring-2 ring-[#113D27] dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-[#122019]'
                  : ''
              }`}
            >
              {idx + 1}
              {isRev && isAns && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#7C5AC2] border-2 border-white dark:border-[#122019]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 5-Status Color Legend with Live Counts */}
      <div className="pt-3 border-t border-[#E4EFE8] dark:border-[#22392E] grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-ink-secondary">
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1.5 truncate">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1F8A4C] shrink-0" />
            <span className="truncate">Answered</span>
          </span>
          <span className="font-mono font-bold text-ink tabular-nums">
            {paletteStats.answeredPure}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1.5 truncate">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D64545] shrink-0" />
            <span className="truncate">Not Answered</span>
          </span>
          <span className="font-mono font-bold text-ink tabular-nums">
            {paletteStats.notAnswered}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1.5 truncate">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C5AC2] shrink-0" />
            <span className="truncate">Marked</span>
          </span>
          <span className="font-mono font-bold text-ink tabular-nums">
            {paletteStats.markedOnly}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1.5 truncate">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C4CFC9] dark:bg-[#3A5146] shrink-0" />
            <span className="truncate">Not Visited</span>
          </span>
          <span className="font-mono font-bold text-ink tabular-nums">
            {paletteStats.notVisited}
          </span>
        </div>
        <div className="col-span-2 flex items-center justify-between gap-1.5 pt-1 border-t border-[#EEF4F0] dark:border-[#1E3328]">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative inline-flex w-3 h-3 rounded-full bg-[#1F8A4C] shrink-0">
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#7C5AC2] ring-1 ring-white dark:ring-[#122019]" />
            </span>
            <span>Answered &amp; Marked for Review</span>
          </span>
          <span className="font-mono font-bold text-ink tabular-nums">
            {paletteStats.answeredAndMarked}
          </span>
        </div>
      </div>

      {/* Reassurance Note Matching Visual Reference */}
      <div className="bg-[#EEF7F1] dark:bg-[#172B22] border border-[#D4E7DA] dark:border-[#243E32] rounded-xl px-3.5 py-3 flex items-start gap-2.5 text-xs text-[#244E38] dark:text-[#B9DFCA]">
        <Info className="w-4 h-4 text-[#165336] dark:text-[#8CE0B3] shrink-0 mt-0.5" />
        <span>You can move between questions anytime before submission.</span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#F2F7F4] dark:bg-[#0B1410] text-ink flex flex-col overflow-hidden">
      {/* Duplicate-Tab Protection Overlay */}
      {duplicateTabBlocked && (
        <div className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#243B30] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  Exam Active in Another Tab
                </h2>
                <p className="text-xs text-ink-secondary">
                  Duplicate simultaneous exam sessions are blocked.
                </p>
              </div>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">
              This examination is currently open in another browser tab. Continue there, or click
              below to move the active session into this tab without losing your saved answers or
              resetting the timer.
            </p>
            <div className="flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2 text-xs font-semibold text-ink-secondary bg-[#F3F8F5] dark:bg-[#182921] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl cursor-pointer"
              >
                Close Here
              </button>
              <button
                type="button"
                onClick={() => {
                  const latest = readSavedCbtSession(test.id);
                  if (latest) {
                    restoreSavedSession(latest, true);
                  } else {
                    claimTabLock();
                  }
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
              >
                Continue Exam in This Tab
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP NTA HEADER BAR (Matches Reference Screenshot) */}
      <header className="shrink-0 bg-white dark:bg-[#111E18] border-b border-[#DCEAE0] dark:border-[#21372C] px-3 sm:px-6 h-16 sm:h-[70px] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          {/* Mobile Palette / Desktop Rules Trigger */}
          <button
            type="button"
            onClick={() => setShowMobilePalette(true)}
            aria-label="Open Question Palette"
            className="lg:hidden p-2 rounded-lg text-[#144B30] dark:text-[#A4E4C2] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2E24] cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setShowInstructionsModal(true)}
            aria-label="Examination Rules"
            title="Examination Rules"
            className="hidden lg:inline-flex p-2 rounded-lg text-[#144B30] dark:text-[#A4E4C2] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2E24] cursor-pointer shrink-0"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <span className="h-6 w-px bg-[#DCEAE0] dark:bg-[#264033] shrink-0" aria-hidden="true" />

          <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-3 min-w-0">
            <h1 className="font-display text-xs sm:text-sm md:text-base font-bold tracking-tight text-[#113D27] dark:text-[#ECF5F0] truncate">
              AIAPGET HOMOEOPATHY MOCK TEST
            </h1>
            <span className="inline-block w-fit text-[10px] sm:text-[11px] font-mono font-semibold text-[#2B4A1E] dark:text-[#D5F0BE] bg-[#EEF5C9] dark:bg-[#1F3526] border border-[#D4E2A4] dark:border-[#31503B] px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap shrink-0">
              {resolvedModeBadge}
            </span>
          </div>
        </div>

        {/* Right: Continuous Countdown Timer (HH:MM:SS) + Submit Test Button */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {isOffline && (
            <span
              title="Internet disconnected — exam progress and timer continue saving locally"
              className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 px-2.5 py-1 rounded-lg"
            >
              <WifiOff className="w-3.5 h-3.5" />
              Offline Safe
            </span>
          )}

          <div
            role="timer"
            aria-live="polite"
            className={`flex items-center gap-2 pl-2 sm:pl-3 border-l border-[#DCEAE0] dark:border-[#264033] ${
              isCriticalTime
                ? 'text-[#C83737] dark:text-rose-400'
                : isLowTime
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-[#113D27] dark:text-[#ECF5F0]'
            }`}
          >
            <Clock className="w-5 h-5 shrink-0 hidden sm:block" />
            <div className="leading-none text-right sm:text-left">
              <div className="font-mono text-lg sm:text-[22px] font-bold tabular-nums tracking-tight">
                {formatExamClock(secondsLeft)}
              </div>
              <div className="text-[9.5px] font-mono font-semibold tracking-wider text-ink-muted mt-0.5">
                TIME LEFT
              </div>
            </div>
          </div>

          <span
            className="hidden sm:block h-7 w-px bg-[#DCEAE0] dark:bg-[#264033]"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer transition-colors whitespace-nowrap shadow-xs"
          >
            Submit Test
          </button>
        </div>
      </header>

      {/* SCROLLABLE CBT BODY */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-4">
          {/* SUB-HEADER INFO STRIP (Matches Reference Screenshot) */}
          <div className="bg-[#EAF4EE] dark:bg-[#14251D] border border-[#D5E7DC] dark:border-[#223B2F] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-[13px] font-medium text-[#17462E] dark:text-[#CDE8D8]">
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1.5 mx-auto lg:mx-0">
              <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                <FileText className="w-4 h-4 text-[#19633F] dark:text-[#7AD4A6]" />
                {questions.length} Questions
              </span>
              <span className="hidden sm:inline text-[#B5CFBF] dark:text-[#2F4E3F]">|</span>
              <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                <Clock className="w-4 h-4 text-[#19633F] dark:text-[#7AD4A6]" />
                {test.durationMins} Minutes
              </span>
              <span className="hidden sm:inline text-[#B5CFBF] dark:text-[#2F4E3F]">|</span>
              <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                <Scale className="w-4 h-4 text-[#19633F] dark:text-[#7AD4A6]" />
                Marking: +{test.positiveMarks} / −{test.negativeMarks}
              </span>
              <span className="hidden sm:inline text-[#B5CFBF] dark:text-[#2F4E3F]">|</span>
              <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                <BarChart2 className="w-4 h-4 text-[#19633F] dark:text-[#7AD4A6]" />
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-2 ml-auto">
              <div className="inline-flex items-center bg-white/80 dark:bg-[#101D17] border border-[#CFE2D6] dark:border-[#264134] rounded-lg p-0.5">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontScale(sz)}
                    className={`px-2 py-0.5 text-[11px] font-mono rounded-md cursor-pointer transition-colors ${
                      fontScale === sz
                        ? 'bg-[#145334] text-white font-bold'
                        : 'text-[#28543D] dark:text-[#A9CEB9]'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowMobilePalette(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-white bg-[#145334] rounded-lg cursor-pointer"
              >
                <Grid className="w-3.5 h-3.5" />
                Palette
              </button>
            </div>
          </div>

          {/* MAIN TWO-COLUMN EXAM LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT SIDE: SINGLE QUESTION CARD */}
            <section className="lg:col-span-8 xl:col-span-9 bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl shadow-xs flex flex-col min-h-[540px]">
              {/* Question Header Row */}
              <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EDF4EF] dark:border-[#1E3328] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-lg font-bold text-[#145334] dark:text-[#8CE0B3] tabular-nums">
                    Question {currentIndex + 1}
                  </span>
                  <span className="h-4 w-px bg-[#CFE0D5] dark:bg-[#2B4638]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide uppercase text-[#175536] dark:text-[#9BE6BF] bg-[#EAF4EE] dark:bg-[#193025] px-3 py-1 rounded-lg">
                    {subjectGroupForCode(currentQ.subjectCode)}
                  </span>
                  {isMarked && (
                    <span className="text-[11px] font-semibold text-[#7C5AC2] dark:text-violet-300 inline-flex items-center gap-1">
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      Marked for Review
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
                  {currentQid && <span className="tabular-nums">ID {currentQid}</span>}
                  <button
                    type="button"
                    onClick={() => setShowMobilePalette(true)}
                    className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-[#145334] dark:text-[#A4E4C2] bg-[#EAF4EE] dark:bg-[#193025] rounded-lg cursor-pointer"
                  >
                    <Grid className="w-3.5 h-3.5" />
                    Palette
                  </button>
                </div>
              </div>

              {/* Verbatim Question Prompt + 4 Single-Choice Radio Options */}
              <div className="p-5 sm:p-7 flex-1 space-y-6">
                <div
                  className={`font-medium text-[#12231A] dark:text-[#F2F7F3] whitespace-pre-line select-text ${promptFontClass}`}
                >
                  {currentQ.prompt}
                </div>

                <div
                  className="space-y-3"
                  role="radiogroup"
                  aria-label={`Options for Question ${currentIndex + 1}`}
                >
                  {currentQ.options.slice(0, 4).map((opt, idx) => {
                    const isSelected = selectedOpt === idx;
                    const isCorrectOpt = hasSelected && hasVerifiedKey && idx === currentQ.correctIndex;
                    const isIncorrectSelected =
                      hasSelected && hasVerifiedKey && isSelected && idx !== currentQ.correctIndex;

                    let cardCls =
                      'bg-white dark:bg-[#15241D] border-[#DCE7E0] dark:border-[#243B30] text-[#1D3026] dark:text-[#DCEAE2] hover:border-[#78B68C] dark:hover:border-[#3D7257] cursor-pointer';
                    let radioBorderCls =
                      'border-[#B6C7BD] dark:border-[#446253] bg-white dark:bg-transparent';
                    let radioDotCls = 'bg-[#16663D] dark:bg-emerald-400';

                    if (hasSelected) {
                      if (isCorrectOpt) {
                        cardCls =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold cursor-default';
                        radioBorderCls =
                          'border-emerald-600 dark:border-emerald-400 bg-white dark:bg-[#0F241A]';
                        radioDotCls = 'bg-emerald-600 dark:bg-emerald-400';
                      } else if (isIncorrectSelected) {
                        cardCls =
                          'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-950 dark:text-red-100 font-semibold cursor-default';
                        radioBorderCls =
                          'border-red-600 dark:border-red-400 bg-white dark:bg-[#2A1414]';
                        radioDotCls = 'bg-red-600 dark:bg-red-400';
                      } else if (!hasVerifiedKey && isSelected) {
                        cardCls =
                          'bg-[#EEF5F0] dark:bg-[#192D23] border-[#78A68B] dark:border-[#3E6B55] text-[#112A1D] dark:text-white font-semibold cursor-default';
                        radioBorderCls =
                          'border-[#16663D] dark:border-emerald-400 bg-white dark:bg-[#0F241A]';
                      } else {
                        cardCls =
                          'bg-white dark:bg-[#15241D] border-[#DCE7E0] dark:border-[#243B30] text-[#5B7266] dark:text-[#8CA89A] opacity-80 cursor-default';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={hasSelected}
                        onClick={() => handleSelectOption(currentQ.id, idx)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-start gap-3.5 transition-all ${cardCls}`}
                      >
                        {/* Authentic NTA Radio Circle */}
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${radioBorderCls}`}
                        >
                          {(isSelected || isCorrectOpt) && (
                            <span className={`w-2.5 h-2.5 rounded-full ${radioDotCls}`} />
                          )}
                        </span>

                        <span className={`font-bold shrink-0 ${optionFontClass}`}>
                          {OPTION_LETTERS[idx]}.
                        </span>
                        <span className={`leading-relaxed flex-1 ${optionFontClass}`}>{opt}</span>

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

                {/* Instant Answer Feedback Message & Stored Database Explanation */}
                {hasSelected && (
                  <div className="space-y-3" aria-live="polite">
                    {hasVerifiedKey ? (
                      <div
                        className={`rounded-xl border px-4 py-3 flex items-center gap-2.5 text-sm font-semibold ${
                          isSelectionCorrect
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/70 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200'
                            : 'bg-red-50 dark:bg-red-950/50 border-red-500/70 dark:border-red-600 text-red-900 dark:text-red-200'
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
                    ) : currentQ.modelAnswer?.toLowerCase().includes('dropped') ? (
                      <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>{currentQ.modelAnswer}</span>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                        <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>
                          Answer saved. Official answer key for this question is pending
                          verification.
                        </span>
                      </div>
                    )}

                    {storedExplanation.length > 0 && (
                      <div className="rounded-xl border border-[#DCEAE0] dark:border-[#243B30] bg-[#F5FAF7] dark:bg-[#16271F] p-4 space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#145334] dark:text-[#8CE0B3]">
                          Explanation
                        </p>
                        <p className="text-xs sm:text-sm text-[#1B3327] dark:text-[#DCECE3] leading-relaxed whitespace-pre-line">
                          {storedExplanation}
                        </p>
                        {currentQ.reference && currentQ.reference.trim().length > 0 && (
                          <p className="text-[11px] font-mono text-ink-muted pt-0.5">
                            Reference: {currentQ.reference}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* BOTTOM NAVIGATION CONTROLS (All 4 Required Buttons) */}
              <div className="px-5 sm:px-7 py-4 bg-[#FAFDFB] dark:bg-[#101C16] border-t border-[#E4EFE8] dark:border-[#22392E] rounded-b-2xl flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setReviewFlags((prev) => ({
                        ...prev,
                        [currentQ.id]: !prev[currentQ.id],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border cursor-pointer transition-colors whitespace-nowrap ${
                      isMarked
                        ? 'bg-[#7C5AC2] border-[#6645AB] text-white'
                        : 'bg-white dark:bg-[#16261E] border-[#CEDFD5] dark:border-[#2B4538] text-[#184830] dark:text-[#D5EDE0] hover:border-[#7C5AC2]'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                    {isMarked ? 'Marked for Review' : 'Mark for Review'}
                  </button>

                  {hasSelected ? (
                    <span
                      title="Answer is saved and locked once instant feedback is shown"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#5A7567] dark:text-[#8CA89A] bg-[#EEF5F0] dark:bg-[#15241D] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl select-none whitespace-nowrap"
                    >
                      <Lock className="w-4 h-4" />
                      Answer Saved
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#2E483A] dark:text-[#C5DDD0] bg-white dark:bg-[#16261E] border border-[#CEDFD5] dark:border-[#2B4538] disabled:opacity-40 disabled:cursor-not-allowed rounded-xl transition-colors whitespace-nowrap"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear Response
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => goToQuestion(currentIndex - 1)}
                    className="inline-flex items-center gap-1 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#184830] dark:text-[#D5EDE0] bg-white dark:bg-[#16261E] border border-[#CEDFD5] dark:border-[#2B4538] hover:border-[#145334] disabled:opacity-40 disabled:cursor-not-allowed rounded-xl cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Question
                  </button>
                </div>

                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToQuestion(currentIndex + 1)}
                    className="ml-auto inline-flex items-center gap-1.5 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer transition-colors whitespace-nowrap shadow-xs"
                  >
                    Save &amp; Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(true)}
                    className="ml-auto inline-flex items-center gap-1.5 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer transition-colors whitespace-nowrap shadow-xs"
                  >
                    Review &amp; Submit
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </section>

            {/* RIGHT SIDE: DESKTOP QUESTION PALETTE */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl overflow-hidden shadow-xs sticky top-4">
              <div className="bg-[#165336] text-white px-5 py-3.5 flex items-center justify-between gap-2">
                <h2 className="font-display text-sm font-bold tracking-wide">QUESTION PALETTE</h2>
                <span className="text-xs font-mono text-[#C8EDD7] tabular-nums">
                  {paletteStats.totalAnswered}/{questions.length}
                </span>
              </div>
              {renderPaletteCardContent()}
            </aside>
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-OVER QUESTION PALETTE DRAWER */}
      {showMobilePalette && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/55 backdrop-blur-[2px] flex justify-end">
          <div className="bg-white dark:bg-[#122019] w-full max-w-sm h-full overflow-y-auto flex flex-col border-l border-[#DCEAE0] dark:border-[#22392E]">
            <div className="bg-[#165336] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-display text-sm font-bold tracking-wide">QUESTION PALETTE</h2>
                <p className="text-[11px] font-mono text-[#C8EDD7] tabular-nums">
                  {paletteStats.totalAnswered} / {questions.length} Answered
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMobilePalette(false)}
                aria-label="Close palette"
                className="p-1.5 rounded-lg text-white/85 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderPaletteCardContent()}</div>
            <div className="p-4 border-t border-[#E4EFE8] dark:border-[#22392E]">
              <button
                type="button"
                onClick={() => {
                  setShowMobilePalette(false);
                  setShowSubmitModal(true);
                }}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MANUAL SUBMISSION CONFIRMATION POPUP */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="nta-submit-modal-title"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-700 dark:text-amber-400 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="nta-submit-modal-title"
                    className="font-display text-xl font-bold text-ink"
                  >
                    Confirm Exam Submission
                  </h2>
                  <p className="text-xs text-ink-secondary">
                    Time Remaining:{' '}
                    <span className="font-mono font-bold text-ink tabular-nums">
                      {formatExamClock(secondsLeft)}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F3F8F5] dark:bg-[#172820] border border-[#DCEAE0] dark:border-[#243B30] rounded-xl overflow-hidden">
              <table className="w-full text-xs">
                <tbody className="divide-y divide-[#DCEAE0] dark:divide-[#243B30]">
                  <tr>
                    <td className="px-4 py-2.5 text-ink-secondary">Total Questions</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-ink tabular-nums">
                      {questions.length}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-[#1A7A43] dark:text-emerald-400 font-medium">
                      Answered (Saved for Evaluation)
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-[#1A7A43] dark:text-emerald-400 tabular-nums">
                      {paletteStats.totalAnswered}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-[#C83737] dark:text-rose-400 font-medium">
                      Not Answered (Visited)
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-[#C83737] dark:text-rose-400 tabular-nums">
                      {paletteStats.notAnswered}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-[#7C5AC2] dark:text-violet-300 font-medium">
                      Marked for Review (Total)
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-[#7C5AC2] dark:text-violet-300 tabular-nums">
                      {paletteStats.totalMarked}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-ink-secondary">Not Visited</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-ink tabular-nums">
                      {paletteStats.notVisited}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs text-ink-secondary leading-relaxed">
              Once submitted, your answers are locked and scored immediately using the verified +
              {test.positiveMarks} / −{test.negativeMarks} marking scheme. Full performance
              analytics and Answer Review will unlock right away.
            </p>

            <div className="flex flex-wrap justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2.5 text-xs font-semibold text-ink bg-[#F3F8F5] dark:bg-[#182921] border border-[#DCEAE0] dark:border-[#243B30] hover:border-[#145334] rounded-xl cursor-pointer"
              >
                Return to Exam
              </button>
              <button
                type="button"
                onClick={() => finalizeExam(answers, reviewFlags, startedAt, false)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                Confirm &amp; Submit Exam
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IN-EXAM QUICK INSTRUCTIONS MODAL */}
      {showInstructionsModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-[#122019] border border-[#DCEAE0] dark:border-[#22392E] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#145334] dark:text-[#8CE0B3]" />
                <h2 className="font-display text-lg font-bold text-ink">
                  Examination Rules &amp; Marking
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowInstructionsModal(false)}
                className="p-1.5 rounded-lg text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-2 text-xs text-ink-secondary list-disc pl-5 leading-relaxed">
              <li>
                Examination: <strong className="text-ink">{resolvedExamName}</strong>
                {examYear ? ` (${examYear})` : ''} · Stored Questions:{' '}
                <strong className="text-ink">{questions.length}</strong> · Duration:{' '}
                <strong className="text-ink">{test.durationMins} minutes</strong>.
              </li>
              <li>
                Marking Scheme: <strong className="text-ink">+{test.positiveMarks}</strong> for
                correct, <strong className="text-ink">−{test.negativeMarks}</strong> for incorrect,{' '}
                <strong className="text-ink">0</strong> for unanswered.
              </li>
              <li>
                Keyboard shortcuts: press <span className="font-mono text-ink">A / B / C / D</span>{' '}
                (or <span className="font-mono text-ink">1–4</span>) to select an option and{' '}
                <span className="font-mono text-ink">← / →</span> to switch questions.
              </li>
              <li>
                Progress and countdown time are saved automatically. The exam submits automatically
                at <span className="font-mono text-ink">00:00:00</span>.
              </li>
            </ul>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowInstructionsModal(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
              >
                Resume Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
