import { ArrowRight, BookOpen, CheckCircle2, ClipboardCheck, Stethoscope } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BHMS_SUBJECTS, PROF_YEAR_LABELS, type BhmsProfYear } from '../types/academy';

const YEARS: BhmsProfYear[] = ['first_prof', 'second_prof', 'third_prof', 'final_prof'];

export function BhmsProgramsView() {
  const {
    selectedYearFilter,
    setSelectedYearFilter,
    setActiveView,
    curriculumNodes,
    notes,
    questions,
    progressItems,
  } = useAcademy();

  const activeYear: BhmsProfYear =
    selectedYearFilter === 'all' ? 'first_prof' : selectedYearFilter;

  const yearMeta = PROF_YEAR_LABELS[activeYear];
  const subjects = BHMS_SUBJECTS.filter((s) => s.profYear === activeYear);
  const yearNodes = curriculumNodes.filter((n) => n.profYear === activeYear);
  const yearNotes = notes.filter((n) => n.profYear === activeYear);
  const yearQuestions = questions.filter((q) => q.profYear === activeYear);

  const completedNodeIds = new Set(
    progressItems
      .filter((p) => p.itemType === 'competency' && p.status === 'completed')
      .map((p) => p.refId)
  );

  const completedInYear = yearNodes.filter((n) => completedNodeIds.has(n.id)).length;
  const yearPercent = yearNodes.length > 0 ? Math.round((completedInYear / yearNodes.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            National Commission for Homoeopathy (NCH) · Regulations 2022
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">
            BHMS Professional Year Programs
          </h2>
        </div>

        {/* Segmented Professional Year Selector */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-subtle border border-line rounded-xl">
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setSelectedYearFilter(y)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeYear === y
                  ? 'bg-brand text-white shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {PROF_YEAR_LABELS[y].short}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Year Overview */}
      <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 shadow-xs dark:shadow-none">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-ink-secondary mb-2">{yearMeta.duration}</p>
            <h3 className="font-display text-2xl font-bold text-ink mb-3">
              {yearMeta.title}
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">{yearMeta.summary}</p>
          </div>

          <div className="grid grid-cols-3 gap-6 shrink-0 pt-2 lg:pt-0 lg:border-l lg:border-line lg:pl-8">
            <div>
              <p className="font-mono text-2xl font-semibold text-brand-ink tabular-nums">
                {yearPercent}%
              </p>
              <p className="text-xs text-ink-secondary">CBDC Progress</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
                {yearNotes.length}
              </p>
              <p className="text-xs text-ink-secondary">Digital Notes</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
                {yearQuestions.length}
              </p>
              <p className="text-xs text-ink-secondary">MCQs &amp; PYQs</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-line flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveView('cbdc')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer"
          >
            Open CBDC Competencies
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveView('notes')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-brand-ink" />
            Read Year Notes
          </button>
          <button
            type="button"
            onClick={() => setActiveView('mcq')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-brand-ink" />
            Practice MCQs
          </button>
          <button
            type="button"
            onClick={() => setActiveView('practical-viva')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl transition-colors cursor-pointer"
          >
            <Stethoscope className="w-3.5 h-3.5 text-brand-ink" />
            Practical &amp; Viva
          </button>
        </div>
      </div>

      {/* Subject Directory Grid */}
      <div>
        <h3 className="font-display text-xl font-bold text-ink mb-4">
          Prescribed NCH Subjects ({subjects.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {subjects.map((subj) => {
            const subjNodes = curriculumNodes.filter((n) => n.subjectCode === subj.code);
            const subjCompleted = subjNodes.filter((n) => completedNodeIds.has(n.id)).length;
            const subjNotes = notes.filter((n) => n.subjectCode === subj.code).length;
            const subjQs = questions.filter((q) => q.subjectCode === subj.code).length;
            const pct = subjNodes.length > 0 ? Math.round((subjCompleted / subjNodes.length) * 100) : 0;

            return (
              <div
                key={subj.code}
                className="bg-surface border border-line hover:border-brand/40 rounded-2xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary mb-2">
                    <span className="font-mono font-semibold text-brand-ink">{subj.code}</span>
                    <span>
                      {subj.practicalComponent ? 'Theory + Practical/Viva' : 'Theory + Viva'}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-ink mb-2">
                    {subj.name}
                  </h4>
                  <p className="text-xs text-ink-secondary mb-4">{subj.nchPaperStructure}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-line">
                  <div className="flex items-center justify-between text-xs text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="tabular-nums">
                        {subjCompleted}/{subjNodes.length} CBDC modules
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-ink font-semibold">{pct}%</span>
                  </div>
                  <div className="h-2 w-full bg-subtle rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-ink-secondary pt-1">
                    <span className="tabular-nums">
                      {subjNotes} Notes · {subjQs} Questions
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedYearFilter(activeYear);
                        setActiveView('cbdc');
                      }}
                      className="text-brand-ink font-semibold hover:underline cursor-pointer"
                    >
                      Explore syllabus
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
