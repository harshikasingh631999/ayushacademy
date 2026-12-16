import type { AcademicProgramIconKey, AcademicProgramViewId } from '../data/academicPrograms';

export type EdTechDiscipline =
  | 'homoeopathy'
  | 'ayurveda'
  | 'unani'
  | 'siddha'
  | 'naturopathy';

export type EdTechCourseCategory =
  | 'bhms_first_year'
  | 'bhms_second_year'
  | 'bhms_third_year'
  | 'bhms_final_year'
  | 'bhms_bridge'
  | 'aiapget';

export type EdTechProfYear =
  | 'first_prof'
  | 'second_prof'
  | 'third_prof'
  | 'final_prof'
  | 'all';

export type EdTechPublishStatus = 'coming_soon' | 'draft' | 'published';

export interface EdTechCourse {
  id: string;
  slug: string;
  orderIndex: number;
  discipline: EdTechDiscipline;
  category: EdTechCourseCategory;
  profYear: EdTechProfYear;
  iconKey: AcademicProgramIconKey;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  durationLabel: string;
  priceInr: number;
  originalPriceInr: number;
  features: string[];
  isLocked: boolean;
  publishStatus: EdTechPublishStatus;
  enrollmentEnabled: boolean;
  paymentReady: boolean;
  videoReady: boolean;
  updatedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  /** True when the record exists in Firestore (vs default local catalog preview). */
  persistedInFirestore?: boolean;
}

export type EdTechBatchStatus = 'upcoming' | 'active' | 'completed' | 'archived';

export interface EdTechBatch {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  code: string;
  description: string;
  startDate: string;
  endDate: string;
  scheduleSummary: string;
  facultyUid: string;
  facultyName: string;
  facultyEmail: string;
  status: EdTechBatchStatus;
  isLocked: boolean;
  maxStudents: number;
  updatedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type EdTechClassType = 'live' | 'recorded';
export type EdTechClassStatus = 'scheduled' | 'live' | 'completed' | 'recorded';

export interface EdTechClass {
  id: string;
  courseId: string;
  batchId: string;
  subjectCode: string;
  subjectName: string;
  chapter: string;
  title: string;
  description: string;
  classType: EdTechClassType;
  scheduledAtIso: string;
  durationMins: number;
  meetingUrl: string;
  videoUrl: string;
  notesPdfUrl: string;
  facultyUid: string;
  facultyName: string;
  status: EdTechClassStatus;
  isPublished: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type EdTechEnrollmentStatus = 'pending' | 'active' | 'revoked' | 'expired';
export type EdTechPaymentStatus = 'unpaid' | 'pending' | 'paid' | 'free_grant';

export interface EdTechCourseEnrollment {
  id: string;
  studentUid: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  batchId: string;
  batchTitle: string;
  status: EdTechEnrollmentStatus;
  paymentStatus: EdTechPaymentStatus;
  amountPaidInr: number;
  paymentReference: string;
  grantedByUid: string;
  grantedByEmail: string;
  notes: string;
  enrolledAt?: unknown;
  updatedAt?: unknown;
}

export const EDTECH_CATEGORY_LABELS: Record<EdTechCourseCategory, string> = {
  bhms_first_year: 'BHMS First Year',
  bhms_second_year: 'BHMS Second Year',
  bhms_third_year: 'BHMS Third Year',
  bhms_final_year: 'BHMS Final Year',
  bhms_bridge: 'BHMS Bridge Course',
  aiapget: 'AIAPGET Preparation',
};

export const PROGRAM_VIEW_TO_COURSE_ID: Record<AcademicProgramViewId, string> = {
  'course-first-bhms': 'bhms_first_year',
  'course-second-bhms': 'bhms_second_year',
  'course-third-bhms': 'bhms_third_year',
  'course-final-bhms': 'bhms_final_year',
  'course-bhms-bridge': 'bhms_bridge_booster',
  'course-aiapget': 'aiapget_complete_target',
};

export const COURSE_ID_TO_PROGRAM_VIEW: Record<string, AcademicProgramViewId> = {
  bhms_first_year: 'course-first-bhms',
  bhms_second_year: 'course-second-bhms',
  bhms_third_year: 'course-third-bhms',
  bhms_final_year: 'course-final-bhms',
  bhms_bridge_booster: 'course-bhms-bridge',
  aiapget_complete_target: 'course-aiapget',
};

/**
 * Unreleased courses MUST remain locked / Coming Soon until an Admin explicitly
 * unlocks (isLocked === false) AND publishes (publishStatus === 'published') them.
 */
export function isCourseEffectivelyLocked(course: Pick<EdTechCourse, 'isLocked' | 'publishStatus'>): boolean {
  return course.isLocked !== false || course.publishStatus !== 'published';
}

export function sanitizeHttpUrl(raw: string): string {
  const trimmed = raw.trim().slice(0, 500);
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().slice(0, 500);
    }
    return '';
  } catch {
    return '';
  }
}
