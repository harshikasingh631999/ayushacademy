import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, sanitizeDocId } from './firebase';
import { ACADEMIC_PROGRAMS } from '../data/academicPrograms';
import {
  PROGRAM_VIEW_TO_COURSE_ID,
  sanitizeHttpUrl,
  type EdTechBatch,
  type EdTechBatchStatus,
  type EdTechClass,
  type EdTechClassStatus,
  type EdTechClassType,
  type EdTechCourse,
  type EdTechCourseCategory,
  type EdTechCourseEnrollment,
  type EdTechDiscipline,
  type EdTechEnrollmentStatus,
  type EdTechPaymentStatus,
  type EdTechProfYear,
  type EdTechPublishStatus,
} from '../types/edtech';
import type { AcademicProgramIconKey } from '../data/academicPrograms';

const CATEGORY_BY_VIEW: Record<string, EdTechCourseCategory> = {
  'course-first-bhms': 'bhms_first_year',
  'course-second-bhms': 'bhms_second_year',
  'course-third-bhms': 'bhms_third_year',
  'course-final-bhms': 'bhms_final_year',
  'course-bhms-bridge': 'bhms_bridge',
  'course-aiapget': 'aiapget',
};

const DEFAULT_PRICING_BY_CATEGORY: Record<EdTechCourseCategory, { priceInr: number; originalPriceInr: number }> = {
  bhms_first_year: { priceInr: 4999, originalPriceInr: 7999 },
  bhms_second_year: { priceInr: 4999, originalPriceInr: 7999 },
  bhms_third_year: { priceInr: 5499, originalPriceInr: 8999 },
  bhms_final_year: { priceInr: 5999, originalPriceInr: 9999 },
  bhms_bridge: { priceInr: 3999, originalPriceInr: 6999 },
  aiapget: { priceInr: 6999, originalPriceInr: 11999 },
};

/**
 * Default baseline catalog for all 6 Integrated BHMS + AIAPGET programs.
 * All 6 default strictly to LOCKED + COMING SOON until an Admin publishes them.
 */
export function buildDefaultEdTechCourses(): EdTechCourse[] {
  return ACADEMIC_PROGRAMS.map((prog, index) => {
    const id = PROGRAM_VIEW_TO_COURSE_ID[prog.id];
    const category = CATEGORY_BY_VIEW[prog.id] || 'aiapget';
    const pricing = DEFAULT_PRICING_BY_CATEGORY[category];
    return {
      id,
      slug: prog.slug,
      orderIndex: index + 1,
      discipline: 'homoeopathy',
      category,
      profYear: (prog.profYear || 'all') as EdTechProfYear,
      iconKey: prog.iconKey,
      title: prog.title,
      shortTitle: prog.shortTitle,
      subtitle: prog.subtitle,
      description: prog.description,
      durationLabel: prog.durationLabel,
      priceInr: pricing.priceInr,
      originalPriceInr: pricing.originalPriceInr,
      features: prog.features.slice(0, 12),
      isLocked: true,
      publishStatus: 'coming_soon',
      enrollmentEnabled: false,
      paymentReady: true,
      videoReady: true,
      updatedBy: 'system_default',
      persistedInFirestore: false,
    };
  });
}

function clampString(val: string, maxLen: number): string {
  return (val || '').trim().slice(0, maxLen);
}

function normalizeFeatures(features: string[]): string[] {
  return features
    .map((f) => f.trim().slice(0, 480))
    .filter(Boolean)
    .slice(0, 12);
}

export async function fetchEdTechCourses(options?: {
  includeDrafts?: boolean;
}): Promise<EdTechCourse[]> {
  const defaults = buildDefaultEdTechCourses();
  const path = 'edtechCourses';
  try {
    const q = options?.includeDrafts
      ? query(collection(db, path), limit(100))
      : query(
          collection(db, path),
          where('publishStatus', 'in', ['coming_soon', 'published']),
          limit(100)
        );
    const snap = await getDocs(q);
    const map = new Map<string, EdTechCourse>();
    for (const def of defaults) {
      map.set(def.id, def);
    }
    for (const docSnap of snap.docs) {
      const data = docSnap.data() as Omit<EdTechCourse, 'id'>;
      map.set(docSnap.id, {
        ...data,
        id: docSnap.id,
        persistedInFirestore: true,
      });
    }
    return Array.from(map.values()).sort((a, b) => (a.orderIndex || 99) - (b.orderIndex || 99));
  } catch (error) {
    // Public catalog gracefully falls back to locked defaults if offline or uninitialized
    if (options?.includeDrafts) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    return defaults;
  }
}

export async function seedDefaultEdTechCourses(actor: {
  uid: string;
}): Promise<number> {
  const path = 'edtechCourses';
  try {
    const existingSnap = await getDocs(query(collection(db, path), limit(100)));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));
    const defaults = buildDefaultEdTechCourses();
    const batch = writeBatch(db);
    let createdCount = 0;

    for (const course of defaults) {
      if (existingIds.has(course.id)) continue;
      const ref = doc(db, path, course.id);
      batch.set(ref, {
        slug: clampString(course.slug, 80),
        orderIndex: course.orderIndex,
        discipline: course.discipline,
        category: course.category,
        profYear: course.profYear,
        iconKey: course.iconKey,
        title: clampString(course.title, 180),
        shortTitle: clampString(course.shortTitle, 80),
        subtitle: clampString(course.subtitle, 240),
        description: clampString(course.description, 1200),
        durationLabel: clampString(course.durationLabel, 100),
        priceInr: Math.max(0, Math.min(500000, Number(course.priceInr) || 0)),
        originalPriceInr: Math.max(0, Math.min(500000, Number(course.originalPriceInr) || 0)),
        features: normalizeFeatures(course.features),
        isLocked: true,
        publishStatus: 'coming_soon',
        enrollmentEnabled: false,
        paymentReady: true,
        videoReady: true,
        updatedBy: actor.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      createdCount++;
    }

    if (createdCount > 0) {
      await batch.commit();
    }
    return createdCount;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface UpsertEdTechCourseInput {
  id?: string;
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
}

export async function upsertEdTechCourse(
  actor: { uid: string },
  input: UpsertEdTechCourseInput
): Promise<string> {
  const courseId = sanitizeDocId(
    input.id || input.slug || `course_${Date.now()}`
  );
  const path = `edtechCourses/${courseId}`;
  try {
    const ref = doc(db, 'edtechCourses', courseId);
    const existing = await getDoc(ref);
    const basePayload = {
      slug: clampString(input.slug || courseId, 80),
      orderIndex: Math.max(1, Math.min(999, Math.round(Number(input.orderIndex) || 1))),
      discipline: input.discipline,
      category: input.category,
      profYear: input.profYear,
      iconKey: input.iconKey,
      title: clampString(input.title, 180),
      shortTitle: clampString(input.shortTitle || input.title, 80),
      subtitle: clampString(input.subtitle, 240),
      description: clampString(input.description, 1200),
      durationLabel: clampString(input.durationLabel || 'Integrated Program', 100),
      priceInr: Math.max(0, Math.min(500000, Number(input.priceInr) || 0)),
      originalPriceInr: Math.max(0, Math.min(500000, Number(input.originalPriceInr) || 0)),
      features: normalizeFeatures(input.features),
      isLocked: Boolean(input.isLocked),
      publishStatus: input.publishStatus,
      enrollmentEnabled: Boolean(input.enrollmentEnabled) && !input.isLocked && input.publishStatus === 'published',
      paymentReady: Boolean(input.paymentReady),
      videoReady: Boolean(input.videoReady),
      updatedBy: actor.uid,
      updatedAt: serverTimestamp(),
    };

    if (existing.exists()) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return courseId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function setEdTechCourseLockState(
  actor: { uid: string },
  course: EdTechCourse,
  nextState: {
    isLocked: boolean;
    publishStatus: EdTechPublishStatus;
    enrollmentEnabled: boolean;
  }
): Promise<void> {
  await upsertEdTechCourse(actor, {
    id: course.id,
    slug: course.slug,
    orderIndex: course.orderIndex,
    discipline: course.discipline,
    category: course.category,
    profYear: course.profYear,
    iconKey: course.iconKey,
    title: course.title,
    shortTitle: course.shortTitle,
    subtitle: course.subtitle,
    description: course.description,
    durationLabel: course.durationLabel,
    priceInr: course.priceInr,
    originalPriceInr: course.originalPriceInr,
    features: course.features,
    isLocked: nextState.isLocked,
    publishStatus: nextState.publishStatus,
    enrollmentEnabled: nextState.enrollmentEnabled,
    paymentReady: course.paymentReady,
    videoReady: course.videoReady,
  });
}

// ---------------------------------------------------------------------------
// Batches Management
// ---------------------------------------------------------------------------
export async function fetchEdTechBatchesForAdmin(): Promise<EdTechBatch[]> {
  const path = 'edtechBatches';
  try {
    const snap = await getDocs(query(collection(db, path), limit(150)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EdTechBatch, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchEdTechBatchesForFaculty(facultyUid: string): Promise<EdTechBatch[]> {
  const path = 'edtechBatches';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('facultyUid', '==', facultyUid), limit(80))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EdTechBatch, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchEdTechBatchById(batchId: string): Promise<EdTechBatch | null> {
  const safeId = sanitizeDocId(batchId);
  if (!safeId) return null;
  const path = `edtechBatches/${safeId}`;
  try {
    const snap = await getDoc(doc(db, 'edtechBatches', safeId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<EdTechBatch, 'id'>) };
  } catch {
    return null;
  }
}

export interface UpsertEdTechBatchInput {
  id?: string;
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
}

export async function upsertEdTechBatch(
  actor: { uid: string },
  input: UpsertEdTechBatchInput
): Promise<string> {
  const batchId = sanitizeDocId(input.id || `batch_${input.code}_${Date.now()}`);
  const path = `edtechBatches/${batchId}`;
  try {
    const ref = doc(db, 'edtechBatches', batchId);
    const existing = await getDoc(ref);
    const basePayload = {
      courseTitle: clampString(input.courseTitle, 180),
      title: clampString(input.title, 160),
      code: clampString(input.code, 40),
      description: clampString(input.description, 800),
      startDate: clampString(input.startDate, 40),
      endDate: clampString(input.endDate, 40),
      scheduleSummary: clampString(input.scheduleSummary, 240),
      facultyUid: sanitizeDocId(input.facultyUid),
      facultyName: clampString(input.facultyName, 120),
      facultyEmail: clampString(input.facultyEmail, 160),
      status: input.status,
      isLocked: Boolean(input.isLocked),
      maxStudents: Math.max(1, Math.min(50000, Math.round(Number(input.maxStudents) || 500))),
      updatedBy: actor.uid,
      updatedAt: serverTimestamp(),
    };

    if (existing.exists()) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        courseId: sanitizeDocId(input.courseId),
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return batchId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// ---------------------------------------------------------------------------
// Live Classes & Recorded Lectures (Protected Paid Content)
// ---------------------------------------------------------------------------
export async function fetchEdTechClassesForFaculty(facultyUid: string): Promise<EdTechClass[]> {
  const path = 'edtechClasses';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('facultyUid', '==', facultyUid), limit(150))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EdTechClass, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchEdTechClassesForAdmin(): Promise<EdTechClass[]> {
  const path = 'edtechClasses';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EdTechClass, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAuthorizedClassesForCourses(courseIds: string[]): Promise<EdTechClass[]> {
  if (courseIds.length === 0) return [];
  const results: EdTechClass[] = [];
  for (const rawCourseId of courseIds.slice(0, 10)) {
    const courseId = sanitizeDocId(rawCourseId);
    try {
      const snap = await getDocs(
        query(
          collection(db, 'edtechClasses'),
          where('courseId', '==', courseId),
          where('isPublished', '==', true),
          limit(60)
        )
      );
      for (const d of snap.docs) {
        results.push({ id: d.id, ...(d.data() as Omit<EdTechClass, 'id'>) });
      }
    } catch {
      // Silently skip locked or unauthorized courses without exposing data
    }
  }
  return results.sort((a, b) => (a.scheduledAtIso || '').localeCompare(b.scheduledAtIso || ''));
}

export interface CreateEdTechClassInput {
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
}

export async function createEdTechClass(input: CreateEdTechClassInput): Promise<string> {
  const classId = sanitizeDocId(`cls_${input.classType}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const path = `edtechClasses/${classId}`;
  try {
    await setDoc(doc(db, 'edtechClasses', classId), {
      courseId: sanitizeDocId(input.courseId),
      batchId: sanitizeDocId(input.batchId),
      subjectCode: clampString(input.subjectCode, 40),
      subjectName: clampString(input.subjectName, 160),
      chapter: clampString(input.chapter, 160),
      title: clampString(input.title, 200),
      description: clampString(input.description, 1000),
      classType: input.classType,
      scheduledAtIso: clampString(input.scheduledAtIso, 64),
      durationMins: Math.max(5, Math.min(480, Math.round(Number(input.durationMins) || 60))),
      meetingUrl: sanitizeHttpUrl(input.meetingUrl),
      videoUrl: sanitizeHttpUrl(input.videoUrl),
      notesPdfUrl: sanitizeHttpUrl(input.notesPdfUrl),
      facultyUid: sanitizeDocId(input.facultyUid),
      facultyName: clampString(input.facultyName, 120),
      status: input.status,
      isPublished: Boolean(input.isPublished),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return classId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateEdTechClassStatus(
  classId: string,
  updates: Partial<
    Pick<
      EdTechClass,
      'status' | 'isPublished' | 'meetingUrl' | 'videoUrl' | 'notesPdfUrl' | 'scheduledAtIso'
    >
  >
): Promise<void> {
  const safeId = sanitizeDocId(classId);
  const path = `edtechClasses/${safeId}`;
  try {
    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.isPublished !== undefined) payload.isPublished = Boolean(updates.isPublished);
    if (updates.meetingUrl !== undefined) payload.meetingUrl = sanitizeHttpUrl(updates.meetingUrl);
    if (updates.videoUrl !== undefined) payload.videoUrl = sanitizeHttpUrl(updates.videoUrl);
    if (updates.notesPdfUrl !== undefined) payload.notesPdfUrl = sanitizeHttpUrl(updates.notesPdfUrl);
    if (updates.scheduledAtIso !== undefined) payload.scheduledAtIso = clampString(updates.scheduledAtIso, 64);
    await updateDoc(doc(db, 'edtechClasses', safeId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ---------------------------------------------------------------------------
// Protected Course Enrollments & Payments Ledger
// ---------------------------------------------------------------------------
export async function fetchMyEdTechEnrollments(
  studentUid: string
): Promise<EdTechCourseEnrollment[]> {
  const path = 'edtechCourseEnrollments';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('studentUid', '==', studentUid), limit(50))
    );
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<EdTechCourseEnrollment, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllEdTechEnrollments(): Promise<EdTechCourseEnrollment[]> {
  const path = 'edtechCourseEnrollments';
  try {
    const snap = await getDocs(query(collection(db, path), limit(250)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<EdTechCourseEnrollment, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function requestEdTechCourseEnrollment(
  student: { uid: string; fullName: string; email: string },
  course: EdTechCourse,
  notes = ''
): Promise<string> {
  if (course.isLocked || course.publishStatus !== 'published' || !course.enrollmentEnabled) {
    throw new Error('This course is currently Coming Soon / Locked and enrollment is disabled.');
  }
  const enrollmentId = `${sanitizeDocId(student.uid)}__${sanitizeDocId(course.id)}`;
  const path = `edtechCourseEnrollments/${enrollmentId}`;
  try {
    await setDoc(doc(db, 'edtechCourseEnrollments', enrollmentId), {
      studentUid: sanitizeDocId(student.uid),
      studentName: clampString(student.fullName, 120),
      studentEmail: clampString(student.email, 160),
      courseId: sanitizeDocId(course.id),
      courseTitle: clampString(course.title, 180),
      batchId: '',
      batchTitle: '',
      status: 'pending',
      paymentStatus: 'pending',
      amountPaidInr: 0,
      paymentReference: '',
      grantedByUid: '',
      grantedByEmail: '',
      notes: clampString(notes, 500),
      enrolledAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return enrollmentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export interface AdminEnrollStudentInput {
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
  notes: string;
}

export async function upsertCourseEnrollmentByAdmin(
  admin: { uid: string; email: string },
  input: AdminEnrollStudentInput
): Promise<string> {
  const safeStudentUid = sanitizeDocId(input.studentUid);
  const safeCourseId = sanitizeDocId(input.courseId);
  const enrollmentId = `${safeStudentUid}__${safeCourseId}`;
  const path = `edtechCourseEnrollments/${enrollmentId}`;
  try {
    const ref = doc(db, 'edtechCourseEnrollments', enrollmentId);
    const existing = await getDoc(ref);
    const common = {
      studentName: clampString(input.studentName, 120),
      studentEmail: clampString(input.studentEmail, 160),
      courseTitle: clampString(input.courseTitle, 180),
      batchId: input.batchId ? sanitizeDocId(input.batchId) : '',
      batchTitle: clampString(input.batchTitle, 160),
      status: input.status,
      paymentStatus: input.paymentStatus,
      amountPaidInr: Math.max(0, Math.min(500000, Number(input.amountPaidInr) || 0)),
      paymentReference: clampString(input.paymentReference, 120),
      grantedByUid: sanitizeDocId(admin.uid),
      grantedByEmail: clampString(admin.email, 160),
      notes: clampString(input.notes, 500),
      updatedAt: serverTimestamp(),
    };
    if (existing.exists()) {
      await updateDoc(ref, common);
    } else {
      await setDoc(ref, {
        studentUid: safeStudentUid,
        courseId: safeCourseId,
        ...common,
        enrolledAt: serverTimestamp(),
      });
    }
    return enrollmentId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
