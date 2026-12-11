import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  Layers,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { THORAX_ANATOMY_NOTE_ID } from '../data/anatomyThoraxNotes';
import { ThoraxAnatomyNotesRenderer } from './ThoraxAnatomyNotesRenderer';
import { PATHOLOGY_INFLAMMATION_NOTE_ID } from '../data/pathologyInflammationNotes';
import { PathologyInflammationNotesRenderer } from './PathologyInflammationNotesRenderer';
import {
  YEAR_PAGE_TITLES,
  slugifySegment,
} from '../lib/curriculumRoutes';
import {
  BHMS_SUBJECTS,
  getCurriculumAccessPolicy,
  type BhmsProfYear,
  type BhmsSubjectMeta,
  type CompetencyProgressStatus,
  type CurriculumNode,
  type QuestionItem,
  type StudyNote,
} from '../types/academy';

const ALL_PROF_YEARS: BhmsProfYear[] = [
  'first_prof',
  'second_prof',
  'third_prof',
  'final_prof',
];

interface ChapterBundle {
  slug: string;
  unit: string;
  title: string;
  subjectCode: string;
  nodes: CurriculumNode[];
  notes: StudyNote[];
  mcqs: QuestionItem[];
  pyqs: QuestionItem[];
}

function chaptersMatch(a: string, b: string): boolean {
  const na = a.trim().toLowerCase();
  const nb = b.trim().toLowerCase();
  if (!na || !nb) return false;
  if (na === nb) return true;
  return na.startsWith(nb) || nb.startsWith(na);
}

function buildSubjectChapters(
  subjectCode: string,
  nodes: CurriculumNode[],
  notes: StudyNote[],
  questions: QuestionItem[]
): ChapterBundle[] {
  const bundles: ChapterBundle[] = [];

  const findMatchingBundle = (unit: string, chapter: string, competencyCode: string) => {
    return bundles.find((b) => {
      if (competencyCode && b.nodes.some((n) => n.competencyCode === competencyCode)) {
        return true;
      }
      if (chaptersMatch(b.title, chapter)) {
        return true;
      }
      if (unit && b.unit.toLowerCase() === unit.toLowerCase() && !chapter.trim()) {
        return true;
      }
      return false;
    });
  };

  for (const node of nodes.filter((n) => n.subjectCode === subjectCode)) {
    const existing = findMatchingBundle(node.unit, node.chapter, node.competencyCode);
    if (existing) {
      existing.nodes.push(node);
    } else {
      const title = node.chapter.trim() || node.topic.trim() || 'Core Chapter';
      bundles.push({
        slug: slugifySegment(title) || `chapter-${bundles.length + 1}`,
        unit: node.unit.trim() || 'Core Unit',
        title,
        subjectCode,
        nodes: [node],
        notes: [],
        mcqs: [],
        pyqs: [],
      });
    }
  }

  for (const note of notes.filter((n) => n.subjectCode === subjectCode)) {
    const existing = findMatchingBundle(note.unit, note.chapter, note.competencyCode);
    if (existing) {
      existing.notes.push(note);
    } else {
      const title = note.chapter.trim() || note.topic.trim() || note.title;
      bundles.push({
        slug: slugifySegment(title) || `chapter-${bundles.length + 1}`,
        unit: note.unit.trim() || 'Study Notes',
        title,
        subjectCode,
        nodes: [],
        notes: [note],
        mcqs: [],
        pyqs: [],
      });
    }
  }

  for (const q of questions.filter((item) => item.subjectCode === subjectCode)) {
    const isPyq =
      q.sourceType === 'verified_pyq' ||
      q.sourceType === 'reconstructed_pyq' ||
      q.questionFormat !== 'mcq';
    const existing = findMatchingBundle(q.unit, q.chapter, q.competencyCode);
    if (existing) {
      if (q.questionFormat === 'mcq') existing.mcqs.push(q);
      if (isPyq) existing.pyqs.push(q);
    } else {
      const title = q.chapter.trim() || q.topic.trim() || 'Practice Questions';
      bundles.push({
        slug: slugifySegment(title) || `chapter-${bundles.length + 1}`,
        unit: q.unit.trim() || 'Practice & Questions',
        title,
        subjectCode,
        nodes: [],
        notes: [],
        mcqs: q.questionFormat === 'mcq' ? [q] : [],
        pyqs: isPyq ? [q] : [],
      });
    }
  }

  // Ensure unique slugs within the subject
  const seen = new Map<string, number>();
  for (const b of bundles) {
    const count = seen.get(b.slug) || 0;
    if (count > 0) {
      b.slug = `${b.slug}-${count + 1}`;
    }
    seen.set(b.slug, count + 1);
  }

  return bundles;
}

function BreadcrumbNav({
  items,
}: {
  items: Array<{ label: string; onClick?: () => void }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#5B776B] dark:text-[#8FAEA0]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />}
            {isLast || !item.onClick ? (
              <span className="font-semibold text-[#112A22] dark:text-[#ECF5F0] truncate max-w-[260px]">
                {item.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="hover:text-[#146548] dark:hover:text-[#6EE7B7] hover:underline transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}

function NoteAccordionList({
  notesList,
  readNoteIds,
  bookmarkedNoteIds,
  onToggleBookmark,
  onMarkRead,
}: {
  notesList: StudyNote[];
  readNoteIds: Set<string>;
  bookmarkedNoteIds: Set<string>;
  onToggleBookmark: (note: StudyNote) => void;
  onMarkRead: (note: StudyNote) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(notesList[0]?.id || null);

  if (notesList.length === 0) {
    return (
      <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 text-sm text-[#5B776B] dark:text-[#8FAEA0]">
        No study notes have been published for this section yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notesList.map((note) => {
        const open = expandedId === note.id;
        const isRead = readNoteIds.has(note.id);
        const isBookmarked = bookmarkedNoteIds.has(note.id);
        return (
          <article
            key={note.id}
            className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setExpandedId(open ? null : note.id)}
              className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F7FBF8] dark:hover:bg-[#182A23] transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0]">
                  {note.category} · {note.subjectCode}
                  {note.competencyCode ? ` · ${note.competencyCode}` : ''}
                </p>
                <h4 className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5">
                  {note.title}
                </h4>
              </div>
              <span className="text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] shrink-0">
                {open ? 'Hide' : 'Read'}
              </span>
            </button>

            {open && (
              <div className="px-5 pb-5 pt-2 border-t border-[#EBF3EE] dark:border-[#1E3129] space-y-4">
                {note.summary && (
                  <p className="text-sm text-[#496559] dark:text-[#A4C3B5] leading-relaxed">
                    {note.summary}
                  </p>
                )}
                {note.id === THORAX_ANATOMY_NOTE_ID ? (
                  <ThoraxAnatomyNotesRenderer />
                ) : note.id === PATHOLOGY_INFLAMMATION_NOTE_ID ? (
                  <PathologyInflammationNotesRenderer />
                ) : (
                  <div className="text-sm text-[#173329] dark:text-[#DCF0E6] whitespace-pre-line leading-relaxed bg-[#F8FCF9] dark:bg-[#182A23] border border-[#E5F0E9] dark:border-[#243B32] rounded-xl p-4">
                    {note.content}
                  </div>
                )}
                {note.bibliography && (
                  <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0]">
                    Reference: {note.bibliography}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onMarkRead(note)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                      isRead
                        ? 'bg-[#145C42] text-white border-[#145C42]'
                        : 'bg-[#EEF7F1] dark:bg-[#192F26] text-[#145C42] dark:text-[#6EE7B7] border-[#CFE5D6] dark:border-[#264236]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isRead ? 'Completed' : 'Mark as Read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(note)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'bg-[#FDF4E5] dark:bg-[#2E2618] text-[#B86E1A] dark:text-[#F4CE65] border-[#EAD2A5]'
                        : 'bg-white dark:bg-[#14221C] text-[#4F6B5F] dark:text-[#98B4A7] border-[#DCEAE0] dark:border-[#243B32]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                  </button>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function PracticeQuestionList({
  items,
  mode,
  onRecordIncorrect,
}: {
  items: QuestionItem[];
  mode: 'mcq' | 'pyq';
  onRecordIncorrect: (q: QuestionItem) => void;
}) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 text-sm text-[#5B776B] dark:text-[#8FAEA0]">
        {mode === 'mcq'
          ? 'No MCQs or practice questions have been published for this section yet.'
          : 'No previous year questions have been published for this section yet.'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((q, idx) => {
        const chosen = selectedAnswers[q.id];
        const hasChosen = typeof chosen === 'number';
        const hasVerifiedAnswer = q.correctIndex >= 0 && q.correctIndex < q.options.length;
        const revealed = Boolean(revealedIds[q.id]);

        return (
          <div
            key={q.id}
            className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B776B] dark:text-[#8FAEA0]">
              <span>
                Q{idx + 1} · {q.subjectCode}
                {q.examName ? ` · ${q.examName}` : ''}
                {q.pyqYear ? ` (${q.pyqYear})` : ''}
              </span>
              <span>{q.difficulty}</span>
            </div>

            <p className="text-sm sm:text-[15px] font-semibold text-[#112A22] dark:text-[#ECF5F0] leading-relaxed">
              {q.prompt}
            </p>

            {q.questionFormat === 'mcq' && q.options.length > 0 ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrectOption = hasVerifiedAnswer && optIdx === q.correctIndex;
                    const isIncorrectSelected =
                      hasChosen && hasVerifiedAnswer && isSelected && !isCorrectOption;
                    let tone =
                      'bg-[#F8FCF9] dark:bg-[#182A23] border-[#DCEAE0] dark:border-[#243B32] text-[#173329] dark:text-[#DCF0E6] hover:border-[#9EC6B0] cursor-pointer';
                    if (hasChosen) {
                      if (isCorrectOption) {
                        tone =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold cursor-default';
                      } else if (isIncorrectSelected) {
                        tone =
                          'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-950 dark:text-red-100 font-semibold cursor-default';
                      } else {
                        tone =
                          'bg-[#F8FCF9] dark:bg-[#182A23] border-[#DCEAE0] dark:border-[#243B32] text-[#5B776B] dark:text-[#8FAEA0] opacity-80 cursor-default';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={hasChosen}
                        onClick={() => {
                          if (hasChosen) return;
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          if (hasVerifiedAnswer && optIdx !== q.correctIndex) {
                            onRecordIncorrect(q);
                          }
                        }}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors flex items-start justify-between gap-2 ${tone}`}
                      >
                        <span>
                          <span className="font-mono font-bold mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          {opt}
                        </span>
                        {hasChosen && isCorrectOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {isIncorrectSelected && (
                          <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasChosen && hasVerifiedAnswer && (
                  <div
                    aria-live="polite"
                    className={`rounded-xl border px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold ${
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
                )}
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className="px-3.5 py-2 text-xs font-semibold text-[#145C42] dark:text-[#6EE7B7] bg-[#EEF7F1] dark:bg-[#192F26] border border-[#CFE5D6] dark:border-[#264236] rounded-xl cursor-pointer"
                >
                  {revealed ? 'Hide Model Answer' : 'Show Model Answer'}
                </button>
              </div>
            )}

            {(hasChosen || revealed) &&
              ((q.explanation && q.explanation.trim().length > 0) ||
                (q.modelAnswer && q.modelAnswer.trim().length > 0)) && (
                <div className="p-4 rounded-xl bg-[#F4F9F6] dark:bg-[#172821] border border-[#DDECE2] dark:border-[#243B32] space-y-1.5 text-xs sm:text-sm text-[#244337] dark:text-[#C4DDD1]">
                  {q.modelAnswer && q.modelAnswer.trim().length > 0 && (
                    <p className="whitespace-pre-line leading-relaxed">{q.modelAnswer}</p>
                  )}
                  {q.explanation && q.explanation.trim().length > 0 && (
                    <p className="leading-relaxed">
                      <strong className="text-[#112A22] dark:text-white">Explanation: </strong>
                      {q.explanation}
                    </p>
                  )}
                  {q.reference && q.reference.trim().length > 0 && (
                    <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0]">
                      Reference: {q.reference}
                    </p>
                  )}
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}

export function CbdcExplorerView() {
  const {
    firebaseUser,
    profile,
    isFacultyOrAdmin,
    curriculumRoute,
    navigateCurriculum,
    curriculumNodes,
    notes,
    questions,
    progressItems,
    setCompetencyStatus,
    toggleNoteBookmark,
    markNoteRead,
    recordIncorrectQuestion,
    setActiveView,
  } = useAcademy();

  const [yearTab, setYearTab] = useState<
    'subjects' | 'chapters' | 'competencies' | 'notes' | 'mcqs' | 'pyqs'
  >('subjects');
  const [subjectTab, setSubjectTab] = useState<'chapters' | 'notes' | 'mcqs' | 'pyqs'>('chapters');

  const access = useMemo(
    () => getCurriculumAccessPolicy(profile, isFacultyOrAdmin),
    [profile, isFacultyOrAdmin]
  );

  const authorizedYears: BhmsProfYear[] = useMemo(
    () => (access.lockedProfYear ? [access.lockedProfYear] : ALL_PROF_YEARS),
    [access.lockedProfYear]
  );

  // Enforce strict authorization & direct-open guard:
  // Regular BHMS students never see a 4-year selector and are always directed to their selected professional year.
  useEffect(() => {
    if (access.lockedProfYear) {
      if (
        curriculumRoute.level === 'select' ||
        curriculumRoute.year !== access.lockedProfYear
      ) {
        navigateCurriculum({ level: 'year', year: access.lockedProfYear }, { replace: true });
      }
      return;
    }
    if (
      curriculumRoute.level !== 'select' &&
      !authorizedYears.includes(curriculumRoute.year)
    ) {
      navigateCurriculum({ level: 'year', year: authorizedYears[0] }, { replace: true });
    }
  }, [curriculumRoute, access.lockedProfYear, authorizedYears, navigateCurriculum]);

  // Reset local section tabs cleanly when changing routes
  useEffect(() => {
    setYearTab('subjects');
    setSubjectTab('chapters');
  }, [curriculumRoute]);

  const statusMap = useMemo(() => {
    const map = new Map<string, CompetencyProgressStatus>();
    for (const p of progressItems) {
      if (p.itemType === 'competency') {
        map.set(p.refId, (p.status as CompetencyProgressStatus) || 'not_started');
      }
    }
    return map;
  }, [progressItems]);

  const readNoteIds = useMemo(
    () =>
      new Set(
        progressItems
          .filter((p) => p.itemType === 'note' && p.status === 'completed')
          .map((p) => p.refId)
      ),
    [progressItems]
  );

  const bookmarkedNoteIds = useMemo(
    () =>
      new Set(
        progressItems
          .filter((p) => p.itemType === 'note' && p.bookmarked)
          .map((p) => p.refId)
      ),
    [progressItems]
  );

  const goHome = () => setActiveView(firebaseUser ? 'dashboard' : 'home');
  const libraryCrumbLabel =
    access.mode === 'revision_library'
      ? 'Revision & Curriculum Library'
      : access.mode === 'admin_all'
        ? 'All Professional Years'
        : 'BHMS Curriculum';

  // =========================================================================
  // PAGE 1: REVISION / ADMIN ALL-YEARS CURRICULUM LIBRARY (/bhms-curriculum)
  // Rendered ONLY for Interns/Passouts, Admins/Content Managers, or guests.
  // Regular BHMS 1st–Final Prof students bypass this completely.
  // =========================================================================
  if (curriculumRoute.level === 'select' && !access.lockedProfYear) {
    const libraryTitle =
      access.mode === 'revision_library'
        ? 'Revision & Curriculum Library'
        : access.mode === 'admin_all'
          ? 'BHMS Curriculum — All Professional Years'
          : 'BHMS Curriculum';
    const librarySubtitle =
      access.mode === 'revision_library'
        ? 'Full revision access across all four NCH CBDC professional years for interns, graduates, and AIAPGET preparation.'
        : access.mode === 'admin_all'
          ? 'Admin & content manager access to all four BHMS professional years.'
          : 'Select a professional year to explore its official NCH CBDC subjects, units, and competencies.';

    return (
      <div className="space-y-7 max-w-4xl">
        <div className="space-y-3">
          <BreadcrumbNav
            items={[{ label: 'Home', onClick: goHome }, { label: libraryCrumbLabel }]}
          />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0]">
                {libraryTitle}
              </h1>
              <p className="text-sm text-[#557065] dark:text-[#98B4A7] mt-1">{librarySubtitle}</p>
            </div>
            {profile && (
              <button
                type="button"
                onClick={() => setActiveView('profile')}
                className="text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
              >
                Update Academic Status in My Profile →
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {authorizedYears.map((yr) => {
            const meta = YEAR_PAGE_TITLES[yr];
            const yrSubjects = BHMS_SUBJECTS.filter((s) => s.profYear === yr);
            const yrNodes = curriculumNodes.filter((n) => n.profYear === yr);
            const yrDone = yrNodes.filter((n) => statusMap.get(n.id) === 'completed').length;
            const pct = yrNodes.length > 0 ? Math.round((yrDone / yrNodes.length) * 100) : 0;

            return (
              <button
                key={yr}
                type="button"
                onClick={() => navigateCurriculum({ level: 'year', year: yr })}
                className="group text-left bg-white dark:bg-[#14221C] border border-[#DFECE4] dark:border-[#21362D] hover:border-[#167B56] dark:hover:border-[#34D399] rounded-2xl p-6 shadow-[0_8px_24px_-14px_rgba(14,72,52,0.08)] transition-all cursor-pointer space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#112A22] dark:text-[#ECF5F0]">
                      {meta.pageTitle}
                    </h2>
                    <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] mt-1 tabular-nums">
                      {yrSubjects.length} official subjects · {yrNodes.length} CBDC competencies
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-[#EEF7F1] dark:bg-[#1A3127] text-[#146548] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#5B776B] dark:text-[#8FAEA0]">Learning Progress</span>
                    <span className="font-mono font-semibold text-[#146548] dark:text-[#6EE7B7] tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#E6F1EA] dark:bg-[#1E332B] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Strictly scope all data to the SINGLE selected professional year
  const activeYear: BhmsProfYear = access.lockedProfYear
    ? access.lockedProfYear
    : curriculumRoute.level !== 'select' && authorizedYears.includes(curriculumRoute.year)
      ? curriculumRoute.year
      : authorizedYears[0];
  const effectiveLevel = curriculumRoute.level === 'select' ? 'year' : curriculumRoute.level;
  const yearInfo = YEAR_PAGE_TITLES[activeYear];

  const yearSubjects: BhmsSubjectMeta[] = BHMS_SUBJECTS.filter(
    (s) => s.profYear === activeYear
  );
  const yearSubjectCodes = new Set(yearSubjects.map((s) => s.code));

  const yearNodes = curriculumNodes.filter((n) => n.profYear === activeYear);
  const yearNotes = notes.filter(
    (n) => n.profYear === activeYear || yearSubjectCodes.has(n.subjectCode)
  );
  const yearQuestions = questions.filter(
    (q) => q.profYear === activeYear || yearSubjectCodes.has(q.subjectCode)
  );
  const yearMcqs = yearQuestions.filter((q) => q.questionFormat === 'mcq');
  const yearPyqs = yearQuestions.filter(
    (q) =>
      q.sourceType === 'verified_pyq' ||
      q.sourceType === 'reconstructed_pyq' ||
      q.questionFormat !== 'mcq'
  );

  const yearDoneCount = yearNodes.filter((n) => statusMap.get(n.id) === 'completed').length;
  const yearPct = yearNodes.length > 0 ? Math.round((yearDoneCount / yearNodes.length) * 100) : 0;

  // =========================================================================
  // PAGE 2: DEDICATED YEAR PAGE (/bhms-curriculum/1st-professional)
  // Displays ONLY the selected professional year's information
  // =========================================================================
  if (effectiveLevel === 'year') {
    const yearChapters = yearSubjects.flatMap((subj) =>
      buildSubjectChapters(subj.code, yearNodes, yearNotes, yearQuestions).map((ch) => ({
        ...ch,
        subjectName: subj.shortName,
      }))
    );

    const yearBreadcrumbs = access.canSwitchYears
      ? [
          { label: 'Home', onClick: goHome },
          {
            label: libraryCrumbLabel,
            onClick: () => navigateCurriculum({ level: 'select' }),
          },
          { label: yearInfo.breadcrumb },
        ]
      : [{ label: 'Home', onClick: goHome }, { label: yearInfo.pageTitle }];

    return (
      <div className="space-y-6">
        {/* Breadcrumb + Clean Year Title */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BreadcrumbNav items={yearBreadcrumbs} />
            {access.mode === 'admin_all' && (
              <button
                type="button"
                onClick={() => navigateCurriculum({ level: 'select' })}
                className="text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
              >
                All 4 Professional Years (Admin) →
              </button>
            )}
            {access.mode === 'revision_library' && (
              <button
                type="button"
                onClick={() => navigateCurriculum({ level: 'select' })}
                className="text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
              >
                ← Revision &amp; Curriculum Library
              </button>
            )}
            {access.mode === 'student_locked' && profile && (
              <button
                type="button"
                onClick={() => setActiveView('profile')}
                className="text-xs font-medium text-[#5B776B] dark:text-[#8FAEA0] hover:text-[#146548] dark:hover:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
              >
                Change Academic Year in My Profile
              </button>
            )}
          </div>

          <div className="bg-white dark:bg-[#14221C] border border-[#DFECE4] dark:border-[#21362D] rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-semibold text-[#146548] dark:text-[#6EE7B7]">
                  NCH CBDC Curriculum
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0] mt-0.5">
                  {yearInfo.pageTitle}
                </h1>
                <p className="text-xs sm:text-sm text-[#5B776B] dark:text-[#8FAEA0] mt-1 tabular-nums">
                  {yearSubjects.length} Official Subjects · {yearNodes.length} Competencies ·{' '}
                  {yearNotes.length} Study Notes · {yearMcqs.length} MCQs · {yearPyqs.length} PYQs
                </p>
              </div>
              <span className="font-mono text-lg font-bold text-[#146548] dark:text-[#6EE7B7] tabular-nums">
                {yearPct}% Complete
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 w-full bg-[#E6F1EA] dark:bg-[#1E332B] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full transition-all"
                  style={{ width: `${yearPct}%` }}
                />
              </div>
              <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] tabular-nums">
                {yearDoneCount} of {yearNodes.length} CBDC competencies completed
              </p>
            </div>
          </div>
        </div>

        {/* Clean Year-Scoped Content Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#DFECE4] dark:border-[#21362D] pb-3">
          {(
            [
              { id: 'subjects', label: `Subjects (${yearSubjects.length})` },
              { id: 'chapters', label: `Units & Chapters (${yearChapters.length})` },
              { id: 'competencies', label: `CBDC Competencies (${yearNodes.length})` },
              { id: 'notes', label: `Study Notes (${yearNotes.length})` },
              { id: 'mcqs', label: `MCQs (${yearMcqs.length})` },
              { id: 'pyqs', label: `PYQs (${yearPyqs.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setYearTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                yearTab === t.id
                  ? 'bg-[#145C42] text-white dark:bg-[#34D399] dark:text-[#0D1612]'
                  : 'text-[#4F6B5F] dark:text-[#98B4A7] hover:bg-[#EAF4EE] dark:hover:bg-[#192D25]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB: OFFICIAL SUBJECTS */}
        {yearTab === 'subjects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {yearSubjects.map((subj) => {
              const sNodes = yearNodes.filter((n) => n.subjectCode === subj.code);
              const sDone = sNodes.filter((n) => statusMap.get(n.id) === 'completed').length;
              const sPct = sNodes.length > 0 ? Math.round((sDone / sNodes.length) * 100) : 0;
              const sNotes = yearNotes.filter((n) => n.subjectCode === subj.code).length;
              const sQs = yearQuestions.filter((q) => q.subjectCode === subj.code).length;
              const sChapters = buildSubjectChapters(
                subj.code,
                yearNodes,
                yearNotes,
                yearQuestions
              ).length;

              return (
                <button
                  key={subj.code}
                  type="button"
                  onClick={() =>
                    navigateCurriculum({
                      level: 'subject',
                      year: activeYear,
                      subjectCode: subj.code,
                    })
                  }
                  className="group text-left bg-white dark:bg-[#14221C] border border-[#DFECE4] dark:border-[#21362D] hover:border-[#167B56] dark:hover:border-[#34D399] rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-mono text-xs font-semibold text-[#146548] dark:text-[#6EE7B7]">
                        {subj.officialCode || subj.code}
                        {subj.teachingHours ? ` · ${subj.teachingHours}` : ''}
                      </p>
                      <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] leading-snug">
                        {subj.name}
                      </h2>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#146548] dark:text-[#6EE7B7] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#EBF3EE] dark:border-[#1E3129]">
                    <div className="flex items-center justify-between text-xs text-[#5B776B] dark:text-[#8FAEA0] tabular-nums">
                      <span>
                        {sNodes.length} competencies · {sChapters} chapters · {sNotes} notes ·{' '}
                        {sQs} questions
                      </span>
                      <span className="font-mono font-semibold text-[#112A22] dark:text-[#ECF5F0]">
                        {sPct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#E6F1EA] dark:bg-[#1E332B] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full"
                        style={{ width: `${sPct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* TAB: UNITS & CHAPTERS */}
        {yearTab === 'chapters' && (
          <div className="space-y-2.5">
            {yearChapters.length === 0 ? (
              <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 text-sm text-[#5B776B]">
                No chapters published for {yearInfo.pageTitle} yet.
              </div>
            ) : (
              yearChapters.map((ch) => (
                <button
                  key={`${ch.subjectCode}-${ch.slug}`}
                  type="button"
                  onClick={() =>
                    navigateCurriculum({
                      level: 'chapter',
                      year: activeYear,
                      subjectCode: ch.subjectCode,
                      chapterSlug: ch.slug,
                    })
                  }
                  className="w-full text-left bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] hover:border-[#167B56] dark:hover:border-[#34D399] rounded-2xl px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] truncate">
                      {ch.subjectName} · {ch.unit}
                    </p>
                    <p className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 truncate">
                      {ch.title}
                    </p>
                    <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] mt-1 tabular-nums">
                      {ch.nodes.length} competencies · {ch.notes.length} notes · {ch.mcqs.length}{' '}
                      MCQs
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#146548] dark:text-[#6EE7B7] shrink-0" />
                </button>
              ))
            )}
          </div>
        )}

        {/* TAB: CBDC COMPETENCIES */}
        {yearTab === 'competencies' && (
          <div className="space-y-2.5">
            {yearNodes.map((node) => {
              const st = statusMap.get(node.id) || 'not_started';
              const targetChapters = buildSubjectChapters(
                node.subjectCode,
                yearNodes,
                yearNotes,
                yearQuestions
              );
              const matched = targetChapters.find((c) => c.nodes.some((n) => n.id === node.id));
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() =>
                    navigateCurriculum({
                      level: 'chapter',
                      year: activeYear,
                      subjectCode: node.subjectCode,
                      chapterSlug: matched?.slug || slugifySegment(node.chapter || node.topic),
                    })
                  }
                  className="w-full text-left bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] hover:border-[#167B56] dark:hover:border-[#34D399] rounded-2xl px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#146548] dark:text-[#6EE7B7]">
                        {node.competencyCode}
                      </span>
                      <span className="text-[#5B776B] dark:text-[#8FAEA0] truncate">
                        {node.subjectName}
                      </span>
                    </div>
                    <p className="font-display text-sm sm:text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-1">
                      {node.topic}
                    </p>
                    <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] mt-0.5 truncate">
                      {node.unit} · {node.chapter}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5B776B] dark:text-[#8FAEA0] shrink-0">
                    {st === 'completed' && (
                      <CheckCircle2 className="w-4 h-4 text-[#167B56] dark:text-[#34D399]" />
                    )}
                    {st === 'in_progress' && <Clock className="w-4 h-4 text-amber-600" />}
                    {st === 'not_started' && <Circle className="w-4 h-4 opacity-50" />}
                    <ArrowRight className="w-4 h-4 text-[#146548] dark:text-[#6EE7B7]" />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* TAB: STUDY NOTES */}
        {yearTab === 'notes' && (
          <NoteAccordionList
            notesList={yearNotes}
            readNoteIds={readNoteIds}
            bookmarkedNoteIds={bookmarkedNoteIds}
            onToggleBookmark={(n) => void toggleNoteBookmark(n)}
            onMarkRead={(n) => void markNoteRead(n)}
          />
        )}

        {/* TAB: MCQS */}
        {yearTab === 'mcqs' && (
          <PracticeQuestionList
            items={yearMcqs}
            mode="mcq"
            onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
          />
        )}

        {/* TAB: PYQS */}
        {yearTab === 'pyqs' && (
          <PracticeQuestionList
            items={yearPyqs}
            mode="pyq"
            onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
          />
        )}
      </div>
    );
  }

  // Resolve Subject strictly within the active professional year
  const subjectCodeFromRoute =
    curriculumRoute.level === 'subject' || curriculumRoute.level === 'chapter'
      ? curriculumRoute.subjectCode
      : '';
  const subject =
    yearSubjects.find((s) => s.code === subjectCodeFromRoute) || yearSubjects[0];

  const subjectNodes = yearNodes.filter((n) => n.subjectCode === subject.code);
  const subjectNotes = yearNotes.filter((n) => n.subjectCode === subject.code);
  const subjectQuestions = yearQuestions.filter((q) => q.subjectCode === subject.code);
  const subjectMcqs = subjectQuestions.filter((q) => q.questionFormat === 'mcq');
  const subjectPyqs = subjectQuestions.filter(
    (q) =>
      q.sourceType === 'verified_pyq' ||
      q.sourceType === 'reconstructed_pyq' ||
      q.questionFormat !== 'mcq'
  );
  const subjectDone = subjectNodes.filter((n) => statusMap.get(n.id) === 'completed').length;
  const subjectPct =
    subjectNodes.length > 0 ? Math.round((subjectDone / subjectNodes.length) * 100) : 0;

  const subjectChapters = buildSubjectChapters(
    subject.code,
    yearNodes,
    yearNotes,
    yearQuestions
  );

  const parentBreadcrumbs = access.canSwitchYears
    ? [
        { label: 'Home', onClick: goHome },
        {
          label: libraryCrumbLabel,
          onClick: () => navigateCurriculum({ level: 'select' }),
        },
        {
          label: yearInfo.breadcrumb,
          onClick: () => navigateCurriculum({ level: 'year', year: activeYear }),
        },
      ]
    : [
        { label: 'Home', onClick: goHome },
        {
          label: yearInfo.pageTitle,
          onClick: () => navigateCurriculum({ level: 'year', year: activeYear }),
        },
      ];

  // =========================================================================
  // PAGE 3: DEDICATED SUBJECT PAGE (/bhms-curriculum/1st-professional/HomUG-AN)
  // =========================================================================
  if (effectiveLevel === 'subject') {
    // Group chapters by unit
    const unitsMap = new Map<string, ChapterBundle[]>();
    for (const ch of subjectChapters) {
      const list = unitsMap.get(ch.unit) || [];
      list.push(ch);
      unitsMap.set(ch.unit, list);
    }
    const groupedUnits = Array.from(unitsMap.entries());

    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <BreadcrumbNav items={[...parentBreadcrumbs, { label: subject.shortName }]} />

          <div className="bg-white dark:bg-[#14221C] border border-[#DFECE4] dark:border-[#21362D] rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold text-[#146548] dark:text-[#6EE7B7]">
                  {yearInfo.pageTitle} · {subject.officialCode || subject.code}
                  {subject.teachingHours ? ` · ${subject.teachingHours}` : ''}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0] mt-1">
                  {subject.name}
                </h1>
                <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0]">
                  {subject.nchPaperStructure}
                </p>
                {subject.officialPdfUrl && (
                  <a
                    href={subject.officialPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline"
                  >
                    Official NCH CBDC Syllabus PDF
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <span className="font-mono text-base font-bold text-[#146548] dark:text-[#6EE7B7] tabular-nums shrink-0">
                {subjectPct}% Complete
              </span>
            </div>

            <div className="h-2 w-full bg-[#E6F1EA] dark:bg-[#1E332B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full transition-all"
                style={{ width: `${subjectPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Subject-Scoped Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#DFECE4] dark:border-[#21362D] pb-3">
          {(
            [
              { id: 'chapters', label: `Units & Chapters (${subjectChapters.length})` },
              { id: 'notes', label: `Study Notes (${subjectNotes.length})` },
              { id: 'mcqs', label: `MCQs (${subjectMcqs.length})` },
              { id: 'pyqs', label: `PYQs (${subjectPyqs.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubjectTab(t.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                subjectTab === t.id
                  ? 'bg-[#145C42] text-white dark:bg-[#34D399] dark:text-[#0D1612]'
                  : 'text-[#4F6B5F] dark:text-[#98B4A7] hover:bg-[#EAF4EE] dark:hover:bg-[#192D25]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {subjectTab === 'chapters' && (
          <div className="space-y-6">
            {groupedUnits.length === 0 ? (
              <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 text-sm text-[#5B776B] dark:text-[#8FAEA0]">
                No units or chapters have been published for {subject.shortName} yet.
              </div>
            ) : (
              groupedUnits.map(([unitTitle, chapters]) => (
                <section key={unitTitle} className="space-y-3">
                  <h2 className="font-display text-sm font-bold text-[#146548] dark:text-[#6EE7B7] inline-flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    {unitTitle}
                  </h2>

                  <div className="space-y-2.5">
                    {chapters.map((ch) => {
                      const doneInChapter = ch.nodes.filter(
                        (n) => statusMap.get(n.id) === 'completed'
                      ).length;
                      return (
                        <button
                          key={ch.slug}
                          type="button"
                          onClick={() =>
                            navigateCurriculum({
                              level: 'chapter',
                              year: activeYear,
                              subjectCode: subject.code,
                              chapterSlug: ch.slug,
                            })
                          }
                          className="w-full text-left bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] hover:border-[#167B56] dark:hover:border-[#34D399] rounded-2xl px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0]">
                              {ch.title}
                            </p>
                            <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] mt-1 tabular-nums">
                              {doneInChapter}/{ch.nodes.length} competencies · {ch.notes.length}{' '}
                              notes · {ch.mcqs.length} MCQs · {ch.pyqs.length} PYQs
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] shrink-0">
                            Open
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </div>
        )}

        {subjectTab === 'notes' && (
          <NoteAccordionList
            notesList={subjectNotes}
            readNoteIds={readNoteIds}
            bookmarkedNoteIds={bookmarkedNoteIds}
            onToggleBookmark={(n) => void toggleNoteBookmark(n)}
            onMarkRead={(n) => void markNoteRead(n)}
          />
        )}

        {subjectTab === 'mcqs' && (
          <PracticeQuestionList
            items={subjectMcqs}
            mode="mcq"
            onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
          />
        )}

        {subjectTab === 'pyqs' && (
          <PracticeQuestionList
            items={subjectPyqs}
            mode="pyq"
            onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // PAGE 4: DEDICATED CHAPTER PAGE
  // (/bhms-curriculum/1st-professional/HomUG-AN/:chapterSlug)
  // Shows ONLY that chapter's competencies, notes, MCQs, and PYQs
  // =========================================================================
  const chapterSlugFromRoute =
    curriculumRoute.level === 'chapter' ? curriculumRoute.chapterSlug : '';
  const chapterIndex = Math.max(
    0,
    subjectChapters.findIndex((c) => c.slug === chapterSlugFromRoute)
  );
  const chapter = subjectChapters[chapterIndex];
  const prevChapter = chapterIndex > 0 ? subjectChapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex >= 0 && chapterIndex < subjectChapters.length - 1
      ? subjectChapters[chapterIndex + 1]
      : null;

  if (!chapter) {
    return (
      <div className="space-y-4">
        <BreadcrumbNav
          items={[
            ...parentBreadcrumbs,
            {
              label: subject.shortName,
              onClick: () =>
                navigateCurriculum({
                  level: 'subject',
                  year: activeYear,
                  subjectCode: subject.code,
                }),
            },
          ]}
        />
        <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 space-y-3">
          <p className="text-sm font-semibold text-[#112A22] dark:text-[#ECF5F0]">
            Chapter not found in {subject.shortName}.
          </p>
          <button
            type="button"
            onClick={() =>
              navigateCurriculum({
                level: 'subject',
                year: activeYear,
                subjectCode: subject.code,
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {subject.shortName}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Breadcrumb & Chapter Header */}
      <div className="space-y-3">
        <BreadcrumbNav
          items={[
            ...parentBreadcrumbs,
            {
              label: subject.shortName,
              onClick: () =>
                navigateCurriculum({
                  level: 'subject',
                  year: activeYear,
                  subjectCode: subject.code,
                }),
            },
            { label: chapter.title },
          ]}
        />

        <div className="bg-white dark:bg-[#14221C] border border-[#DFECE4] dark:border-[#21362D] rounded-2xl p-6 space-y-2">
          <p className="text-xs font-mono font-semibold text-[#146548] dark:text-[#6EE7B7]">
            {yearInfo.pageTitle} · {subject.shortName} · {chapter.unit}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0]">
            {chapter.title}
          </h1>
        </div>
      </div>

      {/* SECTION 1: CBDC COMPETENCIES FOR THIS CHAPTER */}
      {chapter.nodes.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
            CBDC Competencies ({chapter.nodes.length})
          </h2>

          <div className="space-y-4">
            {chapter.nodes.map((node) => {
              const st = statusMap.get(node.id) || 'not_started';
              return (
                <div
                  key={node.id}
                  className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-6 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#146548] dark:text-[#6EE7B7]">
                        {node.competencyCode} · Miller Level: {node.millerLevel}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] mt-1">
                        {node.topic}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-[#F3F8F5] dark:bg-[#182A23] border border-[#DCEAE0] dark:border-[#243B32] rounded-xl self-start shrink-0">
                      {(
                        [
                          { id: 'not_started', label: 'Not Started' },
                          { id: 'in_progress', label: 'In Progress' },
                          { id: 'completed', label: 'Completed' },
                        ] as { id: CompetencyProgressStatus; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => void setCompetencyStatus(node, opt.id)}
                          className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                            st === opt.id
                              ? 'bg-[#145C42] text-white dark:bg-[#34D399] dark:text-[#0D1612]'
                              : 'text-[#526E62] dark:text-[#96B5A7] hover:text-[#112A22] dark:hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-[#1D3B2F] dark:text-[#D5EAE0] leading-relaxed">
                    {node.description}
                  </p>

                  {node.learningObjectives.length > 0 && (
                    <div>
                      <h4 className="text-xs font-mono text-[#6B8579] dark:text-[#86A496] mb-2">
                        Specific Learning Objectives
                      </h4>
                      <ul className="space-y-1.5 list-disc pl-5 text-sm text-[#1D3B2F] dark:text-[#D5EAE0]">
                        {node.learningObjectives.map((obj, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {obj}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {node.expectedOutcomes && (
                    <div>
                      <h4 className="text-xs font-mono text-[#6B8579] dark:text-[#86A496] mb-1">
                        Expected Learning Outcomes
                      </h4>
                      <p className="text-sm text-[#4F6B5F] dark:text-[#98B4A7] leading-relaxed">
                        {node.expectedOutcomes}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-[#F6FAF7] dark:bg-[#182A23] border border-[#E2EFE7] dark:border-[#243B32]">
                      <p className="text-xs font-mono text-[#6B8579] dark:text-[#86A496] mb-1">
                        Teaching-Learning Methods
                      </p>
                      <p className="text-xs text-[#1D3B2F] dark:text-[#D5EAE0] leading-relaxed">
                        {node.tlMethods}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F6FAF7] dark:bg-[#182A23] border border-[#E2EFE7] dark:border-[#243B32]">
                      <p className="text-xs font-mono text-[#6B8579] dark:text-[#86A496] mb-1">
                        Assessment Methods
                      </p>
                      <p className="text-xs text-[#1D3B2F] dark:text-[#D5EAE0] leading-relaxed">
                        {node.assessmentMethods}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 2: STUDY NOTES FOR THIS CHAPTER */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
          Study Notes ({chapter.notes.length})
        </h2>
        <NoteAccordionList
          notesList={chapter.notes}
          readNoteIds={readNoteIds}
          bookmarkedNoteIds={bookmarkedNoteIds}
          onToggleBookmark={(n) => void toggleNoteBookmark(n)}
          onMarkRead={(n) => void markNoteRead(n)}
        />
      </section>

      {/* SECTION 3: MCQS & PRACTICE QUESTIONS FOR THIS CHAPTER */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
          <ClipboardCheck className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
          MCQs &amp; Practice Questions ({chapter.mcqs.length})
        </h2>
        <PracticeQuestionList
          items={chapter.mcqs}
          mode="mcq"
          onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
        />
      </section>

      {/* SECTION 4: PREVIOUS YEAR QUESTIONS FOR THIS CHAPTER */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
          Previous Year Questions ({chapter.pyqs.length})
        </h2>
        <PracticeQuestionList
          items={chapter.pyqs}
          mode="pyq"
          onRecordIncorrect={(q) => void recordIncorrectQuestion(q)}
        />
      </section>

      {/* Chapter-to-Chapter Footer Navigation (Strictly Within Same Subject) */}
      <div className="pt-4 border-t border-[#DFECE4] dark:border-[#21362D] flex flex-wrap items-center justify-between gap-3">
        {prevChapter ? (
          <button
            type="button"
            onClick={() =>
              navigateCurriculum({
                level: 'chapter',
                year: activeYear,
                subjectCode: subject.code,
                chapterSlug: prevChapter.slug,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#145C42] dark:text-[#6EE7B7] bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#243B32] hover:border-[#167B56] rounded-xl cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {prevChapter.title}
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              navigateCurriculum({
                level: 'subject',
                year: activeYear,
                subjectCode: subject.code,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#4F6B5F] dark:text-[#98B4A7] hover:text-[#112A22] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All {subject.shortName} Chapters
          </button>
        )}

        {nextChapter && (
          <button
            type="button"
            onClick={() =>
              navigateCurriculum({
                level: 'chapter',
                year: activeYear,
                subjectCode: subject.code,
                chapterSlug: nextChapter.slug,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#145C42] hover:bg-[#0F4934] rounded-xl cursor-pointer"
          >
            {nextChapter.title}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
