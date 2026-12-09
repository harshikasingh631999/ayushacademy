import { useEffect, useMemo, useState } from 'react';
import { Clock, FileCheck2, Play, ShieldCheck, Sliders } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  AIAPGET_2025_EXAM_META,
  AIAPGET_2025_QUESTIONS,
  AIAPGET_2025_TEST_DEFINITION,
} from '../data/aiapget2025Paper';
import {
  AIAPGET_2024_EXAM_META,
  AIAPGET_2024_QUESTIONS,
  AIAPGET_2024_TEST_DEFINITION,
} from '../data/aiapget2024Paper';
import {
  AIAPGET_2023_EXAM_META,
  AIAPGET_2023_QUESTIONS,
  AIAPGET_2023_TEST_DEFINITION,
} from '../data/aiapget2023Paper';
import {
  AIAPGET_2022_EXAM_META,
  AIAPGET_2022_QUESTIONS,
  AIAPGET_2022_TEST_DEFINITION,
} from '../data/aiapget2022Paper';
import {
  AIAPGET_2021_EXAM_META,
  AIAPGET_2021_QUESTIONS,
  AIAPGET_2021_TEST_DEFINITION,
} from '../data/aiapget2021Paper';
import {
  AIAPGET_2020_EXAM_META,
  AIAPGET_2020_QUESTIONS,
  AIAPGET_2020_TEST_DEFINITION,
} from '../data/aiapget2020Paper';
import { BHMS_SUBJECTS, type QuestionItem, type TestDefinition } from '../types/academy';
import {
  formatExamClock,
  getActiveCbtTestId,
  getSavedCbtSessionSummary,
  NtaCbtExamEngine,
} from './NtaCbtExamEngine';

interface OfficialPyqCbtConfig {
  year: number;
  test: TestDefinition;
  questions: QuestionItem[];
  title: string;
  examDate: string;
  examBatch: string;
  dateLabel: string;
  keyBadge: string;
  summary: string;
}

const OFFICIAL_PYQ_CBT_EXAMS: OfficialPyqCbtConfig[] = [
  {
    year: 2025,
    test: AIAPGET_2025_TEST_DEFINITION,
    questions: AIAPGET_2025_QUESTIONS,
    title: AIAPGET_2025_EXAM_META.title,
    examDate: AIAPGET_2025_EXAM_META.examDate,
    examBatch: AIAPGET_2025_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2025_EXAM_META.examDate} · Batch ${AIAPGET_2025_EXAM_META.examBatch}`,
    keyBadge: 'Official PDF Keys',
    summary:
      'Attempt all original AIAPGET 2025 Homoeopathy questions in exact NTA paper order with a continuous countdown timer, 5-status Question Palette, Mark for Review, auto-submit on expiry, and post-submission analytics with official keys.',
  },
  {
    year: 2024,
    test: AIAPGET_2024_TEST_DEFINITION,
    questions: AIAPGET_2024_QUESTIONS,
    title: AIAPGET_2024_EXAM_META.title,
    examDate: AIAPGET_2024_EXAM_META.examDate,
    examBatch: AIAPGET_2024_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2024_EXAM_META.examDate} · ${AIAPGET_2024_EXAM_META.examBatch}`,
    keyBadge: 'NTA Final Key (1 Dropped)',
    summary:
      'All 120 verbatim AIAPGET 2024 Homoeopathy MCQs (Q1–Q120, NTA IDs 1333271–133327120) in exact original sequence with 120-minute countdown timer, full Question Palette, and verified NTA Final Answer Keys.',
  },
  {
    year: 2023,
    test: AIAPGET_2023_TEST_DEFINITION,
    questions: AIAPGET_2023_QUESTIONS,
    title: AIAPGET_2023_EXAM_META.title,
    examDate: AIAPGET_2023_EXAM_META.examDate,
    examBatch: AIAPGET_2023_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2023_EXAM_META.examDate} · ${AIAPGET_2023_EXAM_META.examBatch}`,
    keyBadge: 'NTA Final Key (1 Dropped)',
    summary:
      'All 120 verbatim AIAPGET 2023 Homoeopathy MCQs (Q1–Q120, NTA IDs 479548601–479548720) in exact original sequence with 120-minute countdown timer, full Question Palette, and verified NTA Final Answer Keys.',
  },
  {
    year: 2022,
    test: AIAPGET_2022_TEST_DEFINITION,
    questions: AIAPGET_2022_QUESTIONS,
    title: AIAPGET_2022_EXAM_META.title,
    examDate: AIAPGET_2022_EXAM_META.examDate,
    examBatch: AIAPGET_2022_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2022_EXAM_META.examDate} · ${AIAPGET_2022_EXAM_META.examBatch}`,
    keyBadge: 'NTA Final Key (7 Dropped)',
    summary:
      'All 120 verbatim AIAPGET 2022 Homoeopathy MCQs (Q1–Q120, NTA IDs 121–240) in exact original sequence with 120-minute countdown timer, full Question Palette, and verified NTA Final Answer Keys.',
  },
  {
    year: 2021,
    test: AIAPGET_2021_TEST_DEFINITION,
    questions: AIAPGET_2021_QUESTIONS,
    title: AIAPGET_2021_EXAM_META.title,
    examDate: AIAPGET_2021_EXAM_META.examDate,
    examBatch: AIAPGET_2021_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2021_EXAM_META.examDate} · ${AIAPGET_2021_EXAM_META.examBatch}`,
    keyBadge: 'NTA Final Key (1 Dropped)',
    summary:
      'All 120 verbatim AIAPGET 2021 Homoeopathy MCQs (Q1–Q120, NTA IDs 121–240) in exact original sequence with 120-minute countdown timer, full Question Palette, and verified NTA Final Answer Keys.',
  },
  {
    year: 2020,
    test: AIAPGET_2020_TEST_DEFINITION,
    questions: AIAPGET_2020_QUESTIONS,
    title: AIAPGET_2020_EXAM_META.title,
    examDate: AIAPGET_2020_EXAM_META.examDate,
    examBatch: AIAPGET_2020_EXAM_META.examBatch,
    dateLabel: `Exam Date: ${AIAPGET_2020_EXAM_META.examDate} · ${AIAPGET_2020_EXAM_META.examBatch}`,
    keyBadge: 'NTA Final Key (1 Dropped)',
    summary:
      'All 120 verbatim AIAPGET 2020 Homoeopathy MCQs (Q1–Q120, NTA IDs 9–128) in exact original sequence with 120-minute countdown timer, full Question Palette, and verified NTA Final Answer Keys.',
  },
];

const OFFICIAL_PYQ_BY_TEST_ID = new Map<string, OfficialPyqCbtConfig>(
  OFFICIAL_PYQ_CBT_EXAMS.map((cfg) => [cfg.test.id, cfg])
);

interface LaunchedExam {
  test: TestDefinition;
  questions: QuestionItem[];
  examName?: string;
  examYear?: number;
  examModeLabel?: string;
  examSubtitle?: string;
  examDateLabel?: string;
}

export function TestEngineView() {
  const { tests, questions, progressItems, testAttempts, showToast } = useAcademy();

  const [launched, setLaunched] = useState<LaunchedExam | null>(null);

  // Custom Test Builder state
  const [showBuilder, setShowBuilder] = useState(false);
  const [customTitle, setCustomTitle] = useState('Custom BHMS Subject Drill');
  const [customTrack, setCustomTrack] = useState<'bhms_ug' | 'aiapget'>('aiapget');
  const [customSubject, setCustomSubject] = useState('all');
  const [customDuration, setCustomDuration] = useState(15);
  const [customPositive, setCustomPositive] = useState(4);
  const [customNegative, setCustomNegative] = useState(1);
  const [customCount, setCustomCount] = useState(15);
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

  const resolvePoolForTest = (test: TestDefinition): QuestionItem[] => {
    const officialCfg = OFFICIAL_PYQ_BY_TEST_ID.get(test.id);
    if (officialCfg) {
      return [...officialCfg.questions];
    }
    let pool = test.questionIds
      .map((id) => mcqBank.find((q) => q.id === id))
      .filter((q): q is QuestionItem => Boolean(q));

    if (pool.length === 0) {
      pool = mcqBank.filter((q) => (test.subjectCode ? q.subjectCode === test.subjectCode : true));
    }
    if (test.randomize) {
      pool = [...pool].sort(() => Math.random() - 0.5);
    }
    return pool;
  };

  const launchTest = (
    test: TestDefinition,
    overridePool?: QuestionItem[],
    meta?: {
      examName?: string;
      examYear?: number;
      examModeLabel?: string;
      subtitle?: string;
      dateLabel?: string;
    }
  ) => {
    const pool = overridePool ? [...overridePool] : resolvePoolForTest(test);
    if (pool.length === 0) {
      showToast('No MCQ questions are available for this test configuration.');
      return;
    }
    const officialCfg = OFFICIAL_PYQ_BY_TEST_ID.get(test.id);
    setLaunched({
      test,
      questions: pool,
      examName: meta?.examName || (test.examTrack === 'aiapget' ? 'AIAPGET Homoeopathy' : test.title),
      examYear: meta?.examYear ?? officialCfg?.year,
      examModeLabel: meta?.examModeLabel || (officialCfg ? 'Full-Length Test' : test.category),
      examSubtitle: meta?.subtitle || test.description,
      examDateLabel: meta?.dateLabel || officialCfg?.dateLabel,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-restore in-progress CBT test seamlessly after browser refresh
  useEffect(() => {
    if (launched) return;
    const activeId = getActiveCbtTestId();
    if (!activeId) return;
    const savedSummary = getSavedCbtSessionSummary(activeId);
    if (!savedSummary) return;

    const officialCfg = OFFICIAL_PYQ_BY_TEST_ID.get(activeId);
    if (officialCfg) {
      setLaunched({
        test: officialCfg.test,
        questions: [...officialCfg.questions],
        examName: 'AIAPGET Homoeopathy',
        examYear: officialCfg.year,
        examModeLabel: 'Full-Length Test',
        examSubtitle: officialCfg.test.description,
        examDateLabel: officialCfg.dateLabel,
      });
      return;
    }

    const matchingTest = tests.find((t) => t.id === activeId);
    if (matchingTest) {
      const pool = resolvePoolForTest(matchingTest);
      if (pool.length > 0) {
        setLaunched({
          test: matchingTest,
          questions: pool,
          examName:
            matchingTest.examTrack === 'aiapget' ? 'AIAPGET Homoeopathy' : matchingTest.title,
          examYear: savedSummary.examYear,
          examModeLabel: matchingTest.category,
          examSubtitle: matchingTest.description,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tests.length, mcqBank.length]);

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

  const flagshipExam = OFFICIAL_PYQ_CBT_EXAMS[0];
  const secondaryOfficialExams = OFFICIAL_PYQ_CBT_EXAMS.slice(1);
  const flagshipSaved = getSavedCbtSessionSummary(flagshipExam.test.id);

  // Active NTA CBT Exam Runner
  if (launched) {
    return (
      <NtaCbtExamEngine
        test={launched.test}
        questions={launched.questions}
        examName={launched.examName}
        examYear={launched.examYear}
        examModeLabel={launched.examModeLabel}
        examSubtitle={launched.examSubtitle}
        examDateLabel={launched.examDateLabel}
        onExit={() => setLaunched(null)}
        autoResumeIfSaved
      />
    );
  }

  const otherTests = tests.filter((t) => !OFFICIAL_PYQ_BY_TEST_ID.has(t.id));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            NTA Computer-Based Examination Interface · Refresh-Safe Timer · +4 / -1 Marking
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Online Mock Test Engine</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowBuilder(!showBuilder)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-ink bg-surface border border-line hover:border-brand/50 rounded-xl cursor-pointer self-start sm:self-auto transition-colors"
        >
          <Sliders className="w-3.5 h-3.5 text-brand-ink" />
          {showBuilder ? 'Close Custom Test Builder' : 'Build Custom Test'}
        </button>
      </div>

      {/* Flagship Featured Card: Official AIAPGET 2025 Full-Length 120-MCQ NTA CBT Mock Test */}
      <div className="space-y-4">
        <div className="bg-[#0F2C1F] text-white rounded-2xl p-6 sm:p-7 border border-emerald-900/60 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-200">
                <span>Official Previous Year Paper · Live CBT</span>
                <span aria-hidden="true">·</span>
                <span>Exam Date: {flagshipExam.examDate}</span>
                <span aria-hidden="true">·</span>
                <span>Batch {flagshipExam.examBatch}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {flagshipExam.title}
              </h3>
              <p className="text-sm text-emerald-100/85 leading-relaxed">{flagshipExam.summary}</p>
            </div>

            <div className="flex flex-col gap-2.5 lg:min-w-[235px] shrink-0">
              <button
                type="button"
                onClick={() =>
                  launchTest(flagshipExam.test, flagshipExam.questions, {
                    examYear: flagshipExam.year,
                    examModeLabel: 'Full-Length Test',
                    subtitle: flagshipExam.test.description,
                    dateLabel: flagshipExam.dateLabel,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F2C1F] bg-[#D8F3DC] hover:bg-white rounded-xl cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4" />
                {flagshipSaved && !flagshipSaved.expired
                  ? `Resume AIAPGET ${flagshipExam.year} Test`
                  : `Start AIAPGET ${flagshipExam.year} Test`}
              </button>
              {flagshipSaved && !flagshipSaved.expired && (
                <p className="text-[11px] font-mono text-amber-200 text-center tabular-nums">
                  In progress · {formatExamClock(flagshipSaved.remainingSec)} left ·{' '}
                  {flagshipSaved.answeredCount}/{flagshipSaved.questionCount} saved
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/15">
            <div>
              <p className="text-[11px] font-mono text-emerald-200/80">Questions</p>
              <p className="font-mono text-lg font-bold tabular-nums text-white">
                {flagshipExam.questions.length} Verbatim MCQs
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-emerald-200/80">Exam Duration</p>
              <p className="font-mono text-lg font-bold tabular-nums text-white inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-300" />
                {flagshipExam.test.durationMins} Minutes
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-emerald-200/80">Marking Scheme</p>
              <p className="font-mono text-lg font-bold tabular-nums text-emerald-300">
                +{flagshipExam.test.positiveMarks} / −{flagshipExam.test.negativeMarks} (Max{' '}
                {flagshipExam.questions.length * flagshipExam.test.positiveMarks})
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-emerald-200/80">Answer Key Integrity</p>
              <p className="font-mono text-sm font-semibold text-white inline-flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                {flagshipExam.keyBadge}
              </p>
            </div>
          </div>
        </div>

        {/* Official AIAPGET 2024 & 2023 Full-Length 120-MCQ NTA CBT Mock Tests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {secondaryOfficialExams.map((examCfg) => {
            const saved = getSavedCbtSessionSummary(examCfg.test.id);
            return (
              <div
                key={examCfg.test.id}
                className="bg-[#143928] text-white rounded-2xl p-6 border border-emerald-900/60 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-200">
                    <span>Official Previous Year Paper · Live CBT</span>
                    <span aria-hidden="true">·</span>
                    <span>{examCfg.examDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{examCfg.examBatch}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {examCfg.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                    {examCfg.summary}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/15">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
                    <div>
                      <span className="block text-[10px] text-emerald-200/75">Questions</span>
                      <span className="font-bold text-white">{examCfg.questions.length} MCQs</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-emerald-200/75">Duration</span>
                      <span className="font-bold text-white">{examCfg.test.durationMins} Min</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-emerald-200/75">Marking</span>
                      <span className="font-bold text-emerald-300">
                        +{examCfg.test.positiveMarks} / −{examCfg.test.negativeMarks}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-emerald-200/75">Key Status</span>
                      <span className="font-semibold text-white">NTA Final</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        launchTest(examCfg.test, examCfg.questions, {
                          examYear: examCfg.year,
                          examModeLabel: 'Full-Length Test',
                          subtitle: examCfg.test.description,
                          dateLabel: examCfg.dateLabel,
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F2C1F] bg-[#D8F3DC] hover:bg-white rounded-xl cursor-pointer transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      {saved && !saved.expired
                        ? `Resume AIAPGET ${examCfg.year} Test`
                        : `Start AIAPGET ${examCfg.year} Test`}
                    </button>
                    {saved && !saved.expired ? (
                      <p className="text-[11px] font-mono text-amber-200 tabular-nums">
                        {formatExamClock(saved.remainingSec)} left · {saved.answeredCount}/
                        {saved.questionCount} saved
                      </p>
                    ) : (
                      <p className="text-[11px] font-mono text-emerald-200/80 inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                        {examCfg.keyBadge}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Test Builder */}
      {showBuilder && (
        <div className="bg-surface border border-brand rounded-2xl p-6 space-y-5 shadow-xs dark:shadow-none">
          <div>
            <h3 className="font-display text-xl font-bold text-ink">Custom CBT Test Builder</h3>
            <p className="text-xs text-ink-secondary">
              Configure your own duration, marking scheme, subject scope, or generate a targeted
              retest from previously missed MCQs.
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
              <label className="block text-xs font-semibold text-ink mb-1">
                Duration (Minutes)
              </label>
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

      {/* Additional Curated Practice Tests */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-ink">
            Additional Practice &amp; Diagnostic Tests
          </h3>
          <span className="text-xs font-mono text-ink-secondary">
            {otherTests.length} Curated Sets
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {otherTests.map((test) => {
            const saved = getSavedCbtSessionSummary(test.id);
            return (
              <div
                key={test.id}
                className="bg-surface border border-line hover:border-brand/40 rounded-2xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <p className="text-xs font-mono font-semibold text-brand-ink mb-2">
                    {test.category} · {test.examTrack === 'aiapget' ? 'AIAPGET Track' : 'BHMS UG'}
                  </p>
                  <h4 className="font-display text-lg font-bold text-ink mb-2">{test.title}</h4>
                  <p className="text-xs text-ink-secondary leading-relaxed mb-5">
                    {test.description}
                  </p>
                </div>
                <div className="space-y-4 pt-4 border-t border-line">
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums text-ink-secondary">
                    <div>
                      <span className="block text-ink font-semibold">
                        {test.questionIds.length}
                      </span>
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
                    {saved && !saved.expired ? 'Resume CBT Test' : 'Begin CBT Test'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Attempt History */}
      <div className="bg-surface border border-line rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-line flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-brand-ink" />
            <h3 className="font-display text-lg font-bold text-ink">
              Your Completed Test Attempts ({testAttempts.length})
            </h3>
          </div>
          <span className="text-xs text-ink-secondary">
            Synced automatically to your analytics when signed in.
          </span>
        </div>
        {testAttempts.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-secondary">
            No completed attempts recorded yet. Start the AIAPGET 2025 Official CBT Mock Test above
            to benchmark your score and accuracy.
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
                      {formatExamClock(att.timeSpentSec)}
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
