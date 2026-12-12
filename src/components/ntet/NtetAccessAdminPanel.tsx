import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Ban,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  History,
  IndianRupee,
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings2,
  ShieldCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  CourseAccessHistoryEntry,
  CourseConfig,
  CourseEnrollment,
  CoursePaymentRequest,
  DEFAULT_NTET_COURSE_CONFIG,
  formatCourseDate,
  formatCourseDateTime,
  getStatusDisplayMeta,
  resolveEffectiveCourseStatus,
} from '../../types/courseAccess';
import {
  approvePurchaseRequestAdmin,
  fetchAllCourseEnrollmentsAdmin,
  fetchAllPaymentRequestsAdmin,
  fetchCourseAccessHistoryAdmin,
  fetchNtetCourseConfig,
  fetchProtectedScreenshotBlobUrl,
  rejectPurchaseRequestAdmin,
  revokeEnrollmentAccessAdmin,
  saveNtetCourseConfigAdmin,
  updateEnrollmentValidityAdmin,
} from '../../lib/courseAccessService';

interface NtetAccessAdminPanelProps {
  adminUid: string;
  adminEmail: string;
  onNotify?: (message: string) => void;
  onStatsChanged?: () => void;
}

type AdminAccessTab = 'requests' | 'enrollments' | 'history' | 'settings';
type RequestFilter = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED';
type EnrollmentFilter = 'ALL' | 'ACTIVE' | 'EXPIRED' | 'REVOKED' | 'PENDING' | 'REJECTED';

function toDateInputValue(iso: string | null | undefined): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const NtetAccessAdminPanel: React.FC<NtetAccessAdminPanelProps> = ({
  adminUid,
  adminEmail,
  onNotify,
  onStatsChanged,
}) => {
  const [tab, setTab] = useState<AdminAccessTab>('requests');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [requests, setRequests] = useState<CoursePaymentRequest[]>([]);
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([]);
  const [history, setHistory] = useState<CourseAccessHistoryEntry[]>([]);
  const [config, setConfig] = useState<CourseConfig>(DEFAULT_NTET_COURSE_CONFIG);

  // Filters & Search
  const [reqFilter, setReqFilter] = useState<RequestFilter>('PENDING');
  const [enrollFilter, setEnrollFilter] = useState<EnrollmentFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Per-request review controls
  const [noteByRequestId, setNoteByRequestId] = useState<Record<string, string>>({});
  const [validityDaysByRequestId, setValidityDaysByRequestId] = useState<Record<string, number>>({});
  const [customExpiryByRequestId, setCustomExpiryByRequestId] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  // Per-enrollment edit controls
  const [editingEnrollmentId, setEditingEnrollmentId] = useState<string | null>(null);
  const [editExpiryDate, setEditExpiryDate] = useState('');
  const [editValidityDays, setEditValidityDays] = useState(180);
  const [editEnrollmentNote, setEditEnrollmentNote] = useState('');
  const [revokeConfirmId, setRevokeConfirmId] = useState<string | null>(null);
  const [revokeNote, setRevokeNote] = useState('');

  // Screenshot Lightbox (Authenticated Fetch -> Blob URL)
  const [screenshotModal, setScreenshotModal] = useState<{
    fileName: string;
    studentName: string;
    transactionId: string;
    blobUrl: string | null;
    loading: boolean;
    error: string | null;
  } | null>(null);

  // Settings form state
  const [savingSettings, setSavingSettings] = useState(false);

  const notify = (type: 'success' | 'error', text: string) => {
    setBanner({ type, text });
    if (onNotify) onNotify(text);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [reqs, enrolls, hist, cfg] = await Promise.all([
        fetchAllPaymentRequestsAdmin(),
        fetchAllCourseEnrollmentsAdmin(),
        fetchCourseAccessHistoryAdmin(),
        fetchNtetCourseConfig(),
      ]);
      setRequests(reqs);
      setEnrollments(enrolls);
      setHistory(hist);
      setConfig(cfg);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load NTET payment requests and enrollments.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const closeScreenshotModal = () => {
    if (screenshotModal?.blobUrl) {
      URL.revokeObjectURL(screenshotModal.blobUrl);
    }
    setScreenshotModal(null);
  };

  const handleOpenScreenshot = async (req: CoursePaymentRequest) => {
    if (screenshotModal?.blobUrl) {
      URL.revokeObjectURL(screenshotModal.blobUrl);
    }
    setScreenshotModal({
      fileName: req.screenshotFileName,
      studentName: req.studentName,
      transactionId: req.transactionId,
      blobUrl: null,
      loading: true,
      error: null,
    });
    try {
      const url = await fetchProtectedScreenshotBlobUrl(req.screenshotFileName);
      setScreenshotModal((prev) => (prev ? { ...prev, blobUrl: url, loading: false } : null));
    } catch (err) {
      setScreenshotModal((prev) =>
        prev
          ? {
              ...prev,
              loading: false,
              error: err instanceof Error ? err.message : 'Unable to load payment screenshot.',
            }
          : null
      );
    }
  };

  const pendingCount = useMemo(
    () => requests.filter((r) => r.paymentStatus === 'PENDING').length,
    [requests]
  );

  const activeCount = useMemo(
    () => enrollments.filter((e) => resolveEffectiveCourseStatus(e) === 'ACTIVE').length,
    [enrollments]
  );

  const expiredCount = useMemo(
    () => enrollments.filter((e) => resolveEffectiveCourseStatus(e) === 'EXPIRED').length,
    [enrollments]
  );

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((r) => {
      if (reqFilter !== 'ALL' && r.paymentStatus !== reqFilter) return false;
      if (q) {
        const hay = `${r.studentName} ${r.studentEmail} ${r.courseTitle || ''} ${r.studentMessage || ''} ${r.mobileNumber} ${r.transactionId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [requests, reqFilter, searchQuery]);

  const filteredEnrollments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrollments.filter((e) => {
      const effective = resolveEffectiveCourseStatus(e);
      if (enrollFilter !== 'ALL' && effective !== enrollFilter) return false;
      if (q) {
        const hay = `${e.studentName} ${e.studentEmail} ${e.mobileNumber} ${e.latestTransactionId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enrollments, enrollFilter, searchQuery]);

  const handleApprove = async (req: CoursePaymentRequest) => {
    setBusyId(req.id);
    setBanner(null);
    try {
      const validityDays =
        validityDaysByRequestId[req.id] !== undefined
          ? validityDaysByRequestId[req.id]
          : config.defaultValidityDays;
      const customExpiryDate = customExpiryByRequestId[req.id] || '';
      const adminNote = noteByRequestId[req.id] ?? req.adminNote ?? '';

      await approvePurchaseRequestAdmin({
        request: req,
        adminActor: { uid: adminUid, email: adminEmail },
        validityDays,
        customExpiryDate,
        adminNote,
      });
      await loadAll();
      onStatsChanged?.();
      notify('success', `Approved NTET course access for ${req.studentName} (${req.studentEmail}).`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to approve enrollment request.');
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (req: CoursePaymentRequest) => {
    setBusyId(req.id);
    setBanner(null);
    try {
      const adminNote = (noteByRequestId[req.id] ?? '').trim();
      await rejectPurchaseRequestAdmin({
        request: req,
        adminActor: { uid: adminUid, email: adminEmail },
        adminNote:
          adminNote ||
          'Your enrollment request was rejected by the administrator. Please contact support or submit a new request.',
      });
      await loadAll();
      onStatsChanged?.();
      notify('success', `Rejected enrollment request for ${req.studentName}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to reject enrollment request.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRevoke = async (enrollment: CourseEnrollment) => {
    setBusyId(enrollment.id);
    setBanner(null);
    try {
      await revokeEnrollmentAccessAdmin({
        enrollment,
        adminActor: { uid: adminUid, email: adminEmail },
        adminNote: revokeNote.trim() || 'Access revoked by administrator.',
      });
      setRevokeConfirmId(null);
      setRevokeNote('');
      await loadAll();
      onStatsChanged?.();
      notify('success', `Immediately revoked NTET access for ${enrollment.studentName}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to revoke course access.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveValidity = async (enrollment: CourseEnrollment, reactivate: boolean) => {
    setBusyId(enrollment.id);
    setBanner(null);
    try {
      await updateEnrollmentValidityAdmin({
        enrollment,
        adminActor: { uid: adminUid, email: adminEmail },
        validityDays: editValidityDays,
        customExpiryDate: editExpiryDate,
        reactivate,
        adminNote: editEnrollmentNote,
      });
      setEditingEnrollmentId(null);
      await loadAll();
      notify(
        'success',
        reactivate
          ? `Reactivated NTET Course access for ${enrollment.studentName}.`
          : `Updated expiry date for ${enrollment.studentName}.`
      );
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update course validity.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setBanner(null);
    try {
      const saved = await saveNtetCourseConfigAdmin(
        {
          courseId: config.courseId,
          title: config.title,
          subtitle: config.subtitle,
          description: config.description,
          priceInr: config.priceInr,
          originalPriceInr: config.originalPriceInr,
          currency: 'INR',
          defaultValidityDays: config.defaultValidityDays,
          upiId: config.upiId,
          upiAccountName: config.upiAccountName,
          bankDetails: config.bankDetails,
          paymentInstructions: config.paymentInstructions,
          supportContact: config.supportContact,
          active: config.active,
        },
        adminUid
      );
      setConfig(saved);
      notify('success', 'Saved NTET Homoeopathy course fee, validity, and payment instructions.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save course settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* KPI SUMMARY STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-4">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            Pending Approvals
          </p>
          <p className="text-2xl font-extrabold text-amber-950 dark:text-amber-200 tabular-nums mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-4">
          <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Active Students
          </p>
          <p className="text-2xl font-extrabold text-emerald-950 dark:text-emerald-200 tabular-nums mt-1">
            {activeCount}
          </p>
        </div>
        <div className="rounded-2xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 p-4">
          <p className="text-xs font-semibold text-orange-800 dark:text-orange-300 flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4" />
            Expired Access
          </p>
          <p className="text-2xl font-extrabold text-orange-950 dark:text-orange-200 tabular-nums mt-1">
            {expiredCount}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4" />
            Current Course Fee
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
            ₹{config.priceInr.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* HEADER TABS + REFRESH */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              {
                id: 'requests',
                label: `Enrollment Requests (${pendingCount} Pending)`,
                icon: CheckCircle2,
              },
              {
                id: 'enrollments',
                label: `Enrolled Students (${enrollments.length})`,
                icon: Users,
              },
              { id: 'history', label: 'Enrollment History', icon: History },
              { id: 'settings', label: 'Course Access Settings', icon: Settings2 },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F2744] text-white border-[#0F2744] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadAll()}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* STATUS BANNER */}
      {banner && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-xs font-semibold border ${
            banner.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
              : 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800'
          }`}
        >
          <span>{banner.text}</span>
          <button type="button" onClick={() => setBanner(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin" />
          <p className="text-xs font-semibold">Loading NTET paid course records...</p>
        </div>
      ) : (
        <>
          {/* TAB 1: PURCHASE REQUESTS */}
          {tab === 'requests' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['PENDING', 'APPROVED', 'REJECTED', 'ALL'] as RequestFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setReqFilter(f)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        reqFilter === f
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {f === 'ALL'
                        ? 'All'
                        : f === 'PENDING'
                          ? 'Pending Approval'
                          : f === 'APPROVED'
                            ? 'Approved'
                            : 'Rejected'}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student, email, course, message..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744]"
                  />
                </div>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  No NTET enrollment requests match the current filter.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredRequests.map((req) => {
                    const isPending = req.paymentStatus === 'PENDING';
                    const isBusy = busyId === req.id;
                    const noteVal =
                      noteByRequestId[req.id] !== undefined ? noteByRequestId[req.id] : req.adminNote;
                    const daysVal =
                      validityDaysByRequestId[req.id] !== undefined
                        ? validityDaysByRequestId[req.id]
                        : config.defaultValidityDays;
                    const customDateVal = customExpiryByRequestId[req.id] || '';
                    const statusLabel =
                      req.paymentStatus === 'APPROVED'
                        ? 'Approved'
                        : req.paymentStatus === 'REJECTED'
                          ? 'Rejected'
                          : 'Pending Approval';

                    return (
                      <div
                        key={req.id}
                        className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5 shadow-sm"
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                {req.studentName}
                              </h3>
                              <span
                                className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${
                                  req.paymentStatus === 'APPROVED'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800'
                                    : req.paymentStatus === 'REJECTED'
                                      ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800'
                                      : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800'
                                }`}
                              >
                                {statusLabel}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                              <span>
                                <strong>Email:</strong> {req.studentEmail}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                                <strong>Course:</strong> {req.courseTitle || config.title}
                              </span>
                              {req.mobileNumber && <span>Mobile: {req.mobileNumber}</span>}
                              {req.transactionId && (
                                <span>
                                  UTR / Txn:{' '}
                                  <strong className="font-mono text-slate-900 dark:text-white">
                                    {req.transactionId}
                                  </strong>
                                </span>
                              )}
                              {req.amountPaid > 0 && (
                                <span>Amount: ₹{req.amountPaid.toLocaleString('en-IN')}</span>
                              )}
                            </div>

                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Request Date: {formatCourseDateTime(req.submittedAt)}
                              {req.reviewedAt && (
                                <>
                                  {' '}
                                  · Reviewed: {formatCourseDateTime(req.reviewedAt)} by{' '}
                                  {req.reviewedByEmail}
                                </>
                              )}
                            </p>

                            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 px-3 py-2 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                              <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  Student Message:{' '}
                                </span>
                                {req.studentMessage ? (
                                  <span>{req.studentMessage}</span>
                                ) : (
                                  <span className="italic text-slate-400">No message provided</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {req.screenshotFileName && (
                            <button
                              type="button"
                              onClick={() => void handleOpenScreenshot(req)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2744] dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer self-start shrink-0"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View Legacy Receipt
                            </button>
                          )}
                        </div>

                        {isPending ? (
                          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Access Validity (Days · 0 = Lifetime)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  max={3650}
                                  value={daysVal}
                                  onChange={(e) =>
                                    setValidityDaysByRequestId((prev) => ({
                                      ...prev,
                                      [req.id]: Math.max(0, Number(e.target.value) || 0),
                                    }))
                                  }
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Or Exact Expiry Date (Optional)
                                </label>
                                <input
                                  type="date"
                                  value={customDateVal}
                                  onChange={(e) =>
                                    setCustomExpiryByRequestId((prev) => ({
                                      ...prev,
                                      [req.id]: e.target.value,
                                    }))
                                  }
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Admin Note (Optional / Rejection Reason)
                                </label>
                                <input
                                  type="text"
                                  maxLength={500}
                                  value={noteVal}
                                  onChange={(e) =>
                                    setNoteByRequestId((prev) => ({
                                      ...prev,
                                      [req.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Optional approval note or rejection reason"
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-2">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleReject(req)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                Reject
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleApprove(req)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                              >
                                {isBusy ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                )}
                                Approve
                              </button>
                            </div>
                          </div>
                        ) : (
                          req.adminNote && (
                            <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 rounded-lg px-3 py-2 border border-slate-200/80 dark:border-slate-800">
                              <strong>Admin Note:</strong> {req.adminNote}
                              {req.expiryDate && (
                                <span className="ml-2 text-slate-500">
                                  · Expiry: {formatCourseDate(req.expiryDate)}
                                </span>
                              )}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ENROLLED STUDENTS */}
          {tab === 'enrollments' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['ALL', 'ACTIVE', 'EXPIRED', 'REVOKED', 'PENDING', 'REJECTED'] as EnrollmentFilter[]).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setEnrollFilter(f)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          enrollFilter === f
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
                      </button>
                    )
                  )}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search enrolled student..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744]"
                  />
                </div>
              </div>

              {filteredEnrollments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  No student enrollment records match this filter.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredEnrollments.map((enr) => {
                    const effective = resolveEffectiveCourseStatus(enr);
                    const meta = getStatusDisplayMeta(effective);
                    const isEditing = editingEnrollmentId === enr.id;
                    const isRevoking = revokeConfirmId === enr.id;
                    const isBusy = busyId === enr.id;

                    return (
                      <div
                        key={enr.id}
                        className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 shadow-sm"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                {enr.studentName}
                              </h3>
                              <span
                                className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border ${meta.badgeClass}`}
                              >
                                {meta.label}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                              <span>{enr.studentEmail}</span>
                              {enr.mobileNumber && <span>Mobile: {enr.mobileNumber}</span>}
                              {enr.latestTransactionId && (
                                <span className="font-mono">UTR: {enr.latestTransactionId}</span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Requested: {formatCourseDate(enr.purchaseDate)} · Approved:{' '}
                              {formatCourseDate(enr.approvedAt)} · Expiry:{' '}
                              <strong className="text-slate-700 dark:text-slate-200">
                                {enr.expiryDate ? formatCourseDate(enr.expiryDate) : 'Lifetime'}
                              </strong>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingEnrollmentId(isEditing ? null : enr.id);
                                setEditExpiryDate(toDateInputValue(enr.expiryDate));
                                setEditValidityDays(config.defaultValidityDays);
                                setEditEnrollmentNote(enr.adminNote || '');
                                setRevokeConfirmId(null);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2744] dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                            >
                              <CalendarClock className="w-3.5 h-3.5" />
                              {effective === 'ACTIVE' ? 'Edit Expiry' : 'Activate / Set Validity'}
                            </button>

                            {effective === 'ACTIVE' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setRevokeConfirmId(isRevoking ? null : enr.id);
                                  setRevokeNote('');
                                  setEditingEnrollmentId(null);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                Revoke Access
                              </button>
                            )}
                          </div>
                        </div>

                        {isEditing && (
                          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Exact Expiry Date (Leave blank for Days/Lifetime)
                                </label>
                                <input
                                  type="date"
                                  value={editExpiryDate}
                                  onChange={(e) => setEditExpiryDate(e.target.value)}
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Or Days From Today (0 = Lifetime)
                                </label>
                                <input
                                  type="number"
                                  min={0}
                                  max={3650}
                                  value={editValidityDays}
                                  onChange={(e) =>
                                    setEditValidityDays(Math.max(0, Number(e.target.value) || 0))
                                  }
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                  Admin Note
                                </label>
                                <input
                                  type="text"
                                  maxLength={500}
                                  value={editEnrollmentNote}
                                  onChange={(e) => setEditEnrollmentNote(e.target.value)}
                                  placeholder="Reason for update or reactivation"
                                  className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                                />
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingEnrollmentId(null)}
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-200/70 dark:bg-slate-800 rounded-lg cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleSaveValidity(enr, effective !== 'ACTIVE')
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer disabled:opacity-60"
                              >
                                {effective !== 'ACTIVE' ? (
                                  <>
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Activate &amp; Save Validity
                                  </>
                                ) : (
                                  <>
                                    <Save className="w-3.5 h-3.5" />
                                    Save Expiry Date
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}

                        {isRevoking && (
                          <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3.5 space-y-2.5">
                            <p className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                              Revoking access will immediately block {enr.studentName} from all
                              NTET tests, questions, and answer keys.
                            </p>
                            <input
                              type="text"
                              maxLength={500}
                              value={revokeNote}
                              onChange={(e) => setRevokeNote(e.target.value)}
                              placeholder="Enter reason for revocation (visible in audit log)"
                              className="w-full px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 text-slate-900 dark:text-white"
                            />
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setRevokeConfirmId(null)}
                                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 rounded-lg cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRevoke(enr)}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer disabled:opacity-60"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                Confirm Revoke Access
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: APPROVAL HISTORY AUDIT LOG */}
          {tab === 'history' && (
            <div className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              {history.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                  No approval or access history recorded yet.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded ${
                              item.action === 'APPROVED' || item.action === 'REACTIVATED'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : item.action === 'REJECTED' || item.action === 'REVOKED'
                                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {item.action.replace('_', ' ')}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.studentName}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            ({item.studentEmail})
                          </span>
                        </div>
                        {item.note && (
                          <p className="text-xs text-slate-600 dark:text-slate-300">{item.note}</p>
                        )}
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Actor: {item.actorEmail}
                          {item.expiryDate && ` · Expiry: ${formatCourseDate(item.expiryDate)}`}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        {formatCourseDateTime(item.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: COURSE FEE & PAYMENT SETTINGS */}
          {tab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-sm"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  NTET Homoeopathy Course Pricing &amp; Payment Instructions
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Changes apply immediately on the locked course landing page and payment request
                  modal.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Course Fee (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={500000}
                    value={config.priceInr}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, priceInr: Number(e.target.value) || 0 }))
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Original / MRP Price (Optional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={500000}
                    value={config.originalPriceInr}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        originalPriceInr: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Default Validity Days (0 = Lifetime)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={3650}
                    value={config.defaultValidityDays}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        defaultValidityDays: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Official UPI ID
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={config.upiId}
                    onChange={(e) => setConfig((prev) => ({ ...prev, upiId: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm font-mono rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    UPI / Bank Account Holder Name
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={config.upiAccountName}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, upiAccountName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Bank / UPI Additional Details
                </label>
                <textarea
                  rows={2}
                  maxLength={600}
                  value={config.bankDetails}
                  onChange={(e) => setConfig((prev) => ({ ...prev, bankDetails: e.target.value }))}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Step-by-Step Payment Instructions
                </label>
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={config.paymentInstructions}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, paymentInstructions: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#173963] rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                >
                  {savingSettings ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  Save Course Settings
                </button>
              </div>
            </form>
          )}
        </>
      )}

      {/* PRIVATE PAYMENT SCREENSHOT LIGHTBOX */}
      {screenshotModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-white dark:bg-[#111E2B] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">
                  Payment Screenshot — {screenshotModal.studentName}
                </p>
                <p className="text-[11px] font-mono text-slate-300 truncate">
                  UTR / Txn: {screenshotModal.transactionId}
                </p>
              </div>
              <button
                type="button"
                onClick={closeScreenshotModal}
                aria-label="Close screenshot viewer"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-center min-h-[280px] max-h-[75vh] overflow-auto bg-slate-100 dark:bg-slate-950">
              {screenshotModal.loading ? (
                <div className="flex flex-col items-center gap-2 text-slate-500">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="text-xs font-semibold">Loading private screenshot...</span>
                </div>
              ) : screenshotModal.error ? (
                <p className="text-xs text-rose-600 dark:text-rose-400 text-center">
                  {screenshotModal.error}
                </p>
              ) : screenshotModal.blobUrl ? (
                <img
                  src={screenshotModal.blobUrl}
                  alt={`Payment proof submitted by ${screenshotModal.studentName}`}
                  className="max-w-full max-h-[68vh] object-contain rounded-lg shadow"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
