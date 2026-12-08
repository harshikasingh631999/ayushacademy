import { useState } from 'react';
import { CheckSquare, ClipboardList, Eye, EyeOff, FileText, ShieldAlert, Square, Stethoscope } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { PRACTICAL_VIVA_MODULES } from '../data/seedCatalog';
import { PROF_YEAR_LABELS, type BhmsProfYear } from '../types/academy';

// ---------------------------------------------------------------------------
// 1. UNIVERSITY EXAM PREPARATION VIEW
// ---------------------------------------------------------------------------
export function UniversityExamPrepView() {
  const { questions, setActiveView } = useAcademy();
  const [yearFilter, setYearFilter] = useState<'all' | BhmsProfYear>('all');
  const [formatFilter, setFormatFilter] = useState<string>('all');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const descriptiveQuestions = questions.filter((q) => {
    if (q.questionFormat === 'mcq') return false;
    if (yearFilter !== 'all' && q.profYear !== yearFilter) return false;
    if (formatFilter !== 'all' && q.questionFormat !== formatFilter) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          LAQ · SAQ · Short Notes · Differentiate Between · Answer-Writing Frameworks
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          BHMS University Examination Preparation
        </h2>
      </div>

      {/* University Answer-Writing Technique Blueprint */}
      <div className="bg-surface border border-line rounded-2xl p-6">
        <h3 className="font-display text-lg font-bold text-ink mb-3">
          Structured Answer-Writing Standards for BHMS Theory Papers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-ink-secondary leading-relaxed">
          <div>
            <p className="font-mono text-brand-ink font-semibold mb-1">Long Answer (10–15 Marks)</p>
            <p>
              Begin with an exact textbook definition or aphorism quote, organize into 5–6 underlined
              headings, draw at least one clean schematic diagram or flowchart, and close with clinical
              or homoeopathic therapeutic correlation.
            </p>
          </div>
          <div>
            <p className="font-mono text-brand-ink font-semibold mb-1">Short Notes (5 Marks)</p>
            <p>
              Limit to 1.5 structured pages: Introduction/Definition, 3–4 core mechanism or keynote
              points, modalities/diagnostic criteria, and one concrete clinical example.
            </p>
          </div>
          <div>
            <p className="font-mono text-brand-ink font-semibold mb-1">Differentiate Between (5 Marks)</p>
            <p>
              Always present a ruled 3-column comparative table (Parameter | Entity A | Entity B) with
              6–8 high-yield clinical, pathological, or drug-picture rows rather than loose paragraphs.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value as 'all' | BhmsProfYear)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Professional Years</option>
          <option value="first_prof">First Prof BHMS</option>
          <option value="second_prof">Second Prof BHMS</option>
          <option value="third_prof">Third Prof BHMS</option>
          <option value="final_prof">Final Prof BHMS</option>
        </select>
        <select
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All University Formats</option>
          <option value="long_answer">Long Answer Questions (LAQ)</option>
          <option value="short_answer">Short Answer Questions (SAQ)</option>
          <option value="short_note">Short Notes</option>
          <option value="differentiate">Differentiate Between</option>
          <option value="definition">Important Definitions</option>
        </select>
        <button
          type="button"
          onClick={() => setActiveView('practical-viva')}
          className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
        >
          <Stethoscope className="w-3.5 h-3.5 text-brand-ink" />
          Open Practical &amp; Viva Guides
        </button>
      </div>

      {/* Descriptive Question Bank */}
      <div className="space-y-4">
        {descriptiveQuestions.map((q) => {
          const open = Boolean(openAnswers[q.id]);
          return (
            <div key={q.id} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                <span className="font-mono font-semibold text-brand-ink">
                  {q.subjectCode} · {q.questionFormat.replace('_', ' ').toUpperCase()}
                </span>
                <span>{q.examName}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink leading-snug">
                {q.prompt}
              </h3>
              <div className="flex items-center justify-between pt-2 border-t border-line">
                <span className="text-xs text-ink-secondary">Topic: {q.topic}</span>
                <button
                  type="button"
                  onClick={() => setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
                >
                  {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {open ? 'Hide Model Answer' : 'View Model Answer & Strategy'}
                </button>
              </div>
              {open && (
                <div className="p-4 bg-subtle border border-line rounded-xl space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-mono font-semibold text-brand-ink mb-1">Model Answer Blueprint</p>
                    <p className="whitespace-pre-line text-ink leading-relaxed">{q.modelAnswer}</p>
                  </div>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    <strong className="text-ink">Examiner Tip:</strong> {q.explanation}
                  </p>
                  <p className="text-xs text-ink-secondary">Reference: {q.reference}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. PRACTICAL & VIVA PREPARATION VIEW
// ---------------------------------------------------------------------------
export function PracticalVivaView() {
  const [activeId, setActiveId] = useState(PRACTICAL_VIVA_MODULES[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [revealedViva, setRevealedViva] = useState<Record<string, boolean>>({});

  const mod = PRACTICAL_VIVA_MODULES.find((m) => m.id === activeId) || PRACTICAL_VIVA_MODULES[0];

  return (
    <div className="space-y-6">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          OSPE / OSCE Spotters · Instruments · Practical Checklists · Viva-Voce · Logbook Guidance
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          Practical &amp; Viva Examination Preparation
        </h2>
      </div>

      {/* Module Selector */}
      <div className="flex flex-wrap gap-2">
        {PRACTICAL_VIVA_MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActiveId(m.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
              m.id === mod.id
                ? 'bg-brand text-white border-brand shadow-xs'
                : 'bg-surface text-ink border-line hover:border-brand/50'
            }`}
          >
            {m.subjectCode} · {PROF_YEAR_LABELS[m.profYear].short}
          </button>
        ))}
      </div>

      <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-8">
        <div>
          <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
            {mod.subjectCode} · {mod.subjectName}
          </p>
          <h3 className="font-display text-2xl font-bold text-ink">{mod.title}</h3>
        </div>

        <div>
          <h4 className="text-xs font-mono text-ink-muted mb-2">Essential Laboratory / Clinical Protocol</h4>
          <ul className="space-y-2 list-disc pl-5 text-sm text-ink">
            {mod.practicalNotes.map((n, i) => (
              <li key={i} className="leading-relaxed">
                {n}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono text-ink-muted mb-3">High-Yield Spotters &amp; Identification</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mod.spotters.map((sp) => (
              <div key={sp.item} className="p-4 bg-subtle border border-line rounded-xl space-y-1.5">
                <p className="font-display text-base font-bold text-ink">{sp.item}</p>
                <p className="text-xs text-ink leading-relaxed">
                  <strong>Identification:</strong> {sp.identificationPoints}
                </p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  <strong className="text-ink">Exam / Clinical Note:</strong> {sp.clinicalNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono text-ink-muted mb-3">Instruments, Apparatus &amp; Specimens</h4>
          <div className="divide-y divide-line border border-line rounded-xl overflow-hidden">
            {mod.instrumentsOrSpecimens.map((inst) => (
              <div key={inst.name} className="p-4 flex flex-col sm:flex-row sm:items-baseline gap-2 bg-surface">
                <span className="font-semibold text-sm text-ink sm:w-56 shrink-0">{inst.name}</span>
                <span className="text-xs text-ink-secondary leading-relaxed">{inst.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono text-ink-muted mb-3">Interactive Exam-Day Readiness Checklist</h4>
          <div className="space-y-2">
            {mod.checklist.map((item, idx) => {
              const key = `${mod.id}_${idx}`;
              const checked = Boolean(checkedItems[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className="w-full text-left flex items-start gap-2.5 p-3 rounded-xl bg-subtle border border-line hover:border-brand/50 text-sm cursor-pointer transition-colors"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                  )}
                  <span className={checked ? 'line-through text-ink-secondary' : 'text-ink'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono text-ink-muted mb-3">Commonly Asked Viva-Voce Questions</h4>
          <div className="space-y-3">
            {mod.vivaQuestions.map((vq, idx) => {
              const key = `viva_${mod.id}_${idx}`;
              const shown = Boolean(revealedViva[key]);
              return (
                <div key={key} className="p-4 border border-line rounded-xl space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium text-ink">{vq.question}</p>
                    <button
                      type="button"
                      onClick={() => setRevealedViva((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className="text-xs font-semibold text-brand-ink hover:underline shrink-0 cursor-pointer"
                    >
                      {shown ? 'Hide' : 'Reveal Answer'}
                    </button>
                  </div>
                  {shown && (
                    <p className="text-xs text-ink-secondary leading-relaxed pt-2 border-t border-line">
                      {vq.modelAnswer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-4 bg-brand-soft border border-line rounded-xl flex items-start gap-3">
          <ClipboardList className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
          <div className="text-xs text-ink leading-relaxed">
            <strong className="font-semibold">NCH Logbook &amp; Record Guidance:</strong>{' '}
            {mod.logbookGuidance}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. CLINICAL CASE LEARNING VIEW
// ---------------------------------------------------------------------------
export function ClinicalCaseLearningView() {
  const { clinicalCases } = useAcademy();
  const [selectedId, setSelectedId] = useState(clinicalCases[0]?.id || '');
  const [showDiscussion, setShowDiscussion] = useState(false);

  const activeCase = clinicalCases.find((c) => c.id === selectedId) || clinicalCases[0];

  return (
    <div className="space-y-6">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Anonymized Educational Cases · Clinical Reasoning · Differential Diagnosis
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">Clinical Case Learning</h2>
      </div>

      <div className="p-4 bg-brand-soft border border-line rounded-xl flex items-start gap-3 text-xs text-ink">
        <ShieldAlert className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Educational Cases Only:</strong> All clinical profiles below are fictional or strictly
          anonymized for BHMS academic reasoning. Never rely on educational cases for personal medical
          diagnosis or treatment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          {clinicalCases.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedId(c.id);
                setShowDiscussion(false);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                activeCase?.id === c.id
                  ? 'bg-surface border-brand shadow-xs dark:shadow-none'
                  : 'bg-surface/80 border-line hover:bg-surface hover:border-brand/40'
              }`}
            >
              <p className="text-[11px] font-mono font-semibold text-brand-ink mb-1">
                {c.subjectCode} · {PROF_YEAR_LABELS[c.profYear].short}
              </p>
              <h3 className="font-display text-base font-bold text-ink leading-snug mb-1">
                {c.title}
              </h3>
              <p className="text-xs text-ink-secondary line-clamp-2">{c.patientProfile}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8">
          {activeCase ? (
            <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-line pb-4">
                <p className="text-xs font-mono text-ink-secondary mb-1">
                  {activeCase.subjectCode} · {activeCase.subjectName}
                </p>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {activeCase.title}
                </h3>
              </div>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">Patient Profile (Anonymized)</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.patientProfile}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">Chief Complaints</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.chiefComplaints}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">History of Present Illness</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.hpi}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">Relevant Past History</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.pastHistory}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">Clinical Examination</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.clinicalExam}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1">Investigations</dt>
                  <dd className="text-ink leading-relaxed">{activeCase.investigations}</dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-ink-muted mb-1.5">Differential Diagnosis</dt>
                  <dd>
                    <ul className="list-disc pl-5 space-y-1 text-ink">
                      {activeCase.differentials.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-line space-y-3">
                <p className="text-xs font-mono font-semibold text-brand-ink">
                  Self-Assessment Learning Questions
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm text-ink">
                  {activeCase.learningQuestions.map((lq, i) => (
                    <li key={i}>{lq}</li>
                  ))}
                </ol>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowDiscussion(!showDiscussion)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {showDiscussion ? 'Hide Case Analysis & Discussion' : 'Reveal Case Analysis & Discussion'}
                </button>
              </div>

              {showDiscussion && (
                <div className="p-5 bg-subtle border border-line rounded-xl space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
                      Integrated Case Analysis
                    </p>
                    <p className="text-ink leading-relaxed">{activeCase.caseAnalysis}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-ink-muted mb-1">Academic Discussion &amp; Safety</p>
                    <p className="text-ink-secondary leading-relaxed">{activeCase.discussion}</p>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
