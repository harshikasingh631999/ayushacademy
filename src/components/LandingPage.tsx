import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Library,
  Microscope,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { VISUAL_ASSETS } from '../data/seedCatalog';
import {
  AIAPGET_SUBJECT_BLUEPRINT,
  BHMS_SUBJECTS,
  type AppView,
  type BhmsProfYear,
} from '../types/academy';
import { BrandMark, ThemeToggleButton } from './ThemeControls';

type TrackFilter = 'all' | 'years' | 'subjects' | 'tools';

interface AcademicTile {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<TrackFilter, 'all'>;
  icon: typeof GraduationCap;
  view: AppView;
  yearFilter?: BhmsProfYear;
}

const ACADEMIC_TILES: AcademicTile[] = [
  {
    id: 'first-prof',
    title: 'First Prof. BHMS',
    subtitle: 'Anatomy, Physiology, Pharmacy, Organon I & HMM I',
    category: 'years',
    icon: GraduationCap,
    view: 'programs',
    yearFilter: 'first_prof',
  },
  {
    id: 'second-prof',
    title: 'Second Prof. BHMS',
    subtitle: 'Pathology, FMT, Organon II & Materia Medica II',
    category: 'years',
    icon: Microscope,
    view: 'programs',
    yearFilter: 'second_prof',
  },
  {
    id: 'third-prof',
    title: 'Third Prof. BHMS',
    subtitle: 'Surgery, Obs & Gynae, Community Med & Repertory I',
    category: 'years',
    icon: Stethoscope,
    view: 'programs',
    yearFilter: 'third_prof',
  },
  {
    id: 'final-prof',
    title: 'Final Prof. BHMS',
    subtitle: 'Practice of Medicine, Repertory II & Clinical Synthesis',
    category: 'years',
    icon: Award,
    view: 'programs',
    yearFilter: 'final_prof',
  },
  {
    id: 'organon',
    title: 'Organon of Medicine',
    subtitle: 'Aphorisms, Philosophy, Chronic Diseases & Case-Taking',
    category: 'subjects',
    icon: Compass,
    view: 'cbdc',
  },
  {
    id: 'materia-medica',
    title: 'Materia Medica (HMM)',
    subtitle: 'Drug Pictures, Thermal Modals & Comparative Tables',
    category: 'subjects',
    icon: Library,
    view: 'notes',
  },
  {
    id: 'pharmacy',
    title: 'Homoeopathic Pharmacy',
    subtitle: 'HPI Monographs, Scales, Potentisation & Vehicles',
    category: 'subjects',
    icon: FlaskConical,
    view: 'notes',
  },
  {
    id: 'repertory',
    title: 'Repertory & Clinical Cases',
    subtitle: 'Kent, Boenninghausen, Boger & Repertorial Totality',
    category: 'subjects',
    icon: Layers,
    view: 'clinical-cases',
  },
  {
    id: 'aiapget-track',
    title: 'AIAPGET Homoeopathy',
    subtitle: '120 MCQs · 480 Marks · NTA Blueprint & Timed Tests',
    category: 'tools',
    icon: ClipboardCheck,
    view: 'aiapget',
  },
  {
    id: 'pyq-bank',
    title: 'Previous Year Questions',
    subtitle: 'Source-Labeled PYQs & University Descriptive Papers',
    category: 'tools',
    icon: FileCheck2,
    view: 'pyq',
  },
  {
    id: 'mcq-bank',
    title: 'MCQ Practice Bank',
    subtitle: '10 Practice Modes · Bookmarks, Filters & References',
    category: 'tools',
    icon: BookOpen,
    view: 'mcq',
  },
  {
    id: 'practical-viva',
    title: 'Practical, OSPE & Viva',
    subtitle: 'Spotters, Instruments, Viva Prompts & Logbooks',
    category: 'tools',
    icon: Sparkles,
    view: 'practical-viva',
  },
];

function ClayIllustration({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full min-h-[300px] rounded-[24px] bg-subtle border border-line flex flex-col items-center justify-center p-8 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-ink-secondary mb-3" />
        <p className="text-sm text-ink-secondary max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover rounded-[24px] ${className}`}
    />
  );
}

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

  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleTiles =
    trackFilter === 'all'
      ? ACADEMIC_TILES
      : ACADEMIC_TILES.filter((item) => item.category === trackFilter);

  const handleTileClick = (tile: AcademicTile) => {
    if (tile.yearFilter) {
      setSelectedYearFilter(tile.yearFilter);
    }
    setActiveView(tile.view);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* 59px Sticky Navbar: transparent over hero diorama, soft cream on scroll */}
      <header
        className={`fixed top-0 inset-x-0 z-40 h-[59px] transition-colors duration-200 ${
          scrolled
            ? 'bg-canvas/92 backdrop-blur-xl border-b border-line'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-8">
          <BrandMark onClick={() => setActiveView('home')} forceDarkInk={!scrolled} />

          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium">
            {(
              [
                { label: 'BHMS Programs', view: 'programs' as AppView },
                { label: 'CBDC Syllabus', view: 'cbdc' as AppView },
                { label: 'Digital Notes', view: 'notes' as AppView },
                { label: 'Test Series', view: 'tests' as AppView },
                { label: 'AIAPGET', view: 'aiapget' as AppView },
              ] as const
            ).map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => setActiveView(item.view)}
                className={`whitespace-nowrap shrink-0 cursor-pointer clay-btn-transition ${
                  scrolled
                    ? 'text-ink-secondary hover:text-ink'
                    : 'text-[#1B1A18]/85 hover:text-[#000000]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggleButton
              className={!scrolled ? 'bg-white/75 border-black/10 text-[#1B1A18] backdrop-blur-md' : ''}
            />
            {firebaseUser ? (
              <button
                type="button"
                onClick={() => setActiveView('dashboard')}
                className="h-[39px] px-4 rounded-[12px] bg-[#000000] hover:bg-[#282C35] text-white text-[14px] font-medium whitespace-nowrap shrink-0 clay-btn-transition cursor-pointer"
              >
                Open Dashboard
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInWithGoogle()}
                className="h-[39px] px-4 rounded-[12px] bg-[#000000] hover:bg-[#282C35] disabled:opacity-60 text-white text-[14px] font-medium whitespace-nowrap shrink-0 clay-btn-transition cursor-pointer"
              >
                {authLoading ? 'Signing In...' : 'Login / Register'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. FULL-BLEED CLAYMATION DIORAMA HERO */}
        <section className="relative w-full min-h-[640px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden bg-[#2F5239]">
          <img
            src={VISUAL_ASSETS.heroStudy}
            alt="Sculpted 3D matte clay diorama showing botanical herbs, apothecary mortar and pestle, stacked homoeopathy books, and rolling botanical hills under a morning sky"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Lower-85% vertical contrast scrim per Claymation spec */}
          <div className="absolute inset-x-0 bottom-0 h-[85%] clay-hero-scrim pointer-events-none" />

          {/* Lower-third editorial headline + lime CTA cluster over dark-green hillside */}
          <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-28 pb-24 lg:pb-28">
            <div className="max-w-4xl">
              <p className="text-[13px] font-mono text-white/85 mb-4 tracking-tight">
                Homoeopathy Active · NCH CBDC Regulations 2022 · BHMS &amp; AIAPGET
              </p>
              <h1 className="clay-display-hero text-white mb-5">
                Homoeopathy study, sculpted for mastery.
              </h1>
              <p className="text-base sm:text-[18px] text-white/90 max-w-[560px] leading-[1.5] mb-8">
                Digital NCH CBDC syllabi, faculty-reviewed monographs, source-labeled PYQs, and
                timed AIAPGET CBT mock exams—built strictly for reading and active recall, with zero
                video clutter.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveView('tests')}
                  className="h-[47px] px-[18px] rounded-[16px] bg-lime-deep hover:bg-lime-accent text-[#000000] text-[15px] font-semibold inline-flex items-center gap-2 clay-btn-transition cursor-pointer whitespace-nowrap"
                >
                  Start Free CBT Tests
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('cbdc')}
                  className="h-[47px] px-[18px] rounded-[16px] bg-transparent hover:bg-white/12 text-white border border-white/40 text-[15px] font-medium inline-flex items-center gap-2 clay-btn-transition cursor-pointer whitespace-nowrap"
                >
                  Explore CBDC Curriculum
                </button>
              </div>
            </div>
          </div>

          {/* Soft seam fade blending hero diorama into cream page below */}
          <div className="absolute inset-x-0 bottom-0 h-14 clay-hero-seam pointer-events-none" />
        </section>

        {/* 2. OVERLAPPING CREAM PROOF & LIVE ACADEMIC CATALOG BAND */}
        <section className="relative z-20 max-w-[1280px] mx-auto px-5 sm:px-8 -mt-10">
          <div className="bg-canvas border border-line rounded-[24px] px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-center text-[15px] text-ink-secondary max-w-2xl mx-auto mb-7">
              Structured around the official National Commission for Homoeopathy (NCH) Competency-Based
              Dynamic Curriculum and NTA AIAPGET examination pattern.
            </p>

            {/* Uniform baseline-height academic track strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pb-8 border-b border-line">
              {(
                [
                  { label: 'First Prof. BHMS', meta: '6 NCH Subjects', view: 'programs' as AppView, yr: 'first_prof' as BhmsProfYear },
                  { label: 'Second Prof. BHMS', meta: '4 NCH Subjects', view: 'programs' as AppView, yr: 'second_prof' as BhmsProfYear },
                  { label: 'Third Prof. BHMS', meta: '5 NCH Subjects', view: 'programs' as AppView, yr: 'third_prof' as BhmsProfYear },
                  { label: 'Final Prof. BHMS', meta: '4 NCH Subjects', view: 'programs' as AppView, yr: 'final_prof' as BhmsProfYear },
                  { label: 'NTA AIAPGET', meta: '120 Q · +4 / -1', view: 'aiapget' as AppView },
                ] as const
              ).map((track) => (
                <button
                  key={track.label}
                  type="button"
                  onClick={() => {
                    if ('yr' in track && track.yr) {
                      setSelectedYearFilter(track.yr);
                    }
                    setActiveView(track.view);
                  }}
                  className="text-left sm:text-center px-3 py-2.5 rounded-[14px] hover:bg-subtle transition-colors cursor-pointer group"
                >
                  <p className="font-display text-[15px] font-semibold tracking-[-0.02em] text-ink group-hover:text-ink-secondary transition-colors">
                    {track.label}
                  </p>
                  <p className="text-xs font-mono text-ink-muted tabular-nums mt-0.5">{track.meta}</p>
                </button>
              ))}
            </div>

            {/* Live Catalog Counts (Honest, Zero Fabricated Metrics) */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] text-ink-secondary font-mono tabular-nums">
              <span>{BHMS_SUBJECTS.length} NCH Subjects</span>
              <span aria-hidden="true" className="text-line-strong">·</span>
              <span>{curriculumNodes.length} CBDC Competencies</span>
              <span aria-hidden="true" className="text-line-strong">·</span>
              <span>{notes.length} Published Notes</span>
              <span aria-hidden="true" className="text-line-strong">·</span>
              <span>{questions.length} Source-Labeled Questions</span>
              <span aria-hidden="true" className="text-line-strong">·</span>
              <span>{tests.length} Live CBT Test Series</span>
            </div>
          </div>
        </section>

        {/* 3. MID-PAGE FILTER-CHIP RAIL & MINI ICON-TILE DIRECTORY */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-20 pb-16 lg:pt-24 lg:pb-20">
          <div className="max-w-3xl mb-10">
            <p className="text-[13px] font-mono text-ink-muted mb-3">Academic Directory</p>
            <h2 className="clay-statement-lg text-ink mb-4">
              Jump directly into any BHMS professional year, subject, or exam workbench.
            </h2>
            <p className="text-[16px] text-ink-secondary leading-[1.5]">
              Filter the full study catalog below. Every module saves progress, bookmarks, and test
              analytics to your account.
            </p>
          </div>

          {/* Horizontal Filter-Chip Rail (active chip fills solid chartreuse-lime #EEF773) */}
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            {(
              [
                { key: 'all', label: 'All Study Tracks' },
                { key: 'years', label: 'BHMS Years' },
                { key: 'subjects', label: 'Core Subjects' },
                { key: 'tools', label: 'Exam & Practical Tools' },
              ] as const
            ).map((chip) => {
              const active = trackFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setTrackFilter(chip.key)}
                  className={`px-4 py-2 rounded-full text-[14px] font-medium whitespace-nowrap clay-btn-transition cursor-pointer ${
                    active
                      ? 'bg-lime-accent text-[#1B1A18] font-semibold'
                      : 'bg-subtle text-ink-secondary hover:text-ink hover:bg-elevated'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Flat Hairline Mini Icon-Tile Grid (18px radius, 16px/20px padding) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleTileClick(tile)}
                  className="clay-mini-tile text-left px-5 py-4 flex items-start gap-3.5 cursor-pointer group"
                >
                  <span className="w-9 h-9 rounded-[10px] bg-subtle text-ink flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-[15px] font-semibold tracking-[-0.015em] text-ink truncate">
                        {tile.title}
                      </p>
                      <ArrowRight className="w-3.5 h-3.5 text-ink-muted group-hover:text-ink shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                    <p className="text-[13px] text-ink-secondary leading-[1.45] mt-1">
                      {tile.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. FEATURE BAND 1 — PASTEL BLUE PANEL (#F0F8FF) · CBDC CURRICULUM */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-16">
          <div className="clay-panel-blue border border-[#DCEBFB] dark:border-[#243242] p-7 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[13px] font-mono font-medium text-[#1D5FA7] dark:text-[#7CB8FF] mb-4">
                  01 · NCH CBDC Curriculum Explorer
                </p>
                <h2 className="clay-headline-band text-ink mb-6">
                  Every BHMS competency,{' '}
                  <span className="text-[#1D5FA7] dark:text-[#7CB8FF]">mapped year by year.</span>
                </h2>
                <p className="text-[16px] text-ink-secondary leading-[1.55] mb-6 max-w-[479px]">
                  Navigate official <span className="font-mono text-[14px] text-ink">HomUG</span>{' '}
                  modules from First through Final Professional BHMS. Inspect Miller’s Pyramid
                  levels, teaching-learning methods, and mark every competency as Not Started, In
                  Progress, or Completed.
                </p>
                <p className="text-[13px] text-ink-secondary font-mono tabular-nums mb-8">
                  4 Professional Years · {BHMS_SUBJECTS.length} Subjects · {curriculumNodes.length}{' '}
                  Structured Nodes
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveView('cbdc')}
                    className="h-[44px] px-5 rounded-[12px] bg-[#1B1A18] hover:bg-[#282C35] dark:bg-surface dark:hover:bg-elevated text-[#FEFDFB] dark:text-ink text-[14px] font-medium inline-flex items-center gap-2 clay-btn-transition cursor-pointer"
                  >
                    Open CBDC Explorer
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('programs')}
                    className="text-[14px] font-medium text-ink underline underline-offset-4 hover:text-[#1D5FA7] dark:hover:text-[#7CB8FF] inline-flex items-center gap-1.5 clay-btn-transition cursor-pointer"
                  >
                    Browse 4 BHMS Years
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[320px] lg:min-h-[440px]">
                <ClayIllustration
                  src={VISUAL_ASSETS.cbdcDesk}
                  alt="3D matte clay illustration of four ascending curriculum blocks with a chartreuse keystone, miniature compass, and syllabus map"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. FEATURE BAND 2 — PASTEL CORAL PANEL (#FFF3ED) · DIGITAL NOTES & MATERIA MEDICA */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-16">
          <div className="clay-panel-coral border border-[#F6DFD3] dark:border-[#3A2820] p-7 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 order-2 lg:order-1 min-h-[320px] lg:min-h-[440px]">
                <ClayIllustration
                  src={VISUAL_ASSETS.botanicalPlate}
                  alt="3D matte clay illustration of an open monograph book with coral ribbon bookmarks, frosted globule phial, terracotta mortar and pestle, and chamomile"
                />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                <p className="text-[13px] font-mono font-medium text-[#C24E1E] dark:text-[#FF966B] mb-4">
                  02 · Digital Notes &amp; Materia Medica Library
                </p>
                <h2 className="clay-headline-band text-ink mb-6">
                  Notes crafted for deep reading{' '}
                  <span className="text-[#C24E1E] dark:text-[#FF966B]">and rapid recall.</span>
                </h2>
                <p className="text-[16px] text-ink-secondary leading-[1.55] mb-6 max-w-[479px]">
                  Read detailed Organon monographs, one-page revision sheets, thermal comparison
                  tables, mnemonics, and handwritten sheet references. Bookmark key topics, track
                  reading progress, and print cleanly in black-on-white.
                </p>
                <p className="text-[13px] text-ink-secondary font-mono tabular-nums mb-8">
                  13 Note Categories · {notes.length} Published Monographs · Print-Safe Layout
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  {/* Single mid-page chartreuse-lime CTA per Claymation spec */}
                  <button
                    type="button"
                    onClick={() => setActiveView('notes')}
                    className="h-[44px] px-5 rounded-[12px] bg-lime-accent hover:bg-lime-deep text-[#1B1A18] text-[14px] font-semibold inline-flex items-center gap-2 clay-btn-transition cursor-pointer"
                  >
                    Open Digital Notes Library
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('ai-assistant')}
                    className="text-[14px] font-medium text-ink underline underline-offset-4 hover:text-[#C24E1E] dark:hover:text-[#FF966B] inline-flex items-center gap-1.5 clay-btn-transition cursor-pointer"
                  >
                    Ask Note-Grounded AI
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FEATURE BAND 3 — WARM SAND PANEL (#F4F3F0) · CBT ENGINE & AIAPGET TABLE SHOWCASE */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 lg:py-16">
          <div className="bg-band-sand border border-line rounded-[24px] p-7 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-[13px] font-mono font-medium text-[#166858] dark:text-[#5FD1B8] mb-4">
                  03 · Online CBT Engine &amp; AIAPGET Track
                </p>
                <h2 className="clay-headline-band text-ink mb-6">
                  Authentic exam pressure,{' '}
                  <span className="text-[#166858] dark:text-[#5FD1B8]">transparent analytics.</span>
                </h2>
                <p className="text-[16px] text-ink-secondary leading-[1.55] mb-6 max-w-[479px]">
                  Attempt {tests.length} timed CBT test series or generate custom exams from your
                  missed questions—complete with NTA AIAPGET +4 / -1 marking, question palettes,
                  mark-for-review controls, and strict PYQ provenance tags.
                </p>

                {/* Compact Data / Blueprint Showcase Panel */}
                <div className="bg-canvas border border-line rounded-[18px] p-4 mb-8">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-ink-muted">
                        FREE ACADEMIC ACCESS · ALL MODULES INCLUDED
                      </p>
                      <p className="text-sm font-semibold text-ink tabular-nums mt-0.5">
                        {tests.length} CBT Test Series · {questions.length} Tagged Questions · 12
                        AIAPGET Subjects
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBlueprint((prev) => !prev)}
                      className="text-xs font-semibold text-ink hover:text-ink-secondary inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      {showBlueprint ? 'Hide' : 'Blueprint'}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          showBlueprint ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {showBlueprint && (
                    <div className="mt-4 pt-3 border-t border-line overflow-x-auto">
                      <table className="w-full text-xs text-left">
                        <thead className="text-ink-muted font-mono">
                          <tr>
                            <th className="py-1.5 pr-3 font-medium">Subject</th>
                            <th className="py-1.5 px-2 font-medium text-right">Questions</th>
                            <th className="py-1.5 pl-2 font-medium text-right">Marks (+4)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line tabular-nums font-mono">
                          {AIAPGET_SUBJECT_BLUEPRINT.map((row) => (
                            <tr key={row.subject} className="hover:bg-subtle/70">
                              <td className="py-1.5 pr-3 font-sans text-ink">{row.subject}</td>
                              <td className="py-1.5 px-2 text-right text-ink-secondary">
                                {row.questions}Q
                              </td>
                              <td className="py-1.5 pl-2 text-right text-ink">
                                {row.questions * 4}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveView('tests')}
                    className="h-[44px] px-5 rounded-[12px] bg-[#1B1A18] hover:bg-[#282C35] dark:bg-surface dark:hover:bg-elevated text-[#FEFDFB] dark:text-ink text-[14px] font-medium inline-flex items-center gap-2 clay-btn-transition cursor-pointer"
                  >
                    Launch CBT Test Engine
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('pyq')}
                    className="text-[14px] font-medium text-ink underline underline-offset-4 hover:text-[#166858] dark:hover:text-[#5FD1B8] inline-flex items-center gap-1.5 clay-btn-transition cursor-pointer"
                  >
                    Inspect Source-Labeled PYQs
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[320px] lg:min-h-[440px]">
                <ClayIllustration
                  src={VISUAL_ASSETS.readingRoom}
                  alt="3D matte clay illustration of a desktop chronometer timer, stacked ivory and charcoal flashcards, chartreuse checkmark tile, and sculpted stethoscope"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. BOTTOM-OF-PAGE EDITORIAL LINK TILE ROW (Governance, Clinical, Revision) */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-20 lg:pt-14 lg:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-mono text-ink-muted mb-2">
                Complete Clinical &amp; Institutional Toolkit
              </p>
              <h2 className="clay-statement-lg text-ink">
                Built on four-stage academic review.
              </h2>
            </div>
            <p className="text-[14px] text-ink-secondary max-w-md leading-[1.5]">
              Every note and question passes Draft → Faculty Review → Admin Approval → Published.
              Zero fabricated PYQs, synthetic ranks, or fake reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Lead dark-accent sculptural card */}
            <button
              type="button"
              onClick={() => setActiveView('clinical-cases')}
              className="text-left rounded-[20px] bg-[#1B1A18] text-[#FEFDFB] p-7 flex flex-col justify-between min-h-[210px] hover:bg-[#282C35] clay-btn-transition cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono text-lime-accent">Clinical &amp; Viva</span>
                <Stethoscope className="w-5 h-5 text-lime-accent" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-white mb-2">
                  Clinical Cases, OSPE &amp; Viva Prep
                </h3>
                <p className="text-[14px] text-white/75 leading-[1.5] mb-4">
                  Anonymized clinical cases with HPI, differentials, repertorial analysis, and
                  university practical checklists.
                </p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-lime-accent">
                  Open Clinical Modules
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>

            {/* Cream tile 2 */}
            <button
              type="button"
              onClick={() => setActiveView('revision')}
              className="clay-mini-tile text-left p-7 flex flex-col justify-between min-h-[210px] cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono text-ink-muted">Retention &amp; Schedule</span>
                <BookMarked className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-ink mb-2">
                  Revision Centre &amp; Academic Planner
                </h3>
                <p className="text-[14px] text-ink-secondary leading-[1.5] mb-4">
                  Flashcards, bookmarked MCQs, mistake re-practice decks, and daily, weekly, and
                  exam-countdown targets.
                </p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  Open Revision Centre
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>

            {/* Cream tile 3 */}
            <button
              type="button"
              onClick={() => setActiveView('faculty-directory')}
              className="clay-mini-tile text-left p-7 flex flex-col justify-between min-h-[210px] cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="text-xs font-mono text-ink-muted">Faculty &amp; Multi-AYUSH</span>
                <FileText className="w-5 h-5 text-ink" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-ink mb-2">
                  Faculty Editorial Panels &amp; Doubt Desk
                </h3>
                <p className="text-[14px] text-ink-secondary leading-[1.5] mb-4">
                  Subject review panels, faculty doubt resolution, and isolated registries ready for
                  Ayurveda, Unani, and Siddha.
                </p>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  Meet Faculty Panels
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* 8. FOOTER SITTING ON FULL-BLEED CLAY HILLS & BOTANICAL BEADS GRAPHIC */}
      <footer className="relative bg-[#FFFDF9] dark:bg-surface border-t border-line overflow-hidden">
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-40 sm:pb-52">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8 pb-12 border-b border-line">
            <div className="col-span-2 sm:col-span-4 lg:col-span-2">
              <BrandMark onClick={() => setActiveView('home')} compact />
              <p className="text-[14px] text-ink-secondary max-w-sm leading-[1.55] mt-3.5">
                Digital academic learning library, NCH CBDC syllabus explorer, and CBT test engine
                for BHMS students and AIAPGET Homoeopathy aspirants.
              </p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#166858] dark:text-[#5FD1B8]" />
                NCH CBDC Regulations 2022 · Homoeopathy Active
              </p>
            </div>

            <div>
              <p className="text-xs font-mono text-ink-muted mb-3.5">BHMS Programs</p>
              <ul className="space-y-2.5 text-[14px] text-ink">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedYearFilter('first_prof');
                      setActiveView('programs');
                    }}
                    className="hover:text-ink-secondary cursor-pointer"
                  >
                    First Prof. BHMS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedYearFilter('second_prof');
                      setActiveView('programs');
                    }}
                    className="hover:text-ink-secondary cursor-pointer"
                  >
                    Second Prof. BHMS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedYearFilter('third_prof');
                      setActiveView('programs');
                    }}
                    className="hover:text-ink-secondary cursor-pointer"
                  >
                    Third Prof. BHMS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedYearFilter('final_prof');
                      setActiveView('programs');
                    }}
                    className="hover:text-ink-secondary cursor-pointer"
                  >
                    Final Prof. BHMS
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-mono text-ink-muted mb-3.5">Study &amp; Exams</p>
              <ul className="space-y-2.5 text-[14px] text-ink">
                <li>
                  <button type="button" onClick={() => setActiveView('cbdc')} className="hover:text-ink-secondary cursor-pointer">
                    CBDC Explorer
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('notes')} className="hover:text-ink-secondary cursor-pointer">
                    Digital Notes
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('pyq')} className="hover:text-ink-secondary cursor-pointer">
                    PYQ Bank
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('tests')} className="hover:text-ink-secondary cursor-pointer">
                    CBT Test Engine
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('practical-viva')} className="hover:text-ink-secondary cursor-pointer">
                    Practical &amp; Viva
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-mono text-ink-muted mb-3.5">Institution</p>
              <ul className="space-y-2.5 text-[14px] text-ink">
                <li>
                  <button type="button" onClick={() => setActiveView('faculty-directory')} className="hover:text-ink-secondary cursor-pointer">
                    Faculty Panels
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('about')} className="hover:text-ink-secondary cursor-pointer">
                    About AYUSH Universe
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('contact')} className="hover:text-ink-secondary cursor-pointer">
                    Contact &amp; Support
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveView('legal')} className="hover:text-ink-secondary cursor-pointer">
                    Privacy &amp; Policies
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-secondary">
            <p>© {new Date().getFullYear()} AYUSH Universe. Pure digital academic study platform.</p>
            <p className="font-mono text-ink-muted">No video lectures · Verified CBDC &amp; PYQ Provenance</p>
          </div>
        </div>

        {/* Full-bleed illustrated clay hills & botanical pebbles graphic anchored at footer base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-48 overflow-hidden opacity-95 dark:opacity-30"
        >
          <img
            src={VISUAL_ASSETS.footerHills}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FFFDF9] dark:from-surface to-transparent" />
        </div>
      </footer>
    </div>
  );
}
