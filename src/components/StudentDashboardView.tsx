import { ArrowRight, BookMarked, CalendarDays, CheckCircle2, ClipboardCheck, Flame, Target } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { BHMS_SUBJECTS, PROF_YEAR_LABELS, type BhmsProfYear } from '../types/academy';

export function StudentDashboardView() {
  const {
    firebaseUser,
    profile,
    signInWithGoogle,
    authLoading,
    curriculumNodes,
    notes,
    progressItems,
    testAttempts,
    doubts,
    setActiveView,
  } = useAcademy();

  if (!firebaseUser || !profile) {
    return (
      <div className="bg-surface border border-line rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-5 shadow-xs dark:shadow-none">
        <p className="text-xs font-mono font-medium text-brand-ink">Personal Academic Workspace</p>
        <h2 className="font-display text-3xl font-bold text-ink">
          Sign in to unlock your Student Dashboard
        </h2>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Track NCH CBDC competency completion across your BHMS professional year, sync bookmarked notes
          and flashcards, save CBT test analytics, and manage your academic study planner privately in
          your cloud profile.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            disabled={authLoading}
            onClick={() => void signInWithGoogle()}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer"
          >
            {authLoading ? 'Signing In...' : 'Login / Register with Google'}
          </button>
          <button
            type="button"
            onClick={() => setActiveView('cbdc')}
            className="px-5 py-2.5 text-sm font-semibold text-ink bg-subtle border border-line hover:border-brand/50 rounded-xl transition-colors cursor-pointer"
          >
            Browse Public Curriculum
          </button>
        </div>
      </div>
    );
  }

  const completedCompetencies = progressItems.filter(
    (p) => p.itemType === 'competency' && p.status === 'completed'
  );
  const readNotes = progressItems.filter(
    (p) => p.itemType === 'note' && p.status === 'completed'
  );
  const bookmarkedCount = progressItems.filter((p) => p.bookmarked).length;
  const incorrectQueue = progressItems.filter(
    (p) => p.itemType === 'question' && p.incorrectCount > 0
  );
  const openTasks = progressItems.filter(
    (p) => p.itemType === 'planner_task' && p.status !== 'done'
  );

  const cbdcPct =
    curriculumNodes.length > 0
      ? Math.round((completedCompetencies.length / curriculumNodes.length) * 100)
      : 0;

  const avgAccuracy =
    testAttempts.length > 0
      ? Math.round(testAttempts.reduce((acc, a) => acc + a.accuracy, 0) / testAttempts.length)
      : null;

  const yearLabel =
    profile.profYear in PROF_YEAR_LABELS
      ? PROF_YEAR_LABELS[profile.profYear as BhmsProfYear].title
      : profile.profYear === 'aiapget'
        ? 'AIAPGET Homoeopathy Aspirant'
        : 'Faculty / Academic Governance';

  const subjectProgress = BHMS_SUBJECTS.filter((s) =>
    profile.profYear in PROF_YEAR_LABELS ? s.profYear === profile.profYear : true
  )
    .slice(0, 6)
    .map((s) => {
      const nodes = curriculumNodes.filter((n) => n.subjectCode === s.code);
      const done = nodes.filter((n) =>
        completedCompetencies.some((c) => c.refId === n.id)
      ).length;
      return {
        code: s.code,
        name: s.shortName,
        done,
        total: nodes.length,
        pct: nodes.length > 0 ? Math.round((done / nodes.length) * 100) : 0,
      };
    });

  const earnedMilestones = [
    {
      label: 'First Competency Completed',
      achieved: completedCompetencies.length >= 1,
      detail: `${completedCompetencies.length} completed`,
    },
    {
      label: 'Active Reader (3+ Notes Read)',
      achieved: readNotes.length >= 3,
      detail: `${readNotes.length} / ${notes.length} notes`,
    },
    {
      label: 'CBT Exam Initiated',
      achieved: testAttempts.length >= 1,
      detail: `${testAttempts.length} tests submitted`,
    },
    {
      label: 'Structured Study Planner',
      achieved: progressItems.some((p) => p.itemType === 'planner_task'),
      detail: `${openTasks.length} active targets`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Personal Academic Banner */}
      <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs dark:shadow-none">
        <div>
          <p className="text-xs font-mono font-medium text-brand-ink mb-1">
            {yearLabel} · {profile.session || '2026-2027'} · Access: Free Academic Pass
          </p>
          <h2 className="font-display text-3xl font-bold text-ink mb-1">
            Welcome, {profile.fullName}
          </h2>
          <p className="text-sm text-ink-secondary">
            {profile.college ? `${profile.college} · ` : ''}
            {profile.email}
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0 pt-3 lg:pt-0 lg:border-l lg:border-line lg:pl-6">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-2xl font-semibold text-ink tabular-nums">
              <Flame className="w-5 h-5 text-amber-500" />
              {profile.studyStreak}d
            </p>
            <p className="text-xs text-ink-secondary">Study Streak</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-brand-ink tabular-nums">{cbdcPct}%</p>
            <p className="text-xs text-ink-secondary">CBDC Mastery</p>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Competencies Done</p>
          <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
            {completedCompetencies.length}
            <span className="text-sm text-ink-secondary"> / {curriculumNodes.length}</span>
          </p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Mean Test Accuracy</p>
          <p className="font-mono text-2xl font-semibold text-brand-ink tabular-nums">
            {avgAccuracy !== null ? `${avgAccuracy}%` : '—'}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5 tabular-nums">
            {testAttempts.length} CBT attempts
          </p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Error Review Queue</p>
          <p className="font-mono text-2xl font-semibold text-red-600 dark:text-red-400 tabular-nums">
            {incorrectQueue.length}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">MCQs to re-master</p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-5">
          <p className="text-xs text-ink-secondary mb-1">Saved Bookmarks</p>
          <p className="font-mono text-2xl font-semibold text-ink tabular-nums">
            {bookmarkedCount}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">Notes, MCQs &amp; Cards</p>
        </div>
      </div>

      {/* Two-Column Analytics & Action Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-ink">
              Subject-Wise CBDC Progress
            </h3>
            <button
              type="button"
              onClick={() => setActiveView('cbdc')}
              className="text-xs font-semibold text-brand-ink hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Update in CBDC Explorer
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-4">
            {subjectProgress.map((sp) => (
              <div key={sp.code} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">
                    <span className="font-mono text-brand-ink mr-2">{sp.code}</span>
                    {sp.name}
                  </span>
                  <span className="font-mono tabular-nums text-ink-secondary">
                    {sp.done}/{sp.total} ({sp.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-subtle rounded-full overflow-hidden">
                  <div className="h-full bg-brand rounded-full" style={{ width: `${sp.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setActiveView('revision')}
              className="flex items-center justify-between px-3.5 py-2.5 bg-subtle border border-line hover:border-brand/50 rounded-xl text-xs font-semibold text-ink cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5 text-brand-ink" />
                Revision Centre
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
            </button>
            <button
              type="button"
              onClick={() => setActiveView('mcq')}
              className="flex items-center justify-between px-3.5 py-2.5 bg-subtle border border-line hover:border-brand/50 rounded-xl text-xs font-semibold text-ink cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <ClipboardCheck className="w-3.5 h-3.5 text-brand-ink" />
                Practice MCQs
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
            </button>
            <button
              type="button"
              onClick={() => setActiveView('planner')}
              className="flex items-center justify-between px-3.5 py-2.5 bg-subtle border border-line hover:border-brand/50 rounded-xl text-xs font-semibold text-ink cursor-pointer transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-brand-ink" />
                Study Planner
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-ink-muted" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-surface border border-line rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-lg font-bold text-ink">
              Verified Academic Milestones
            </h3>
            <ul className="divide-y divide-line">
              {earnedMilestones.map((m) => (
                <li key={m.label} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-ink">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        m.achieved ? 'text-emerald-600 dark:text-emerald-400' : 'text-line-strong'
                      }`}
                    />
                    {m.label}
                  </span>
                  <span className="font-mono text-ink-secondary tabular-nums">{m.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface border border-line rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-ink">
                Active Planner &amp; Doubts
              </h3>
              <button
                type="button"
                onClick={() => setActiveView('doubts')}
                className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
              >
                Doubts ({doubts.length})
              </button>
            </div>
            {openTasks.length === 0 ? (
              <p className="text-xs text-ink-secondary">
                No pending study targets right now. Add daily or exam goals in the Academic Planner.
              </p>
            ) : (
              <ul className="space-y-2">
                {openTasks.slice(0, 4).map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-line last:border-0"
                  >
                    <span className="inline-flex items-center gap-2 text-ink truncate">
                      <Target className="w-3.5 h-3.5 text-brand-ink shrink-0" />
                      <span className="truncate">{t.title}</span>
                    </span>
                    <span className="font-mono text-ink-secondary shrink-0 ml-2">
                      {t.dueDate || t.cadence}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
