import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  ListTree,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  FINAL_BHMS_ANSWER_REGISTRY,
  FINAL_BHMS_EXAM_PAPERS,
  FINAL_BHMS_SEARCH_INDEX,
  FINAL_BHMS_SUBJECTS,
  FINAL_BHMS_YEARS,
  getPaperDisplayTitle,
  resolveQuestionAnswers,
  type FinalBhmsExamPaper,
  type FinalBhmsSubjectId,
  type ModelAnswerEntry,
  type PaperQuestionItem,
  type ResolvedAnswerBlock,
} from '../data/finalBhmsPyq';
import { FinalBhmsPaperEditorDrawer } from './FinalBhmsPaperEditorDrawer';

const BOOKMARKS_KEY = 'ayush_final_bhms_paper_bookmarks_v2';
const CUSTOM_PAPERS_KEY = 'ayush_final_bhms_custom_papers_v1';

/** Safe inline text renderer for **bold**, *italic*, and `rubric` code tokens. */
function renderRichInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0F2744] dark:text-[#F1F5FB]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#1B3A63] dark:text-[#D5E1F2]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.87em] px-1.5 py-0.5 rounded bg-[#F5F7FA] dark:bg-[#152236] text-[#0F2744] dark:text-[#E7C983] border border-[#E2E8F0] dark:border-[#243752]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function ModelAnswerBlockView({ block }: { block: ResolvedAnswerBlock }) {
  const entry: ModelAnswerEntry = block.entry;
  return (
    <div className="pt-4 first:pt-0 border-t first:border-t-0 border-[#E2E8F0] dark:border-[#22344E]">
      {/* Sub-part / OR header when present */}
      {(block.label || block.isOrAlternative) && (
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#B88E3E] dark:text-[#D8B268]">
            {block.label}
            {block.prompt ? (
              <span className="ml-2 normal-case tracking-normal font-semibold text-[#0F2744] dark:text-[#E8EFF8]">
                — {block.prompt}
              </span>
            ) : null}
          </div>
          {block.marks && (
            <span className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              {block.marks} Marks
            </span>
          )}
        </div>
      )}

      {/* Answer title */}
      <h4 className="text-[15px] font-bold text-[#0F2744] dark:text-[#F1F5FB] leading-snug">
        {entry.title}
      </h4>

      {/* Definition / Core Concept */}
      {entry.definition && (
        <div className="mt-2.5 px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#111E33] border border-[#E2E8F0] dark:border-[#22344E]">
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#B88E3E] dark:text-[#D8B268] mb-1">
            Definition &amp; Core Concept
          </p>
          <p className="text-[13.5px] leading-relaxed text-[#1E293B] dark:text-[#D9E3F0]">
            {renderRichInline(entry.definition)}
          </p>
        </div>
      )}

      {/* Structured Sections */}
      <div className="mt-3 space-y-3.5">
        {entry.sections.map((sec, sIdx) => (
          <div key={sIdx} className="space-y-1.5">
            <h5 className="text-[13.5px] font-bold text-[#0F2744] dark:text-[#E2ECF9] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B88E3E] shrink-0" aria-hidden="true" />
              <span>{sec.heading}</span>
            </h5>

            {sec.paragraphs?.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-[13.5px] leading-relaxed text-[#334155] dark:text-[#CBD5E1] pl-3.5"
              >
                {renderRichInline(para)}
              </p>
            ))}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-1.5 pl-3.5">
                {sec.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-[13.5px] leading-relaxed text-[#334155] dark:text-[#CBD5E1] flex items-start gap-2"
                  >
                    <span className="text-[#B88E3E] font-bold mt-[1px] select-none">•</span>
                    <span>{renderRichInline(bullet)}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="mt-2 overflow-x-auto rounded-lg border border-[#DCE4EE] dark:border-[#243752]">
                <table className="w-full text-left border-collapse text-[12.5px]">
                  <thead>
                    <tr className="bg-[#0F2744] text-white dark:bg-[#172B47]">
                      {sec.table.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-3 py-2 font-semibold border-r last:border-r-0 border-white/15 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#22344E]">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={
                          rIdx % 2 === 0
                            ? 'bg-white dark:bg-[#0D1829]'
                            : 'bg-[#F8FAFC] dark:bg-[#111E33]'
                        }
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3 py-2 align-top leading-snug border-r last:border-r-0 border-[#E2E8F0] dark:border-[#22344E] ${
                              cIdx === 0
                                ? 'font-semibold text-[#0F2744] dark:text-[#F1F5FB]'
                                : 'text-[#334155] dark:text-[#CBD5E1]'
                            }`}
                          >
                            {renderRichInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sec.diagram && (
              <div className="mt-2 rounded-lg border border-[#DCE4EE] dark:border-[#243752] bg-[#F8FAFC] dark:bg-[#0B1320] p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#B88E3E] dark:text-[#D8B268] mb-2">
                  Diagram: {sec.diagram.title}
                </p>
                <pre className="text-[11.5px] leading-snug font-mono text-[#0F2744] dark:text-[#D5E1F2] overflow-x-auto whitespace-pre">
                  {sec.diagram.ascii}
                </pre>
                {sec.diagram.caption && (
                  <p className="mt-2 text-[11.5px] italic text-[#64748B] dark:text-[#94A3B8]">
                    {sec.diagram.caption}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Clinical Note & Conclusion */}
      {entry.clinicalNote && (
        <div className="mt-3 px-3.5 py-2.5 rounded-lg bg-[#FDFBF5] dark:bg-[#1B1D16] border border-[#E8D9B5] dark:border-[#4A3D21]">
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#9A7228] dark:text-[#E5C173] mr-2">
            Exam Pearl:
          </span>
          <span className="text-[13px] text-[#334155] dark:text-[#E2D9C2]">
            {renderRichInline(entry.clinicalNote)}
          </span>
        </div>
      )}

      {entry.conclusion && (
        <p className="mt-2.5 text-[13px] leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          <strong className="text-[#0F2744] dark:text-[#E2ECF9]">Conclusion: </strong>
          {renderRichInline(entry.conclusion)}
        </p>
      )}
    </div>
  );
}

interface QuestionCardProps {
  paperId: string;
  question: PaperQuestionItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  anchorId: string;
  isHighlighted: boolean;
}

function PaperQuestionArticle({
  question,
  isExpanded,
  onToggleExpand,
  isBookmarked,
  onToggleBookmark,
  anchorId,
  isHighlighted,
}: QuestionCardProps) {
  const answerBlocks = useMemo(
    () => resolveQuestionAnswers(question, FINAL_BHMS_ANSWER_REGISTRY),
    [question]
  );

  return (
    <article
      id={anchorId}
      className={`scroll-mt-24 rounded-xl border transition-colors ${
        isHighlighted
          ? 'border-[#B88E3E] ring-1 ring-[#B88E3E]/40 bg-white dark:bg-[#0F1A2C]'
          : 'border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C]'
      }`}
    >
      {/* Optional Section Banner (e.g., SECTION – A / SECTION – B) */}
      {question.sectionBanner && (
        <div className="px-5 py-2 bg-[#0F2744] text-white dark:bg-[#162B47] rounded-t-[11px] flex items-center justify-between">
          <span className="text-xs font-bold tracking-[0.16em] uppercase">
            {question.sectionBanner}
          </span>
        </div>
      )}

      {/* Question Prompt Block */}
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-sm font-bold text-[#0F2744] dark:text-[#E7C983] font-mono">
                {question.numberLabel}
              </span>
              <span className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                · {question.marks} {question.marks.includes('=') ? 'Marks' : 'Marks'}
              </span>
            </div>

            <h3 className="mt-1.5 text-[15.5px] sm:text-[16.5px] font-semibold text-[#0F2744] dark:text-[#F8FAFC] leading-snug">
              {question.prompt}
            </h3>

            {/* Sub-parts matching exact exam paper numbering */}
            {question.subParts && question.subParts.length > 0 && (
              <div className="mt-3 space-y-1.5 pl-1 sm:pl-3">
                {question.subParts.map((sp, spIdx) => (
                  <div key={spIdx} className="text-[14px] text-[#1E293B] dark:text-[#D5E1F2]">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-[#0F2744] dark:text-[#E7C983] font-mono text-[13px] shrink-0">
                          {sp.label}
                        </span>
                        <span>{sp.text}</span>
                      </div>
                      {sp.marks && (
                        <span className="text-[11.5px] font-mono text-[#64748B] dark:text-[#94A3B8] shrink-0">
                          [{sp.marks}]
                        </span>
                      )}
                    </div>

                    {sp.nestedParts && sp.nestedParts.length > 0 && (
                      <div className="mt-1 ml-6 space-y-1">
                        {sp.nestedParts.map((np, npIdx) => (
                          <div
                            key={npIdx}
                            className="flex items-baseline justify-between gap-3 text-[13.5px] text-[#334155] dark:text-[#CBD5E1]"
                          >
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono text-[12.5px] font-semibold text-[#B88E3E]">
                                {np.label}
                              </span>
                              <span>{np.text}</span>
                            </div>
                            {np.marks && (
                              <span className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                                [{np.marks}]
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* OR Alternative */}
            {question.orAlternative && (
              <div className="mt-3.5 pt-3 border-t border-dashed border-[#CBD5E1] dark:border-[#2A3F5F]">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#B88E3E] mb-1">
                  OR
                </span>
                <p className="text-[15px] font-semibold text-[#0F2744] dark:text-[#F1F5FB] leading-snug">
                  {question.orAlternative.prompt}
                </p>
              </div>
            )}
          </div>

          {/* Right actions: Bookmark + Toggle Model Answer */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleBookmark}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark this question'}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this question'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-[#B88E3E] bg-[#FAF5E8] dark:bg-[#2A2416] text-[#B88E3E]'
                  : 'border-[#E2E8F0] dark:border-[#243752] text-[#64748B] dark:text-[#94A3B8] hover:border-[#B88E3E]/60 hover:text-[#0F2744] dark:hover:text-[#F1F5FB]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Toggle bar */}
        <div className="mt-4 pt-3 border-t border-[#EDF2F7] dark:border-[#1B2B42] flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#B88E3E] dark:text-[#D8B268]">
            Model Answer · {answerBlocks.length}{' '}
            {answerBlocks.length === 1 ? 'Structured Solution' : 'Part-Wise Solutions'}
          </span>
          <button
            type="button"
            onClick={onToggleExpand}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2744] dark:text-[#D5E1F2] hover:text-[#B88E3E] dark:hover:text-[#E7C983] transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Collapse Answer
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                View Model Answer
              </>
            )}
          </button>
        </div>
      </div>

      {/* Model Answer Body */}
      {isExpanded && (
        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E8EEF5] dark:border-[#1C2C44] bg-[#FCFDFE] dark:bg-[#0C1626] rounded-b-[11px] space-y-5">
          {answerBlocks.map((block, idx) => (
            <ModelAnswerBlockView key={idx} block={block} />
          ))}
        </div>
      )}
    </article>
  );
}

export function FinalBhmsPyqSection() {
  // Custom papers persisted in localStorage for easy updates
  const [customPapers, setCustomPapers] = useState<FinalBhmsExamPaper[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_PAPERS_KEY);
      return raw ? (JSON.parse(raw) as FinalBhmsExamPaper[]) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const allPapers = useMemo(() => {
    const customById = new Map(customPapers.map((p) => [p.id, p]));
    const baseMerged = FINAL_BHMS_EXAM_PAPERS.map((p) => customById.get(p.id) ?? p);
    const extraCustom = customPapers.filter(
      (cp) => !FINAL_BHMS_EXAM_PAPERS.some((bp) => bp.id === cp.id)
    );
    return [...extraCustom, ...baseMerged];
  }, [customPapers]);

  const [activeSubjectId, setActiveSubjectId] = useState<FinalBhmsSubjectId>('community_medicine');
  const [activePaperLabel, setActivePaperLabel] = useState<string>('ALL');
  const [activePaperId, setActivePaperId] = useState<string>(
    () => FINAL_BHMS_EXAM_PAPERS.find((p) => p.subjectId === 'community_medicine')?.id ?? ''
  );

  // Reading / Self-Test mode
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(true);
  const [answerOverrides, setAnswerOverrides] = useState<Record<string, boolean>>({});

  // Search & Global Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterYear, setFilterYear] = useState<number | 'ALL'>('ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(false);

  // TOC & Editor UI state
  const [activeAnchorId, setActiveAnchorId] = useState<string>('');
  const [highlightedAnchorId, setHighlightedAnchorId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);
  const [editingPaper, setEditingPaper] = useState<FinalBhmsExamPaper | null>(null);

  const paperTopRef = useRef<HTMLDivElement | null>(null);

  // Save bookmarks & custom papers
  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PAPERS_KEY, JSON.stringify(customPapers));
    } catch {
      // Ignore storage quota issues
    }
  }, [customPapers]);

  // Papers within active subject
  const subjectPapers = useMemo(() => {
    return allPapers
      .filter((p) => p.subjectId === activeSubjectId)
      .sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year;
        if (a.paperLabel !== b.paperLabel) return a.paperLabel.localeCompare(b.paperLabel);
        return (a.setLabel ?? '').localeCompare(b.setLabel ?? '');
      });
  }, [allPapers, activeSubjectId]);

  const distinctPaperLabels = useMemo(() => {
    const labels = Array.from(new Set(subjectPapers.map((p) => p.paperLabel))).sort();
    return labels;
  }, [subjectPapers]);

  const filteredSubjectPapers = useMemo(() => {
    if (activePaperLabel === 'ALL' || distinctPaperLabels.length <= 1) return subjectPapers;
    return subjectPapers.filter((p) => p.paperLabel === activePaperLabel);
  }, [subjectPapers, activePaperLabel, distinctPaperLabels.length]);

  const activePaper = useMemo(() => {
    return (
      filteredSubjectPapers.find((p) => p.id === activePaperId) ??
      subjectPapers.find((p) => p.id === activePaperId) ??
      filteredSubjectPapers[0] ??
      allPapers[0]
    );
  }, [filteredSubjectPapers, subjectPapers, activePaperId, allPapers]);

  // Keep activePaperId synchronized when switching subject or paper number
  useEffect(() => {
    if (activePaper && activePaper.id !== activePaperId) {
      setActivePaperId(activePaper.id);
    }
  }, [activePaper, activePaperId]);

  // Reset per-question overrides when changing active paper
  useEffect(() => {
    setAnswerOverrides({});
    if (activePaper?.questions[0]) {
      setActiveAnchorId(`q-${activePaper.id}-${activePaper.questions[0].id}`);
    }
  }, [activePaper?.id]);

  // Track active question in TOC while scrolling
  useEffect(() => {
    if (!activePaper) return;
    const ids = activePaper.questions.map((q) => `q-${activePaper.id}-${q.id}`);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveAnchorId(visible[0].target.id);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0.05 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [activePaper]);

  const subjectPaperCounts = useMemo(() => {
    const counts: Record<FinalBhmsSubjectId, number> = {
      community_medicine: 0,
      materia_medica: 0,
      organon: 0,
      practice_of_medicine: 0,
      repertory: 0,
    };
    for (const p of allPapers) counts[p.subjectId] += 1;
    return counts;
  }, [allPapers]);

  const totalQuestionsCount = useMemo(
    () => allPapers.reduce((acc, p) => acc + p.questions.length, 0),
    [allPapers]
  );

  // Search mode activates when search query, year filter, or bookmarks-only filter is active
  const isSearchFilterMode =
    searchQuery.trim().length > 0 || filterYear !== 'ALL' || bookmarkedOnly;

  const searchResults = useMemo(() => {
    if (!isSearchFilterMode) return [];
    const q = searchQuery.trim().toLowerCase();
    const bookmarkSet = new Set(bookmarks);

    // Combine static search index + any custom papers
    const customEntries = customPapers.flatMap((paper) =>
      paper.questions.map((item) => ({
        id: `${paper.id}__${item.id}`,
        paperId: paper.id,
        subjectId: paper.subjectId,
        subjectName: paper.subjectName,
        paperLabel: paper.paperLabel,
        year: paper.year,
        setLabel: paper.setLabel,
        questionNumber: item.numberLabel,
        marks: item.marks,
        question: item.prompt,
        searchableText: `${item.prompt} ${item.inlineAnswer?.title ?? ''} ${item.inlineAnswer?.definition ?? ''}`.toLowerCase(),
        keywords: item.keywords ?? [],
      }))
    );

    const combined = [...customEntries, ...FINAL_BHMS_SEARCH_INDEX];

    return combined.filter((entry) => {
      if (filterYear !== 'ALL' && entry.year !== filterYear) return false;
      if (bookmarkedOnly && !bookmarkSet.has(entry.id)) return false;
      if (!q) return true;
      return (
        entry.searchableText.includes(q) ||
        entry.question.toLowerCase().includes(q) ||
        entry.subjectName.toLowerCase().includes(q) ||
        String(entry.year).includes(q)
      );
    });
  }, [isSearchFilterMode, searchQuery, filterYear, bookmarkedOnly, bookmarks, customPapers]);

  const handleSelectSubject = (subjId: FinalBhmsSubjectId) => {
    setActiveSubjectId(subjId);
    const subjList = allPapers
      .filter((p) => p.subjectId === subjId)
      .sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year;
        if (a.paperLabel !== b.paperLabel) return a.paperLabel.localeCompare(b.paperLabel);
        return (a.setLabel ?? '').localeCompare(b.setLabel ?? '');
      });
    const labels = Array.from(new Set(subjList.map((p) => p.paperLabel))).sort();
    const defaultLabel = labels.length > 1 ? labels[0] : 'ALL';
    setActivePaperLabel(defaultLabel);
    const first =
      subjList.find((p) => defaultLabel === 'ALL' || p.paperLabel === defaultLabel) ?? subjList[0];
    if (first) setActivePaperId(first.id);
    setSearchQuery('');
    setFilterYear('ALL');
    setBookmarkedOnly(false);
  };

  const handleSelectPaperLabel = (label: string) => {
    setActivePaperLabel(label);
    const matching = subjectPapers.filter((p) => label === 'ALL' || p.paperLabel === label);
    if (matching[0]) setActivePaperId(matching[0].id);
  };

  const handleJumpToQuestion = (paperId: string, questionId: string) => {
    const targetPaper = allPapers.find((p) => p.id === paperId);
    if (!targetPaper) return;
    setActiveSubjectId(targetPaper.subjectId);
    setActivePaperLabel(targetPaper.paperLabel);
    setActivePaperId(targetPaper.id);
    setSearchQuery('');
    setFilterYear('ALL');
    setBookmarkedOnly(false);

    const anchor = `q-${targetPaper.id}-${questionId}`;
    setHighlightedAnchorId(anchor);
    setTimeout(() => {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    setTimeout(() => setHighlightedAnchorId(''), 3000);
  };

  const scrollToAnchor = (anchorId: string) => {
    setMobileTocOpen(false);
    setActiveAnchorId(anchorId);
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleBookmark = (paperId: string, questionId: string) => {
    const key = `${paperId}__${questionId}`;
    setBookmarks((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const toggleQuestionExpanded = (qId: string) => {
    setAnswerOverrides((prev) => {
      const current = prev[qId] ?? showAllAnswers;
      return { ...prev, [qId]: !current };
    });
  };

  const handleToggleGlobalAnswers = () => {
    setShowAllAnswers((prev) => !prev);
    setAnswerOverrides({});
  };

  const handleSaveCustomPaper = (paper: FinalBhmsExamPaper) => {
    setCustomPapers((prev) => {
      const exists = prev.some((p) => p.id === paper.id);
      return exists ? prev.map((p) => (p.id === paper.id ? paper : p)) : [paper, ...prev];
    });
    setActiveSubjectId(paper.subjectId);
    setActivePaperLabel('ALL');
    setActivePaperId(paper.id);
  };

  const handleDeleteCustomPaper = (paperId: string) => {
    setCustomPapers((prev) => prev.filter((p) => p.id !== paperId));
  };

  // Previous / Next paper in current filtered subject list
  const activePaperIndex = filteredSubjectPapers.findIndex((p) => p.id === activePaper?.id);
  const prevPaper = activePaperIndex > 0 ? filteredSubjectPapers[activePaperIndex - 1] : null;
  const nextPaper =
    activePaperIndex >= 0 && activePaperIndex < filteredSubjectPapers.length - 1
      ? filteredSubjectPapers[activePaperIndex + 1]
      : null;

  const navigateAdjacentPaper = (target: FinalBhmsExamPaper) => {
    setActivePaperId(target.id);
    paperTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSubjectMeta =
    FINAL_BHMS_SUBJECTS.find((s) => s.id === activeSubjectId) ?? FINAL_BHMS_SUBJECTS[0];

  return (
    <section
      aria-label="Final BHMS Previous Year Questions and Model Answers"
      className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-[#1E293B] dark:text-[#E2E8F0]"
    >
      {/* Masthead Header */}
      <header className="pb-6 border-b border-[#DCE4EE] dark:border-[#22344E]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B88E3E] dark:text-[#D8B268]">
              AYUSH UNIVERSE | Your Learning Hub for Homoeopathy.
            </p>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0F2744] dark:text-[#F8FAFC] leading-tight">
              Final BHMS – Previous Year Questions &amp; Model Answers
            </h1>
            <p className="mt-2 text-xs sm:text-[13.5px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Dr. Bhimrao Ambedkar University, Agra · {allPapers.length} Complete Question Papers ·{' '}
              {totalQuestionsCount} Original Questions with Structured Model Answers · 2010–2019
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleGlobalAnswers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] text-xs font-semibold text-[#0F2744] dark:text-[#E2ECF9] hover:border-[#B88E3E] transition-colors cursor-pointer"
            >
              {showAllAnswers ? (
                <>
                  <EyeOff className="w-3.5 h-3.5 text-[#B88E3E]" />
                  Self-Test Mode (Hide Answers)
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#B88E3E]" />
                  Show All Model Answers
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingPaper(null);
                setEditorOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F2744] hover:bg-[#16365E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#E7C983]" />
              Add PYQ Paper
            </button>
          </div>
        </div>
      </header>

      {/* Subject-Wise Navigation Tabs */}
      <nav
        aria-label="Final BHMS Subjects"
        className="mt-5 border-b border-[#DCE4EE] dark:border-[#22344E] overflow-x-auto"
      >
        <div className="flex items-center gap-1 sm:gap-2 min-w-max">
          {FINAL_BHMS_SUBJECTS.map((subj) => {
            const active = activeSubjectId === subj.id && !isSearchFilterMode;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => handleSelectSubject(subj.id)}
                className={`relative px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                  active
                    ? 'border-[#B88E3E] text-[#0F2744] dark:text-[#F8FAFC]'
                    : 'border-transparent text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F2744] dark:hover:text-[#E2E8F0]'
                }`}
              >
                <span>{subj.shortName}</span>
                <span className="ml-1.5 text-[11px] font-mono text-[#94A3B8] dark:text-[#64748B]">
                  ({subjectPaperCounts[subj.id]})
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Search & Filter Control Strip */}
      <div className="mt-4 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any question, disease, drug, aphorism, or rubric across all 102 papers..."
            className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] text-sm text-[#0F2744] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#B88E3E]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#0F2744] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by Examination Year"
            value={filterYear}
            onChange={(e) =>
              setFilterYear(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))
            }
            className="px-3 py-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] text-xs font-semibold text-[#0F2744] dark:text-[#E2ECF9] focus:outline-none focus:border-[#B88E3E]"
          >
            <option value="ALL">All Years (2010–2019)</option>
            {FINAL_BHMS_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                Year {yr}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setBookmarkedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              bookmarkedOnly
                ? 'border-[#B88E3E] bg-[#FAF5E8] dark:bg-[#2A2416] text-[#9A7228] dark:text-[#E7C983]'
                : 'border-[#CBD5E1] dark:border-[#2A3F5F] bg-white dark:bg-[#0F1A2C] text-[#0F2744] dark:text-[#E2ECF9] hover:border-[#B88E3E]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarkedOnly ? 'fill-current' : ''}`} />
            Saved ({bookmarks.length})
          </button>

          {isSearchFilterMode && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilterYear('ALL');
                setBookmarkedOnly(false);
              }}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#243752] text-xs font-semibold text-[#64748B] hover:text-[#0F2744] dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* MODE A: Cross-Archive Search & Filter Results */}
      {isSearchFilterMode ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE4EE] dark:border-[#22344E]">
            <h2 className="text-sm font-bold text-[#0F2744] dark:text-[#F1F5FB]">
              Search &amp; Filter Matches ({searchResults.length}{' '}
              {searchResults.length === 1 ? 'Question' : 'Questions'})
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Select any question to open its complete exam paper and structured model answer.
            </p>
          </div>

          {searchResults.length === 0 ? (
            <div className="mt-8 py-12 text-center rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-[#F8FAFC] dark:bg-[#0F1A2C]">
              <BookOpen className="w-8 h-8 mx-auto text-[#94A3B8] mb-2" />
              <p className="text-sm font-semibold text-[#0F2744] dark:text-[#F1F5FB]">
                No matching questions found
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                Try a different keyword, remedy name, disease, or clear active year/bookmark filters.
              </p>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-[#E2E8F0] dark:divide-[#22344E] rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] overflow-hidden">
              {searchResults.slice(0, 80).map((item) => {
                const rawQId = item.id.split('__')[1] ?? '';
                const isSaved = bookmarks.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="p-4 sm:px-5 hover:bg-[#F8FAFC] dark:hover:bg-[#132238] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-semibold text-[#B88E3E] dark:text-[#D8B268]">
                        {item.subjectName} · {item.paperLabel} · {item.year}
                        {item.setLabel ? ` (${item.setLabel})` : ''} · {item.questionNumber} ·{' '}
                        {item.marks} Marks
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#0F2744] dark:text-[#F1F5FB] line-clamp-2">
                        {item.question}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(item.paperId, rawQId)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark question'}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[#B88E3E] text-[#B88E3E] bg-[#FAF5E8] dark:bg-[#2A2416]'
                            : 'border-[#E2E8F0] dark:border-[#243752] text-[#64748B]'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleJumpToQuestion(item.paperId, rawQId)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F2744] hover:bg-[#16365E] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Open Paper &amp; Answer
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
              {searchResults.length > 80 && (
                <div className="p-3 text-center text-xs text-[#64748B] dark:text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#0B1320]">
                  Showing top 80 of {searchResults.length} matches. Narrow your search query for more
                  specific results.
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* MODE B: Complete Subject-Wise & Year-Wise Question Paper Reader + TOC */
        <div className="mt-5" ref={paperTopRef}>
          {/* Subject description + Paper selector + Year/Set selector */}
          <div className="rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-[#F8FAFC] dark:bg-[#0D1829] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#0F2744] dark:text-[#F8FAFC]">
                  {activeSubjectMeta.name}
                </h2>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                  {activeSubjectMeta.description}
                </p>
              </div>

              {/* Paper 1 / 2 / 3 switcher for multi-paper subjects */}
              {distinctPaperLabels.length > 1 && (
                <div className="flex flex-wrap items-center gap-1 bg-white dark:bg-[#0B1320] p-1 rounded-lg border border-[#DCE4EE] dark:border-[#243752] shrink-0">
                  {distinctPaperLabels.map((lbl) => {
                    const count = subjectPapers.filter((p) => p.paperLabel === lbl).length;
                    return (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => handleSelectPaperLabel(lbl)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          activePaperLabel === lbl
                            ? 'bg-[#0F2744] text-white'
                            : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F2744] dark:hover:text-white'
                        }`}
                      >
                        {lbl} ({count})
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => handleSelectPaperLabel('ALL')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      activePaperLabel === 'ALL'
                        ? 'bg-[#0F2744] text-white'
                        : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F2744] dark:hover:text-white'
                    }`}
                  >
                    All ({subjectPapers.length})
                  </button>
                </div>
              )}
            </div>

            {/* Examination Year & Set Selector */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8] mb-2">
                Select Examination Year ({filteredSubjectPapers.length} Complete Papers)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {filteredSubjectPapers.map((paper) => {
                  const selected = activePaper?.id === paper.id;
                  const shortPaper =
                    distinctPaperLabels.length > 1 && activePaperLabel === 'ALL'
                      ? `${paper.paperLabel.replace('Paper ', 'P')} · `
                      : '';
                  const setShort = paper.setLabel ? ` (${paper.setLabel})` : '';
                  return (
                    <button
                      key={paper.id}
                      type="button"
                      onClick={() => setActivePaperId(paper.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0F2744] border-[#0F2744] text-white'
                          : 'bg-white dark:bg-[#0F1A2C] border-[#CBD5E1] dark:border-[#243752] text-[#0F2744] dark:text-[#CBD5E1] hover:border-[#B88E3E]'
                      }`}
                    >
                      {shortPaper}
                      {paper.year}
                      {setShort}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile TOC Button */}
          {activePaper && (
            <div className="mt-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] text-xs font-semibold text-[#0F2744] dark:text-[#F1F5FB] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ListTree className="w-4 h-4 text-[#B88E3E]" />
                  Table of Contents — {activePaper.questions.length} Numbered Questions
                </span>
                {mobileTocOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {mobileTocOpen && (
                <nav
                  aria-label="Mobile Table of Contents"
                  className="mt-2 p-3 rounded-lg border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] space-y-1"
                >
                  {activePaper.questions.map((q) => {
                    const anchor = `q-${activePaper.id}-${q.id}`;
                    const isCurrent = activeAnchorId === anchor;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => scrollToAnchor(anchor)}
                        className={`w-full text-left px-3 py-2 rounded-md text-xs transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#F5F7FA] dark:bg-[#162842] text-[#0F2744] dark:text-[#E7C983] font-bold'
                            : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#132238]'
                        }`}
                      >
                        <span className="font-mono font-semibold text-[#B88E3E] mr-1.5">
                          {q.numberLabel}
                        </span>
                        <span className="line-clamp-1">{q.prompt}</span>
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>
          )}

          {/* 2-Column Paper Reader + Sticky Table of Contents */}
          {activePaper && (
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-6 items-start">
              {/* Left Sticky Desktop Table of Contents */}
              <aside className="hidden lg:block lg:sticky lg:top-6 rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] overflow-hidden">
                <div className="px-4 py-3.5 border-b border-[#DCE4EE] dark:border-[#22344E] bg-[#F8FAFC] dark:bg-[#0D1829]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88E3E] flex items-center gap-1.5">
                    <ListTree className="w-3.5 h-3.5" />
                    Table of Contents
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0F2744] dark:text-[#F1F5FB] leading-snug">
                    {getPaperDisplayTitle(activePaper)}
                  </p>
                  <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    {activePaper.questions.length} Questions · {activePaper.maxMarks} Marks
                  </p>
                </div>

                <nav
                  aria-label="Question Paper Table of Contents"
                  className="p-2.5 max-h-[60vh] overflow-y-auto space-y-1"
                >
                  {activePaper.questions.map((q) => {
                    const anchor = `q-${activePaper.id}-${q.id}`;
                    const isCurrent = activeAnchorId === anchor;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => scrollToAnchor(anchor)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer border ${
                          isCurrent
                            ? 'bg-[#F8FAFC] dark:bg-[#162842] border-[#B88E3E]/60 text-[#0F2744] dark:text-[#F8FAFC]'
                            : 'border-transparent text-[#475569] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#132238] hover:text-[#0F2744] dark:hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11.5px] font-bold text-[#B88E3E] dark:text-[#D8B268]">
                            {q.numberLabel}
                          </span>
                          <span className="font-mono text-[10.5px] text-[#94A3B8]">{q.marks}M</span>
                        </div>
                        <p className="mt-0.5 text-[12px] leading-snug line-clamp-2">{q.prompt}</p>
                        {q.subParts && q.subParts.length > 0 && (
                          <p className="mt-1 text-[10.5px] text-[#64748B] dark:text-[#7C91AD] font-mono">
                            {q.subParts.length} parts ({q.subParts[0].label}–
                            {q.subParts[q.subParts.length - 1].label})
                          </p>
                        )}
                      </button>
                    );
                  })}
                </nav>

                {/* Prev / Next quick buttons inside TOC */}
                <div className="px-3 py-3 border-t border-[#DCE4EE] dark:border-[#22344E] bg-[#F8FAFC] dark:bg-[#0D1829] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!prevPaper}
                    onClick={() => prevPaper && navigateAdjacentPaper(prevPaper)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F2744] dark:text-[#D5E1F2] disabled:opacity-35 hover:text-[#B88E3E] cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Newer
                  </button>
                  <button
                    type="button"
                    disabled={!nextPaper}
                    onClick={() => nextPaper && navigateAdjacentPaper(nextPaper)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0F2744] dark:text-[#D5E1F2] disabled:opacity-35 hover:text-[#B88E3E] cursor-pointer disabled:cursor-not-allowed"
                  >
                    Older
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </aside>

              {/* Right Main Complete Exam Paper Canvas */}
              <div className="min-w-0 space-y-5">
                {/* Official Paper Masthead Card */}
                <div className="rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] px-5 sm:px-6 py-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B88E3E] dark:text-[#D8B268]">
                        {activePaper.university}
                      </p>
                      <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0F2744] dark:text-[#F8FAFC]">
                        {activePaper.subjectName} — {activePaper.paperLabel} ({activePaper.year}
                        {activePaper.setLabel ? ` · ${activePaper.setLabel}` : ''})
                      </h2>
                      <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        Final BHMS University Examination · Maximum Marks: {activePaper.maxMarks} ·{' '}
                        {activePaper.questions.length} Questions with Complete Model Answers
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingPaper(activePaper);
                        setEditorOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE4EE] dark:border-[#243752] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1] hover:border-[#B88E3E] hover:text-[#0F2744] dark:hover:text-white transition-colors cursor-pointer self-start shrink-0"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit / Update
                    </button>
                  </div>
                </div>

                {/* Every Numbered Question Followed Immediately by Its Structured Model Answer */}
                {activePaper.questions.map((question) => {
                  const anchorId = `q-${activePaper.id}-${question.id}`;
                  const isExpanded = answerOverrides[question.id] ?? showAllAnswers;
                  const isBookmarked = bookmarks.includes(`${activePaper.id}__${question.id}`);
                  return (
                    <PaperQuestionArticle
                      key={question.id}
                      paperId={activePaper.id}
                      question={question}
                      isExpanded={isExpanded}
                      onToggleExpand={() => toggleQuestionExpanded(question.id)}
                      isBookmarked={isBookmarked}
                      onToggleBookmark={() => toggleBookmark(activePaper.id, question.id)}
                      anchorId={anchorId}
                      isHighlighted={highlightedAnchorId === anchorId}
                    />
                  );
                })}

                {/* Bottom Previous / Next Paper Footer */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {prevPaper ? (
                    <button
                      type="button"
                      onClick={() => navigateAdjacentPaper(prevPaper)}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] hover:border-[#B88E3E] transition-colors text-left cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 text-[#B88E3E] shrink-0" />
                      <div>
                        <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] font-semibold">
                          Previous Paper
                        </p>
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#F1F5FB]">
                          {prevPaper.paperLabel} · {prevPaper.year}
                          {prevPaper.setLabel ? ` (${prevPaper.setLabel})` : ''}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextPaper && (
                    <button
                      type="button"
                      onClick={() => navigateAdjacentPaper(nextPaper)}
                      className="flex items-center justify-end gap-2.5 px-4 py-3 rounded-xl border border-[#DCE4EE] dark:border-[#22344E] bg-white dark:bg-[#0F1A2C] hover:border-[#B88E3E] transition-colors text-right cursor-pointer"
                    >
                      <div>
                        <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] font-semibold">
                          Next Paper
                        </p>
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#F1F5FB]">
                          {nextPaper.paperLabel} · {nextPaper.year}
                          {nextPaper.setLabel ? ` (${nextPaper.setLabel})` : ''}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#B88E3E] shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Easy-Update Paper Editor Drawer */}
      {editorOpen && (
        <FinalBhmsPaperEditorDrawer
          isOpen={editorOpen}
          onClose={() => {
            setEditorOpen(false);
            setEditingPaper(null);
          }}
          initialSubjectId={activeSubjectId}
          editingPaper={editingPaper}
          onSavePaper={handleSaveCustomPaper}
          onDeleteCustomPaper={handleDeleteCustomPaper}
          isCustomPaper={
            editingPaper ? customPapers.some((cp) => cp.id === editingPaper.id) : false
          }
        />
      )}
    </section>
  );
}
