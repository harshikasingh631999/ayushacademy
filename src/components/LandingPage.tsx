import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  BookText,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FileQuestion,
  FileSpreadsheet,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Menu,
  MessageSquareText,
  MonitorPlay,
  Search,
  Stethoscope,
  Target,
  TrendingUp,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import heroEditorialStudy from '../assets/images/ayush_hero_still_life_clean.jpg';
import { useAcademy } from '../context/AcademyContext';
import { buildAppPath } from '../lib/curriculumRoutes';
import { HOMEPAGE_SEO_FAQS } from '../data/seoFaqData';
import { BHMS_SUBJECTS, type AppView } from '../types/academy';
import { ThemeToggleButton } from './ThemeControls';
import {
  FINAL_BHMS_SEARCH_INDEX,
  FINAL_BHMS_TOTAL_PAPERS,
  FINAL_BHMS_TOTAL_QUESTIONS,
} from '../data/finalBhmsPyq';
import {
  FacebookIcon,
  HomepageFounderSection,
  InstagramIcon,
  WhatsAppIcon,
} from './FounderSection';

type DropdownMenuKey = 'curriculum' | 'pyqs' | 'notes' | 'tests' | 'about' | null;

interface AyushCourseCardItem {
  code: 'BHMS' | 'BAMS' | 'BUMS' | 'BSMS' | 'BNYS';
  fullName: string;
  active: boolean;
  recommended?: boolean;
}

const AYUSH_COURSES: AyushCourseCardItem[] = [
  {
    code: 'BHMS',
    fullName: 'Bachelor of Homoeopathic Medicine and Surgery',
    active: true,
    recommended: true,
  },
  {
    code: 'BAMS',
    fullName: 'Bachelor of Ayurvedic Medicine and Surgery',
    active: false,
  },
  {
    code: 'BUMS',
    fullName: 'Bachelor of Unani Medicine and Surgery',
    active: false,
  },
  {
    code: 'BSMS',
    fullName: 'Bachelor of Siddha Medicine and Surgery',
    active: false,
  },
  {
    code: 'BNYS',
    fullName: 'Bachelor of Naturopathy and Yogic Sciences',
    active: false,
  },
];

interface QuickAccessItem {
  label: string;
  view: AppView;
  icon: typeof BookOpen;
}

const HERO_QUICK_CATEGORIES: QuickAccessItem[] = [
  { label: 'Curriculum Resources', view: 'cbdc', icon: BookOpen },
  { label: 'Previous Year Questions', view: 'university-pyqs', icon: MessageSquareText },
  { label: 'Subject-wise Notes', view: 'notes', icon: FileText },
  { label: 'CBT Practice Tests', view: 'tests', icon: MonitorPlay },
  { label: 'Competitive Exam Preparation', view: 'aiapget', icon: Trophy },
];

const WHY_AYUSH_PILLARS = [
  {
    title: 'Expert-Curated Study Material',
    description: 'NCH CBDC-aligned notes and classical homoeopathic textual references.',
    icon: GraduationCap,
  },
  {
    title: 'Exam-Oriented Preparation',
    description: 'Authentic NTA-style CBT mock tests and year-wise PYQ archives.',
    icon: Target,
  },
  {
    title: 'Built for AYUSH Students',
    description: 'Structured guidance from 1st BHMS through postgraduate entrance.',
    icon: Users,
  },
  {
    title: 'Your Success, Our Mission',
    description: 'Calm, distraction-free revision tools and clear performance analytics.',
    icon: TrendingUp,
  },
] as const;

interface EcosystemItem {
  title: string;
  subtitle: string;
  view: AppView;
  icon: typeof BookOpen;
}

const LEARNING_ECOSYSTEM: EcosystemItem[] = [
  {
    title: 'Complete Curriculum',
    subtitle: 'Official NCH Syllabus',
    view: 'cbdc',
    icon: BookOpen,
  },
  {
    title: 'Subject-wise Notes',
    subtitle: 'Concise & Exam-Oriented',
    view: 'notes',
    icon: BookText,
  },
  {
    title: 'University Examination PYQs',
    subtitle: 'Year-wise university question papers for 1st–Final BHMS exams.',
    view: 'university-pyqs',
    icon: FileCheck2,
  },
  {
    title: 'Final BHMS PYQs & Model Answers',
    subtitle: `${FINAL_BHMS_TOTAL_PAPERS} Complete Papers · ${FINAL_BHMS_TOTAL_QUESTIONS} Solved Qs (2010–2019)`,
    view: 'final-bhms-pyqs',
    icon: GraduationCap,
  },
  {
    title: 'AIAPGET PYQs',
    subtitle: 'Year-wise AIAPGET Papers',
    view: 'aiapget-pyq',
    icon: FileQuestion,
  },
  {
    title: 'MCQ Practice',
    subtitle: 'Test Your Knowledge',
    view: 'mcq',
    icon: ClipboardCheck,
  },
  {
    title: 'Mock Test Series',
    subtitle: 'Track Your Performance',
    view: 'tests',
    icon: Trophy,
  },
  {
    title: 'AIAPGET Preparation',
    subtitle: 'Crack the Exam',
    view: 'aiapget',
    icon: Target,
  },
  {
    title: 'NTET Homoeopathy CBT',
    subtitle: 'National Teachers Eligibility Test · Verified Mock Series',
    view: 'ntet',
    icon: Award,
  },
];

const NOTES_MENU_ITEMS: { label: string; description: string; view: AppView }[] = [
  {
    label: 'Subject-wise Digital Notes',
    description: 'Concise CBDC monographs and revision summaries',
    view: 'notes',
  },
  {
    label: 'Clinical Cases & Repertory',
    description: 'Case-taking synthesis and repertorial totality',
    view: 'clinical-cases',
  },
  {
    label: 'Practical, OSPE & Viva',
    description: 'Spotters, checklists and viva preparation',
    view: 'practical-viva',
  },
  {
    label: 'Revision Centre & Planner',
    description: 'Bookmarks, flashcards and study schedules',
    view: 'revision',
  },
];

const TESTS_MENU_ITEMS: { label: string; description: string; view: AppView }[] = [
  {
    label: 'CBT Practice Tests',
    description: 'Full-length and subject-wise timed exam simulations',
    view: 'tests',
  },
  {
    label: 'AIAPGET CBT Mock Papers',
    description: 'Year-wise AIAPGET papers in real NTA CBT exam mode',
    view: 'aiapget-pyq',
  },
  {
    label: 'MCQ Practice Bank',
    description: 'Topic and difficulty-filtered practice questions',
    view: 'mcq',
  },
  {
    label: 'AIAPGET Preparation Hub',
    description: 'Competitive entrance roadmap and strategy',
    view: 'aiapget',
  },
  {
    label: 'NTET Homoeopathy CBT',
    description: 'National Teachers Eligibility Test mock series & previous year papers',
    view: 'ntet',
  },
];

const ABOUT_MENU_ITEMS: { label: string; description: string; view: AppView }[] = [
  {
    label: 'Meet the Founder',
    description: 'Dr. Harshika Singh | BHMS | MD (Hom.)',
    view: 'founder',
  },
  {
    label: 'About AYUSH UNIVERSE',
    description: 'Academic vision, NCH alignment & platform mission',
    view: 'about',
  },
  {
    label: 'Faculty Editorial Panels',
    description: 'Subject specialists & doubt resolution desk',
    view: 'faculty-directory',
  },
];

function AyushCourseEmblem({ code }: { code: AyushCourseCardItem['code'] }) {
  switch (code) {
    case 'BHMS':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M20 7v26"
            stroke="#103D30"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="dark:stroke-[#8CE0B3]"
          />
          <circle cx="20" cy="7.5" r="2.2" fill="#103D30" className="dark:fill-[#8CE0B3]" />
          <path
            d="M20 11.5c-4.5-2.8-9-2-10.5.5 3.5.3 6.2 1.2 10.5 3.2 4.3-2 7-2.9 10.5-3.2-1.5-2.5-6-3.3-10.5-.5Z"
            fill="#4D8A38"
            className="dark:fill-[#5FC27F]"
          />
          <path
            d="M14.5 17.5c0 2.5 11 2.5 11 5.2 0 2.4-9.5 2.4-9.5 5 0 1.4 2 2.4 4 2.8"
            stroke="#1E5B37"
            strokeWidth="1.9"
            strokeLinecap="round"
            className="dark:stroke-[#9FEAC0]"
          />
          <path
            d="M25.5 17.5c0 2.5-11 2.5-11 5.2 0 2.4 9.5 2.4 9.5 5 0 1.4-2 2.4-4 2.8"
            stroke="#1E5B37"
            strokeWidth="1.9"
            strokeLinecap="round"
            className="dark:stroke-[#9FEAC0]"
          />
        </svg>
      );
    case 'BAMS':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M11 23h18c-.5 5.2-4.2 8.5-9 8.5s-8.5-3.3-9-8.5Z"
            fill="#568C3B"
            className="dark:fill-[#5DBB76]"
          />
          <path
            d="M15 31.5h10"
            stroke="#103D30"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="dark:stroke-[#8CE0B3]"
          />
          <path
            d="M20 22.5c-4.2-2.2-7-6-6.8-10.5 4.4.8 7.2 4.4 6.8 10.5Z"
            fill="#7EB54A"
            className="dark:fill-[#7AD48F]"
          />
          <path
            d="M20 22.5c4.2-2.2 7-6 6.8-10.5-4.4.8-7.2 4.4-6.8 10.5Z"
            fill="#3B7A37"
            className="dark:fill-[#49A566]"
          />
          <path
            d="M20 22.5V9.5"
            stroke="#103D30"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="dark:stroke-[#B9F2D0]"
          />
        </svg>
      );
    case 'BUMS':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M24.5 11.5l4.2-3.5"
            stroke="#4F8537"
            strokeWidth="3"
            strokeLinecap="round"
            className="dark:stroke-[#8CE0B3]"
          />
          <path
            d="M19.5 20.5l5.5-9.5"
            stroke="#4F8537"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="dark:stroke-[#8CE0B3]"
          />
          <path
            d="M16.8 19.8c-3.2-.6-5.6-3-6-6.2 3.2.2 5.8 2.4 6 6.2Z"
            fill="#7DB44C"
            className="dark:fill-[#68C778]"
          />
          <path
            d="M10.5 21h19c-.4 5.5-3.8 9.2-9.5 9.2s-9.1-3.7-9.5-9.2Z"
            fill="#568C3B"
            className="dark:fill-[#4AA162]"
          />
          <path
            d="M14.5 31.2h11"
            stroke="#103D30"
            strokeWidth="2.1"
            strokeLinecap="round"
            className="dark:stroke-[#9EE8BF]"
          />
        </svg>
      );
    case 'BSMS':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M20 10.5c3 4.5 3.6 10 0 15.5-3.6-5.5-3-11 0-15.5Z"
            fill="#4B8636"
            className="dark:fill-[#5DBB76]"
          />
          <path
            d="M19.2 26c-5.2-1.5-8.6-5.8-8.8-11 4.6 1.2 8 5.2 8.8 11Z"
            fill="#7AB34B"
            className="dark:fill-[#7ED692]"
          />
          <path
            d="M20.8 26c5.2-1.5 8.6-5.8 8.8-11-4.6 1.2-8 5.2-8.8 11Z"
            fill="#7AB34B"
            className="dark:fill-[#7ED692]"
          />
          <path
            d="M17.5 27.5c-4.5.3-8.2-1.2-10-4.2 3.8-.5 7.4.8 10 4.2Z"
            fill="#95C567"
            className="dark:fill-[#9AE5AA]"
          />
          <path
            d="M22.5 27.5c4.5.3 8.2-1.2 10-4.2-3.8-.5-7.4.8-10 4.2Z"
            fill="#95C567"
            className="dark:fill-[#9AE5AA]"
          />
          <path
            d="M12.5 30h15"
            stroke="#103D30"
            strokeWidth="2"
            strokeLinecap="round"
            className="dark:stroke-[#8CE0B3]"
          />
        </svg>
      );
    case 'BNYS':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="20" cy="11.5" r="3" fill="#467E35" className="dark:fill-[#8CE0B3]" />
          <path
            d="M20 16c-3 0-5.2 2.4-6.2 5.4-.5 1.4-2.2 2.4-3.8 2.4M20 16c3 0 5.2 2.4 6.2 5.4.5 1.4 2.2 2.4 3.8 2.4"
            stroke="#467E35"
            strokeWidth="2.3"
            strokeLinecap="round"
            className="dark:stroke-[#78D19A]"
          />
          <path
            d="M16.8 18.5h6.4l1.2 7.2H15.6l1.2-7.2Z"
            fill="#568C3B"
            className="dark:fill-[#55B372]"
          />
          <path
            d="M11 29.5c2.2-2.2 5.5-3 9-3s6.8.8 9 3c-2.8 1.2-6 1.6-9 1.6s-6.2-.4-9-1.6Z"
            fill="#3B7232"
            className="dark:fill-[#3F945B]"
          />
        </svg>
      );
  }
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 sm:mb-10 text-center">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <span
          aria-hidden="true"
          className="h-px flex-1 max-w-[120px] sm:max-w-[210px] bg-gradient-to-r from-transparent via-[#C5A45D]/70 to-[#C5A45D]"
        />
        <h2 className="font-serif text-[26px] sm:text-[34px] font-bold tracking-[-0.015em] text-[#103D30] dark:text-[#F4F2EC]">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="h-px flex-1 max-w-[120px] sm:max-w-[210px] bg-gradient-to-l from-transparent via-[#C5A45D]/70 to-[#C5A45D]"
        />
      </div>
      {subtitle && (
        <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#252A27]/75 dark:text-[#C5D5CD] mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Official AYUSH UNIVERSE Emblem & Serif Wordmark (Navbar & Footer) */
function HeaderBrandLogo({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 sm:gap-3 text-left shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D] rounded-lg"
    >
      <span className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#F7F4EA] ring-1 ring-[#C5A45D]/75 p-[3px] shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-[1.03]">
        <img
          src="/assets/ayush-universe-emblem.png"
          alt="AYUSH UNIVERSE Emblem"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </span>
      <span aria-hidden="true" className="h-7 w-px bg-[#C5A45D]/45" />
      <span className="leading-[1.06]">
        <span className="block font-serif text-[15.5px] sm:text-[17px] font-bold tracking-[0.08em] text-[#F7F4EA] group-hover:text-[#DFC487] transition-colors">
          AYUSH
        </span>
        <span className="block font-serif text-[14px] sm:text-[15.5px] font-semibold tracking-[0.11em] text-[#DFC487]">
          UNIVERSE
        </span>
      </span>
    </button>
  );
}

export function LandingPage() {
  const {
    firebaseUser,
    authLoading,
    openAuthModal,
    setActiveView,
    curriculumNodes,
    notes,
    questions,
    tests,
    aiapgetPapers,
    universityPyqPapers,
    showToast,
  } = useAcademy();

  const [openMenu, setOpenMenu] = useState<DropdownMenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOMEPAGE_SEO_FAQS[0]?.id ?? null);
  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const navigateTo = (view: AppView) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
    setActiveView(view);
  };

  const handleAnchorNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    view: AppView
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    navigateTo(view);
  };

  const scrollToResources = () => {
    const target = document.getElementById('learning-ecosystem');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateTo('cbdc');
    }
  };

  const handleCourseClick = (course: AyushCourseCardItem) => {
    if (course.active) {
      navigateTo('cbdc');
      return;
    }
    setOpenMenu(null);
    setMobileMenuOpen(false);
    showToast(
      `${course.code} (${course.fullName}) is scheduled for upcoming expansion. BHMS is currently active.`
    );
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];

    const items: { id: string; title: string; subtitle: string; badge: string; view: AppView }[] =
      [];

    for (const subject of BHMS_SUBJECTS) {
      if (
        subject.name.toLowerCase().includes(q) ||
        subject.code.toLowerCase().includes(q)
      ) {
        items.push({
          id: `sub-${subject.code}`,
          title: subject.name,
          subtitle: `${subject.code} · BHMS NCH Curriculum`,
          badge: 'Curriculum',
          view: 'cbdc',
        });
      }
      if (items.length >= 3) break;
    }

    for (const note of notes) {
      if (
        note.title.toLowerCase().includes(q) ||
        note.subjectName.toLowerCase().includes(q) ||
        note.topic.toLowerCase().includes(q)
      ) {
        items.push({
          id: `note-${note.id}`,
          title: note.title,
          subtitle: `${note.subjectName} · Digital Note`,
          badge: 'Notes',
          view: 'notes',
        });
      }
      if (items.length >= 5) break;
    }

    for (const fq of FINAL_BHMS_SEARCH_INDEX) {
      if (
        fq.question.toLowerCase().includes(q) ||
        fq.subjectName.toLowerCase().includes(q) ||
        String(fq.year).includes(q) ||
        fq.searchableText.includes(q)
      ) {
        items.push({
          id: `finalpyq-${fq.id}`,
          title: fq.question,
          subtitle: `${fq.subjectName} · ${fq.paperLabel} (${fq.year}) · Model Answer`,
          badge: 'Final BHMS PYQ',
          view: 'final-bhms-pyqs',
        });
      }
      if (items.length >= 7) break;
    }

    for (const paper of universityPyqPapers) {
      if (
        paper.title.toLowerCase().includes(q) ||
        paper.subjectName.toLowerCase().includes(q) ||
        String(paper.examYear).includes(q)
      ) {
        items.push({
          id: `upyq-${paper.id}`,
          title: paper.title,
          subtitle: `${paper.universityName} · ${paper.examYear}`,
          badge: 'University PYQ',
          view: 'university-pyqs',
        });
      }
      if (items.length >= 9) break;
    }

    for (const paper of aiapgetPapers) {
      if (paper.title.toLowerCase().includes(q) || String(paper.year).includes(q)) {
        items.push({
          id: `apyq-${paper.id}`,
          title: paper.title,
          subtitle: `AIAPGET ${paper.year} · Practice & CBT Exam`,
          badge: 'AIAPGET PYQ',
          view: 'aiapget-pyq',
        });
      }
      if (items.length >= 9) break;
    }

    for (const test of tests) {
      if (test.title.toLowerCase().includes(q) || test.category.toLowerCase().includes(q)) {
        items.push({
          id: `test-${test.id}`,
          title: test.title,
          subtitle: `${test.category} · ${test.durationMins} mins`,
          badge: 'CBT Test',
          view: 'tests',
        });
      }
      if (items.length >= 11) break;
    }

    return items.slice(0, 8);
  }, [searchQuery, notes, universityPyqPapers, aiapgetPapers, tests]);

  const liveStudyModuleCount =
    notes.length + tests.length + aiapgetPapers.length + universityPyqPapers.length;

  return (
    <div className="min-h-screen bg-[#F7F4EA] dark:bg-[#0A1612] text-[#252A27] dark:text-[#E8EDE9] flex flex-col overflow-x-hidden">
      {/* REFINED DARK FOREST-GREEN NAVIGATION BAR */}
      <header className="sticky top-0 z-30 bg-[#103D30] dark:bg-[#0A261E] text-white border-b border-[#C5A45D]/35 shadow-[0_6px_22px_-12px_rgba(8,30,24,0.48)]">
        <div
          ref={navRef}
          className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3"
        >
          {/* Left Logo */}
          <HeaderBrandLogo onClick={() => navigateTo('home')} />

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[14px] font-medium"
          >
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="px-4 py-1.5 rounded-full bg-[#DFC487] text-[#103D30] font-semibold cursor-pointer transition-colors"
            >
              Home
            </button>

            {/* Curriculum Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'curriculum'}
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'curriculum' ? null : 'curriculum'))
                }
                className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                Curriculum
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#DFC487]/80 transition-transform duration-200 ${
                    openMenu === 'curriculum' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'curriculum' && (
                <div className="absolute left-0 top-full mt-2.5 w-72 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/40 shadow-[0_18px_40px_-14px_rgba(11,41,35,0.28)] p-2 z-50 text-[#252A27] dark:text-[#EDF4F0]">
                  <button
                    type="button"
                    onClick={() => navigateTo('cbdc')}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block border-b border-[#103D30]/10 dark:border-white/10 mb-1"
                  >
                    <p className="text-[13.5px] font-semibold text-[#103D30] dark:text-[#DFC487]">
                      BHMS NCH CBDC Explorer
                    </p>
                    <p className="text-[11.5px] text-ink-muted">
                      1st to Final Professional Year official syllabus
                    </p>
                  </button>
                  {AYUSH_COURSES.map((course) => (
                    <button
                      key={course.code}
                      type="button"
                      onClick={() => handleCourseClick(course)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-ink">{course.code}</p>
                        <p className="text-[11px] text-ink-muted truncate">{course.fullName}</p>
                      </div>
                      <span
                        className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                          course.active
                            ? 'bg-[#E6F2EC] dark:bg-[#193B2F] text-[#103D30] dark:text-[#8CE0B3]'
                            : 'bg-subtle text-ink-muted'
                        }`}
                      >
                        {course.active ? 'Active' : 'Soon'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* PYQs Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'pyqs'}
                onClick={() => setOpenMenu((prev) => (prev === 'pyqs' ? null : 'pyqs'))}
                className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                PYQs
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#DFC487]/80 transition-transform duration-200 ${
                    openMenu === 'pyqs' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'pyqs' && (
                <div className="absolute left-0 top-full mt-2.5 w-80 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/40 shadow-[0_18px_40px_-14px_rgba(11,41,35,0.28)] p-2 z-50 text-[#252A27] dark:text-[#EDF4F0]">
                  <button
                    type="button"
                    onClick={() => navigateTo('final-bhms-pyqs')}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                  >
                    <p className="text-[13.5px] font-semibold text-ink">
                      Final BHMS PYQs &amp; Model Answers
                    </p>
                    <p className="text-[11.5px] text-ink-muted">
                      {FINAL_BHMS_TOTAL_PAPERS} complete papers &amp; {FINAL_BHMS_TOTAL_QUESTIONS}{' '}
                      solved questions across all 5 subjects (2010–2019).
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('university-pyqs')}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                  >
                    <p className="text-[13.5px] font-semibold text-ink">
                      University Examination PYQs
                    </p>
                    <p className="text-[11.5px] text-ink-muted">
                      Year-wise university question papers for 1st–Final BHMS examinations.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('aiapget-pyq')}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                  >
                    <p className="text-[13.5px] font-semibold text-ink">AIAPGET PYQs</p>
                    <p className="text-[11.5px] text-ink-muted">
                      Year-wise AIAPGET entrance papers &amp; NTA-style CBT exam mode.
                    </p>
                  </button>
                </div>
              )}
            </div>

            {/* Notes Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'notes'}
                onClick={() => setOpenMenu((prev) => (prev === 'notes' ? null : 'notes'))}
                className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                Notes
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#DFC487]/80 transition-transform duration-200 ${
                    openMenu === 'notes' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'notes' && (
                <div className="absolute left-0 top-full mt-2.5 w-76 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/40 shadow-[0_18px_40px_-14px_rgba(11,41,35,0.28)] p-2 z-50 text-[#252A27] dark:text-[#EDF4F0]">
                  {NOTES_MENU_ITEMS.map((item) => (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => navigateTo(item.view)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                    >
                      <p className="text-[13.5px] font-semibold text-ink">{item.label}</p>
                      <p className="text-[11.5px] text-ink-muted">{item.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tests Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'tests'}
                onClick={() => setOpenMenu((prev) => (prev === 'tests' ? null : 'tests'))}
                className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                Tests
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#DFC487]/80 transition-transform duration-200 ${
                    openMenu === 'tests' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'tests' && (
                <div className="absolute left-0 top-full mt-2.5 w-76 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/40 shadow-[0_18px_40px_-14px_rgba(11,41,35,0.28)] p-2 z-50 text-[#252A27] dark:text-[#EDF4F0]">
                  {TESTS_MENU_ITEMS.map((item) => (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => navigateTo(item.view)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                    >
                      <p className="text-[13.5px] font-semibold text-ink">{item.label}</p>
                      <p className="text-[11.5px] text-ink-muted">{item.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* About Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'about'}
                onClick={() => setOpenMenu((prev) => (prev === 'about' ? null : 'about'))}
                className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
              >
                About
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#DFC487]/80 transition-transform duration-200 ${
                    openMenu === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'about' && (
                <div className="absolute right-0 top-full mt-2.5 w-80 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/40 shadow-[0_18px_40px_-14px_rgba(11,41,35,0.28)] p-2 z-50 text-[#252A27] dark:text-[#EDF4F0]">
                  {ABOUT_MENU_ITEMS.map((item) => (
                    <button
                      key={item.view}
                      type="button"
                      onClick={() => navigateTo(item.view)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F7F4EA] dark:hover:bg-[#172F27] transition-colors cursor-pointer block"
                    >
                      <p className="text-[13.5px] font-semibold text-ink">{item.label}</p>
                      <p className="text-[11.5px] text-ink-muted">{item.description}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="px-3 py-1.5 rounded-full text-white/90 hover:text-[#DFC487] cursor-pointer transition-colors whitespace-nowrap"
            >
              Contact
            </button>
          </nav>

          {/* Right Controls: Search Icon, Divider, Theme Toggle, Login Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setOpenMenu(null);
              }}
              aria-label={searchOpen ? 'Close search' : 'Search resources'}
              aria-expanded={searchOpen}
              className="w-9 h-9 rounded-full hover:bg-white/10 text-white/90 hover:text-[#DFC487] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D]"
            >
              {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
            </button>

            <span aria-hidden="true" className="hidden sm:block h-5 w-px bg-white/20" />

            <div className="hidden sm:flex items-center">
              <ThemeToggleButton />
            </div>

            {firebaseUser ? (
              <button
                type="button"
                onClick={() => navigateTo('dashboard')}
                className="inline-flex items-center gap-1.5 sm:gap-2 h-[34px] sm:h-[38px] px-3 sm:px-4 rounded-full bg-[#154A3B] hover:bg-[#DFC487] text-[#F5E3B3] hover:text-[#103D30] border border-[#C5A45D] text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Dashboard
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => {
                  setOpenMenu(null);
                  setMobileMenuOpen(false);
                  setSearchOpen(false);
                  openAuthModal('login');
                }}
                className="inline-flex items-center gap-1.5 sm:gap-2 h-[34px] sm:h-[38px] px-3.5 sm:px-5 rounded-full bg-[#0D3328] hover:bg-[#DFC487] disabled:opacity-60 text-[#F5E3B3] hover:text-[#103D30] border border-[#C5A45D] text-[12.5px] sm:text-[13.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {authLoading ? 'Signing In...' : 'Login'}
              </button>
            )}

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="lg:hidden w-9 h-9 rounded-full border border-[#C5A45D]/50 text-[#F5E3B3] hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Quick Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#C5A45D]/30 bg-[#0D3227] dark:bg-[#081F18]">
            <div className="max-w-[820px] mx-auto px-4 sm:px-6 py-4">
              <div className="relative">
                <Search className="w-4 h-4 text-[#DFC487] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search BHMS subjects, digital notes, University PYQs, AIAPGET papers, or mock tests..."
                  className="w-full h-11 pl-11 pr-4 rounded-full bg-white/10 border border-[#C5A45D]/45 focus:border-[#DFC487] focus:outline-none text-[14px] text-white placeholder:text-white/60"
                />
              </div>

              {searchQuery.trim().length >= 2 && (
                <div className="mt-3 rounded-xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/35 overflow-hidden text-[#252A27] dark:text-[#EDF4F0] shadow-lg">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-[#103D30]/10 dark:divide-white/10">
                      {searchResults.map((res) => (
                        <li key={res.id}>
                          <button
                            type="button"
                            onClick={() => navigateTo(res.view)}
                            className="w-full px-4 py-3 hover:bg-[#F7F4EA] dark:hover:bg-[#183028] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="text-[13.5px] font-semibold text-[#103D30] dark:text-[#F4F2EC] truncate">
                                {res.title}
                              </p>
                              <p className="text-[11.5px] text-ink-muted truncate">
                                {res.subtitle}
                              </p>
                            </div>
                            <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F7F4EA] dark:bg-[#183028] text-[#103D30] dark:text-[#DFC487] border border-[#C5A45D]/40 shrink-0">
                              {res.badge}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-4 text-[13px] text-ink-secondary">
                      No matching resources found for &ldquo;{searchQuery.trim()}&rdquo;. Try
                      searching &ldquo;Organon&rdquo;, &ldquo;Materia Medica&rdquo;, or
                      &ldquo;2025&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Premium Dark Forest-Green Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#C5A45D]/30 bg-[#0D3227] dark:bg-[#081F18] px-4 py-5 space-y-4 shadow-xl">
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { label: 'Curriculum', view: 'cbdc' as AppView },
                  { label: 'Final BHMS PYQs', view: 'final-bhms-pyqs' as AppView },
                  { label: 'University PYQs', view: 'university-pyqs' as AppView },
                  { label: 'AIAPGET PYQs', view: 'aiapget-pyq' as AppView },
                  { label: 'Subject Notes', view: 'notes' as AppView },
                  { label: 'CBT Mock Tests', view: 'tests' as AppView },
                  { label: 'AIAPGET Prep', view: 'aiapget' as AppView },
                  { label: 'Meet the Founder', view: 'founder' as AppView },
                ] as const
              ).map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateTo(item.view)}
                  className="px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-left text-[13.5px] font-medium text-[#F7F4EA] cursor-pointer transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-white/12 flex items-center justify-between gap-3">
              <ThemeToggleButton />
              {firebaseUser ? (
                <button
                  type="button"
                  onClick={() => navigateTo('dashboard')}
                  className="flex-1 h-[42px] rounded-full bg-[#DFC487] text-[#103D30] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  Open Dashboard
                </button>
              ) : (
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('login');
                  }}
                  className="flex-1 h-[42px] rounded-full bg-[#DFC487] disabled:opacity-60 text-[#103D30] text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  {authLoading ? 'Signing In...' : 'Login / Sign Up'}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION — Unified Split Academic Editorial Layout */}
        <section className="relative overflow-hidden bg-[#F7F4EA] dark:bg-[#0B1713] border-b border-[#C5A45D]/25 dark:border-[#1B332B]">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12 md:py-14 lg:py-16 lg:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] items-center gap-8 md:gap-8 lg:gap-12 xl:gap-14">
              {/* Left Editorial Typography Column (~52%) */}
              <div className="relative z-10 min-w-0 flex flex-col justify-center items-center md:items-start text-center md:text-left">
                {/* Small Eyebrow Text with Champagne-Gold Rules */}
                <div className="inline-flex items-center gap-3 mb-4">
                  <span aria-hidden="true" className="w-8 sm:w-10 h-px bg-[#C5A45D]" />
                  <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.26em] uppercase text-[#103D30] dark:text-[#DFC487]">
                    LEARN &bull; PREPARE &bull; EXCEL
                  </p>
                  <span aria-hidden="true" className="w-8 sm:w-10 h-px bg-[#C5A45D]" />
                </div>

                {/* Main Heading */}
                <h1 className="font-serif text-[46px] sm:text-[56px] md:text-[52px] lg:text-[62px] xl:text-[70px] font-bold leading-[0.98] tracking-[0.02em] text-[#103D30] dark:text-[#F7F4EA]">
                  <span className="block">AYUSH</span>
                  <span className="block">UNIVERSE</span>
                </h1>

                {/* Delicate Champagne-Gold Editorial Accent Arc */}
                <svg
                  viewBox="0 0 280 18"
                  fill="none"
                  aria-hidden="true"
                  className="w-56 sm:w-64 h-4 my-3.5 text-[#C5A45D]"
                >
                  <path
                    d="M4 13C82 4 176 3 266 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M254 9c6-5 14-6 21-4-3 6-10 9-18 8"
                    fill="currentColor"
                    opacity="0.85"
                  />
                </svg>

                {/* Supporting Heading */}
                <p className="font-serif italic text-[20px] sm:text-[23px] md:text-[21px] lg:text-[24px] xl:text-[26px] leading-[1.32] text-[#103D30] dark:text-[#E5D3A8] max-w-[30ch]">
                  Your Ultimate Learning Platform for AYUSH Education
                </p>

                {/* Supporting Line */}
                <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#252A27]/80 dark:text-[#B9CBC3] tracking-[0.02em] mt-3 mb-7">
                  Study Smart. Prepare Better. Achieve More.
                </p>

                {/* Two CTA Buttons */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5">
                  <button
                    type="button"
                    onClick={scrollToResources}
                    className="group h-[46px] px-7 rounded-full bg-[#103D30] hover:bg-[#0B2B22] dark:bg-[#1B5747] dark:hover:bg-[#144437] text-white text-[14px] font-semibold inline-flex items-center gap-2.5 border border-[#C5A45D]/80 shadow-[0_12px_26px_-14px_rgba(16,61,48,0.58)] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <span>Explore Resources</span>
                    <ArrowRight className="w-4 h-4 text-[#DFC487] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={buildAppPath('aiapget-pyq')}
                    onClick={(e) => handleAnchorNavigate(e, 'aiapget-pyq')}
                    className="group h-[46px] px-7 rounded-full bg-[#FBF9F2] hover:bg-white dark:bg-[#12241E] dark:hover:bg-[#183028] text-[#103D30] dark:text-[#F4F2EC] text-[14px] font-semibold inline-flex items-center gap-2.5 border border-[#C5A45D] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <span>AIAPGET CBT Mock</span>
                    <ArrowRight className="w-4 h-4 text-[#103D30] dark:text-[#DFC487] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              {/* Right Editorial Still-Life Academic Photograph (~48%) */}
              <div className="relative min-w-0 w-full overflow-hidden bg-[#F3EFE2] dark:bg-[#11231C]">
                <img
                  src={heroEditorialStudy}
                  alt="Academic still life featuring deep forest-green Homoeopathy, Materia Medica, and Organon hardcover books, open medical study notebook with fountain pen, classic stethoscope, porcelain mortar and pestle, and subtle fresh botanical leaves on a warm ivory desk"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto aspect-[5/4] object-cover object-center"
                />

                {/* Very subtle left-edge fade on tablet/desktop to blend naturally with hero canvas */}
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-24 bg-gradient-to-r from-[#F7F4EA] via-[#F7F4EA]/45 to-transparent dark:from-[#0B1713] dark:via-[#0B1713]/55 dark:to-transparent"
                />
                {/* Whisper-soft perimeter edge harmony so the ivory studio surface melts into the hero without frames */}
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#F7F4EA]/70 to-transparent dark:from-[#0B1713]/65 dark:to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-8 md:h-6 bg-gradient-to-b from-[#F7F4EA]/85 md:from-[#F7F4EA]/65 to-transparent dark:from-[#0B1713]/85 md:dark:from-[#0B1713]/65 dark:to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#F7F4EA]/70 to-transparent dark:from-[#0B1713]/70 dark:to-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* QUICK ACCESS LEARNING CATEGORIES — 5 Clickable Crawlable Links Immediately Below Hero */}
        <section
          aria-label="Quick access learning categories"
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 relative z-20 lg:-mt-7"
        >
          <div className="rounded-[16px] bg-[#FBF9F2] dark:bg-[#11211B] border border-[#C5A45D]/40 dark:border-[#244036] shadow-[0_14px_34px_-22px_rgba(16,61,48,0.24)] px-3 py-3 sm:px-4 sm:py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 lg:gap-0 lg:divide-x divide-[#103D30]/12 dark:divide-white/10">
              {HERO_QUICK_CATEGORIES.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={buildAppPath(item.view)}
                    onClick={(e) => handleAnchorNavigate(e, item.view)}
                    className="group flex items-center lg:justify-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F1ECDC] dark:hover:bg-[#183028] transition-colors cursor-pointer text-left"
                  >
                    <span className="w-9 h-9 rounded-lg border border-[#103D30]/15 dark:border-[#C5A45D]/30 bg-white dark:bg-[#0D1C17] text-[#103D30] dark:text-[#DFC487] group-hover:bg-[#103D30] group-hover:text-[#DFC487] group-hover:border-[#103D30] flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </span>
                    <span className="font-serif text-[14.5px] font-semibold text-[#103D30] dark:text-[#F4F2EC] leading-snug">
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* FOUNDER INTRODUCTION STRIP — NO PHOTO */}
        <HomepageFounderSection onReadFullStory={() => navigateTo('founder')} />

        {/* WHY AYUSH UNIVERSE? */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14">
          <SectionHeading
            title="Why AYUSH UNIVERSE?"
            subtitle="A Complete Learning Ecosystem for AYUSH Students"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WHY_AYUSH_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[14px] bg-white dark:bg-[#11211B] border border-[#C5A45D]/35 dark:border-[#213B32] px-6 py-7 text-center shadow-[0_12px_28px_-24px_rgba(16,61,48,0.22)] flex flex-col items-center"
                >
                  <span className="w-11 h-11 rounded-lg bg-[#F7F4EA] dark:bg-[#172E26] border border-[#C5A45D]/40 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-serif text-[18px] font-bold text-[#103D30] dark:text-[#F4F2EC] leading-snug mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[13.5px] text-[#252A27]/78 dark:text-[#B9C9C1] leading-[1.55]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPLORE AYUSH COURSES (Preserved) */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14">
          <SectionHeading title="Explore AYUSH Courses" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AYUSH_COURSES.map((course) => (
              <div
                key={course.code}
                className={`relative rounded-[16px] px-5 py-6 flex flex-col items-center text-center overflow-hidden transition-colors duration-200 ${
                  course.active
                    ? 'bg-white dark:bg-[#132820] border-[1.5px] border-[#103D30] dark:border-[#C5A45D] shadow-[0_14px_30px_-20px_rgba(16,61,48,0.26)]'
                    : 'bg-[#FBF9F2] dark:bg-[#101F1A] border border-[#C5A45D]/35 dark:border-[#203830] hover:border-[#C5A45D]'
                }`}
              >
                {course.recommended && (
                  <span className="absolute top-3 -right-8 rotate-45 bg-[#103D30] text-[#DFC487] text-[10px] font-semibold tracking-wider uppercase px-9 py-0.5">
                    Active
                  </span>
                )}

                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-3.5 ${
                    course.active
                      ? 'bg-[#EEF5F1] dark:bg-[#1A3B2F]'
                      : 'bg-[#F1ECDC] dark:bg-[#172B24]'
                  }`}
                >
                  <AyushCourseEmblem code={course.code} />
                </div>

                <h3 className="font-serif text-[20px] font-bold tracking-[-0.01em] text-[#103D30] dark:text-[#F4F2EC] mb-1.5">
                  {course.code}
                </h3>

                <p className="text-[12.5px] text-ink-secondary leading-[1.45] mb-5 flex-1 max-w-[190px]">
                  {course.fullName}
                </p>

                {course.active ? (
                  <button
                    type="button"
                    onClick={() => handleCourseClick(course)}
                    className="w-full max-w-[144px] h-[38px] rounded-full bg-[#103D30] hover:bg-[#0B2B22] dark:bg-[#1D604E] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5 text-[#DFC487]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCourseClick(course)}
                    className="w-full max-w-[144px] h-[36px] rounded-full bg-[#EFEAD8] hover:bg-[#E4DEC9] dark:bg-[#182B24] text-[#3F5246] dark:text-[#9DB4A8] text-[12.5px] font-medium inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* LEARNING ECOSYSTEM (Preserved & Anchor Target for Explore Resources CTA) */}
        <section
          id="learning-ecosystem"
          className="scroll-mt-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
        >
          <SectionHeading title="Learning Ecosystem" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {LEARNING_ECOSYSTEM.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={buildAppPath(item.view)}
                  onClick={(e) => handleAnchorNavigate(e, item.view)}
                  className="group text-left rounded-[14px] bg-white hover:bg-[#FBF9F2] dark:bg-[#11211B] dark:hover:bg-[#162B23] border border-[#C5A45D]/35 dark:border-[#213B32] hover:border-[#103D30] dark:hover:border-[#C5A45D] p-4 flex flex-col justify-between min-h-[112px] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_22px_-18px_rgba(16,61,48,0.2)] cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-lg bg-[#F7F4EA] dark:bg-[#183028] border border-[#C5A45D]/35 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[15.5px] font-bold leading-[1.25] text-[#103D30] dark:text-[#F4F2EC]">
                        {item.title}
                      </h3>
                      <p className="text-[12px] text-ink-muted mt-1 leading-[1.4]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end mt-3">
                    <span className="w-6 h-6 rounded-full bg-[#103D30] dark:bg-[#1F614E] text-[#DFC487] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* AIAPGET PREPARATION BANNER (Preserved) */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-14">
          <div className="relative rounded-[18px] overflow-hidden bg-[#103D30] dark:bg-[#0B2B22] border border-[#C5A45D]/45 shadow-[0_18px_38px_-20px_rgba(11,41,35,0.52)]">
            <div className="relative z-10 px-6 sm:px-8 py-6 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
              <div className="flex items-center gap-4 shrink-0">
                <div className="w-12 h-12 rounded-xl bg-white/8 border border-[#C5A45D]/45 flex items-center justify-center text-[#DFC487] shrink-0">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-[23px] sm:text-[26px] font-bold text-white leading-tight">
                    AIAPGET Preparation
                  </h2>
                  <p className="text-[13.5px] text-white/80 mt-0.5">Your Success, Our Mission</p>
                </div>
              </div>

              <div aria-hidden="true" className="hidden xl:block w-px h-11 bg-white/15 shrink-0" />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 flex-1">
                {(
                  [
                    { label: 'Previous Year Papers', icon: FileSpreadsheet, view: 'aiapget-pyq' as AppView },
                    { label: 'Subject-wise Practice', icon: ClipboardCheck, view: 'mcq' as AppView },
                    { label: 'Mock Tests', icon: BarChart3, view: 'tests' as AppView },
                    { label: 'Performance Tracking', icon: TrendingUp, view: 'revision' as AppView },
                  ] as const
                ).map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <a
                      key={feature.label}
                      href={buildAppPath(feature.view)}
                      onClick={(e) => handleAnchorNavigate(e, feature.view)}
                      className="flex items-center gap-2.5 text-left rounded-lg px-2.5 py-2 hover:bg-white/10 transition-colors cursor-pointer group"
                    >
                      <Icon className="w-5 h-5 text-[#DFC487] shrink-0" strokeWidth={1.75} />
                      <span className="text-[13px] font-medium text-white/95 leading-snug">
                        {feature.label}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="shrink-0">
                <a
                  href={buildAppPath('aiapget')}
                  onClick={(e) => handleAnchorNavigate(e, 'aiapget')}
                  className="w-full xl:w-auto h-[44px] px-7 rounded-full bg-[#DFC487] hover:bg-[#C5A45D] text-[#103D30] text-[14px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                >
                  Start Now
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS — Answer-First GEO & E-E-A-T Section (Synced with FAQPage JSON-LD) */}
        <section
          id="faq"
          aria-labelledby="faq-section-heading"
          className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-14 sm:pb-16"
        >
          <div className="text-center mb-8 sm:mb-10">
            <div className="flex items-center justify-center gap-4">
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 md:w-32 bg-gradient-to-r from-transparent via-[#C5A45D]/70 to-[#C5A45D]"
              />
              <h2
                id="faq-section-heading"
                className="font-serif text-[26px] sm:text-[31px] font-bold tracking-[-0.015em] text-[#103D30] dark:text-[#F4F2EC]"
              >
                Frequently Asked Questions
              </h2>
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-20 md:w-32 bg-gradient-to-l from-transparent via-[#C5A45D]/70 to-[#C5A45D]"
              />
            </div>
            <p className="text-[14.5px] sm:text-[15.5px] text-ink-secondary mt-2 max-w-[64ch] mx-auto">
              Clear answers on BHMS NCH CBDC curriculum coverage, solved university PYQ banks, digital notes, and AIAPGET Homoeopathy preparation.
            </p>
          </div>

          <div className="rounded-[16px] bg-white dark:bg-[#11211B] border border-[#C5A45D]/35 dark:border-[#213B32] divide-y divide-[#103D30]/10 dark:divide-white/10 overflow-hidden">
            {HOMEPAGE_SEO_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;
              return (
                <div key={faq.id}>
                  <h3 className="m-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))}
                      className="w-full px-5 sm:px-7 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FBF9F2] dark:hover:bg-[#162B23] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A45D]"
                    >
                      <span className="font-serif text-[16px] sm:text-[17.5px] font-semibold text-[#103D30] dark:text-[#F4F2EC] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-5 h-5 text-[#103D30] dark:text-[#DFC487] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-5 sm:px-7 pb-5 pt-1 text-[14.5px] sm:text-[15px] leading-[1.68] text-[#252A27]/85 dark:text-[#C5D5CD]"
                    >
                      <p className="max-w-[74ch]">{faq.answer}</p>
                      {faq.ctaLabel && faq.ctaView && (
                        <div className="mt-3">
                          <a
                            href={buildAppPath(faq.ctaView)}
                            onClick={(e) => handleAnchorNavigate(e, faq.ctaView!)}
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#103D30] dark:text-[#DFC487] hover:underline underline-offset-4"
                          >
                            <span>{faq.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* VERIFIED LIVE PLATFORM STATISTICS STRIP */}
        <section className="border-t border-[#C5A45D]/25 dark:border-[#1B332B] bg-white dark:bg-[#0D1B16]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x divide-[#103D30]/12 dark:divide-white/10">
              <div className="flex items-center justify-start sm:justify-center gap-3.5 px-3 sm:px-5">
                <span className="w-11 h-11 rounded-xl bg-[#F7F4EA] dark:bg-[#162C24] border border-[#C5A45D]/35 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[24px] sm:text-[26px] font-bold text-[#103D30] dark:text-[#F4F2EC] leading-none tabular-nums">
                    {BHMS_SUBJECTS.length}
                  </p>
                  <p className="text-[12.5px] font-medium text-ink-secondary mt-1">
                    Official NCH Subjects
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-start sm:justify-center gap-3.5 px-3 sm:px-5">
                <span className="w-11 h-11 rounded-xl bg-[#F7F4EA] dark:bg-[#162C24] border border-[#C5A45D]/35 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[24px] sm:text-[26px] font-bold text-[#103D30] dark:text-[#F4F2EC] leading-none tabular-nums">
                    {curriculumNodes.length}
                  </p>
                  <p className="text-[12.5px] font-medium text-ink-secondary mt-1">
                    CBDC Competencies
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-start sm:justify-center gap-3.5 px-3 sm:px-5">
                <span className="w-11 h-11 rounded-xl bg-[#F7F4EA] dark:bg-[#162C24] border border-[#C5A45D]/35 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[24px] sm:text-[26px] font-bold text-[#103D30] dark:text-[#F4F2EC] leading-none tabular-nums">
                    {questions.length}
                  </p>
                  <p className="text-[12.5px] font-medium text-ink-secondary mt-1">
                    Source-Labeled Qs
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-start sm:justify-center gap-3.5 px-3 sm:px-5">
                <span className="w-11 h-11 rounded-xl bg-[#F7F4EA] dark:bg-[#162C24] border border-[#C5A45D]/35 text-[#103D30] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display text-[24px] sm:text-[26px] font-bold text-[#103D30] dark:text-[#F4F2EC] leading-none tabular-nums">
                    {liveStudyModuleCount}
                  </p>
                  <p className="text-[12.5px] font-medium text-ink-secondary mt-1">
                    Notes, Tests &amp; PYQ Sets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* DEEP FOREST-GREEN & CHAMPAGNE GOLD FOOTER */}
      <footer className="bg-[#0B2B22] text-white border-t border-[#C5A45D]/35">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left Brand Identity */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <HeaderBrandLogo onClick={() => navigateTo('home')} />
            </div>

            {/* Center Links + Founded By Credit */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-3">
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-white/85"
              >
                <a
                  href={buildAppPath('cbdc')}
                  onClick={(e) => handleAnchorNavigate(e, 'cbdc')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  BHMS Curriculum
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('university-pyqs')}
                  onClick={(e) => handleAnchorNavigate(e, 'university-pyqs')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  University PYQs
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('final-bhms-pyqs')}
                  onClick={(e) => handleAnchorNavigate(e, 'final-bhms-pyqs')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Final BHMS PYQs
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('aiapget-pyq')}
                  onClick={(e) => handleAnchorNavigate(e, 'aiapget-pyq')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  AIAPGET PYQs
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('founder')}
                  onClick={(e) => handleAnchorNavigate(e, 'founder')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  About Founder
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('contact')}
                  onClick={(e) => handleAnchorNavigate(e, 'contact')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Contact Us
                </a>
                <span aria-hidden="true" className="text-white/25">|</span>
                <a
                  href={buildAppPath('legal')}
                  onClick={(e) => handleAnchorNavigate(e, 'legal')}
                  className="hover:text-[#DFC487] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Policies &amp; Terms
                </a>
              </nav>

              <div className="flex items-center gap-3 w-full max-w-[340px]">
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A45D]/60"
                />
                <a
                  href={buildAppPath('founder')}
                  onClick={(e) => handleAnchorNavigate(e, 'founder')}
                  className="font-serif italic text-[14.5px] text-[#DFC487] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Founded by Dr. Harshika Singh
                </a>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A45D]/60"
                />
              </div>
            </div>

            {/* Right Subtle, Professional Social Connections */}
            <div className="lg:col-span-3 flex items-center justify-center lg:justify-end gap-2.5">
              <a
                href="https://wa.me/919258715490"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp direct chat with Dr. Harshika Singh"
                title="WhatsApp"
                className="w-9 h-9 border border-white/20 hover:border-[#C5A45D] text-white/80 hover:text-[#DFC487] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D]"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/drharshikawellness/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Harshika Singh on Instagram"
                title="Instagram"
                className="w-9 h-9 border border-white/20 hover:border-[#C5A45D] text-white/80 hover:text-[#DFC487] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D]"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/drharshikawellness/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Harshika Singh on Facebook"
                title="Facebook"
                className="w-9 h-9 border border-white/20 hover:border-[#C5A45D] text-white/80 hover:text-[#DFC487] flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D]"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.drharshika.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Dr. Harshika Singh website drharshika.in"
                title="drharshika.in"
                className="h-9 px-3 border border-white/20 hover:border-[#C5A45D] text-white/80 hover:text-[#DFC487] inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D] whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>drharshika.in</span>
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-white/60">
            <p>
              &copy; {new Date().getFullYear()} AYUSH UNIVERSE &middot; An Educational Initiative by
              Dr. Harshika Singh
            </p>
            <p className="font-serif italic text-[#DFC487]/90">
              Building a more accessible and connected future for AYUSH education.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
