import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  FINAL_BHMS_PYQ_QUESTIONS,
  FINAL_BHMS_PYQ_YEARS,
  FINAL_BHMS_SUBJECT_COUNTS,
  FINAL_BHMS_SUBJECTS,
  type FinalBhmsPyqQuestion,
  type FinalBhmsSubjectId,
} from '../data/finalBhmsPyq';

const BOOKMARKS_STORAGE_KEY = 'ayush_final_bhms_pyq_bookmarks_v1';

type GroupMode = 'subject' | 'year';

/**
 * Safe inline formatter supporting **bold**, *italic*, and `rubric code`
 * without using raw HTML injection.
 */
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
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[#F5F7FA] dark:bg-[#152236] text-[#0F2744] dark:text-[#E7C983] border border-[#E2E8F0] dark:border-[#243752]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMultilineCell(cell: string): React.ReactNode {
  const lines = cell.split('\n');
  if (lines.length === 1) return renderRichInline(cell);
  return (
    <div className="space-y-1">
      {lines.map((line, i) => (
        <div key={i}>{renderRichInline(line)}</div>
      ))}
    </div>
  );
}

function loadSavedBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

interface QuestionCardProps {
  item: FinalBhmsPyqQuestion;
  isExpanded: boolean;
  isBookmarked: boolean;
  onToggleExpand: () => void;
  onToggleBookmark: () => void;
}

function FinalBhmsQuestionCard({
  item,
  isExpanded,
  isBookmarked,
  onToggleExpand,
  onToggleBookmark,
}: QuestionCardProps) {
  const { answer } = item;

  return (
    <article className="bg-white dark:bg-[#0F1B2D] border border-[#DCE4EE] dark:border-[#1E314D] rounded-xl transition-colors duration-150 hover:border-[#B8C7DB] dark:hover:border-[#2C456B]">
      {/* Card Header & Question Body */}
      <div className="p-5 sm:p-6">
        {/* Clean Unboxed Metadata Row + Bookmark Control */}
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-medium tracking-[0.02em] text-[#4C627D] dark:text-[#9AB0CC] leading-relaxed tabular-nums">
            <span className="font-semibold text-[#0F2744] dark:text-[#E9C982]">
              {item.subjectName}
            </span>
            <span className="mx-2 text-[#B89446]" aria-hidden="true">
              ·
            </span>
            <span>{item.paper}</span>
            <span className="mx-2 text-[#B89446]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#0F2744] dark:text-white">{item.year}</span>
            <span className="mx-2 text-[#B89446]" aria-hidden="true">
              ·
            </span>
            <span>{item.questionNumber}</span>
            <span className="mx-2 text-[#B89446]" aria-hidden="true">
              ·
            </span>
            <span>{item.marks} Marks</span>
          </p>

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this question'}
            title={isBookmarked ? 'Bookmarked' : 'Bookmark question'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 border ${
              isBookmarked
                ? 'bg-[#FDF8EC] dark:bg-[#2A2212] text-[#8E691E] dark:text-[#E9C982] border-[#DFC78D] dark:border-[#6A5220]'
                : 'bg-white dark:bg-[#132238] text-[#4C627D] dark:text-[#9AB0CC] border-[#DCE4EE] dark:border-[#233857] hover:text-[#0F2744] dark:hover:text-white hover:border-[#B89446]'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${
                isBookmarked ? 'fill-[#B88E3E] text-[#B88E3E] dark:fill-[#E9C982] dark:text-[#E9C982]' : ''
              }`}
            />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <h3 className="mt-3 font-serif text-[18px] sm:text-[19px] font-bold text-[#0F2744] dark:text-[#F5F8FC] leading-[1.45]">
          {item.question}
        </h3>

        {item.subQuestions && item.subQuestions.length > 0 && (
          <ul className="mt-2.5 space-y-1 text-sm text-[#334A66] dark:text-[#BDCEE3]">
            {item.subQuestions.map((sub, i) => (
              <li key={i} className="leading-relaxed">
                {sub}
              </li>
            ))}
          </ul>
        )}

        {/* Quiet Inline Exam Keywords (Zero-Pill Typography) */}
        {item.keywords.length > 0 && (
          <p className="mt-3.5 text-xs text-[#546A84] dark:text-[#8EA4C2] leading-relaxed">
            <span className="font-semibold uppercase tracking-[0.08em] text-[10.5px] text-[#8F6D26] dark:text-[#DEC07D] mr-2">
              High-Yield Focus:
            </span>
            {item.keywords.join(' · ')}
          </p>
        )}

        {/* Action Row: View / Hide Model Answer */}
        <div className="mt-4 pt-4 border-t border-[#EDF1F7] dark:border-[#1B2D47] flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11.5px] text-[#647A94] dark:text-[#859BB8]">
            {item.university}
          </span>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold tracking-[0.01em] transition-colors cursor-pointer whitespace-nowrap ${
              isExpanded
                ? 'bg-[#F3F6FA] dark:bg-[#172840] text-[#0F2744] dark:text-[#E9C982] border border-[#C9D6E6] dark:border-[#2C456B] hover:bg-[#E8EEF6] dark:hover:bg-[#1E3352]'
                : 'bg-[#0F2744] hover:bg-[#19385E] text-white border border-[#0F2744] shadow-xs'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#DFBF77]" />
            <span>{isExpanded ? 'Hide Model Answer' : 'View Model Answer'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded 6-Part Structured Model Answer */}
      {isExpanded && (
        <div className="border-t border-[#DCE4EE] dark:border-[#1E314D] bg-[#FAFCFF] dark:bg-[#0C1626] px-5 sm:px-7 py-6 rounded-b-xl space-y-6">
          {/* Answer Banner Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5ECF4] dark:border-[#1D2F4A]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B88E3E]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F2744] dark:text-[#E9C982]">
                Structured BHMS University Model Answer
              </span>
            </div>
            <span className="text-[11px] text-[#647A94] dark:text-[#889EBA]">
              Exam-Oriented Academic Guide · {item.marks} Marks Format
            </span>
          </div>

          {/* 1. Definition */}
          <section className="rounded-lg bg-[#FDFBF5] dark:bg-[#152133] border border-[#E6DAC0] dark:border-[#393424] px-4 sm:px-5 py-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8E691E] dark:text-[#E5C57B] mb-1.5">
              1. Definition
            </h4>
            <p className="text-[14.5px] leading-[1.7] text-[#142840] dark:text-[#E8EFF8]">
              {renderRichInline(answer.definition)}
            </p>
          </section>

          {/* 2. Introduction */}
          <section className="space-y-1.5">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F2744] dark:text-[#E9C982]">
              2. Introduction
            </h4>
            <p className="text-[14.5px] leading-[1.75] text-[#223750] dark:text-[#CBD9EC]">
              {renderRichInline(answer.introduction)}
            </p>
          </section>

          {/* 3. Classification (Where Applicable) */}
          {answer.classification && (
            <section className="space-y-3 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F2744] dark:text-[#E9C982]">
                3. Classification
              </h4>
              {answer.classification.summary && (
                <p className="text-[14px] font-medium text-[#18314F] dark:text-[#DCE6F5]">
                  {renderRichInline(answer.classification.summary)}
                </p>
              )}
              {answer.classification.items && answer.classification.items.length > 0 && (
                <ul className="space-y-1.5 pl-4 list-disc marker:text-[#B88E3E] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                  {answer.classification.items.map((line, idx) => (
                    <li key={idx}>{renderRichInline(line)}</li>
                  ))}
                </ul>
              )}
              {answer.classification.table && (
                <div className="overflow-x-auto rounded-lg border border-[#DCE4EE] dark:border-[#233856] bg-white dark:bg-[#0F1B2D]">
                  <table className="w-full text-left border-collapse text-[13.5px]">
                    <thead>
                      <tr className="bg-[#0F2744] text-white">
                        {answer.classification.table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-3.5 py-2.5 font-semibold text-xs tracking-[0.02em] border-b border-[#1E3B63] whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7EDF5] dark:divide-[#1C2F4A]">
                      {answer.classification.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="even:bg-[#F8FAFD] dark:even:bg-[#132238] align-top"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="px-3.5 py-2.5 text-[#1F344E] dark:text-[#CEDCEF] leading-relaxed"
                            >
                              {renderMultilineCell(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* 4. Main Explanation */}
          <section className="space-y-5 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F2744] dark:text-[#E9C982]">
              {answer.classification ? '4. Main Explanation' : '3. Main Explanation'}
            </h4>

            <div className="space-y-5">
              {answer.mainExplanation.map((block, bIdx) => (
                <div key={bIdx} className="space-y-2.5">
                  <h5 className="font-serif text-[16px] font-bold text-[#0F2744] dark:text-[#F2F6FC]">
                    {block.heading}
                  </h5>

                  {block.paragraphs &&
                    block.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[14px] leading-[1.75] text-[#223750] dark:text-[#CBD9EC]"
                      >
                        {renderRichInline(p)}
                      </p>
                    ))}

                  {block.bullets && block.bullets.length > 0 && (
                    <ul className="space-y-2 pl-4 list-disc marker:text-[#B88E3E] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                      {block.bullets.map((b, idx) => (
                        <li key={idx}>{renderRichInline(b)}</li>
                      ))}
                    </ul>
                  )}

                  {block.table && (
                    <div className="overflow-x-auto rounded-lg border border-[#DCE4EE] dark:border-[#233856] bg-white dark:bg-[#0F1B2D]">
                      <table className="w-full text-left border-collapse text-[13.5px]">
                        <thead>
                          <tr className="bg-[#0F2744] text-white">
                            {block.table.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-3.5 py-2.5 font-semibold text-xs tracking-[0.02em] border-b border-[#1E3B63]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E7EDF5] dark:divide-[#1C2F4A]">
                          {block.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="even:bg-[#F8FAFD] dark:even:bg-[#132238] align-top"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-3.5 py-2.5 text-[#1F344E] dark:text-[#CEDCEF] leading-relaxed"
                                >
                                  {renderMultilineCell(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {block.diagram && (
                    <figure className="rounded-lg border border-[#DCE4EE] dark:border-[#233856] bg-white dark:bg-[#0F1B2D] p-4 overflow-x-auto">
                      <figcaption className="text-xs font-semibold text-[#0F2744] dark:text-[#E9C982] mb-2.5">
                        Schematic Diagram: {block.diagram.title}
                      </figcaption>
                      <pre className="font-mono text-[12px] leading-[1.55] text-[#17304F] dark:text-[#D7E3F4] whitespace-pre overflow-x-auto">
                        {block.diagram.ascii}
                      </pre>
                      {block.diagram.caption && (
                        <p className="mt-2 text-[11.5px] italic text-[#5B718B] dark:text-[#8EA4C2]">
                          {block.diagram.caption}
                        </p>
                      )}
                    </figure>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 5. Clinical Importance */}
          <section className="space-y-2 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#0F2744] dark:text-[#E9C982]">
              {answer.classification ? '5. Clinical Importance' : '4. Clinical Importance'}
            </h4>
            <ul className="space-y-1.5 pl-4 list-disc marker:text-[#B88E3E] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
              {answer.clinicalImportance.map((point, idx) => (
                <li key={idx}>{renderRichInline(point)}</li>
              ))}
            </ul>
          </section>

          {/* 6. Conclusion */}
          <section className="pt-4 border-t border-[#E6DAC0] dark:border-[#393424] space-y-1.5">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#8E691E] dark:text-[#E5C57B]">
              {answer.classification ? '6. Conclusion' : '5. Conclusion'}
            </h4>
            <p className="text-[14.5px] leading-[1.75] text-[#142840] dark:text-[#E6EEF9]">
              {renderRichInline(answer.conclusion)}
            </p>
          </section>
        </div>
      )}
    </article>
  );
}

export function FinalBhmsPyqSection() {
  const [selectedSubject, setSelectedSubject] = useState<FinalBhmsSubjectId | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [groupMode, setGroupMode] = useState<GroupMode>('subject');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadSavedBookmarks());

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [bookmarkedIds]);

  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const filteredQuestions = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return FINAL_BHMS_PYQ_QUESTIONS.filter((q) => {
      if (selectedSubject !== 'all' && q.subjectId !== selectedSubject) return false;
      if (selectedYear !== 'all' && String(q.year) !== selectedYear) return false;
      if (bookmarkedOnly && !bookmarkSet.has(q.id)) return false;
      if (term) {
        const haystack = [
          q.question,
          ...(q.subQuestions || []),
          q.subjectName,
          q.paper,
          String(q.year),
          q.questionNumber,
          ...q.keywords,
          q.answer.definition,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [selectedSubject, selectedYear, bookmarkedOnly, bookmarkSet, searchQuery]);

  const groupedSections = useMemo(() => {
    if (groupMode === 'year') {
      const map = new Map<number, FinalBhmsPyqQuestion[]>();
      for (const q of filteredQuestions) {
        const list = map.get(q.year) || [];
        list.push(q);
        map.set(q.year, list);
      }
      return Array.from(map.entries())
        .sort(([a], [b]) => b - a)
        .map(([yr, items]) => ({
          key: `year-${yr}`,
          heading: `Examination Year ${yr}`,
          subheading: `${items.length} ${items.length === 1 ? 'Question' : 'Questions'}`,
          items,
        }));
    }

    const order = FINAL_BHMS_SUBJECTS.map((s) => s.id);
    const map = new Map<FinalBhmsSubjectId, FinalBhmsPyqQuestion[]>();
    for (const q of filteredQuestions) {
      const list = map.get(q.subjectId) || [];
      list.push(q);
      map.set(q.subjectId, list);
    }
    return order
      .filter((id) => map.has(id))
      .map((id) => {
        const meta = FINAL_BHMS_SUBJECTS.find((s) => s.id === id)!;
        const items = (map.get(id) || []).slice().sort((a, b) => b.year - a.year);
        return {
          key: `subj-${id}`,
          heading: meta.name,
          subheading: `${meta.papersLabel} · ${items.length} ${items.length === 1 ? 'Question' : 'Questions'}`,
          items,
        };
      });
  }, [filteredQuestions, groupMode]);

  const hasActiveFilters =
    selectedSubject !== 'all' ||
    selectedYear !== 'all' ||
    bookmarkedOnly ||
    searchQuery.trim().length > 0;

  const visibleExpandedCount = useMemo(
    () => filteredQuestions.filter((q) => expandedIds[q.id]).length,
    [filteredQuestions, expandedIds]
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const q of filteredQuestions) next[q.id] = true;
    setExpandedIds(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    for (const q of filteredQuestions) next[q.id] = false;
    setExpandedIds(next);
  };

  const resetFilters = () => {
    setSelectedSubject('all');
    setSelectedYear('all');
    setSearchQuery('');
    setBookmarkedOnly(false);
  };

  return (
    <div className="bg-white dark:bg-[#0B1524] border border-[#DCE4EE] dark:border-[#1B2D47] rounded-2xl p-5 sm:p-8 space-y-6">
      {/* Premium Academic Header (Clean White + Deep Navy + Gold Accent Rule) */}
      <header className="pb-5 border-b border-[#E5ECF4] dark:border-[#1C2E4A] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8E691E] dark:text-[#E5C57B]">
            <span className="w-5 h-[2px] bg-[#C5A059] inline-block" aria-hidden="true" />
            <span>Final Professional BHMS · University Examination Archive</span>
          </div>

          <div className="text-xs font-medium text-[#4C627D] dark:text-[#98AECB] tabular-nums">
            <span className="font-semibold text-[#0F2744] dark:text-white">
              {FINAL_BHMS_PYQ_QUESTIONS.length}
            </span>{' '}
            Questions
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#0F2744] dark:text-white">
              {FINAL_BHMS_SUBJECTS.length}
            </span>{' '}
            Subjects
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#8E691E] dark:text-[#E9C982]">
              {bookmarkedIds.length}
            </span>{' '}
            Bookmarked
          </div>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2744] dark:text-white tracking-tight">
          Final BHMS Previous Year Question Papers
        </h1>

        <p className="text-sm text-[#435A75] dark:text-[#A4B8D4] max-w-3xl leading-relaxed">
          Subject-wise and year-wise Final Professional BHMS university questions (2010–2019) paired
          with structured, exam-oriented model answers covering Definition, Introduction,
          Classification, Main Explanation, Clinical Importance, and Conclusion.
        </p>
      </header>

      {/* Subject Filter Tabs (Functional Controls — Navy Active + Gold Underline) */}
      <div
        role="tablist"
        aria-label="Filter Final BHMS PYQs by subject"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedSubject === 'all'}
          onClick={() => setSelectedSubject('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
            selectedSubject === 'all'
              ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
              : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
          }`}
        >
          All Subjects{' '}
          <span
            className={`ml-1 tabular-nums ${
              selectedSubject === 'all' ? 'text-[#E5C57B]' : 'text-[#667D99] dark:text-[#869DBB]'
            }`}
          >
            ({FINAL_BHMS_PYQ_QUESTIONS.length})
          </span>
        </button>

        {FINAL_BHMS_SUBJECTS.map((subj) => {
          const active = selectedSubject === subj.id;
          const count = FINAL_BHMS_SUBJECT_COUNTS[subj.id];
          return (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSubject(subj.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                active
                  ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                  : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
              }`}
            >
              {subj.shortName}{' '}
              <span
                className={`ml-1 tabular-nums ${
                  active ? 'text-[#E5C57B]' : 'text-[#667D99] dark:text-[#869DBB]'
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Bar, Year Filter, Bookmark Toggle & Group Switch */}
      <div className="bg-[#F8FAFD] dark:bg-[#101E32] border border-[#E2E9F2] dark:border-[#1D304C] rounded-xl p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#647A94] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, topics, remedies, or keywords (e.g. Hering's Law, Nephrotic, Kent, Dengue)..."
              aria-label="Search Final BHMS previous year questions"
              className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-[#0B1524] text-[#0F2744] dark:text-[#F1F5FB] placeholder:text-[#7A8FA8] border border-[#D4DFEC] dark:border-[#243957] rounded-lg focus:outline-none focus:border-[#0F2744] dark:focus:border-[#C5A059] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#647A94] hover:text-[#0F2744] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Year Select + Bookmark Filter */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:flex-initial">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#647A94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by examination year"
                className="w-full sm:w-[155px] h-10 pl-8 pr-3 text-xs font-semibold bg-white dark:bg-[#0B1524] text-[#0F2744] dark:text-[#F1F5FB] border border-[#D4DFEC] dark:border-[#243957] rounded-lg focus:outline-none focus:border-[#0F2744] dark:focus:border-[#C5A059] cursor-pointer tabular-nums"
              >
                <option value="all">All Years (2010–2019)</option>
                {FINAL_BHMS_PYQ_YEARS.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    Year {yr}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((prev) => !prev)}
              aria-pressed={bookmarkedOnly}
              className={`h-10 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
                bookmarkedOnly
                  ? 'bg-[#FDF8EC] dark:bg-[#2A2212] text-[#8E691E] dark:text-[#E9C982] border-[#C5A059]'
                  : 'bg-white dark:bg-[#0B1524] text-[#2C4462] dark:text-[#B9CBE3] border-[#D4DFEC] dark:border-[#243957] hover:border-[#C5A059]'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  bookmarkedOnly ? 'fill-[#B88E3E] text-[#B88E3E] dark:fill-[#E9C982] dark:text-[#E9C982]' : ''
                }`}
              />
              <span>Bookmarked</span>
              <span className="tabular-nums">({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Secondary Toolbar: Results Count, Group By & Expand/Collapse All */}
        <div className="pt-2.5 border-t border-[#E6EDF5] dark:border-[#1C2F4A] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[#4C627D] dark:text-[#98AECB]">
            <span className="tabular-nums">
              Showing{' '}
              <strong className="text-[#0F2744] dark:text-white">{filteredQuestions.length}</strong>{' '}
              of {FINAL_BHMS_PYQ_QUESTIONS.length} questions
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[#8E691E] dark:text-[#E5C57B] font-semibold hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset filters
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Group Mode Toggle */}
            <div className="inline-flex items-center rounded-lg border border-[#D4DFEC] dark:border-[#243957] bg-white dark:bg-[#0B1524] p-0.5">
              <button
                type="button"
                onClick={() => setGroupMode('subject')}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  groupMode === 'subject'
                    ? 'bg-[#0F2744] text-white'
                    : 'text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white'
                }`}
              >
                Subject-wise
              </button>
              <button
                type="button"
                onClick={() => setGroupMode('year')}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  groupMode === 'year'
                    ? 'bg-[#0F2744] text-white'
                    : 'text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white'
                }`}
              >
                Year-wise
              </button>
            </div>

            {filteredQuestions.length > 0 && (
              <div className="flex items-center gap-2 text-[11.5px]">
                <button
                  type="button"
                  onClick={expandAllVisible}
                  disabled={visibleExpandedCount === filteredQuestions.length}
                  className="font-semibold text-[#0F2744] dark:text-[#DCE6F5] hover:text-[#8E691E] dark:hover:text-[#E9C982] disabled:opacity-40 cursor-pointer disabled:cursor-default"
                >
                  Expand all
                </button>
                <span className="text-[#C5A059]" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={collapseAllVisible}
                  disabled={visibleExpandedCount === 0}
                  className="font-semibold text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-default"
                >
                  Collapse all
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grouped Question Cards */}
      {groupedSections.length === 0 ? (
        <div className="border border-dashed border-[#CBD7E6] dark:border-[#243957] rounded-xl py-12 px-6 text-center space-y-3 bg-[#FAFCFF] dark:bg-[#0D1829]">
          <p className="font-serif text-lg font-bold text-[#0F2744] dark:text-white">
            {bookmarkedOnly
              ? 'No bookmarked questions yet'
              : 'No matching Final BHMS questions found'}
          </p>
          <p className="text-sm text-[#546A84] dark:text-[#92A8C4] max-w-md mx-auto">
            {bookmarkedOnly
              ? 'Use the Bookmark button on any question card to build your personal high-yield Final BHMS revision list.'
              : 'Try clearing your search keyword or switching the subject or examination year filter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F2744] hover:bg-[#19385E] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Show All Final BHMS Questions
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedSections.map((group) => (
            <section key={group.key} className="space-y-3.5">
              {/* Group Section Divider */}
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#E3EAF2] dark:border-[#1D304C]">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0F2744] dark:text-white">
                  {group.heading}
                </h2>
                <span className="text-xs font-medium text-[#8E691E] dark:text-[#E5C57B] tabular-nums">
                  {group.subheading}
                </span>
              </div>

              <div className="space-y-3.5">
                {group.items.map((item) => (
                  <FinalBhmsQuestionCard
                    key={item.id}
                    item={item}
                    isExpanded={Boolean(expandedIds[item.id])}
                    isBookmarked={bookmarkSet.has(item.id)}
                    onToggleExpand={() => toggleExpand(item.id)}
                    onToggleBookmark={() => toggleBookmark(item.id)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
