export const NTET_COURSE_ID = 'ntet_homoeopathy' as const;

/**
 * Exactly 1 complete Original PYQ paper + 1 complete Full-Length Mock Test
 * are designated as FREE – Open Access for every student.
 * All other NTET Test Series papers, questions, answer keys & explanations
 * remain strictly locked until admin-approved purchase (₹399).
 */
export const FREE_NTET_TEST_IDS = [
  'ntet_2024_original_paper',
  'ntet_mock_test_1',
] as const;

export function isFreeNtetTest(testId: string | null | undefined): boolean {
  if (!testId) return false;
  return (FREE_NTET_TEST_IDS as readonly string[]).includes(testId);
}

export type CoursePaymentStatus = 'UNPAID' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'REVOKED';
export type CourseAccessStoredStatus = 'LOCKED' | 'PENDING' | 'ACTIVE' | 'REJECTED' | 'REVOKED';
export type CourseEffectiveStatus =
  | 'LOCKED'
  | 'PENDING'
  | 'ACTIVE'
  | 'REJECTED'
  | 'REVOKED'
  | 'EXPIRED';

export type CourseAccessHistoryAction =
  | 'SUBMITTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'REVOKED'
  | 'EXPIRY_UPDATED'
  | 'REACTIVATED';

export interface CourseConfig {
  courseId: string;
  title: string;
  subtitle: string;
  description: string;
  priceInr: number;
  originalPriceInr: number;
  currency: 'INR';
  /** 0 means lifetime access; otherwise access validity in days from approval */
  defaultValidityDays: number;
  upiId: string;
  upiAccountName: string;
  bankDetails: string;
  paymentInstructions: string;
  supportContact: string;
  active: boolean;
  updatedAt?: string;
  updatedBy?: string;
}

export interface CoursePaymentRequest {
  id: string;
  userId: string;
  courseId: typeof NTET_COURSE_ID;
  courseTitle?: string;
  studentName: string;
  studentEmail: string;
  mobileNumber: string;
  studentMessage?: string;
  transactionId: string;
  amountPaid: number;
  screenshotFileName: string;
  paymentStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  adminNote: string;
  validityDays: number;
  expiryDate: string | null;
  submittedAt: string;
  reviewedAt: string | null;
  reviewedBy: string;
  reviewedByEmail: string;
  updatedAt: string;
}

export const NTET_ENROLLMENT_COURSE_OPTIONS: string[] = [
  'NTET Homoeopathy Complete Course & Test Series',
  'NTET Homoeopathy CBT Mock Test Series',
  'NTET Homoeopathy PYQ & Revision Course',
];

export interface CourseEnrollment {
  id: string;
  userId: string;
  courseId: typeof NTET_COURSE_ID;
  studentName: string;
  studentEmail: string;
  mobileNumber: string;
  paymentStatus: CoursePaymentStatus;
  accessStatus: CourseAccessStoredStatus;
  latestRequestId: string;
  latestTransactionId: string;
  purchaseDate: string | null;
  approvedAt: string | null;
  approvedBy: string;
  approvedByEmail: string;
  expiryDate: string | null;
  adminNote: string;
  updatedAt: string;
}

export interface CourseAccessHistoryEntry {
  id: string;
  userId: string;
  courseId: typeof NTET_COURSE_ID;
  studentName: string;
  studentEmail: string;
  requestId: string;
  action: CourseAccessHistoryAction;
  actorUid: string;
  actorEmail: string;
  note: string;
  expiryDate: string | null;
  createdAt: string;
}

export interface PublicNtetOverviewModule {
  id: string;
  title: string;
  category: 'previous_year' | 'full_mock' | 'subject_wise' | 'practice';
  examYear: number;
  totalQuestions: number;
  totalMarks: number;
  durationMins: number;
  status: string;
  isFree?: boolean;
}

export interface PublicNtetOverview {
  courseId: string;
  totalTests: number;
  pyqCount: number;
  mockCount: number;
  totalQuestions: number;
  modules: PublicNtetOverviewModule[];
}

export const DEFAULT_NTET_COURSE_CONFIG: CourseConfig = {
  courseId: NTET_COURSE_ID,
  title: 'NTET Homoeopathy Complete Test Series',
  subtitle: 'National Teachers Eligibility Test (NCH / NCISM) — Original PYQs & Full-Length CBT Mock Test Series',
  description:
    'A dedicated, examination-grade Computer Based Test (CBT) series crafted specifically for MD (Hom.) graduates and Homoeopathy teaching aspirants preparing for the National Teachers Eligibility Test (NTET). Try 1 complete Original PYQ paper and 1 complete Mock Test completely FREE, and request NTET course access to unlock all remaining original PYQs (2025, 2026), full-length Mock Tests, verified answer keys, and detailed explanations after manual admin approval.',
  priceInr: 399,
  originalPriceInr: 999,
  currency: 'INR',
  defaultValidityDays: 180,
  upiId: 'ayushuniverse@upi',
  upiAccountName: 'AYUSH Universe (Dr. Harshika Singh)',
  bankDetails: 'Request NTET course enrollment directly from your student account. No payment slip or screenshot upload is required.',
  paymentInstructions:
    '1. Log in to your AYUSH Universe student account.\n2. Click "Request NTET Course Access" and verify your auto-filled name, email, and course selection.\n3. Add an optional message for the administrator if needed and submit your enrollment request.\n4. Once the Super Admin approves your request, all NTET mock tests, PYQs, answer keys, and explanations unlock automatically.',
  supportContact: 'For enrollment approval or access queries, reach out via the Contact Us page.',
  active: true,
};

export const NTET_SYLLABUS_DOMAINS: Array<{
  domain: string;
  weightage: string;
  topics: string;
}> = [
  {
    domain: '1. Teaching & Training Methods',
    weightage: '20%',
    topics: 'Microteaching, clinical bedside teaching, simulation, PBL, case-based learning, seminars & mentoring',
  },
  {
    domain: '2. Communication',
    weightage: '10%',
    topics: 'Verbal & non-verbal classroom communication, Shannon–Weaver model, barriers, empathy & active listening',
  },
  {
    domain: '3. Classroom Management',
    weightage: '10%',
    topics: 'Proactive discipline, democratic classrooms, Premack principle, learner engagement & conflict handling',
  },
  {
    domain: '4. Assessment Methods',
    weightage: '15%',
    topics: 'Diagnostic, formative & summative evaluation, OSCE, rubrics, test blueprints, validity & reliability',
  },
  {
    domain: '5. Educational Technologies & ICT',
    weightage: '10%',
    topics: 'LMS, TPACK, blended & flipped classrooms, SWAYAM, OER, Creative Commons & learning analytics',
  },
  {
    domain: '6. Educational Psychology',
    weightage: '15%',
    topics: 'Piaget, Vygotsky (ZPD & scaffolding), Maslow, Bloom’s revised taxonomy, metacognition & motivation',
  },
  {
    domain: '7. Andragogy in Education',
    weightage: '10%',
    topics: 'Malcolm Knowles’ adult learning assumptions, self-directed learning, experiential & problem-centred training',
  },
  {
    domain: '8. Learning, Pedagogy & Educational Policies',
    weightage: '10%',
    topics: 'NEP 2020, NCH CBDC framework, outcome-based curriculum, research ethics & reflective practice',
  },
];

export const NTET_COURSE_FEATURES: string[] = [
  'Original NTET 2024, NTET 2025 & NTET 2026 Question Papers in timed CBT mode',
  'Full-Length NTET Homoeopathy Mock Tests 01, 02, 03, 04 & 05 (100-MCQ NTA pattern sets)',
  'Authentic NTA-style CBT interface with Question Palette, Review flags & live countdown timer',
  'Verified answer keys and detailed domain-wise explanations after submission',
  'Topic-wise accuracy analytics, score tracking & unlimited practice retakes (where enabled)',
  'Future admin-added NTET tests and updates included during your active validity period',
];

export function resolveEffectiveCourseStatus(
  enrollment: CourseEnrollment | null
): CourseEffectiveStatus {
  if (!enrollment) return 'LOCKED';
  if (enrollment.accessStatus === 'ACTIVE') {
    if (enrollment.expiryDate) {
      const expiryMs = Date.parse(enrollment.expiryDate);
      if (Number.isFinite(expiryMs) && expiryMs <= Date.now()) {
        return 'EXPIRED';
      }
    }
    return 'ACTIVE';
  }
  return enrollment.accessStatus;
}

export function isEnrollmentCurrentlyActive(enrollment: CourseEnrollment | null): boolean {
  return resolveEffectiveCourseStatus(enrollment) === 'ACTIVE';
}

export function formatCourseDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatCourseDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusDisplayMeta(status: CourseEffectiveStatus): {
  label: string;
  shortLabel: string;
  badgeClass: string;
} {
  switch (status) {
    case 'ACTIVE':
      return {
        label: 'Approved',
        shortLabel: 'Approved',
        badgeClass:
          'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      };
    case 'PENDING':
      return {
        label: 'Pending Approval',
        shortLabel: 'Pending Approval',
        badgeClass:
          'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
      };
    case 'REJECTED':
      return {
        label: 'Rejected',
        shortLabel: 'Rejected',
        badgeClass:
          'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
      };
    case 'REVOKED':
      return {
        label: 'Access Revoked',
        shortLabel: 'Revoked',
        badgeClass:
          'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
      };
    case 'EXPIRED':
      return {
        label: 'Access Expired',
        shortLabel: 'Expired',
        badgeClass:
          'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
      };
    default:
      return {
        label: 'Course Locked',
        shortLabel: 'Locked',
        badgeClass:
          'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      };
  }
}
