import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookCheck,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  CircleX,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Layers,
  ListChecks,
  PenTool,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  UNIVERSITY_PYQ_SOLUTIONS,
  type SubjectiveQuestionType,
  type UniversityPyqEssayEntry,
  type UniversityPyqMcqEntry,
  type UniversityPyqSolutionRecord,
} from '../data/verifiedUniversityPapers';
import {
  BHMS_SUBJECTS,
  getEffectiveAcademicStatus,
  type BhmsProfYear,
  type UniversityExamType,
  type UniversityPyqPaper,
} from '../types/academy';
import {
  FINAL_BHMS_SUBJECTS,
  FINAL_BHMS_TOTAL_PAPERS,
  FINAL_BHMS_TOTAL_QUESTIONS,
} from '../data/finalBhmsPyq';
import {
  THIRD_BHMS_SURGERY_PYQS,
  THIRD_BHMS_SURGERY_YEARS,
} from '../data/thirdBhmsSurgeryPyq';
import {
  THIRD_BHMS_ORGANON_PAPERS,
  THIRD_BHMS_ORGANON_PYQS,
} from '../data/thirdBhmsOrganonPyq';
import { FinalBhmsPyqSection } from './FinalBhmsPyqSection';
import { ThirdBhmsSurgeryPyqSection } from './ThirdBhmsSurgeryPyqSection';
import { ThirdBhmsOrganonPyqSection } from './ThirdBhmsOrganonPyqSection';

type ActivePyqBranch = 'mcqs' | 'subjective' | 'papers';
type SubjectiveTypeFilter = 'all' | 'saq_5' | 'laq_10' | 'short_note_diff';

const PROF_YEAR_CARDS: Array<{
  id: BhmsProfYear;
  label: string;
  shortLabel: string;
  subtitle: string;
}> = [
  {
    id: 'first_prof',
    label: 'First BHMS',
    shortLabel: '1st BHMS',
    subtitle: 'Anatomy, Physiology, Pharmacy, Organon I & HMM I',
  },
  {
    id: 'second_prof',
    label: 'Second BHMS',
    shortLabel: '2nd BHMS',
    subtitle: 'Pathology, FMT, Organon II & Materia Medica II',
  },
  {
    id: 'third_prof',
    label: 'Third BHMS',
    shortLabel: '3rd BHMS',
    subtitle: 'Surgery, Obs & Gynae, Community Med, Pharmacology & Core',
  },
  {
    id: 'final_prof',
    label: 'Fourth (Final) BHMS',
    shortLabel: '4th / Final BHMS',
    subtitle: 'SPM (Community Medicine), Practice of Medicine, Repertory, Organon IV & HMM IV',
  },
];

const PYQ_SUBJECT_TAB_LABELS: Record<string, string> = {
  'HomUG-AN': 'Human Anatomy',
  'HomUG-PHY': 'Physiology & Biochemistry',
  'HomUG-HP': 'Homoeopathic Pharmacy',
  'HomUG-OM-I': 'Organon of Medicine I',
  'HomUG-HMM-I': 'Materia Medica I',
  'HomUG-PAT': 'Pathology & Microbiology',
  'HomUG-FMT': 'Forensic Medicine & Toxicology',
  'HomUG-OM-II': 'Organon of Medicine II',
  'HomUG-HMM-II': 'Materia Medica II',
};

function isSafePdfHref(url: string): boolean {
  if (!url) return false;
  if (url.startsWith('/papers/university/')) return true;
  if (url.startsWith('/assets/aistudio/') && url.toLowerCase().endsWith('.pdf')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return 'PDF';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getQuestionTypeLabel(
  item: UniversityPyqEssayEntry,
  section: 'B' | 'C'
): { label: string; category: SubjectiveQuestionType } {
  if (item.questionType) {
    const map: Record<SubjectiveQuestionType, string> = {
      short_answer: 'Short Answer',
      long_answer: 'Long Answer',
      short_note: 'Short Notes',
      differentiate: 'Differentiate',
      definition: 'Definition & Short Answer',
      case_based: 'Case-Based',
    };
    return { label: map[item.questionType], category: item.questionType };
  }
  const lower = item.question.toLowerCase();
  if (lower.includes('differentiate') || lower.includes('compare and contrast')) {
    return { label: 'Differentiate', category: 'differentiate' };
  }
  if (lower.includes('short note')) {
    return { label: 'Short Notes', category: 'short_note' };
  }
  if (section === 'C' || item.marks >= 10) {
    return { label: 'Long Answer', category: 'long_answer' };
  }
  return { label: 'Short Answer', category: 'short_answer' };
}

interface ExtractedMcqItem {
  uid: string;
  paper: UniversityPyqPaper;
  solution: UniversityPyqSolutionRecord;
  entry: UniversityPyqMcqEntry;
}

interface ExtractedSubjectiveItem {
  uid: string;
  paper: UniversityPyqPaper;
  solution: UniversityPyqSolutionRecord;
  section: 'B' | 'C';
  sectionHeading: string;
  entry: UniversityPyqEssayEntry;
  typeLabel: string;
  typeCategory: SubjectiveQuestionType;
}

export function UniversityPyqView() {
  const {
    profile,
    isAdmin,
    isFacultyOrAdmin,
    universityPyqPapers,
    catalogLoading,
    setActiveView,
  } = useAcademy();

  const initialProfYear = useMemo<BhmsProfYear>(() => {
    if (profile) {
      const status = getEffectiveAcademicStatus(profile);
      if (
        status === 'first_prof' ||
        status === 'second_prof' ||
        status === 'third_prof' ||
        status === 'final_prof'
      ) {
        return status;
      }
    }
    return 'first_prof';
  }, [profile]);

  const [selectedProfYear, setSelectedProfYear] = useState<BhmsProfYear>(initialProfYear);
  const [thirdProfSubject, setThirdProfSubject] = useState<'organon' | 'surgery'>('organon');
  const [activeBranch, setActiveBranch] = useState<ActivePyqBranch>('subjective');
  const [universityFilter, setUniversityFilter] = useState<string>('all');
  const [examYearFilter, setExamYearFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [paperFilter, setPaperFilter] = useState<string>('all');
  const [examTypeFilter, setExamTypeFilter] = useState<UniversityExamType | 'all'>('all');
  const [subjectiveTypeFilter, setSubjectiveTypeFilter] = useState<SubjectiveTypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [browseMode, setBrowseMode] = useState<'hierarchy' | 'yearwise'>('hierarchy');

  // Branch A (MCQs) interactive practice state
  const [selectedMcqChoices, setSelectedMcqChoices] = useState<
    Record<string, 'a' | 'b' | 'c' | 'd'>
  >({});
  const [revealAllMcqs, setRevealAllMcqs] = useState(false);

  // Branch B (Subjective) model answer visibility state (collapsed by default so students read the question first)
  const [openModelAnswers, setOpenModelAnswers] = useState<Record<string, boolean>>({});

  // Modals
  const [viewerPaper, setViewerPaper] = useState<UniversityPyqPaper | null>(null);
  const [studyModalState, setStudyModalState] = useState<{
    paper: UniversityPyqPaper;
    solution: UniversityPyqSolutionRecord;
    initialTab: 'verbatim' | 'answers' | 'scans';
  } | null>(null);

  useEffect(() => {
    setSelectedProfYear(initialProfYear);
  }, [initialProfYear]);

  const handleSelectProfYear = (year: BhmsProfYear) => {
    setSelectedProfYear(year);
    setUniversityFilter('all');
    setExamYearFilter('all');
    setSubjectFilter('all');
    setPaperFilter('all');
    setExamTypeFilter('all');
    setSubjectiveTypeFilter('all');
    setSearchQuery('');
  };

  // Counts per Professional Year (papers, MCQs, subjective questions)
  const statsByProfYear = useMemo(() => {
    const stats: Record<
      BhmsProfYear,
      { papers: number; mcqs: number; subjective: number }
    > = {
      first_prof: { papers: 0, mcqs: 0, subjective: 0 },
      second_prof: { papers: 0, mcqs: 0, subjective: 0 },
      third_prof: { papers: 0, mcqs: 0, subjective: 0 },
      final_prof: { papers: 0, mcqs: 0, subjective: 0 },
    };
    for (const paper of universityPyqPapers) {
      if (paper.profYear in stats) {
        stats[paper.profYear].papers += 1;
        const sol = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
        if (sol) {
          stats[paper.profYear].mcqs += sol.sectionA.questions.length;
          stats[paper.profYear].subjective +=
            sol.sectionB.questions.length + sol.sectionC.questions.length;
        }
      }
    }
    return stats;
  }, [universityPyqPapers]);

  const profYearSubjects = useMemo(
    () => BHMS_SUBJECTS.filter((s) => s.profYear === selectedProfYear),
    [selectedProfYear]
  );

  const papersInSelectedProfYear = useMemo(
    () => universityPyqPapers.filter((p) => p.profYear === selectedProfYear),
    [universityPyqPapers, selectedProfYear]
  );

  const subjectTabsForSelectedYear = useMemo(() => {
    const countsByCode = new Map<
      string,
      { papers: number; mcqs: number; subjective: number; totalQuestions: number }
    >();
    for (const paper of papersInSelectedProfYear) {
      const current = countsByCode.get(paper.subjectCode) || {
        papers: 0,
        mcqs: 0,
        subjective: 0,
        totalQuestions: 0,
      };
      current.papers += 1;
      const sol = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
      if (sol) {
        const mcqs = sol.sectionA.questions.length;
        const subjective = sol.sectionB.questions.length + sol.sectionC.questions.length;
        current.mcqs += mcqs;
        current.subjective += subjective;
        current.totalQuestions += mcqs + subjective;
      }
      countsByCode.set(paper.subjectCode, current);
    }

    return profYearSubjects
      .filter((s) => s.code !== 'HomUG-R-I' || countsByCode.has(s.code))
      .map((s) => {
        const counts = countsByCode.get(s.code) || {
          papers: 0,
          mcqs: 0,
          subjective: 0,
          totalQuestions: 0,
        };
        return {
          code: s.code,
          label: PYQ_SUBJECT_TAB_LABELS[s.code] || s.shortName || s.name,
          fullName: s.name,
          ...counts,
        };
      });
  }, [profYearSubjects, papersInSelectedProfYear]);

  const activeSubjectTab = useMemo(
    () =>
      subjectFilter === 'all'
        ? null
        : subjectTabsForSelectedYear.find((s) => s.code === subjectFilter) || null,
    [subjectFilter, subjectTabsForSelectedYear]
  );

  const availableUniversities = useMemo(() => {
    const set = new Set<string>();
    for (const p of papersInSelectedProfYear) {
      if (p.universityName.trim()) set.add(p.universityName.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [papersInSelectedProfYear]);

  const availableExamYears = useMemo(() => {
    const set = new Set<number>();
    for (const p of papersInSelectedProfYear) {
      if (universityFilter !== 'all' && p.universityName !== universityFilter) continue;
      set.add(p.examYear);
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [papersInSelectedProfYear, universityFilter]);

  const availablePapersForFilter = useMemo(() => {
    return papersInSelectedProfYear.filter((p) => {
      if (universityFilter !== 'all' && p.universityName !== universityFilter) return false;
      if (examYearFilter !== 'all' && String(p.examYear) !== examYearFilter) return false;
      if (subjectFilter !== 'all' && p.subjectCode !== subjectFilter) return false;
      return true;
    });
  }, [papersInSelectedProfYear, universityFilter, examYearFilter, subjectFilter]);

  // Base paper-level filtering (used by all 3 branches)
  const papersMatchingFacetFilters = useMemo(() => {
    return papersInSelectedProfYear.filter((p) => {
      if (universityFilter !== 'all' && p.universityName !== universityFilter) return false;
      if (examYearFilter !== 'all' && String(p.examYear) !== examYearFilter) return false;
      if (subjectFilter !== 'all' && p.subjectCode !== subjectFilter) return false;
      if (paperFilter !== 'all' && p.id !== paperFilter) return false;
      if (examTypeFilter !== 'all' && p.examType !== examTypeFilter) return false;
      return true;
    });
  }, [
    papersInSelectedProfYear,
    universityFilter,
    examYearFilter,
    subjectFilter,
    paperFilter,
    examTypeFilter,
  ]);

  // Branch C: Filtered papers (including search query)
  const filteredPapers = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    if (!term) return papersMatchingFacetFilters;
    return papersMatchingFacetFilters.filter((p) => {
      const haystack = [
        p.title,
        p.subjectName,
        p.subjectCode,
        p.universityName,
        String(p.examYear),
        p.examType,
        p.examSession || '',
        p.paperNumber,
        p.notes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [papersMatchingFacetFilters, searchQuery]);

  // Branch A: Strictly MCQs ONLY (never mixed with subjective questions)
  const filteredMcqs = useMemo<ExtractedMcqItem[]>(() => {
    const term = searchQuery.trim().toLowerCase();
    const list: ExtractedMcqItem[] = [];
    for (const paper of papersMatchingFacetFilters) {
      const solution = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
      if (!solution) continue;
      for (const entry of solution.sectionA.questions) {
        if (term) {
          const hay = [
            entry.question,
            ...entry.options.map((o) => o.text),
            entry.correctAnswer,
            entry.explanation,
            paper.subjectName,
            paper.paperNumber,
            String(paper.examYear),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(term)) continue;
        }
        list.push({
          uid: `${paper.id}__mcq_${entry.number}`,
          paper,
          solution,
          entry,
        });
      }
    }
    return list;
  }, [papersMatchingFacetFilters, searchQuery]);

  const mcqGroupsByPaper = useMemo(() => {
    const map = new Map<
      string,
      {
        paper: UniversityPyqPaper;
        solution: UniversityPyqSolutionRecord;
        items: ExtractedMcqItem[];
      }
    >();
    for (const item of filteredMcqs) {
      const existing = map.get(item.paper.id);
      if (existing) {
        existing.items.push(item);
      } else {
        map.set(item.paper.id, {
          paper: item.paper,
          solution: item.solution,
          items: [item],
        });
      }
    }
    return Array.from(map.values());
  }, [filteredMcqs]);

  // Branch A practice stats
  const mcqPracticeStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const item of filteredMcqs) {
      const chosen = selectedMcqChoices[item.uid];
      if (chosen) {
        attempted += 1;
        if (chosen === item.entry.correctOption) {
          correct += 1;
        }
      }
    }
    return {
      total: filteredMcqs.length,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  }, [filteredMcqs, selectedMcqChoices]);

  // Branch B: Strictly Subjective Questions ONLY (never mixed with MCQs)
  const filteredSubjective = useMemo<ExtractedSubjectiveItem[]>(() => {
    const term = searchQuery.trim().toLowerCase();
    const list: ExtractedSubjectiveItem[] = [];
    for (const paper of papersMatchingFacetFilters) {
      const solution = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
      if (!solution) continue;

      const pushSection = (section: 'B' | 'C', entries: UniversityPyqEssayEntry[], heading: string) => {
        for (const entry of entries) {
          const { label, category } = getQuestionTypeLabel(entry, section);

          if (subjectiveTypeFilter === 'saq_5' && !(section === 'B' || entry.marks <= 5)) continue;
          if (subjectiveTypeFilter === 'laq_10' && !(section === 'C' || entry.marks >= 10)) continue;
          if (
            subjectiveTypeFilter === 'short_note_diff' &&
            category !== 'short_note' &&
            category !== 'differentiate' &&
            category !== 'definition'
          ) {
            continue;
          }

          if (term) {
            const hay = [
              entry.question,
              ...(entry.subLines || []),
              paper.subjectName,
              paper.paperNumber,
              String(paper.examYear),
              label,
              ...entry.answerSections.map((s) => s.heading),
            ]
              .join(' ')
              .toLowerCase();
            if (!hay.includes(term)) continue;
          }

          list.push({
            uid: `${paper.id}__subj_${section}_${entry.number}`,
            paper,
            solution,
            section,
            sectionHeading: heading,
            entry,
            typeLabel: label,
            typeCategory: category,
          });
        }
      };

      pushSection(
        'B',
        solution.sectionB.questions,
        solution.sectionB.subheading
          ? `${solution.sectionB.heading} — ${solution.sectionB.subheading}`
          : solution.sectionB.heading
      );
      pushSection(
        'C',
        solution.sectionC.questions,
        solution.sectionC.subheading
          ? `${solution.sectionC.heading} — ${solution.sectionC.subheading}`
          : solution.sectionC.heading
      );
    }
    return list;
  }, [papersMatchingFacetFilters, subjectiveTypeFilter, searchQuery]);

  const subjectiveGroupsByPaper = useMemo(() => {
    const map = new Map<
      string,
      {
        paper: UniversityPyqPaper;
        solution: UniversityPyqSolutionRecord;
        sectionB: ExtractedSubjectiveItem[];
        sectionC: ExtractedSubjectiveItem[];
      }
    >();
    for (const item of filteredSubjective) {
      let group = map.get(item.paper.id);
      if (!group) {
        group = {
          paper: item.paper,
          solution: item.solution,
          sectionB: [],
          sectionC: [],
        };
        map.set(item.paper.id, group);
      }
      if (item.section === 'B') group.sectionB.push(item);
      else group.sectionC.push(item);
    }
    return Array.from(map.values());
  }, [filteredSubjective]);

  // Hierarchy grouping for Original Papers PDF Archive
  const hierarchyGroups = useMemo(() => {
    const uniMap = new Map<
      string,
      Map<number, Map<string, { subjectCode: string; subjectName: string; papers: UniversityPyqPaper[] }>>
    >();

    for (const paper of filteredPapers) {
      if (!uniMap.has(paper.universityName)) {
        uniMap.set(paper.universityName, new Map());
      }
      const yearMap = uniMap.get(paper.universityName)!;
      if (!yearMap.has(paper.examYear)) {
        yearMap.set(paper.examYear, new Map());
      }
      const subjMap = yearMap.get(paper.examYear)!;
      const subjKey = `${paper.subjectCode}__${paper.subjectName}`;
      if (!subjMap.has(subjKey)) {
        subjMap.set(subjKey, {
          subjectCode: paper.subjectCode,
          subjectName: paper.subjectName,
          papers: [],
        });
      }
      subjMap.get(subjKey)!.papers.push(paper);
    }

    return Array.from(uniMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([universityName, yearMap]) => ({
        universityName,
        years: Array.from(yearMap.entries())
          .sort(([a], [b]) => b - a)
          .map(([examYear, subjMap]) => ({
            examYear,
            subjects: Array.from(subjMap.values()).sort((a, b) =>
              a.subjectName.localeCompare(b.subjectName)
            ),
          })),
      }));
  }, [filteredPapers]);

  const yearWiseGroups = useMemo(() => {
    const map = new Map<number, UniversityPyqPaper[]>();
    for (const paper of filteredPapers) {
      const list = map.get(paper.examYear) || [];
      list.push(paper);
      map.set(paper.examYear, list);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => b - a)
      .map(([examYear, papers]) => ({ examYear, papers }));
  }, [filteredPapers]);

  const activeProfMeta =
    PROF_YEAR_CARDS.find((c) => c.id === selectedProfYear) || PROF_YEAR_CARDS[0];
  const activeProfStats = statsByProfYear[selectedProfYear];

  const hasActiveFilters =
    universityFilter !== 'all' ||
    examYearFilter !== 'all' ||
    subjectFilter !== 'all' ||
    paperFilter !== 'all' ||
    examTypeFilter !== 'all' ||
    subjectiveTypeFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const clearFilters = () => {
    setUniversityFilter('all');
    setExamYearFilter('all');
    setSubjectFilter('all');
    setPaperFilter('all');
    setExamTypeFilter('all');
    setSubjectiveTypeFilter('all');
    setSearchQuery('');
  };

  const toggleModelAnswer = (uid: string) => {
    setOpenModelAnswers((prev) => ({ ...prev, [uid]: !prev[uid] }));
  };

  const expandAllVisibleSubjective = () => {
    const next: Record<string, boolean> = { ...openModelAnswers };
    for (const item of filteredSubjective) {
      next[item.uid] = true;
    }
    setOpenModelAnswers(next);
  };

  const collapseAllVisibleSubjective = () => {
    const next: Record<string, boolean> = { ...openModelAnswers };
    for (const item of filteredSubjective) {
      next[item.uid] = false;
    }
    setOpenModelAnswers(next);
  };

  const openPaperInBranch = (paper: UniversityPyqPaper, branch: 'mcqs' | 'subjective') => {
    setSubjectFilter(paper.subjectCode);
    setPaperFilter(paper.id);
    setActiveBranch(branch);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand-ink">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-soft border border-line font-semibold">
              <GraduationCap className="w-3.5 h-3.5" />
              BHMS University Examinations
            </span>
            <span className="text-ink-muted">·</span>
            <span className="text-ink-secondary">
              {selectedProfYear === 'third_prof' || selectedProfYear === 'final_prof'
                ? 'Original University Questions & Exam-Oriented Model Answers'
                : 'Two-Branch PYQ System (MCQs · Subjective · Original Papers)'}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink tracking-tight">
            University Examination PYQs
          </h1>
          <p className="text-sm text-ink-secondary max-w-2xl leading-relaxed">
            {selectedProfYear === 'third_prof' || selectedProfYear === 'final_prof' ? (
              <>
                Study original BHMS university examination questions organised year-wise and
                subject/topic-wise with structured, academically verified{' '}
                <strong className="text-ink font-semibold">Model Answers</strong>, search, and
                bookmarks.
              </>
            ) : (
              <>
                Study original BHMS university papers in two dedicated branches — interactive{' '}
                <strong className="text-ink font-semibold">MCQs</strong> and exam-oriented{' '}
                <strong className="text-ink font-semibold">Subjective Model Answers</strong>.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isFacultyOrAdmin && (
            <button
              type="button"
              onClick={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold cursor-pointer transition-colors shadow-xs"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload / Manage University PYQs
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveView('aiapget-pyq')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-line text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer transition-colors"
          >
            Looking for AIAPGET PYQs?
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step 1: Scalable BHMS Professional Year Selector (1st – Final BHMS) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {PROF_YEAR_CARDS.map((card) => {
          const active = selectedProfYear === card.id;
          const st = statsByProfYear[card.id];
          const isThirdProf = card.id === 'third_prof';
          const isFinalProf = card.id === 'final_prof';
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleSelectProfYear(card.id)}
              className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                active
                  ? 'bg-brand text-white border-brand shadow-[0_12px_26px_-14px_rgba(21,67,43,0.55)]'
                  : 'bg-surface hover:bg-subtle/80 text-ink border-line hover:border-brand/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-display text-base font-bold">{card.label}</span>
                <span
                  className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full tabular-nums ${
                    active
                      ? 'bg-white/15 text-[#EBF07A]'
                      : 'bg-subtle text-ink-secondary border border-line'
                  }`}
                >
                  {isFinalProf
                    ? `${FINAL_BHMS_SUBJECTS.length} Subjects · ${FINAL_BHMS_TOTAL_PAPERS} Papers`
                    : isThirdProf
                      ? `2 Subjects · ${THIRD_BHMS_ORGANON_PAPERS.length + THIRD_BHMS_SURGERY_YEARS.length} Papers`
                      : card.id === 'first_prof'
                        ? `5 Subjects · ${st.papers} ${st.papers === 1 ? 'Paper' : 'Papers'}`
                        : st.papers > 0
                          ? `4 Subjects · ${st.papers} ${st.papers === 1 ? 'Paper' : 'Papers'}`
                          : '4 Subjects'}
                </span>
              </div>
              <p
                className={`text-[11.5px] leading-snug line-clamp-2 ${
                  active ? 'text-white/80' : 'text-ink-muted'
                }`}
              >
                {card.subtitle}
              </p>
              {isFinalProf ? (
                <div
                  className={`mt-2.5 pt-2 border-t flex items-center gap-3 text-[10.5px] font-mono tabular-nums ${
                    active ? 'border-white/15 text-white/90' : 'border-line text-ink-secondary'
                  }`}
                >
                  <span>{FINAL_BHMS_TOTAL_QUESTIONS} Solved PYQs</span>
                  <span>·</span>
                  <span>2010–2019</span>
                </div>
              ) : isThirdProf ? (
                <div
                  className={`mt-2.5 pt-2 border-t flex items-center gap-3 text-[10.5px] font-mono tabular-nums ${
                    active ? 'border-white/15 text-white/90' : 'border-line text-ink-secondary'
                  }`}
                >
                  <span>
                    {THIRD_BHMS_ORGANON_PYQS.length + THIRD_BHMS_SURGERY_PYQS.length} Solved PYQs
                  </span>
                  <span>·</span>
                  <span>Organon &amp; Surgery</span>
                </div>
              ) : st.mcqs > 0 || st.subjective > 0 ? (
                <div
                  className={`mt-2.5 pt-2 border-t flex items-center gap-3 text-[10.5px] font-mono tabular-nums ${
                    active ? 'border-white/15 text-white/90' : 'border-line text-ink-secondary'
                  }`}
                >
                  <span>{st.mcqs} MCQs</span>
                  <span>·</span>
                  <span>{st.subjective} Subjective</span>
                </div>
              ) : (
                <div
                  className={`mt-2.5 pt-2 border-t flex items-center gap-2 text-[10.5px] font-mono ${
                    active ? 'border-white/15 text-white/90' : 'border-line text-ink-secondary'
                  }`}
                >
                  <span>Pathology · FMT · Organon · HMM</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedProfYear === 'final_prof' ? (
        <FinalBhmsPyqSection />
      ) : selectedProfYear === 'third_prof' ? (
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Select 3rd BHMS PYQ subject"
            className="flex flex-wrap items-center gap-2.5 bg-white dark:bg-[#0B1524] border border-[#DCE4EE] dark:border-[#1B2D47] rounded-xl p-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={thirdProfSubject === 'organon'}
              onClick={() => setThirdProfSubject('organon')}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                thirdProfSubject === 'organon'
                  ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                  : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744]'
              }`}
            >
              Organon of Medicine &amp; Homoeopathic Philosophy{' '}
              <span
                className={`ml-1 tabular-nums ${
                  thirdProfSubject === 'organon' ? 'text-[#E5C57B]' : 'text-[#667D99]'
                }`}
              >
                ({THIRD_BHMS_ORGANON_PYQS.length} Qs · 2010–2022)
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={thirdProfSubject === 'surgery'}
              onClick={() => setThirdProfSubject('surgery')}
              className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                thirdProfSubject === 'surgery'
                  ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                  : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744]'
              }`}
            >
              Surgery{' '}
              <span
                className={`ml-1 tabular-nums ${
                  thirdProfSubject === 'surgery' ? 'text-[#E5C57B]' : 'text-[#667D99]'
                }`}
              >
                ({THIRD_BHMS_SURGERY_PYQS.length} Qs · 2014–2021)
              </span>
            </button>
          </div>
          {thirdProfSubject === 'organon' ? (
            <ThirdBhmsOrganonPyqSection />
          ) : (
            <ThirdBhmsSurgeryPyqSection />
          )}
        </div>
      ) : (
        <>
          {/* Clickable Subject Selector Tabs (matching 3rd & 4th BHMS UX) */}
          <div
            role="tablist"
            aria-label={`Select ${activeProfMeta.label} PYQ subject`}
            className="flex flex-wrap items-center gap-2 bg-white dark:bg-[#0B1524] border border-[#DCE4EE] dark:border-[#1B2D47] rounded-xl p-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subjectFilter === 'all'}
              onClick={() => {
                setSubjectFilter('all');
                setPaperFilter('all');
              }}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                subjectFilter === 'all'
                  ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                  : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
              }`}
            >
              All Subjects{' '}
              <span
                className={`ml-1 tabular-nums ${
                  subjectFilter === 'all'
                    ? 'text-[#E5C57B]'
                    : 'text-[#667D99] dark:text-[#869DBB]'
                }`}
              >
                (
                {activeProfStats.mcqs + activeProfStats.subjective > 0
                  ? `${activeProfStats.mcqs + activeProfStats.subjective} Qs · ${activeProfStats.papers} ${
                      activeProfStats.papers === 1 ? 'Paper' : 'Papers'
                    }`
                  : `${subjectTabsForSelectedYear.length} Subjects`}
                )
              </span>
            </button>

            {subjectTabsForSelectedYear.map((subj) => {
              const isSelected = subjectFilter === subj.code;
              return (
                <button
                  key={subj.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSubjectFilter(subj.code);
                    setPaperFilter('all');
                  }}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                      : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
                  }`}
                >
                  {subj.label}
                  {subj.totalQuestions > 0 ? (
                    <span
                      className={`ml-1.5 tabular-nums ${
                        isSelected
                          ? 'text-[#E5C57B]'
                          : 'text-[#667D99] dark:text-[#869DBB]'
                      }`}
                    >
                      ({subj.totalQuestions} Qs)
                    </span>
                  ) : subj.papers > 0 ? (
                    <span
                      className={`ml-1.5 tabular-nums ${
                        isSelected
                          ? 'text-[#E5C57B]'
                          : 'text-[#667D99] dark:text-[#869DBB]'
                      }`}
                    >
                      ({subj.papers} {subj.papers === 1 ? 'Paper' : 'Papers'})
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Step 2: Dedicated Two-Branch Switcher + Original Papers Archive */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setActiveBranch('mcqs')}
          className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
            activeBranch === 'mcqs'
              ? 'bg-[#103D30] text-white border-[#C5A45D] shadow-[0_14px_28px_-14px_rgba(16,61,48,0.55)]'
              : 'bg-surface hover:bg-subtle border-line text-ink hover:border-brand/40'
          }`}
        >
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              activeBranch === 'mcqs'
                ? 'bg-[#C5A45D]/20 text-[#E7D099] border border-[#C5A45D]/40'
                : 'bg-brand-soft text-brand-ink border border-line'
            }`}
          >
            <ListChecks className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${
                  activeBranch === 'mcqs' ? 'text-[#E7D099]' : 'text-brand-ink'
                }`}
              >
                Branch A
              </span>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  activeBranch === 'mcqs'
                    ? 'bg-white/15 text-white'
                    : 'bg-subtle text-ink-secondary border border-line'
                }`}
              >
                {activeProfStats.mcqs} MCQs
              </span>
            </div>
            <p className="font-serif text-base font-bold mt-0.5">MCQs Practice Bank</p>
            <p
              className={`text-[11.5px] leading-snug mt-0.5 ${
                activeBranch === 'mcqs' ? 'text-white/80' : 'text-ink-muted'
              }`}
            >
              Section-A objective questions extracted verbatim with interactive check &amp;
              explanations.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveBranch('subjective')}
          className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
            activeBranch === 'subjective'
              ? 'bg-[#103D30] text-white border-[#C5A45D] shadow-[0_14px_28px_-14px_rgba(16,61,48,0.55)]'
              : 'bg-surface hover:bg-subtle border-line text-ink hover:border-brand/40'
          }`}
        >
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              activeBranch === 'subjective'
                ? 'bg-[#C5A45D]/20 text-[#E7D099] border border-[#C5A45D]/40'
                : 'bg-brand-soft text-brand-ink border border-line'
            }`}
          >
            <PenTool className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${
                  activeBranch === 'subjective' ? 'text-[#E7D099]' : 'text-brand-ink'
                }`}
              >
                Branch B
              </span>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  activeBranch === 'subjective'
                    ? 'bg-white/15 text-white'
                    : 'bg-subtle text-ink-secondary border border-line'
                }`}
              >
                {activeProfStats.subjective} Questions
              </span>
            </div>
            <p className="font-serif text-base font-bold mt-0.5">Subjective Questions</p>
            <p
              className={`text-[11.5px] leading-snug mt-0.5 ${
                activeBranch === 'subjective' ? 'text-white/80' : 'text-ink-muted'
              }`}
            >
              All Short (5m) &amp; Long (10m) questions with structured exam-oriented model answers.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveBranch('papers')}
          className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
            activeBranch === 'papers'
              ? 'bg-[#103D30] text-white border-[#C5A45D] shadow-[0_14px_28px_-14px_rgba(16,61,48,0.55)]'
              : 'bg-surface hover:bg-subtle border-line text-ink hover:border-brand/40'
          }`}
        >
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              activeBranch === 'papers'
                ? 'bg-[#C5A45D]/20 text-[#E7D099] border border-[#C5A45D]/40'
                : 'bg-brand-soft text-brand-ink border border-line'
            }`}
          >
            <FileText className="w-5 h-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-semibold ${
                  activeBranch === 'papers' ? 'text-[#E7D099]' : 'text-brand-ink'
                }`}
              >
                Original PDFs
              </span>
              <span
                className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  activeBranch === 'papers'
                    ? 'bg-white/15 text-white'
                    : 'bg-subtle text-ink-secondary border border-line'
                }`}
              >
                {activeProfStats.papers} PDFs
              </span>
            </div>
            <p className="font-serif text-base font-bold mt-0.5">Original Paper Archive</p>
            <p
              className={`text-[11.5px] leading-snug mt-0.5 ${
                activeBranch === 'papers' ? 'text-white/80' : 'text-ink-muted'
              }`}
            >
              Download unmodified university PDFs, view original scans &amp; full metadata.
            </p>
          </div>
        </button>
      </div>

      {/* Hierarchy Breadcrumb Trail */}
      <nav
        aria-label="University PYQ Hierarchy"
        className="flex flex-wrap items-center gap-1.5 text-xs bg-subtle/80 border border-line rounded-xl px-4 py-2.5 text-ink-secondary"
      >
        <span className="font-semibold text-ink">BHMS</span>
        <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
        <span className="font-semibold text-brand-ink">{activeProfMeta.label}</span>
        <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
        <span className="font-semibold text-ink">
          {activeBranch === 'mcqs'
            ? 'Branch A: MCQs'
            : activeBranch === 'subjective'
              ? 'Branch B: Subjective Questions'
              : 'Original Question Paper PDFs'}
        </span>
        {subjectFilter !== 'all' && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
            <span className="font-medium text-ink">
              {profYearSubjects.find((s) => s.code === subjectFilter)?.shortName || subjectFilter}
            </span>
          </>
        )}
        {examYearFilter !== 'all' && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
            <span className="font-mono font-medium text-ink">{examYearFilter}</span>
          </>
        )}
        <span className="ml-auto font-mono text-[11px] text-ink-muted tabular-nums">
          {activeBranch === 'mcqs'
            ? `${filteredMcqs.length} MCQs shown`
            : activeBranch === 'subjective'
              ? `${filteredSubjective.length} subjective questions shown`
              : `${filteredPapers.length} ${filteredPapers.length === 1 ? 'paper' : 'papers'} shown`}
        </span>
      </nav>

      {/* Step 3: Unified Search & Multi-Facet Filter Bar */}
      <div className="bg-surface border border-line rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeBranch === 'mcqs'
                  ? `Search ${activeProfMeta.label} MCQs by topic, keyword, or option...`
                  : activeBranch === 'subjective'
                    ? `Search ${activeProfMeta.label} subjective questions (e.g. Rotator cuff, Bile, Vital force, Trituration)...`
                    : `Search ${activeProfMeta.label} papers by subject, university, or year...`
              }
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-subtle text-ink placeholder:text-ink-muted border border-line rounded-xl focus:outline-none focus:border-brand transition-colors"
            />
          </div>

          {activeBranch === 'papers' && (
            <div className="flex items-center gap-1 p-1 bg-subtle border border-line rounded-xl self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setBrowseMode('hierarchy')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  browseMode === 'hierarchy'
                    ? 'bg-surface text-brand-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                University Hierarchy
              </button>
              <button
                type="button"
                onClick={() => setBrowseMode('yearwise')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  browseMode === 'yearwise'
                    ? 'bg-surface text-brand-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                Year-Wise View
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-muted mb-1">
              Subject ({activeProfMeta.shortLabel})
            </label>
            <select
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setPaperFilter('all');
              }}
              className="w-full px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
            >
              <option value="all">All {activeProfMeta.shortLabel} Subjects</option>
              {profYearSubjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.officialCode || s.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-ink-muted mb-1">
              Examination Year
            </label>
            <select
              value={examYearFilter}
              onChange={(e) => {
                setExamYearFilter(e.target.value);
                setPaperFilter('all');
              }}
              className="w-full px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand font-mono"
            >
              <option value="all">All Years ({availableExamYears.length})</option>
              {availableExamYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-ink-muted mb-1">
              Question Paper
            </label>
            <select
              value={paperFilter}
              onChange={(e) => setPaperFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
            >
              <option value="all">
                All Uploaded Papers ({availablePapersForFilter.length})
              </option>
              {availablePapersForFilter.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.subjectName} — {p.paperNumber} ({p.examYear})
                </option>
              ))}
            </select>
          </div>

          {activeBranch === 'subjective' ? (
            <div>
              <label className="block text-[11px] font-mono text-ink-muted mb-1">
                Question Type
              </label>
              <select
                value={subjectiveTypeFilter}
                onChange={(e) => setSubjectiveTypeFilter(e.target.value as SubjectiveTypeFilter)}
                className="w-full px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                <option value="all">All Subjective (SAQ + LAQ)</option>
                <option value="saq_5">Short Answer Questions</option>
                <option value="laq_10">Long Answer Questions (10–20 Marks)</option>
                <option value="short_note_diff">Short Notes, Definitions &amp; Differentiate</option>
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-[11px] font-mono text-ink-muted mb-1">
                University
              </label>
              <select
                value={universityFilter}
                onChange={(e) => {
                  setUniversityFilter(e.target.value);
                  setExamYearFilter('all');
                  setPaperFilter('all');
                }}
                className="w-full px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                <option value="all">All Universities ({availableUniversities.length})</option>
                {availableUniversities.map((uni) => (
                  <option key={uni} value={uni}>
                    {uni}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-2 border-t border-line text-xs">
            <span className="text-ink-secondary">
              Filters applied in {activeProfMeta.label}.
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="text-brand-ink font-semibold hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* BRANCH A: MCQs PRACTICE BANK (STRICTLY MCQs ONLY)                     */}
      {/* ===================================================================== */}
      {activeBranch === 'mcqs' && (
        <div className="space-y-5">
          {/* Interactive MCQ Practice Status Bar */}
          {filteredMcqs.length > 0 && (
            <div className="bg-surface border border-line rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div>
                  <span className="text-ink-muted block text-[10.5px] font-mono uppercase">
                    MCQs Available
                  </span>
                  <span className="font-mono font-bold text-base text-ink tabular-nums">
                    {mcqPracticeStats.total}
                  </span>
                </div>
                <div className="h-7 w-px bg-line" />
                <div>
                  <span className="text-ink-muted block text-[10.5px] font-mono uppercase">
                    Attempted
                  </span>
                  <span className="font-mono font-bold text-base text-brand-ink tabular-nums">
                    {mcqPracticeStats.attempted} / {mcqPracticeStats.total}
                  </span>
                </div>
                <div className="h-7 w-px bg-line" />
                <div>
                  <span className="text-ink-muted block text-[10.5px] font-mono uppercase">
                    Score
                  </span>
                  <span className="font-mono font-bold text-base text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {mcqPracticeStats.correct} ({mcqPracticeStats.accuracy}%)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRevealAllMcqs((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                >
                  {revealAllMcqs ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      Hide All Answers
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      Reveal All Answers
                    </>
                  )}
                </button>
                {mcqPracticeStats.attempted > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedMcqChoices({})}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Practice
                  </button>
                )}
              </div>
            </div>
          )}

          {catalogLoading && universityPyqPapers.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-10 text-center text-sm text-ink-secondary">
              Loading verified university MCQs...
            </div>
          ) : mcqGroupsByPaper.length === 0 ? (
            <EmptyBranchState
              title={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `No uploaded MCQ papers for ${activeSubjectTab.label} (${activeProfMeta.label}) yet`
                    : `No uploaded MCQ papers for ${activeProfMeta.label} yet`
                  : 'No MCQs match your current filter'
              }
              description={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `${activeSubjectTab.fullName} MCQs will appear here as soon as original ${activeProfMeta.label} papers are added. Switch to First, Third, or Final BHMS to study verified PYQs now.`
                    : 'AYUSH Universe publishes only real extracted questions from uploaded original university papers. Select First, Third, or Final BHMS to explore verified papers.'
                  : 'Try resetting your subject, paper, or keyword filter to see all verified Section-A MCQs.'
              }
              hasActiveFilters={hasActiveFilters}
              onClearFilters={clearFilters}
              isFacultyOrAdmin={isFacultyOrAdmin}
              onUpload={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
              profLabel={activeProfMeta.label}
            />
          ) : (
            <div className="space-y-6">
              {mcqGroupsByPaper.map(({ paper, solution, items }) => (
                <section
                  key={paper.id}
                  className="bg-surface border border-line rounded-2xl overflow-hidden shadow-xs"
                >
                  {/* Paper Metadata Header with Download Original Question Paper CTA */}
                  <div className="px-5 py-4 bg-subtle/85 border-b border-line flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-bold px-2 py-0.5 rounded-full bg-brand text-white">
                          {paper.examYear}
                        </span>
                        <span className="font-mono font-semibold px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink border border-line">
                          {paper.paperNumber}
                        </span>
                        <span className="font-mono px-2 py-0.5 rounded-full bg-surface border border-line text-ink-secondary">
                          {items.length} {items.length === 1 ? 'MCQ' : 'MCQs'}
                        </span>
                        <span className="text-ink-muted">
                          Session: {paper.examSession || 'Not Specified'} · Exam Type:{' '}
                          {paper.examType}
                        </span>
                      </div>
                      <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                        {paper.subjectName}
                      </h2>
                      <p className="text-xs text-ink-secondary">{paper.universityName}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openPaperInBranch(paper, 'subjective')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                      >
                        <PenTool className="w-3.5 h-3.5 text-brand-ink" />
                        Subjective ({solution.sectionB.questions.length + solution.sectionC.questions.length})
                      </button>
                      {isSafePdfHref(paper.pdfUrl) && (
                        <a
                          href={paper.pdfUrl}
                          download={paper.pdfFileName}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download Original Question Paper
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Incomplete Paper Warning if Page 1 Missing */}
                  {paper.incompleteNotice && (
                    <div className="mx-5 mt-4 rounded-xl bg-amber-500/10 border border-amber-500/35 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <strong className="font-semibold">Incomplete Upload Notice:</strong>{' '}
                        {paper.incompleteNotice}
                      </p>
                    </div>
                  )}

                  {/* MCQ Cards */}
                  <div className="p-4 sm:p-5 space-y-4">
                    {items.map(({ uid, entry }) => {
                      const chosen = selectedMcqChoices[uid];
                      const showResult = Boolean(chosen) || revealAllMcqs;
                      const isCorrectChoice = chosen === entry.correctOption;

                      return (
                        <article
                          key={uid}
                          className="rounded-2xl bg-subtle/45 border border-line p-4 sm:p-5 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm sm:text-[15px] font-semibold text-ink leading-snug">
                              <span className="font-mono font-bold text-brand-ink mr-2">
                                Q.{entry.number}
                              </span>
                              {entry.question}
                            </p>
                            <span className="shrink-0 text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-full bg-surface border border-line text-ink-secondary">
                              1 Mark
                            </span>
                          </div>

                          {entry.needsVerificationNote && (
                            <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3 py-2 flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                              <span>
                                <strong className="font-semibold">Needs Verification:</strong>{' '}
                                {entry.needsVerificationNote}
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {entry.options.map((opt) => {
                              const isSelected = chosen === opt.key;
                              const isRight = opt.key === entry.correctOption;

                              let optionStyle =
                                'bg-surface hover:bg-elevated border-line text-ink hover:border-brand/50 cursor-pointer';
                              if (showResult) {
                                if (isRight) {
                                  optionStyle =
                                    'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold cursor-default';
                                } else if (isSelected && !isRight) {
                                  optionStyle =
                                    'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-950 dark:text-red-100 font-semibold cursor-default';
                                } else {
                                  optionStyle =
                                    'bg-surface/60 border-line text-ink-muted opacity-80 cursor-default';
                                }
                              }

                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  disabled={Boolean(chosen)}
                                  onClick={() => {
                                    if (chosen) return;
                                    setSelectedMcqChoices((prev) => ({
                                      ...prev,
                                      [uid]: opt.key,
                                    }));
                                  }}
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-[13px] flex items-start gap-2.5 transition-all ${optionStyle}`}
                                >
                                  <span className="font-mono font-bold uppercase shrink-0 mt-0.5">
                                    {opt.key}.
                                  </span>
                                  <span className="flex-1 leading-snug">{opt.text}</span>
                                  {showResult && isRight && (
                                    <CircleCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                  )}
                                  {showResult && isSelected && !isRight && (
                                    <CircleX className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {showResult ? (
                            <div className="pt-3 border-t border-line space-y-2 text-xs" aria-live="polite">
                              {chosen && (
                                <div
                                  className={`rounded-xl border px-3.5 py-2.5 flex items-center gap-2 font-semibold ${
                                    isCorrectChoice
                                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/70 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200'
                                      : 'bg-red-50 dark:bg-red-950/50 border-red-500/70 dark:border-red-600 text-red-900 dark:text-red-200'
                                  }`}
                                >
                                  {isCorrectChoice ? (
                                    <CircleCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                  ) : (
                                    <CircleX className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                                  )}
                                  <span>
                                    {isCorrectChoice
                                      ? 'Correct Answer!'
                                      : 'Incorrect Answer! Correct answer is highlighted in green.'}
                                  </span>
                                </div>
                              )}
                              {entry.explanation && entry.explanation.trim().length > 0 && (
                                <p className="text-ink leading-relaxed">{entry.explanation}</p>
                              )}
                              {entry.reference && entry.reference.trim().length > 0 && (
                                <p className="text-[11px] font-mono text-ink-muted">
                                  Reference: {entry.reference}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="flex items-center justify-between pt-1 text-[11px] text-ink-muted">
                              <span className="inline-flex items-center gap-1">
                                <HelpCircle className="w-3.5 h-3.5" />
                                Click an option above to check your answer
                              </span>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* BRANCH B: SUBJECTIVE QUESTIONS & MODEL ANSWERS (STRICTLY SUBJECTIVE)  */}
      {/* ===================================================================== */}
      {activeBranch === 'subjective' && (
        <div className="space-y-5">
          {/* AI-Prepared Model Answer Disclosure + Bulk Expand Controls */}
          <div className="bg-brand-soft border border-line rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
              <div className="text-xs text-ink leading-relaxed space-y-0.5">
                <p>
                  <strong className="font-semibold">
                    AI-Prepared Model Answer – Not Official University Answer:
                  </strong>{' '}
                  Every subjective question from the uploaded university papers is extracted
                  verbatim in its original sequence with exam-oriented model answers, headings,
                  comparison tables, and labelled schematic diagrams.
                </p>
              </div>
            </div>

            {filteredSubjective.length > 0 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={expandAllVisibleSubjective}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={collapseAllVisibleSubjective}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer transition-colors"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Collapse All
                </button>
              </div>
            )}
          </div>

          {catalogLoading && universityPyqPapers.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-10 text-center text-sm text-ink-secondary">
              Loading subjective university questions and model answers...
            </div>
          ) : subjectiveGroupsByPaper.length === 0 ? (
            <EmptyBranchState
              title={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `No uploaded subjective papers for ${activeSubjectTab.label} (${activeProfMeta.label}) yet`
                    : `No uploaded subjective papers for ${activeProfMeta.label} yet`
                  : 'No subjective questions match your current filter'
              }
              description={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `${activeSubjectTab.fullName} subjective PYQs and structured model answers will appear here once original ${activeProfMeta.label} papers are added.`
                    : 'AYUSH Universe displays only genuine subjective questions extracted from uploaded university papers. Switch to First, Third, or Final BHMS to study solved PYQs.'
                  : 'Try clearing your subject, paper, question type, or search filter.'
              }
              hasActiveFilters={hasActiveFilters}
              onClearFilters={clearFilters}
              isFacultyOrAdmin={isFacultyOrAdmin}
              onUpload={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
              profLabel={activeProfMeta.label}
            />
          ) : (
            <div className="space-y-6">
              {subjectiveGroupsByPaper.map(({ paper, solution, sectionB, sectionC }) => (
                <section
                  key={paper.id}
                  className="bg-surface border border-line rounded-2xl overflow-hidden shadow-xs"
                >
                  {/* Paper Metadata Header with Download Original Question Paper CTA */}
                  <div className="px-5 py-4 bg-subtle/85 border-b border-line flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-bold px-2 py-0.5 rounded-full bg-brand text-white">
                          {paper.examYear}
                        </span>
                        <span className="font-mono font-semibold px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink border border-line">
                          {paper.paperNumber}
                        </span>
                        <span className="font-mono px-2 py-0.5 rounded-full bg-surface border border-line text-ink-secondary">
                          {sectionB.length > 0
                            ? `${sectionB.length} SAQ (5m) · ${sectionC.length} LAQ (10m)`
                            : `${sectionC.length} Subjective Questions`}
                        </span>
                        <span className="text-ink-muted">
                          Session: {paper.examSession || 'Not Specified'} · Exam Type:{' '}
                          {paper.examType}
                        </span>
                      </div>
                      <h2 className="font-serif text-lg font-bold text-ink leading-snug">
                        {paper.subjectName}
                      </h2>
                      <p className="text-xs text-ink-secondary">{paper.universityName}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {solution.sectionA.questions.length > 0 && (
                        <button
                          type="button"
                          onClick={() => openPaperInBranch(paper, 'mcqs')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                        >
                          <ListChecks className="w-3.5 h-3.5 text-brand-ink" />
                          MCQs ({solution.sectionA.questions.length})
                        </button>
                      )}
                      {solution.originalPageImages.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setStudyModalState({ paper, solution, initialTab: 'scans' })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-brand-ink" />
                          Scans
                        </button>
                      )}
                      {isSafePdfHref(paper.pdfUrl) && (
                        <>
                          <button
                            type="button"
                            onClick={() => setViewerPaper(paper)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5 text-brand-ink" />
                            View PDF
                          </button>
                          <a
                            href={paper.pdfUrl}
                            download={paper.pdfFileName}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download Original Question Paper
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                  {paper.incompleteNotice && (
                    <div className="mx-5 mt-4 rounded-xl bg-amber-500/10 border border-amber-500/35 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
                      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <strong className="font-semibold">Incomplete Upload Notice:</strong>{' '}
                        {paper.incompleteNotice}
                      </p>
                    </div>
                  )}

                  <div className="p-4 sm:p-5 space-y-6">
                    {sectionB.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-line">
                          <div>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-ink">
                              Section B — Short Answer Questions
                            </h3>
                            <p className="text-xs text-ink-muted">
                              {solution.sectionB.instruction}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-subtle border border-line text-ink-secondary">
                            {sectionB.length} Questions · 5 Marks Each
                          </span>
                        </div>

                        <div className="space-y-3">
                          {sectionB.map((item) => (
                            <SubjectiveToggleCard
                              key={item.uid}
                              item={item}
                              isOpen={Boolean(openModelAnswers[item.uid])}
                              onToggle={() => toggleModelAnswer(item.uid)}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {sectionC.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-line">
                          <div>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-ink">
                              {sectionB.length > 0
                                ? 'Section C — Long Answer Questions'
                                : solution.sectionC.heading}
                            </h3>
                            <p className="text-xs text-ink-muted">
                              {solution.sectionC.instruction || solution.sectionC.subheading}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-subtle border border-line text-ink-secondary">
                            {sectionC.length} Questions · {sectionC[0]?.entry.marks ?? 10} Marks Each
                          </span>
                        </div>

                        <div className="space-y-3">
                          {sectionC.map((item) => (
                            <SubjectiveToggleCard
                              key={item.uid}
                              item={item}
                              isOpen={Boolean(openModelAnswers[item.uid])}
                              onToggle={() => toggleModelAnswer(item.uid)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* ORIGINAL QUESTION PAPERS (DOWNLOADABLE PDF ARCHIVE)                   */}
      {/* ===================================================================== */}
      {activeBranch === 'papers' && (
        <div className="space-y-5">
          <div className="bg-brand-soft border border-line rounded-xl px-4 py-3 flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
            <p className="text-xs text-ink leading-relaxed">
              <strong className="font-semibold">Original Unmodified University Papers:</strong>{' '}
              Every uploaded BHMS university examination paper is preserved as a genuine
              downloadable PDF with full metadata and linked directly to its extracted MCQs and
              Subjective Model Answers.
            </p>
          </div>

          {catalogLoading && universityPyqPapers.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-10 text-center text-sm text-ink-secondary">
              Loading uploaded university examination papers...
            </div>
          ) : filteredPapers.length === 0 ? (
            <EmptyBranchState
              title={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `No uploaded question papers for ${activeSubjectTab.label} (${activeProfMeta.label}) yet`
                    : `No uploaded question papers for ${activeProfMeta.label} yet`
                  : 'No uploaded papers match your current filters'
              }
              description={
                papersInSelectedProfYear.length === 0
                  ? activeSubjectTab
                    ? `Original university papers for ${activeSubjectTab.fullName} (${activeProfMeta.label}) will be listed here once uploaded.`
                    : 'AYUSH Universe displays only real uploaded university papers and never generates imaginary question papers. Check First, Third, or Final BHMS to explore verified PYQs.'
                  : 'Try clearing your university, year, subject, or search filters to browse all uploaded papers for this professional year.'
              }
              hasActiveFilters={hasActiveFilters}
              onClearFilters={clearFilters}
              isFacultyOrAdmin={isFacultyOrAdmin}
              onUpload={() => setActiveView(isAdmin ? 'admin' : 'faculty-studio')}
              profLabel={activeProfMeta.label}
            />
          ) : browseMode === 'hierarchy' ? (
            <div className="space-y-5">
              {hierarchyGroups.map((uniGroup) => (
                <div
                  key={uniGroup.universityName}
                  className="bg-surface border border-line rounded-2xl overflow-hidden shadow-xs"
                >
                  <div className="px-5 py-4 bg-subtle/75 border-b border-line flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-brand-soft text-brand-ink flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </span>
                      <div>
                        <h2 className="font-display text-base sm:text-lg font-bold text-ink">
                          {uniGroup.universityName}
                        </h2>
                        <p className="text-[11.5px] text-ink-muted">
                          BHMS → {activeProfMeta.label} → {uniGroup.years.length}{' '}
                          {uniGroup.years.length === 1 ? 'Exam Year' : 'Exam Years'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-line">
                    {uniGroup.years.map((yearGroup) => (
                      <div
                        key={`${uniGroup.universityName}_${yearGroup.examYear}`}
                        className="p-5 space-y-4"
                      >
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand text-white text-xs font-mono font-bold tabular-nums">
                            <Calendar className="w-3.5 h-3.5" />
                            {yearGroup.examYear}
                          </span>
                          <span className="text-xs text-ink-muted">
                            {yearGroup.subjects.length}{' '}
                            {yearGroup.subjects.length === 1 ? 'Subject' : 'Subjects'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                          {yearGroup.subjects.map((subjGroup) => (
                            <div
                              key={`${yearGroup.examYear}_${subjGroup.subjectCode}`}
                              className="rounded-xl bg-subtle/60 border border-line p-4 space-y-3"
                            >
                              <div className="flex items-start gap-2 min-w-0">
                                <BookOpen className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                  <p className="text-sm font-bold text-ink leading-snug">
                                    {subjGroup.subjectName}
                                  </p>
                                  <p className="text-[11px] font-mono text-ink-muted mt-0.5">
                                    {subjGroup.subjectCode}
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-2.5">
                                {subjGroup.papers.map((paper) => {
                                  const solution = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
                                  return (
                                    <PaperRowCard
                                      key={paper.id}
                                      paper={paper}
                                      solution={solution}
                                      onViewOnline={() => setViewerPaper(paper)}
                                      onJumpMcqs={() => openPaperInBranch(paper, 'mcqs')}
                                      onJumpSubjective={() =>
                                        openPaperInBranch(paper, 'subjective')
                                      }
                                      onOpenStudy={(initialTab) => {
                                        if (solution) {
                                          setStudyModalState({ paper, solution, initialTab });
                                        }
                                      }}
                                    />
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {yearWiseGroups.map((group) => (
                <div
                  key={group.examYear}
                  className="bg-surface border border-line rounded-2xl overflow-hidden shadow-xs"
                >
                  <div className="px-5 py-3.5 bg-subtle/75 border-b border-line flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand text-white text-xs font-mono font-bold tabular-nums">
                        <Calendar className="w-3.5 h-3.5" />
                        {group.examYear}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {activeProfMeta.label} University Question Papers
                      </span>
                    </div>
                    <span className="text-xs font-mono text-ink-muted tabular-nums">
                      {group.papers.length} {group.papers.length === 1 ? 'paper' : 'papers'}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {group.papers.map((paper) => {
                      const solution = UNIVERSITY_PYQ_SOLUTIONS[paper.id];
                      return (
                        <div
                          key={paper.id}
                          className="rounded-xl bg-subtle/60 border border-line p-4 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-ink-muted">
                            <span className="inline-flex items-center gap-1 font-medium text-ink-secondary">
                              <Building2 className="w-3.5 h-3.5 text-brand-ink" />
                              {paper.universityName}
                            </span>
                            <span className="font-mono">{paper.subjectCode}</span>
                          </div>
                          <p className="text-sm font-bold text-ink">{paper.subjectName}</p>
                          <PaperRowCard
                            paper={paper}
                            solution={solution}
                            onViewOnline={() => setViewerPaper(paper)}
                            onJumpMcqs={() => openPaperInBranch(paper, 'mcqs')}
                            onJumpSubjective={() => openPaperInBranch(paper, 'subjective')}
                            onOpenStudy={(initialTab) => {
                              if (solution) {
                                setStudyModalState({ paper, solution, initialTab });
                              }
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Online PDF Viewer Modal */}
      {viewerPaper && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={viewerPaper.title}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
        >
          <div className="bg-surface border border-line rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 sm:px-6 py-3.5 border-b border-line bg-subtle/80 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-mono text-brand-ink font-semibold truncate">
                  {viewerPaper.universityName} · {viewerPaper.examYear} ({viewerPaper.examType}) ·{' '}
                  {viewerPaper.subjectName}
                </p>
                <h3 className="font-display text-sm sm:text-base font-bold text-ink truncate">
                  {viewerPaper.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isSafePdfHref(viewerPaper.pdfUrl) && (
                  <>
                    <a
                      href={viewerPaper.pdfUrl}
                      download={viewerPaper.pdfFileName}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Original Question Paper
                    </a>
                    <a
                      href={viewerPaper.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface hover:bg-subtle border border-line text-xs font-semibold text-ink transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">New Tab</span>
                    </a>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close PDF viewer"
                  onClick={() => setViewerPaper(null)}
                  className="w-9 h-9 rounded-xl bg-surface hover:bg-subtle border border-line flex items-center justify-center text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#1D2420] relative">
              {isSafePdfHref(viewerPaper.pdfUrl) ? (
                <iframe
                  src={`${viewerPaper.pdfUrl}#view=FitH`}
                  title={viewerPaper.title}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex items-center justify-center p-6 text-center text-sm text-white/80">
                  Invalid PDF link for this paper.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full Paper & Scans Study Modal */}
      {studyModalState && (
        <PaperStudyModal
          paper={studyModalState.paper}
          solution={studyModalState.solution}
          initialTab={studyModalState.initialTab}
          onClose={() => setStudyModalState(null)}
        />
      )}
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reusable Sub-Components                                                    */
/* -------------------------------------------------------------------------- */

function EmptyBranchState({
  title,
  description,
  hasActiveFilters,
  onClearFilters,
  isFacultyOrAdmin,
  onUpload,
  profLabel,
}: {
  title: string;
  description: string;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  isFacultyOrAdmin: boolean;
  onUpload: () => void;
  profLabel: string;
}) {
  return (
    <div className="bg-surface border border-line rounded-2xl p-10 sm:p-12 text-center space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-subtle border border-line flex items-center justify-center mx-auto text-brand-ink">
        <FolderOpen className="w-6 h-6" />
      </div>
      <h3 className="font-serif text-xl font-bold text-ink">{title}</h3>
      <p className="text-xs sm:text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="px-4 py-2 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
          >
            Clear Filters
          </button>
        )}
        {isFacultyOrAdmin && (
          <button
            type="button"
            onClick={onUpload}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload {profLabel} Papers
          </button>
        )}
      </div>
    </div>
  );
}

function SubjectiveToggleCard({
  item,
  isOpen,
  onToggle,
}: {
  item: ExtractedSubjectiveItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { entry, typeLabel, paper } = item;
  const hasDiagram = entry.answerSections.some((s) => Boolean(s.diagram));

  return (
    <article className="rounded-2xl bg-subtle/45 border border-line overflow-hidden transition-colors">
      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
              <span className="font-mono font-bold px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink border border-line">
                {entry.marks} Marks
              </span>
              <span className="font-semibold px-2 py-0.5 rounded-full bg-surface border border-line text-ink-secondary">
                {typeLabel}
              </span>
              {hasDiagram && (
                <span className="font-medium px-2 py-0.5 rounded-full bg-[#C5A45D]/15 text-[#7A5E1D] dark:text-[#E7D099] border border-[#C5A45D]/35">
                  Includes Diagram
                </span>
              )}
              <span className="font-mono text-ink-muted">
                {paper.paperNumber} · {paper.examYear}
              </span>
            </div>

            <p className="text-sm sm:text-[15.5px] font-bold text-ink leading-snug">
              <span className="font-mono text-brand-ink mr-2">Q.{entry.number}</span>
              {entry.question}
            </p>

            {entry.subLines && entry.subLines.length > 0 && (
              <ul className="pl-7 space-y-0.5 text-xs sm:text-[13px] font-medium text-ink-secondary">
                {entry.subLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {entry.needsVerificationNote && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3 py-2 flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="font-semibold">Needs Verification:</strong>{' '}
              {entry.needsVerificationNote}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              isOpen
                ? 'bg-surface hover:bg-elevated text-brand-ink border border-brand/40'
                : 'bg-brand hover:bg-brand-hover text-white shadow-xs'
            }`}
          >
            <BookCheck className="w-3.5 h-3.5" />
            {isOpen ? 'Hide Model Answer' : 'View Model Answer'}
            {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <span className="text-[11px] text-ink-muted">
            {entry.answerSections.length} structured answer{' '}
            {entry.answerSections.length === 1 ? 'section' : 'sections'}
          </span>
        </div>
      </div>

      {isOpen && (
        <div className="px-4 sm:px-6 pb-5 pt-4 bg-surface border-t border-line space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-secondary bg-subtle/80 border border-line rounded-xl px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Info className="w-3.5 h-3.5 text-brand-ink shrink-0" />
              AI-Prepared Model Answer – Not Official University Answer
            </span>
            <span className="font-mono text-ink-muted">Target: {entry.marks} Marks</span>
          </div>

          {entry.editorialNote && (
            <p className="text-xs italic text-ink-secondary bg-subtle/70 border border-line rounded-xl px-3.5 py-2">
              Editorial Note: {entry.editorialNote}
            </p>
          )}

          <AnswerSectionsRenderer sections={entry.answerSections} />
        </div>
      )}
    </article>
  );
}

function AnswerSectionsRenderer({
  sections,
}: {
  sections: UniversityPyqEssayEntry['answerSections'];
}) {
  return (
    <div className="space-y-4">
      {sections.map((sec) => (
        <div key={sec.heading} className="space-y-2">
          <h4 className="text-xs sm:text-[13px] font-bold text-brand-ink uppercase tracking-wide border-l-2 border-[#C5A45D] pl-2.5">
            {sec.heading}
          </h4>

          {sec.paragraphs?.map((para, pIdx) => (
            <p key={pIdx} className="text-xs sm:text-[13.5px] text-ink leading-relaxed">
              {para}
            </p>
          ))}

          {sec.bullets && sec.bullets.length > 0 && (
            <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-[13.5px] text-ink leading-relaxed marker:text-brand-ink">
              {sec.bullets.map((b, bIdx) => {
                const colonIdx = b.indexOf(':');
                const hasLead = colonIdx > 0 && colonIdx < 56;
                return (
                  <li key={bIdx}>
                    {hasLead ? (
                      <>
                        <strong className="font-semibold text-ink">
                          {b.slice(0, colonIdx + 1)}
                        </strong>
                        {b.slice(colonIdx + 1)}
                      </>
                    ) : (
                      b
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {sec.diagram && (
            <figure className="rounded-xl border border-line bg-[#FAF8F2] dark:bg-[#101A16] overflow-hidden mt-2">
              <div className="px-3.5 py-2 bg-[#103D30]/8 dark:bg-white/5 border-b border-line flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-brand-ink uppercase tracking-wide">
                  Labelled Schematic Diagram — {sec.diagram.title}
                </span>
              </div>
              <pre className="p-3.5 sm:p-4 overflow-x-auto text-[11px] sm:text-xs font-mono leading-[1.45] text-[#14261E] dark:text-[#E5EFEA]">
                {sec.diagram.ascii}
              </pre>
              {sec.diagram.caption && (
                <figcaption className="px-3.5 py-2 border-t border-line text-[11px] italic text-ink-secondary">
                  {sec.diagram.caption}
                </figcaption>
              )}
            </figure>
          )}

          {sec.table && (
            <div className="overflow-x-auto rounded-xl border border-line mt-2">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-subtle border-b border-line">
                    {sec.table.headers.map((h) => (
                      <th key={h} className="px-3 py-2 font-bold text-ink">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {sec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3 py-2 leading-relaxed ${
                            cIdx === 0
                              ? 'font-semibold text-ink whitespace-nowrap'
                              : 'text-ink-secondary'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PaperRowCard({
  paper,
  solution,
  onViewOnline,
  onJumpMcqs,
  onJumpSubjective,
  onOpenStudy,
}: {
  paper: UniversityPyqPaper;
  solution?: UniversityPyqSolutionRecord;
  onViewOnline: () => void;
  onJumpMcqs: () => void;
  onJumpSubjective: () => void;
  onOpenStudy: (tab: 'verbatim' | 'answers' | 'scans') => void;
}) {
  const safeHref = isSafePdfHref(paper.pdfUrl);
  const mcqCount = solution?.sectionA.questions.length ?? 0;
  const subjCount = solution
    ? solution.sectionB.questions.length + solution.sectionC.questions.length
    : 0;

  return (
    <div className="bg-surface border border-line rounded-xl p-3.5 space-y-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {paper.paperNumber && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink font-semibold">
                <Layers className="w-3 h-3" />
                {paper.paperNumber}
              </span>
            )}
            <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-full bg-subtle border border-line text-ink-secondary">
              Exam: {paper.examType}
            </span>
            {safeHref && paper.fileSizeBytes > 0 && (
              <span className="text-[10.5px] font-mono text-ink-muted">
                {formatBytes(paper.fileSizeBytes)}
              </span>
            )}
            {paper.incompleteNotice && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                <AlertTriangle className="w-3 h-3" />
                Incomplete Upload
              </span>
            )}
          </div>
          <p className="text-xs sm:text-[13px] font-semibold text-ink leading-snug">
            {paper.title}
          </p>
          <p className="text-[11px] text-ink-muted mt-0.5">
            Session: {paper.examSession || 'Not Specified'} ·{' '}
            {mcqCount > 0 ? `${mcqCount} MCQs · ` : ''}
            {subjCount} Subjective
          </p>
        </div>
        <FileText className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
      </div>

      {paper.incompleteNotice && (
        <p className="text-[11px] text-amber-900 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-lg px-2.5 py-1.5 leading-snug">
          {paper.incompleteNotice}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line">
        {safeHref && (
          <>
            <a
              href={paper.pdfUrl}
              download={paper.pdfFileName}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download Original Question Paper
            </a>
            <button
              type="button"
              onClick={onViewOnline}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-ink text-xs font-semibold cursor-pointer transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              View PDF
            </button>
          </>
        )}

        {solution && (
          <>
            <button
              type="button"
              onClick={() => onOpenStudy('answers')}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                safeHref
                  ? 'bg-subtle hover:bg-elevated border border-line text-ink'
                  : 'bg-brand hover:bg-brand-hover text-white'
              }`}
            >
              <BookCheck className="w-3.5 h-3.5" />
              Paper &amp; Model Answers
            </button>
            {mcqCount > 0 && (
              <button
                type="button"
                onClick={onJumpMcqs}
                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-brand-ink text-xs font-semibold cursor-pointer transition-colors"
              >
                <ListChecks className="w-3.5 h-3.5" />
                MCQs ({mcqCount})
              </button>
            )}
            <button
              type="button"
              onClick={onJumpSubjective}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-brand-ink text-xs font-semibold cursor-pointer transition-colors"
            >
              <PenTool className="w-3.5 h-3.5" />
              Subjective ({subjCount})
            </button>
            {solution.originalPageImages.length > 0 && (
              <button
                type="button"
                onClick={() => onOpenStudy('scans')}
                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-ink-secondary hover:text-ink text-xs font-semibold cursor-pointer transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Scans
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function EssayAnswerCard({
  item,
  showAnswer,
}: {
  item: UniversityPyqEssayEntry;
  showAnswer: boolean;
}) {
  return (
    <article className="bg-surface border border-line rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm sm:text-[15px] font-bold text-ink leading-snug">
            <span className="font-mono text-brand-ink mr-1.5">{item.number}.</span>
            {item.question}
          </p>
          {item.subLines && item.subLines.length > 0 && (
            <ul className="pl-6 space-y-0.5 text-xs sm:text-[13px] font-medium text-ink-secondary">
              {item.subLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
        </div>
        <span className="shrink-0 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-ink">
          {item.marks} Marks
        </span>
      </div>

      {item.needsVerificationNote && (
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3 py-2 flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong className="font-semibold">Needs Verification:</strong>{' '}
            {item.needsVerificationNote}
          </span>
        </div>
      )}

      {showAnswer && (
        <div className="pt-3 border-t border-line space-y-3.5">
          {item.editorialNote && (
            <p className="text-xs italic text-ink-secondary bg-subtle/80 border border-line rounded-xl px-3 py-2">
              Note: {item.editorialNote}
            </p>
          )}
          <AnswerSectionsRenderer sections={item.answerSections} />
        </div>
      )}
    </article>
  );
}

function PaperStudyModal({
  paper,
  solution,
  initialTab,
  onClose,
}: {
  paper: UniversityPyqPaper;
  solution: UniversityPyqSolutionRecord;
  initialTab: 'verbatim' | 'answers' | 'scans';
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<'verbatim' | 'answers' | 'scans'>(initialTab);
  const [revealMcqAnswers, setRevealMcqAnswers] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyVerbatim = async () => {
    try {
      await navigator.clipboard.writeText(solution.verbatimPlainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const safePdf = isSafePdfHref(paper.pdfUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${paper.title} — Question Paper & Model Answers`}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
    >
      <div className="bg-canvas border border-line rounded-2xl w-full max-w-5xl h-[92vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-line bg-surface flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-mono text-brand-ink font-semibold truncate">
              {solution.header.universityLine} · {paper.examYear} ({paper.examType}) ·{' '}
              {solution.header.subjectCodeLine}
            </p>
            <h3 className="font-serif text-base sm:text-lg font-bold text-ink truncate">
              {paper.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {safePdf && (
              <a
                href={paper.pdfUrl}
                download={paper.pdfFileName}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download Original PDF</span>
                <span className="sm:hidden">PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              type="button"
              aria-label="Close modal"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-subtle hover:bg-elevated border border-line flex items-center justify-center text-ink cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Tab Bar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-line bg-subtle/75 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('answers')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === 'answers'
                  ? 'bg-brand text-white shadow-xs'
                  : 'bg-surface text-ink-secondary hover:text-ink border border-line'
              }`}
            >
              <BookCheck className="w-3.5 h-3.5" />
              Complete Paper + Model Answers
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('verbatim')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === 'verbatim'
                  ? 'bg-brand text-white shadow-xs'
                  : 'bg-surface text-ink-secondary hover:text-ink border border-line'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Verbatim Question Paper Only
            </button>
            {solution.originalPageImages.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('scans')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  activeTab === 'scans'
                    ? 'bg-brand text-white shadow-xs'
                    : 'bg-surface text-ink-secondary hover:text-ink border border-line'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Original Scanned Pages ({solution.originalPageImages.length})
              </button>
            )}
          </div>

          {activeTab === 'verbatim' && (
            <button
              type="button"
              onClick={() => void handleCopyVerbatim()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Copied Question Paper
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Verbatim Text
                </>
              )}
            </button>
          )}

          {activeTab === 'answers' && solution.sectionA.questions.length > 0 && (
            <button
              type="button"
              onClick={() => setRevealMcqAnswers((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
            >
              {revealMcqAnswers ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide MCQ Answers (Self-Test)
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  Reveal MCQ Answers
                </>
              )}
            </button>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="bg-surface border border-line rounded-2xl p-5 text-center space-y-1">
            <h4 className="font-serif text-base sm:text-lg font-bold text-ink">
              {solution.header.universityLine}
            </h4>
            <p className="text-xs sm:text-sm text-ink-secondary">{solution.header.locationLine}</p>
            <p className="text-xs sm:text-sm font-bold text-ink pt-1">
              {solution.header.examLine}
            </p>
            <p className="text-xs font-mono font-semibold text-brand-ink">
              {solution.header.subjectCodeLine} · {solution.header.paperNameLine}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 mt-2 border-t border-line text-xs font-mono text-ink-secondary">
              <span>{solution.header.timeLine}</span>
              <span>{solution.header.marksLine}</span>
            </div>
            <p className="text-xs text-ink-muted pt-1.5 text-left">
              {solution.header.generalNote}
            </p>
          </div>

          {activeTab === 'answers' && (
            <div className="bg-brand-soft border border-line rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs text-ink">
              <Info className="w-4 h-4 text-brand-ink shrink-0" />
              <span>
                <strong className="font-semibold">
                  AI-Prepared Model Answer – Not Official University Answer:
                </strong>{' '}
                All model answers below are AI-prepared exam-oriented study guides, not official
                university answer keys.
              </span>
            </div>
          )}

          {activeTab === 'scans' ? (
            <div className="space-y-5">
              {solution.originalPageImages.map((page) => (
                <div
                  key={page.url}
                  className="bg-surface border border-line rounded-2xl overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-subtle/80 border-b border-line flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink">{page.label}</span>
                    <a
                      href={page.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline"
                    >
                      Open Full Image
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="p-3 bg-[#171E1A] flex justify-center">
                    <img
                      src={page.url}
                      alt={page.label}
                      className="max-h-[820px] w-auto rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {solution.sectionA.questions.length > 0 && (
                <section className="space-y-3.5">
                  <div className="border-b border-line pb-2">
                    <h4 className="font-serif text-lg font-bold text-ink">
                      {solution.sectionA.heading} — {solution.sectionA.subheading}
                    </h4>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {solution.sectionA.instruction}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {solution.sectionA.questions.map((q) => (
                      <article
                        key={q.number}
                        className="bg-surface border border-line rounded-2xl p-4 space-y-2.5"
                      >
                        <p className="text-sm font-semibold text-ink leading-snug">
                          <span className="font-mono text-brand-ink mr-1.5">{q.number}.</span>
                          {q.question}
                        </p>
                        {q.needsVerificationNote && (
                          <p className="text-xs text-amber-900 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-lg px-3 py-1.5">
                            <strong>Needs Verification:</strong> {q.needsVerificationNote}
                          </p>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-1">
                          {q.options.map((opt) => {
                            const isCorrect =
                              activeTab === 'answers' &&
                              revealMcqAnswers &&
                              opt.key === q.correctOption;
                            return (
                              <div
                                key={opt.key}
                                className={`px-3 py-1.5 rounded-xl text-xs sm:text-[13px] border flex items-start gap-2 ${
                                  isCorrect
                                    ? 'bg-emerald-600/12 border-emerald-600/40 text-emerald-950 dark:text-emerald-200 font-semibold'
                                    : 'bg-subtle/60 border-line text-ink-secondary'
                                }`}
                              >
                                <span className="font-mono font-bold uppercase shrink-0">
                                  {opt.key}.
                                </span>
                                <span>{opt.text}</span>
                                {isCorrect && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 ml-auto mt-0.5" />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {activeTab === 'answers' && revealMcqAnswers && (
                          <div className="pt-2.5 border-t border-line text-xs space-y-1">
                            <p className="font-semibold text-brand-ink">
                              Correct Option: ({q.correctOption}) {q.correctAnswer}
                            </p>
                            <p className="text-ink leading-relaxed">{q.explanation}</p>
                            <p className="text-[11px] font-mono text-ink-muted">
                              Reference: {q.reference}
                            </p>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {solution.sectionB.questions.length > 0 && (
                <section className="space-y-3.5">
                  <div className="border-b border-line pb-2">
                    <h4 className="font-serif text-lg font-bold text-ink">
                      {solution.sectionB.heading}
                      {solution.sectionB.subheading ? ` — ${solution.sectionB.subheading}` : ''}
                    </h4>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {solution.sectionB.instruction}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {solution.sectionB.questions.map((item) => (
                      <EssayAnswerCard
                        key={item.number}
                        item={item}
                        showAnswer={activeTab === 'answers'}
                      />
                    ))}
                  </div>
                </section>
              )}

              {solution.sectionC.questions.length > 0 && (
                <section className="space-y-3.5">
                  <div className="border-b border-line pb-2">
                    <h4 className="font-serif text-lg font-bold text-ink">
                      {solution.sectionC.heading}
                      {solution.sectionC.subheading ? ` — ${solution.sectionC.subheading}` : ''}
                    </h4>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      {solution.sectionC.instruction}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {solution.sectionC.questions.map((item) => (
                      <EssayAnswerCard
                        key={item.number}
                        item={item}
                        showAnswer={activeTab === 'answers'}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
