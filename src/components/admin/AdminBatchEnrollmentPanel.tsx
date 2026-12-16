import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  Layers,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  Save,
  Shield,
  Unlock,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import {
  fetchAllEdTechEnrollments,
  fetchEdTechBatchesForAdmin,
  fetchEdTechCourses,
  upsertCourseEnrollmentByAdmin,
  upsertEdTechBatch,
} from '../../lib/edtechService';
import { updateUserRoleByAdmin } from '../../lib/firestoreService';
import type {
  EdTechBatch,
  EdTechBatchStatus,
  EdTechCourse,
  EdTechCourseEnrollment,
  EdTechEnrollmentStatus,
  EdTechPaymentStatus,
} from '../../types/edtech';
import type { SuperAdminStudentSummary } from '../../types/superAdmin';
import type { UserRole } from '../../types/academy';

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand';

type SubTab = 'batches' | 'enrollments' | 'faculty';

interface AdminBatchEnrollmentPanelProps {
  initialTab?: SubTab;
  students: SuperAdminStudentSummary[];
  onRefreshStudents?: () => void;
}

export const AdminBatchEnrollmentPanel: React.FC<AdminBatchEnrollmentPanelProps> = ({
  initialTab = 'batches',
  students,
  onRefreshStudents,
}) => {
  const { firebaseUser, profile, showToast } = useAcademy();
  const [tab, setTab] = useState<SubTab>(initialTab);
  const [courses, setCourses] = useState<EdTechCourse[]>([]);
  const [batches, setBatches] = useState<EdTechBatch[]>([]);
  const [enrollments, setEnrollments] = useState<EdTechCourseEnrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Batch creation state
  const [batchFormOpen, setBatchFormOpen] = useState(false);
  const [batchDraft, setBatchDraft] = useState({
    id: '',
    courseId: 'bhms_first_year',
    title: '',
    code: '',
    description: '',
    startDate: '',
    endDate: '',
    scheduleSummary: 'Mon–Fri · 6:00 PM – 8:00 PM IST',
    status: 'upcoming' as EdTechBatchStatus,
    isLocked: true,
    facultyUid: '',
    maxStudents: 500,
  });

  // Manual student enrollment / payment state
  const [enrollForm, setEnrollForm] = useState({
    studentUid: '',
    courseId: 'bhms_first_year',
    batchId: '',
    status: 'active' as EdTechEnrollmentStatus,
    paymentStatus: 'paid' as EdTechPaymentStatus,
    amountPaidInr: 0,
    paymentReference: '',
    notes: '',
  });

  // Role search filter for faculty tab
  const [facultySearch, setFacultySearch] = useState('');
  const [roleBusyUid, setRoleBusyUid] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [cList, bList, eList] = await Promise.all([
        fetchEdTechCourses({ includeDrafts: true }),
        fetchEdTechBatchesForAdmin(),
        fetchAllEdTechEnrollments(),
      ]);
      setCourses(cList);
      setBatches(bList);
      setEnrollments(eList);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const courseById = useMemo(() => {
    const map = new Map<string, EdTechCourse>();
    for (const c of courses) map.set(c.id, c);
    return map;
  }, [courses]);

  const batchById = useMemo(() => {
    const map = new Map<string, EdTechBatch>();
    for (const b of batches) map.set(b.id, b);
    return map;
  }, [batches]);

  const facultyMembers = useMemo(
    () =>
      students.filter(
        (u) => u.role === 'faculty' || u.role === 'content_manager' || u.role === 'super_admin'
      ),
    [students]
  );

  const filteredDirectory = useMemo(() => {
    const q = facultySearch.trim().toLowerCase();
    if (!q) return students.slice(0, 40);
    return students
      .filter(
        (u) =>
          u.fullName.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [students, facultySearch]);

  const totalCollectedInr = useMemo(
    () =>
      enrollments
        .filter((e) => e.paymentStatus === 'paid')
        .reduce((acc, e) => acc + (Number(e.amountPaidInr) || 0), 0),
    [enrollments]
  );

  const handleSaveBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    if (batchDraft.title.trim().length < 3) {
      showToast('Batch title must be at least 3 characters.');
      return;
    }
    const course = courseById.get(batchDraft.courseId);
    const assignedFaculty = students.find((s) => s.uid === batchDraft.facultyUid);

    setSaving(true);
    try {
      await upsertEdTechBatch(
        { uid: firebaseUser.uid },
        {
          id: batchDraft.id.trim() || undefined,
          courseId: batchDraft.courseId,
          courseTitle: course?.shortTitle || course?.title || batchDraft.courseId,
          title: batchDraft.title.trim(),
          code: batchDraft.code.trim().toUpperCase() || `AU-${Date.now().toString().slice(-4)}`,
          description: batchDraft.description.trim(),
          startDate: batchDraft.startDate,
          endDate: batchDraft.endDate,
          scheduleSummary: batchDraft.scheduleSummary.trim(),
          facultyUid: assignedFaculty?.uid || firebaseUser.uid,
          facultyName: assignedFaculty?.fullName || profile?.fullName || 'AYUSH Faculty',
          facultyEmail: assignedFaculty?.email || profile?.email || firebaseUser.email || '',
          status: batchDraft.status,
          isLocked: batchDraft.isLocked,
          maxStudents: Math.max(1, Number(batchDraft.maxStudents) || 500),
        }
      );

      setBatchFormOpen(false);
      await loadData();
      showToast(`Saved batch "${batchDraft.title.trim()}" to Firestore.`);
    } finally {
      setSaving(false);
    }
  };

  const handleManualEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    const student = students.find((s) => s.uid === enrollForm.studentUid);
    if (!student) {
      showToast('Select a registered student to enroll.');
      return;
    }
    const course = courseById.get(enrollForm.courseId);
    const batch = enrollForm.batchId ? batchById.get(enrollForm.batchId) : undefined;
    setSaving(true);
    try {
      await upsertCourseEnrollmentByAdmin(
        {
          uid: firebaseUser.uid,
          email: profile?.email || firebaseUser.email || '',
        },
        {
          studentUid: student.uid,
          studentName: student.fullName || student.email,
          studentEmail: student.email,
          courseId: enrollForm.courseId,
          courseTitle: course?.title || enrollForm.courseId,
          batchId: batch?.id || '',
          batchTitle: batch?.title || '',
          status: enrollForm.status,
          paymentStatus: enrollForm.paymentStatus,
          amountPaidInr: Math.max(0, Number(enrollForm.amountPaidInr) || 0),
          paymentReference: enrollForm.paymentReference.trim(),
          notes: enrollForm.notes.trim(),
        }
      );
      setEnrollForm((prev) => ({
        ...prev,
        studentUid: '',
        paymentReference: '',
        notes: '',
      }));
      await loadData();
      showToast(`Enrollment saved for ${student.fullName || student.email}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateEnrollmentStatus = async (
    enr: EdTechCourseEnrollment,
    status: EdTechEnrollmentStatus,
    paymentStatus?: EdTechPaymentStatus
  ) => {
    if (!firebaseUser) return;
    setSaving(true);
    try {
      await upsertCourseEnrollmentByAdmin(
        {
          uid: firebaseUser.uid,
          email: profile?.email || firebaseUser.email || '',
        },
        {
          studentUid: enr.studentUid,
          studentName: enr.studentName,
          studentEmail: enr.studentEmail,
          courseId: enr.courseId,
          courseTitle: enr.courseTitle,
          batchId: enr.batchId,
          batchTitle: enr.batchTitle,
          status,
          paymentStatus: paymentStatus || enr.paymentStatus,
          amountPaidInr: enr.amountPaidInr,
          paymentReference: enr.paymentReference,
          notes: enr.notes,
        }
      );
      await loadData();
      showToast(`Updated enrollment for ${enr.studentName} to ${status}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleChangeRole = async (targetUid: string, nextRole: UserRole) => {
    setRoleBusyUid(targetUid);
    try {
      await updateUserRoleByAdmin(targetUid, nextRole);
      onRefreshStudents?.();
      showToast(`Account role updated to ${nextRole}.`);
    } finally {
      setRoleBusyUid(null);
    }
  };

  const courseBatchesForEnroll = batches.filter((b) => b.courseId === enrollForm.courseId);

  return (
    <div className="space-y-5">
      {/* Sub-tab Bar */}
      <div className="bg-surface border border-line rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('batches')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              tab === 'batches'
                ? 'bg-[#0F2744] text-white'
                : 'bg-subtle text-ink-secondary hover:text-ink'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Batch Management ({batches.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('enrollments')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              tab === 'enrollments'
                ? 'bg-[#0F2744] text-white'
                : 'bg-subtle text-ink-secondary hover:text-ink'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Enrollments &amp; Payments ({enrollments.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('faculty')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              tab === 'faculty'
                ? 'bg-[#0F2744] text-white'
                : 'bg-subtle text-ink-secondary hover:text-ink'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Faculty Management ({facultyMembers.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => void loadData()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-line bg-subtle text-xs font-semibold text-ink-secondary cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* TAB 1: BATCH MANAGEMENT */}
      {tab === 'batches' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-ink">Academic Batches</h3>
              <p className="text-xs text-ink-secondary">
                Create structured batches under Homoeopathy programs and assign authorized faculty educators.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setBatchDraft({
                  id: '',
                  courseId: courses[0]?.id || 'bhms_first_year',
                  title: '',
                  code: '',
                  description: '',
                  startDate: '',
                  endDate: '',
                  scheduleSummary: 'Mon–Fri · 6:00 PM – 8:00 PM IST',
                  status: 'upcoming',
                  isLocked: true,
                  facultyUid: facultyMembers[0]?.uid || firebaseUser?.uid || '',
                  maxStudents: 500,
                });
                setBatchFormOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2744] hover:bg-[#173860] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Create Batch
            </button>
          </div>

          {batchFormOpen && (
            <form
              onSubmit={handleSaveBatch}
              className="bg-surface border-2 border-[#0F2744]/25 dark:border-[#C5A45D]/40 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold text-ink">
                  {batchDraft.id ? 'Edit Batch' : 'New Academic Batch'}
                </h4>
                <button
                  type="button"
                  onClick={() => setBatchFormOpen(false)}
                  className="p-1 text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Course *</label>
                  <select
                    value={batchDraft.courseId}
                    onChange={(e) => setBatchDraft({ ...batchDraft, courseId: e.target.value })}
                    className={inputClass}
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Batch Title *</label>
                  <input
                    required
                    type="text"
                    value={batchDraft.title}
                    onChange={(e) => setBatchDraft({ ...batchDraft, title: e.target.value })}
                    placeholder="e.g., Sankalp 1st BHMS Integrated Batch 2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Batch Code</label>
                  <input
                    type="text"
                    value={batchDraft.code}
                    onChange={(e) => setBatchDraft({ ...batchDraft, code: e.target.value })}
                    placeholder="e.g., BHMS1-2026A"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Lead Faculty Educator</label>
                  <select
                    value={batchDraft.facultyUid}
                    onChange={(e) => setBatchDraft({ ...batchDraft, facultyUid: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">Assign Current Admin (Default)</option>
                    {facultyMembers.map((f) => (
                      <option key={f.uid} value={f.uid}>
                        {f.fullName || f.email} ({f.role})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Schedule Summary</label>
                  <input
                    type="text"
                    value={batchDraft.scheduleSummary}
                    onChange={(e) => setBatchDraft({ ...batchDraft, scheduleSummary: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Max Capacity</label>
                  <input
                    type="number"
                    min={1}
                    max={50000}
                    value={batchDraft.maxStudents}
                    onChange={(e) => setBatchDraft({ ...batchDraft, maxStudents: Number(e.target.value) })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Start Date</label>
                  <input
                    type="date"
                    value={batchDraft.startDate}
                    onChange={(e) => setBatchDraft({ ...batchDraft, startDate: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">End Date</label>
                  <input
                    type="date"
                    value={batchDraft.endDate}
                    onChange={(e) => setBatchDraft({ ...batchDraft, endDate: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-secondary mb-1">Batch Status</label>
                  <select
                    value={batchDraft.status}
                    onChange={(e) =>
                      setBatchDraft({ ...batchDraft, status: e.target.value as EdTechBatchStatus })
                    }
                    className={inputClass}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={batchDraft.isLocked}
                      onChange={(e) => setBatchDraft({ ...batchDraft, isLocked: e.target.checked })}
                      className="w-4 h-4 accent-[#0F2744]"
                    />
                    Keep Batch Locked
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setBatchFormOpen(false)}
                  className="px-4 py-2 rounded-xl border border-line bg-subtle text-xs font-semibold text-ink-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0E4D37] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  Save Batch
                </button>
              </div>
            </form>
          )}

          {batches.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-8 text-center text-sm text-ink-muted">
              No batches created yet. Create a batch to schedule classes and assign faculty.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="bg-surface border border-line rounded-2xl p-4 space-y-2.5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono font-semibold text-brand-ink">
                          {b.code} · {b.courseTitle}
                        </span>
                        <h4 className="font-display text-sm font-bold text-ink mt-0.5">{b.title}</h4>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold uppercase ${
                          b.isLocked
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        }`}
                      >
                        {b.isLocked ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
                        {b.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary mt-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                      {b.scheduleSummary || 'Schedule TBA'}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Lead Faculty:{' '}
                      <strong className="text-ink">{b.facultyName || 'Unassigned'}</strong>
                    </p>
                  </div>
                  <div className="pt-2 border-t border-line flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setBatchDraft({
                          id: b.id,
                          courseId: b.courseId,
                          title: b.title,
                          code: b.code,
                          description: b.description,
                          startDate: b.startDate,
                          endDate: b.endDate,
                          scheduleSummary: b.scheduleSummary,
                          status: b.status,
                          isLocked: b.isLocked,
                          facultyUid: b.facultyUid,
                          maxStudents: b.maxStudents,
                        });
                        setBatchFormOpen(true);
                      }}
                      className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                    >
                      Edit Batch &amp; Faculty →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ENROLLMENTS & PAYMENTS */}
      {tab === 'enrollments' && (
        <div className="space-y-5">
          {/* Payment & Enrollment KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface border border-line rounded-2xl p-4">
              <p className="text-xs text-ink-muted">Total Enrollments</p>
              <p className="font-display text-2xl font-bold text-ink mt-1 tabular-nums">
                {enrollments.length}
              </p>
            </div>
            <div className="bg-surface border border-line rounded-2xl p-4">
              <p className="text-xs text-ink-muted">Active / Approved</p>
              <p className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-300 mt-1 tabular-nums">
                {enrollments.filter((e) => e.status === 'active').length}
              </p>
            </div>
            <div className="bg-surface border border-line rounded-2xl p-4">
              <p className="text-xs text-ink-muted">Recorded Fee Collections</p>
              <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-[#DFC487] mt-1 tabular-nums">
                ₹{totalCollectedInr.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Manual Grant / Payment Recording Form */}
          <form
            onSubmit={handleManualEnroll}
            className="bg-surface border border-line rounded-2xl p-5 space-y-4"
          >
            <h3 className="font-display text-sm font-bold text-ink flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-brand-ink" />
              Enroll Student into Course / Batch &amp; Record Payment
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Student *</label>
                <select
                  required
                  value={enrollForm.studentUid}
                  onChange={(e) => setEnrollForm({ ...enrollForm, studentUid: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select Registered Student...</option>
                  {students.map((s) => (
                    <option key={s.uid} value={s.uid}>
                      {s.fullName || 'Student'} ({s.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Course *</label>
                <select
                  value={enrollForm.courseId}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, courseId: e.target.value, batchId: '' })
                  }
                  className={inputClass}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Assign Batch (Optional)</label>
                <select
                  value={enrollForm.batchId}
                  onChange={(e) => setEnrollForm({ ...enrollForm, batchId: e.target.value })}
                  className={inputClass}
                >
                  <option value="">No Specific Batch</option>
                  {courseBatchesForEnroll.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Payment Status</label>
                <select
                  value={enrollForm.paymentStatus}
                  onChange={(e) =>
                    setEnrollForm({
                      ...enrollForm,
                      paymentStatus: e.target.value as EdTechPaymentStatus,
                    })
                  }
                  className={inputClass}
                >
                  <option value="paid">Paid</option>
                  <option value="free_grant">Free / Scholarship Grant</option>
                  <option value="pending">Pending Payment</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Amount Paid (INR)</label>
                <input
                  type="number"
                  min={0}
                  max={500000}
                  value={enrollForm.amountPaidInr}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, amountPaidInr: Number(e.target.value) })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">
                  Payment Ref / UTR (Optional)
                </label>
                <input
                  type="text"
                  value={enrollForm.paymentReference}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, paymentReference: e.target.value })
                  }
                  placeholder="Receipt / UTR / Scholarship Note"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0E4D37] hover:bg-[#0A3C2A] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                Grant Course Enrollment
              </button>
            </div>
          </form>

          {/* Enrollments Ledger Table */}
          <div className="bg-surface border border-line rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-line bg-subtle text-ink-muted">
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">Course &amp; Batch</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {enrollments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-ink-muted">
                        No course enrollments recorded yet.
                      </td>
                    </tr>
                  ) : (
                    enrollments.map((enr) => (
                      <tr key={enr.id}>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-ink">{enr.studentName}</p>
                          <p className="text-[11px] text-ink-muted">{enr.studentEmail}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-ink">{enr.courseTitle}</p>
                          {enr.batchTitle && (
                            <p className="text-[11px] text-ink-muted">Batch: {enr.batchTitle}</p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-ink tabular-nums">
                            {enr.amountPaidInr > 0
                              ? `₹${enr.amountPaidInr.toLocaleString('en-IN')}`
                              : '₹0'}
                          </p>
                          <p className="text-[11px] text-ink-muted uppercase">{enr.paymentStatus}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-md text-[10.5px] font-bold uppercase ${
                              enr.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : enr.status === 'pending'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                  : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                            }`}
                          >
                            {enr.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {enr.status !== 'active' && (
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() =>
                                  void handleUpdateEnrollmentStatus(enr, 'active', 'free_grant')
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold cursor-pointer"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                Approve
                              </button>
                            )}
                            {enr.status !== 'revoked' && (
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() => void handleUpdateEnrollmentStatus(enr, 'revoked')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer"
                              >
                                <XCircle className="w-3 h-3" />
                                Revoke
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FACULTY MANAGEMENT */}
      {tab === 'faculty' && (
        <div className="space-y-4">
          <div className="bg-surface border border-line rounded-2xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-ink flex items-center gap-2">
                  <Shield className="w-4 h-4 text-brand-ink" />
                  Faculty Role &amp; Portal Access Management
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Promote registered educators to <strong>Faculty</strong> to unlock the Faculty Portal (Live Classes, Recorded Videos, Notes, Question Bank &amp; CBT Test Authoring).
                </p>
              </div>
              <input
                type="search"
                value={facultySearch}
                onChange={(e) => setFacultySearch(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full sm:w-64 px-3.5 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-line text-ink-muted">
                    <th className="py-2.5 pr-3">Educator / Account</th>
                    <th className="py-2.5 px-3">Current Role</th>
                    <th className="py-2.5 px-3">Assigned Batches</th>
                    <th className="py-2.5 pl-3 text-right">Role Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredDirectory.map((user) => {
                    const assignedCount = batches.filter((b) => b.facultyUid === user.uid).length;
                    const isSelf = user.uid === firebaseUser?.uid;
                    const isBusy = roleBusyUid === user.uid;

                    return (
                      <tr key={user.uid}>
                        <td className="py-2.5 pr-3">
                          <p className="font-semibold text-ink">{user.fullName || 'Unnamed User'}</p>
                          <p className="text-[11px] text-ink-muted">{user.email}</p>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold uppercase ${
                              user.role === 'faculty'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                                : user.role === 'super_admin' || user.role === 'content_manager'
                                  ? 'bg-[#0F2744] text-[#DFC487]'
                                  : 'bg-subtle text-ink-muted'
                            }`}
                          >
                            <Users className="w-3 h-3" />
                            {user.role}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 tabular-nums text-ink-secondary">
                          {assignedCount}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          {isSelf || user.role === 'super_admin' ? (
                            <span className="text-[11px] text-ink-muted">Protected</span>
                          ) : user.role === 'faculty' ? (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleChangeRole(user.uid, 'student')}
                              className="px-3 py-1 rounded-lg border border-line-strong bg-subtle hover:bg-surface text-ink text-xs font-semibold cursor-pointer disabled:opacity-60"
                            >
                              {isBusy ? 'Saving...' : 'Set as Student'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleChangeRole(user.uid, 'faculty')}
                              className="px-3 py-1 rounded-lg bg-[#0F2744] hover:bg-[#173860] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                            >
                              {isBusy ? 'Saving...' : 'Grant Faculty Access'}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
