import React, { useState } from 'react';
import {
  BookmarkCheck,
  CheckSquare,
  Plus,
  RotateCw,
  Square,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  BHMS_SUBJECTS,
  getCurriculumAccessPolicy,
  type StudentProgressItem,
} from '../types/academy';

// ---------------------------------------------------------------------------
// 1. REVISION CENTRE VIEW
// ---------------------------------------------------------------------------
export function RevisionCentreView() {
  const {
    profile,
    isFacultyOrAdmin,
    progressItems,
    notes,
    questions,
    addFlashcard,
    removeProgressItem,
    setActiveView,
    navigateCurriculum,
  } = useAcademy();

  const curriculumAccess = getCurriculumAccessPolicy(profile, isFacultyOrAdmin);

  const [tab, setTab] = useState<'flashcards' | 'bookmarks' | 'incorrect' | 'quick'>('flashcards');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [subjectCode, setSubjectCode] = useState('HomUG-OM-I');
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);

  const flashcards = progressItems.filter((p) => p.itemType === 'flashcard');
  const bookmarkedNotes = progressItems.filter((p) => p.itemType === 'note' && p.bookmarked);
  const bookmarkedQuestions = progressItems.filter((p) => p.itemType === 'question' && p.bookmarked);
  const incorrectQuestions = progressItems.filter(
    (p) => p.itemType === 'question' && p.incorrectCount > 0
  );
  const quickNotes = notes.filter(
    (n) =>
      n.category === 'Quick Revision Notes' ||
      n.category === 'One-Page Revision Sheets' ||
      n.category === 'Tables and Comparisons' ||
      n.category === 'Mnemonics and Memory Tricks'
  );

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    setSaving(true);
    try {
      await addFlashcard({ subjectCode, front, back });
      setFront('');
      setBack('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Active Recall · Flashcards · Bookmarks · Mistake Bank · Quick Sheets
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Revision Centre</h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-subtle border border-line rounded-xl">
          {(
            [
              { id: 'flashcards', label: `Flashcards (${flashcards.length})` },
              {
                id: 'bookmarks',
                label: `Bookmarks (${bookmarkedNotes.length + bookmarkedQuestions.length})`,
              },
              { id: 'incorrect', label: `Incorrect Queue (${incorrectQuestions.length})` },
              { id: 'quick', label: `Quick Revision (${quickNotes.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tab === t.id ? 'bg-brand text-white shadow-xs' : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {curriculumAccess.mode === 'revision_library' && (
        <div className="rounded-2xl bg-[#ECF7F1] dark:bg-[#172B23] border border-[#CFE6D8] dark:border-[#243E33] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#146548] dark:text-[#6EE7B7]">
              Intern &amp; Passout Full Revision Access
            </p>
            <h3 className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5">
              All-Years BHMS Curriculum Library (1st to Final Professional)
            </h3>
            <p className="text-xs text-[#4F6B5F] dark:text-[#98B4A7] mt-0.5">
              Revise subjects, units, chapters, and NCH CBDC competencies across all four BHMS
              professional years for clinical practice and AIAPGET.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateCurriculum({ level: 'select' })}
            className="px-4 py-2.5 text-xs font-semibold text-white bg-[#145C42] hover:bg-[#0F4934] rounded-xl transition-colors whitespace-nowrap self-start sm:self-center cursor-pointer"
          >
            Open Revision Library →
          </button>
        </div>
      )}

      {tab === 'flashcards' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddCard}
            className="lg:col-span-4 bg-surface border border-line rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-ink">Create Revision Flashcard</h3>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Subject</label>
              <select
                value={subjectCode}
                onChange={(e) => setSubjectCode(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                {BHMS_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.shortName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Front (Question / Keynote / Aphorism)
              </label>
              <textarea
                required
                rows={2}
                value={front}
                onChange={(e) => setFront(e.target.value)}
                placeholder="e.g., Aphorism 270 (6th Ed.) LM Scale succussion count?"
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Back (Concise Answer / Mnemonic)
              </label>
              <textarea
                required
                rows={3}
                value={back}
                onChange={(e) => setBack(e.target.value)}
                placeholder="100 downward strokes per degree; 1:50,000 ratio from 3C trituration."
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Flashcard'}
            </button>
          </form>

          <div className="lg:col-span-8">
            {flashcards.length === 0 ? (
              <div className="bg-surface border border-line rounded-2xl p-10 text-center">
                <p className="font-display text-lg font-bold text-ink mb-1">
                  Your personal flashcard deck is empty
                </p>
                <p className="text-xs text-ink-secondary">
                  Create concise keynote, aphorism, or anatomy cards on the left to build your cloud-synced active-recall deck.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {flashcards.map((fc) => {
                  const isFlipped = Boolean(flipped[fc.id]);
                  return (
                    <div
                      key={fc.id}
                      className="bg-surface border border-line rounded-2xl p-5 flex flex-col justify-between min-h-[180px]"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-secondary mb-3">
                        <span className="text-brand-ink font-semibold">{fc.subjectCode}</span>
                        <span>{isFlipped ? 'Answer' : 'Prompt'}</span>
                      </div>
                      <p className="text-sm text-ink leading-relaxed mb-4">
                        {isFlipped ? fc.body : fc.title}
                      </p>
                      <div className="pt-3 border-t border-line flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setFlipped((prev) => ({ ...prev, [fc.id]: !prev[fc.id] }))}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          {isFlipped ? 'Show Prompt' : 'Flip for Answer'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void removeProgressItem(fc.id)}
                          className="text-xs text-ink-secondary hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                          aria-label="Delete flashcard"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'bookmarks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface border border-line rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-ink">
              Bookmarked Notes ({bookmarkedNotes.length})
            </h3>
            {bookmarkedNotes.length === 0 ? (
              <p className="text-xs text-ink-secondary">No bookmarked notes yet.</p>
            ) : (
              <ul className="divide-y divide-line">
                {bookmarkedNotes.map((bn) => (
                  <li key={bn.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono font-semibold text-brand-ink">{bn.subjectCode}</p>
                      <p className="text-sm font-medium text-ink">{bn.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveView('notes')}
                      className="text-xs font-semibold text-brand-ink hover:underline shrink-0 cursor-pointer"
                    >
                      Open
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-surface border border-line rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-ink">
              Bookmarked MCQs ({bookmarkedQuestions.length})
            </h3>
            {bookmarkedQuestions.length === 0 ? (
              <p className="text-xs text-ink-secondary">No bookmarked questions yet.</p>
            ) : (
              <ul className="divide-y divide-line">
                {bookmarkedQuestions.map((bq) => (
                  <li key={bq.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono font-semibold text-brand-ink">{bq.subjectCode}</p>
                      <p className="text-xs text-ink line-clamp-2">{bq.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveView('mcq')}
                      className="text-xs font-semibold text-brand-ink hover:underline shrink-0 cursor-pointer"
                    >
                      Practice
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {tab === 'incorrect' && (
        <div className="bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Previously Missed Questions ({incorrectQuestions.length})
              </h3>
              <p className="text-xs text-ink-secondary">
                Automatically logged whenever you miss an MCQ in Practice Mode or the Online CBT Engine.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              Build Retest in Test Engine
            </button>
          </div>
          {incorrectQuestions.length === 0 ? (
            <p className="text-sm text-ink-secondary py-4">
              No incorrect questions logged yet. Practice MCQs or attempt a CBT mock test to populate weak topics.
            </p>
          ) : (
            <div className="divide-y divide-line">
              {incorrectQuestions.map((iq) => {
                const fullQ = questions.find((q) => q.id === iq.refId);
                return (
                  <div key={iq.id} className="py-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-brand-ink">{iq.subjectCode}</span>
                      <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 font-mono">
                        <XCircle className="w-3.5 h-3.5" />
                        Missed {iq.incorrectCount}×
                      </span>
                    </div>
                    <p className="text-sm font-medium text-ink">
                      {fullQ?.prompt || iq.title}
                    </p>
                    {fullQ && (
                      <p className="text-xs text-ink-secondary">
                        <strong className="text-ink">Correct:</strong> {fullQ.options[fullQ.correctIndex]} — {fullQ.reference}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'quick' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickNotes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setActiveView('notes')}
              className="text-left bg-surface border border-line hover:border-brand/50 rounded-2xl p-5 cursor-pointer transition-colors"
            >
              <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
                {n.subjectCode} · {n.category}
              </p>
              <h4 className="font-display text-base font-bold text-ink mb-1.5">{n.title}</h4>
              <p className="text-xs text-ink-secondary line-clamp-2 mb-3">{n.summary}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">
                <BookmarkCheck className="w-3.5 h-3.5" />
                Open Revision Sheet
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. ACADEMIC PLANNER VIEW
// ---------------------------------------------------------------------------
export function AcademicPlannerView() {
  const { progressItems, addPlannerTask, togglePlannerTask, removeProgressItem } = useAcademy();

  const [title, setTitle] = useState('');
  const [subjectCode, setSubjectCode] = useState('HomUG-OM-I');
  const [dueDate, setDueDate] = useState('');
  const [cadence, setCadence] = useState<StudentProgressItem['cadence']>('daily');
  const [filterCadence, setFilterCadence] = useState<'all' | StudentProgressItem['cadence']>('all');
  const [saving, setSaving] = useState(false);

  const tasks = progressItems.filter((p) => p.itemType === 'planner_task');
  const filteredTasks =
    filterCadence === 'all' ? tasks : tasks.filter((t) => t.cadence === filterCadence);
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await addPlannerTask({ title, subjectCode, dueDate, cadence });
      setTitle('');
      setDueDate('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            Daily Targets · Weekly Plans · Exam Schedule · Backlog Tracker
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">
            Personal Academic Planner
          </h2>
        </div>
        <p className="text-xs font-mono tabular-nums text-ink-secondary">
          Completed: <strong className="text-brand-ink">{doneCount}</strong> / {tasks.length} study targets
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-4 bg-surface border border-line rounded-2xl p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-bold text-ink">Add Study Target</h3>
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Study Goal / Chapter</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Revise Aphorisms 1–15 + 20 MCQs"
              className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Subject</label>
            <select
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
            >
              {BHMS_SUBJECTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.shortName}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Category</label>
              <select
                value={cadence}
                onChange={(e) => setCadence(e.target.value as StudentProgressItem['cadence'])}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              >
                <option value="daily">Daily Target</option>
                <option value="weekly">Weekly Target</option>
                <option value="monthly">Monthly Goal</option>
                <option value="exam">Exam / Deadline</option>
                <option value="backlog">Backlog Item</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Target Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            {saving ? 'Adding...' : 'Add to Study Plan'}
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap gap-1 p-1 bg-subtle border border-line rounded-xl w-fit">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'daily', label: 'Daily' },
                { id: 'weekly', label: 'Weekly' },
                { id: 'monthly', label: 'Monthly' },
                { id: 'exam', label: 'Exam Schedule' },
                { id: 'backlog', label: 'Backlog' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterCadence(f.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                  filterCadence === f.id
                    ? 'bg-brand text-white shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="bg-surface border border-line rounded-2xl divide-y divide-line">
            {filteredTasks.length === 0 ? (
              <div className="p-8 text-center text-sm text-ink-secondary">
                No study targets in this category yet. Use the form to schedule your daily reading, revisions, or exam dates.
              </div>
            ) : (
              filteredTasks.map((task) => {
                const done = task.status === 'done';
                return (
                  <div key={task.id} className="p-4 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => void togglePlannerTask(task)}
                      className="flex items-start gap-3 text-left flex-1 cursor-pointer"
                    >
                      {done ? (
                        <CheckSquare className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p
                          className={`text-sm font-medium ${
                            done ? 'line-through text-ink-secondary' : 'text-ink'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs font-mono text-ink-secondary mt-0.5">
                          {task.subjectCode} · {task.cadence}
                          {task.dueDate ? ` · Due ${task.dueDate}` : ''}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeProgressItem(task.id)}
                      className="p-1.5 text-ink-secondary hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      aria-label="Delete study task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
