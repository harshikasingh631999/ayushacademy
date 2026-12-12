import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  FolderOpen,
  GraduationCap,
  Headphones,
  Home,
  Library,
  LogOut,
  Menu,
  PenSquare,
  Scale,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Stethoscope,
  Target,
  TrendingUp,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { slugifySegment } from '../lib/curriculumRoutes';
import {
  BHMS_SUBJECTS,
  PROF_YEAR_LABELS,
  getCurriculumAccessPolicy,
  type AppView,
  type BhmsProfYear,
} from '../types/academy';
import { FINAL_BHMS_SEARCH_INDEX } from '../data/finalBhmsPyq';
import { THIRD_BHMS_SURGERY_PYQS } from '../data/thirdBhmsSurgeryPyq';
import { THIRD_BHMS_ORGANON_PYQS } from '../data/thirdBhmsOrganonPyq';
import { ThemeToggleButton } from './ThemeControls';

interface NavGroup {
  label: string;
  items: { view: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const ONBOARDING_NAV_ITEMS: {
  view: AppView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { view: 'dashboard', label: 'Dashboard', icon: Home },
  { view: 'profile', label: 'My Profile', icon: User },
  { view: 'notes', label: 'Study Material', icon: BookOpen },
  { view: 'tests', label: 'MCQ & Tests', icon: ClipboardCheck },
  { view: 'aiapget-pyq', label: 'PYQ Papers', icon: FileText },
  { view: 'aiapget', label: 'AIAPGET Prep', icon: GraduationCap },
  { view: 'cbdc', label: 'Progress Tracker', icon: TrendingUp },
];

const DASHBOARD_PRIMARY_ITEMS: {
  view: AppView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hasChevron?: boolean;
}[] = [
  { view: 'dashboard', label: 'Dashboard', icon: Home },
  { view: 'cbdc', label: 'BHMS Curriculum', icon: BookOpen, hasChevron: true },
  { view: 'university-pyqs', label: 'University Exam PYQs', icon: FileCheck2 },
  { view: 'third-bhms-organon-pyqs', label: '3rd BHMS Organon PYQs', icon: ScrollText },
  { view: 'third-bhms-surgery-pyqs', label: '3rd BHMS Surgery PYQs', icon: Stethoscope },
  { view: 'final-bhms-pyqs', label: 'Final BHMS PYQs', icon: GraduationCap },
  { view: 'aiapget', label: 'AIAPGET Prep', icon: Target, hasChevron: true },
  { view: 'aiapget-pyq', label: 'AIAPGET PYQs', icon: FileText },
  { view: 'ntet', label: 'NTET Homoeopathy', icon: Award },
  { view: 'tests', label: 'Mock Tests', icon: ClipboardCheck },
  { view: 'notes', label: 'Notes & Resources', icon: FolderOpen },
  { view: 'revision', label: 'Performance', icon: BarChart3 },
  { view: 'profile', label: 'My Profile', icon: User },
  { view: 'doubts', label: 'Help & Support', icon: Headphones },
];

const SECONDARY_NAV_GROUPS: NavGroup[] = [
  {
    label: 'Academic Modules',
    items: [
      { view: 'mcq', label: 'MCQ Practice Bank', icon: Library },
      { view: 'pyq', label: 'University PYQ Bank', icon: FileCheck2 },
      { view: 'university-exam', label: 'University Exam Prep', icon: FileText },
      { view: 'practical-viva', label: 'Practical & Viva', icon: Stethoscope },
      { view: 'clinical-cases', label: 'Clinical Cases', icon: Compass },
      { view: 'planner', label: 'Academic Planner', icon: CalendarDays },
      { view: 'ai-assistant', label: 'AI Study Assistant', icon: Sparkles },
      { view: 'faculty-directory', label: 'Faculty & Info', icon: Users },
    ],
  },
];

export function AyushEmblem({
  className = 'w-11 h-11',
  white = false,
}: {
  className?: string;
  white?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full ${
        white
          ? 'bg-[#F7F4EA] ring-1 ring-[#C5A45D]/75 p-1'
          : 'bg-transparent dark:bg-[#F7F4EA] dark:ring-1 dark:ring-[#C5A45D]/75 dark:p-[3px]'
      } ${className}`}
    >
      <img
        src="/assets/ayush-universe-emblem.png"
        alt="AYUSH UNIVERSE Emblem"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </span>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function WorkspaceShell({
  children,
  onboardingMode = false,
}: {
  children: React.ReactNode;
  onboardingMode?: boolean;
}) {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isFacultyOrAdmin,
    authLoading,
    activeView,
    setActiveView,
    navigateCurriculum,
    setSelectedYearFilter,
    setManualOnboardingOpen,
    streams,
    activeStreamId,
    setActiveStreamId,
    notes,
    tests,
    curriculumNodes,
    aiapgetPapers,
    universityPyqPapers,
    publicSiteConfig,
    openAuthModal,
    signOutUser,
  } = useAcademy();

  const curriculumAccess = useMemo(
    () => getCurriculumAccessPolicy(profile, isFacultyOrAdmin),
    [profile, isFacultyOrAdmin]
  );

  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && searchFocused) {
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchFocused]);

  const navigate = (v: AppView) => {
    setManualOnboardingOpen(false);
    if (v === 'cbdc' || v === 'programs') {
      if (curriculumAccess.defaultProfYear) {
        setSelectedYearFilter(curriculumAccess.defaultProfYear);
        navigateCurriculum({ level: 'year', year: curriculumAccess.defaultProfYear });
      } else {
        navigateCurriculum({ level: 'select' });
      }
    } else {
      setActiveView(v);
    }
    setMobileOpen(false);
    setSearchFocused(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      title: string;
      subtitle: string;
      view: AppView;
      kind: string;
      curriculumTarget?: { year: BhmsProfYear; subjectCode: string; chapterSlug?: string };
    }> = [];

    for (const s of BHMS_SUBJECTS) {
      if (curriculumAccess.lockedProfYear && s.profYear !== curriculumAccess.lockedProfYear) {
        continue;
      }
      if (
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        (s.officialCode && s.officialCode.toLowerCase().includes(q))
      ) {
        results.push({
          id: `subj-${s.code}`,
          title: s.name,
          subtitle: `${PROF_YEAR_LABELS[s.profYear].short} · ${s.officialCode || s.code}`,
          view: 'cbdc',
          kind: 'Subject',
          curriculumTarget: {
            year: s.profYear,
            subjectCode: s.code,
          },
        });
      }
      if (results.length >= 3) break;
    }

    for (const n of notes) {
      if (
        n.title.toLowerCase().includes(q) ||
        n.subjectName.toLowerCase().includes(q) ||
        n.topic.toLowerCase().includes(q)
      ) {
        results.push({
          id: `note-${n.id}`,
          title: n.title,
          subtitle: `${n.subjectName} · ${n.category}`,
          view: 'notes',
          kind: 'Note',
        });
      }
      if (results.length >= 4) break;
    }

    for (const t of tests) {
      if (t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
        results.push({
          id: `test-${t.id}`,
          title: t.title,
          subtitle: `${t.category} · ${t.durationMins} mins`,
          view: 'tests',
          kind: 'Test',
        });
      }
      if (results.length >= 7) break;
    }

    for (const oq of THIRD_BHMS_ORGANON_PYQS) {
      if (
        oq.question.toLowerCase().includes(q) ||
        oq.topicName.toLowerCase().includes(q) ||
        oq.paperCode.toLowerCase().includes(q) ||
        String(oq.year).includes(q) ||
        oq.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (oq.subQuestions && oq.subQuestions.some((sub) => sub.toLowerCase().includes(q)))
      ) {
        results.push({
          id: `organon-pyq-${oq.id}`,
          title: oq.question,
          subtitle: `3rd BHMS Organon · ${oq.year} (${oq.paperCode}) · ${oq.topicName}`,
          view: 'third-bhms-organon-pyqs',
          kind: 'Organon PYQ',
        });
      }
      if (results.length >= 9) break;
    }

    for (const sq of THIRD_BHMS_SURGERY_PYQS) {
      if (
        sq.question.toLowerCase().includes(q) ||
        sq.topicName.toLowerCase().includes(q) ||
        sq.paperCode.toLowerCase().includes(q) ||
        String(sq.year).includes(q) ||
        sq.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (sq.subQuestions && sq.subQuestions.some((sub) => sub.toLowerCase().includes(q)))
      ) {
        results.push({
          id: `surgery-pyq-${sq.id}`,
          title: sq.question,
          subtitle: `3rd BHMS Surgery · ${sq.year} (${sq.paperCode}) · ${sq.topicName}`,
          view: 'third-bhms-surgery-pyqs',
          kind: 'Surgery PYQ',
        });
      }
      if (results.length >= 10) break;
    }

    for (const fq of FINAL_BHMS_SEARCH_INDEX) {
      if (
        fq.question.toLowerCase().includes(q) ||
        fq.subjectName.toLowerCase().includes(q) ||
        String(fq.year).includes(q) ||
        fq.searchableText.includes(q)
      ) {
        results.push({
          id: `final-pyq-${fq.id}`,
          title: fq.question,
          subtitle: `${fq.subjectName} · ${fq.paperLabel} · ${fq.year} · Final BHMS PYQ`,
          view: 'final-bhms-pyqs',
          kind: 'Final PYQ',
        });
      }
      if (results.length >= 10) break;
    }

    for (const p of universityPyqPapers) {
      if (
        p.title.toLowerCase().includes(q) ||
        p.universityName.toLowerCase().includes(q) ||
        p.subjectName.toLowerCase().includes(q) ||
        p.subjectCode.toLowerCase().includes(q) ||
        String(p.examYear).includes(q)
      ) {
        results.push({
          id: `univ-pyq-${p.id}`,
          title: p.title,
          subtitle: `${p.universityName} · ${p.examYear} · ${p.subjectName}`,
          view: 'university-pyqs',
          kind: 'Univ PYQ',
        });
      }
      if (results.length >= 10) break;
    }

    for (const p of aiapgetPapers) {
      if (p.title.toLowerCase().includes(q) || String(p.year).includes(q)) {
        results.push({
          id: `paper-${p.id}`,
          title: p.title,
          subtitle: `AIAPGET ${p.year} PYQ Archive`,
          view: 'aiapget-pyq',
          kind: 'AIAPGET',
        });
      }
      if (results.length >= 11) break;
    }

    for (const c of curriculumNodes) {
      if (curriculumAccess.lockedProfYear && c.profYear !== curriculumAccess.lockedProfYear) {
        continue;
      }
      if (
        c.topic.toLowerCase().includes(q) ||
        c.subjectName.toLowerCase().includes(q) ||
        c.competencyCode.toLowerCase().includes(q)
      ) {
        results.push({
          id: `cbdc-${c.id}`,
          title: c.topic,
          subtitle: `${c.competencyCode} · ${c.subjectName}`,
          view: 'cbdc',
          kind: 'CBDC',
          curriculumTarget: {
            year: c.profYear,
            subjectCode: c.subjectCode,
            chapterSlug: slugifySegment(c.chapter || c.topic),
          },
        });
      }
      if (results.length >= 13) break;
    }

    return results.slice(0, 8);
  }, [
    searchQuery,
    notes,
    tests,
    universityPyqPapers,
    aiapgetPapers,
    curriculumNodes,
    curriculumAccess.lockedProfYear,
  ]);

  const activeStreams = streams.filter((s) => s.active);
  const fullName =
    profile?.fullName?.trim() || firebaseUser?.displayName?.trim() || 'Student';
  const firstName = fullName.split(/\s+/)[0] || 'Student';
  const initials = getInitials(fullName);

  const isSecondaryActive = SECONDARY_NAV_GROUPS.some((g) =>
    g.items.some((i) => i.view === activeView)
  );

  // =========================================================================
  // ONBOARDING MODE SHELL (Matches the Sage-Mint Botanical Onboarding Mockup)
  // =========================================================================
  if (onboardingMode) {
    const onboardingSidebar = (
      <div className="flex flex-col h-full bg-[#F7FBF8] dark:bg-[#101A16] border-r border-[#E2EEE6] dark:border-[#1E3028]">
        <div className="lg:hidden px-4 h-16 flex items-center justify-between border-b border-[#E2EEE6] dark:border-[#1E3028] shrink-0">
          <div className="flex items-center gap-2.5">
            <AyushEmblem className="w-9 h-9 shrink-0" />
            <span className="font-serif text-[15px] font-bold tracking-[0.06em] text-[#103D30] dark:text-[#F7F4EA]">
              AYUSH UNIVERSE
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-2 text-[#4F6D60] rounded-xl cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1">
          {ONBOARDING_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.view === 'dashboard';
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate(item.view)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-gradient-to-r from-[#167B56] to-[#0F5D41] text-white font-semibold shadow-sm'
                    : 'text-[#284137] dark:text-[#C4D9CF] hover:bg-[#E8F3EC] dark:hover:bg-[#192B24] font-medium'
                }`}
              >
                <Icon className={`w-[18px] h-[18px] shrink-0 ${active ? 'text-white' : 'text-[#4B6B5D] dark:text-[#8FB0A1]'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          {firebaseUser && (
            <div className="pt-3 mt-3 border-t border-[#E4EFE8] dark:border-[#1E3028]">
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium text-[#C83535] hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
              >
                <LogOut className="w-[18px] h-[18px] shrink-0" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </nav>

        <div className="p-3.5 shrink-0">
          <div className="rounded-2xl bg-gradient-to-br from-[#EAF6EE] via-[#DDF0E3] to-[#CEE8D7] dark:from-[#162921] dark:to-[#11201A] border border-[#D4E9DB] dark:border-[#223930] px-4 py-5 text-center space-y-2">
            <div className="flex justify-center">
              <svg viewBox="0 0 36 32" className="w-9 h-8" fill="none" aria-hidden="true">
                <path d="M18 28V16" stroke="#3C8D47" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M18 19C11.5 19 7 14.5 7 8C13.5 8 18 12.2 18 19Z" fill="#73B85B" />
                <path d="M18 17C18 10 22.8 5 30 5C30 12 25.2 17 18 17Z" fill="#4D9E4C" />
              </svg>
            </div>
            <p className="text-[13px] font-semibold leading-relaxed text-[#14372B] dark:text-[#D5EDE2]">
              Dream Big..
              <br />
              Prepare Well..
              <br />
              Achieve More...
            </p>
          </div>
        </div>
      </div>
    );

    return (
      <div className="min-h-screen bg-[#F3F8F5] dark:bg-[#0D1612] text-[#112A22] dark:text-[#ECF5F0] flex flex-col">
        <header className="relative sticky top-0 z-30 h-[76px] bg-white/95 dark:bg-[#111C18]/95 backdrop-blur-md border-b border-[#E1EEE6] dark:border-[#1E3028] overflow-hidden no-print">
          <svg
            viewBox="0 0 640 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-[520px] max-w-[70vw] opacity-90 dark:opacity-20"
            aria-hidden="true"
          >
            <path d="M0 80C120 75 180 42 290 36C410 30 470 0 640 0V80H0Z" fill="#E3F2E8" />
            <path d="M140 80C260 72 340 48 450 52C540 55 590 32 640 22V80H140Z" fill="#CEE8D7" fillOpacity="0.65" />
          </svg>

          <div className="relative z-10 h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 -ml-1 text-[#144534] dark:text-[#C4E4D5] rounded-xl cursor-pointer"
                aria-label="Open navigation"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <AyushEmblem className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                <div>
                  <span className="block font-serif text-[17px] sm:text-[20px] font-bold tracking-[0.06em] leading-none text-[#103D30] dark:text-[#F7F4EA]">
                    AYUSH UNIVERSE
                  </span>
                  <span className="hidden sm:block text-xs font-medium text-[#3C6656] dark:text-[#96B7A8] mt-1">
                    One Universe. Every AYUSH Goal.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <ThemeToggleButton className="w-10 h-10 rounded-full bg-white/90 dark:bg-[#172620] border-[#D9E8DE] dark:border-[#243B32]" />
              <div className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/95 dark:bg-[#172620] border border-[#D8E7DD] dark:border-[#243B32]">
                <span className="w-8 h-8 rounded-full bg-[#0F523B] text-white font-display text-xs font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="text-sm font-semibold text-[#18382C] dark:text-[#E8F4EE] max-w-[110px] truncate">
                  {firstName}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex min-w-0">
          <aside className="hidden lg:block w-[238px] shrink-0 sticky top-[76px] h-[calc(100vh-76px)] no-print">
            {onboardingSidebar}
          </aside>
          {mobileOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex no-print">
              <div className="w-[272px] max-w-[85vw] h-full shadow-2xl">{onboardingSidebar}</div>
              <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} aria-hidden="true" />
            </div>
          )}
          <main className="flex-1 min-w-0 px-4 sm:px-7 py-6 sm:py-7">
            <div className="max-w-[1180px] mx-auto w-full">{children}</div>
          </main>
        </div>
      </div>
    );
  }

  // =========================================================================
  // POST-LOGIN DASHBOARD SHELL (Dark Forest-Emerald Sidebar + Clean Search Bar)
  // =========================================================================
  const darkEmeraldSidebar = (
    <div className="relative flex flex-col h-full bg-gradient-to-b from-[#0E4D37] via-[#0B3F2D] to-[#072B1E] text-white overflow-hidden">
      {/* Subtle Botanical Silhouette Decoration at Bottom-Left */}
      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -left-4 bottom-2 w-44 h-44 opacity-[0.11]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M28 168C44 128 74 92 122 52"
          stroke="#9BE0BE"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M56 124C36 114 26 98 30 82C48 86 58 102 56 124Z" fill="#9BE0BE" />
        <path d="M78 96C62 84 54 68 60 52C76 58 84 74 78 96Z" fill="#9BE0BE" />
        <path d="M74 112C94 102 114 104 128 116C110 128 90 126 74 112Z" fill="#9BE0BE" />
        <path d="M98 78C116 68 134 70 146 80C130 92 112 90 98 78Z" fill="#9BE0BE" />
      </svg>

      {/* Top Brand Lockup (Matches Post-Login Mockup) */}
      <div className="relative z-10 px-5 pt-6 pb-5 flex items-start justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full flex flex-col items-center text-center cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6EE7B7] rounded-xl"
        >
          <AyushEmblem
            white
            className="w-14 h-14 transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="mt-2 font-serif text-[19px] font-bold leading-tight tracking-[0.08em] text-[#F7F4EA]">
            AYUSH
          </span>
          <span className="font-serif text-[16px] font-semibold leading-none tracking-[0.12em] text-[#DFC487] mt-0.5">
            UNIVERSE
          </span>
          <span className="mt-2 text-[10.5px] font-medium text-[#A9D5C2] tracking-[0.01em]">
            One Universe. Every AYUSH Goal.
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 text-white/80 hover:text-white rounded-lg cursor-pointer shrink-0"
          aria-label="Close navigation"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Sidebar Menu */}
      <nav className="relative z-10 flex-1 overflow-y-auto px-3.5 pb-4 space-y-1">
        {DASHBOARD_PRIMARY_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.view;
          const displayLabel =
            item.view === 'cbdc' && curriculumAccess.mode === 'revision_library'
              ? 'Curriculum Library'
              : item.label;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => navigate(item.view)}
              className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-[13.5px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-r from-[#2E8C62] to-[#1D6B4A] text-white font-semibold shadow-[0_6px_16px_-4px_rgba(4,28,19,0.5)]'
                  : 'text-[#DCEEE5] hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-[17px] h-[17px] shrink-0 ${
                    active ? 'text-white' : 'text-[#A6D6C0]'
                  }`}
                />
                <span className="truncate">{displayLabel}</span>
              </span>
              {item.hasChevron && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active ? 'text-white' : 'text-[#89BCA6]'
                  }`}
                />
              )}
            </button>
          );
        })}

        {/* Expandable Extra Modules (Keeps Every Existing Feature One Click Away) */}
        <div className="pt-2 mt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#A6D6C0] hover:text-white rounded-lg cursor-pointer"
          >
            <span>More Study Tools</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                moreOpen || isSecondaryActive ? 'rotate-180' : ''
              }`}
            />
          </button>

          {(moreOpen || isSecondaryActive) && (
            <div className="mt-1 space-y-0.5">
              {SECONDARY_NAV_GROUPS[0].items.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.view;
                return (
                  <button
                    key={item.view}
                    type="button"
                    onClick={() => navigate(item.view)}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-[#C6E3D6] hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-[#98CCB5]" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}

              {activeStreams.length > 0 && (
                <div className="px-2 pt-2">
                  <label className="block text-[10px] font-medium text-[#98CCB5] mb-1">
                    Active Stream
                  </label>
                  <select
                    value={activeStreamId}
                    onChange={(e) => setActiveStreamId(e.target.value)}
                    className="w-full bg-[#0A3828] border border-white/20 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#6EE7B7]"
                  >
                    {activeStreams.map((s) => (
                      <option key={s.id} value={s.id} className="bg-[#0B3F2D] text-white">
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Privileged Role Navigation */}
        {(isFacultyOrAdmin || isAdmin) && (
          <div className="pt-2 mt-2 border-t border-white/10 space-y-1">
            {isFacultyOrAdmin && (
              <button
                type="button"
                onClick={() => navigate('faculty-studio')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[13px] cursor-pointer whitespace-nowrap ${
                  activeView === 'faculty-studio'
                    ? 'bg-gradient-to-r from-[#2E8C62] to-[#1D6B4A] text-white font-semibold'
                    : 'text-[#DCEEE5] hover:bg-white/10'
                }`}
              >
                <PenSquare className="w-4 h-4 shrink-0 text-[#A6D6C0]" />
                <span>Faculty Studio</span>
              </button>
            )}
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-[13px] cursor-pointer whitespace-nowrap ${
                  activeView === 'admin'
                    ? 'bg-gradient-to-r from-[#2E8C62] to-[#1D6B4A] text-white font-semibold'
                    : 'text-[#DCEEE5] hover:bg-white/10'
                }`}
              >
                <Shield className="w-4 h-4 shrink-0 text-[#F4CE65]" />
                <span>Admin Portal</span>
              </button>
            )}
          </div>
        )}

        {/* Outlined Gold Logout / Login Button */}
        <div className="pt-3 px-0.5">
          {firebaseUser ? (
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#DFB95E]/80 text-[#F8D983] hover:bg-[#DFB95E]/15 text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Logout</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={authLoading}
              onClick={() => {
                setMobileOpen(false);
                openAuthModal('login');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#F4CE65] hover:bg-[#EBC04D] text-[#112A22] text-[13.5px] font-bold transition-colors cursor-pointer"
            >
              {authLoading ? 'Signing In...' : 'Login / Register'}
            </button>
          )}
        </div>
      </nav>

      {/* Bottom Italic Quote + Quick Links Footer */}
      <div className="relative z-10 px-5 pt-2 pb-5 text-center space-y-2.5 shrink-0">
        <p className="font-serif italic text-[14px] leading-relaxed text-[#D8EFE4]/95">
          Dream Big...
          <br />
          Prepare Well...
          <br />
          Achieve More...
        </p>
        <p className="text-[10.5px] text-[#E4C983]/90">
          Founded by{' '}
          <button
            type="button"
            onClick={() => navigate('founder')}
            className="font-semibold hover:underline underline-offset-2 cursor-pointer"
          >
            Dr. Harshika Singh
          </button>
        </p>
        <div className="flex items-center justify-center gap-2 text-[10.5px] text-[#8EC2AC]">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hover:text-white cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => navigate('founder')}
            className="hover:text-white cursor-pointer"
          >
            Founder
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="hover:text-white cursor-pointer"
          >
            About
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => navigate('legal')}
            className="hover:text-white cursor-pointer inline-flex items-center gap-1"
          >
            <Scale className="w-3 h-3" />
            Policies
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F8F5] dark:bg-[#0D1612] text-[#112A22] dark:text-[#ECF5F0] flex">
      {/* Fixed Full-Height Left Dark Emerald Sidebar (Desktop) */}
      <aside className="hidden lg:block w-[244px] shrink-0 sticky top-0 h-screen no-print">
        {darkEmeraldSidebar}
      </aside>

      {/* Mobile Slide-Out Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="w-[272px] max-w-[85vw] h-full shadow-2xl">{darkEmeraldSidebar}</div>
          <div
            className="flex-1 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Right Main Area: Crisp White Search Top Bar + Scrollable Dashboard Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[68px] bg-white/95 dark:bg-[#111C18]/95 backdrop-blur-md border-b border-[#E3EFE7] dark:border-[#1E3028] px-4 sm:px-7 flex items-center justify-between gap-4 no-print">
          {/* Left: Mobile Trigger + Live Search Bar */}
          <div className="flex items-center gap-3 flex-1 max-w-[540px] min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 text-[#0E4D37] dark:text-[#C4E4D5] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2D25] rounded-xl cursor-pointer shrink-0"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#6A8578] dark:text-[#86A496] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for notes, tests, or topics...  (Press /)"
                aria-label="Search notes, tests, or topics"
                className="w-full h-10 pl-10 pr-4 text-sm bg-[#F6FAF7] dark:bg-[#172620] text-[#112A22] dark:text-[#ECF5F0] placeholder:text-[#789286] dark:placeholder:text-[#729183] border border-[#DCEAE0] dark:border-[#243B32] rounded-xl focus:outline-none focus:border-[#167B56] dark:focus:border-[#34D399] focus:bg-white dark:focus:bg-[#1A2B24] transition-colors"
              />

              {/* Live Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[46px] z-40 bg-white dark:bg-[#15241E] border border-[#DCEAE0] dark:border-[#243B32] rounded-2xl shadow-xl overflow-hidden py-1.5">
                  {searchResults.length === 0 ? (
                    <p className="px-4 py-3 text-xs text-[#607B6F] dark:text-[#8FAEA0]">
                      No matching notes, tests, PYQs, or CBDC topics found.
                    </p>
                  ) : (
                    searchResults.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          if (res.curriculumTarget) {
                            setManualOnboardingOpen(false);
                            if (res.curriculumTarget.chapterSlug) {
                              navigateCurriculum({
                                level: 'chapter',
                                year: res.curriculumTarget.year,
                                subjectCode: res.curriculumTarget.subjectCode,
                                chapterSlug: res.curriculumTarget.chapterSlug,
                              });
                            } else {
                              navigateCurriculum({
                                level: 'subject',
                                year: res.curriculumTarget.year,
                                subjectCode: res.curriculumTarget.subjectCode,
                              });
                            }
                            setMobileOpen(false);
                            setSearchFocused(false);
                            setSearchQuery('');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          } else {
                            navigate(res.view);
                          }
                        }}
                        className="w-full px-4 py-2.5 text-left hover:bg-[#EFF7F2] dark:hover:bg-[#1C3028] flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#112A22] dark:text-[#ECF5F0] truncate">
                            {res.title}
                          </p>
                          <p className="text-[11px] text-[#5D786C] dark:text-[#8FAEA0] truncate">
                            {res.subtitle}
                          </p>
                        </div>
                        <span className="text-[10.5px] font-semibold text-[#146C4B] dark:text-[#6EE7B7] shrink-0">
                          {res.kind}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Theme Toggle + Student Avatar & Full Name */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <ThemeToggleButton className="w-9 h-9 rounded-full bg-[#F6FAF7] dark:bg-[#172620] border-[#DCEAE0] dark:border-[#243B32]" />

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => navigate('profile')}
                className="inline-flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-full hover:bg-[#F1F7F3] dark:hover:bg-[#182922] transition-colors cursor-pointer"
                title="Open My Profile"
              >
                <span className="w-9 h-9 rounded-full bg-[#0E4D37] dark:bg-[#227D59] text-white font-display text-xs font-bold flex items-center justify-center shrink-0">
                  {initials}
                </span>
                <span className="hidden sm:inline text-sm font-semibold text-[#143026] dark:text-[#ECF5F0] max-w-[140px] truncate whitespace-nowrap">
                  {fullName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#587669] dark:text-[#8FAEA0] shrink-0 hidden sm:inline" />
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => openAuthModal('login')}
                className="h-9 px-4 text-xs font-semibold text-white bg-[#0E4D37] hover:bg-[#0A3C2A] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                {authLoading ? 'Signing In...' : 'Login / Register'}
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-7 py-6 print-container">
          <div className="max-w-[1220px] mx-auto w-full">
            {publicSiteConfig?.settings?.bannerEnabled === true &&
              typeof publicSiteConfig?.settings?.bannerText === 'string' &&
              publicSiteConfig.settings.bannerText.trim().length > 0 && (
                <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#EAF6EE] dark:bg-[#142A21] border border-[#C8E4D2] dark:border-[#244436] text-xs font-medium text-[#114231] dark:text-[#CBEAD9] flex items-center justify-between gap-3 no-print">
                  <span>{publicSiteConfig.settings.bannerText}</span>
                </div>
              )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
