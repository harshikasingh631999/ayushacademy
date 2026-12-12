import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import {
  CourseConfig,
  DEFAULT_NTET_COURSE_CONFIG,
  NTET_ENROLLMENT_COURSE_OPTIONS,
} from '../../types/courseAccess';
import { submitNtetEnrollmentRequest } from '../../lib/courseAccessService';

interface NtetPurchaseModalProps {
  open: boolean;
  config?: CourseConfig;
  defaultName: string;
  defaultMobile?: string;
  studentEmail: string;
  onClose: () => void;
  onSubmitted: () => Promise<void> | void;
}

export const NtetPurchaseModal: React.FC<NtetPurchaseModalProps> = ({
  open,
  config = DEFAULT_NTET_COURSE_CONFIG,
  defaultName,
  defaultMobile = '',
  studentEmail,
  onClose,
  onSubmitted,
}) => {
  const courseOptions = Array.from(
    new Set([
      ...(config.title ? [config.title] : []),
      ...NTET_ENROLLMENT_COURSE_OPTIONS,
    ])
  );

  const [studentName, setStudentName] = useState(defaultName);
  const [selectedCourse, setSelectedCourse] = useState(courseOptions[0] || DEFAULT_NTET_COURSE_CONFIG.title);
  const [studentMessage, setStudentMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      setStudentName(defaultName);
      setSelectedCourse(courseOptions[0] || DEFAULT_NTET_COURSE_CONFIG.title);
      setStudentMessage('');
      setError(null);
      setSubmittedSuccess(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, defaultName, config.title]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (studentName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      await submitNtetEnrollmentRequest({
        studentName: studentName.trim(),
        courseTitle: selectedCourse,
        studentMessage: studentMessage.trim(),
        mobileNumber: defaultMobile,
      });

      setSubmittedSuccess(true);
      await onSubmitted();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to submit enrollment request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ntet-enrollment-modal-title"
    >
      <div className="relative w-full max-w-xl my-auto rounded-2xl bg-white dark:bg-[#101C29] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-gradient-to-r from-[#0F2744] to-[#124B3D] text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Manual Admin Approval · Direct Enrollment
            </p>
            <h2 id="ntet-enrollment-modal-title" className="text-lg sm:text-xl font-bold mt-0.5">
              Request NTET Course Access
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment request modal"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 max-h-[82vh] overflow-y-auto space-y-5">
          {submittedSuccess ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Enrollment Request Submitted
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Your enrollment request has been submitted successfully. Please wait for admin
                  approval.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  You can track your live status (<strong>Pending Approval</strong> /{' '}
                  <strong>Approved</strong> / <strong>Rejected</strong>) anytime from your Student
                  Dashboard or the NTET section.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#16365E] rounded-xl transition-colors cursor-pointer"
                >
                  Done &amp; Check Status
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Submit your NTET course enrollment request directly below. Once the Super Admin
                  reviews and approves your request, all NTET mock tests, original PYQ papers,
                  answer keys, and explanations will unlock on your account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    Registered Email
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={studentEmail}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                    Course Selection *
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400"
                  >
                    {courseOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                      Message for Admin (Optional)
                    </span>
                    <span className="text-[11px] font-normal text-slate-400 tabular-nums">
                      {studentMessage.length}/1000
                    </span>
                  </label>
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={studentMessage}
                    onChange={(e) => setStudentMessage(e.target.value)}
                    placeholder="Optional note (e.g., your BHMS/MD (Hom.) college, batch, or target NTET exam year)"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400 resize-y"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 p-3 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting}
                    className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0F2744] to-[#0D5944] hover:opacity-95 disabled:opacity-60 rounded-xl shadow-sm transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Request NTET Course Access
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
