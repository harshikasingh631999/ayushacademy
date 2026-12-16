import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType, sanitizeDocId } from './firebase';
import {
  CourseAccessHistoryAction,
  CourseAccessHistoryEntry,
  CourseConfig,
  CourseEnrollment,
  CoursePaymentRequest,
  DEFAULT_NTET_COURSE_CONFIG,
  isFreeNtetTest,
  NTET_COURSE_ID,
  PublicNtetOverview,
} from '../types/courseAccess';

function toIsoOrNull(val: unknown): string | null {
  if (!val) return null;
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof val === 'string') return val;
  return null;
}

function toIsoRequired(val: unknown): string {
  return toIsoOrNull(val) ?? new Date().toISOString();
}

export function getNtetEnrollmentDocId(uid: string): string {
  return `${uid}__${NTET_COURSE_ID}`;
}

// ---------------------------------------------------------------------------
// 1. Public Course Config & Public Metadata Preview (ZERO Protected Content)
// ---------------------------------------------------------------------------

export async function fetchNtetCourseConfig(): Promise<CourseConfig> {
  const path = `courseConfigs/${NTET_COURSE_ID}`;
  try {
    const snap = await getDoc(doc(db, 'courseConfigs', NTET_COURSE_ID));
    if (!snap.exists()) {
      return { ...DEFAULT_NTET_COURSE_CONFIG };
    }
    const d = snap.data();
    const rawPrice = Number.isFinite(Number(d.priceInr))
      ? Number(d.priceInr)
      : DEFAULT_NTET_COURSE_CONFIG.priceInr;
    const rawOriginal = Number.isFinite(Number(d.originalPriceInr))
      ? Number(d.originalPriceInr)
      : DEFAULT_NTET_COURSE_CONFIG.originalPriceInr;
    const isLegacyDefault =
      (rawPrice === 999 && rawOriginal === 1999) || (rawPrice === 199 && rawOriginal === 499);

    return {
      courseId: String(d.courseId || NTET_COURSE_ID),
      title: String(d.title || DEFAULT_NTET_COURSE_CONFIG.title),
      subtitle: String(d.subtitle ?? DEFAULT_NTET_COURSE_CONFIG.subtitle),
      description: String(d.description ?? DEFAULT_NTET_COURSE_CONFIG.description),
      priceInr: isLegacyDefault ? DEFAULT_NTET_COURSE_CONFIG.priceInr : rawPrice,
      originalPriceInr: isLegacyDefault ? DEFAULT_NTET_COURSE_CONFIG.originalPriceInr : rawOriginal,
      currency: 'INR',
      defaultValidityDays: Number.isFinite(Number(d.defaultValidityDays))
        ? Number(d.defaultValidityDays)
        : DEFAULT_NTET_COURSE_CONFIG.defaultValidityDays,
      upiId: String(d.upiId ?? DEFAULT_NTET_COURSE_CONFIG.upiId),
      upiAccountName: String(d.upiAccountName ?? DEFAULT_NTET_COURSE_CONFIG.upiAccountName),
      bankDetails: String(d.bankDetails ?? DEFAULT_NTET_COURSE_CONFIG.bankDetails),
      paymentInstructions: String(
        d.paymentInstructions ?? DEFAULT_NTET_COURSE_CONFIG.paymentInstructions
      ),
      supportContact: String(d.supportContact ?? DEFAULT_NTET_COURSE_CONFIG.supportContact),
      active: d.active !== false,
      updatedAt: toIsoOrNull(d.updatedAt) ?? undefined,
      updatedBy: typeof d.updatedBy === 'string' ? d.updatedBy : undefined,
    };
  } catch (err) {
    console.warn(`Using default NTET course config (${path}):`, err);
    return { ...DEFAULT_NTET_COURSE_CONFIG };
  }
}

export async function saveNtetCourseConfigAdmin(
  config: Omit<CourseConfig, 'updatedAt' | 'updatedBy'>,
  adminUid: string
): Promise<CourseConfig> {
  const path = `courseConfigs/${NTET_COURSE_ID}`;
  try {
    const payload = {
      courseId: NTET_COURSE_ID,
      title: config.title.trim().slice(0, 160),
      subtitle: config.subtitle.trim().slice(0, 240),
      description: config.description.trim().slice(0, 2000),
      priceInr: Math.max(0, Math.min(500000, Math.round(Number(config.priceInr) || 0))),
      originalPriceInr: Math.max(
        0,
        Math.min(500000, Math.round(Number(config.originalPriceInr) || 0))
      ),
      currency: 'INR' as const,
      defaultValidityDays: Math.max(
        0,
        Math.min(3650, Math.round(Number(config.defaultValidityDays) || 0))
      ),
      upiId: config.upiId.trim().slice(0, 120),
      upiAccountName: config.upiAccountName.trim().slice(0, 120),
      bankDetails: config.bankDetails.trim().slice(0, 600),
      paymentInstructions: config.paymentInstructions.trim().slice(0, 2000),
      supportContact: config.supportContact.trim().slice(0, 240),
      active: config.active !== false,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    };

    await setDoc(doc(db, 'courseConfigs', NTET_COURSE_ID), payload);
    return {
      ...payload,
      updatedAt: new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

async function buildBuiltInPublicOverview(): Promise<PublicNtetOverview> {
  try {
    const { NTET_SEED_TESTS } = await import('../data/ntetSeedPapers');
    const modules = NTET_SEED_TESTS.filter((t) => t.status === 'published').map((t) => ({
      id: t.id,
      title: t.title,
      category: t.category,
      examYear: t.examYear,
      totalQuestions: t.totalQuestions,
      totalMarks: t.totalMarks,
      durationMins: t.durationMins,
      status: t.status,
      isFree: isFreeNtetTest(t.id),
    }));
    const pyqCount = modules.filter((m) => m.category === 'previous_year').length;
    const mockCount = modules.filter((m) => m.category !== 'previous_year').length;
    const totalQuestions = modules.reduce((acc, m) => acc + m.totalQuestions, 0);
    return {
      courseId: NTET_COURSE_ID,
      totalTests: modules.length,
      pyqCount,
      mockCount,
      totalQuestions,
      modules,
    };
  } catch {
    return {
      courseId: NTET_COURSE_ID,
      totalTests: 8,
      pyqCount: 3,
      mockCount: 5,
      totalQuestions: 754,
      modules: [],
    };
  }
}

export async function fetchPublicNtetOverview(): Promise<PublicNtetOverview> {
  try {
    const res = await fetch('/api/ntet/public-overview');
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.toLowerCase().includes('application/json')) {
      return await buildBuiltInPublicOverview();
    }
    const raw = (await res.json()) as Partial<PublicNtetOverview> | null;
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.modules) || raw.modules.length === 0) {
      return await buildBuiltInPublicOverview();
    }
    const fallback = await buildBuiltInPublicOverview();
    return {
      courseId: NTET_COURSE_ID,
      totalTests: typeof raw.totalTests === 'number' ? raw.totalTests : fallback.totalTests,
      pyqCount: typeof raw.pyqCount === 'number' ? raw.pyqCount : fallback.pyqCount,
      mockCount: typeof raw.mockCount === 'number' ? raw.mockCount : fallback.mockCount,
      totalQuestions:
        typeof raw.totalQuestions === 'number' ? raw.totalQuestions : fallback.totalQuestions,
      modules: raw.modules,
    };
  } catch {
    return await buildBuiltInPublicOverview();
  }
}

// ---------------------------------------------------------------------------
// 2. Student Enrollment & Payment Request Queries / Submission
// ---------------------------------------------------------------------------

function mapEnrollmentDoc(id: string, d: Record<string, unknown>): CourseEnrollment {
  return {
    id,
    userId: String(d.userId || ''),
    courseId: NTET_COURSE_ID,
    studentName: String(d.studentName || ''),
    studentEmail: String(d.studentEmail || ''),
    mobileNumber: String(d.mobileNumber || ''),
    paymentStatus: (d.paymentStatus as CourseEnrollment['paymentStatus']) || 'UNPAID',
    accessStatus: (d.accessStatus as CourseEnrollment['accessStatus']) || 'LOCKED',
    latestRequestId: String(d.latestRequestId || ''),
    latestTransactionId: String(d.latestTransactionId || ''),
    purchaseDate: toIsoOrNull(d.purchaseDate),
    approvedAt: toIsoOrNull(d.approvedAt),
    approvedBy: String(d.approvedBy || ''),
    approvedByEmail: String(d.approvedByEmail || ''),
    expiryDate: toIsoOrNull(d.expiryDate),
    adminNote: String(d.adminNote || ''),
    updatedAt: toIsoRequired(d.updatedAt),
  };
}

function mapPaymentRequestDoc(id: string, d: Record<string, unknown>): CoursePaymentRequest {
  return {
    id,
    userId: String(d.userId || ''),
    courseId: NTET_COURSE_ID,
    courseTitle: String(d.courseTitle || DEFAULT_NTET_COURSE_CONFIG.title),
    studentName: String(d.studentName || ''),
    studentEmail: String(d.studentEmail || ''),
    mobileNumber: String(d.mobileNumber || ''),
    studentMessage: String(d.studentMessage || ''),
    transactionId: String(d.transactionId || ''),
    amountPaid: Number(d.amountPaid) || 0,
    screenshotFileName: String(d.screenshotFileName || ''),
    paymentStatus: (d.paymentStatus as CoursePaymentRequest['paymentStatus']) || 'PENDING',
    adminNote: String(d.adminNote || ''),
    validityDays: Number(d.validityDays) || 0,
    expiryDate: toIsoOrNull(d.expiryDate),
    submittedAt: toIsoRequired(d.submittedAt),
    reviewedAt: toIsoOrNull(d.reviewedAt),
    reviewedBy: String(d.reviewedBy || ''),
    reviewedByEmail: String(d.reviewedByEmail || ''),
    updatedAt: toIsoRequired(d.updatedAt),
  };
}

function mapHistoryDoc(id: string, d: Record<string, unknown>): CourseAccessHistoryEntry {
  return {
    id,
    userId: String(d.userId || ''),
    courseId: NTET_COURSE_ID,
    studentName: String(d.studentName || ''),
    studentEmail: String(d.studentEmail || ''),
    requestId: String(d.requestId || ''),
    action: (d.action as CourseAccessHistoryAction) || 'SUBMITTED',
    actorUid: String(d.actorUid || ''),
    actorEmail: String(d.actorEmail || ''),
    note: String(d.note || ''),
    expiryDate: toIsoOrNull(d.expiryDate),
    createdAt: toIsoRequired(d.createdAt),
  };
}

export async function fetchMyNtetEnrollment(uid: string | null): Promise<CourseEnrollment | null> {
  if (!uid) return null;
  const docId = getNtetEnrollmentDocId(uid);
  const path = `courseEnrollments/${docId}`;
  try {
    const snap = await getDoc(doc(db, 'courseEnrollments', docId));
    if (!snap.exists()) return null;
    return mapEnrollmentDoc(snap.id, snap.data());
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function fetchMyNtetPaymentRequests(
  uid: string | null
): Promise<CoursePaymentRequest[]> {
  if (!uid) return [];
  const path = 'coursePaymentRequests';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => mapPaymentRequestDoc(docSnap.id, docSnap.data()))
      .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Failed to read selected screenshot file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadPaymentScreenshotFile(file: File): Promise<{
  fileName: string;
  sizeBytes: number;
  mimeType: string;
}> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Please sign in before uploading a payment screenshot.');
  }

  const allowedTypes = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
  if (!allowedTypes.has(file.type.toLowerCase())) {
    throw new Error('Please upload a JPG, PNG, or WEBP image screenshot.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Payment screenshot must be 5 MB or smaller.');
  }

  const imageBase64 = await fileToDataUrl(file);
  const res = await fetch('/api/ntet/payment-screenshots', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ imageBase64 }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    fileName?: string;
    sizeBytes?: number;
    mimeType?: string;
    error?: string;
  };
  if (!res.ok || !data.fileName) {
    throw new Error(data.error || 'Failed to upload payment screenshot.');
  }

  return {
    fileName: data.fileName,
    sizeBytes: Number(data.sizeBytes) || file.size,
    mimeType: String(data.mimeType || file.type),
  };
}

export async function fetchProtectedScreenshotBlobUrl(fileName: string): Promise<string> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Authentication required to view payment screenshot.');
  }
  const res = await fetch(`/api/ntet/payment-screenshots/${encodeURIComponent(fileName)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(err.error || 'Unable to load payment screenshot.');
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export async function submitNtetEnrollmentRequest(params: {
  studentName: string;
  courseTitle?: string;
  studentMessage?: string;
  mobileNumber?: string;
}): Promise<{ requestId: string; enrollmentId: string }> {
  const user = auth.currentUser;
  if (!user || !user.email) {
    throw new Error('Please log in to your student account to submit an enrollment request.');
  }

  const uid = user.uid;
  const email = user.email;
  const cleanName = params.studentName.trim().slice(0, 120);
  const cleanCourseTitle = (params.courseTitle || DEFAULT_NTET_COURSE_CONFIG.title)
    .trim()
    .slice(0, 160);
  const cleanMessage = (params.studentMessage || '').trim().slice(0, 1000);
  const cleanMobile = (params.mobileNumber || '').trim().slice(0, 20);

  if (cleanName.length < 2) throw new Error('Please enter your full name.');

  // Prevent duplicate pending requests or redundant submissions when already approved
  const existingEnrollment = await fetchMyNtetEnrollment(uid);
  if (existingEnrollment) {
    if (existingEnrollment.accessStatus === 'PENDING') {
      throw new Error(
        'You already have a pending enrollment request for this course. Please wait for admin approval.'
      );
    }
    if (
      existingEnrollment.accessStatus === 'ACTIVE' &&
      (!existingEnrollment.expiryDate || Date.parse(existingEnrollment.expiryDate) > Date.now())
    ) {
      throw new Error('Your NTET course access is already approved and active.');
    }
  }

  const requestId = sanitizeDocId(
    `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );
  const enrollmentId = getNtetEnrollmentDocId(uid);
  const eventId = sanitizeDocId(
    `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );

  try {
    const batch = writeBatch(db);

    batch.set(doc(db, 'coursePaymentRequests', requestId), {
      userId: uid,
      courseId: NTET_COURSE_ID,
      courseTitle: cleanCourseTitle,
      studentName: cleanName,
      studentEmail: email,
      mobileNumber: cleanMobile,
      studentMessage: cleanMessage,
      transactionId: '',
      amountPaid: 0,
      screenshotFileName: '',
      paymentStatus: 'PENDING',
      adminNote: '',
      validityDays: 0,
      expiryDate: null,
      submittedAt: serverTimestamp(),
      reviewedAt: null,
      reviewedBy: '',
      reviewedByEmail: '',
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseEnrollments', enrollmentId), {
      userId: uid,
      courseId: NTET_COURSE_ID,
      studentName: cleanName,
      studentEmail: email,
      mobileNumber: cleanMobile,
      paymentStatus: 'PENDING',
      accessStatus: 'PENDING',
      latestRequestId: requestId,
      latestTransactionId: '',
      purchaseDate: serverTimestamp(),
      approvedAt: null,
      approvedBy: '',
      approvedByEmail: '',
      expiryDate: null,
      adminNote: '',
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseAccessHistory', eventId), {
      userId: uid,
      courseId: NTET_COURSE_ID,
      studentName: cleanName,
      studentEmail: email,
      requestId,
      action: 'SUBMITTED',
      actorUid: uid,
      actorEmail: email,
      note: cleanMessage
        ? `Requested ${cleanCourseTitle}: ${cleanMessage.slice(0, 380)}`
        : `Requested manual enrollment for ${cleanCourseTitle}`,
      expiryDate: null,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
    return { requestId, enrollmentId };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `coursePaymentRequests/${requestId}`);
  }
}

export async function submitNtetPurchaseRequest(params: {
  studentName: string;
  mobileNumber?: string;
  transactionId?: string;
  amountPaid?: number;
  screenshotFileName?: string;
  courseTitle?: string;
  studentMessage?: string;
}): Promise<{ requestId: string; enrollmentId: string }> {
  return submitNtetEnrollmentRequest({
    studentName: params.studentName,
    courseTitle: params.courseTitle,
    studentMessage: params.studentMessage,
    mobileNumber: params.mobileNumber,
  });
}

// ---------------------------------------------------------------------------
// 3. Admin Approval, Rejection, Revocation, Expiry Management & Audit Trail
// ---------------------------------------------------------------------------

export async function fetchAllPaymentRequestsAdmin(): Promise<CoursePaymentRequest[]> {
  const path = 'coursePaymentRequests';
  try {
    const q = query(collection(db, path), orderBy('submittedAt', 'desc'), limit(250));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => mapPaymentRequestDoc(docSnap.id, docSnap.data()));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchAllCourseEnrollmentsAdmin(): Promise<CourseEnrollment[]> {
  const path = 'courseEnrollments';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(250));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => mapEnrollmentDoc(docSnap.id, docSnap.data()));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchCourseAccessHistoryAdmin(): Promise<CourseAccessHistoryEntry[]> {
  const path = 'courseAccessHistory';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(250));
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => mapHistoryDoc(docSnap.id, docSnap.data()));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

function buildExpiryTimestamp(validityDays: number, customExpiryDateStr?: string): Timestamp | null {
  if (customExpiryDateStr && customExpiryDateStr.trim()) {
    // End of selected calendar day in local time
    const parsed = new Date(`${customExpiryDateStr.trim()}T23:59:59`);
    if (!Number.isNaN(parsed.getTime())) {
      return Timestamp.fromDate(parsed);
    }
  }
  const safeDays = Math.max(0, Math.min(3650, Math.round(Number(validityDays) || 0)));
  if (safeDays <= 0) return null; // Lifetime access
  const target = new Date(Date.now() + safeDays * 24 * 60 * 60 * 1000);
  return Timestamp.fromDate(target);
}

export async function approvePurchaseRequestAdmin(params: {
  request: CoursePaymentRequest;
  adminActor: { uid: string; email: string };
  validityDays: number;
  customExpiryDate?: string;
  adminNote: string;
}): Promise<void> {
  const { request, adminActor, validityDays, customExpiryDate, adminNote } = params;
  const enrollmentId = getNtetEnrollmentDocId(request.userId);
  const eventId = sanitizeDocId(
    `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );
  const expiryTs = buildExpiryTimestamp(validityDays, customExpiryDate);
  const cleanNote = adminNote.trim().slice(0, 500);
  const safeDays = Math.max(0, Math.min(3650, Math.round(Number(validityDays) || 0)));

  try {
    const batch = writeBatch(db);

    batch.update(doc(db, 'coursePaymentRequests', request.id), {
      paymentStatus: 'APPROVED',
      adminNote: cleanNote,
      validityDays: safeDays,
      expiryDate: expiryTs,
      reviewedAt: serverTimestamp(),
      reviewedBy: adminActor.uid,
      reviewedByEmail: adminActor.email,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseEnrollments', enrollmentId), {
      userId: request.userId,
      courseId: NTET_COURSE_ID,
      studentName: request.studentName,
      studentEmail: request.studentEmail,
      mobileNumber: request.mobileNumber,
      paymentStatus: 'APPROVED',
      accessStatus: 'ACTIVE',
      latestRequestId: request.id,
      latestTransactionId: request.transactionId,
      purchaseDate: Timestamp.fromDate(new Date(request.submittedAt)),
      approvedAt: serverTimestamp(),
      approvedBy: adminActor.uid,
      approvedByEmail: adminActor.email,
      expiryDate: expiryTs,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseAccessHistory', eventId), {
      userId: request.userId,
      courseId: NTET_COURSE_ID,
      studentName: request.studentName,
      studentEmail: request.studentEmail,
      requestId: request.id,
      action: 'APPROVED',
      actorUid: adminActor.uid,
      actorEmail: adminActor.email,
      note: cleanNote || 'NTET course enrollment approved and access activated.',
      expiryDate: expiryTs,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `coursePaymentRequests/${request.id}`);
  }
}

export async function rejectPurchaseRequestAdmin(params: {
  request: CoursePaymentRequest;
  adminActor: { uid: string; email: string };
  adminNote: string;
}): Promise<void> {
  const { request, adminActor, adminNote } = params;
  const enrollmentId = getNtetEnrollmentDocId(request.userId);
  const eventId = sanitizeDocId(
    `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );
  const cleanNote = adminNote.trim().slice(0, 500);

  try {
    const batch = writeBatch(db);

    batch.update(doc(db, 'coursePaymentRequests', request.id), {
      paymentStatus: 'REJECTED',
      adminNote: cleanNote,
      validityDays: 0,
      expiryDate: null,
      reviewedAt: serverTimestamp(),
      reviewedBy: adminActor.uid,
      reviewedByEmail: adminActor.email,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseEnrollments', enrollmentId), {
      userId: request.userId,
      courseId: NTET_COURSE_ID,
      studentName: request.studentName,
      studentEmail: request.studentEmail,
      mobileNumber: request.mobileNumber,
      paymentStatus: 'REJECTED',
      accessStatus: 'REJECTED',
      latestRequestId: request.id,
      latestTransactionId: request.transactionId,
      purchaseDate: Timestamp.fromDate(new Date(request.submittedAt)),
      approvedAt: null,
      approvedBy: adminActor.uid,
      approvedByEmail: adminActor.email,
      expiryDate: null,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseAccessHistory', eventId), {
      userId: request.userId,
      courseId: NTET_COURSE_ID,
      studentName: request.studentName,
      studentEmail: request.studentEmail,
      requestId: request.id,
      action: 'REJECTED',
      actorUid: adminActor.uid,
      actorEmail: adminActor.email,
      note: cleanNote || 'NTET course enrollment request rejected by administrator.',
      expiryDate: null,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `coursePaymentRequests/${request.id}`);
  }
}

export async function revokeEnrollmentAccessAdmin(params: {
  enrollment: CourseEnrollment;
  adminActor: { uid: string; email: string };
  adminNote: string;
}): Promise<void> {
  const { enrollment, adminActor, adminNote } = params;
  const eventId = sanitizeDocId(
    `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );
  const cleanNote = adminNote.trim().slice(0, 500);

  try {
    const batch = writeBatch(db);

    batch.update(doc(db, 'courseEnrollments', enrollment.id), {
      paymentStatus: 'REVOKED',
      accessStatus: 'REVOKED',
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'courseAccessHistory', eventId), {
      userId: enrollment.userId,
      courseId: NTET_COURSE_ID,
      studentName: enrollment.studentName,
      studentEmail: enrollment.studentEmail,
      requestId: enrollment.latestRequestId,
      action: 'REVOKED',
      actorUid: adminActor.uid,
      actorEmail: adminActor.email,
      note: cleanNote || 'Course access revoked by administrator.',
      expiryDate: null,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `courseEnrollments/${enrollment.id}`);
  }
}

export async function updateEnrollmentValidityAdmin(params: {
  enrollment: CourseEnrollment;
  adminActor: { uid: string; email: string };
  validityDays: number;
  customExpiryDate?: string;
  reactivate: boolean;
  adminNote: string;
}): Promise<void> {
  const { enrollment, adminActor, validityDays, customExpiryDate, reactivate, adminNote } = params;
  const eventId = sanitizeDocId(
    `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  );
  const expiryTs = buildExpiryTimestamp(validityDays, customExpiryDate);
  const cleanNote = adminNote.trim().slice(0, 500);

  try {
    const batch = writeBatch(db);

    const updatePayload: Record<string, unknown> = {
      expiryDate: expiryTs,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    };

    if (reactivate) {
      updatePayload.paymentStatus = 'APPROVED';
      updatePayload.accessStatus = 'ACTIVE';
      updatePayload.approvedAt = serverTimestamp();
      updatePayload.approvedBy = adminActor.uid;
      updatePayload.approvedByEmail = adminActor.email;
    }

    batch.update(doc(db, 'courseEnrollments', enrollment.id), updatePayload);

    batch.set(doc(db, 'courseAccessHistory', eventId), {
      userId: enrollment.userId,
      courseId: NTET_COURSE_ID,
      studentName: enrollment.studentName,
      studentEmail: enrollment.studentEmail,
      requestId: enrollment.latestRequestId,
      action: reactivate ? 'REACTIVATED' : 'EXPIRY_UPDATED',
      actorUid: adminActor.uid,
      actorEmail: adminActor.email,
      note:
        cleanNote ||
        (reactivate
          ? 'Course access reactivated by administrator.'
          : 'Course validity / expiry date updated by administrator.'),
      expiryDate: expiryTs,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `courseEnrollments/${enrollment.id}`);
  }
}
