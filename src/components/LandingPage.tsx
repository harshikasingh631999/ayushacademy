import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FileCheck2,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Library,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { VISUAL_ASSETS } from '../data/seedCatalog';
import { AIAPGET_SUBJECT_BLUEPRINT, BHMS_SUBJECTS, type AppView, type BhmsProfYear } from '../types/academy';
import { EditorialImage } from './EditorialImage';
import { BrandMark, ThemeToggleButton } from './ThemeControls';

type DirectoryFilter = 'all' | 'years' | 'subjects' | 'tools';

interface TrackCard {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<DirectoryFilter, 'all'>;
  icon: typeof GraduationCap;
  iconBg: string;
  iconColor: string;
  view: AppView;
  yearFilter?: BhmsProfYear;
}

const DIRECTORY_TRACKS: TrackCard[] = [
  {
    id: 'first-prof',
    title: 'First Prof. BHMS',
    subtitle: '6 NCH CBDC Subjects · Anatomy, Physiology & Organon I',
    category: 'years',
    icon: GraduationCap,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60',
    iconColor: 'text-indigo-600 dark:text-indigo-300',
    view: 'programs',
    yearFilter: 'first_prof',
  },
  {
    id: 'second-prof',
    title: 'Second Prof. BHMS',
    subtitle: '4 NCH Subjects · Pathology, FMT, Organon II & HMM II',
    category: 'years',
    icon: Microscope,
    iconBg: 'bg-violet-50 dark:bg-violet-950/60',
    iconColor: 'text-violet-600 dark:text-violet-300',
    view: 'programs',
    yearFilter: 'second_prof',
  },
  {
    id: 'third-prof',
    title: 'Third Prof. BHMS',
    subtitle: '5 NCH Subjects · Surgery, Obs & Gynae, Community Med',
    category: 'years',
    icon: Stethoscope,
    iconBg: 'bg-sky-50 dark:bg-sky-950/60',
    iconColor: 'text-sky-600 dark:text-sky-300',
    view: 'programs',
    yearFilter: 'third_prof',
  },
  {
    id: 'final-prof',
    title: 'Final Prof. BHMS',
    subtitle: '4 NCH Subjects · Practice of Medicine, Repertory II',
    category: 'years',
    icon: Award,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/60',
    iconColor: 'text-emerald-600 dark:text-emerald-300',
    view: 'programs',
    yearFilter: 'final_prof',
  },
  {
    id: 'aiapget-track',
    title: 'AIAPGET Homoeopathy',
    subtitle: '120 MCQs · 480 Marks · Official NTA Subject Blueprint',
    category: 'tools',
    icon: ClipboardCheck,
    iconBg: 'bg-purple-50 dark:bg-purple-950/60',
    iconColor: 'text-purple-600 dark:text-purple-300',
    view: 'aiapget',
  },
  {
    id: 'organon',
    title: 'Organon of Medicine',
    subtitle: 'Aphorisms, Philosophy, Chronic Diseases & Case-Taking',
    category: 'subjects',
    icon: Compass,
    iconBg: 'bg-blue-50 dark:bg-blue-950/60',
    iconColor: 'text-blue-600 dark:text-blue-300',
    view: 'cbdc',
  },
  {
    id: 'materia-medica',
    title: 'Materia Medica (HMM)',
    subtitle: 'Drug Pictures, Thermal Modals & Comparative Tables',
    category: 'subjects',
    icon: Library,
    iconBg: 'bg-teal-50 dark:bg-teal-950/60',
    iconColor: 'text-teal-600 dark:text-teal-300',
    view: 'notes',
  },
  {
    id: 'pharmacy',
    title: 'Homoeopathic Pharmacy',
    subtitle: 'HPI Monographs, Scales, Potentisation & Vehicles',
    category: 'subjects',
    icon: FlaskConical,
    iconBg: 'bg-amber-50 dark:bg-amber-950/60',
    iconColor: 'text-amber-600 dark:text-amber-300',
    view: 'notes',
  },
  {
    id: 'repertory',
    title: 'Repertory & Clinical Cases',
    subtitle: 'Kent, Boenninghausen, Boger & Repertorial Totality',
    category: 'subjects',
    icon: Layers,
    iconBg: 'bg-rose-50 dark:bg-rose-950/60',
    iconColor: 'text-rose-600 dark:text-rose-300',
    view: 'clinical-cases',
  },
  {
    id: 'pyq-bank',
    title: 'Previous Year Questions',
    subtitle: 'Source-Labeled PYQs & University Descriptive Papers',
    category: 'tools',
    icon: FileCheck2,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/60',
    iconColor: 'text-indigo-600 dark:text-indigo-300',
    view: 'pyq',
  },
  {
    id: 'mcq-bank',
    title: 'MCQ Practice Bank',
    subtitle: '10 Practice Modes · Bookmarks, Filters & Explanations',
    category: 'tools',
    icon: BookOpen,
    iconBg: 'bg-cyan-50 dark:bg-cyan-950/60',
    iconColor: 'text-cyan-600 dark:text-cyan-300',
    view: 'mcq',
  },
  {
    id: 'practical-viva',
    title: 'Practical, OSPE & Viva',
    subtitle: 'Spotters, Instruments, Viva Prompts & Logbook Guides',
    category: 'tools',
    icon: Sparkles,
    iconBg: 'bg-fuchsia-50 dark:bg-fuchsia-950/60',
    iconColor: 'text-fuchsia-600 dark:text-fuchsia-300',
    view: 'practical-viva',
  },
];

export function LandingPage() {
  const {
    firebaseUser,
    authLoading,
    signInWithGoogle,
    setActiveView,
    setSelectedYearFilter,
    curriculumNodes,
    notes,
    questions,
    tests,
  } = useAcademy();

  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const [showAllSubjects, setShowAllSubjects] = useState(false);

  const visibleTracks =
    dirFilter === 'all'
      ? DIRECTORY_TRACKS
      : DIRECTORY_TRACKS.filter((t) => t.category === dirFilter);

  const handleTrackClick = (track: TrackCard) => {
    if (track.yearFilter) {
      setSelectedYearFilter(track.yearFilter);
    }
    setActiveView(track.view);
  };

  return (
    <div className="portal-atmosphere min-h-screen text-ink flex flex-col">
      {/* Strict 3-Zone Top Bar with Circular Theme Toggle */}
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-line">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          <BrandMark onClick={() => setActiveView('home')} />

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-secondary">
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="text-brand-ink font-semibold hover:text-brand transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Test Series
            </button>
            <button
              type="button"
              onClick={() => setActiveView('programs')}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              BHMS Programs
            </button>
            <button
              type="button"
              onClick={() => setActiveView('cbdc')}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              CBDC Syllabus
            </button>
            <button
              type="button"
              onClick={() => setActiveView('notes')}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Notes Library
            </button>
            <button
              type="button"
              onClick={() => setActiveView('aiapget')}
              className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              AIAPGET
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggleButton />
            {firebaseUser ? (
              <button
                type="button"
                onClick={() => setActiveView('dashboard')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              >
                Open Dashboard
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInWithGoogle()}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
              >
                {authLoading ? 'Signing In...' : 'Login / Register'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Signature Exam-Portal Two-Column Directory + Featured Academic Pass */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 pb-14 lg:pt-10 lg:pb-16">
          <div className="mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono font-medium text-brand-ink mb-2">
                Homoeopathy Active · NCH CBDC Regulations 2022 · BHMS &amp; AIAPGET
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-ink leading-[1.12]">
                Choose your BHMS year, subject, or test series.
              </h1>
            </div>
            <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
              Digital notes, CBDC competency tracking, source-labeled MCQs &amp; PYQs, and timed CBT tests—zero video-lecture clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Main Exam & Subject Directory Container */}
            <div className="lg:col-span-8 bg-surface border border-line rounded-2xl p-5 sm:p-7 shadow-[0_6px_28px_rgba(79,53,232,0.05)] dark:shadow-none">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-line">
                <div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    Academic Programs &amp; Study Tracks
                  </h2>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Select any track below to jump directly into syllabus modules, notes, or practice tests.
                  </p>
                </div>

                {/* Clean Interactive Filter Control */}
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-subtle border border-line self-start sm:self-auto">
                  {(
                    [
                      { key: 'all', label: 'All' },
                      { key: 'years', label: 'BHMS Years' },
                      { key: 'subjects', label: 'Subjects' },
                      { key: 'tools', label: 'Exam Tools' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setDirFilter(tab.key)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                        dirFilter === tab.key
                          ? 'bg-surface text-brand-ink shadow-xs dark:bg-brand dark:text-white'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {visibleTracks.map((track) => {
                  const Icon = track.icon;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleTrackClick(track)}
                      className="group text-left bg-surface hover:bg-subtle/70 border border-line hover:border-brand/50 rounded-xl px-4 py-3.5 transition-all duration-150 flex items-center gap-3.5 cursor-pointer"
                    >
                      <span
                        className={`w-11 h-11 rounded-full ${track.iconBg} border border-line/80 flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-[1.03]`}
                      >
                        <Icon className={`w-5 h-5 ${track.iconColor}`} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[15px] font-bold text-ink group-hover:text-brand-ink transition-colors truncate">
                          {track.title}
                        </p>
                        <p className="text-xs text-ink-secondary truncate mt-0.5">
                          {track.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-brand-ink shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs text-ink-secondary">
                <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
                  <span>{BHMS_SUBJECTS.length} NCH Subjects</span>
                  <span aria-hidden="true">·</span>
                  <span>{curriculumNodes.length} CBDC Modules</span>
                  <span aria-hidden="true">·</span>
                  <span>{notes.length} Published Notes</span>
                  <span aria-hidden="true">·</span>
                  <span>{questions.length} Tagged Questions</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView('cbdc')}
                  className="font-sans font-semibold text-brand-ink hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Open Full CBDC Tree
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Featured Card: Honest Free Academic Pass */}
            <aside className="lg:col-span-4 bg-surface border border-line rounded-2xl overflow-hidden shadow-[0_10px_32px_rgba(79,53,232,0.09)] dark:shadow-none">
              <div className="pass-header-gradient p-6 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono tracking-wider text-indigo-100/90 mb-1.5">
                      ACADEMIC ACCESS · BHMS &amp; AIAPGET
                    </p>
                    <h2 className="font-display text-2xl font-bold leading-snug text-white">
                      Free Academic Pass
                    </h2>
                    <p className="text-xs text-indigo-100/90 mt-1.5">
                      Complete digital study library &amp; CBT mock tests
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <ClipboardList className="w-5 h-5 text-white" />
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <p className="text-[11px] font-mono font-semibold tracking-wider text-ink-muted mb-3">
                    WHAT’S INCLUDED
                  </p>
                  <ul className="space-y-2.5 text-sm text-ink">
                    {[
                      'All Timed CBT Mock Tests (+4 / -1 AIAPGET)',
                      'NCH CBDC Competency Progress Tracker',
                      'Source-Labeled PYQ & MCQ Practice Bank',
                      'Typed, Handwritten & Print-Ready Notes',
                      'Note-Grounded AI Study Assistant',
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-line">
                  <p className="text-[11px] font-mono font-semibold tracking-wider text-ink-muted mb-1.5">
                    UNLOCKS LIVE CATALOG
                  </p>
                  <p className="text-sm font-semibold text-ink tabular-nums">
                    {tests.length} test series across 4 BHMS years &amp; 12 AIAPGET subjects
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowAllSubjects((prev) => !prev)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                  >
                    {showAllSubjects ? 'Hide subject blueprint' : `See all ${AIAPGET_SUBJECT_BLUEPRINT.length} subjects`}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        showAllSubjects ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showAllSubjects && (
                    <div className="mt-3 pt-3 border-t border-line grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-ink-secondary">
                      {AIAPGET_SUBJECT_BLUEPRINT.map((subj) => (
                        <div key={subj.subject} className="flex items-center justify-between gap-1">
                          <span className="truncate">{subj.subject}</span>
                          <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                            {subj.questions}Q
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-subtle border border-line p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono text-ink-muted">CURRENT ACCESS</p>
                    <p className="font-display text-xl font-bold text-brand-ink mt-0.5">
                      Free Academic
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 text-right">
                    No subscription<br />required today
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveView('tests')}
                    className="w-full py-3 px-4 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                  >
                    Launch CBT Test Engine
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView(firebaseUser ? 'dashboard' : 'notes')}
                    className="w-full py-2.5 px-4 rounded-xl bg-surface hover:bg-subtle border border-line text-ink font-semibold text-xs transition-colors cursor-pointer"
                  >
                    {firebaseUser ? 'Go to Student Dashboard' : 'Browse Free Digital Notes'}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Three Core Learning Pillars with Bespoke Academy Photography */}
        <section className="border-t border-line bg-surface py-16 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono font-medium text-brand-ink mb-2">Core Learning Ecosystem</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3">
                Built for deep reading, active recall, and examination rigor.
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Every module separates BHMS university descriptive preparation from NTA AIAPGET objective
                entrance training while keeping every curriculum code and reference transparent.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <article className="flex flex-col">
                <EditorialImage
                  src={VISUAL_ASSETS.cbdcDesk}
                  alt="Structured academic notebooks, botanical specimen cards, and syllabus planner on a clean study desk"
                  caption="01. NCH CBDC Competency Explorer"
                  className="mb-4"
                />
                <h3 className="font-display text-xl font-bold text-ink mb-2">
                  Year → Subject → Competency Tracking
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                  Navigate official <span className="font-mono text-xs text-ink">HomUG</span> subject
                  modules with Miller’s Pyramid levels, teaching-learning methods, and persistent
                  Not Started / In Progress / Completed tracking.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('cbdc')}
                  className="text-sm font-semibold text-brand-ink hover:underline inline-flex items-center gap-1.5 self-start cursor-pointer"
                >
                  Open Curriculum Explorer
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>

              <article className="flex flex-col">
                <EditorialImage
                  src={VISUAL_ASSETS.botanicalPlate}
                  alt="Scientific botanical illustration of medicinal herbs, leaves, and root cross-sections"
                  caption="02. Digital Library & Materia Medica"
                  className="mb-4"
                />
                <h3 className="font-display text-xl font-bold text-ink mb-2">
                  Typed, Handwritten &amp; Print-Ready Notes
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                  Study detailed monographs, one-page revision sheets, comparison tables, mnemonics, and
                  faculty-reviewed references with bookmarking, reading progress, and print-clean layout.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('notes')}
                  className="text-sm font-semibold text-brand-ink hover:underline inline-flex items-center gap-1.5 self-start cursor-pointer"
                >
                  Browse Digital Notes
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>

              <article className="flex flex-col">
                <EditorialImage
                  src={VISUAL_ASSETS.readingRoom}
                  alt="Sunlit classical medical academy reading room with walnut study tables"
                  caption="03. Online CBT Engine & AIAPGET Track"
                  className="mb-4"
                />
                <h3 className="font-display text-xl font-bold text-ink mb-2">
                  Authentic Marking Schemes &amp; Analytics
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                  Attempt {tests.length} curated tests or build custom timed exams from previously missed
                  questions, complete with NTA AIAPGET +4/-1 scoring, question palettes, and weak-topic
                  review.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('aiapget')}
                  className="text-sm font-semibold text-brand-ink hover:underline inline-flex items-center gap-1.5 self-start cursor-pointer"
                >
                  Enter AIAPGET Dashboard
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* Complete Academic Toolkit Index */}
        <section className="border-t border-line bg-canvas py-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="text-xs font-mono font-medium text-brand-ink mb-2">Academic Standards</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-4">
                  Complete preparation without shortcuts.
                </h2>
                <p className="text-sm text-ink-secondary leading-relaxed mb-6">
                  Every piece of academy content passes a four-stage review pipeline (Draft → Faculty Review →
                  Admin Approval → Published). We never fabricate official PYQs, student counts, or synthetic
                  All-India ranks.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('faculty-directory')}
                  className="text-sm font-semibold text-brand-ink hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Meet Academic Review Panels
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: ClipboardCheck,
                    title: 'MCQ & Source-Labeled PYQ Bank',
                    desc: '10 practice modes with strict distinction between Verified Original PYQs, Reconstructed PYQs, and Academy Practice.',
                    view: 'mcq' as const,
                  },
                  {
                    icon: FileText,
                    title: 'University Exam, Practical & Viva',
                    desc: 'Long/short answer templates, differentiate-between tables, OSPE spotters, instruments, and logbook checklists.',
                    view: 'university-exam' as const,
                  },
                  {
                    icon: Compass,
                    title: 'Clinical Case Learning',
                    desc: 'Anonymized educational clinical cases walking through HPI, examination, differentials, and repertorial reasoning.',
                    view: 'clinical-cases' as const,
                  },
                  {
                    icon: BookMarked,
                    title: 'Revision Centre & Academic Planner',
                    desc: 'Personal flashcards, bookmarked notes/MCQs, error re-practice, and daily/weekly/exam study targets.',
                    view: 'revision' as const,
                  },
                  {
                    icon: GraduationCap,
                    title: 'Faculty Doubt Support & AI Assistant',
                    desc: 'Submit subject doubts to faculty or consult the note-grounded AI Study Assistant with source citations.',
                    view: 'ai-assistant' as const,
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Multi-AYUSH Ready Architecture',
                    desc: 'Homoeopathy active now; isolated stream registries prepared for Ayurveda, Unani, and Siddha expansion.',
                    view: 'about' as const,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveView(item.view)}
                      className="text-left p-5 bg-surface border border-line hover:border-brand/50 rounded-xl transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <Icon className="w-4 h-4 text-brand-ink shrink-0" />
                        <h3 className="font-display text-base font-bold text-ink group-hover:text-brand-ink transition-colors">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-line bg-surface py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-line">
            <div className="md:col-span-2">
              <BrandMark onClick={() => setActiveView('home')} compact />
              <p className="text-sm text-ink-secondary max-w-md leading-relaxed mt-3">
                Digital academic library, CBDC syllabus tracker, and CBT test engine for BHMS students and
                AIAPGET Homoeopathy aspirants. Pure digital study platform — no video lectures.
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-ink-muted mb-3">Academic</p>
              <ul className="space-y-2 text-sm text-ink">
                <li>
                  <button type="button" onClick={() => setActiveView('programs')} className="hover:text-brand-ink cursor-pointer">
                    BHMS Academic Programs
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('pyq')} className="hover:text-brand-ink cursor-pointer">
                    Previous Year Question Bank
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('practical-viva')} className="hover:text-brand-ink cursor-pointer">
                    Practical &amp; Viva Guides
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('faculty-directory')} className="hover:text-brand-ink cursor-pointer">
                    Faculty Editorial Panels
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-mono text-ink-muted mb-3">Governance &amp; Legal</p>
              <ul className="space-y-2 text-sm text-ink">
                <li>
                  <button type="button" onClick={() => setActiveView('about')} className="hover:text-brand-ink cursor-pointer">
                    About AYUSH Academy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('contact')} className="hover:text-brand-ink cursor-pointer">
                    Contact &amp; Support
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('legal')} className="hover:text-brand-ink cursor-pointer">
                    Privacy, Terms &amp; Refund Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-secondary">
            <p>© {new Date().getFullYear()} AYUSH Academy. Educational platform strictly for academic study.</p>
            <p className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              NCH CBDC Regulations 2022 Aligned · Homoeopathy Stream Active
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
