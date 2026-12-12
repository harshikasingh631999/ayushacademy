import React, { useState } from 'react';
import { ArrowRight, BookOpen, Mail, Scale, ShieldCheck } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { FACULTY_EDITORIAL_PROFILES } from '../data/seedCatalog';
import { submitContactInquiry } from '../lib/firestoreService';
import { ConnectWithFounderSection } from './FounderSection';

export function FacultyDirectoryView() {
  return (
    <div className="space-y-6">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Draft → Faculty Review → Admin Approval → Published
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          Academic Editorial &amp; Faculty Review Panels
        </h2>
      </div>

      <p className="text-sm text-ink-secondary leading-relaxed max-w-3xl">
        Every digital note, CBDC competency mapping, clinical case, and objective MCQ published on
        AYUSH Universe is reviewed by qualified homoeopathic subject panels prior to publication.
        Individual faculty profiles can be expanded directly through the Admin Console as departmental
        chairs onboard.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FACULTY_EDITORIAL_PROFILES.map((fac) => (
          <div key={fac.id} className="bg-surface border border-line rounded-2xl p-6 space-y-3">
            <p className="text-xs font-mono font-semibold text-brand-ink">{fac.designation}</p>
            <h3 className="font-display text-xl font-bold text-ink">{fac.name}</h3>
            <p className="text-xs font-medium text-ink-secondary">{fac.qualifications}</p>
            <p className="text-sm text-ink leading-relaxed">{fac.bio}</p>
            <div className="pt-3 border-t border-line text-xs text-ink-secondary space-y-1">
              <p>
                <strong className="text-ink">Assigned Subject Codes:</strong>{' '}
                <span className="font-mono text-ink">{fac.subjects.join(', ')}</span>
              </p>
              <p>
                <strong className="text-ink">Review Scope:</strong> {fac.reviewScope}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutContactView() {
  const { firebaseUser, profile, showToast, openAuthModal, setActiveView } = useAcademy();
  const [category, setCategory] = useState<
    'Academic Support' | 'Content Correction' | 'Institutional Partnership' | 'Technical Issue'
  >('Academic Support');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !profile) {
      showToast('Please sign in to send a verified support inquiry.');
      return;
    }
    setSending(true);
    try {
      await submitContactInquiry(
        { uid: firebaseUser.uid, name: profile.fullName, email: profile.email },
        category,
        message
      );
      setMessage('');
      showToast('Inquiry submitted to AYUSH Universe support desk.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">Mission &amp; Institutional Support</p>
        <h2 className="font-display text-3xl font-bold text-ink">
          About AYUSH Universe &amp; Contact Support
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-brand-ink">
            <BookOpen className="w-4 h-4" />
            <h3 className="font-display text-xl font-bold text-ink">
              Text-First Academic Integrity for AYUSH Learners
            </h3>
          </div>
          <p className="text-sm text-ink leading-relaxed">
            AYUSH Universe is built as a calm, rigorous digital learning and testing ecosystem focused
            initially on Bachelor of Homoeopathic Medicine &amp; Surgery (BHMS) undergraduates and
            AIAPGET Homoeopathy aspirants—deliberately omitting passive video lectures to prioritize
            structured CBDC competency tracking, authoritative digital notes, source-transparent PYQs,
            and timed CBT testing.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Every curriculum hierarchy follows the National Commission for Homoeopathy (NCH) Regulations
            2022. Our multi-stream database architecture isolates Homoeopathy today while allowing
            Ayurveda (BAMS), Unani (BUMS), and Siddha (BSMS) to be activated cleanly in future phases
            without ever mixing question banks or curricula.
          </p>
          <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs text-ink-secondary">
            <p className="inline-flex items-center gap-1.5 text-brand-ink font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Founded by Dr. Harshika Singh | BHMS | MD (Hom.)
            </p>
            <button
              type="button"
              onClick={() => setActiveView('founder')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#144B30] dark:text-[#DFC27D] hover:underline underline-offset-4 cursor-pointer"
            >
              Meet the Founder
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-brand-ink">
            <Mail className="w-4 h-4" />
            <h3 className="font-display text-lg font-bold text-ink">Contact &amp; Support Desk</h3>
          </div>
          {!firebaseUser ? (
            <div className="space-y-3">
              <p className="text-xs text-ink-secondary leading-relaxed">
                Sign in with your account to submit an authenticated academic support ticket, content
                correction notice, or institutional partnership inquiry.
              </p>
              <button
                type="button"
                onClick={() => openAuthModal('login', { stayOnCurrentView: true })}
                className="px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
              >
                Login / Register to Contact Support
              </button>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Inquiry Category</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(
                      e.target.value as
                        | 'Academic Support'
                        | 'Content Correction'
                        | 'Institutional Partnership'
                        | 'Technical Issue'
                    )
                  }
                  className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                >
                  <option value="Academic Support">Academic Support</option>
                  <option value="Content Correction">Content Correction</option>
                  <option value="Institutional Partnership">Institutional Partnership</option>
                  <option value="Technical Issue">Technical Issue</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your question, textbook citation note, or institutional inquiry..."
                  className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
              >
                {sending ? 'Sending...' : 'Send Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Connect With Dr. Harshika Singh */}
      <div className="rounded-2xl bg-[#F7FAF4] dark:bg-[#101E17] border border-[#DCE7D7] dark:border-[#21382C] p-6 sm:p-7">
        <ConnectWithFounderSection compact />
      </div>
    </div>
  );
}

export function LegalPoliciesView() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Compliance · Data Protection · Content Licensing · Refund Governance
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          Legal, Privacy &amp; Academic Integrity Policies
        </h2>
      </div>

      <div className="bg-surface border border-line rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-ink leading-relaxed">
        <section>
          <h3 className="font-display text-xl font-bold mb-2 flex items-center gap-2">
            <Scale className="w-4 h-4 text-brand-ink" />
            1. Privacy Policy &amp; Student Data Protection
          </h3>
          <p className="text-ink-secondary">
            Personal profile information (name, email, mobile number, college, professional year) is
            stored in Google Cloud Firestore protected by strict owner-only security rules. No student
            can view another student’s private progress, test attempts, or contact details. AYUSH
            Universe never stores raw payment card numbers or sensitive banking credentials.
          </p>
        </section>

        <section className="pt-4 border-t border-line">
          <h3 className="font-display text-xl font-bold mb-2">
            2. Terms, Educational Disclaimer &amp; Medical Safeguard
          </h3>
          <p className="text-ink-secondary">
            All digital notes, clinical cases, MCQs, and AI Study Assistant responses on AYUSH Universe
            are strictly for academic education and BHMS / AIAPGET examination preparation. Nothing on
            this platform constitutes clinical diagnosis, individualized patient prescribing, or
            emergency medical advice.
          </p>
        </section>

        <section className="pt-4 border-t border-line">
          <h3 className="font-display text-xl font-bold mb-2">
            3. Copyright, Provenance &amp; Content Licensing
          </h3>
          <p className="text-ink-secondary">
            AYUSH Universe publishes original faculty-authored study summaries and practice questions,
            properly citing standard reference textbooks and official NCH CBDC frameworks. Official
            previous year questions are only tagged as Verified Original PYQs after documentary source
            verification by authorized faculty and administrators. Suspected inaccuracies may be
            reported directly via the MCQ error reporting button or Doubt Support desk.
          </p>
        </section>

        <section className="pt-4 border-t border-line">
          <h3 className="font-display text-xl font-bold mb-2">
            4. Subscription, Refund &amp; Cancellation Policy
          </h3>
          <p className="text-ink-secondary">
            During the current academic launch phase, core BHMS CBDC tools, published notes, and mock
            tests are provided under Free Academic Access with zero billing charges. When paid test
            series and premium monograph packages launch in Phase 6 via an RBI-compliant Indian payment
            gateway (UPI, Cards, Net Banking), transparent 7-day refund eligibility for unused digital
            packages and immediate subscription cancellation controls will apply.
          </p>
        </section>
      </div>
    </div>
  );
}
