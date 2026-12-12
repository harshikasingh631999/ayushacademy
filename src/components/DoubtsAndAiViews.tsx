import React, { useState } from 'react';
import { BookOpen, CheckCircle2, HelpCircle, Send, ShieldAlert, Sparkles } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  createDoubtTicket,
  markDoubtResolvedByStudent,
  replyToDoubt,
} from '../lib/firestoreService';
import { BHMS_SUBJECTS } from '../types/academy';

// ---------------------------------------------------------------------------
// 1. DOUBT SUPPORT & DISCUSSION VIEW
// ---------------------------------------------------------------------------
export function DoubtSupportView() {
  const {
    firebaseUser,
    profile,
    isFacultyOrAdmin,
    doubts,
    refreshUserData,
    showToast,
    openAuthModal,
  } = useAcademy();

  const [subjectCode, setSubjectCode] = useState('HomUG-OM-I');
  const [topic, setTopic] = useState('');
  const [kind, setKind] = useState<'academic_doubt' | 'error_report'>('academic_doubt');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !profile) {
      showToast('Please sign in to submit an academic doubt.');
      return;
    }
    setSubmitting(true);
    try {
      await createDoubtTicket(firebaseUser.uid, profile.fullName, {
        subjectCode,
        topic: topic.trim() || 'General',
        kind,
        title,
        body,
      });
      await refreshUserData();
      setTopic('');
      setTitle('');
      setBody('');
      showToast('Academic doubt submitted to faculty queue.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFacultyReply = async (doubtId: string) => {
    const reply = (replyDrafts[doubtId] || '').trim();
    if (!reply || !profile) return;
    setReplyingId(doubtId);
    try {
      await replyToDoubt(doubtId, reply, profile.fullName, 'answered');
      await refreshUserData();
      setReplyDrafts((prev) => ({ ...prev, [doubtId]: '' }));
      showToast('Faculty response published.');
    } finally {
      setReplyingId(null);
    }
  };

  const handleResolve = async (doubtId: string) => {
    await markDoubtResolvedByStudent(doubtId);
    await refreshUserData();
    showToast('Doubt marked resolved.');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Faculty Moderated · Subject-Tagged · Content Correction Reports
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          Academic Doubt Support &amp; Error Queue
        </h2>
      </div>

      {!firebaseUser ? (
        <div className="bg-surface border border-line rounded-2xl p-8 text-center space-y-4">
          <HelpCircle className="w-7 h-7 text-brand-ink mx-auto" />
          <p className="font-display text-xl font-bold text-ink">
            Sign in to submit academic doubts and view faculty replies
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('login', { stayOnCurrentView: true })}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
          >
            Login / Sign Up
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-surface border border-line rounded-2xl p-6 space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-ink">
              Submit Academic Doubt or Correction
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Subject</label>
                <select
                  value={subjectCode}
                  onChange={(e) => setSubjectCode(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                >
                  {BHMS_SUBJECTS.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} — {s.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Ticket Type</label>
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as 'academic_doubt' | 'error_report')}
                  className="w-full px-3 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                >
                  <option value="academic_doubt">Academic Doubt</option>
                  <option value="error_report">Content / MCQ Error Report</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Chapter / Topic</label>
              <input
                required
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Organon §270 or Brachial Plexus"
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Concise Subject Line</label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Summary of your question..."
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Detailed Question</label>
              <textarea
                required
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Explain your conceptual doubt or include textbook references..."
                className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
            >
              {submitting ? 'Submitting...' : 'Submit to Faculty Queue'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display text-lg font-bold text-ink">
              {isFacultyOrAdmin ? 'All Student Doubts & Reports' : 'Your Submitted Doubts'} (
              {doubts.length})
            </h3>
            {doubts.length === 0 ? (
              <div className="bg-surface border border-line rounded-2xl p-8 text-center text-sm text-ink-secondary">
                No doubts submitted yet.
              </div>
            ) : (
              doubts.map((d) => (
                <div key={d.id} className="bg-surface border border-line rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                    <span className="font-mono font-semibold text-brand-ink">
                      {d.subjectCode} · {d.topic} ·{' '}
                      {d.kind === 'error_report' ? 'Error Report' : 'Doubt'}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        d.status === 'resolved'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : d.status === 'answered'
                            ? 'text-brand-ink'
                            : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {d.status.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-bold text-ink">{d.title}</h4>
                  <p className="text-sm text-ink leading-relaxed">{d.body}</p>
                  <p className="text-[11px] text-ink-secondary">Asked by {d.studentName}</p>

                  {d.facultyReply && (
                    <div className="p-4 bg-subtle border border-line rounded-xl space-y-1.5">
                      <p className="text-xs font-mono font-semibold text-brand-ink">
                        Faculty Response — {d.repliedByName || 'Academic Panel'}
                      </p>
                      <p className="text-sm text-ink leading-relaxed">{d.facultyReply}</p>
                    </div>
                  )}

                  {d.studentUid === firebaseUser.uid && d.status !== 'resolved' && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => void handleResolve(d.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Resolved
                      </button>
                    </div>
                  )}

                  {isFacultyOrAdmin && (
                    <div className="pt-3 border-t border-line space-y-2">
                      <textarea
                        rows={2}
                        value={replyDrafts[d.id] || ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [d.id]: e.target.value }))
                        }
                        placeholder="Write verified faculty explanation with textbook citations..."
                        className="w-full px-3.5 py-2 text-xs bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
                      />
                      <button
                        type="button"
                        disabled={replyingId === d.id}
                        onClick={() => void handleFacultyReply(d.id)}
                        className="px-4 py-1.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer transition-colors"
                      >
                        {replyingId === d.id ? 'Posting...' : 'Publish Faculty Reply'}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. GROUNDED AI STUDY ASSISTANT VIEW (Server-Side Gemini API)
// ---------------------------------------------------------------------------
interface AiExchange {
  id: string;
  question: string;
  answer: string;
  groundedNotes: { title: string; competencyCode: string; subjectName: string }[];
  disclaimer: string;
}

export function AiStudyAssistantView() {
  const { notes, profile } = useAcademy();
  const [subjectCode, setSubjectCode] = useState<string>('all');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [exchanges, setExchanges] = useState<AiExchange[]>([]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (trimmed.length < 3) return;

    setLoading(true);
    setErrorMsg(null);
    try {
      const keywords = trimmed
        .toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3);

      const scored = notes
        .filter((n) => (subjectCode === 'all' ? true : n.subjectCode === subjectCode))
        .map((n) => {
          const hay = `${n.title} ${n.subjectName} ${n.topic} ${n.summary} ${n.content}`.toLowerCase();
          const score = keywords.reduce((acc, kw) => acc + (hay.includes(kw) ? 1 : 0), 0);
          return { note: n, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(({ note }) => ({
          title: note.title,
          subjectName: note.subjectName,
          competencyCode: note.competencyCode,
          bibliography: note.bibliography,
          excerpt: `${note.summary}\n${note.content.slice(0, 1400)}`,
        }));

      const selectedSubjectMeta = BHMS_SUBJECTS.find((s) => s.code === subjectCode);

      const res = await fetch('/api/ai/study-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          subjectName: selectedSubjectMeta?.name || 'All BHMS Subjects',
          profYear: profile?.profYear || 'BHMS / AIAPGET',
          contextNotes: scored,
        }),
      });

      const data = (await res.json()) as {
        answer?: string;
        groundedNotes?: { title: string; competencyCode: string; subjectName: string }[];
        disclaimer?: string;
        error?: string;
      };

      if (!res.ok || !data.answer) {
        setErrorMsg(data.error || 'Unable to generate study assistance right now.');
        return;
      }

      setExchanges((prev) => [
        {
          id: `ai_${Date.now()}`,
          question: trimmed,
          answer: data.answer!,
          groundedNotes: data.groundedNotes || [],
          disclaimer:
            data.disclaimer ||
            'AI-generated academic study guidance. Verify against approved faculty notes and standard textbooks.',
        },
        ...prev,
      ]);
      setQuestion('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error connecting to study assistant.');
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'Compare Decimal, Centesimal, and 50-Millesimal scales with Organon references.',
    'Summarize Aphorisms 1–6 for a 1st Prof BHMS 10-mark Long Answer.',
    'Explain how disease prevalence affects Positive Predictive Value vs Sensitivity.',
    'Contrast Kent’s Repertory, Boenninghausen’s TPB, and BBCR gradation systems.',
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-line pb-5">
        <p className="text-xs font-mono font-medium text-brand-ink mb-1">
          Grounded in Published AYUSH Universe Notes · Explicit AI Disclosure · Educational Only
        </p>
        <h2 className="font-display text-3xl font-bold text-ink">
          AI Study Assistant
        </h2>
      </div>

      {/* Mandatory Medical & Academic Safeguard Banner */}
      <div className="p-4 bg-brand-soft border border-line rounded-xl flex items-start gap-3 text-xs text-ink">
        <ShieldAlert className="w-4 h-4 text-brand-ink shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Academic Safeguard:</strong> Responses prioritize published AYUSH Universe study notes
          and cite their sources. AI outputs are clearly labeled as AI-assisted study guidance, are never
          published as verified academy curriculum without faculty review, and do not provide real-world
          patient medical advice.
        </p>
      </div>

      {/* Query Composer */}
      <form onSubmit={handleAsk} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-ink mb-1">
              Ground in Subject Notes
            </label>
            <select
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
            >
              <option value="all">Search Across All Published Notes ({notes.length})</option>
              {BHMS_SUBJECTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.shortName}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-8">
            <label className="block text-xs font-semibold text-ink mb-1">
              Ask a BHMS or AIAPGET Study Question
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask for concept clarification, comparative tables, or revision summaries..."
                className="flex-1 px-3.5 py-2 text-sm bg-subtle text-ink border border-line rounded-xl focus:outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={loading || question.trim().length < 3}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover disabled:opacity-50 rounded-xl whitespace-nowrap cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {loading ? 'Analyzing Notes...' : 'Ask Assistant'}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {samplePrompts.map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setQuestion(sp)}
              className="text-left text-xs text-ink-secondary hover:text-brand-ink bg-subtle border border-line hover:border-brand/50 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
            >
              {sp}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-xs text-red-700 dark:text-red-300">
            {errorMsg}
          </div>
        )}
      </form>

      {/* Exchanges */}
      <div className="space-y-5">
        {exchanges.map((ex) => (
          <div key={ex.id} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-brand-ink font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Assisted Study Guidance (Grounded)
              </span>
              <span className="text-ink-secondary font-mono">
                {ex.groundedNotes.length} Academy Notes Referenced
              </span>
            </div>

            <p className="font-display text-lg font-bold text-ink">{ex.question}</p>

            <div className="text-sm text-ink leading-relaxed whitespace-pre-line border-t border-line pt-4">
              {ex.answer}
            </div>

            {ex.groundedNotes.length > 0 && (
              <div className="pt-3 border-t border-line">
                <p className="text-[11px] font-mono text-ink-muted mb-1.5">
                  Attached AYUSH Universe Context Notes
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-ink">
                  {ex.groundedNotes.map((gn, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {gn.title} {gn.competencyCode ? `(${gn.competencyCode})` : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="text-[11px] text-ink-secondary italic pt-1">{ex.disclaimer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
