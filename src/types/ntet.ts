export type NtetCategory = 'previous_year' | 'full_mock' | 'subject_wise' | 'practice';

export type NtetTestStatus = 'draft' | 'published' | 'upcoming';

export type NtetQuestionPaletteState =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked_review'
  | 'answered_marked';

export interface NtetQuestion {
  id: string;
  questionNumber: number;
  subject: string;
  prompt: string;
  options: [string, string, string, string];
  /** 0..3 for A..D, or -1 while unverified in admin draft */
  correctIndex: number;
  explanation: string;
  verified: boolean;
}

/**
 * Sanitized question shape passed into the live CBT examination interface.
 * Intentionally excludes correctIndex, explanation, and verification flags
 * so answer keys cannot be read or displayed while an exam is in progress.
 */
export type NtetExamQuestion = Pick<
  NtetQuestion,
  'id' | 'questionNumber' | 'subject' | 'prompt' | 'options'
>;

export interface NtetTestMeta {
  id: string;
  title: string;
  description: string;
  category: NtetCategory;
  examYear: number;
  status: NtetTestStatus;
  durationMins: number;
  marksPerQuestion: number;
  negativeMarks: number;
  allowRetake: boolean;
  /** Controls whether correct answers and explanations are revealed after full submission */
  allowAnswerReview?: boolean;
  /** When false, behaves as a strict real CBT exam: hides answer keys and explanations until final submission and enables Clear Response / option switching */
  instantFeedback?: boolean;
  instructions: string;
  totalQuestions: number;
  totalMarks: number;
  allVerified: boolean;
  sourceNote?: string;
  authorUid?: string;
  isSeed?: boolean;
  isFree?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface NtetTest extends NtetTestMeta {
  questions: NtetQuestion[];
}

export interface NtetActiveSession {
  id: string;
  ownerId: string;
  testId: string;
  testTitle: string;
  startedAtMs: number;
  durationSec: number;
  remainingSec: number;
  currentIndex: number;
  answers: Record<string, number>;
  visited: Record<string, boolean>;
  markedForReview: Record<string, boolean>;
  submitted: boolean;
  attemptId: string;
  updatedAtMs: number;
}

export interface NtetSubjectStat {
  subject: string;
  total: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  score: number;
  maxScore: number;
  accuracy: number;
}

export interface NtetAttempt {
  id: string;
  ownerId: string;
  testId: string;
  testTitle: string;
  category: NtetCategory;
  examYear: number;
  score: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracy: number;
  timeSpentSec: number;
  totalDurationSec: number;
  answers: Record<string, number>;
  subjectStats: NtetSubjectStat[];
  status: 'completed';
  createdAt: string;
}

export const NTET_CATEGORY_LABELS: Record<NtetCategory, string> = {
  previous_year: 'Previous Year Paper',
  full_mock: 'Full-Length Mock Test',
  subject_wise: 'Subject-Wise Test',
  practice: 'Practice Test',
};

export const NTET_DEFAULT_INSTRUCTIONS = `1. The examination duration is strictly timed by a live countdown clock displayed in the top bar.
2. Each question carries four options (A, B, C, and D) with one single best verified answer.
3. Click "Save & Next" to record your answer and proceed to the next question. Clicking "Next" without selecting an option leaves the question unanswered.
4. Use "Mark for Review & Next" to flag questions you wish to revisit before final submission. Answered questions marked for review are evaluated unless cleared.
5. You may switch directly to any question using the NTA-style Question Palette on the right panel.
6. The test auto-submits automatically when the countdown timer reaches 00:00:00.`;

export function computeNtetPaletteStatus(
  questionId: string,
  answers: Record<string, number>,
  visited: Record<string, boolean>,
  markedForReview: Record<string, boolean>
): NtetQuestionPaletteState {
  const isAnswered =
    typeof answers[questionId] === 'number' && answers[questionId] >= 0 && answers[questionId] <= 3;
  const isMarked = Boolean(markedForReview[questionId]);
  const isVisited = Boolean(visited[questionId]);

  if (isAnswered && isMarked) return 'answered_marked';
  if (isMarked) return 'marked_review';
  if (isAnswered) return 'answered';
  if (isVisited) return 'not_answered';
  return 'not_visited';
}

export function normalizeQuestionStem(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectDuplicateQuestions(questions: NtetQuestion[]): Record<string, number[]> {
  const byStem = new Map<string, number[]>();
  questions.forEach((q, idx) => {
    const key = normalizeQuestionStem(q.prompt);
    if (!key) return;
    const list = byStem.get(key) ?? [];
    list.push(idx);
    byStem.set(key, list);
  });

  const duplicates: Record<string, number[]> = {};
  byStem.forEach((indices, key) => {
    if (indices.length > 1) {
      duplicates[key] = indices;
    }
  });
  return duplicates;
}

export function isOfficiallyDroppedQuestion(
  q: Pick<NtetQuestion, 'correctIndex' | 'explanation'>
): boolean {
  return q.correctIndex === -1 && /\bDROPPED\b/i.test(q.explanation || '');
}

export function isQuestionCompleteAndVerified(q: NtetQuestion): boolean {
  if (!q.prompt.trim()) return false;
  if (!Array.isArray(q.options) || q.options.length !== 4) return false;
  if (q.options.some((opt) => !opt || !opt.trim())) return false;
  const hasValidIndex = Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3;
  if (!hasValidIndex && !isOfficiallyDroppedQuestion(q)) return false;
  return q.verified === true;
}

export function isTestReadyToPublish(questions: NtetQuestion[]): {
  ready: boolean;
  verifiedCount: number;
  unverifiedCount: number;
  incompleteCount: number;
  duplicateCount: number;
} {
  let verifiedCount = 0;
  let incompleteCount = 0;

  for (const q of questions) {
    const hasValidIndex =
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3;
    const hasStemAndOptions =
      q.prompt.trim().length > 0 &&
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.every((opt) => opt.trim().length > 0) &&
      (hasValidIndex || isOfficiallyDroppedQuestion(q));

    if (!hasStemAndOptions) {
      incompleteCount += 1;
    } else if (q.verified) {
      verifiedCount += 1;
    }
  }

  const duplicates = detectDuplicateQuestions(questions);
  const duplicateCount = Object.values(duplicates).reduce((acc, arr) => acc + (arr.length - 1), 0);
  const unverifiedCount = Math.max(0, questions.length - verifiedCount);

  return {
    ready: questions.length > 0 && incompleteCount === 0 && unverifiedCount === 0,
    verifiedCount,
    unverifiedCount,
    incompleteCount,
    duplicateCount,
  };
}

export function evaluateNtetAttempt(params: {
  attemptId: string;
  ownerId: string;
  test: NtetTestMeta;
  questions: NtetQuestion[];
  answers: Record<string, number>;
  timeSpentSec: number;
}): NtetAttempt {
  const { attemptId, ownerId, test, questions, answers, timeSpentSec } = params;
  const marksPerQ = Number.isFinite(test.marksPerQuestion) ? test.marksPerQuestion : 1;
  const negMarks = Number.isFinite(test.negativeMarks) ? Math.max(0, test.negativeMarks) : 0;

  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let scorableCount = 0;

  const subjectMap = new Map<
    string,
    {
      total: number;
      scorable: number;
      correct: number;
      incorrect: number;
      unattempted: number;
    }
  >();

  for (const q of questions) {
    const subj = (q.subject || 'General Pedagogy').trim();
    const bucket = subjectMap.get(subj) ?? {
      total: 0,
      scorable: 0,
      correct: 0,
      incorrect: 0,
      unattempted: 0,
    };
    bucket.total += 1;

    const hasValidKey =
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3;
    const isDropped = isOfficiallyDroppedQuestion(q);

    if (isDropped) {
      // Officially dropped NTA question — +1 bonus mark awarded to all candidates
      scorableCount += 1;
      bucket.scorable += 1;
      correctCount += 1;
      bucket.correct += 1;
      subjectMap.set(subj, bucket);
      continue;
    }

    if (!hasValidKey) {
      // Unkeyed / pending-verification question — excluded from scoring and never penalized
      unattemptedCount += 1;
      bucket.unattempted += 1;
      subjectMap.set(subj, bucket);
      continue;
    }

    scorableCount += 1;
    bucket.scorable += 1;

    const picked = answers[q.id];
    if (typeof picked !== 'number' || picked < 0 || picked > 3) {
      unattemptedCount += 1;
      bucket.unattempted += 1;
    } else if (picked === q.correctIndex) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      incorrectCount += 1;
      bucket.incorrect += 1;
    }
    subjectMap.set(subj, bucket);
  }

  const rawScore = correctCount * marksPerQ - incorrectCount * negMarks;
  const score = Math.round(rawScore * 100) / 100;
  const maxScore = Math.round(scorableCount * marksPerQ * 100) / 100;
  const attempted = correctCount + incorrectCount;
  const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 1000) / 10 : 0;

  const subjectStats: NtetSubjectStat[] = Array.from(subjectMap.entries()).map(([subject, b]) => {
    const subjAttempted = b.correct + b.incorrect;
    const subjScore = Math.round((b.correct * marksPerQ - b.incorrect * negMarks) * 100) / 100;
    const subjMax = Math.round(b.scorable * marksPerQ * 100) / 100;
    return {
      subject,
      total: b.total,
      correct: b.correct,
      incorrect: b.incorrect,
      unattempted: b.unattempted,
      score: subjScore,
      maxScore: subjMax,
      accuracy: subjAttempted > 0 ? Math.round((b.correct / subjAttempted) * 1000) / 10 : 0,
    };
  });

  const totalDurationSec = Math.max(60, Math.round(test.durationMins * 60));

  return {
    id: attemptId,
    ownerId,
    testId: test.id,
    testTitle: test.title,
    category: test.category,
    examYear: test.examYear,
    score,
    maxScore,
    correctCount,
    incorrectCount,
    unattemptedCount,
    accuracy,
    timeSpentSec: Math.min(totalDurationSec, Math.max(0, Math.round(timeSpentSec))),
    totalDurationSec,
    answers: { ...answers },
    subjectStats,
    status: 'completed',
    createdAt: new Date().toISOString(),
  };
}
