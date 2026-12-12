import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Loader2,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { CourseConfig } from '../../types/courseAccess';
import {
  submitNtetPurchaseRequest,
  uploadPaymentScreenshotFile,
} from '../../lib/courseAccessService';

interface NtetPurchaseModalProps {
  open: boolean;
  config: CourseConfig;
  defaultName: string;
  defaultMobile: string;
  studentEmail: string;
  onClose: () => void;
  onSubmitted: () => Promise<void> | void;
}

export const NtetPurchaseModal: React.FC<NtetPurchaseModalProps> = ({
  open,
  config,
  defaultName,
  defaultMobile,
  studentEmail,
  onClose,
  onSubmitted,
}) => {
  const [fullName, setFullName] = useState(defaultName);
  const [mobileNumber, setMobileNumber] = useState(defaultMobile);
  const [transactionId, setTransactionId] = useState('');
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      setFullName((prev) => prev || defaultName);
      setMobileNumber((prev) => prev || defaultMobile);
      setError(null);
      setSubmittedSuccess(false);
    }
  }, [open, defaultName, defaultMobile]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  if (!open) return null;

  const handleCopyUpi = () => {
    if (!config.upiId) return;
    void navigator.clipboard?.writeText(config.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setError(null);
    if (!file) {
      setScreenshotFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      return;
    }

    const allowed = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
    if (!allowed.has(file.type.toLowerCase())) {
      setError('Please select a valid JPG, PNG, or WEBP screenshot image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Payment screenshot must be 5 MB or smaller.');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setScreenshotFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = mobileNumber.replace(/\s+/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 15 || !/^[+]?[0-9]+$/.test(cleanPhone)) {
      setError('Please enter a valid registered mobile number (10–15 digits).');
      return;
    }
    if (!transactionId.trim() || transactionId.trim().length < 4) {
      setError('Please enter your exact UPI Transaction ID / UTR reference number.');
      return;
    }
    if (!screenshotFile) {
      setError('Please upload your payment screenshot for admin verification.');
      return;
    }

    setSubmitting(true);
    try {
      const uploaded = await uploadPaymentScreenshotFile(screenshotFile);
      await submitNtetPurchaseRequest({
        studentName: fullName.trim(),
        mobileNumber: cleanPhone,
        transactionId: transactionId.trim(),
        amountPaid: config.priceInr,
        screenshotFileName: uploaded.fileName,
      });
      setSubmittedSuccess(true);
      await onSubmitted();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit your payment request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ntet-purchase-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#111E2B] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F2744] via-[#13355B] to-[#0D4A3E] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
              NTET Homoeopathy Test Series · ₹{config.priceInr.toLocaleString('en-IN')} Special Offer
            </p>
            <h2 id="ntet-purchase-modal-title" className="text-lg sm:text-xl font-bold mt-0.5">
              Purchase Test Series &amp; Submit Payment Proof
            </h2>
            <p className="text-xs text-slate-200 mt-1">
              Signed in as <span className="font-semibold text-white">{studentEmail}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close purchase modal"
            className="p-1.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5">
          {submittedSuccess ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Payment Proof Submitted Successfully
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  Your payment is submitted for verification. Course access will be activated after
                  admin approval.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Transaction ID / UTR:{' '}
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {transactionId}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0F2744] hover:bg-[#173963] rounded-xl transition-colors cursor-pointer"
              >
                Return to Course Page
              </button>
            </div>
          ) : (
            <>
              {/* Fee & Payment Instructions Box */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-700">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Payable Offer Price
                      </p>
                      <span className="inline-flex items-center rounded-md bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:text-amber-300">
                        ₹{config.priceInr.toLocaleString('en-IN')} Special Offer
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-2 mt-1">
                      {config.originalPriceInr > config.priceInr && (
                        <span className="text-base font-semibold text-slate-400 line-through tabular-nums">
                          ₹{config.originalPriceInr.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-2xl font-extrabold text-[#0F2744] dark:text-amber-300 tabular-nums">
                        ₹{config.priceInr.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {config.defaultValidityDays > 0
                          ? `· ${config.defaultValidityDays} Days Full Access`
                          : '· Lifetime Full Access'}
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-lg">
                    <ShieldCheck className="w-4 h-4" />
                    Manual Admin Approval
                  </div>
                </div>

                {config.upiId && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white dark:bg-[#162637] border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Official UPI ID
                      </p>
                      <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                        {config.upiId}
                      </p>
                      {config.upiAccountName && (
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          Account Name: {config.upiAccountName}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F2744] dark:text-amber-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer self-start sm:self-center"
                    >
                      {copiedUpi ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy UPI ID
                        </>
                      )}
                    </button>
                  </div>
                )}

                {config.bankDetails && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {config.bankDetails}
                  </p>
                )}

                {config.paymentInstructions && (
                  <div className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-2.5">
                    {config.paymentInstructions}
                  </div>
                )}
              </div>

              {/* Payment Proof Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-3 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="ntet-pay-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="ntet-pay-name"
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ntet-pay-mobile"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                    >
                      Registered Mobile Number *
                    </label>
                    <input
                      id="ntet-pay-mobile"
                      type="tel"
                      required
                      maxLength={20}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ntet-pay-utr"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Transaction ID / UTR Number *
                  </label>
                  <input
                    id="ntet-pay-utr"
                    type="text"
                    required
                    maxLength={100}
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g., 428910384712 or UPI Reference ID"
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-[#0F2744] dark:focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Payment Screenshot (JPG, PNG, or WEBP — max 5 MB) *
                  </label>
                  <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 hover:border-[#0F2744] dark:hover:border-amber-400 p-4 cursor-pointer transition-colors">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    {previewUrl && screenshotFile ? (
                      <div className="w-full flex flex-col sm:flex-row items-center gap-4">
                        <img
                          src={previewUrl}
                          alt="Payment screenshot preview"
                          className="w-24 h-24 object-cover rounded-lg border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                        <div className="text-center sm:text-left min-w-0">
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {screenshotFile.name}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {(screenshotFile.size / 1024).toFixed(1)} KB · Click to replace image
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <ImagePlus className="w-6 h-6 text-slate-400" />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          Click to upload payment screenshot
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Stored privately — visible only to you and the administrator
                        </span>
                      </>
                    )}
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={onClose}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#0F2744] to-[#0D5944] hover:opacity-95 rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Uploading &amp; Submitting...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Submit ₹{config.priceInr.toLocaleString('en-IN')} Payment Proof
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
