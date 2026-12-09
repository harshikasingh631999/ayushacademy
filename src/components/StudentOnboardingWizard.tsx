import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Check,
  GraduationCap,
  Layers,
  Lightbulb,
  Target,
  Users,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  AIAPGET_TARGET_YEARS,
  getEffectiveAcademicStatus,
  getEffectiveGoalTrack,
  type AcademicStatusId,
  type AyushCourseId,
  type GoalTrackId,
} from '../types/academy';

interface StudentOnboardingWizardProps {
  canDismiss?: boolean;
  onClose?: () => void;
}

const STEP_ITEMS = [
  { num: 1, label: 'Course' },
  { num: 2, label: 'Academic Status' },
  { num: 3, label: 'Learning Goal' },
  { num: 4, label: 'Additional Details' },
  { num: 5, label: 'Done' },
] as const;

const BHMS_STATUS_OPTIONS: Array<{ id: AcademicStatusId; label: string }> = [
  { id: 'first_prof', label: '1st Professional' },
  { id: 'second_prof', label: '2nd Professional' },
  { id: 'third_prof', label: '3rd Professional' },
  { id: 'final_prof', label: 'Final Professional' },
  { id: 'intern', label: 'Intern' },
  { id: 'passout', label: 'Passout / Graduate' },
];

const GENERAL_STATUS_OPTIONS: Array<{ id: AcademicStatusId; label: string }> = [
  { id: 'other', label: 'Undergraduate Student' },
  { id: 'intern', label: 'Intern' },
  { id: 'passout', label: 'Passout / Graduate' },
];

const PURPOSE_CARDS: Array<{
  id: 'curriculum_only' | 'aiapget_only' | 'both';
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'curriculum_only',
    title: 'BHMS Curriculum',
    subtitle: 'CBDC syllabus, notes & university exams',
    icon: BookOpen,
  },
  {
    id: 'aiapget_only',
    title: 'AIAPGET Preparation',
    subtitle: 'Previous year papers, MCQs & mock tests',
    icon: Target,
  },
  {
    id: 'both',
    title: 'Both',
    subtitle: 'College curriculum & AIAPGET together',
    icon: Layers,
  },
];

const ADMISSION_YEAR_OPTIONS = [
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
  '2017',
  '2016',
  '2015',
];

const JOURNEY_HIGHLIGHTS = [
  'Personalised study material',
  'AIAPGET preparation',
  'Previous year papers',
  'MCQ & Mock Tests',
  'Track your progress',
] as const;

function getDefaultGoalsForTrack(track: GoalTrackId): string[] {
  if (track === 'curriculum_only') {
    return ['cbdc_curriculum', 'competency_learning', 'subject_notes', 'university_pyqs'];
  }
  if (track === 'aiapget_only') {
    return ['aiapget_pyqs', 'aiapget_mcqs', 'aiapget_mocks', 'aiapget_explanations', 'aiapget_revision'];
  }
  if (track === 'both') {
    return [
      'cbdc_curriculum',
      'subject_notes',
      'university_pyqs',
      'aiapget_pyqs',
      'aiapget_mcqs',
      'aiapget_mocks',
    ];
  }
  return ['other_academic'];
}

function CourseIcon({ id }: { id: AyushCourseId }) {
  switch (id) {
    case 'BHMS':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          {/* Mortar & Pestle with Green Botanical Leaves */}
          <path d="M31 11L25 22" stroke="#9B7A57" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M22 22C18 19 15 15 16 10C21 11 24 15 23 22" fill="#6BB35A" />
          <path d="M23 22C25 16 29 13 34 14C33 19 29 22 23 22Z" fill="#46964B" />
          <path
            d="M11 23H37C36.6 31.2 31.8 36.2 24 36.2C16.2 36.2 11.4 31.2 11 23Z"
            fill="#8D6E4E"
          />
          <rect x="9.5" y="21" width="29" height="4" rx="2" fill="#A68562" />
          <path d="M18 36.2H30L28.5 39.2H19.5L18 36.2Z" fill="#73573C" />
        </svg>
      );
    case 'BAMS':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M24 39V18" stroke="#4D8E49" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 27C15 26 11 20 12 13C19 14 23 19 24 27Z" fill="#82BE5B" />
          <path d="M24 25C25 17 29 12 36 12C37 19 32 25 24 25Z" fill="#5CA34E" />
          <path d="M24 20C21 15 21 10 24 7C27 10 27 15 24 20Z" fill="#73B353" />
        </svg>
      );
    case 'BUMS':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M24 10V39" stroke="#364A5B" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="9.5" r="2.5" fill="#364A5B" />
          <path
            d="M12 15C16 14 20 15.5 24 18C28 15.5 32 14 36 15C33 18.5 28.5 20 24 19.5C19.5 20 15 18.5 12 15Z"
            fill="#475D70"
          />
          <path
            d="M19 22C24 24 29 26 24 29C19 32 24 34 28 35"
            stroke="#364A5B"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M29 22C24 24 19 26 24 29C29 32 24 34 20 35"
            stroke="#5D7487"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'BSMS':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <path d="M24 26C19 22 17 16 19 11C23 13 26 18 25 25" fill="#5CB370" />
          <path d="M25 25C27 18 31 14 36 15C35 20 31 24 25 25Z" fill="#2A8C62" />
          <path
            d="M12 24C12 31.8 17.2 37 24 37C30.8 37 36 31.8 36 24H12Z"
            fill="#1D7A57"
          />
          <path d="M17 37.5H31" stroke="#145D41" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'BNYS':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="24" cy="13.5" r="4" fill="#3B4D5E" />
          <path
            d="M24 19.5C20 19.5 17.5 23 16 26.5L13 29.5C15.5 30.5 18 29.5 20 27.5V31.5H28V27.5C30 29.5 32.5 30.5 35 29.5L32 26.5C30.5 23 28 19.5 24 19.5Z"
            fill="#3B4D5E"
          />
          <path
            d="M14 34.5C17 31.5 21 31.5 24 34C27 31.5 31 31.5 34 34.5C31.5 37 28 37.5 24 36.8C20 37.5 16.5 37 14 34.5Z"
            fill="#3B4D5E"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <circle cx="14" cy="24" r="3" fill="#465A69" />
          <circle cx="24" cy="24" r="3" fill="#465A69" />
          <circle cx="34" cy="24" r="3" fill="#465A69" />
        </svg>
      );
  }
}

function StudentJourneyIllustration() {
  return (
    <svg
      viewBox="0 0 260 190"
      className="w-full max-w-[235px] mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Soft Botanical Leaves Backdrop */}
      <ellipse cx="132" cy="166" rx="108" ry="16" fill="#D5EBDD" />
      <path d="M58 152C44 128 48 96 68 80C76 105 74 134 62 154" fill="#9BD2AE" opacity="0.65" />
      <path d="M38 148C26 132 26 112 38 100C49 114 50 134 42 150" fill="#B5DFC4" opacity="0.8" />
      <path d="M210 148C226 126 226 98 208 82C196 102 195 130 206 150" fill="#A4D7B6" opacity="0.65" />
      <path d="M192 92C202 74 218 66 232 68C224 85 208 95 192 92Z" fill="#82C49A" opacity="0.55" />

      {/* Student Hair Back */}
      <path
        d="M158 38C182 38 197 56 196 86C195 104 206 114 210 128C194 134 176 128 172 112L158 84V38Z"
        fill="#3A2D2B"
      />

      {/* White Doctor / BHMS Coat Shoulders */}
      <path
        d="M98 156C101 124 120 105 152 105C180 105 198 122 204 156H98Z"
        fill="#FFFFFF"
        stroke="#274137"
        strokeWidth="2"
      />
      {/* Mint Scrub Collar */}
      <path d="M135 105L151 127L167 105H135Z" fill="#D4EDE0" />
      <path d="M133 106L146 132M169 106L156 132" stroke="#274137" strokeWidth="1.8" strokeLinecap="round" />

      {/* Stethoscope */}
      <path
        d="M134 109C126 123 128 139 140 144C152 148 164 139 167 124"
        stroke="#2F4A40"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="141" cy="144" r="5" fill="#9BB6AB" stroke="#274137" strokeWidth="1.8" />

      {/* Neck & Head */}
      <rect x="144" y="88" width="14" height="19" rx="7" fill="#F6CDB0" />
      <ellipse cx="149" cy="68" rx="22" ry="25" fill="#FBD8BE" stroke="#3A2D2B" strokeWidth="1.8" />
      {/* Front Hair */}
      <path
        d="M127 65C126 45 140 34 158 36C171 38 177 50 174 66C166 54 156 50 142 52C134 53 129 59 127 65Z"
        fill="#3A2D2B"
      />
      {/* Friendly Facial Features */}
      <circle cx="140" cy="68" r="2.2" fill="#2A2422" />
      <circle cx="154" cy="68" r="2.2" fill="#2A2422" />
      <path d="M142 78C145 81 150 81 153 78" stroke="#A16552" strokeWidth="1.8" strokeLinecap="round" />

      {/* Arms Typing */}
      <path
        d="M107 146C116 144 128 144 139 149"
        stroke="#F6CDB0"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M180 144C166 145 154 146 143 150"
        stroke="#F6CDB0"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Laptop */}
      <path
        d="M46 105L92 115L103 158H58L46 105Z"
        fill="#536661"
        stroke="#274137"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M52 111L88 119L97 154H62L52 111Z"
        fill="#697D77"
      />
      <path
        d="M94 157H155C157 157 159 162 154 162H92L94 157Z"
        fill="#445752"
        stroke="#274137"
        strokeWidth="1.6"
      />

      {/* Stacked Textbooks */}
      <rect
        x="160"
        y="153"
        width="64"
        height="11"
        rx="2.5"
        fill="#227A58"
        stroke="#174D38"
        strokeWidth="1.5"
      />
      <rect x="166" y="156" width="52" height="5" rx="1" fill="#E6F4EC" />
      <rect
        x="165"
        y="142"
        width="56"
        height="11"
        rx="2.5"
        fill="#6BB28B"
        stroke="#255A42"
        strokeWidth="1.5"
      />
      <rect x="171" y="145" width="44" height="5" rx="1" fill="#F2F9F4" />
    </svg>
  );
}

export function StudentOnboardingWizard({
  canDismiss = false,
  onClose,
}: StudentOnboardingWizardProps) {
  const { firebaseUser, profile, saveOnboardingProfile, setActiveView } = useAcademy();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [saving, setSaving] = useState(false);

  // Step 1: Course
  const [course, setCourse] = useState<AyushCourseId>(profile?.course || 'BHMS');

  // Step 2: Academic Status
  const initialStatus = profile ? getEffectiveAcademicStatus(profile) : 'first_prof';
  const [academicStatus, setAcademicStatus] = useState<AcademicStatusId>(
    (profile?.course || 'BHMS') === 'BHMS' && initialStatus === 'other'
      ? 'first_prof'
      : initialStatus
  );

  // Step 3: Learning Goal (3 focused large cards)
  const initialTrack = profile ? getEffectiveGoalTrack(profile) : 'curriculum_only';
  const [goalTrack, setGoalTrack] = useState<'curriculum_only' | 'aiapget_only' | 'both'>(
    initialTrack === 'other' ? 'curriculum_only' : initialTrack
  );

  // Step 4: Additional Details (optional)
  const [college, setCollege] = useState<string>(profile?.college || '');
  const [admissionYear, setAdmissionYear] = useState<string>(profile?.admissionYear || '');
  const [aiapgetTargetYear, setAiapgetTargetYear] = useState<string>(
    profile?.aiapgetTargetYear || ''
  );

  const isAiapgetSelected = goalTrack === 'aiapget_only' || goalTrack === 'both';
  const statusOptions = course === 'BHMS' ? BHMS_STATUS_OPTIONS : GENERAL_STATUS_OPTIONS;

  const handleCourseSelect = (nextCourse: AyushCourseId) => {
    setCourse(nextCourse);
    if (nextCourse !== 'BHMS') {
      if (['first_prof', 'second_prof', 'third_prof', 'final_prof'].includes(academicStatus)) {
        setAcademicStatus('other');
      }
    } else if (academicStatus === 'other') {
      setAcademicStatus('first_prof');
    }
  };

  const handleStatusSelect = (nextStatus: AcademicStatusId) => {
    setAcademicStatus(nextStatus);
    if (nextStatus === 'passout') {
      setGoalTrack('aiapget_only');
    } else if (nextStatus === 'intern') {
      setGoalTrack('both');
    }
  };

  const persistProfile = async (skipOptionalDetails: boolean) => {
    setSaving(true);
    try {
      const preservedFullName =
        profile?.fullName?.trim() || firebaseUser?.displayName?.trim() || 'AYUSH Student';

      const finalCollege = skipOptionalDetails ? profile?.college || '' : college.trim();
      const finalAdmissionYear = skipOptionalDetails
        ? profile?.admissionYear || ''
        : admissionYear.trim();
      const finalTargetYear = !isAiapgetSelected
        ? ''
        : skipOptionalDetails
          ? profile?.aiapgetTargetYear || ''
          : aiapgetTargetYear.trim();

      const existingGoalsMatchTrack =
        profile?.goalTrack === goalTrack &&
        Array.isArray(profile?.learningGoals) &&
        profile.learningGoals.length > 0;

      await saveOnboardingProfile(
        {
          fullName: preservedFullName,
          mobile: profile?.mobile || '',
          course,
          academicStatus,
          college: finalCollege,
          admissionYear: finalAdmissionYear,
          session: profile?.session || '2026-2027',
          expectedCompletionYear: profile?.expectedCompletionYear || '',
          goalTrack,
          learningGoals: existingGoalsMatchTrack
            ? profile.learningGoals!
            : getDefaultGoalsForTrack(goalTrack),
          aiapgetTargetYear: finalTargetYear,
          aiapgetPrepLevel: isAiapgetSelected ? profile?.aiapgetPrepLevel || '' : '',
          aiapgetPreferredMode: isAiapgetSelected ? profile?.aiapgetPreferredMode || '' : '',
        },
        { toastLabel: 'Welcome to AYUSH Universe! Your personalised dashboard is ready.' }
      );
      setActiveView('dashboard');
      if (onClose) onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
    } else {
      void persistProfile(false);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const courses: AyushCourseId[] = ['BHMS', 'BAMS', 'BUMS', 'BSMS', 'BNYS', 'Other'];

  return (
    <section
      aria-labelledby="onboarding-welcome-title"
      className="bg-white dark:bg-[#13201B] border border-[#DFECE4] dark:border-[#21362D] rounded-[24px] shadow-[0_14px_38px_-14px_rgba(16,74,54,0.09)] dark:shadow-[0_18px_44px_-14px_rgba(0,0,0,0.45)] p-5 sm:p-8"
    >
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_286px] gap-7 items-stretch">
        {/* LEFT COLUMN: 4-STEP ONBOARDING WIZARD */}
        <div className="flex flex-col justify-between min-w-0">
          <div>
            {/* Welcome Heading Row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span
                  className="w-10 h-10 rounded-2xl bg-[#FFF6DF] dark:bg-[#2A2618] border border-[#F3E2B3] dark:border-[#423A20] flex items-center justify-center shrink-0 mt-0.5 text-xl select-none"
                  aria-hidden="true"
                >
                  👋
                </span>
                <div>
                  <h2
                    id="onboarding-welcome-title"
                    className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0]"
                  >
                    Welcome to AYUSH Universe!
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#557065] dark:text-[#98B4A7] mt-0.5">
                    Let&apos;s personalise your learning experience
                  </p>
                </div>
              </div>

              {canDismiss && onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl bg-[#F4F8F5] dark:bg-[#1A2A23] border border-[#DFECE4] dark:border-[#253B32] text-[#4E6C5F] dark:text-[#98B4A7] hover:text-[#112A22] dark:hover:text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  aria-label="Close onboarding wizard"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Horizontal Numbered Circular Stepper (Matches Reference Mockup) */}
            <div className="mt-7 mb-8">
              <div className="relative flex items-start justify-between">
                {STEP_ITEMS.map((item, idx) => {
                  const isCompleted = item.num < step;
                  const isCurrent = item.num === step;
                  const isLast = idx === STEP_ITEMS.length - 1;
                  const connectorFilled = item.num < step;

                  return (
                    <div
                      key={item.num}
                      className="relative flex-1 flex flex-col items-center text-center"
                    >
                      {/* Connector Line to Next Circle */}
                      {!isLast && (
                        <div
                          className={`absolute top-4 left-[calc(50%+18px)] right-[calc(-50%+18px)] h-[2px] transition-colors duration-300 ${
                            connectorFilled
                              ? 'bg-[#167B56] dark:bg-[#34D399]'
                              : 'bg-[#DCE8E0] dark:bg-[#243930]'
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {/* Step Circle */}
                      <button
                        type="button"
                        disabled={item.num > step || item.num === 5}
                        onClick={() => {
                          if (item.num < step && item.num >= 1 && item.num <= 4) {
                            setStep(item.num as 1 | 2 | 3 | 4);
                          }
                        }}
                        className={`relative z-10 w-8 h-8 rounded-full text-xs font-bold tabular-nums flex items-center justify-center transition-all duration-200 ${
                          isCurrent || isCompleted
                            ? 'bg-[#167B56] dark:bg-[#34D399] text-white dark:text-[#0D1612] shadow-[0_3px_10px_-2px_rgba(22,123,86,0.4)]'
                            : 'bg-[#EEF4F0] dark:bg-[#1C2D26] text-[#5B7569] dark:text-[#84A395] border border-[#D4E3D9] dark:border-[#2B4339]'
                        } ${item.num < step ? 'cursor-pointer' : 'cursor-default'}`}
                        aria-current={isCurrent ? 'step' : undefined}
                      >
                        {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : item.num}
                      </button>

                      {/* Label */}
                      <span
                        className={`mt-2 text-[11px] sm:text-xs leading-tight px-1 ${
                          isCurrent
                            ? 'font-semibold text-[#112A22] dark:text-[#ECF5F0]'
                            : isCompleted
                              ? 'font-medium text-[#167B56] dark:text-[#6EE7B7]'
                              : 'font-medium text-[#6B8478] dark:text-[#789688]'
                        }`}
                      >
                        <span className="hidden sm:inline">{item.label}</span>
                        <span className="sm:hidden">{item.label.split(' ')[0]}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTIVE STEP CONTENT — ONE STEP AT A TIME */}
            <div className="min-h-[250px] flex flex-col justify-center">
              {/* STEP 1: SELECT YOUR COURSE */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#EAF5EE] dark:bg-[#1A3329] text-[#146C4B] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0]">
                        1. Select Your Course
                      </h3>
                      <p className="text-xs sm:text-sm text-[#587267] dark:text-[#98B4A7]">
                        Choose your AYUSH course
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {courses.map((courseId) => {
                      const selected = course === courseId;
                      return (
                        <button
                          key={courseId}
                          type="button"
                          onClick={() => handleCourseSelect(courseId)}
                          aria-pressed={selected}
                          className={`relative flex sm:flex-col items-center sm:justify-center gap-3.5 sm:gap-2.5 px-4 py-4 sm:py-5 rounded-2xl border-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167B56] ${
                            selected
                              ? 'bg-[#ECF7F1] dark:bg-[#19352A] border-[#167B56] dark:border-[#34D399] shadow-[0_6px_18px_-6px_rgba(22,123,86,0.2)]'
                              : 'bg-white dark:bg-[#172620] border-[#E4EFE8] dark:border-[#243930] hover:border-[#A6CEB7] dark:hover:border-[#395D4F] hover:bg-[#F9FCF9] dark:hover:bg-[#1B2C25]'
                          }`}
                        >
                          {selected && (
                            <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#167B56] dark:bg-[#34D399] text-white dark:text-[#0D1612] flex items-center justify-center shadow-xs">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                          )}
                          <CourseIcon id={courseId} />
                          <span className="font-display text-sm font-bold text-[#143026] dark:text-[#ECF5F0]">
                            {courseId}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: YOUR CURRENT ACADEMIC STATUS */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#EAF5EE] dark:bg-[#1A3329] text-[#146C4B] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 mt-0.5">
                      <Users className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0]">
                        2. Your Current Academic Status
                      </h3>
                      <p className="text-xs sm:text-sm text-[#587267] dark:text-[#98B4A7]">
                        Select your current professional year or status
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {statusOptions.map((opt) => {
                      const selected = academicStatus === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleStatusSelect(opt.id)}
                          aria-pressed={selected}
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 text-left transition-all duration-150 cursor-pointer min-h-[54px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167B56] ${
                            selected
                              ? 'bg-[#ECF7F1] dark:bg-[#19352A] border-[#167B56] dark:border-[#34D399] shadow-[0_4px_14px_-6px_rgba(22,123,86,0.22)]'
                              : 'bg-white dark:bg-[#172620] border-[#E4EFE8] dark:border-[#243930] hover:border-[#A6CEB7] dark:hover:border-[#395D4F] hover:bg-[#F9FCF9] dark:hover:bg-[#1B2C25]'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              selected
                                ? 'border-[#167B56] dark:border-[#34D399] bg-[#167B56] dark:bg-[#34D399]'
                                : 'border-[#C5D8CC] dark:border-[#395348] bg-white dark:bg-[#13201B]'
                            }`}
                          >
                            {selected && (
                              <span className="w-2 h-2 rounded-full bg-white dark:bg-[#0D1612]" />
                            )}
                          </span>
                          <span className="text-sm font-semibold text-[#153127] dark:text-[#ECF5F0]">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: LEARNING PURPOSE (ONLY 3 LARGE SELECTABLE CARDS) */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#EAF5EE] dark:bg-[#1A3329] text-[#146C4B] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 mt-0.5">
                      <Target className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0]">
                        3. Learning Purpose
                      </h3>
                      <p className="text-xs sm:text-sm text-[#587267] dark:text-[#98B4A7]">
                        Choose how you want to use AYUSH Universe
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {PURPOSE_CARDS.map((card) => {
                      const Icon = card.icon;
                      const selected = goalTrack === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => setGoalTrack(card.id)}
                          aria-pressed={selected}
                          className={`relative flex flex-col justify-between text-left p-5 rounded-2xl border-2 min-h-[164px] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#167B56] ${
                            selected
                              ? 'bg-[#ECF7F1] dark:bg-[#19352A] border-[#167B56] dark:border-[#34D399] shadow-[0_6px_18px_-6px_rgba(22,123,86,0.2)]'
                              : 'bg-white dark:bg-[#172620] border-[#E4EFE8] dark:border-[#243930] hover:border-[#A6CEB7] dark:hover:border-[#395D4F] hover:bg-[#F9FCF9] dark:hover:bg-[#1B2C25]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                                selected
                                  ? 'bg-[#167B56] text-white dark:bg-[#34D399] dark:text-[#0D1612]'
                                  : 'bg-[#EEF6F1] text-[#167B56] dark:bg-[#20362D] dark:text-[#6EE7B7]'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </span>
                            {selected && (
                              <span className="w-5 h-5 rounded-full bg-[#167B56] dark:bg-[#34D399] text-white dark:text-[#0D1612] flex items-center justify-center">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                            )}
                          </div>

                          <div className="mt-5">
                            <p className="font-display text-[15px] font-bold text-[#143026] dark:text-[#ECF5F0]">
                              {card.title}
                            </p>
                            <p className="text-xs text-[#587267] dark:text-[#98B4A7] mt-1 leading-relaxed">
                              {card.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: ADDITIONAL DETAILS (OPTIONAL + SKIP) */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#EAF5EE] dark:bg-[#1A3329] text-[#146C4B] dark:text-[#6EE7B7] flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0]">
                        4. Additional Details
                      </h3>
                      <p className="text-xs sm:text-sm text-[#587267] dark:text-[#98B4A7]">
                        Optional — you can skip this step and complete it anytime
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="onboarding-college"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#234337] dark:text-[#C4DDD1] mb-1.5"
                      >
                        <Building2 className="w-3.5 h-3.5 text-[#167B56] dark:text-[#6EE7B7]" />
                        College / University (Optional)
                      </label>
                      <input
                        id="onboarding-college"
                        type="text"
                        maxLength={160}
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="e.g., National Institute of Homoeopathy"
                        className="w-full h-11 px-4 text-sm bg-[#F8FBF9] dark:bg-[#172620] text-[#112A22] dark:text-[#ECF5F0] placeholder:text-[#869E92] dark:placeholder:text-[#688477] border border-[#DCEAE0] dark:border-[#243930] rounded-xl focus:outline-none focus:border-[#167B56] dark:focus:border-[#34D399] transition-colors"
                      />
                    </div>

                    <div className={isAiapgetSelected ? '' : 'sm:col-span-2'}>
                      <label
                        htmlFor="onboarding-admission-year"
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#234337] dark:text-[#C4DDD1] mb-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#167B56] dark:text-[#6EE7B7]" />
                        Admission Year (Optional)
                      </label>
                      <select
                        id="onboarding-admission-year"
                        value={admissionYear}
                        onChange={(e) => setAdmissionYear(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-[#F8FBF9] dark:bg-[#172620] text-[#112A22] dark:text-[#ECF5F0] border border-[#DCEAE0] dark:border-[#243930] rounded-xl focus:outline-none focus:border-[#167B56] dark:focus:border-[#34D399] transition-colors tabular-nums"
                      >
                        <option value="">Select admission year</option>
                        {admissionYear && !ADMISSION_YEAR_OPTIONS.includes(admissionYear) && (
                          <option value={admissionYear}>{admissionYear}</option>
                        )}
                        {ADMISSION_YEAR_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>

                    {isAiapgetSelected && (
                      <div>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#234337] dark:text-[#C4DDD1] mb-1.5">
                          <Target className="w-3.5 h-3.5 text-[#167B56] dark:text-[#6EE7B7]" />
                          AIAPGET Target Year
                        </span>
                        <div className="grid grid-cols-5 gap-1.5">
                          {AIAPGET_TARGET_YEARS.map((yr) => {
                            const selected = aiapgetTargetYear === yr;
                            return (
                              <button
                                key={yr}
                                type="button"
                                onClick={() =>
                                  setAiapgetTargetYear((prev) => (prev === yr ? '' : yr))
                                }
                                aria-pressed={selected}
                                className={`h-11 rounded-xl border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#167B56] text-white border-[#167B56] dark:bg-[#34D399] dark:text-[#0D1612] dark:border-[#34D399]'
                                    : 'bg-[#F8FBF9] dark:bg-[#172620] text-[#143026] dark:text-[#ECF5F0] border-[#DCEAE0] dark:border-[#243930] hover:border-[#9CC6B0]'
                                }`}
                              >
                                {yr}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM INFO CALLOUT + PREVIOUS / SKIP / NEXT BUTTONS */}
          <div className="mt-8 pt-5 border-t border-[#EDF4EF] dark:border-[#1E3028] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex-1 flex items-center gap-2.5 bg-[#EBF6EE] dark:bg-[#182B23] border border-[#D1E8D8] dark:border-[#264236] rounded-xl px-4 py-3 text-xs text-[#25473A] dark:text-[#A9C9BA]">
              <Lightbulb className="w-4 h-4 text-[#D99B26] shrink-0" />
              <span>Don&apos;t worry! You can update your profile anytime from My Profile.</span>
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0">
              {step > 1 && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handlePrevious}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#234337] dark:text-[#C4DDD1] bg-white dark:bg-[#172620] border border-[#D8E7DD] dark:border-[#253B32] hover:border-[#9EC4AE] rounded-xl transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Previous
                </button>
              )}

              {step === 4 && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void persistProfile(true)}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#4F6D60] dark:text-[#98B4A7] hover:text-[#112A22] dark:hover:text-white rounded-xl transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  Skip
                </button>
              )}

              <button
                type="button"
                disabled={saving}
                onClick={handleNext}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#167B56] to-[#0E5A3E] hover:from-[#126848] hover:to-[#0B4A32] rounded-xl shadow-[0_6px_16px_-4px_rgba(16,96,67,0.4)] transition-all whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                {step < 4 ? (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : saving ? (
                  'Saving...'
                ) : (
                  <>
                    Finish
                    <Check className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SOFT-SAGE COMPANION PANEL */}
        <aside className="rounded-[20px] bg-gradient-to-b from-[#EFF8F2] to-[#E5F2EA] dark:from-[#172821] dark:to-[#13221C] border border-[#DCECE2] dark:border-[#223930] p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-white dark:bg-[#1E332B] border border-[#D8E9DE] dark:border-[#2B463B] flex items-center justify-center shrink-0">
                <Target className="w-5 h-5 text-[#D93D48]" />
              </span>
              <h3 className="font-display text-base font-bold leading-snug text-[#112A22] dark:text-[#ECF5F0]">
                Your Learning Journey Starts Here!
              </h3>
            </div>

            <ul className="space-y-3">
              {JOURNEY_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1D3B2F] dark:text-[#D1E7DC]"
                >
                  <span className="w-5 h-5 rounded-full bg-[#32A45E] dark:bg-[#34D399] text-white dark:text-[#0D1612] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <StudentJourneyIllustration />
            <div className="text-center space-y-1">
              <p className="font-display text-sm font-bold leading-snug text-[#143328] dark:text-[#E5F3EC]">
                &ldquo; Learn Today...
                <br />
                Lead Tomorrow... &rdquo;
              </p>
              <p className="text-xs font-medium text-[#4F6D60] dark:text-[#8FB0A1]">
                &ndash; AYUSH Universe
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
