import { ArrowRight, BookOpen, ClipboardCheck, FileText, Target } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { VISUAL_ASSETS } from '../data/seedCatalog';
import { AIAPGET_SUBJECT_BLUEPRINT } from '../types/academy';
import { EditorialImage } from './EditorialImage';

export function AiapgetPrepView() {
  const { setActiveView, questions, notes, testAttempts } = useAcademy();

  const aiapgetQuestions = questions.filter((q) => q.examTrack === 'aiapget');
  const aiapgetNotes = notes.filter(
    (n) =>
      n.profYear === 'aiapget' ||
      n.category === 'One-Page Revision Sheets' ||
      n.category === 'Quick Revision Notes'
  );
  const aiapgetAttempts = testAttempts.filter((a) => a.examTrack === 'aiapget');

  const avgAccuracy =
    aiapgetAttempts.length > 0
      ? Math.round(
          aiapgetAttempts.reduce((acc, a) => acc + a.accuracy, 0) / aiapgetAttempts.length
        )
      : null;

  return (
    <div className="space-y-8">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-line pb-8">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono font-medium text-brand-ink mb-2">
              National Testing Agency (NTA) · Homoeopathy PG Entrance Track
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3">
              AIAPGET Homoeopathy Preparation
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-2xl mb-6">
              Maintained structurally separate from BHMS University descriptive exams. Built directly
              around the official NTA Computer-Based Test format: 120 single-best-response MCQs,
              480 maximum marks, 120 minutes, +4 for correct, and -1 negative marking.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              Start AIAPGET 2025 Official Mock Test (120 Qs · 120m)
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveView('mcq')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-ink bg-surface border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
            >
              <ClipboardCheck className="w-3.5 h-3.5 text-brand-ink" />
              AIAPGET MCQs ({aiapgetQuestions.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView('aiapget-pyq')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-ink bg-surface border border-line hover:border-brand/50 rounded-xl cursor-pointer transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-brand-ink" />
              AIAPGET 2025 PYQ &amp; PDF Archive
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={VISUAL_ASSETS.readingRoom}
            alt="Sunlit medical reading room prepared for focused AIAPGET postgraduate entrance study"
            aspectClass="aspect-[16/10] lg:h-full"
          />
        </div>
      </div>

      {/* Official NTA Pattern & Genuine Student Tracking */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Official Pattern</p>
          <p className="font-mono text-xl font-semibold text-ink tabular-nums">120 MCQs</p>
          <p className="text-[11px] text-ink-secondary mt-1">120 Minutes · English CBT</p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Marking Scheme</p>
          <p className="font-mono text-xl font-semibold text-brand-ink tabular-nums">+4 / -1 / 0</p>
          <p className="text-[11px] text-ink-secondary mt-1">Total 480 Marks</p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Your AIAPGET Mocks</p>
          <p className="font-mono text-xl font-semibold text-ink tabular-nums">
            {aiapgetAttempts.length}
          </p>
          <p className="text-[11px] text-ink-secondary mt-1">Completed attempts logged</p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Mean AIAPGET Accuracy</p>
          <p className="font-mono text-xl font-semibold text-brand-ink tabular-nums">
            {avgAccuracy !== null ? `${avgAccuracy}%` : '—'}
          </p>
          <p className="text-[11px] text-ink-secondary mt-1">
            {avgAccuracy !== null ? 'Derived from real attempts' : 'Complete a mock to measure'}
          </p>
        </div>
      </div>

      {/* Official 12-Subject Weightage Blueprint */}
      <div className="bg-surface border border-line rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-line flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              Official Subject-Wise Question Weightage (NCH / NTA Blueprint)
            </h3>
            <p className="text-xs text-ink-secondary">
              Core Homoeopathic subjects + Practice of Medicine contribute 76 of 120 questions (304 marks).
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-brand-ink inline-flex items-center gap-1">
            <Target className="w-3.5 h-3.5" />
            120 Qs · 480 Marks
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-subtle text-xs font-mono text-ink-secondary">
              <tr>
                <th className="px-6 py-3">Subject</th>
                <th className="px-6 py-3 text-right">NTA Questions</th>
                <th className="px-6 py-3 text-right">Max Marks</th>
                <th className="px-6 py-3 text-right">Live Bank MCQs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {AIAPGET_SUBJECT_BLUEPRINT.map((row) => {
                const countInBank = aiapgetQuestions.filter((q) =>
                  row.subjectCodes.includes(q.subjectCode)
                ).length;
                return (
                  <tr key={row.subject} className="hover:bg-subtle/60 transition-colors">
                    <td className="px-6 py-3 font-medium text-ink">{row.subject}</td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-ink">{row.questions}</td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums text-ink">{row.marks}</td>
                    <td className="px-6 py-3 text-right font-mono tabular-nums font-semibold text-brand-ink">
                      {countInBank}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* High-Yield Revision Sheets */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl font-bold text-ink">
            High-Yield AIAPGET Revision Sheets
          </h3>
          <button
            type="button"
            onClick={() => setActiveView('notes')}
            className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
          >
            Open full Digital Library
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiapgetNotes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveView('notes')}
              className="text-left bg-surface border border-line hover:border-brand/50 rounded-2xl p-5 transition-colors cursor-pointer"
            >
              <p className="text-[11px] font-mono font-semibold text-brand-ink mb-1.5">
                {n.subjectCode} · {n.category}
              </p>
              <h4 className="font-display text-base font-bold text-ink mb-2">{n.title}</h4>
              <p className="text-xs text-ink-secondary line-clamp-2 mb-3">{n.summary}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">
                <BookOpen className="w-3.5 h-3.5" />
                Read Sheet
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
