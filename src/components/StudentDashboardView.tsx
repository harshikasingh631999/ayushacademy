import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  GraduationCap,
  Lock,
  Play,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { NtetPurchaseModal } from './ntet/NtetPurchaseModal';
import { StudentCoachingWorkspace } from './edtech/StudentCoachingWorkspace';
import { useAcademy } from '../context/AcademyContext';
import { AyushLogoEmblem } from './ThemeControls';
import {
  AIAPGET_SUBJECT_BLUEPRINT,
  AYUSH_COURSES,
  BHMS_ACADEMIC_STATUS_OPTIONS,
  BHMS_SUBJECTS,
  PROF_YEAR_LABELS,
  calculateProfileCompletion,
  getEffectiveAcademicStatus,
  getEffectiveGoalTrack,
  type AppView,
  type BhmsProfYear,
} from '../types/academy';
import {
  DEFAULT_NTET_COURSE_CONFIG,
  formatCourseDate,
  getStatusDisplayMeta,
  resolveEffectiveCourseStatus,
  type CourseConfig,
  type CourseEnrollment,
  type CoursePaymentRequest,
} from '../types/courseAccess';
import {
  fetchMyNtetEnrollment,
  fetchMyNtetPaymentRequests,
  fetchNtetCourseConfig,
} from '../lib/courseAccessService';
import {
  fetchMyNtetPerformance,
  syncMyNtetAttemptsServer,
} from '../lib/ntetLeaderboardService';
import type { NtetMyPerformanceSummary } from '../types/ntetLeaderboard';

function WelcomeAvatarIllustration() {
  return (
    <svg
      viewBox="0 0 96 96"
      className="w-16 h-16 sm:w-[78px] sm:h-[78px] shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="46" fill="#C7E4D1" />
      <clipPath id="student-avatar-clip">
        <circle cx="48" cy="48" r="44" />
      </clipPath>
      <g clipPath="url(#student-avatar-clip)">
        {/* Hair Back */}
        <path
          d="M28 40C28 24 37 18 48 18C59 18 68 26 68 42C68 58 64 70 60 76H36C31 70 28 56 28 40Z"
          fill="#262326"
        />
        {/* White Coat Shoulders */}
        <path d="M18 96C20 75 31 67 48 67C65 67 76 75 78 96H18Z" fill="#FFFFFF" />
        <path d="M39 67L48 80L57 67H39Z" fill="#D5ECE0" />
        {/* Stethoscope */}
        <path
          d="M39 69C35 76 37 86 44 88C51 90 58 84 58 74"
          stroke="#2E4A40"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="44" cy="88" r="3.4" fill="#9BB6AB" stroke="#233B32" strokeWidth="1.4" />
        {/* Neck & Face */}
        <rect x="43" y="57" width="10" height="12" rx="5" fill="#F2C6A7" />
        <ellipse cx="48" cy="45" rx="14" ry="16" fill="#F9D5BA" />
        {/* Bangs */}
        <path d="M34 42C36 33 42 29 50 30C57 31 62 36 62 44C57 38 49 36 34 42Z" fill="#262326" />
        {/* Eyes & Smile */}
        <circle cx="43" cy="45" r="1.5" fill="#1F2421" />
        <circle cx="53" cy="45" r="1.5" fill="#1F2421" />
        <path d="M44.5 52C46.5 54 49.5 54 51.5 52" stroke="#9F604D" strokeWidth="1.5" strokeLinecap="round" />
        {/* Graduation Cap */}
        <path d="M48 13L26 22L48 31L70 22L48 13Z" fill="#132520" />
        <path d="M34 25.5V31.5C34 34 40 36 48 36C56 36 62 34 62 31.5V25.5L48 31L34 25.5Z" fill="#1F3630" />
        <path d="M67 23V35" stroke="#EAB84B" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="67" cy="36" r="1.8" fill="#EAB84B" />
      </g>
    </svg>
  );
}

function BooksStethoscopeIllustration() {
  return (
    <svg
      viewBox="0 0 210 112"
      className="w-[170px] sm:w-[196px] h-auto shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Botanical Leaves Behind Books */}
      <path d="M40 94C22 76 16 54 22 32C38 44 46 66 44 92" fill="#9ED0B0" opacity="0.65" />
      <path d="M22 92C8 82 4 68 8 54C21 62 28 76 26 92" fill="#B5DFC4" opacity="0.8" />
      <path d="M56 88C46 70 46 48 58 32C68 48 68 70 58 90" fill="#82C29B" opacity="0.55" />

      {/* Bottom Stacked Textbook */}
      <path d="M44 82L134 62L196 80L108 104L44 82Z" fill="#1F654B" />
      <path d="M44 82L108 104V111L44 89V82Z" fill="#144935" />
      <path d="M108 104L196 80V88L108 111V104Z" fill="#E6F2EB" />
      <path d="M108 107.5L194 84" stroke="#B7D2C2" strokeWidth="1.2" />

      {/* Top Stacked Textbook */}
      <path d="M58 63L144 45L194 61L110 82L58 63Z" fill="#3B8466" />
      <path d="M58 63L110 82V90L58 71V63Z" fill="#23644B" />
      <path d="M110 82L194 61V69L110 90V82Z" fill="#F2F8F4" />
      <path d="M110 86L192 65" stroke="#C5DDD0" strokeWidth="1.2" />

      {/* Stethoscope Resting on Top Book */}
      <path
        d="M112 52C112 34 134 26 156 30C176 34 184 50 170 60C156 70 132 68 122 58"
        stroke="#222F2B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M115 53C124 44 142 40 162 45"
        stroke="#364640"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Chestpiece */}
      <ellipse cx="114" cy="54" rx="11" ry="6.5" fill="#CFDAD5" stroke="#2D3E38" strokeWidth="1.8" />
      <ellipse cx="114" cy="52.5" rx="7" ry="4" fill="#EEF4F1" stroke="#536860" strokeWidth="1.2" />
    </svg>
  );
}

function OpenBookTileIllustration() {
  return (
    <svg viewBox="0 0 88 88" className="w-16 h-16" fill="none" aria-hidden="true">
      <ellipse cx="44" cy="70" rx="28" ry="6" fill="#C9E2D2" />
      <path
        d="M14 48L44 64L74 48V55L44 71L14 55V48Z"
        fill="#196A4D"
      />
      <path
        d="M14 44C24 38 35 40 44 50C53 40 64 38 74 44L44 61L14 44Z"
        fill="#FFFFFF"
        stroke="#CBE2D4"
        strokeWidth="1.5"
      />
      <path d="M44 50V61" stroke="#B7D4C3" strokeWidth="1.4" />
      <path d="M24 45L36 51M64 45L52 51" stroke="#DCECE2" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TargetTileIllustration() {
  return (
    <svg viewBox="0 0 88 88" className="w-16 h-16" fill="none" aria-hidden="true">
      <ellipse cx="42" cy="72" rx="22" ry="5" fill="#C9E2D2" />
      <circle cx="42" cy="44" r="24" fill="#6F8C7E" />
      <circle cx="42" cy="44" r="18" fill="#FFFFFF" />
      <circle cx="42" cy="44" r="12" fill="#467A62" />
      <circle cx="42" cy="44" r="6" fill="#FFFFFF" />
      <circle cx="42" cy="44" r="2.8" fill="#176D4D" />
      <path d="M68 20L44 43" stroke="#1E4B3A" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M63 17L70 18L69 25L63 23V17Z" fill="#238860" />
    </svg>
  );
}

function TrophyIllustration() {
  return (
    <svg viewBox="0 0 118 118" className="w-24 h-24 sm:w-[104px] sm:h-[104px] shrink-0" fill="none" aria-hidden="true">
      {/* Laurel Wreath Left */}
      <path
        d="M34 92C20 82 15 64 20 44"
        stroke="#EAB949"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="18" cy="54" rx="5.5" ry="3" transform="rotate(-25 18 54)" fill="#F4CE65" />
      <ellipse cx="18" cy="66" rx="5.5" ry="3" transform="rotate(-10 18 66)" fill="#EAB949" />
      <ellipse cx="22" cy="78" rx="5.5" ry="3" transform="rotate(15 22 78)" fill="#F4CE65" />
      <ellipse cx="29" cy="87" rx="5.5" ry="3" transform="rotate(30 29 87)" fill="#EAB949" />

      {/* Laurel Wreath Right */}
      <path
        d="M84 92C98 82 103 64 98 44"
        stroke="#EAB949"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="100" cy="54" rx="5.5" ry="3" transform="rotate(25 100 54)" fill="#F4CE65" />
      <ellipse cx="100" cy="66" rx="5.5" ry="3" transform="rotate(10 100 66)" fill="#EAB949" />
      <ellipse cx="96" cy="78" rx="5.5" ry="3" transform="rotate(-15 96 78)" fill="#F4CE65" />
      <ellipse cx="89" cy="87" rx="5.5" ry="3" transform="rotate(-30 89 87)" fill="#EAB949" />

      {/* Trophy Handles */}
      <path
        d="M40 33H31C29 44 33 54 43 56"
        stroke="#E8B43C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M78 33H87C89 44 85 54 75 56"
        stroke="#E8B43C"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Trophy Cup */}
      <path
        d="M38 24H80V44C80 58 71 68 59 68C47 68 38 58 38 44V24Z"
        fill="url(#trophy-gold)"
      />
      <rect x="35" y="21" width="48" height="6" rx="3" fill="#FAD977" />
      <path d="M46 31V47C46 53 49 58 53 60" stroke="#FFF1B8" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />

      {/* Stem & Pedestal */}
      <rect x="54" y="67" width="10" height="14" rx="2" fill="#D99F27" />
      <rect x="44" y="80" width="30" height="6" rx="2" fill="#F2C34F" />
      <path d="M40 86H78L81 101H37L40 86Z" fill="#23302B" />
      <rect x="48" y="91" width="22" height="5" rx="1.5" fill="#E8B43C" />

      <defs>
        <linearGradient id="trophy-gold" x1="38" y1="24" x2="80" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCE083" />
          <stop offset="0.55" stopColor="#F0BC42" />
          <stop offset="1" stopColor="#D4951F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CircularProgressRing({ pct }: { pct: number }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-[#DDEEE4] dark:text-[#21382E]"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-[#167350] dark:text-[#34D399] transition-all duration-500"
        />
      </svg>
      <span className="absolute font-display text-sm font-bold text-[#112A22] dark:text-[#ECF5F0] tabular-nums">
        {clamped}%
      </span>
    </div>
  );
}

export function StudentDashboardView() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    openAuthModal,
    authLoading,
    curriculumNodes,
    notes,
    tests,
    aiapgetPapers,
    progressItems,
    testAttempts,
    setActiveView,
    navigateCurriculum,
    setSelectedYearFilter,
  } = useAcademy();

  const [ntetEnrollment, setNtetEnrollment] = useState<CourseEnrollment | null>(null);
  const [ntetLatestRequest, setNtetLatestRequest] = useState<CoursePaymentRequest | null>(null);
  const [ntetCourseConfig, setNtetCourseConfig] = useState<CourseConfig>(DEFAULT_NTET_COURSE_CONFIG);
  const [ntetStatusLoading, setNtetStatusLoading] = useState(false);
  const [ntetPerformance, setNtetPerformance] = useState<NtetMyPerformanceSummary | null>(null);
  const [enrollmentModalOpen, setEnrollmentModalOpen] = useState(false);

  const studentUid = firebaseUser?.uid ?? null;

  const refreshNtetStatus = async () => {
    if (!studentUid) return;
    setNtetStatusLoading(true);
    try {
      const [enrollmentDoc, requests, cfg] = await Promise.all([
        fetchMyNtetEnrollment(studentUid).catch(() => null),
        fetchMyNtetPaymentRequests(studentUid).catch(() => []),
        fetchNtetCourseConfig().catch(() => DEFAULT_NTET_COURSE_CONFIG),
      ]);
      setNtetEnrollment(enrollmentDoc);
      setNtetLatestRequest(requests[0] ?? null);
      setNtetCourseConfig(cfg);
    } finally {
      setNtetStatusLoading(false);
    }
  };

  useEffect(() => {
    if (!studentUid) {
      setNtetEnrollment(null);
      setNtetLatestRequest(null);
      setNtetPerformance(null);
      setNtetStatusLoading(false);
      return;
    }

    let cancelled = false;
    setNtetStatusLoading(true);

    Promise.all([
      fetchMyNtetEnrollment(studentUid).catch(() => null),
      fetchMyNtetPaymentRequests(studentUid).catch(() => []),
      fetchNtetCourseConfig().catch(() => DEFAULT_NTET_COURSE_CONFIG),
      syncMyNtetAttemptsServer()
        .catch(() => ({ syncedCount: 0 }))
        .then(() => fetchMyNtetPerformance().catch(() => null)),
    ])
      .then(([enrollmentDoc, requests, cfg, perf]) => {
        if (cancelled) return;
        setNtetEnrollment(enrollmentDoc);
        setNtetLatestRequest(requests[0] ?? null);
        setNtetCourseConfig(cfg);
        setNtetPerformance(perf);
      })
      .finally(() => {
        if (!cancelled) setNtetStatusLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [studentUid]);

  const ntetEffectiveStatus = resolveEffectiveCourseStatus(ntetEnrollment);
  const ntetHasActiveAccess = isAdmin || ntetEffectiveStatus === 'ACTIVE';
  const ntetStatusMeta = getStatusDisplayMeta(ntetEffectiveStatus);

  if (!firebaseUser || !profile) {
    return (
      <div className="bg-white dark:bg-[#14221C] border border-[#E1EFE6] dark:border-[#21362D] rounded-[24px] p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-5 shadow-[0_12px_32px_-12px_rgba(14,72,52,0.08)]">
        <AyushLogoEmblem className="w-16 h-16 mx-auto" />
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#112A22] dark:text-[#ECF5F0]">
          Sign in to unlock your AYUSH Universe Dashboard
        </h2>
        <p className="text-sm text-[#557065] dark:text-[#98B4A7] leading-relaxed max-w-lg mx-auto">
          Complete a quick 1-minute onboarding to personalise your BHMS professional year, clinical
          study tools, and AIAPGET Homoeopathy preparation in your private cloud account.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
            type="button"
            disabled={authLoading}
            onClick={() => openAuthModal('login')}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#167B56] to-[#0E5A3E] hover:from-[#126848] hover:to-[#0B4A32] rounded-xl shadow-sm transition-all cursor-pointer"
          >
            {authLoading ? 'Signing In...' : 'Login / Sign Up'}
          </button>
          <button
            type="button"
            onClick={() => navigateCurriculum({ level: 'select' })}
            className="px-5 py-2.5 text-sm font-semibold text-[#144534] dark:text-[#C4DDD1] bg-[#EFF7F2] dark:bg-[#1A2D25] border border-[#D4E8DB] dark:border-[#264136] hover:border-[#9AC4AD] rounded-xl transition-colors cursor-pointer"
          >
            Browse Public Curriculum
          </button>
        </div>
      </div>
    );
  }

  const firstName = profile.fullName.trim().split(/\s+/)[0] || 'Student';
  const course = profile.course || 'BHMS';
  const courseMeta = AYUSH_COURSES.find((c) => c.id === course) || AYUSH_COURSES[0];
  const academicStatus = getEffectiveAcademicStatus(profile);
  const goalTrack = getEffectiveGoalTrack(profile);
  const completion = calculateProfileCompletion(profile);

  const isProfYear =
    academicStatus === 'first_prof' ||
    academicStatus === 'second_prof' ||
    academicStatus === 'third_prof' ||
    academicStatus === 'final_prof';
  const isIntern = academicStatus === 'intern';
  const isPassout = academicStatus === 'passout';

  const statusMeta = BHMS_ACADEMIC_STATUS_OPTIONS.find((s) => s.id === academicStatus);
  const currentYearLabel = statusMeta?.label || 'Undergraduate';

  const goalLabel =
    goalTrack === 'both'
      ? 'Both Curriculum + AIAPGET'
      : goalTrack === 'aiapget_only'
        ? profile.aiapgetTargetYear
          ? `AIAPGET ${profile.aiapgetTargetYear}`
          : 'AIAPGET Preparation'
        : goalTrack === 'curriculum_only'
          ? 'BHMS Curriculum'
          : 'General AYUSH Prep';

  // Live progress calculations from Firestore state
  const completedCompetencies = progressItems.filter(
    (p) => p.itemType === 'competency' && p.status === 'completed'
  );
  const readNotes = progressItems.filter((p) => p.itemType === 'note' && p.status === 'completed');

  const relevantSubjects = BHMS_SUBJECTS.filter((s) =>
    isProfYear
      ? s.profYear === academicStatus
      : isIntern
        ? s.profYear === 'final_prof' || s.profYear === 'third_prof'
        : true
  );

  const relevantCurriculumNodes = isProfYear
    ? curriculumNodes.filter((n) => n.profYear === academicStatus)
    : curriculumNodes;

  const relevantCompletedCount = relevantCurriculumNodes.filter((n) =>
    completedCompetencies.some((c) => c.refId === n.id)
  ).length;

  const cbdcPct =
    relevantCurriculumNodes.length > 0
      ? Math.round((relevantCompletedCount / relevantCurriculumNodes.length) * 100)
      : 0;

  const nextCurriculumNode =
    relevantCurriculumNodes.find(
      (n) => !completedCompetencies.some((c) => c.refId === n.id)
    ) || relevantCurriculumNodes[0];

  const relevantNotes = isProfYear
    ? notes.filter((n) => n.profYear === academicStatus)
    : notes;
  const notesPct =
    relevantNotes.length > 0
      ? Math.min(100, Math.round((readNotes.length / relevantNotes.length) * 100))
      : 0;

  const aiapgetAttempts = testAttempts.filter((a) => a.examTrack === 'aiapget');
  const aiapgetTests = tests.filter((t) => t.examTrack === 'aiapget');
  const aiapgetProgressPct =
    aiapgetAttempts.length > 0
      ? Math.min(
          100,
          Math.round(
            aiapgetAttempts.reduce((acc, a) => acc + a.accuracy, 0) / aiapgetAttempts.length
          )
        )
      : 0;

  const openYearScopedView = (view: AppView) => {
    if (view === 'cbdc' || view === 'programs') {
      if (isProfYear) {
        setSelectedYearFilter(academicStatus as BhmsProfYear);
        navigateCurriculum({ level: 'year', year: academicStatus as BhmsProfYear });
      } else {
        navigateCurriculum({ level: 'select' });
      }
      return;
    }
    if (isProfYear) {
      setSelectedYearFilter(academicStatus as BhmsProfYear);
    }
    setActiveView(view);
  };

  // Build 3 Real Upcoming Tests / Practice Papers tailored to the student's track
  const upcomingItems: Array<{
    id: string;
    tagTop: string;
    tagBottom: string;
    title: string;
    subject: string;
    view: AppView;
  }> = [];

  const prioritizedTests = [...tests].sort((a, b) => {
    const aMatch =
      (goalTrack === 'aiapget_only' && a.examTrack === 'aiapget') ||
      (isProfYear && a.profYear === academicStatus);
    const bMatch =
      (goalTrack === 'aiapget_only' && b.examTrack === 'aiapget') ||
      (isProfYear && b.profYear === academicStatus);
    return Number(bMatch) - Number(aMatch);
  });

  prioritizedTests.slice(0, 2).forEach((t, idx) => {
    upcomingItems.push({
      id: t.id,
      tagTop: t.examTrack === 'aiapget' ? 'MOCK' : 'PROF',
      tagBottom: `${idx + 1}`,
      title: t.title,
      subject: `${t.category} · ${t.durationMins} mins`,
      view: 'tests',
    });
  });

  const latestPaper = aiapgetPapers.find((p) => p.pdfUrl) || aiapgetPapers[0];
  if (latestPaper) {
    upcomingItems.push({
      id: `pyq-${latestPaper.id}`,
      tagTop: 'PYQ',
      tagBottom: String(latestPaper.year),
      title: `Previous Year Paper – ${latestPaper.year}`,
      subject: 'Subject: Homoeopathy (AIAPGET)',
      view: 'aiapget-pyq',
    });
  } else if (prioritizedTests[2]) {
    const t = prioritizedTests[2];
    upcomingItems.push({
      id: t.id,
      tagTop: 'TEST',
      tagBottom: '3',
      title: t.title,
      subject: `${t.category} · ${t.durationMins} mins`,
      view: 'tests',
    });
  }

  // Personalised Progress Cards (always 2 crisp side-by-side cards matching the mockup)
  const progressCards =
    goalTrack === 'curriculum_only'
      ? [
          {
            id: 'bhms-curr',
            title: 'BHMS Curriculum',
            pct: cbdcPct,
            caption: `Continue: ${nextCurriculumNode?.subjectName || relevantSubjects[0]?.shortName || 'CBDC Core'}`,
            cta: 'Resume Learning',
            illustration: 'book' as const,
            onClick: () => openYearScopedView('cbdc'),
          },
          {
            id: 'notes-exam',
            title: 'Notes & Prof Exams',
            pct: notesPct,
            caption: `Next: ${relevantNotes[0]?.title || 'University Exam Revision'}`,
            cta: 'Open Notes',
            illustration: 'target' as const,
            onClick: () => openYearScopedView('notes'),
          },
        ]
      : goalTrack === 'aiapget_only'
        ? [
            {
              id: 'aiapget-pyq',
              title: 'AIAPGET PYQ Archive',
              pct: Math.round(
                (aiapgetPapers.filter((p) => Boolean(p.pdfUrl)).length /
                  Math.max(1, aiapgetPapers.length)) *
                  100
              ),
              caption: `Continue: ${latestPaper ? `AIAPGET ${latestPaper.year} Paper` : '2019–2025 Papers'}`,
              cta: 'Open Papers',
              illustration: 'book' as const,
              onClick: () => setActiveView('aiapget-pyq'),
            },
            {
              id: 'aiapget-prep',
              title: 'AIAPGET Preparation',
              pct: aiapgetProgressPct,
              caption: `Next: ${aiapgetTests[0]?.title || 'Subject-wise MCQs'}`,
              cta: 'Start Test',
              illustration: 'target' as const,
              onClick: () => setActiveView('tests'),
            },
          ]
        : [
            {
              id: 'bhms-curr',
              title: 'BHMS Curriculum',
              pct: cbdcPct,
              caption: `Continue: ${nextCurriculumNode?.subjectName || relevantSubjects[0]?.shortName || 'Organon & Pharmacy'}`,
              cta: 'Resume Learning',
              illustration: 'book' as const,
              onClick: () => openYearScopedView('cbdc'),
            },
            {
              id: 'aiapget-prep',
              title: 'AIAPGET Preparation',
              pct: aiapgetProgressPct,
              caption: `Next: ${aiapgetTests[0]?.title || 'Homoeopathy Subject MCQs'}`,
              cta: 'Start Test',
              illustration: 'target' as const,
              onClick: () => setActiveView('tests'),
            },
          ];

  const quickAccessTiles: Array<{
    label: string;
    view: AppView;
    icon: React.ComponentType<{ className?: string }>;
    tone: 'mint' | 'cream';
  }> = [
    { label: 'University Exam PYQs', view: 'university-pyqs', icon: FileText, tone: 'mint' },
    { label: 'AIAPGET PYQs', view: 'aiapget-pyq', icon: Target, tone: 'cream' },
    { label: 'Subject-wise MCQs', view: 'mcq', icon: ClipboardCheck, tone: 'mint' },
    { label: 'Mock Tests', view: 'tests', icon: Trophy, tone: 'cream' },
    { label: 'Study Notes', view: 'notes', icon: BookOpen, tone: 'mint' },
    { label: 'Clinical Cases', view: 'clinical-cases', icon: Stethoscope, tone: 'cream' },
    { label: 'Practical & Viva', view: 'practical-viva', icon: Compass, tone: 'mint' },
    { label: 'Performance Analytics', view: 'revision', icon: BarChart3, tone: 'cream' },
  ];

  const subjectProgressRows = (isProfYear ? relevantSubjects : relevantSubjects.slice(0, 9)).map(
    (s) => {
      const nodes = curriculumNodes.filter((n) => n.subjectCode === s.code);
      const done = nodes.filter((n) => completedCompetencies.some((c) => c.refId === n.id)).length;
      const pct = nodes.length > 0 ? Math.round((done / nodes.length) * 100) : 0;
      return {
        code: s.code,
        name: s.name,
        profYear: s.profYear,
        done,
        total: nodes.length,
        pct,
      };
    }
  );

  return (
    <div className="space-y-5">
      {/* ROW 1: SOFT SAGE WELCOME BANNER */}
      <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#E5F3EA] via-[#F0F8F3] to-[#DCEEE2] dark:from-[#14271F] dark:via-[#182F26] dark:to-[#11231B] border border-[#D4E9DC] dark:border-[#233C32] px-5 sm:px-7 py-5">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <WelcomeAvatarIllustration />
            <div>
              <h1 className="font-display text-2xl sm:text-[30px] font-bold tracking-[-0.02em] text-[#112A22] dark:text-[#ECF5F0]">
                Welcome back, {firstName}! <span aria-hidden="true">👋</span>
              </h1>
              <p className="text-sm sm:text-[15px] text-[#3B5C4E] dark:text-[#A4C3B5] mt-1">
                Keep going! Your hard work today builds a brighter future.
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <p className="font-serif italic text-[17px] font-medium leading-snug text-[#184434] dark:text-[#CBE7DA] text-right">
              &ldquo; Study Smart,
              <br />
              Score High. &rdquo;
            </p>
            <BooksStethoscopeIllustration />
          </div>
        </div>
      </section>

      {/* Expandable Course Notice for Non-BHMS Learners */}
      {!courseMeta.curriculumReady && (
        <div className="rounded-2xl bg-[#EEF7F1] dark:bg-[#172A22] border border-[#CFE5D6] dark:border-[#264236] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#23473A] dark:text-[#B4D2C4]">
            <strong className="font-semibold text-[#112A22] dark:text-white">{course}</strong>{' '}
            curriculum expansion is underway. Your account is ready—explore AIAPGET tools and
            open BHMS reference modules anytime.
          </p>
          <button
            type="button"
            onClick={() => setActiveView('profile')}
            className="text-xs font-semibold text-[#126848] dark:text-[#6EE7B7] hover:underline whitespace-nowrap cursor-pointer self-start sm:self-center"
          >
            Update Course →
          </button>
        </div>
      )}

      {/* ROW 2: 4 PROFILE SUMMARY STAT CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Card 1: Course */}
        <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-5 flex items-center gap-4 shadow-[0_6px_20px_-10px_rgba(14,72,52,0.08)]">
          <span className="w-12 h-12 rounded-2xl bg-[#EBF6EE] dark:bg-[#1B3329] text-[#146548] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5D786C] dark:text-[#8FAEA0]">Course</p>
            <p className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
              {course}
            </p>
          </div>
        </div>

        {/* Card 2: Current Year / Status */}
        <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-5 flex items-center gap-4 shadow-[0_6px_20px_-10px_rgba(14,72,52,0.08)]">
          <span className="w-12 h-12 rounded-2xl bg-[#EBF6EE] dark:bg-[#1B3329] text-[#146548] dark:text-[#6EE7B7] flex items-center justify-center shrink-0">
            <BarChart3 className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5D786C] dark:text-[#8FAEA0]">Current Year</p>
            <p className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
              {currentYearLabel}
            </p>
          </div>
        </div>

        {/* Card 3: Learning Goal */}
        <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-5 flex items-center gap-4 shadow-[0_6px_20px_-10px_rgba(14,72,52,0.08)]">
          <span className="w-12 h-12 rounded-2xl bg-[#FCEEEF] dark:bg-[#2F1D22] text-[#D83D56] dark:text-[#FB7185] flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5D786C] dark:text-[#8FAEA0]">Learning Goal</p>
            <p className="font-display text-[15px] font-bold text-[#112A22] dark:text-[#ECF5F0] leading-snug line-clamp-2">
              {goalLabel}
            </p>
          </div>
        </div>

        {/* Card 4: Profile Completion Ring */}
        <div className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-2xl p-4 sm:px-5 flex items-center gap-4 shadow-[0_6px_20px_-10px_rgba(14,72,52,0.08)]">
          <CircularProgressRing pct={completion.pct} />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5D786C] dark:text-[#8FAEA0]">
              Profile Completion
            </p>
            <button
              type="button"
              onClick={() => setActiveView('profile')}
              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#146C4B] dark:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
            >
              Edit Profile
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* EDTECH COACHING PORTAL WORKSPACE (MY COURSES, BATCHES, LIVE & RECORDED CLASSES, AI TUTOR) */}
      <StudentCoachingWorkspace />

      {/* ROW 3 & 4: MAIN 2-COLUMN ASYMMETRIC DASHBOARD GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_356px] gap-5 items-start">
        {/* LEFT MAIN COLUMN */}
        <div className="space-y-5 min-w-0">
          {/* YOUR LEARNING PROGRESS */}
          <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
                Your Learning Progress
              </h2>
              <button
                type="button"
                onClick={() =>
                  openYearScopedView(goalTrack === 'aiapget_only' ? 'aiapget' : 'cbdc')
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
              >
                View Details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {progressCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl bg-[#F8FCF9] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-4 flex items-center gap-4"
                >
                  <div className="w-20 h-24 rounded-xl bg-[#E7F4EC] dark:bg-[#1F372D] flex items-center justify-center shrink-0">
                    {card.illustration === 'book' ? (
                      <OpenBookTileIllustration />
                    ) : (
                      <TargetTileIllustration />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      {card.illustration === 'book' ? (
                        <BookOpen className="w-4 h-4 text-[#146548] dark:text-[#6EE7B7] shrink-0" />
                      ) : (
                        <Target className="w-4 h-4 text-[#D83D56] dark:text-[#FB7185] shrink-0" />
                      )}
                      <h3 className="font-display text-sm font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
                        {card.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-2 bg-[#DFECE4] dark:bg-[#243C32] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#249266] to-[#146548] dark:from-[#34D399] dark:to-[#10B981] rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(card.pct, 4)}%` }}
                        />
                      </div>
                      <span className="font-display text-sm font-bold text-[#112A22] dark:text-[#ECF5F0] tabular-nums shrink-0">
                        {card.pct}%
                      </span>
                    </div>

                    <p className="text-xs text-[#557065] dark:text-[#96B5A7] truncate">
                      {card.caption}
                    </p>

                    <button
                      type="button"
                      onClick={card.onClick}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#145B42] hover:bg-[#0F4934] dark:bg-[#1E7C59] dark:hover:bg-[#176548] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      {card.cta}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* QUICK ACCESS (4x2 ALTERNATING SOFT MINT & WARM CREAM TILES) */}
          <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
            <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#E8A925] fill-[#E8A925]" />
              Quick Access
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {quickAccessTiles.map((tile) => {
                const Icon = tile.icon;
                const isMint = tile.tone === 'mint';
                return (
                  <button
                    key={tile.label}
                    type="button"
                    onClick={() => openYearScopedView(tile.view)}
                    className={`group flex flex-col items-center justify-center text-center p-4 min-h-[104px] rounded-2xl border transition-all duration-150 cursor-pointer hover:-translate-y-0.5 ${
                      isMint
                        ? 'bg-[#EAF5EE] dark:bg-[#182C23] border-[#D8ECE0] dark:border-[#233E32] hover:border-[#9EC6B0]'
                        : 'bg-[#FDF4E5] dark:bg-[#27231A] border-[#F4E3C5] dark:border-[#3E3524] hover:border-[#DFC28E]'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-2.5 transition-transform duration-150 group-hover:scale-105 ${
                        isMint
                          ? 'text-[#145C42] dark:text-[#6EE7B7]'
                          : 'text-[#C67B22] dark:text-[#F4C46A]'
                      }`}
                    />
                    <span className="text-xs sm:text-[13px] font-semibold leading-snug text-[#173329] dark:text-[#ECF5F0]">
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* RIGHT SIDEBAR COLUMN */}
        <div className="space-y-5">
          {/* NTET HOMOEOPATHY COURSE ENROLLMENT & ACCESS STATUS CARD */}
          <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B776B] dark:text-[#8FAEA0]">
                  NTET Course Enrollment Status
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 flex items-center gap-2">
                  {ntetHasActiveAccess ? (
                    <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-[#B88A2E] dark:text-amber-400 shrink-0" />
                  )}
                  <span className="truncate">NTET Homoeopathy Course</span>
                </h2>
              </div>

              {ntetStatusLoading ? (
                <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                  Checking...
                </span>
              ) : isAdmin ? (
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  Approved
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold shrink-0 ${ntetStatusMeta.badgeClass}`}
                >
                  {ntetEffectiveStatus === 'ACTIVE' && <CheckCircle2 className="w-3 h-3" />}
                  {ntetEffectiveStatus === 'PENDING' && <Clock className="w-3 h-3" />}
                  {(ntetEffectiveStatus === 'REJECTED' ||
                    ntetEffectiveStatus === 'REVOKED' ||
                    ntetEffectiveStatus === 'EXPIRED') && <XCircle className="w-3 h-3" />}
                  {ntetEffectiveStatus === 'LOCKED' && <Lock className="w-3 h-3" />}
                  {ntetStatusMeta.label}
                </span>
              )}
            </div>

            <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#5B776B] dark:text-[#8FAEA0]">Request Status</span>
                <span className="font-semibold text-[#112A22] dark:text-[#ECF5F0]">
                  {isAdmin
                    ? 'Approved (Admin)'
                    : ntetEffectiveStatus === 'ACTIVE'
                      ? 'Approved'
                      : ntetEffectiveStatus === 'PENDING'
                        ? 'Pending Approval'
                        : ntetEffectiveStatus === 'REJECTED'
                          ? 'Rejected'
                          : ntetEffectiveStatus === 'REVOKED'
                            ? 'Access Revoked'
                            : ntetEffectiveStatus === 'EXPIRED'
                              ? 'Validity Expired'
                              : 'Not Requested'}
                </span>
              </div>

              {ntetLatestRequest?.courseTitle && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B776B] dark:text-[#8FAEA0]">Requested Course</span>
                  <span className="font-semibold text-[#112A22] dark:text-[#ECF5F0] text-right truncate max-w-[180px]">
                    {ntetLatestRequest.courseTitle}
                  </span>
                </div>
              )}

              {ntetLatestRequest && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B776B] dark:text-[#8FAEA0]">Request Date</span>
                  <span className="font-semibold text-[#112A22] dark:text-[#ECF5F0] tabular-nums">
                    {formatCourseDate(ntetLatestRequest.submittedAt)}
                  </span>
                </div>
              )}

              {!isAdmin && ntetEnrollment?.approvedAt && ntetEffectiveStatus === 'ACTIVE' && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B776B] dark:text-[#8FAEA0]">Approved On</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {formatCourseDate(ntetEnrollment.approvedAt)}
                  </span>
                </div>
              )}

              {!isAdmin && ntetEnrollment && (ntetEffectiveStatus === 'ACTIVE' || ntetEffectiveStatus === 'EXPIRED') && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5B776B] dark:text-[#8FAEA0] inline-flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    Access Validity
                  </span>
                  <span className="font-semibold text-[#112A22] dark:text-[#ECF5F0] tabular-nums">
                    {ntetEnrollment.expiryDate
                      ? formatCourseDate(ntetEnrollment.expiryDate)
                      : 'Lifetime Access'}
                  </span>
                </div>
              )}
            </div>

            {!isAdmin && ntetEffectiveStatus === 'PENDING' && (
              <p className="text-[11.5px] leading-relaxed text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/60 rounded-xl px-3 py-2">
                Your enrollment request has been submitted successfully. Please wait for admin
                approval.
              </p>
            )}

            {!isAdmin && ntetEffectiveStatus === 'REJECTED' && (
              <div className="text-[11.5px] leading-relaxed text-rose-800 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/60 rounded-xl px-3 py-2 space-y-1">
                <p className="font-semibold">Your previous enrollment request was rejected.</p>
                {(ntetEnrollment?.adminNote || ntetLatestRequest?.adminNote) && (
                  <p>Admin Note: {ntetEnrollment?.adminNote || ntetLatestRequest?.adminNote}</p>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {ntetHasActiveAccess ? (
                <button
                  type="button"
                  onClick={() => setActiveView('ntet')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white bg-[#145B42] hover:bg-[#0F4934] dark:bg-[#1E7C59] dark:hover:bg-[#176548] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open NTET Course
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : ntetEffectiveStatus === 'PENDING' ? (
                <button
                  type="button"
                  onClick={() => setActiveView('ntet')}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white bg-[#0F2744] hover:bg-[#16365E] dark:bg-[#B88A2E] dark:hover:bg-[#9E7524] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Free Papers / NTET
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setEnrollmentModalOpen(true)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white bg-[#0F2744] hover:bg-[#16365E] dark:bg-[#B88A2E] dark:hover:bg-[#9E7524] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request NTET Course Access
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                disabled={ntetStatusLoading}
                onClick={() => void refreshNtetStatus()}
                title="Refresh enrollment status"
                className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] bg-white dark:bg-[#162720] border border-[#BFDDC9] dark:border-[#2A4A3C] hover:bg-[#EAF5EE] dark:hover:bg-[#1E382D] rounded-xl transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${ntetStatusLoading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </section>

          <NtetPurchaseModal
            open={enrollmentModalOpen}
            config={ntetCourseConfig}
            defaultName={profile.fullName}
            defaultMobile={profile.mobile || ''}
            studentEmail={profile.email}
            onClose={() => setEnrollmentModalOpen(false)}
            onSubmitted={refreshNtetStatus}
          />

          {/* NTET MY PERFORMANCE & ALL INDIA RANK CARD */}
          <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B776B] dark:text-[#8FAEA0]">
                  NTET CBT Analytics
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#B88A2E] dark:text-amber-400 shrink-0" />
                  My Performance
                </h2>
              </div>
              {ntetPerformance?.currentOverallRank ? (
                <span className="inline-flex items-center rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2.5 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-300 tabular-nums shrink-0">
                  AIR #{ntetPerformance.currentOverallRank}
                </span>
              ) : null}
            </div>

            {ntetPerformance && ntetPerformance.totalTestsAttempted > 0 ? (
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Latest Score</p>
                  <p className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 tabular-nums">
                    {ntetPerformance.latestScore
                      ? `${ntetPerformance.latestScore.score}/${ntetPerformance.latestScore.maxScore}`
                      : '—'}
                  </p>
                  <p className="text-[10.5px] text-[#5B776B] dark:text-[#8FAEA0] truncate">
                    {ntetPerformance.latestScore
                      ? `${ntetPerformance.latestScore.percentage}%`
                      : ''}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Highest Score</p>
                  <p className="font-display text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                    {ntetPerformance.highestScore
                      ? `${ntetPerformance.highestScore.score}/${ntetPerformance.highestScore.maxScore}`
                      : '—'}
                  </p>
                  <p className="text-[10.5px] text-[#5B776B] dark:text-[#8FAEA0] truncate">
                    {ntetPerformance.highestScore
                      ? `${ntetPerformance.highestScore.percentage}%`
                      : ''}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Current Rank</p>
                  <p className="font-display text-base font-bold text-[#112A22] dark:text-amber-300 mt-0.5 tabular-nums">
                    {ntetPerformance.currentOverallRank
                      ? `AIR #${ntetPerformance.currentOverallRank}`
                      : '—'}
                  </p>
                  <p className="text-[10.5px] text-[#5B776B] dark:text-[#8FAEA0] tabular-nums">
                    of {ntetPerformance.totalOverallParticipants} ranked
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Tests Attempted</p>
                  <p className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 tabular-nums">
                    {ntetPerformance.totalTestsAttempted}
                  </p>
                  <p className="text-[10.5px] text-[#5B776B] dark:text-[#8FAEA0] tabular-nums">
                    {ntetPerformance.distinctTestsAttempted} unique papers
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Average %</p>
                  <p className="font-display text-base font-bold text-[#112A22] dark:text-[#ECF5F0] mt-0.5 tabular-nums">
                    {ntetPerformance.averagePercentage !== null
                      ? `${ntetPerformance.averagePercentage}%`
                      : '—'}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3">
                  <p className="text-[11px] text-[#5B776B] dark:text-[#8FAEA0]">Improvement</p>
                  <p
                    className={`font-display text-base font-bold mt-0.5 tabular-nums ${
                      ntetPerformance.improvementDelta !== null &&
                      ntetPerformance.improvementDelta > 0
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : ntetPerformance.improvementDelta !== null &&
                            ntetPerformance.improvementDelta < 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-[#112A22] dark:text-[#ECF5F0]'
                    }`}
                  >
                    {ntetPerformance.improvementDelta !== null
                      ? `${ntetPerformance.improvementDelta > 0 ? '+' : ''}${ntetPerformance.improvementDelta}%`
                      : 'Baseline'}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0] rounded-xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E4F0E8] dark:border-[#243B32] p-3.5 leading-relaxed">
                Complete your first NTET CBT paper to record your official score, percentage, and
                All India Rank.
              </p>
            )}

            <button
              type="button"
              onClick={() => setActiveView('ntet')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-[#0F2744] dark:text-amber-300 bg-[#F3F8F5] dark:bg-[#182A23] hover:bg-[#E7F2EC] dark:hover:bg-[#1E352B] border border-[#D4E8DB] dark:border-[#264136] rounded-xl transition-colors cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-[#B88A2E]" />
              Open NTET All India Leaderboard
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </section>

          {/* UPCOMING TESTS */}
          <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#112A22] dark:text-[#ECF5F0] inline-flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#146548] dark:text-[#6EE7B7]" />
                Upcoming Tests
              </h2>
              <button
                type="button"
                onClick={() => setActiveView('tests')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer whitespace-nowrap"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#EBF3EE] dark:divide-[#1F342B]">
              {upcomingItems.map((item) => (
                <div
                  key={item.id}
                  className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-12 rounded-xl bg-[#EAF4ED] dark:bg-[#1B3128] border border-[#D8EAE0] dark:border-[#264236] flex flex-col items-center justify-center shrink-0">
                      <span className="text-[9.5px] font-bold tracking-wide text-[#4D6D5F] dark:text-[#8FB0A1] leading-none">
                        {item.tagTop}
                      </span>
                      <span className="font-display text-sm font-bold text-[#112A22] dark:text-[#ECF5F0] tabular-nums mt-0.5 leading-none">
                        {item.tagBottom}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13.5px] font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11.5px] text-[#5B776B] dark:text-[#8FAEA0] truncate mt-0.5">
                        {item.subject}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveView(item.view)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] bg-white dark:bg-[#162720] border border-[#BFDDC9] dark:border-[#2A4A3C] hover:bg-[#EAF5EE] dark:hover:bg-[#1E382D] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Attempt
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* DARK FOREST-EMERALD MOTIVATION CARD */}
          <section className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#0F573E] via-[#0B422F] to-[#072C1F] p-6 text-white shadow-[0_14px_32px_-12px_rgba(9,54,38,0.45)]">
            <div
              className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#248A62]/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center gap-4">
              <TrophyIllustration />
              <div className="space-y-2 min-w-0">
                <h3 className="font-display text-xl font-bold leading-tight text-white">
                  You&apos;re doing great!
                </h3>
                <p className="text-xs sm:text-[13px] text-[#C8E6D8] leading-relaxed">
                  {profile.studyStreak > 1
                    ? `${profile.studyStreak}-day study streak! Keep learning and stay consistent.`
                    : 'Keep learning and stay consistent.'}
                </p>
                <div className="pt-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveView('revision')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#132E23] bg-[#F4CE65] hover:bg-[#EBC04D] rounded-xl shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Track Your Progress
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* BELOW-THE-FOLD: PERSONALISED SUBJECT PROGRESS / AIAPGET WEIGHTAGE */}
      <section className="bg-white dark:bg-[#14221C] border border-[#E2EFE7] dark:border-[#21362D] rounded-[20px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(14,72,52,0.08)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#112A22] dark:text-[#ECF5F0]">
              {isPassout || goalTrack === 'aiapget_only'
                ? 'AIAPGET High-Yield Subject Weightage'
                : `${isProfYear ? PROF_YEAR_LABELS[academicStatus as BhmsProfYear].short : 'BHMS'} Subject Mastery`}
            </h2>
            <p className="text-xs text-[#5B776B] dark:text-[#8FAEA0]">
              {isPassout || goalTrack === 'aiapget_only'
                ? 'Official 120-MCQ Homoeopathy distribution prioritized for your target exam'
                : 'Synced privately with your CBDC competency checklist'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveView('profile')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7] hover:underline cursor-pointer self-start sm:self-center"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Customise Goals
          </button>
        </div>

        {isPassout || goalTrack === 'aiapget_only' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AIAPGET_SUBJECT_BLUEPRINT.slice(0, 6).map((item) => (
              <button
                key={item.subject}
                type="button"
                onClick={() => setActiveView('mcq')}
                className="text-left p-4 rounded-2xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E3EFE7] dark:border-[#243B32] hover:border-[#9EC6B0] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
                    {item.subject}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#146548] dark:text-[#6EE7B7] tabular-nums shrink-0">
                    {item.questions} Qs · {item.marks} M
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-[#DFECE4] dark:bg-[#243C32] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full"
                    style={{ width: `${Math.round((item.questions / 16) * 100)}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjectProgressRows.map((sub) => (
              <button
                key={sub.code}
                type="button"
                onClick={() =>
                  navigateCurriculum({
                    level: 'subject',
                    year: sub.profYear,
                    subjectCode: sub.code,
                  })
                }
                className="text-left p-4 rounded-2xl bg-[#F7FBF8] dark:bg-[#182A23] border border-[#E3EFE7] dark:border-[#243B32] hover:border-[#9EC6B0] transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
                    {sub.name}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#146548] dark:text-[#6EE7B7] tabular-nums shrink-0">
                    {sub.done}/{sub.total} ({sub.pct}%)
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-[#DFECE4] dark:bg-[#243C32] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#167B56] dark:bg-[#34D399] rounded-full transition-all"
                    style={{ width: `${sub.pct}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
