import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, GraduationCap, Info, ShieldCheck, XCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BHMS_SUBJECTS, SOURCE_TYPE_META, type QuestionSourceType } from '../types/academy';
import { FINAL_BHMS_TOTAL_PAPERS, FINAL_BHMS_TOTAL_QUESTIONS } from '../data/finalBhmsPyq';

export function PyqBankView() {
  const { questions, setActiveView } = useAcademy();

  const [section, setSection] = useState<'bhms_ug' | 'aiapget'>('bhms_ug');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<QuestionSourceType | 'all'>('all');
  const [formatFilter, setFormatFilter] = useState<string>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (q.examTrack !== section) return false;
      if (subjectFilter !== 'all' && q.subjectCode !== subjectFilter) return false;
      if (sourceFilter !== 'all' && q.sourceType !== sourceFilter) return false;
      if (formatFilter !== 'all' && q.questionFormat !== formatFilter) return false;
      return true;
    });
  }, [questions, section, subjectFilter, sourceFilter, formatFilter]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Strict Provenance Governance · Separate UG University &amp; AIAPGET Tracks
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">
            Previous Year Question Bank
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-subtle border border-line rounded-xl">
          <button
            type="button"
            onClick={() => {
              setSection('bhms_ug');
              setFormatFilter('all');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              section === 'bhms_ug'
                ? 'bg-brand text-white shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            A. BHMS University Exams
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('aiapget');
              setFormatFilter('all');
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              section === 'aiapget'
                ? 'bg-brand text-white shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            B. AIAPGET Homoeopathy
          </button>
        </div>
      </div>

      {/* Direct Banner to Complete Final BHMS 102-Paper Archive */}
      <div className="bg-surface border border-line rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <GraduationCap className="w-5 h-5 text-brand-ink shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-ink">
              Final BHMS – Previous Year Questions &amp; Model Answers
            </p>
            <p className="text-xs text-ink-secondary mt-0.5">
              All {FINAL_BHMS_TOTAL_PAPERS} complete university exam papers ({FINAL_BHMS_TOTAL_QUESTIONS}{' '}
              numbered questions, 2010–2019) across Community Medicine, Materia Medica, Organon,
              Practice of Medicine &amp; Repertory with structured model answers.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveView('final-bhms-pyqs')}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-brand hover:opacity-95 text-white text-xs font-semibold shrink-0 cursor-pointer transition-opacity"
        >
          Open Final BHMS Archive
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Explicit Provenance & Integrity Notice */}
      <div className="bg-brand-soft border border-line rounded-xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
        <div className="text-xs text-ink leading-relaxed">
          <strong className="font-semibold">Provenance Transparency Guarantee:</strong> AYUSH Universe
          strictly separates <em>Verified Original PYQs</em> (uploaded by Faculty/Admins from verified
          university/NTA releases), <em>Reconstructed PYQs</em>, and <em>PYQ-Based Practice Questions</em>.
          Generated or practice items are never labeled as official PYQs.
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Subjects</option>
          {BHMS_SUBJECTS.map((s) => (
            <option key={s.code} value={s.code}>
              {s.code} — {s.shortName}
            </option>
          ))}
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as QuestionSourceType | 'all')}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Provenance Classifications</option>
          <option value="verified_pyq">Verified Original PYQs Only</option>
          <option value="reconstructed_pyq">Reconstructed PYQs</option>
          <option value="pyq_based_practice">PYQ-Based Practice</option>
          <option value="academy_practice">Academy Practice Questions</option>
        </select>

        <select
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value)}
          className="px-3.5 py-2 text-sm bg-surface text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
        >
          <option value="all">All Question Formats</option>
          <option value="mcq">Objective MCQs</option>
          <option value="long_answer">Long Answer (LAQ)</option>
          <option value="short_answer">Short Answer (SAQ)</option>
          <option value="short_note">Short Notes</option>
          <option value="differentiate">Differentiate Between</option>
          <option value="definition">Definitions</option>
          <option value="practical_viva">Practical / Viva</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="bg-surface border border-line rounded-2xl p-10 text-center space-y-2">
          <Info className="w-6 h-6 text-ink-muted mx-auto" />
          <p className="font-display text-lg font-bold text-ink">
            No questions match this provenance filter yet
          </p>
          <p className="text-xs text-ink-secondary max-w-md mx-auto">
            {sourceFilter === 'verified_pyq'
              ? 'Verified Original PYQs require official university or NTA source verification uploaded through the Faculty Studio and approved by Admin.'
              : 'Try broadening your subject or format selection, or upload verified source papers in the Faculty Studio.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => {
            const sourceMeta = SOURCE_TYPE_META[q.sourceType];
            const isRevealed = Boolean(revealedIds[q.id]);
            const picked = selectedOptions[q.id];

            return (
              <div key={q.id} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-brand-ink font-semibold">{q.subjectCode}</span>
                    <span>·</span>
                    <span>{q.questionFormat.replace('_', ' ')}</span>
                    <span>·</span>
                    <span>{q.examName}</span>
                    {q.pyqYear > 0 && (
                      <>
                        <span>·</span>
                        <span className="font-mono tabular-nums">{q.pyqYear}</span>
                      </>
                    )}
                  </div>
                  <span className={sourceMeta.toneClass}>{sourceMeta.label}</span>
                </div>

                <p className="text-base font-medium text-ink leading-relaxed">{q.prompt}</p>

                {q.questionFormat === 'mcq' && q.options.length > 0 && (() => {
                  const hasVerifiedKey = q.correctIndex >= 0 && q.correctIndex < q.options.length;
                  const showResult = picked !== undefined || isRevealed;
                  const isSelectionCorrect = picked !== undefined && hasVerifiedKey && picked === q.correctIndex;
                  const storedExplanation = (q.explanation || '').trim();

                  return (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, idx) => {
                          const isCorrect = hasVerifiedKey && idx === q.correctIndex;
                          const isPicked = picked === idx;
                          let style = 'bg-subtle border-line text-ink hover:border-brand/60 cursor-pointer';
                          if (showResult) {
                            if (isCorrect) {
                              style =
                                'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 dark:border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold cursor-default';
                            } else if (isPicked && !isCorrect && hasVerifiedKey) {
                              style =
                                'bg-red-50 dark:bg-red-950/50 border-red-600 dark:border-red-500 text-red-900 dark:text-red-200 font-semibold cursor-default';
                            } else {
                              style = 'bg-subtle border-line text-ink-secondary opacity-80 cursor-default';
                            }
                          }
                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={picked !== undefined}
                              onClick={() => {
                                if (picked !== undefined) return;
                                setSelectedOptions((prev) => ({ ...prev, [q.id]: idx }));
                              }}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-sm flex items-center justify-between gap-2 ${style}`}
                            >
                              <span>
                                <span className="font-mono text-xs mr-2">
                                  {String.fromCharCode(65 + idx)}.
                                </span>
                                {opt}
                              </span>
                              {showResult && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              )}
                              {showResult && hasVerifiedKey && isPicked && !isCorrect && (
                                <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {picked !== undefined && hasVerifiedKey && (
                        <div className="space-y-2" aria-live="polite">
                          <div
                            className={`rounded-xl border px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                              isSelectionCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/70 dark:border-emerald-600 text-emerald-900 dark:text-emerald-200'
                                : 'bg-red-50 dark:bg-red-950/50 border-red-500/70 dark:border-red-600 text-red-900 dark:text-red-200'
                            }`}
                          >
                            {isSelectionCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                            )}
                            <span>
                              {isSelectionCorrect
                                ? 'Correct Answer!'
                                : 'Incorrect Answer! Correct answer is highlighted in green.'}
                            </span>
                          </div>

                          {!isRevealed && storedExplanation.length > 0 && (
                            <div className="p-3.5 bg-subtle border border-line rounded-xl text-xs sm:text-sm space-y-1">
                              <p className="text-xs font-mono font-semibold text-brand-ink">
                                Explanation
                              </p>
                              <p className="text-ink leading-relaxed">{storedExplanation}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line">
                  <span className="text-xs text-ink-secondary">Topic: {q.topic}</span>
                  <div className="flex items-center gap-3">
                    {q.questionFormat === 'mcq' && (
                      <button
                        type="button"
                        onClick={() => setActiveView('tests')}
                        className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                      >
                        Attempt in CBT Test Engine
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
                    >
                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {isRevealed ? 'Hide Answer & Reference' : 'View Verified Answer & Reference'}
                    </button>
                  </div>
                </div>

                {isRevealed && (
                  <div className="p-4 bg-subtle border border-line rounded-xl text-sm space-y-2.5">
                    {q.modelAnswer && (
                      <div>
                        <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
                          Structured University Model Answer Framework
                        </p>
                        <p className="whitespace-pre-line text-ink leading-relaxed">
                          {q.modelAnswer}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-mono text-ink-muted mb-1">Academic Explanation</p>
                      <p className="text-ink leading-relaxed">{q.explanation}</p>
                    </div>
                    <p className="text-xs text-ink-secondary">Reference: {q.reference}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
