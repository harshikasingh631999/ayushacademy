import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Monitor,
  Play,
  Search,
  ShieldCheck,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { AIAPGET_2025_EXAM_META, AIAPGET_2025_TEST_DEFINITION } from '../data/aiapget2025Paper';
import { AIAPGET_2024_EXAM_META, AIAPGET_2024_TEST_DEFINITION } from '../data/aiapget2024Paper';
import { AIAPGET_2023_EXAM_META, AIAPGET_2023_TEST_DEFINITION } from '../data/aiapget2023Paper';
import { AIAPGET_2022_EXAM_META, AIAPGET_2022_TEST_DEFINITION } from '../data/aiapget2022Paper';
import { AIAPGET_2021_EXAM_META, AIAPGET_2021_TEST_DEFINITION } from '../data/aiapget2021Paper';
import { AIAPGET_2020_EXAM_META, AIAPGET_2020_TEST_DEFINITION } from '../data/aiapget2020Paper';
import { getVerifiedAiapgetExamSettings } from '../lib/aiapgetExamConfig';
import {
  AIAPGET_SUBJECT_BLUEPRINT,
  ANSWER_KEY_STATUS_META,
  BHMS_SUBJECTS,
  SOURCE_TYPE_META,
  type AiapgetPaper,
  type QuestionItem,
  type TestDefinition,
} from '../types/academy';
import {
  formatExamClock,
  getActiveCbtSessionSummary,
  getSavedCbtSessionSummary,
  NtaCbtExamEngine,
} from './NtaCbtExamEngine';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function isSafePdfHref(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/papers/') || url.startsWith('/assets/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSafeExternalHttps(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function subjectGroupForCode(code: string): string {
  const group = AIAPGET_SUBJECT_BLUEPRINT.find((g) => g.subjectCodes.includes(code));
  return group ? group.subject : BHMS_SUBJECTS.find((s) => s.code === code)?.shortName || code;
}

function buildFullLengthTestId(year: number): string {
  if (year === 2025) return AIAPGET_2025_TEST_DEFINITION.id;
  if (year === 2024) return AIAPGET_2024_TEST_DEFINITION.id;
  if (year === 2023) return AIAPGET_2023_TEST_DEFINITION.id;
  if (year === 2022) return AIAPGET_2022_TEST_DEFINITION.id;
  if (year === 2021) return AIAPGET_2021_TEST_DEFINITION.id;
  if (year === 2020) return AIAPGET_2020_TEST_DEFINITION.id;
  return `aiapget_pyq_${year}_full_length_cbt`;
}

function getOfficialFullLengthTestDef(year: number): TestDefinition | null {
  if (year === 2025) return AIAPGET_2025_TEST_DEFINITION;
  if (year === 2024) return AIAPGET_2024_TEST_DEFINITION;
  if (year === 2023) return AIAPGET_2023_TEST_DEFINITION;
  if (year === 2022) return AIAPGET_2022_TEST_DEFINITION;
  if (year === 2021) return AIAPGET_2021_TEST_DEFINITION;
  if (year === 2020) return AIAPGET_2020_TEST_DEFINITION;
  return null;
}

function getOfficialExamDateLabel(year: number, fallback: string): string {
  if (year === 2025) {
    return `Exam Date: ${AIAPGET_2025_EXAM_META.examDate} · Batch ${AIAPGET_2025_EXAM_META.examBatch}`;
  }
  if (year === 2024) {
    return `Exam Date: ${AIAPGET_2024_EXAM_META.examDate} · ${AIAPGET_2024_EXAM_META.examBatch}`;
  }
  if (year === 2023) {
    return `Exam Date: ${AIAPGET_2023_EXAM_META.examDate} · ${AIAPGET_2023_EXAM_META.examBatch}`;
  }
  if (year === 2022) {
    return `Exam Date: ${AIAPGET_2022_EXAM_META.examDate} · ${AIAPGET_2022_EXAM_META.examBatch}`;
  }
  if (year === 2021) {
    return `Exam Date: ${AIAPGET_2021_EXAM_META.examDate} · ${AIAPGET_2021_EXAM_META.examBatch}`;
  }
  if (year === 2020) {
    return `Exam Date: ${AIAPGET_2020_EXAM_META.examDate} · ${AIAPGET_2020_EXAM_META.examBatch}`;
  }
  return fallback;
}

interface ActivePyqTest {
  paper: AiapgetPaper;
  testDef: TestDefinition;
  questions: QuestionItem[];
  subjectLabel: string;
  examModeLabel: string;
  markingSchemeNote: string;
}

export function AiapgetPyqView() {
  const {
    aiapgetPapers,
    questions,
    progressItems,
    isAdmin,
    isFacultyOrAdmin,
    setActiveView,
    toggleQuestionBookmark,
    recordIncorrectQuestion,
  } = useAcademy();

  const [selectedYear, setSelectedYear] = useState<number>(() => {
    const has2025 = aiapgetPapers.some((p) => p.year === 2025);
    return has2025 ? 2025 : aiapgetPapers[0]?.year || 2025;
  });
  const [subjectGroupFilter, setSubjectGroupFilter] = useState<string>('all');
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'verified' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [practiceSelections, setPracticeSelections] = useState<Record<string, number>>({});
  const [pdfModalPaper, setPdfModalPaper] = useState<AiapgetPaper | null>(null);
  const [activeTest, setActiveTest] = useState<ActivePyqTest | null>(null);

  const practiceSectionRef = useRef<HTMLDivElement>(null);

  const selectedPaper = useMemo(() => {
    return aiapgetPapers.find((p) => p.year === selectedYear) || aiapgetPapers[0] || null;
  }, [aiapgetPapers, selectedYear]);

  // All real AIAPGET PYQ MCQs grouped by year (strictly no dummy substitution)
  const questionsByYear = useMemo(() => {
    const map = new Map<number, QuestionItem[]>();
    for (const q of questions) {
      if (q.examTrack === 'aiapget' && q.questionFormat === 'mcq' && q.pyqYear >= 2015) {
        const list = map.get(q.pyqYear) || [];
        list.push(q);
        map.set(q.pyqYear, list);
      }
    }
    return map;
  }, [questions]);

  const yearQuestions = useMemo(() => {
    if (!selectedPaper) return [];
    return questionsByYear.get(selectedPaper.year) || [];
  }, [questionsByYear, selectedPaper]);

  const verifiedYearQuestions = useMemo(
    () => yearQuestions.filter((q) => q.correctIndex >= 0 && q.correctIndex <= 3),
    [yearQuestions]
  );

  const filteredQuestions = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const subjectGroup = AIAPGET_SUBJECT_BLUEPRINT.find((g) => g.subject === subjectGroupFilter);
    return yearQuestions.filter((q) => {
      if (subjectGroup && !subjectGroup.subjectCodes.includes(q.subjectCode)) return false;
      if (verificationFilter === 'verified' && !(q.correctIndex >= 0 && q.correctIndex <= 3)) return false;
      if (verificationFilter === 'pending' && q.correctIndex >= 0) return false;
      if (term) {
        const hay = `${q.prompt} ${q.topic} ${q.subjectName} ${q.options.join(' ')}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [yearQuestions, subjectGroupFilter, verificationFilter, searchTerm]);

  const bookmarkedIds = useMemo(
    () => new Set(progressItems.filter((p) => p.itemType === 'question' && p.bookmarked).map((p) => p.refId)),
    [progressItems]
  );

  const launchCbtExam = (paper: AiapgetPaper, qs: QuestionItem[], subjectLabel: string) => {
    if (qs.length === 0) return;
    const settings = getVerifiedAiapgetExamSettings(paper);
    const isFullLength = subjectLabel === 'Full-Length Paper';
    const durationMins = isFullLength
      ? settings.officialDurationMins
      : Math.max(5, Math.min(settings.officialDurationMins, qs.length));

    const officialTestDef = isFullLength ? getOfficialFullLengthTestDef(paper.year) : null;
    const testDef: TestDefinition = officialTestDef
      ? {
          ...officialTestDef,
          durationMins: settings.officialDurationMins,
          positiveMarks: settings.positiveMarks,
          negativeMarks: settings.negativeMarks,
          questionIds: qs.map((q) => q.id),
        }
      : {
          id: isFullLength
            ? buildFullLengthTestId(paper.year)
              : `aiapget_pyq_${paper.year}_${subjectLabel.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
            streamId: 'homoeopathy',
            title: isFullLength
              ? `AIAPGET ${paper.year} Homoeopathy — Full-Length CBT Exam`
              : `AIAPGET ${paper.year} Homoeopathy — ${subjectLabel} CBT`,
            category: 'Previous Paper Test',
            examTrack: 'aiapget',
            profYear: 'aiapget',
            subjectCode: '',
            durationMins,
            positiveMarks: settings.positiveMarks,
            negativeMarks: settings.negativeMarks,
            randomize: false,
            questionIds: qs.map((q) => q.id),
            description: `${paper.title} (${qs.length} stored questions · ${durationMins} minutes · ${settings.schemeLabel}).`,
            approvalStatus: 'published',
            authorUid: 'academy_editorial',
          };

    setActiveTest({
      paper,
      testDef,
      questions: qs,
      subjectLabel,
      examModeLabel: isFullLength ? 'Full-Length Test' : subjectLabel,
      markingSchemeNote: settings.verifiedSourceNote,
    });
  };

  // Auto-resume ANY refresh-persisted AIAPGET PYQ CBT session (full-length or subject-wise)
  useEffect(() => {
    if (activeTest) return;
    const activeSummary = getActiveCbtSessionSummary();
    if (!activeSummary) return;

    for (const paper of aiapgetPapers) {
      const fullId = buildFullLengthTestId(paper.year);
      const isFullMatch = activeSummary.testId === fullId;
      const isSubjectMatch = activeSummary.testId.startsWith(`aiapget_pyq_${paper.year}_`);

      if (isFullMatch || isSubjectMatch) {
        const allYearQs = questionsByYear.get(paper.year) || [];
        if (allYearQs.length === 0) continue;

        let qs = allYearQs;
        let subjectLabel = 'Full-Length Paper';
        let examModeLabel = 'Full-Length Test';

        if (!isFullMatch && activeSummary.subjectLabel) {
          const group = AIAPGET_SUBJECT_BLUEPRINT.find(
            (g) => g.subject === activeSummary.subjectLabel
          );
          if (group) {
            const subQs = allYearQs.filter((q) => group.subjectCodes.includes(q.subjectCode));
            if (subQs.length > 0) {
              qs = subQs;
              subjectLabel = group.subject;
              examModeLabel = group.subject;
            }
          }
        }

        const settings = getVerifiedAiapgetExamSettings(paper);
        const durationMins = isFullMatch
          ? settings.officialDurationMins
          : Math.max(5, Math.min(settings.officialDurationMins, qs.length));
        const officialTestDef = isFullMatch ? getOfficialFullLengthTestDef(paper.year) : null;
        const testDef: TestDefinition = officialTestDef
          ? {
              ...officialTestDef,
              durationMins: settings.officialDurationMins,
              positiveMarks: settings.positiveMarks,
              negativeMarks: settings.negativeMarks,
              questionIds: qs.map((q) => q.id),
            }
          : {
              id: activeSummary.testId,
              streamId: 'homoeopathy',
              title: isFullMatch
                ? `AIAPGET ${paper.year} Homoeopathy — Full-Length CBT Exam`
                : `AIAPGET ${paper.year} Homoeopathy — ${subjectLabel} CBT`,
              category: 'Previous Paper Test',
              examTrack: 'aiapget',
              profYear: 'aiapget',
              subjectCode: '',
              durationMins,
              positiveMarks: settings.positiveMarks,
              negativeMarks: settings.negativeMarks,
              randomize: false,
              questionIds: qs.map((q) => q.id),
              description: `${paper.title} (${qs.length} stored questions · ${durationMins} minutes · ${settings.schemeLabel}).`,
              approvalStatus: 'published',
              authorUid: 'academy_editorial',
            };

        setActiveTest({
          paper,
          testDef,
          questions: qs,
          subjectLabel,
          examModeLabel,
          markingSchemeNote: settings.verifiedSourceNote,
        });
        return;
      }
    }
  }, [activeTest, aiapgetPapers, questionsByYear]);

  // ---------------------------------------------------------------------------
  // REAL EXAM MODE: SEPARATE FULL-SCREEN NTA CBT ENGINE (INSTRUCTIONS -> LIVE -> RESULT)
  // ---------------------------------------------------------------------------
  if (activeTest) {
    return (
      <NtaCbtExamEngine
        test={activeTest.testDef}
        questions={activeTest.questions}
        examName="AIAPGET Homoeopathy"
        examYear={activeTest.paper.year}
        examModeLabel={activeTest.examModeLabel}
        examSubtitle={`${activeTest.paper.title} · ${activeTest.questions.length} Stored Questions`}
        examDateLabel={getOfficialExamDateLabel(activeTest.paper.year, activeTest.paper.examBody)}
        markingSchemeNote={activeTest.markingSchemeNote}
        onExit={() => setActiveTest(null)}
        autoResumeIfSaved
      />
    );
  }

  // ---------------------------------------------------------------------------
  // YEAR-WISE AIAPGET PYQ ARCHIVE (PRACTICE MODE + REAL CBT EXAM ENTRY)
  // ---------------------------------------------------------------------------
  const hasStoredPdf = Boolean(selectedPaper && isSafePdfHref(selectedPaper.pdfUrl));
  const hasOfficialLink = Boolean(selectedPaper && isSafeExternalHttps(selectedPaper.sourceUrl));
  const keyMeta = selectedPaper ? ANSWER_KEY_STATUS_META[selectedPaper.answerKeyStatus] : null;
  const selectedSettings = selectedPaper ? getVerifiedAiapgetExamSettings(selectedPaper) : null;
  const selectedSavedSession = selectedPaper
    ? getSavedCbtSessionSummary(buildFullLengthTestId(selectedPaper.year))
    : null;
  const anyActiveSession = getActiveCbtSessionSummary();

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-line pb-6">
        <div className="max-w-3xl">
          <p className="text-xs font-mono font-semibold text-brand-ink mb-1.5">
            NTA AIAPGET Homoeopathy · Previous Year Archive &amp; Real CBT Examination Portal
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ink mb-2">
            AIAPGET Previous Year Question Papers
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Select any examination year to study in self-paced <strong>Practice Mode</strong> with
            subject filters and original PDF viewer, or launch{' '}
            <strong>Full-Length CBT Exam Mode</strong> in an authentic timed NTA examination
            interface. Zero dummy or fabricated questions are ever substituted.
          </p>
        </div>

        {(isAdmin || isFacultyOrAdmin) && (
          <button
            type="button"
            onClick={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] clay-btn-transition cursor-pointer self-start lg:self-auto"
          >
            <Upload className="w-3.5 h-3.5" />
            Manage / Upload Papers in Admin
          </button>
        )}
      </div>

      {/* Active Unfinished Session Banner (if student navigated back mid-exam) */}
      {anyActiveSession && !anyActiveSession.expired && (
        <div className="bg-amber-50 dark:bg-amber-950/35 border border-amber-400/70 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-mono font-semibold text-amber-900 dark:text-amber-300">
              Active CBT Examination In Progress
            </p>
            <p className="text-sm text-ink">
              <strong>{anyActiveSession.testTitle}</strong> ·{' '}
              <span className="font-mono font-bold tabular-nums">
                {formatExamClock(anyActiveSession.remainingSec)}
              </span>{' '}
              remaining ·{' '}
              <span className="font-mono tabular-nums">
                {anyActiveSession.answeredCount}/{anyActiveSession.questionCount}
              </span>{' '}
              saved.
            </p>
          </div>
          {anyActiveSession.examYear ? (
            <button
              type="button"
              onClick={() => {
                const paper = aiapgetPapers.find((p) => p.year === anyActiveSession.examYear);
                const allYearQs = paper ? questionsByYear.get(paper.year) || [] : [];
                if (!paper || allYearQs.length === 0) return;

                const isFull = anyActiveSession.testId === buildFullLengthTestId(paper.year);
                if (!isFull && anyActiveSession.subjectLabel) {
                  const group = AIAPGET_SUBJECT_BLUEPRINT.find(
                    (g) => g.subject === anyActiveSession.subjectLabel
                  );
                  if (group) {
                    const subQs = allYearQs.filter((q) =>
                      group.subjectCodes.includes(q.subjectCode)
                    );
                    if (subQs.length > 0) {
                      launchCbtExam(paper, subQs, group.subject);
                      return;
                    }
                  }
                }
                launchCbtExam(paper, allYearQs, 'Full-Length Paper');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Resume Active Exam
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              Open Active Exam
            </button>
          )}
        </div>
      )}

      {/* Year-Wise Selector Grid (2019–2025 + Future Years) */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-mono text-ink-secondary">Select Examination Year</p>
          <p className="text-xs font-mono text-ink-muted">
            {aiapgetPapers.length} Year Slots ·{' '}
            {aiapgetPapers.filter((p) => isSafePdfHref(p.pdfUrl)).length} PDFs Stored
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {aiapgetPapers.map((paper) => {
            const active = selectedPaper?.year === paper.year;
            const qCount = questionsByYear.get(paper.year)?.length || 0;
            const pdfReady = isSafePdfHref(paper.pdfUrl);
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => {
                  setSelectedYear(paper.year);
                  setSubjectGroupFilter('all');
                  setSearchTerm('');
                }}
                className={`text-left p-4 rounded-[16px] border clay-btn-transition cursor-pointer ${
                  active
                    ? 'bg-[#145334] text-white border-[#0E3F27] shadow-xs'
                    : 'bg-surface border-line hover:border-brand/50 text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span className="font-display text-2xl font-bold tabular-nums">{paper.year}</span>
                  {pdfReady ? (
                    <FileCheck2
                      className={`w-4 h-4 ${
                        active ? 'text-[#A6F0C6]' : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    />
                  ) : (
                    <FileText
                      className={`w-4 h-4 ${active ? 'text-white/70' : 'text-ink-muted'}`}
                    />
                  )}
                </div>
                <p
                  className={`text-[11px] font-mono ${
                    active ? 'text-[#D6F5E3] font-semibold' : 'text-ink-secondary'
                  }`}
                >
                  {pdfReady ? 'PDF Ready' : paper.sourceUrl ? 'Source Linked' : 'PDF Pending'}
                </p>
                <p
                  className={`text-[11px] font-mono mt-0.5 tabular-nums ${
                    active ? 'text-white/80' : 'text-ink-muted'
                  }`}
                >
                  {qCount} {qCount === 1 ? 'MCQ' : 'MCQs'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Year Paper Command Card + Two Clear Mode Choices (A. Practice Mode | B. Full-Length CBT Exam) */}
      {selectedPaper && selectedSettings && (
        <div className="bg-surface border border-line rounded-[20px] p-6 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="font-semibold text-ink">AIAPGET {selectedPaper.year}</span>
                <span className="text-ink-muted">·</span>
                <span className="text-ink-secondary">{selectedPaper.examBody}</span>
                {keyMeta && (
                  <>
                    <span className="text-ink-muted">·</span>
                    <span className={keyMeta.toneClass}>{keyMeta.label}</span>
                  </>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">{selectedPaper.title}</h3>
              {selectedPaper.sourceLabel && (
                <p className="text-xs text-ink-secondary">
                  Source Reference:{' '}
                  <span className="font-medium text-ink">{selectedPaper.sourceLabel}</span>
                </p>
              )}
              {selectedPaper.verificationNotes && (
                <div className="bg-subtle border border-line rounded-[12px] p-3.5 text-xs text-ink-secondary leading-relaxed flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
                  <span>{selectedPaper.verificationNotes}</span>
                </div>
              )}
            </div>

            {/* Original PDF Tools (Preserved Intact) */}
            <div className="flex flex-wrap lg:flex-col gap-2.5 lg:min-w-[225px] shrink-0">
              <div className="grid grid-cols-2 gap-2 w-full">
                <button
                  type="button"
                  disabled={!hasStoredPdf}
                  onClick={() => hasStoredPdf && setPdfModalPaper(selectedPaper)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-[12px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View PDF
                </button>
                {hasStoredPdf ? (
                  <a
                    href={selectedPaper.pdfUrl}
                    download={selectedPaper.pdfFileName || `aiapget-${selectedPaper.year}-homoeopathy.pdf`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-[12px]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-ink-muted bg-subtle border border-line rounded-[12px] opacity-45 cursor-not-allowed"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                )}
              </div>

              {hasOfficialLink && (
                <a
                  href={selectedPaper.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-ink-secondary hover:text-ink border border-line rounded-[12px] w-full"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Official Portal Source
                </a>
              )}
            </div>
          </div>

          {/* TWO SEPARATE YEAR-WISE EXAM ENTRY OPTIONS (A. Practice Mode | B. Full-Length CBT Exam) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Option A: Practice Mode */}
            <div className="bg-[#F4F9F6] dark:bg-[#16271F] border border-[#D4E6DA] dark:border-[#243D31] rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono font-semibold text-[#165336] dark:text-[#8CE0B3]">
                  OPTION A · SELF-PACED STUDY
                </p>
                <h4 className="font-display text-lg font-bold text-ink">Practice Mode</h4>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Browse stored AIAPGET {selectedPaper.year} questions with subject filters, search,
                  bookmarks, and instant verified answer keys &amp; textbook references below.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DCEAE0] dark:border-[#233B30]">
                <span className="text-xs font-mono text-ink-secondary tabular-nums">
                  {yearQuestions.length} Stored · {verifiedYearQuestions.length} Verified Keys
                </span>
                <button
                  type="button"
                  onClick={() =>
                    practiceSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#145334] dark:text-[#D5F2E2] bg-white dark:bg-[#122019] border border-[#BFD8C8] dark:border-[#2C4A3B] hover:border-[#145334] rounded-xl cursor-pointer transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Open Practice Mode
                </button>
              </div>
            </div>

            {/* Option B: Start Full-Length CBT Exam */}
            <div className="bg-[#144B30] text-white border border-[#1E6241] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs">
              <div className="space-y-1.5">
                <p className="text-[11px] font-mono font-semibold text-[#BCE6CE]">
                  OPTION B · REAL NTA EXAM MODE
                </p>
                <h4 className="font-display text-lg font-bold text-white">
                  Full-Length CBT Exam ({selectedPaper.year})
                </h4>
                <p className="text-xs text-[#D5EFE0] leading-relaxed">
                  Authentic NTA computer-based test with dedicated instructions screen, continuous
                  countdown timer, 5-status Question Palette, strict no-answer-leak integrity, and
                  complete post-exam analytics.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#C8EDD7] tabular-nums">
                  <span>{yearQuestions.length} Qs</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedSettings.officialDurationMins} Min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSettings.schemeLabel}</span>
                </div>

                <button
                  type="button"
                  disabled={yearQuestions.length === 0}
                  onClick={() => launchCbtExam(selectedPaper, yearQuestions, 'Full-Length Paper')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0F3522] bg-[#E3F5D3] hover:bg-white disabled:opacity-45 disabled:cursor-not-allowed rounded-xl cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Monitor className="w-3.5 h-3.5" />
                  {yearQuestions.length === 0
                    ? 'Awaiting Paper Questions'
                    : selectedSavedSession && !selectedSavedSession.expired
                      ? `Resume CBT Exam (${formatExamClock(selectedSavedSession.remainingSec)})`
                      : 'Start Full-Length CBT Exam'}
                </button>
              </div>
            </div>
          </div>

          {/* Paper Telemetry Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-line">
            <div>
              <p className="text-[11px] font-mono text-ink-muted">Configured Exam Format</p>
              <p className="text-sm font-semibold text-ink font-mono tabular-nums">
                {yearQuestions.length > 0 ? yearQuestions.length : selectedPaper.totalQuestions} Qs ·{' '}
                {selectedSettings.officialDurationMins} Min
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-ink-muted">Verified Marking Scheme</p>
              <p className="text-sm font-semibold text-ink font-mono tabular-nums">
                +{selectedSettings.positiveMarks} / −{selectedSettings.negativeMarks} / 0
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-ink-muted">Verified Answer Keys</p>
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                {verifiedYearQuestions.length} / {yearQuestions.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono text-ink-muted">Stored PDF</p>
              <p className="text-sm font-semibold text-ink font-mono truncate">
                {hasStoredPdf ? selectedPaper.pdfFileName || 'Stored Locally' : 'Not Uploaded Yet'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PRACTICE MODE SECTION: Subject-Wise Filter Bar & Search (Preserved Intact) */}
      <div ref={practiceSectionRef} className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-ink">
              Practice Mode — AIAPGET {selectedPaper?.year} Question Archive
            </h3>
            <p className="text-xs text-ink-secondary">
              Filter by subject, search terms, or answer key verification status for self-paced
              revision.
            </p>
          </div>
          {selectedPaper && subjectGroupFilter !== 'all' && filteredQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => launchCbtExam(selectedPaper, filteredQuestions, subjectGroupFilter)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#145334] hover:bg-[#0E3F27] rounded-xl cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              Practice {subjectGroupFilter} in CBT ({filteredQuestions.length} Qs)
            </button>
          )}
        </div>

        <div className="bg-surface border border-line rounded-[16px] p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search AIAPGET ${selectedPaper?.year || ''} questions or options...`}
                className="w-full pl-9 pr-3.5 py-2 text-xs bg-subtle text-ink placeholder:text-ink-muted border border-line rounded-[12px] focus:outline-none focus:border-ink"
              />
            </div>
            <div className="md:col-span-4">
              <select
                value={subjectGroupFilter}
                onChange={(e) => setSubjectGroupFilter(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-subtle text-ink border border-line rounded-[12px] focus:outline-none focus:border-ink"
              >
                <option value="all">
                  All 12 AIAPGET Homoeopathy Subjects ({yearQuestions.length})
                </option>
                {AIAPGET_SUBJECT_BLUEPRINT.map((g) => {
                  const count = yearQuestions.filter((q) =>
                    g.subjectCodes.includes(q.subjectCode)
                  ).length;
                  return (
                    <option key={g.subject} value={g.subject}>
                      {g.subject} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={verificationFilter}
                onChange={(e) =>
                  setVerificationFilter(e.target.value as 'all' | 'verified' | 'pending')
                }
                className="w-full px-3.5 py-2 text-xs bg-subtle text-ink border border-line rounded-[12px] focus:outline-none focus:border-ink"
              >
                <option value="all">All Answer States</option>
                <option value="verified">
                  Verified Answer Key Only ({verifiedYearQuestions.length})
                </option>
                <option value="pending">
                  Pending Key Verification ({yearQuestions.length - verifiedYearQuestions.length})
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Question List or Honest Empty State */}
        {yearQuestions.length === 0 ? (
          <div className="bg-surface border border-line rounded-[20px] p-8 sm:p-10 text-center space-y-4">
            <div className="w-12 h-12 rounded-[14px] bg-subtle border border-line mx-auto flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-ink-secondary" />
            </div>
            <div className="max-w-xl mx-auto space-y-2">
              <h3 className="font-display text-xl font-bold text-ink">
                No Extracted Questions Published for AIAPGET {selectedPaper?.year} Yet
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                AYUSH Universe never fabricates or substitutes dummy questions for previous year
                exams. Once the official AIAPGET {selectedPaper?.year} Homoeopathy PDF is uploaded
                in the Admin Paper Manager, verbatim questions with all four options and verified
                explanations appear here immediately and unlock Full-Length CBT Exam Mode.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {hasOfficialLink && selectedPaper && (
                <a
                  href={selectedPaper.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-ink bg-subtle border border-line hover:border-ink/40 rounded-[12px]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open NDLI / Official Link to Download PDF
                </a>
              )}
              {(isAdmin || isFacultyOrAdmin) && (
                <button
                  type="button"
                  onClick={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload PDF &amp; Extract Questions
                </button>
              )}
            </div>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="bg-surface border border-line rounded-[16px] p-8 text-center text-sm text-ink-secondary">
            No extracted questions match your current subject or search filter for AIAPGET{' '}
            {selectedPaper?.year}.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q, idx) => {
              const hasVerifiedKey = q.correctIndex >= 0 && q.correctIndex <= 3;
              const chosen = practiceSelections[q.id];
              const sourceMeta = SOURCE_TYPE_META[q.sourceType];
              const isBookmarked = bookmarkedIds.has(q.id);

              return (
                <article
                  key={q.id}
                  className="bg-surface border border-line rounded-[16px] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-mono">
                      <span className="font-bold text-ink">Q{idx + 1}</span>
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink-secondary">
                        {subjectGroupForCode(q.subjectCode)} ({q.subjectCode})
                      </span>
                      <span className="text-ink-muted">·</span>
                      <span className={sourceMeta.toneClass}>{sourceMeta.label}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => void toggleQuestionBookmark(q)}
                      className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                        isBookmarked
                          ? 'text-brand-ink font-semibold'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium text-ink leading-relaxed whitespace-pre-line">
                    {q.prompt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const revealed = chosen !== undefined;
                      const isVerifiedCorrect =
                        hasVerifiedKey && revealed && optIdx === q.correctIndex;
                      const isChosenWrong =
                        hasVerifiedKey && revealed && chosen === optIdx && optIdx !== q.correctIndex;
                      const isSelectedPending = !hasVerifiedKey && chosen === optIdx;

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={revealed}
                          onClick={() => {
                            if (revealed) return;
                            setPracticeSelections((prev) => ({ ...prev, [q.id]: optIdx }));
                            if (hasVerifiedKey && optIdx !== q.correctIndex) {
                              void recordIncorrectQuestion(q);
                            }
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-[12px] border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${
                            isVerifiedCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold cursor-default'
                              : isChosenWrong
                                ? 'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-950 dark:text-red-100 font-semibold cursor-default'
                                : isSelectedPending
                                  ? 'bg-lime-accent/25 border-ink/50 text-ink font-medium cursor-default'
                                  : revealed
                                    ? 'bg-subtle/60 border-line text-ink-secondary opacity-80 cursor-default'
                                    : 'bg-subtle/60 border-line text-ink hover:border-ink/40 cursor-pointer'
                          }`}
                        >
                          <span className="font-mono font-bold shrink-0">
                            {OPTION_LETTERS[optIdx]}.
                          </span>
                          <span className="flex-1">{opt}</span>
                          {isVerifiedCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          )}
                          {isChosenWrong && (
                            <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {chosen !== undefined && (
                    <div className="space-y-2.5" aria-live="polite">
                      {hasVerifiedKey ? (
                        <>
                          <div
                            className={`rounded-[12px] border px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                              chosen === q.correctIndex
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/70 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200'
                                : 'bg-red-50 dark:bg-red-950/50 border-red-500/70 dark:border-red-600 text-red-900 dark:text-red-200'
                            }`}
                          >
                            {chosen === q.correctIndex ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                            )}
                            <span>
                              {chosen === q.correctIndex
                                ? 'Correct Answer!'
                                : 'Incorrect Answer! Correct answer is highlighted in green.'}
                            </span>
                          </div>
                          {((q.explanation && q.explanation.trim().length > 0) ||
                            (q.reference && q.reference.trim().length > 0)) && (
                            <div className="bg-subtle border border-line rounded-[12px] p-4 space-y-1.5">
                              {q.explanation && q.explanation.trim().length > 0 && (
                                <p className="text-xs text-ink leading-relaxed">{q.explanation}</p>
                              )}
                              {q.reference && q.reference.trim().length > 0 && (
                                <p className="text-[11px] font-mono text-ink-muted">
                                  Reference: {q.reference}
                                </p>
                              )}
                            </div>
                          )}
                        </>
                      ) : q.modelAnswer?.toLowerCase().includes('dropped') ? (
                        <div className="bg-subtle border border-line rounded-[12px] p-4 space-y-1.5">
                          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                            {q.modelAnswer}
                          </p>
                          {q.explanation && q.explanation.trim().length > 0 && (
                            <p className="text-xs text-ink leading-relaxed">{q.explanation}</p>
                          )}
                          {q.reference && q.reference.trim().length > 0 && (
                            <p className="text-[11px] font-mono text-ink-muted">
                              Reference: {q.reference}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="bg-subtle border border-line rounded-[12px] p-4">
                          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                            <span className="font-semibold">Answer Key Pending Verification:</span>{' '}
                            This question is from the authentic {selectedPaper?.year} paper, but an
                            official NTA final answer key has not been verified yet. Correct answer
                            and explanation will appear once verified by Admin/Faculty.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* In-App PDF Viewer Modal (Preserved Intact) */}
      {pdfModalPaper && isSafePdfHref(pdfModalPaper.pdfUrl) && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="bg-surface border border-line rounded-[20px] w-full max-w-5xl h-[86vh] flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-line flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-ink-muted">Original Question Paper PDF</p>
                <h3 className="font-display text-base font-bold text-ink truncate">
                  {pdfModalPaper.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfModalPaper.pdfUrl}
                  download={
                    pdfModalPaper.pdfFileName || `aiapget-${pdfModalPaper.year}-homoeopathy.pdf`
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[10px]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setPdfModalPaper(null)}
                  className="p-2 text-ink-secondary hover:text-ink bg-subtle rounded-[10px] cursor-pointer"
                  aria-label="Close PDF viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={pdfModalPaper.pdfUrl}
              title={pdfModalPaper.title}
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}
