import type React from 'react';
import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  FileText,
  Printer,
  Search,
  Sparkles,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { THORAX_ANATOMY_NOTE_ID } from '../data/anatomyThoraxNotes';
import { ThoraxAnatomyNotesRenderer } from './ThoraxAnatomyNotesRenderer';
import {
  PATHOLOGY_INFLAMMATION_FULL_SEARCH_TEXT,
  PATHOLOGY_INFLAMMATION_NOTE_ID,
} from '../data/pathologyInflammationNotes';
import { PathologyInflammationNotesRenderer } from './PathologyInflammationNotesRenderer';
import { BHMS_SUBJECTS, NOTE_CATEGORIES, type StudyNote } from '../types/academy';

function RenderFormattedNote({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let tableBuffer: string[] = [];

  const flushTable = (keyPrefix: number) => {
    if (tableBuffer.length === 0) return;
    const rows = tableBuffer
      .filter((r) => !/^\|[\s:|-]+\|$/.test(r.trim()))
      .map((r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim())
      );

    if (rows.length > 0) {
      const [header, ...body] = rows;
      blocks.push(
        <div key={`tbl-${keyPrefix}`} className="my-5 overflow-x-auto border border-line rounded-xl">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-subtle text-ink">
              <tr>
                {header.map((cell, i) => (
                  <th key={i} className="px-3 py-2.5 font-semibold border-b border-line">
                    {cell.replace(/\*\*/g, '')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-surface">
              {body.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2.5 text-ink align-top">
                      {cell.replace(/\*\*/g, '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    tableBuffer = [];
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      tableBuffer.push(trimmed);
      return;
    }
    flushTable(idx);

    if (!trimmed) return;

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h3 key={idx} className="font-display text-xl font-bold text-ink mt-7 mb-2.5">
          {trimmed.replace(/^##\s+/, '')}
        </h3>
      );
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      const body = trimmed.replace(/^[-•]\s+/, '');
      blocks.push(
        <li key={idx} className="ml-5 list-disc text-[15px] leading-relaxed text-ink my-1.5">
          {renderInlineFormatting(body)}
        </li>
      );
    } else if (/^\d+\.\s/.test(trimmed)) {
      blocks.push(
        <p key={idx} className="text-[15px] leading-relaxed text-ink my-2 pl-1">
          {renderInlineFormatting(trimmed)}
        </p>
      );
    } else {
      blocks.push(
        <p key={idx} className="text-[15px] leading-[1.75] text-ink my-3">
          {renderInlineFormatting(trimmed)}
        </p>
      );
    }
  });

  flushTable(lines.length);
  return <div>{blocks}</div>;
}

function renderInlineFormatting(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="font-mono text-xs bg-brand-soft px-1.5 py-0.5 rounded text-brand-ink">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function DigitalNotesView() {
  const {
    notes,
    progressItems,
    toggleNoteBookmark,
    markNoteRead,
    setActiveView,
    selectedYearFilter,
  } = useAcademy();

  const [yearFilter, setYearFilter] = useState<string>(
    selectedYearFilter === 'all' ? 'all' : selectedYearFilter
  );
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | 'typed' | 'handwritten'>('all');
  const [search, setSearch] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || '');

  const progressMap = useMemo(() => {
    const map = new Map<string, { bookmarked: boolean; read: boolean }>();
    for (const p of progressItems) {
      if (p.itemType === 'note') {
        map.set(p.refId, {
          bookmarked: p.bookmarked,
          read: p.status === 'completed',
        });
      }
    }
    return map;
  }, [progressItems]);

  const filteredNotes = useMemo(() => {
    return notes.filter((n) => {
      if (yearFilter !== 'all' && n.profYear !== yearFilter) return false;
      if (subjectFilter !== 'all' && n.subjectCode !== subjectFilter) return false;
      if (categoryFilter !== 'all' && n.category !== categoryFilter) return false;
      if (formatFilter !== 'all' && n.format !== formatFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const searchableBody =
          n.id === PATHOLOGY_INFLAMMATION_NOTE_ID
            ? PATHOLOGY_INFLAMMATION_FULL_SEARCH_TEXT
            : n.content;
        const hay = `${n.title} ${n.subjectName} ${n.unit} ${n.chapter} ${n.topic} ${n.competencyCode} ${n.summary} ${n.category} ${searchableBody}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [notes, yearFilter, subjectFilter, categoryFilter, formatFilter, search]);

  const activeNote: StudyNote | undefined =
    filteredNotes.find((n) => n.id === selectedNoteId) || filteredNotes[0];

  const activeMeta = activeNote ? progressMap.get(activeNote.id) : undefined;
  const readCount = notes.filter((n) => progressMap.get(n.id)?.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5 no-print">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Typed Monographs · Handwritten Sheets · Print-Ready Revisions
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Digital Notes Library</h2>
        </div>
        <div className="text-xs font-mono text-ink-secondary tabular-nums">
          Reading Progress: <span className="text-ink font-semibold">{readCount}</span> /{' '}
          {notes.length} notes completed
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 no-print">
        <div className="lg:col-span-3 relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes, topics, codes..."
            className="w-full pl-10 pr-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          />
        </div>
        <div className="lg:col-span-2">
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">All Years</option>
            <option value="first_prof">1st Prof BHMS</option>
            <option value="second_prof">2nd Prof BHMS</option>
            <option value="third_prof">3rd Prof BHMS</option>
            <option value="final_prof">Final Prof BHMS</option>
            <option value="aiapget">AIAPGET High-Yield</option>
          </select>
        </div>
        <div className="lg:col-span-3">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">All Subjects</option>
            {BHMS_SUBJECTS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.shortName}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">All Categories</option>
            {NOTE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <select
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value as 'all' | 'typed' | 'handwritten')}
            className="w-full px-3 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">Typed &amp; Handwritten</option>
            <option value="typed">Typed Notes Only</option>
            <option value="handwritten">Handwritten Sheets</option>
          </select>
        </div>
      </div>

      {/* Main Split Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2.5 no-print">
          {filteredNotes.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-6 text-center">
              <p className="text-sm font-semibold text-ink mb-1">No notes match these filters</p>
              <button
                type="button"
                onClick={() => {
                  setYearFilter('all');
                  setSubjectFilter('all');
                  setCategoryFilter('all');
                  setFormatFilter('all');
                  setSearch('');
                }}
                className="text-xs text-brand-ink font-semibold hover:underline mt-2 cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filteredNotes.map((note) => {
              const st = progressMap.get(note.id);
              const selected = activeNote?.id === note.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedNoteId(note.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-surface border-brand shadow-xs dark:shadow-none'
                      : 'bg-surface/80 border-line hover:bg-surface hover:border-brand/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-ink-secondary mb-1">
                    <span className="font-mono font-semibold text-brand-ink">{note.subjectCode}</span>
                    <span>
                      {note.format === 'handwritten' ? 'Handwritten Sheet' : note.category}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink leading-snug mb-1.5">
                    {note.title}
                  </h3>
                  <div className="flex items-center justify-between text-[11px] text-ink-secondary">
                    <span className="truncate">{note.version}</span>
                    <span className="inline-flex items-center gap-2 shrink-0">
                      {st?.read && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                      {st?.bookmarked && <BookmarkCheck className="w-3.5 h-3.5 text-brand-ink" />}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Reading Canvas */}
        <div className="lg:col-span-8">
          {activeNote ? (
            <article className="bg-surface border border-line rounded-2xl p-6 sm:p-10 print-container">
              <div className="border-b border-line pb-6 mb-6">
                <p className="text-xs font-mono text-ink-secondary mb-2">
                  {activeNote.subjectCode} · {activeNote.category} ·{' '}
                  {activeNote.competencyCode || 'General CBDC'} ·{' '}
                  {activeNote.accessTier === 'free' ? 'Free Access' : 'Academy Preview'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mb-3">
                  {activeNote.title}
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4">{activeNote.summary}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ink-secondary">
                  <div>
                    <span>Reviewed by {activeNote.authorName}</span>
                    <span className="mx-2">·</span>
                    <span className="font-mono">{activeNote.version}</span>
                    {activeNote.updatedLabel && (
                      <>
                        <span className="mx-2">·</span>
                        <span>Updated {activeNote.updatedLabel}</span>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={() => void markNoteRead(activeNote)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        activeMeta?.read
                          ? 'bg-brand text-white border-brand'
                          : 'bg-subtle text-ink border-line hover:border-brand/50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeMeta?.read ? 'Marked Read' : 'Mark as Read'}
                    </button>

                    <button
                      type="button"
                      onClick={() => void toggleNoteBookmark(activeNote)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-subtle text-ink hover:border-brand/50 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      {activeMeta?.bookmarked ? (
                        <BookmarkCheck className="w-3.5 h-3.5 text-brand-ink" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                      {activeMeta?.bookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>

                    {activeNote.allowPrint && (
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-subtle text-ink hover:border-brand/50 text-xs font-semibold cursor-pointer transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print / PDF
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {activeNote.format === 'handwritten' && (
                <div className="mb-6 p-4 bg-brand-soft border border-line rounded-xl flex items-start gap-3">
                  <FileText className="w-4 h-4 text-brand-ink mt-0.5 shrink-0" />
                  <div className="text-xs text-ink">
                    <p className="font-semibold mb-0.5">Faculty Handwritten / Annotated Revision Sheet</p>
                    <p className="text-ink-secondary">
                      {activeNote.handwrittenRef ||
                        'Structured transcription of faculty-authored classroom revision sheet.'}
                    </p>
                  </div>
                </div>
              )}

              {activeNote.id === THORAX_ANATOMY_NOTE_ID ? (
                <ThoraxAnatomyNotesRenderer />
              ) : activeNote.id === PATHOLOGY_INFLAMMATION_NOTE_ID ? (
                <PathologyInflammationNotesRenderer />
              ) : (
                <div className="max-w-[70ch]">
                  <RenderFormattedNote content={activeNote.content} />
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-line space-y-4">
                <div>
                  <p className="text-xs font-mono text-ink-muted mb-1">Reference Bibliography</p>
                  <p className="text-xs text-ink leading-relaxed">{activeNote.bibliography}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
                  <p className="text-xs text-ink-secondary">
                    Need clarification on a concept from this monograph?
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveView('ai-assistant')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Ask Grounded AI Study Assistant
                  </button>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  );
}
