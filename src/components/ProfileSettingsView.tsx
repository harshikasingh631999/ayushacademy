import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  GraduationCap,
  Save,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  AIAPGET_SUBGOALS,
  AIAPGET_TARGET_YEARS,
  AYUSH_COURSES,
  BHMS_ACADEMIC_STATUS_OPTIONS,
  CURRICULUM_SUBGOALS,
  GENERAL_ACADEMIC_STATUS_OPTIONS,
  calculateProfileCompletion,
  getEffectiveAcademicStatus,
  getEffectiveGoalTrack,
  type AcademicStatusId,
  type AiapgetPreferredMode,
  type AiapgetPrepLevel,
  type AyushCourseId,
  type GoalTrackId,
} from '../types/academy';

export function ProfileSettingsView() {
  const {
    firebaseUser,
    profile,
    openAuthModal,
    authLoading,
    saveOnboardingProfile,
    setManualOnboardingOpen,
    setActiveView,
    testAttempts,
    progressItems,
  } = useAcademy();

  const [fullName, setFullName] = useState<string>(profile?.fullName || '');
  const [mobile, setMobile] = useState<string>(profile?.mobile || '');
  const [course, setCourse] = useState<AyushCourseId>(profile?.course || 'BHMS');
  const [academicStatus, setAcademicStatus] = useState<AcademicStatusId>(
    profile ? getEffectiveAcademicStatus(profile) : 'first_prof'
  );
  const [college, setCollege] = useState<string>(profile?.college || '');
  const [admissionYear, setAdmissionYear] = useState<string>(profile?.admissionYear || '');
  const [session, setSession] = useState<string>(profile?.session || '2026-2027');
  const [expectedCompletionYear, setExpectedCompletionYear] = useState<string>(
    profile?.expectedCompletionYear || ''
  );
  const [goalTrack, setGoalTrack] = useState<GoalTrackId>(
    profile ? getEffectiveGoalTrack(profile) : 'curriculum_only'
  );
  const [learningGoals, setLearningGoals] = useState<string[]>(profile?.learningGoals || []);
  const [aiapgetTargetYear, setAiapgetTargetYear] = useState<string>(
    profile?.aiapgetTargetYear || '2026'
  );
  const [aiapgetPrepLevel, setAiapgetPrepLevel] = useState<AiapgetPrepLevel>(
    profile?.aiapgetPrepLevel || 'beginner'
  );
  const [aiapgetPreferredMode, setAiapgetPreferredMode] = useState<AiapgetPreferredMode>(
    profile?.aiapgetPreferredMode || 'both'
  );
  const [saving, setSaving] = useState(false);

  const isAiapgetActive = goalTrack === 'aiapget_only' || goalTrack === 'both';

  const completion = useMemo(
    () =>
      calculateProfileCompletion({
        fullName,
        course,
        academicStatus,
        college,
        admissionYear,
        session,
        expectedCompletionYear,
        goalTrack,
        learningGoals: learningGoals.length > 0 ? learningGoals : [goalTrack],
        aiapgetTargetYear: isAiapgetActive ? aiapgetTargetYear : '',
        aiapgetPrepLevel: isAiapgetActive ? aiapgetPrepLevel : '',
        aiapgetPreferredMode: isAiapgetActive ? aiapgetPreferredMode : '',
      }),
    [
      fullName,
      course,
      academicStatus,
      college,
      admissionYear,
      session,
      expectedCompletionYear,
      goalTrack,
      learningGoals,
      isAiapgetActive,
      aiapgetTargetYear,
      aiapgetPrepLevel,
      aiapgetPreferredMode,
    ]
  );

  if (!firebaseUser || !profile) {
    return (
      <div className="bg-surface border border-line rounded-[20px] p-8 text-center max-w-xl mx-auto space-y-4">
        <UserCheck className="w-8 h-8 text-brand-ink mx-auto" />
        <h2 className="font-display text-2xl font-bold text-ink">Sign in to Manage Profile Settings</h2>
        <p className="text-sm text-ink-secondary">
          Your academic status, course, learning goals, and AIAPGET target are stored privately in your account.
        </p>
        <button
          type="button"
          disabled={authLoading}
          onClick={() => openAuthModal('login', { stayOnCurrentView: true })}
          className="px-5 py-2.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer"
        >
          {authLoading ? 'Signing In...' : 'Login / Register'}
        </button>
      </div>
    );
  }

  const statusOptions =
    course === 'BHMS' ? BHMS_ACADEMIC_STATUS_OPTIONS : GENERAL_ACADEMIC_STATUS_OPTIONS;

  const handleCourseChange = (nextCourse: AyushCourseId) => {
    setCourse(nextCourse);
    if (
      nextCourse !== 'BHMS' &&
      ['first_prof', 'second_prof', 'third_prof', 'final_prof'].includes(academicStatus)
    ) {
      setAcademicStatus('other');
    }
  };

  const toggleSubGoal = (id: string) => {
    setLearningGoals((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveOnboardingProfile(
        {
          fullName: fullName.trim() || profile.fullName,
          mobile: mobile.trim(),
          course,
          academicStatus,
          college: college.trim(),
          admissionYear: admissionYear.trim(),
          session: session.trim() || '2026-2027',
          expectedCompletionYear: expectedCompletionYear.trim(),
          goalTrack,
          learningGoals: learningGoals.length > 0 ? learningGoals : [goalTrack],
          aiapgetTargetYear: isAiapgetActive ? aiapgetTargetYear : '',
          aiapgetPrepLevel: isAiapgetActive ? aiapgetPrepLevel : '',
          aiapgetPreferredMode: isAiapgetActive ? aiapgetPreferredMode : '',
        },
        {
          toastLabel:
            'Profile saved. Your curriculum access and dashboard are updated with all previous progress preserved.',
        }
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-subtle text-ink placeholder:text-ink-muted border border-line rounded-[12px] focus:outline-none focus:border-ink';

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header + Completion Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
            Personalised Learning Profile · Private Account Settings
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">My Profile</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setManualOnboardingOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-ink bg-surface border border-line hover:border-ink/40 rounded-[12px] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-ink" />
            Re-run Onboarding Wizard
          </button>
          <button
            type="button"
            onClick={() => setActiveView('dashboard')}
            className="px-4 py-2 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer"
          >
            View Personalised Dashboard
          </button>
        </div>
      </div>

      {/* Completion Indicator + History Preservation Safeguard */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7 bg-surface border border-line rounded-[16px] p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-ink">Profile Completion Indicator</span>
            <span className="font-mono font-bold text-ink tabular-nums">
              {completion.pct}% ({completion.completedFields}/{completion.totalFields})
            </span>
          </div>
          <div className="h-2.5 w-full bg-subtle rounded-full overflow-hidden">
            <div
              className="h-full bg-[#1B1A18] dark:bg-lime-accent rounded-full transition-all"
              style={{ width: `${completion.pct}%` }}
            />
          </div>
          <p className="text-[11px] text-ink-secondary">
            {completion.missingLabels.length === 0
              ? 'All core and optional academic profile fields are complete.'
              : `Optional fields to reach 100%: ${completion.missingLabels.join(', ')}.`}
          </p>
        </div>

        <div className="md:col-span-5 bg-subtle/70 border border-line rounded-[16px] p-5 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-ink-secondary leading-relaxed">
            <p className="font-semibold text-ink mb-0.5">Progress Safely Preserved</p>
            Changing your academic year, internship status, or goals updates your dashboard immediately without
            deleting your <strong className="text-ink">{testAttempts.length} test attempts</strong> or{' '}
            <strong className="text-ink">{progressItems.length} saved progress records</strong>.
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Course & Current Academic Status */}
        <div className="bg-surface border border-line rounded-[18px] p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <GraduationCap className="w-4 h-4 text-brand-ink" />
            <h3 className="font-display text-lg font-bold text-ink">Course &amp; Current Academic Status</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
            {AYUSH_COURSES.map((c) => {
              const active = course === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleCourseChange(c.id)}
                  className={`py-2.5 px-3 rounded-[12px] border text-center cursor-pointer transition-colors ${
                    active
                      ? 'bg-lime-accent text-[#1B1A18] border-lime-deep font-bold'
                      : 'bg-subtle text-ink border-line hover:border-ink/40 font-medium'
                  }`}
                >
                  <span className="block text-sm font-display">{c.name}</span>
                  <span className="block text-[10px] font-mono opacity-80">
                    {c.curriculumReady ? 'Active' : 'Soon'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-ink">
              Current Academic Status ({course})
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {statusOptions.map((opt) => {
                const active = academicStatus === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAcademicStatus(opt.id)}
                    className={`text-left p-3 rounded-[12px] border cursor-pointer transition-colors ${
                      active
                        ? 'bg-lime-accent/35 dark:bg-lime-accent/20 border-[#1B1A18] dark:border-lime-accent'
                        : 'bg-subtle/60 border-line hover:border-ink/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink">{opt.label}</span>
                      {active && <CheckCircle2 className="w-3.5 h-3.5 text-[#1B1A18] dark:text-lime-accent" />}
                    </div>
                    <p className="text-[11px] text-ink-secondary mt-0.5 line-clamp-2">{opt.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 2: Learning Goals & AIAPGET Target */}
        <div className="bg-surface border border-line rounded-[18px] p-6 space-y-5">
          <div className="border-b border-line pb-3">
            <h3 className="font-display text-lg font-bold text-ink">Learning Goals &amp; AIAPGET Target</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {(
              [
                { id: 'curriculum_only' as const, label: 'BHMS Curriculum Only' },
                { id: 'aiapget_only' as const, label: 'AIAPGET Preparation Only' },
                { id: 'both' as const, label: 'Both BHMS + AIAPGET' },
                { id: 'other' as const, label: 'Other Preparation' },
              ] as const
            ).map((t) => {
              const active = goalTrack === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setGoalTrack(t.id)}
                  className={`py-3 px-3.5 rounded-[12px] border text-xs font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1B1A18] text-white border-[#1B1A18] dark:bg-lime-accent dark:text-[#1B1A18] dark:border-lime-deep'
                      : 'bg-subtle text-ink border-line hover:border-ink/40'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {(goalTrack === 'curriculum_only' || goalTrack === 'both') && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-ink">BHMS Curriculum Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {CURRICULUM_SUBGOALS.map((sg) => {
                  const active = learningGoals.includes(sg.id);
                  return (
                    <button
                      key={sg.id}
                      type="button"
                      onClick={() => toggleSubGoal(sg.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border text-xs cursor-pointer ${
                        active
                          ? 'bg-lime-accent text-[#1B1A18] border-lime-deep font-semibold'
                          : 'bg-subtle text-ink-secondary border-line hover:text-ink'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" />}
                      {sg.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {isAiapgetActive && (
            <div className="space-y-4 pt-2 border-t border-line">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-ink">AIAPGET Preparation Focus Areas</p>
                <div className="flex flex-wrap gap-2">
                  {AIAPGET_SUBGOALS.map((sg) => {
                    const active = learningGoals.includes(sg.id);
                    return (
                      <button
                        key={sg.id}
                        type="button"
                        onClick={() => toggleSubGoal(sg.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border text-xs cursor-pointer ${
                          active
                            ? 'bg-lime-accent text-[#1B1A18] border-lime-deep font-semibold'
                            : 'bg-subtle text-ink-secondary border-line hover:text-ink'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {sg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Target AIAPGET Year</label>
                  <select
                    value={aiapgetTargetYear}
                    onChange={(e) => setAiapgetTargetYear(e.target.value)}
                    className={`${inputClass} font-mono`}
                  >
                    {AIAPGET_TARGET_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        AIAPGET {yr}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Preparation Level</label>
                  <select
                    value={aiapgetPrepLevel}
                    onChange={(e) => setAiapgetPrepLevel(e.target.value as AiapgetPrepLevel)}
                    className={inputClass}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Preferred Preparation</label>
                  <select
                    value={aiapgetPreferredMode}
                    onChange={(e) => setAiapgetPreferredMode(e.target.value as AiapgetPreferredMode)}
                    className={inputClass}
                  >
                    <option value="subject_wise">Subject-wise</option>
                    <option value="full_syllabus">Full syllabus</option>
                    <option value="both">Both</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 3: Personal & College Details */}
        <div className="bg-surface border border-line rounded-[18px] p-6 space-y-4">
          <div className="border-b border-line pb-3">
            <h3 className="font-display text-lg font-bold text-ink">Academic &amp; Institution Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Full Name</label>
              <input
                required
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Mobile Number (Optional)</label>
              <input
                type="tel"
                maxLength={20}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-ink mb-1">
                College / University (Optional)
              </label>
              <input
                type="text"
                maxLength={160}
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="Institution / University Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Admission Year (Optional)</label>
              <input
                type="text"
                maxLength={10}
                value={admissionYear}
                onChange={(e) => setAdmissionYear(e.target.value)}
                placeholder="e.g., 2023"
                className={`${inputClass} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Current Academic Session (Optional)
              </label>
              <input
                type="text"
                maxLength={30}
                value={session}
                onChange={(e) => setSession(e.target.value)}
                placeholder="2026-2027"
                className={`${inputClass} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Expected Completion Year (Optional)
              </label>
              <input
                type="text"
                maxLength={10}
                value={expectedCompletionYear}
                onChange={(e) => setExpectedCompletionYear(e.target.value)}
                placeholder="e.g., 2028"
                className={`${inputClass} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Registered Email (Read-only)</label>
              <input
                disabled
                type="email"
                value={profile.email}
                className={`${inputClass} opacity-65 cursor-not-allowed`}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] clay-btn-transition cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving Changes...' : 'Save Profile & Update Dashboard'}
          </button>
        </div>
      </form>
    </div>
  );
}
