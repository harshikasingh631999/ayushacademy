import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  HelpCircle,
  Lock,
  LogIn,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CourseConfig,
  CourseEffectiveStatus,
  CourseEnrollment,
  CoursePaymentRequest,
  formatCourseDate,
  formatCourseDateTime,
  getStatusDisplayMeta,
  NTET_COURSE_FEATURES,
  NTET_SYLLABUS_DOMAINS,
  PublicNtetOverview,
} from '../../types/courseAccess';
import { NtetPurchaseModal } from './NtetPurchaseModal';

interface NtetLockedCourseViewProps {
  config: CourseConfig;
  overview: PublicNtetOverview | null;
  enrollment: CourseEnrollment | null;
  effectiveStatus: CourseEffectiveStatus;
  latestRequest: CoursePaymentRequest | null;
  isSignedIn: boolean;
  studentName: string;
  studentMobile: string;
  studentEmail: string;
  onPromptSignIn: () => void;
  onRefreshStatus: () => Promise<void>;
  onContactSupport: () => void;
}

export const NtetLockedCourseView: React.FC<NtetLockedCourseViewProps> = ({
  config,
  overview,
  enrollment,
  effectiveStatus,
  latestRequest,
  isSignedIn,
  studentName,
  studentMobile,
  studentEmail,
  onPromptSignIn,
  onRefreshStatus,
  onContactSupport,
}) => {
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const statusMeta = getStatusDisplayMeta(effectiveStatus);
  const isPending = effectiveStatus === 'PENDING';
  const canSubmitPurchase =
    effectiveStatus === 'LOCKED' ||
    effectiveStatus === 'REJECTED' ||
    effectiveStatus === 'REVOKED' ||
    effectiveStatus === 'EXPIRED';

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefreshStatus();
    } finally {
      setRefreshing(false);
    }
  };

  const handlePurchaseClick = () => {
    if (!isSignedIn) {
      onPromptSignIn();
      return;
    }
    setPurchaseModalOpen(true);
  };

  const totalTests = overview?.totalTests || 6;
  const totalQuestions = overview?.totalQuestions || 600;
  const pyqCount = overview?.pyqCount || 3;
  const mockCount = overview?.mockCount || 3;

  return (
    <div className="space-y-6">
      {/* HERO BANNER — PAID RESTRICTED COURSE */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2744] via-[#133256] to-[#0C4A3B] text-white p-6 sm:p-8 shadow-lg">
        <div
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/20 text-amber-200 border border-amber-300/30">
                <Lock className="w-3.5 h-3.5" />
                Premium Paid Course
              </span>
              {isSignedIn && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/20">
                  Status: {statusMeta.shortLabel}
                </span>
              )}
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {config.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 mt-1.5">{config.subtitle}</p>
            </div>

            <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed max-w-2xl">
              {config.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                <p className="text-[11px] uppercase tracking-wide text-slate-300">Total Tests</p>
                <p className="text-lg font-bold text-white tabular-nums">{totalTests} CBTs</p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                <p className="text-[11px] uppercase tracking-wide text-slate-300">Verified MCQs</p>
                <p className="text-lg font-bold text-white tabular-nums">{totalQuestions}+</p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                <p className="text-[11px] uppercase tracking-wide text-slate-300">PYQ Papers</p>
                <p className="text-lg font-bold text-white tabular-nums">{pyqCount} Original</p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5">
                <p className="text-[11px] uppercase tracking-wide text-slate-300">Mock Series</p>
                <p className="text-lg font-bold text-white tabular-nums">{mockCount} Full Mocks</p>
              </div>
            </div>
          </div>

          {/* PRICE & CTA CARD */}
          <div className="rounded-2xl bg-white dark:bg-[#101C29] text-slate-900 dark:text-white p-5 sm:p-6 shadow-xl border border-white/20 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Course Fee
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <CalendarClock className="w-3 h-3" />
                {config.defaultValidityDays > 0
                  ? `${config.defaultValidityDays} Days Validity`
                  : 'Lifetime Access'}
              </span>
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-extrabold text-[#0F2744] dark:text-amber-300 tabular-nums">
                ₹{config.priceInr.toLocaleString('en-IN')}
              </span>
              {config.originalPriceInr > config.priceInr && (
                <span className="text-sm text-slate-400 line-through tabular-nums">
                  ₹{config.originalPriceInr.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Submit your NTET course enrollment request directly from your student account — no
              payment slip or screenshot upload required. Access activates immediately upon Super
              Admin approval.
            </p>

            {isPending ? (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-900 dark:text-amber-200">
                  <p className="font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4 shrink-0" />
                    Pending Approval
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Your enrollment request has been submitted successfully. Please wait for admin
                    approval.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={refreshing}
                  onClick={() => void handleRefresh()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0F2744] dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  Check Approval Status
                </button>
              </div>
            ) : !isSignedIn ? (
              <button
                type="button"
                onClick={onPromptSignIn}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#0F2744] to-[#0E6245] hover:opacity-95 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Sign In to Request NTET Course Access
              </button>
            ) : canSubmitPurchase ? (
              <button
                type="button"
                onClick={handlePurchaseClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-gradient-to-r from-[#0F2744] to-[#0E6245] hover:opacity-95 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Request NTET Course Access
              </button>
            ) : null}

            <button
              type="button"
              onClick={onContactSupport}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F2744] dark:hover:text-amber-300 py-1 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Need help with enrollment? Contact Support
            </button>
          </div>
        </div>
      </section>

      {/* LIVE STUDENT ACCESS STATUS BANNER (AFTER LOGIN) */}
      {isSignedIn && (
        <section className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Your NTET Course Access Status
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusMeta.badgeClass}`}
                >
                  {effectiveStatus === 'PENDING' && <Clock className="w-3.5 h-3.5" />}
                  {effectiveStatus === 'LOCKED' && <Lock className="w-3.5 h-3.5" />}
                  {(effectiveStatus === 'REJECTED' ||
                    effectiveStatus === 'REVOKED' ||
                    effectiveStatus === 'EXPIRED') && <AlertTriangle className="w-3.5 h-3.5" />}
                  {statusMeta.label}
                </span>
              </div>

              {effectiveStatus === 'PENDING' && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Your enrollment request has been submitted successfully. Please wait for admin
                  approval.
                  {latestRequest && (
                    <span className="block mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Requested on {formatCourseDateTime(latestRequest.submittedAt)} · Course:{' '}
                      <span className="font-semibold">
                        {latestRequest.courseTitle || config.title}
                      </span>
                    </span>
                  )}
                </p>
              )}

              {effectiveStatus === 'LOCKED' && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  You do not have an active NTET enrollment yet. Click{' '}
                  <strong className="text-slate-900 dark:text-white">
                    Request NTET Course Access
                  </strong>{' '}
                  above to submit your enrollment request for admin approval.
                </p>
              )}

              {effectiveStatus === 'REJECTED' && (
                <div className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 space-y-1">
                  <p>
                    Your previous NTET enrollment request was rejected. You may review the admin
                    note below and submit a new request if applicable.
                  </p>
                  {(enrollment?.adminNote || latestRequest?.adminNote) && (
                    <p className="font-medium bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2 text-xs">
                      Admin Note: {enrollment?.adminNote || latestRequest?.adminNote}
                    </p>
                  )}
                </div>
              )}

              {effectiveStatus === 'REVOKED' && (
                <div className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 space-y-1">
                  <p>
                    Your course access was revoked by an administrator. Please contact support or
                    submit a fresh enrollment request if applicable.
                  </p>
                  {enrollment?.adminNote && (
                    <p className="font-medium bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-3 py-2 text-xs">
                      Admin Note: {enrollment.adminNote}
                    </p>
                  )}
                </div>
              )}

              {effectiveStatus === 'EXPIRED' && (
                <p className="text-xs sm:text-sm text-orange-700 dark:text-orange-300">
                  Your NTET Homoeopathy course validity ended on{' '}
                  <strong className="font-bold">{formatCourseDate(enrollment?.expiryDate)}</strong>.
                  Please submit a renewal request or contact support to extend your access.
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={refreshing}
              onClick={() => void handleRefresh()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer self-start sm:self-center shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh Status
            </button>
          </div>
        </section>
      )}

      {/* LOCKED COURSE MODULES PREVIEW (METADATA ONLY — ZERO CONTENT EXPOSED) */}
      <section className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#0F2744] dark:text-amber-400" />
              Included CBT Examinations &amp; Question Papers (Locked)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              All tests, verified questions, answer keys, and explanations unlock immediately upon
              admin approval.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full self-start sm:self-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Protected Content
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {(overview?.modules && overview.modules.length > 0
            ? overview.modules
            : [
                {
                  id: 'ntet_2026_original',
                  title: 'NTET 2026 – Original Question Paper',
                  category: 'previous_year' as const,
                  examYear: 2026,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
                {
                  id: 'ntet_2025_original',
                  title: 'NTET 2025 – Original Previous Year Paper',
                  category: 'previous_year' as const,
                  examYear: 2025,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
                {
                  id: 'ntet_2024_original',
                  title: 'NTET 2024 – Original Previous Year Paper',
                  category: 'previous_year' as const,
                  examYear: 2024,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
                {
                  id: 'ntet_mock_test_1',
                  title: 'NTET Mock Test 1',
                  category: 'full_mock' as const,
                  examYear: 2025,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
                {
                  id: 'ntet_mock_test_2',
                  title: 'NTET Mock Test 2',
                  category: 'full_mock' as const,
                  examYear: 2025,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
                {
                  id: 'ntet_mock_test_3',
                  title: 'NTET Homoeopathy – MOCK TEST 03',
                  category: 'full_mock' as const,
                  examYear: 2026,
                  totalQuestions: 100,
                  totalMarks: 100,
                  durationMins: 120,
                  status: 'published',
                },
              ]
          ).map((mod) => (
            <div
              key={mod.id}
              className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900/50 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#0F2744] dark:text-amber-300">
                    {mod.category === 'previous_year' ? 'Previous Year Paper' : 'Full Mock CBT'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <Lock className="w-3 h-3" />
                    Locked
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {mod.title}
                </h3>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                <span>{mod.totalQuestions} Questions</span>
                <span>{mod.durationMins} Mins</span>
                <span>{mod.totalMarks} Marks</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES + 8-DOMAIN NCH / NCISM SYLLABUS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Course Features &amp; Exam Benefits
          </h2>
          <ul className="space-y-2.5">
            {NTET_COURSE_FEATURES.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
            <strong>Note:</strong> All BHMS Professional Year study notes, CBDC curriculum tools,
            University PYQs, and AIAPGET resources on AYUSH Universe remain completely unaffected
            and accessible as before.
          </div>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#13202D] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-[#0F2744] dark:text-amber-400" />
            NTET Official 8-Domain Syllabus Coverage
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {NTET_SYLLABUS_DOMAINS.map((item) => (
              <div key={item.domain} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {item.domain}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#0F2744] dark:text-amber-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {item.weightage}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  {item.topics}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* PURCHASE REQUEST MODAL */}
      <NtetPurchaseModal
        open={purchaseModalOpen}
        config={config}
        defaultName={studentName}
        defaultMobile={studentMobile}
        studentEmail={studentEmail}
        onClose={() => setPurchaseModalOpen(false)}
        onSubmitted={onRefreshStatus}
      />
    </div>
  );
};
