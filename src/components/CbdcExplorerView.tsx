import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Circle, Clock, ClipboardCheck, Search } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  BHMS_SUBJECTS,
  PROF_YEAR_LABELS,
  type BhmsProfYear,
  type CompetencyProgressStatus,
  type CurriculumNode,
} from '../types/academy';

export function CbdcExplorerView() {
  const {
    selectedYearFilter,
    setSelectedYearFilter,
    curriculumNodes,
    notes,
    questions,
    progressItems,
    setCompetencyStatus,
    setActiveView,
  } = useAcademy();

  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(curriculumNodes[0]?.id || '');

  const statusMap = useMemo(() => {
    const map = new Map<string, CompetencyProgressStatus>();
    for (const p of progressItems) {
      if (p.itemType === 'competency') {
        map.set(p.refId, (p.status as CompetencyProgressStatus) || 'not_started');
      }
    }
    return map;
  }, [progressItems]);

  const availableSubjects = useMemo(() => {
    if (selectedYearFilter === 'all') return BHMS_SUBJECTS;
    return BHMS_SUBJECTS.filter((s) => s.profYear === selectedYearFilter);
  }, [selectedYearFilter]);

  const filteredNodes = useMemo(() => {
    return curriculumNodes.filter((n) => {
      if (selectedYearFilter !== 'all' && n.profYear !== selectedYearFilter) return false;
      if (subjectFilter !== 'all' && n.subjectCode !== subjectFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const hay = `${n.competencyCode} ${n.subjectName} ${n.unit} ${n.chapter} ${n.topic} ${n.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [curriculumNodes, selectedYearFilter, subjectFilter, searchTerm]);

  const activeNode: CurriculumNode | undefined =
    filteredNodes.find((n) => n.id === selectedNodeId) || filteredNodes[0];

  const yearStats = useMemo(() => {
    return (['first_prof', 'second_prof', 'third_prof', 'final_prof'] as BhmsProfYear[]).map((y) => {
      const list = curriculumNodes.filter((n) => n.profYear === y);
      const done = list.filter((n) => statusMap.get(n.id) === 'completed').length;
      return {
        year: y,
        label: PROF_YEAR_LABELS[y].short,
        done,
        total: list.length,
        pct: list.length > 0 ? Math.round((done / list.length) * 100) : 0,
      };
    });
  }, [curriculumNodes, statusMap]);

  const relatedNotes = activeNode
    ? notes.filter(
        (n) =>
          n.competencyCode === activeNode.competencyCode ||
          n.subjectCode === activeNode.subjectCode
      )
    : [];

  const relatedQuestions = activeNode
    ? questions.filter(
        (q) =>
          q.competencyCode === activeNode.competencyCode ||
          q.subjectCode === activeNode.subjectCode
      )
    : [];

  const activeStatus: CompetencyProgressStatus = activeNode
    ? statusMap.get(activeNode.id) || 'not_started'
    : 'not_started';

  return (
    <div className="space-y-8">
      {/* Header & Year Completion Strip */}
      <div className="border-b border-line pb-6">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Hierarchy: Professional Year → Subject → Unit → Chapter → Topic → Competency
        </p>
        <h2 className="font-display text-3xl font-bold text-ink mb-5">
          NCH CBDC Curriculum Explorer
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {yearStats.map((ys) => (
            <button
              key={ys.year}
              type="button"
              onClick={() => {
                setSelectedYearFilter(ys.year);
                setSubjectFilter('all');
              }}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                selectedYearFilter === ys.year
                  ? 'bg-surface border-brand shadow-xs dark:shadow-none'
                  : 'bg-surface/80 border-line hover:bg-surface hover:border-brand/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-ink-secondary mb-1.5">
                <span className="font-semibold text-ink">{ys.label}</span>
                <span className="font-mono tabular-nums text-brand-ink font-semibold">{ys.pct}%</span>
              </div>
              <div className="h-1.5 w-full bg-subtle rounded-full overflow-hidden mb-1.5">
                <div className="h-full bg-brand rounded-full" style={{ width: `${ys.pct}%` }} />
              </div>
              <p className="text-[11px] font-mono tabular-nums text-ink-secondary">
                {ys.done} of {ys.total} competencies completed
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Filters Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-3">
          <select
            value={selectedYearFilter}
            onChange={(e) => {
              setSelectedYearFilter(e.target.value as BhmsProfYear | 'all');
              setSubjectFilter('all');
            }}
            className="w-full px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">All Professional Years</option>
            <option value="first_prof">First Professional BHMS</option>
            <option value="second_prof">Second Professional BHMS</option>
            <option value="third_prof">Third Professional BHMS</option>
            <option value="final_prof">Final Professional BHMS</option>
          </select>
        </div>

        <div className="md:col-span-4">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          >
            <option value="all">All NCH Subjects ({availableSubjects.length})</option>
            {availableSubjects.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.shortName}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search competency code, unit, chapter, or topic..."
            className="w-full pl-10 pr-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
          />
        </div>
      </div>

      {/* Two-Column Explorer Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          {filteredNodes.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-6 text-center">
              <p className="text-sm font-semibold text-ink mb-1">No matching competencies found</p>
              <p className="text-xs text-ink-secondary">
                Adjust your Professional Year or Subject filter, or add verified competencies in Faculty Studio.
              </p>
            </div>
          ) : (
            filteredNodes.map((node) => {
              const st = statusMap.get(node.id) || 'not_started';
              const isSelected = activeNode?.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-surface border-brand shadow-xs dark:shadow-none'
                      : 'bg-surface/80 border-line hover:bg-surface hover:border-brand/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                    <span className="font-mono font-semibold text-brand-ink">
                      {node.competencyCode}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-secondary">
                      {st === 'completed' && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {st === 'in_progress' && (
                        <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      )}
                      {st === 'not_started' && <Circle className="w-3.5 h-3.5 text-ink-muted" />}
                      <span>
                        {st === 'completed'
                          ? 'Completed'
                          : st === 'in_progress'
                            ? 'In Progress'
                            : 'Not Started'}
                      </span>
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-ink leading-snug mb-1">
                    {node.topic}
                  </p>
                  <p className="text-xs text-ink-secondary truncate">
                    {node.subjectCode} · {node.chapter} · {node.millerLevel}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-7">
          {activeNode ? (
            <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-mono text-ink-secondary mb-2">
                  {PROF_YEAR_LABELS[activeNode.profYear].short} / {activeNode.subjectCode} /{' '}
                  {activeNode.unit}
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {activeNode.topic}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-brand-ink">
                    {activeNode.competencyCode}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary">
                  {activeNode.subjectName} · Chapter: {activeNode.chapter} · Miller Level:{' '}
                  <span className="font-semibold text-ink">{activeNode.millerLevel}</span>
                </p>
              </div>

              {/* Completion Status Segmented Control */}
              <div className="py-4 border-y border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-semibold text-ink">Competency Mastery Status</span>
                <div className="flex items-center gap-1 p-1 bg-subtle border border-line rounded-xl">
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
                      onClick={() => void setCompetencyStatus(activeNode, opt.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        activeStatus === opt.id
                          ? 'bg-brand text-white'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 text-sm text-ink">
                <div>
                  <h4 className="text-xs font-mono text-ink-muted mb-1.5">Competency Description</h4>
                  <p className="leading-relaxed text-ink">{activeNode.description}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-ink-muted mb-2">Specific Learning Objectives</h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-ink">
                    {activeNode.learningObjectives.map((obj, i) => (
                      <li key={i} className="leading-relaxed">
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-ink-muted mb-1.5">Expected Learning Outcomes</h4>
                  <p className="leading-relaxed text-ink-secondary">{activeNode.expectedOutcomes}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-subtle border border-line rounded-xl">
                    <p className="text-xs font-mono text-ink-muted mb-1">Teaching-Learning Methods</p>
                    <p className="text-xs text-ink leading-relaxed">{activeNode.tlMethods}</p>
                  </div>
                  <div className="p-4 bg-subtle border border-line rounded-xl">
                    <p className="text-xs font-mono text-ink-muted mb-1">Assessment Methods</p>
                    <p className="text-xs text-ink leading-relaxed">
                      {activeNode.assessmentMethods}
                    </p>
                  </div>
                </div>
              </div>

              {/* Linked Resources */}
              <div className="pt-4 border-t border-line space-y-3">
                <p className="text-xs font-mono text-ink-secondary">
                  Linked Study Material · {activeNode.curriculumVersion}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveView('notes')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-brand-ink" />
                    Related Notes ({relatedNotes.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('mcq')}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5 text-brand-ink" />
                    Related MCQs &amp; PYQs ({relatedQuestions.length})
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
