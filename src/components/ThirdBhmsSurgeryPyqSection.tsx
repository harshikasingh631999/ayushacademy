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
  THIRD_BHMS_SURGERY_PYQS,
  THIRD_BHMS_SURGERY_TOPIC_COUNTS,
  THIRD_BHMS_SURGERY_TOPICS,
  THIRD_BHMS_SURGERY_YEARS,
  type SurgeryDiagram,
  type SurgeryTable,
  type SurgeryTopicId,
  type ThirdBhmsSurgeryPyqQuestion,
} from '../data/thirdBhmsSurgeryPyq';

const BOOKMARKS_STORAGE_KEY = 'ayush_3rd_bhms_surgery_pyq_bookmarks_v1';

type GroupMode = 'year' | 'topic';

/**
 * Safe inline formatter supporting **bold**, *italic*, and `code`
 * without raw HTML injection.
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

function renderMultiline(text: string): React.ReactNode {
  const lines = text.split('\n');
  if (lines.length === 1) return renderRichInline(text);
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

function DataTable({ table }: { table: SurgeryTable }) {
  return (
    <div className="space-y-1.5">
      {table.caption && (
        <p className="text-xs font-semibold text-[#0F2744] dark:text-[#E5C57B]">
          {table.caption}
        </p>
      )}
      <div className="overflow-x-auto rounded-lg border border-[#DCE4EE] dark:border-[#233856] bg-white dark:bg-[#0F1B2D]">
        <table className="w-full text-left border-collapse text-[13.5px]">
          <thead>
            <tr className="bg-[#0F2744] text-white">
              {table.headers.map((header, hIdx) => (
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
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="even:bg-[#F8FAFD] dark:even:bg-[#132238] align-top"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3.5 py-2.5 text-[#1F344E] dark:text-[#CEDCEF] leading-relaxed"
                  >
                    {renderMultiline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SchematicDiagram({ diagram }: { diagram: SurgeryDiagram }) {
  return (
    <figure className="rounded-lg border border-[#DCE4EE] dark:border-[#233856] bg-white dark:bg-[#0F1B2D] p-4 overflow-x-auto">
      <figcaption className="text-xs font-semibold text-[#0F2744] dark:text-[#E9C982] mb-2.5">
        Labelled Diagram / Flowchart: {diagram.title}
      </figcaption>
      <pre className="font-mono text-[12px] leading-[1.55] text-[#17304F] dark:text-[#D7E3F4] whitespace-pre overflow-x-auto">
        {diagram.ascii}
      </pre>
      {diagram.caption && (
        <p className="mt-2 text-[11.5px] italic text-[#5B718B] dark:text-[#8EA4C2]">
          {diagram.caption}
        </p>
      )}
    </figure>
  );
}

interface SurgeryQuestionCardProps {
  item: ThirdBhmsSurgeryPyqQuestion;
  isExpanded: boolean;
  isBookmarked: boolean;
  onToggleExpand: () => void;
  onToggleBookmark: () => void;
}

function SurgeryQuestionCard({
  item,
  isExpanded,
  isBookmarked,
  onToggleExpand,
  onToggleBookmark,
}: SurgeryQuestionCardProps) {
  const { answer } = item;

  return (
    <article className="bg-white dark:bg-[#0F1B2D] border border-[#DCE4EE] dark:border-[#1E314D] rounded-xl transition-colors duration-150 hover:border-[#B8C7DB] dark:hover:border-[#2C456B]">
      {/* Question Header & Verbatim Prompt */}
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
          <p className="text-xs font-medium tracking-[0.015em] text-[#4C627D] dark:text-[#9AB0CC] leading-relaxed tabular-nums">
            <span className="font-semibold text-[#0F2744] dark:text-[#E9C982]">
              {item.topicName}
            </span>
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#0F2744] dark:text-white">{item.year}</span>
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span>{item.paperLabel}</span>
            {item.section && (
              <>
                <span className="mx-2 text-[#C5A059]" aria-hidden="true">
                  ·
                </span>
                <span>{item.section}</span>
              </>
            )}
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span>{item.questionNumber}</span>
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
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
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 border whitespace-nowrap ${
              isBookmarked
                ? 'bg-[#FDF8EC] dark:bg-[#2A2212] text-[#8E691E] dark:text-[#E9C982] border-[#DFC78D] dark:border-[#6A5220]'
                : 'bg-white dark:bg-[#132238] text-[#4C627D] dark:text-[#9AB0CC] border-[#DCE4EE] dark:border-[#233857] hover:text-[#0F2744] dark:hover:text-white hover:border-[#C5A059]'
            }`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${
                isBookmarked
                  ? 'fill-[#B88E3E] text-[#B88E3E] dark:fill-[#E9C982] dark:text-[#E9C982]'
                  : ''
              }`}
            />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
        </div>

        {/* Original Verbatim University Question */}
        <h3 className="mt-3 font-serif text-[18px] sm:text-[19px] font-bold text-[#0F2744] dark:text-[#F5F8FC] leading-[1.45]">
          {item.question}
        </h3>

        {item.subQuestions && item.subQuestions.length > 0 && (
          <ul className="mt-2.5 space-y-1 text-sm text-[#2E4663] dark:text-[#C0D1E6]">
            {item.subQuestions.map((sub, idx) => (
              <li key={idx} className="leading-relaxed">
                {sub}
              </li>
            ))}
          </ul>
        )}

        {/* Quiet Exam Keywords */}
        {item.keywords.length > 0 && (
          <p className="mt-3.5 text-xs text-[#546A84] dark:text-[#8EA4C2] leading-relaxed">
            <span className="font-semibold text-[#8E691E] dark:text-[#DEC07D] mr-2">
              Key Surgical Concepts:
            </span>
            {item.keywords.join(' · ')}
          </p>
        )}

        {/* Footer Action Bar */}
        <div className="mt-4 pt-4 border-t border-[#EDF1F7] dark:border-[#1B2D47] flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11.5px] text-[#647A94] dark:text-[#859BB8] tabular-nums">
            3rd Prof. BHMS · Surgery · {item.examSession} · Code {item.paperCode}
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

      {/* Expanded Structured Surgical Model Answer */}
      {isExpanded && (
        <div className="border-t border-[#DCE4EE] dark:border-[#1E314D] bg-[#FAFCFF] dark:bg-[#0C1626] px-5 sm:px-7 py-6 rounded-b-xl space-y-6">
          {/* Model Answer Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5ECF4] dark:border-[#1D2F4A]">
            <span className="text-xs font-semibold text-[#0F2744] dark:text-[#E9C982]">
              Structured 3rd BHMS Surgery Model Answer
            </span>
            <span className="text-[11.5px] text-[#647A94] dark:text-[#889EBA] tabular-nums">
              Standard Surgical &amp; Homoeopathic Reference · {item.marks} Marks
            </span>
          </div>

          {/* 1. Definition */}
          <section className="rounded-lg bg-[#FDFBF5] dark:bg-[#152133] border border-[#E6DAC0] dark:border-[#393424] px-4 sm:px-5 py-4 space-y-1.5">
            <h4 className="text-xs font-bold tracking-[0.04em] text-[#8E691E] dark:text-[#E5C57B]">
              Definition
            </h4>
            <div className="text-[14.5px] leading-[1.7] text-[#142840] dark:text-[#E8EFF8]">
              {renderMultiline(answer.definition)}
            </div>
          </section>

          {/* 2. Etiology */}
          {answer.etiology && answer.etiology.length > 0 && (
            <section className="space-y-2 pt-3 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Etiology &amp; Pathogenesis
              </h4>
              <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.72] text-[#223750] dark:text-[#CBD9EC]">
                {answer.etiology.map((line, idx) => (
                  <li key={idx}>{renderMultiline(line)}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. Classification */}
          {answer.classification && (
            <section className="space-y-3 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Classification
              </h4>
              {answer.classification.summary && (
                <p className="text-[14px] font-medium text-[#18314F] dark:text-[#DCE6F5] leading-relaxed">
                  {renderRichInline(answer.classification.summary)}
                </p>
              )}
              {answer.classification.items && answer.classification.items.length > 0 && (
                <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                  {answer.classification.items.map((line, idx) => (
                    <li key={idx}>{renderMultiline(line)}</li>
                  ))}
                </ul>
              )}
              {answer.classification.table && <DataTable table={answer.classification.table} />}
            </section>
          )}

          {/* 4. Clinical Features */}
          {answer.clinicalFeatures && (
            <section className="space-y-3 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Clinical Features
              </h4>
              {answer.clinicalFeatures.paragraphs?.map((para, idx) => (
                <div
                  key={idx}
                  className="text-[14px] leading-[1.75] text-[#223750] dark:text-[#CBD9EC]"
                >
                  {renderMultiline(para)}
                </div>
              ))}
              {answer.clinicalFeatures.bullets && answer.clinicalFeatures.bullets.length > 0 && (
                <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                  {answer.clinicalFeatures.bullets.map((line, idx) => (
                    <li key={idx}>{renderMultiline(line)}</li>
                  ))}
                </ul>
              )}
              {answer.clinicalFeatures.table && <DataTable table={answer.clinicalFeatures.table} />}
            </section>
          )}

          {/* 5. Investigations */}
          {answer.investigations && answer.investigations.length > 0 && (
            <section className="space-y-2 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Investigations
              </h4>
              <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                {answer.investigations.map((line, idx) => (
                  <li key={idx}>{renderMultiline(line)}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 6. Differential Diagnosis */}
          {answer.differentialDiagnosis && (
            <section className="space-y-3 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Differential Diagnosis
              </h4>
              {answer.differentialDiagnosis.bullets &&
                answer.differentialDiagnosis.bullets.length > 0 && (
                  <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                    {answer.differentialDiagnosis.bullets.map((line, idx) => (
                      <li key={idx}>{renderMultiline(line)}</li>
                    ))}
                  </ul>
                )}
              {answer.differentialDiagnosis.table && (
                <DataTable table={answer.differentialDiagnosis.table} />
              )}
            </section>
          )}

          {/* 7. Management and Treatment */}
          {answer.managementAndTreatment.length > 0 && (
            <section className="space-y-4 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Management and Treatment
              </h4>
              <div className="space-y-5">
                {answer.managementAndTreatment.map((block, bIdx) => (
                  <div key={bIdx} className="space-y-2.5">
                    <h5 className="text-[14.5px] font-semibold text-[#0F2744] dark:text-[#F2F6FC]">
                      {block.heading}
                    </h5>
                    {block.paragraphs?.map((para, pIdx) => (
                      <div
                        key={pIdx}
                        className="text-[14px] leading-[1.75] text-[#223750] dark:text-[#CBD9EC]"
                      >
                        {renderMultiline(para)}
                      </div>
                    ))}
                    {block.bullets && block.bullets.length > 0 && (
                      <ul className="space-y-2 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                        {block.bullets.map((line, idx) => (
                          <li key={idx}>{renderMultiline(line)}</li>
                        ))}
                      </ul>
                    )}
                    {block.table && <DataTable table={block.table} />}
                    {block.diagram && <SchematicDiagram diagram={block.diagram} />}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Structured Sub-Question Model Answers (For Short Notes / Multi-Part Questions) */}
          {answer.subAnswers && answer.subAnswers.length > 0 && (
            <section className="space-y-5 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Part-Wise Structured Model Answers
              </h4>

              <div className="space-y-5">
                {answer.subAnswers.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl bg-white dark:bg-[#0F1B2D] border border-[#DCE4EE] dark:border-[#1E314D] p-4 sm:p-5 space-y-3.5"
                  >
                    <h5 className="font-serif text-[16px] font-bold text-[#0F2744] dark:text-[#F5F8FC] pb-2 border-b border-[#EDF1F7] dark:border-[#1B2D47]">
                      <span className="text-[#8E691E] dark:text-[#E5C57B] mr-1.5">
                        {sub.label}
                      </span>
                      {sub.title}
                    </h5>

                    <div className="text-[14px] leading-[1.72] text-[#18314F] dark:text-[#DCE6F5]">
                      <span className="font-semibold text-[#8E691E] dark:text-[#E5C57B] mr-1.5">
                        Definition:
                      </span>
                      {renderMultiline(sub.definition)}
                    </div>

                    {sub.etiology && sub.etiology.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Etiology &amp; Pathology
                        </p>
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.etiology.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sub.classification && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Classification
                        </p>
                        {sub.classification.summary && (
                          <p className="text-[13.5px] text-[#223750] dark:text-[#CBD9EC]">
                            {renderRichInline(sub.classification.summary)}
                          </p>
                        )}
                        {sub.classification.items && (
                          <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                            {sub.classification.items.map((line, i) => (
                              <li key={i}>{renderMultiline(line)}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    {sub.clinicalFeatures && sub.clinicalFeatures.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Clinical Features &amp; Key Indications
                        </p>
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.clinicalFeatures.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sub.investigations && sub.investigations.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Investigations
                        </p>
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.investigations.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sub.differentialDiagnosis && sub.differentialDiagnosis.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Differential Diagnosis
                        </p>
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.differentialDiagnosis.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sub.managementAndTreatment.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Management and Treatment
                        </p>
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.managementAndTreatment.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {sub.table && <DataTable table={sub.table} />}
                    {sub.diagram && <SchematicDiagram diagram={sub.diagram} />}

                    {sub.complications && sub.complications.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <p className="text-xs font-bold text-[#0F2744] dark:text-[#E9C982]">
                          Complications
                        </p>
                        <ul className="space-y-1 pl-4 list-disc marker:text-[#C5A059] text-[13.5px] leading-[1.68] text-[#223750] dark:text-[#CBD9EC]">
                          {sub.complications.map((line, i) => (
                            <li key={i}>{renderMultiline(line)}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 8. Complications */}
          {answer.complications && answer.complications.length > 0 && (
            <section className="space-y-2 pt-4 border-t border-[#E8EEF5] dark:border-[#1B2C45]">
              <h4 className="font-serif text-[15.5px] font-bold text-[#0F2744] dark:text-[#E9C982]">
                Complications
              </h4>
              <ul className="space-y-1.5 pl-4 list-disc marker:text-[#C5A059] text-[14px] leading-[1.7] text-[#223750] dark:text-[#CBD9EC]">
                {answer.complications.map((line, idx) => (
                  <li key={idx}>{renderMultiline(line)}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 9. Conclusion */}
          {answer.conclusion && (
            <section className="pt-4 border-t border-[#E6DAC0] dark:border-[#393424] space-y-1.5">
              <h4 className="text-xs font-bold tracking-[0.04em] text-[#8E691E] dark:text-[#E5C57B]">
                Conclusion
              </h4>
              <p className="text-[14.5px] leading-[1.75] text-[#142840] dark:text-[#E6EEF9]">
                {renderRichInline(answer.conclusion)}
              </p>
            </section>
          )}
        </div>
      )}
    </article>
  );
}

export function ThirdBhmsSurgeryPyqSection() {
  const [selectedTopic, setSelectedTopic] = useState<SurgeryTopicId | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [groupMode, setGroupMode] = useState<GroupMode>('year');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadSavedBookmarks());

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookmarkedIds]);

  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const filteredQuestions = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return THIRD_BHMS_SURGERY_PYQS.filter((q) => {
      if (selectedTopic !== 'all' && q.topicId !== selectedTopic) return false;
      if (selectedYear !== 'all' && String(q.year) !== selectedYear) return false;
      if (bookmarkedOnly && !bookmarkSet.has(q.id)) return false;
      if (term) {
        const haystack = [
          q.question,
          ...(q.subQuestions || []),
          q.topicName,
          q.paperLabel,
          q.paperCode,
          q.examSession,
          String(q.year),
          q.questionNumber,
          ...q.keywords,
          q.answer.definition,
          ...(q.answer.subAnswers?.map((s) => `${s.title} ${s.definition}`) || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [selectedTopic, selectedYear, bookmarkedOnly, bookmarkSet, searchQuery]);

  const groupedSections = useMemo(() => {
    if (groupMode === 'year') {
      const map = new Map<number, ThirdBhmsSurgeryPyqQuestion[]>();
      for (const q of filteredQuestions) {
        const list = map.get(q.year) || [];
        list.push(q);
        map.set(q.year, list);
      }
      return Array.from(map.entries())
        .sort(([a], [b]) => b - a)
        .map(([yr, items]) => {
          const ordered = items.slice().sort((a, b) => a.questionOrder - b.questionOrder);
          const meta = THIRD_BHMS_SURGERY_YEARS.find((y) => y.year === yr);
          return {
            key: `year-${yr}`,
            heading: meta
              ? `${meta.examSession} · Surgery ${meta.paperLabel}`
              : `Examination Year ${yr}`,
            subheading: meta
              ? `Code ${meta.paperCode} · ${meta.examType} · ${ordered.length} ${
                  ordered.length === 1 ? 'Question' : 'Questions'
                }`
              : `${ordered.length} ${ordered.length === 1 ? 'Question' : 'Questions'}`,
            items: ordered,
          };
        });
    }

    const order = THIRD_BHMS_SURGERY_TOPICS.map((t) => t.id);
    const map = new Map<SurgeryTopicId, ThirdBhmsSurgeryPyqQuestion[]>();
    for (const q of filteredQuestions) {
      const list = map.get(q.topicId) || [];
      list.push(q);
      map.set(q.topicId, list);
    }
    return order
      .filter((id) => map.has(id))
      .map((id) => {
        const meta = THIRD_BHMS_SURGERY_TOPICS.find((t) => t.id === id)!;
        const items = (map.get(id) || [])
          .slice()
          .sort((a, b) => b.year - a.year || a.questionOrder - b.questionOrder);
        return {
          key: `topic-${id}`,
          heading: meta.name,
          subheading: `${items.length} ${items.length === 1 ? 'Question' : 'Questions'}`,
          items,
        };
      });
  }, [filteredQuestions, groupMode]);

  const hasActiveFilters =
    selectedTopic !== 'all' ||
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
    setSelectedTopic('all');
    setSelectedYear('all');
    setSearchQuery('');
    setBookmarkedOnly(false);
  };

  return (
    <div className="bg-white dark:bg-[#0B1524] border border-[#DCE4EE] dark:border-[#1B2D47] rounded-2xl p-5 sm:p-8 space-y-6">
      {/* Premium Academic Header — Clean White + Navy Blue + Gold Accent */}
      <header className="pb-5 border-b border-[#E5ECF4] dark:border-[#1C2E4A] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-[#8E691E] dark:text-[#E5C57B]">
            <span className="w-5 h-[2px] bg-[#C5A059] inline-block" aria-hidden="true" />
            <span>3rd Professional BHMS · Surgery University PYQ Archive</span>
          </div>

          <div className="text-xs font-medium text-[#4C627D] dark:text-[#98AECB] tabular-nums">
            <span className="font-semibold text-[#0F2744] dark:text-white">
              {THIRD_BHMS_SURGERY_PYQS.length}
            </span>{' '}
            Original Questions
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#0F2744] dark:text-white">
              {THIRD_BHMS_SURGERY_YEARS.length}
            </span>{' '}
            Exam Papers (2014–2021)
            <span className="mx-2 text-[#C5A059]" aria-hidden="true">
              ·
            </span>
            <span className="font-semibold text-[#8E691E] dark:text-[#E9C982]">
              {bookmarkedIds.length}
            </span>{' '}
            Bookmarked
          </div>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F2744] dark:text-white tracking-tight text-balance">
          3rd BHMS – Surgery Previous Year Questions
        </h1>

        <p className="text-sm text-[#435A75] dark:text-[#A4B8D4] max-w-3xl leading-relaxed">
          Complete original 3rd Professional BHMS Surgery university questions (2014–2021) organised
          year-wise and topic-wise with textbook-accurate model answers structured by Definition,
          Etiology, Clinical Features, Investigations, Differential Diagnosis, Management &amp;
          Treatment, and Complications.
        </p>
      </header>

      {/* Topic-Wise Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter 3rd BHMS Surgery PYQs by topic"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedTopic === 'all'}
          onClick={() => setSelectedTopic('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
            selectedTopic === 'all'
              ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
              : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
          }`}
        >
          All Topics{' '}
          <span
            className={`ml-1 tabular-nums ${
              selectedTopic === 'all' ? 'text-[#E5C57B]' : 'text-[#667D99] dark:text-[#869DBB]'
            }`}
          >
            ({THIRD_BHMS_SURGERY_PYQS.length})
          </span>
        </button>

        {THIRD_BHMS_SURGERY_TOPICS.map((topic) => {
          const active = selectedTopic === topic.id;
          const count = THIRD_BHMS_SURGERY_TOPIC_COUNTS[topic.id];
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedTopic(topic.id)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#0F2744] text-white border-[#0F2744] shadow-xs'
                  : 'bg-[#F8FAFD] dark:bg-[#112035] text-[#2C4462] dark:text-[#B9CBE3] border-[#DCE4EE] dark:border-[#1E314D] hover:border-[#0F2744] dark:hover:border-[#C5A059]'
              }`}
            >
              {topic.shortName}{' '}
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

      {/* Search, Year Filter, Bookmarks & Grouping Controls */}
      <div className="bg-[#F8FAFD] dark:bg-[#101E32] border border-[#E2E9F2] dark:border-[#1D304C] rounded-xl p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#647A94] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, conditions, or remedies (e.g. Gangrene, Burn, Hernia, Glaucoma, Berberis, Tetanus)..."
              aria-label="Search 3rd BHMS Surgery previous year questions"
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

          {/* Year Filter + Bookmarked Toggle */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <div className="relative flex-1 sm:flex-initial">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#647A94] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by examination year"
                className="w-full sm:w-[195px] h-10 pl-8 pr-3 text-xs font-semibold bg-white dark:bg-[#0B1524] text-[#0F2744] dark:text-[#F1F5FB] border border-[#D4DFEC] dark:border-[#243957] rounded-lg focus:outline-none focus:border-[#0F2744] dark:focus:border-[#C5A059] cursor-pointer tabular-nums"
              >
                <option value="all">All Exam Years (2014–2021)</option>
                {THIRD_BHMS_SURGERY_YEARS.map((yr) => (
                  <option key={yr.year} value={String(yr.year)}>
                    {yr.year} · {yr.paperCode} ({yr.questionCount} Qs)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((prev) => !prev)}
              aria-pressed={bookmarkedOnly}
              className={`h-10 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                bookmarkedOnly
                  ? 'bg-[#FDF8EC] dark:bg-[#2A2212] text-[#8E691E] dark:text-[#E9C982] border-[#C5A059]'
                  : 'bg-white dark:bg-[#0B1524] text-[#2C4462] dark:text-[#B9CBE3] border-[#D4DFEC] dark:border-[#243957] hover:border-[#C5A059]'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  bookmarkedOnly
                    ? 'fill-[#B88E3E] text-[#B88E3E] dark:fill-[#E9C982] dark:text-[#E9C982]'
                    : ''
                }`}
              />
              <span>Bookmarked</span>
              <span className="tabular-nums">({bookmarkedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Secondary Toolbar: Results Count, Group Switch & Expand/Collapse */}
        <div className="pt-2.5 border-t border-[#E6EDF5] dark:border-[#1C2F4A] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[#4C627D] dark:text-[#98AECB]">
            <span className="tabular-nums">
              Showing{' '}
              <strong className="text-[#0F2744] dark:text-white">{filteredQuestions.length}</strong>{' '}
              of {THIRD_BHMS_SURGERY_PYQS.length} original questions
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
            {/* Year-wise vs Topic-wise Toggle */}
            <div className="inline-flex items-center rounded-lg border border-[#D4DFEC] dark:border-[#243957] bg-white dark:bg-[#0B1524] p-0.5">
              <button
                type="button"
                onClick={() => setGroupMode('year')}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  groupMode === 'year'
                    ? 'bg-[#0F2744] text-white'
                    : 'text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white'
                }`}
              >
                Year-wise
              </button>
              <button
                type="button"
                onClick={() => setGroupMode('topic')}
                className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  groupMode === 'topic'
                    ? 'bg-[#0F2744] text-white'
                    : 'text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white'
                }`}
              >
                Topic-wise
              </button>
            </div>

            {filteredQuestions.length > 0 && (
              <div className="flex items-center gap-2 text-[11.5px]">
                <button
                  type="button"
                  onClick={expandAllVisible}
                  disabled={visibleExpandedCount === filteredQuestions.length}
                  className="font-semibold text-[#0F2744] dark:text-[#DCE6F5] hover:text-[#8E691E] dark:hover:text-[#E9C982] disabled:opacity-40 cursor-pointer disabled:cursor-default whitespace-nowrap"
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
                  className="font-semibold text-[#4C627D] dark:text-[#98AECB] hover:text-[#0F2744] dark:hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-default whitespace-nowrap"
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
              ? 'No bookmarked Surgery questions yet'
              : 'No matching 3rd BHMS Surgery questions found'}
          </p>
          <p className="text-sm text-[#546A84] dark:text-[#92A8C4] max-w-md mx-auto">
            {bookmarkedOnly
              ? 'Click Bookmark on any Surgery question card to save high-yield exam topics to your revision list.'
              : 'Try clearing your search term or switching the topic or examination year filter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-[#0F2744] hover:bg-[#19385E] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Show All 3rd BHMS Surgery Questions
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedSections.map((group) => (
            <section key={group.key} className="space-y-3.5">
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
                  <SurgeryQuestionCard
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
