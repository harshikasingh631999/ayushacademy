import React, { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  PenSquare,
  Scale,
  Shield,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { AppView, UserProfile } from '../types/academy';
import { BrandMark, ThemeToggleButton } from './ThemeControls';

interface NavGroup {
  label: string;
  items: { view: AppView; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const BASE_NAV_GROUPS: NavGroup[] = [
  {
    label: 'Core Workspace',
    items: [
      { view: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard },
      { view: 'programs', label: 'BHMS Programs', icon: GraduationCap },
      { view: 'cbdc', label: 'CBDC Curriculum', icon: Compass },
      { view: 'notes', label: 'Digital Notes', icon: Library },
    ],
  },
  {
    label: 'Practice & Assessments',
    items: [
      { view: 'mcq', label: 'MCQ Practice Bank', icon: ClipboardCheck },
      { view: 'pyq', label: 'PYQ Bank', icon: FileCheck2 },
      { view: 'tests', label: 'Online Test Engine', icon: FileText },
      { view: 'aiapget', label: 'AIAPGET Prep', icon: BookOpen },
    ],
  },
  {
    label: 'Clinical & Exam Mastery',
    items: [
      { view: 'university-exam', label: 'University Exam Prep', icon: FileText },
      { view: 'practical-viva', label: 'Practical & Viva', icon: Stethoscope },
      { view: 'clinical-cases', label: 'Clinical Cases', icon: Compass },
      { view: 'revision', label: 'Revision Centre', icon: BookMarked },
    ],
  },
  {
    label: 'Planning & Support',
    items: [
      { view: 'planner', label: 'Academic Planner', icon: CalendarDays },
      { view: 'doubts', label: 'Doubt Support', icon: HelpCircle },
      { view: 'ai-assistant', label: 'AI Study Assistant', icon: Sparkles },
      { view: 'faculty-directory', label: 'Faculty & Info', icon: Users },
    ],
  },
];

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Home',
  dashboard: 'Student Dashboard',
  programs: 'BHMS Academic Programs',
  cbdc: 'NCH CBDC Curriculum Explorer',
  notes: 'Digital Notes Library',
  mcq: 'MCQ Practice Bank',
  pyq: 'Previous Year Question Bank',
  tests: 'Online CBT Test Engine',
  'university-exam': 'University Exam Preparation',
  'practical-viva': 'Practical & Viva Preparation',
  'clinical-cases': 'Clinical Case Learning',
  aiapget: 'AIAPGET Homoeopathy Preparation',
  revision: 'Revision Centre',
  planner: 'Academic Planner',
  doubts: 'Doubt Support & Error Reports',
  'ai-assistant': 'Grounded AI Study Assistant',
  'faculty-directory': 'Faculty Editorial Panels',
  'faculty-studio': 'Faculty Authoring Studio',
  admin: 'Admin Governance Console',
  about: 'About AYUSH Universe',
  contact: 'Contact & Support',
  legal: 'Legal, Privacy & Refund Policy',
};

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isFacultyOrAdmin,
    authLoading,
    activeView,
    setActiveView,
    streams,
    activeStreamId,
    setActiveStreamId,
    signInWithGoogle,
    signOutUser,
    saveOnboardingProfile,
    toastMessage,
  } = useAcademy();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [onboardingSaving, setOnboardingSaving] = useState(false);
  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [mobile, setMobile] = useState(profile?.mobile || '');
  const [profYear, setProfYear] = useState<UserProfile['profYear']>(profile?.profYear || 'first_prof');
  const [college, setCollege] = useState(profile?.college || '');
  const [session, setSession] = useState(profile?.session || '2026-2027');

  const needsOnboarding = Boolean(firebaseUser && profile && !profile.onboardingCompleted);

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOnboardingSaving(true);
    try {
      await saveOnboardingProfile({
        fullName: fullName.trim() || profile?.fullName || 'BHMS Student',
        mobile,
        profYear,
        college,
        session,
      });
    } finally {
      setOnboardingSaving(false);
    }
  };

  const navigate = (v: AppView) => {
    setActiveView(v);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStreams = streams.filter((s) => s.active);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-surface border-r border-line">
      <div className="px-4 h-16 flex items-center justify-between border-b border-line shrink-0">
        <BrandMark onClick={() => navigate('home')} compact />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 text-ink-secondary hover:text-ink rounded-lg cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Stream Switcher (Multi-AYUSH Isolation) */}
      <div className="px-4 py-3 border-b border-line">
        <label className="block text-[11px] font-mono text-ink-muted mb-1">Active AYUSH Stream</label>
        <select
          value={activeStreamId}
          onChange={(e) => setActiveStreamId(e.target.value)}
          className="w-full bg-subtle border border-line rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink focus:outline-none focus:border-brand"
        >
          {activeStreams.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.code})
            </option>
          ))}
        </select>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {BASE_NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 text-[11px] font-mono text-ink-muted mb-1.5">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.view;
                return (
                  <li key={item.view}>
                    <button
                      type="button"
                      onClick={() => navigate(item.view)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-sm clay-btn-transition cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-lime-accent text-[#1B1A18] font-semibold'
                          : 'text-ink hover:bg-subtle'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {(isFacultyOrAdmin || isAdmin) && (
          <div>
            <p className="px-2.5 text-[11px] font-mono text-ink-muted mb-1.5">Academic Governance</p>
            <ul className="space-y-0.5">
              {isFacultyOrAdmin && (
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('faculty-studio')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-sm clay-btn-transition cursor-pointer whitespace-nowrap ${
                      activeView === 'faculty-studio'
                        ? 'bg-lime-accent text-[#1B1A18] font-semibold'
                        : 'text-ink hover:bg-subtle'
                    }`}
                  >
                    <PenSquare className="w-4 h-4 shrink-0" />
                    <span>Faculty Studio</span>
                  </button>
                </li>
              )}
              {isAdmin && (
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('admin')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-sm clay-btn-transition cursor-pointer whitespace-nowrap ${
                      activeView === 'admin'
                        ? 'bg-lime-accent text-[#1B1A18] font-semibold'
                        : 'text-ink hover:bg-subtle'
                    }`}
                  >
                    <Shield className="w-4 h-4 shrink-0" />
                    <span>Admin Console</span>
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}

        <div>
          <p className="px-2.5 text-[11px] font-mono text-ink-muted mb-1.5">Institution</p>
          <ul className="space-y-0.5">
            <li>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-ink-secondary hover:text-ink hover:bg-subtle cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>Public Home</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-ink-secondary hover:text-ink hover:bg-subtle cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>About &amp; Contact</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('legal')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-ink-secondary hover:text-ink hover:bg-subtle cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 shrink-0" />
                <span>Privacy &amp; Policies</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Account Footer */}
      <div className="p-4 border-t border-line bg-subtle/60">
        {firebaseUser && profile ? (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink truncate">{profile.fullName}</p>
              <p className="text-[11px] font-mono text-ink-secondary truncate">
                {profile.role.replace('_', ' ')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signOutUser()}
              title="Sign Out"
              className="p-2 text-ink-secondary hover:text-ink hover:bg-elevated rounded-lg cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={authLoading}
            onClick={() => void signInWithGoogle()}
            className="w-full py-2.5 px-3 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer"
          >
            {authLoading ? 'Signing In...' : 'Login / Register'}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 sticky top-0 h-screen no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="w-[280px] max-w-[85vw] h-full">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/45"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-[60px] bg-canvas/90 backdrop-blur-md border-b border-line px-4 sm:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-ink hover:bg-subtle rounded-[10px] cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-ink-secondary hidden sm:inline whitespace-nowrap">AYUSH Universe</span>
              <span className="text-ink-muted hidden sm:inline">/</span>
              <h1 className="font-display text-base sm:text-lg font-semibold tracking-[-0.02em] text-ink truncate">
                {VIEW_TITLES[activeView]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggleButton className="w-[38px] h-[38px]" />
            {!firebaseUser ? (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void signInWithGoogle()}
                className="h-[39px] px-4 text-xs font-medium text-white bg-[#000000] hover:bg-[#282C35] dark:bg-lime-accent dark:text-[#1B1A18] dark:hover:bg-lime-deep rounded-[12px] clay-btn-transition whitespace-nowrap cursor-pointer"
              >
                {authLoading ? 'Signing In...' : 'Login / Register'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('tests')}
                className="h-[39px] px-4 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] clay-btn-transition whitespace-nowrap cursor-pointer"
              >
                Start Timed Test
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-8 py-8 print-container">
          {children}
        </main>
      </div>

      {/* First-Time Student Academic Onboarding Modal */}
      {needsOnboarding && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4 no-print">
          <div className="bg-surface border border-line rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl">
            <p className="text-xs font-mono font-medium text-brand-ink mb-1">Student Registration</p>
            <h2 className="font-display text-2xl font-bold text-ink mb-2">
              Complete your BHMS Academic Profile
            </h2>
            <p className="text-sm text-ink-secondary mb-6">
              Your details remain strictly private and tailor your syllabus tracker and study dashboard.
            </p>
            <form onSubmit={handleOnboardingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Dr. / Student Full Name"
                  className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Professional Year / Track</label>
                  <select
                    value={profYear}
                    onChange={(e) => setProfYear(e.target.value as UserProfile['profYear'])}
                    className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                  >
                    <option value="first_prof">First Professional BHMS</option>
                    <option value="second_prof">Second Professional BHMS</option>
                    <option value="third_prof">Third Professional BHMS</option>
                    <option value="final_prof">Final Professional BHMS</option>
                    <option value="aiapget">AIAPGET Homoeopathy Aspirant</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Homoeopathic Medical College</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Institution Name"
                    className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Academic Session</label>
                  <input
                    type="text"
                    value={session}
                    onChange={(e) => setSession(e.target.value)}
                    placeholder="2026-2027"
                    className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={onboardingSaving}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer"
                >
                  {onboardingSaving ? 'Saving Profile...' : 'Save & Enter Academy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#1B1A18] text-[#FEFDFB] dark:bg-lime-accent dark:text-[#1B1A18] text-xs font-semibold px-4 py-3 rounded-[12px] border border-line no-print"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
