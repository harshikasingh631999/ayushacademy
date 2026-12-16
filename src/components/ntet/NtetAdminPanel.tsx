import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Eye,
  FileUp,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  Trophy,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  detectDuplicateQuestions,
  isTestReadyToPublish,
  NTET_CATEGORY_LABELS,
  NTET_DEFAULT_INSTRUCTIONS,
  NtetCategory,
  NtetQuestion,
  NtetTest,
  NtetTestMeta,
  NtetTestStatus,
} from '../../types/ntet';
import { isFreeNtetTest } from '../../types/courseAccess';
import {
  deleteNtetTest,
  extractNtetPaperViaServer,
  fetchNtetTestQuestions,
  parseNtetMcqTextDeterministic,
  saveNtetTestWithQuestions,
  toggleNtetTestLockStatus,
} from '../../lib/ntetService';
import { NtetCbtExam } from './NtetCbtExam';
import { NtetAccessAdminPanel } from './NtetAccessAdminPanel';
import { NtetLeaderboardAdminPanel } from './NtetLeaderboardAdminPanel';

interface NtetAdminPanelProps {
  tests: NtetTestMeta[];
  actorUid: string;
  actorName: string;
  actorEmail?: string;
  onRefreshCatalog: () => Promise<void>;
  onBackToDashboard: () => void;
}

const NTET_DOMAINS = [
  'Teaching & Training Methods',
  'Teaching & Training',
  'Communication',
  'Classroom Management',
  'Assessment Methods',
  'Educational Technologies',
  'Assessment Methods & Educational Technologies',
  'Educational Psychology',
  'Andragogy in Education',
  'Learning and Pedagogy',
  'Educational Policies of Govt. of India',
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function createEmptyTestDraft(): NtetTest {
  return {
    id: `ntet_${Date.now()}`,
    title: '',
    description: '',
    category: 'full_mock',
    examYear: new Date().getFullYear(),
    status: 'draft',
    durationMins: 120,
    marksPerQuestion: 1,
    negativeMarks: 0,
    allowRetake: true,
    allowAnswerReview: true,
    instructions: NTET_DEFAULT_INSTRUCTIONS,
    totalQuestions: 0,
    totalMarks: 0,
    allVerified: false,
    sourceNote: '',
    isSeed: false,
    isFree: false,
    questions: [],
  };
}

function createEmptyQuestion(nextNumber: number): NtetQuestion {
  return {
    id: `ntet_q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    questionNumber: nextNumber,
    subject: 'Teaching & Training Methods',
    prompt: '',
    options: ['', '', '', ''],
    correctIndex: -1,
    explanation: '',
    verified: false,
  };
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      resolve(result);
    };
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export const NtetAdminPanel: React.FC<NtetAdminPanelProps> = ({
  tests,
  actorUid,
  actorName,
  actorEmail = '',
  onRefreshCatalog,
  onBackToDashboard,
}) => {
  const [activeTab, setActiveTab] = useState<'manage' | 'editor' | 'access' | 'rankings'>('manage');
  const [draft, setDraft] = useState<NtetTest>(createEmptyTestDraft);
  const [loadingTestId, setLoadingTestId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [extractMessage, setExtractMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [pasteText, setPasteText] = useState('');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [questionFilter, setQuestionFilter] = useState<'all' | 'unverified' | 'missing_key' | 'duplicates'>(
    'all'
  );
  const [questionSearch, setQuestionSearch] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const verification = useMemo(() => isTestReadyToPublish(draft.questions), [draft.questions]);
  const duplicateMap = useMemo(() => detectDuplicateQuestions(draft.questions), [draft.questions]);
  const duplicateIndexSet = useMemo(() => {
    const set = new Set<number>();
    Object.values(duplicateMap).forEach((arr) => arr.forEach((i) => set.add(i)));
    return set;
  }, [duplicateMap]);

  const filteredQuestions = useMemo(() => {
    const qLower = questionSearch.trim().toLowerCase();
    return draft.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q, idx }) => {
        if (questionFilter === 'unverified' && q.verified) return false;
        if (questionFilter === 'missing_key' && q.correctIndex >= 0 && q.correctIndex <= 3) return false;
        if (questionFilter === 'duplicates' && !duplicateIndexSet.has(idx)) return false;
        if (qLower) {
          const hay = `${q.questionNumber} ${q.subject} ${q.prompt} ${q.options.join(' ')}`.toLowerCase();
          if (!hay.includes(qLower)) return false;
        }
        return true;
      });
  }, [draft.questions, questionFilter, questionSearch, duplicateIndexSet]);

  const handleCreateNew = () => {
    setDraft(createEmptyTestDraft());
    setExtractMessage(null);
    setStatusBanner(null);
    setActiveTab('editor');
  };

  const isMetaUnlocked = (meta: NtetTestMeta): boolean =>
    typeof meta.isFree === 'boolean' ? meta.isFree : isFreeNtetTest(meta.id);

  const lockSummary = useMemo(() => {
    const published = tests.filter((t) => t.status === 'published');
    const unlockedPyqs = published.filter(
      (t) => t.category === 'previous_year' && isMetaUnlocked(t)
    ).length;
    const unlockedMocks = published.filter(
      (t) => t.category !== 'previous_year' && isMetaUnlocked(t)
    ).length;
    const lockedCount = Math.max(0, published.length - unlockedPyqs - unlockedMocks);
    return {
      totalPublished: published.length,
      unlockedPyqs,
      unlockedMocks,
      lockedCount,
    };
  }, [tests]);

  const handleEditExisting = async (meta: NtetTestMeta) => {
    setLoadingTestId(meta.id);
    setStatusBanner(null);
    setExtractMessage(null);
    try {
      const questions = await fetchNtetTestQuestions(meta.id);
      setDraft({
        ...meta,
        isFree: isMetaUnlocked(meta),
        questions,
      });
      setActiveTab('editor');
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to load test questions.',
      });
    } finally {
      setLoadingTestId(null);
    }
  };

  const handleToggleLockStatus = async (meta: NtetTestMeta) => {
    setLoadingTestId(meta.id);
    setStatusBanner(null);
    const currentlyUnlocked = isMetaUnlocked(meta);
    const nextUnlocked = !currentlyUnlocked;
    try {
      await toggleNtetTestLockStatus(meta, nextUnlocked, actorUid);
      await onRefreshCatalog();
      setStatusBanner({
        type: 'success',
        text: nextUnlocked
          ? `"${meta.title}" is now UNLOCKED (Free Open Access for all students).`
          : `"${meta.title}" is now LOCKED (Premium Access Required).`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update test lock status.',
      });
    } finally {
      setLoadingTestId(null);
    }
  };

  const handleTogglePublishQuick = async (meta: NtetTestMeta) => {
    setLoadingTestId(meta.id);
    setStatusBanner(null);
    try {
      const questions = await fetchNtetTestQuestions(meta.id);
      const nextStatus: NtetTestStatus = meta.status === 'published' ? 'draft' : 'published';
      if (nextStatus === 'published') {
        const check = isTestReadyToPublish(questions);
        if (!check.ready) {
          setStatusBanner({
            type: 'error',
            text: `Cannot publish "${meta.title}": ${check.unverifiedCount} question(s) still require admin verification.`,
          });
          setLoadingTestId(null);
          return;
        }
      }
      await saveNtetTestWithQuestions(
        { ...meta, isFree: isMetaUnlocked(meta), status: nextStatus, questions },
        actorUid
      );
      await onRefreshCatalog();
      setStatusBanner({
        type: 'success',
        text:
          nextStatus === 'published'
            ? `"${meta.title}" is now published and live for students.`
            : `"${meta.title}" has been unpublished and moved to Draft.`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update publish status.',
      });
    } finally {
      setLoadingTestId(null);
    }
  };

  const handleDeleteTest = async (meta: NtetTestMeta) => {
    setLoadingTestId(meta.id);
    setStatusBanner(null);
    try {
      await deleteNtetTest(meta, actorUid);
      setDeleteConfirmId(null);
      await onRefreshCatalog();
      setStatusBanner({
        type: 'success',
        text: `"${meta.title}" has been deleted.`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete test.',
      });
    } finally {
      setLoadingTestId(null);
    }
  };

  const mergeExtractedQuestions = (extracted: NtetQuestion[], duplicatesRemoved: number, sourceLabel: string) => {
    const existingNorms = new Set(
      draft.questions.map((q) =>
        q.prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
      )
    );
    const added: NtetQuestion[] = [];
    let skippedExistingDupes = 0;

    for (const q of extracted) {
      const norm = q.prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!norm || existingNorms.has(norm)) {
        skippedExistingDupes += 1;
        continue;
      }
      existingNorms.add(norm);
      added.push({
        ...q,
        questionNumber: draft.questions.length + added.length + 1,
        verified: false, // Always require explicit admin verification after extraction
      });
    }

    const combined = [...draft.questions, ...added].map((q, idx) => ({
      ...q,
      questionNumber: idx + 1,
    }));

    setDraft((prev) => ({
      ...prev,
      questions: combined,
      totalQuestions: combined.length,
      totalMarks: Math.round(combined.length * prev.marksPerQuestion * 100) / 100,
      allVerified: false,
    }));

    const totalDupes = duplicatesRemoved + skippedExistingDupes;
    setExtractMessage({
      type: 'success',
      text: `Extracted ${added.length} question(s) from ${sourceLabel} as editable text (file was NOT saved or exposed).${
        totalDupes > 0 ? ` Skipped ${totalDupes} duplicate(s).` : ''
      } Please verify every question and answer key before publishing.`,
    });
  };

  const handleFileUploadForExtraction = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    const lower = file.name.toLowerCase();
    const isPdf = lower.endsWith('.pdf');
    const isDocx = lower.endsWith('.docx');

    if (!isPdf && !isDocx) {
      setExtractMessage({
        type: 'error',
        text: 'Only PDF (.pdf) and Word (.docx) files are accepted for question extraction.',
      });
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setExtractMessage({
        type: 'error',
        text: 'File size exceeds 15 MB limit. Please upload a smaller question paper.',
      });
      return;
    }

    setExtracting(true);
    setExtractMessage(null);
    try {
      const base64 = await fileToBase64(file);
      const result = await extractNtetPaperViaServer({
        fileName: file.name,
        fileType: isPdf ? 'pdf' : 'docx',
        fileBase64: base64,
      });

      if (result.questions.length === 0) {
        setExtractMessage({
          type: 'error',
          text: 'No complete 4-option MCQs were detected in that document. You can add or paste questions manually below.',
        });
      } else {
        mergeExtractedQuestions(result.questions, result.duplicatesRemoved, file.name);
      }
    } catch (err) {
      setExtractMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Question extraction failed.',
      });
    } finally {
      setExtracting(false);
    }
  };

  const handleParsePastedText = () => {
    const parsed = parseNtetMcqTextDeterministic(pasteText);
    if (parsed.questions.length === 0) {
      setExtractMessage({
        type: 'error',
        text: 'Could not detect numbered MCQs with options a/b/c/d in pasted text. Check numbering format or use PDF/DOCX extraction.',
      });
      return;
    }
    mergeExtractedQuestions(parsed.questions, parsed.duplicatesRemoved, 'pasted text');
    setPasteText('');
    setShowPasteBox(false);
  };

  const updateQuestion = (index: number, patch: Partial<NtetQuestion>) => {
    setDraft((prev) => {
      const next = [...prev.questions];
      next[index] = { ...next[index], ...patch };
      return { ...prev, questions: next };
    });
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    setDraft((prev) => {
      const next = [...prev.questions];
      const opts = [...next[qIndex].options] as [string, string, string, string];
      opts[optIndex] = value;
      next[qIndex] = { ...next[qIndex], options: opts };
      return { ...prev, questions: next };
    });
  };

  const removeQuestion = (index: number) => {
    setDraft((prev) => {
      const next = prev.questions
        .filter((_, idx) => idx !== index)
        .map((q, idx) => ({ ...q, questionNumber: idx + 1 }));
      return {
        ...prev,
        questions: next,
        totalQuestions: next.length,
        totalMarks: Math.round(next.length * prev.marksPerQuestion * 100) / 100,
      };
    });
  };

  const removeDuplicateQuestions = () => {
    const seen = new Set<string>();
    const deduped: NtetQuestion[] = [];
    for (const q of draft.questions) {
      const norm = q.prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (norm && seen.has(norm)) continue;
      if (norm) seen.add(norm);
      deduped.push({ ...q, questionNumber: deduped.length + 1 });
    }
    setDraft((prev) => ({ ...prev, questions: deduped }));
  };

  const verifyAllCompleteQuestions = () => {
    setDraft((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => {
        const complete =
          q.prompt.trim().length > 0 &&
          q.options.every((o) => o.trim().length > 0) &&
          q.correctIndex >= 0 &&
          q.correctIndex <= 3;
        return complete ? { ...q, verified: true } : q;
      }),
    }));
  };

  const handleSaveTest = async (targetStatus: NtetTestStatus) => {
    setStatusBanner(null);
    if (!draft.title.trim()) {
      setStatusBanner({ type: 'error', text: 'Please enter a Test Title before saving.' });
      return;
    }

    if (targetStatus === 'published') {
      if (verification.duplicateCount > 0) {
        setStatusBanner({
          type: 'error',
          text: `Remove ${verification.duplicateCount} duplicate question(s) before publishing.`,
        });
        return;
      }
      if (!verification.ready) {
        setStatusBanner({
          type: 'error',
          text: `Publishing blocked: ${verification.incompleteCount} incomplete question(s) and ${verification.unverifiedCount} unverified question(s) remain. Every question & answer key must be verified by the admin.`,
        });
        return;
      }
    }

    setSaving(true);
    try {
      const toSave: NtetTest = {
        ...draft,
        status: targetStatus,
        totalQuestions: draft.questions.length,
        totalMarks: Math.round(draft.questions.length * draft.marksPerQuestion * 100) / 100,
        allVerified: verification.ready,
      };
      const savedMeta = await saveNtetTestWithQuestions(toSave, actorUid);
      setDraft((prev) => ({ ...prev, ...savedMeta }));
      await onRefreshCatalog();
      setStatusBanner({
        type: 'success',
        text:
          targetStatus === 'published'
            ? `"${savedMeta.title}" has been verified and published to students.`
            : targetStatus === 'upcoming'
              ? `"${savedMeta.title}" saved as an Upcoming test.`
              : `"${savedMeta.title}" saved as Draft.`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save NTET test.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Admin Header */}
      <header className="rounded-2xl bg-[#0F2744] text-white p-6 border border-[#1D3E6E] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to NTET Homoeopathy Dashboard
          </button>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h1 className="text-xl sm:text-2xl font-extrabold">
              NTET Admin Panel · Question Paper Upload &amp; Verification
            </h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Upload PDF or DOCX papers for text extraction only. Source files are never exposed to
            students, and publishing is locked until 100% of questions and answer keys are verified.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('manage')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'manage'
                ? 'bg-white text-[#0F2744]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            All Tests ({tests.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('access')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'access'
                ? 'bg-white text-[#0F2744]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            Paid Course Approvals
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rankings')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'rankings'
                ? 'bg-white text-[#0F2744]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            Rankings &amp; Students
          </button>
          <button
            type="button"
            onClick={handleCreateNew}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#B88A2E] hover:bg-[#9E7524] text-white px-4 py-2 text-xs font-bold transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create New Test
          </button>
        </div>
      </header>

      {statusBanner && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm flex items-center gap-2.5 ${
            statusBanner.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
          }`}
        >
          {statusBanner.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusBanner.text}</span>
        </div>
      )}

      {/* TAB 0: Paid Course Approvals & Enrollment Management */}
      {activeTab === 'access' ? (
        <NtetAccessAdminPanel
          adminUid={actorUid}
          adminEmail={actorEmail}
          onNotify={(text) => setStatusBanner({ type: 'success', text })}
        />
      ) : activeTab === 'rankings' ? (
        <NtetLeaderboardAdminPanel
          onNotify={(text) => setStatusBanner({ type: 'success', text })}
        />
      ) : activeTab === 'manage' ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
              NTET Examination Papers &amp; Access Locks
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Lock/unlock student access, edit, publish/unpublish, or delete papers
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 font-bold text-emerald-800 dark:text-emerald-300">
                <Unlock className="w-3.5 h-3.5" />
                Unlocked for Students: {lockSummary.unlockedPyqs} PYQ + {lockSummary.unlockedMocks} Mock Test
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-1 font-bold text-amber-900 dark:text-amber-300">
                <Lock className="w-3.5 h-3.5" />
                Locked (Premium Access Required): {lockSummary.lockedCount} Test{lockSummary.lockedCount === 1 ? '' : 's'}
              </span>
            </div>
            <span className="text-slate-500 dark:text-slate-400">
              Lock toggles update access immediately without altering questions or student attempt history.
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">Test Title</th>
                  <th className="py-2.5 px-3 font-semibold">Category &amp; Year</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Qs / Time</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Student Access</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Status</th>
                  <th className="py-2.5 pl-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {tests.map((meta) => {
                  const busy = loadingTestId === meta.id;
                  const unlocked = isMetaUnlocked(meta);
                  return (
                    <tr key={meta.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 pr-4">
                        <p className="font-bold text-[#0F2744] dark:text-white">{meta.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {meta.description}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {NTET_CATEGORY_LABELS[meta.category]}
                        </span>
                        <span className="block text-slate-500 dark:text-slate-400">{meta.examYear}</span>
                      </td>
                      <td className="py-3.5 px-3 text-center text-xs tabular-nums text-slate-700 dark:text-slate-300">
                        <span className="font-bold">{meta.totalQuestions} Qs</span>
                        <span className="block text-slate-500">{meta.durationMins} min</span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        {unlocked ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                            <Unlock className="w-3 h-3" />
                            Unlocked (Free)
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
                            <Lock className="w-3 h-3" />
                            Locked (Premium)
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold ${
                            meta.status === 'published'
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                              : meta.status === 'upcoming'
                                ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {meta.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void handleToggleLockStatus(meta)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                              unlocked
                                ? 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/70'
                                : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70'
                            }`}
                          >
                            {busy ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : unlocked ? (
                              <Lock className="w-3.5 h-3.5" />
                            ) : (
                              <Unlock className="w-3.5 h-3.5" />
                            )}
                            {unlocked ? 'Lock' : 'Unlock'}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void handleEditExisting(meta)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0F2744] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void handleTogglePublishQuick(meta)}
                            className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#1D3E6E] dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
                          >
                            {meta.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                          {deleteConfirmId === meta.id ? (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleDeleteTest(meta)}
                              className="rounded-lg bg-red-600 hover:bg-red-700 text-white px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => setDeleteConfirmId(meta.id)}
                              aria-label={`Delete ${meta.title}`}
                              className="rounded-lg border border-red-200 dark:border-red-900/60 p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        /* TAB 2: Create / Edit Test + Paper Upload Extraction + Verification Editor */
        <div className="space-y-6">
          {/* Test Metadata & Exam Rules */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                1. Test Configuration &amp; Marking Scheme
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={draft.questions.length === 0}
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#0F2744] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
                >
                  <Eye className="w-4 h-4" />
                  Preview Complete Test
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveTest('draft')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-100"
                >
                  <Save className="w-4 h-4" />
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveTest('upcoming')}
                  className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/70"
                >
                  Mark Upcoming
                </button>
                <button
                  type="button"
                  disabled={saving || !verification.ready || verification.duplicateCount > 0}
                  onClick={() => void handleSaveTest('published')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed text-white px-4 py-2 text-xs font-bold transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Publish Verified Test'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Test Title *
                </label>
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="e.g., NTET Homoeopathy 2025 Previous Year Paper"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Test Category
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, category: e.target.value as NtetCategory }))
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
                >
                  <option value="previous_year">Previous Year Paper</option>
                  <option value="full_mock">Full-Length Mock Test</option>
                  <option value="subject_wise">Subject-Wise Test</option>
                  <option value="practice">Practice Test</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Examination Year
                </label>
                <input
                  type="number"
                  min={2015}
                  max={2040}
                  value={draft.examYear}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, examYear: Number(e.target.value) || 2025 }))
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={360}
                  value={draft.durationMins}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, durationMins: Number(e.target.value) || 120 }))
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Marks Per Question
                </label>
                <input
                  type="number"
                  step="0.25"
                  min={0.25}
                  max={10}
                  value={draft.marksPerQuestion}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      marksPerQuestion: Number(e.target.value) || 1,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Negative Marking (0 = None)
                </label>
                <input
                  type="number"
                  step="0.25"
                  min={0}
                  max={5}
                  value={draft.negativeMarks}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      negativeMarks: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white tabular-nums"
                />
              </div>

              <div className="flex flex-col justify-end gap-2">
                <label className="flex items-center gap-2.5 cursor-pointer rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 w-full text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={draft.isFree === true}
                    onChange={(e) => setDraft((p) => ({ ...p, isFree: e.target.checked }))}
                    className="h-4 w-4 rounded"
                  />
                  {draft.isFree === true ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <Unlock className="w-3.5 h-3.5" /> Unlocked (Free for Students)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-800 dark:text-amber-300">
                      <Lock className="w-3.5 h-3.5" /> Locked (Premium Access Required)
                    </span>
                  )}
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 w-full text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={draft.allowRetake}
                    onChange={(e) => setDraft((p) => ({ ...p, allowRetake: e.target.checked }))}
                    className="h-4 w-4 rounded"
                  />
                  Allow Student Retakes
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 w-full text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={draft.allowAnswerReview !== false}
                    onChange={(e) =>
                      setDraft((p) => ({ ...p, allowAnswerReview: e.target.checked }))
                    }
                    className="h-4 w-4 rounded"
                  />
                  Post-Submission Answer Review
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Description / Syllabus Coverage
                </label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Briefly describe the syllabus domains or official exam cycle covered..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Exam Instructions (Shown Before Starting CBT)
                </label>
                <textarea
                  rows={3}
                  value={draft.instructions}
                  onChange={(e) => setDraft((p) => ({ ...p, instructions: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Source / Answer Key Reference Note (e.g., NTA Provisional / Final Key)
                </label>
                <input
                  type="text"
                  value={draft.sourceNote || ''}
                  onChange={(e) => setDraft((p) => ({ ...p, sourceNote: e.target.value }))}
                  placeholder="e.g., NTA NTET 2026 Original Paper · Official Final Answer Key"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-white"
                />
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 flex flex-col justify-center">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Computed Maximum Marks
                </span>
                <span className="text-sm font-extrabold text-[#0F2744] dark:text-white tabular-nums">
                  {draft.questions.length} Qs × +{draft.marksPerQuestion} ={' '}
                  {Math.round(draft.questions.length * draft.marksPerQuestion * 100) / 100} Marks
                </span>
              </div>
            </div>
          </section>

          {/* Question Paper Extraction Panel (PDF / DOCX / Text) */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#0F2744] dark:text-white flex items-center gap-2">
                  <FileUp className="w-5 h-5 text-[#B88A2E]" />
                  2. Extract Questions from PDF / DOCX (Extraction Only)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Uploaded PDF or DOCX files are parsed in memory to extract structured text MCQs and
                  are <strong>never stored or shown to students</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => void handleFileUploadForExtraction(e)}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={extracting}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] disabled:opacity-50 text-white px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  {extracting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {extracting ? 'Extracting MCQs...' : 'Upload PDF / DOCX for Extraction'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasteBox((v) => !v)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {showPasteBox ? 'Hide Text Parser' : 'Paste Formatted MCQ Text'}
                </button>
              </div>
            </div>

            {showPasteBox && (
              <div className="space-y-2.5 pt-2">
                <textarea
                  rows={6}
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  placeholder={`Paste numbered MCQs here, e.g.:\n1. Question text...\na) Option A\nb) Option B\nc) Option C\nd) Option D\nAnswer: b)\nExplanation: ...`}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-xs font-mono text-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleParsePastedText}
                  className="rounded-xl bg-[#B88A2E] hover:bg-[#9E7524] text-white px-4 py-2 text-xs font-bold"
                >
                  Parse Pasted Questions into Editor
                </button>
              </div>
            )}

            {extractMessage && (
              <div
                className={`rounded-xl border px-4 py-3 text-xs flex items-center gap-2 ${
                  extractMessage.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                }`}
              >
                {extractMessage.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{extractMessage.text}</span>
              </div>
            )}
          </section>

          {/* Verification Gate & Question-by-Question Editor */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#0F2744] dark:text-white">
                  3. Structured MCQ Bank &amp; Verification Gate ({draft.questions.length} Questions ·{' '}
                  {Math.round(draft.questions.length * draft.marksPerQuestion * 100) / 100} Total Marks)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                  Verified: <strong className="text-emerald-700 dark:text-emerald-400">{verification.verifiedCount}</strong> ·
                  Unverified: <strong className="text-amber-700 dark:text-amber-400">{verification.unverifiedCount}</strong> ·
                  Missing Key/Incomplete: <strong className="text-red-600 dark:text-red-400">{verification.incompleteCount}</strong> ·
                  Duplicates: <strong className="text-red-600 dark:text-red-400">{verification.duplicateCount}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {verification.duplicateCount > 0 && (
                  <button
                    type="button"
                    onClick={removeDuplicateQuestions}
                    className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-3 py-2 text-xs font-bold"
                  >
                    Remove {verification.duplicateCount} Duplicate(s)
                  </button>
                )}
                <button
                  type="button"
                  disabled={draft.questions.length === 0}
                  onClick={verifyAllCompleteQuestions}
                  className="rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 px-3 py-2 text-xs font-bold hover:bg-emerald-100 dark:hover:bg-emerald-950/70 disabled:opacity-40"
                >
                  Mark All Complete Questions Verified
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      questions: [...p.questions, createEmptyQuestion(p.questions.length + 1)],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] hover:bg-[#1D3E6E] text-white px-3.5 py-2 text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  Add Question
                </button>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All (${draft.questions.length})`],
                    ['unverified', `Unverified (${verification.unverifiedCount})`],
                    ['missing_key', `Incomplete (${verification.incompleteCount})`],
                    ['duplicates', `Duplicates (${duplicateIndexSet.size})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setQuestionFilter(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      questionFilter === key
                        ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={questionSearch}
                onChange={(e) => setQuestionSearch(e.target.value)}
                placeholder="Filter questions..."
                className="w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs text-slate-800 dark:text-slate-100"
              />
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {draft.questions.length === 0
                  ? 'No questions yet. Upload a PDF/DOCX question paper above or click "Add Question" to enter verified MCQs.'
                  : 'No questions match the active filter.'}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredQuestions.map(({ q, idx }) => {
                  const isDup = duplicateIndexSet.has(idx);
                  const isComplete =
                    q.prompt.trim().length > 0 &&
                    q.options.every((o) => o.trim().length > 0) &&
                    q.correctIndex >= 0 &&
                    q.correctIndex <= 3;

                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl border p-4 space-y-3 ${
                        isDup
                          ? 'border-red-400 bg-red-50/40 dark:bg-red-950/20'
                          : q.verified && isComplete
                            ? 'border-emerald-200 dark:border-emerald-900/70 bg-slate-50/50 dark:bg-slate-950/40'
                            : 'border-amber-300 dark:border-amber-800/70 bg-amber-50/30 dark:bg-amber-950/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-[#0F2744] dark:text-white tabular-nums">
                            Q{q.questionNumber}
                          </span>
                          <select
                            aria-label={`Subject for Question ${q.questionNumber}`}
                            value={q.subject}
                            onChange={(e) => updateQuestion(idx, { subject: e.target.value })}
                            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200"
                          >
                            {!NTET_DOMAINS.includes(q.subject) && (
                              <option value={q.subject}>{q.subject}</option>
                            )}
                            {NTET_DOMAINS.map((dom) => (
                              <option key={dom} value={dom}>
                                {dom}
                              </option>
                            ))}
                          </select>
                          {isDup && (
                            <span className="text-xs font-bold text-red-600 dark:text-red-400">
                              Duplicate Stem Detected
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <label className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer text-slate-700 dark:text-slate-200">
                            <input
                              type="checkbox"
                              checked={q.verified}
                              disabled={!isComplete}
                              onChange={(e) => updateQuestion(idx, { verified: e.target.checked })}
                              className="h-4 w-4 rounded"
                            />
                            {isComplete ? 'Admin Verified' : 'Complete stem, 4 options & key first'}
                          </label>
                          <button
                            type="button"
                            onClick={() => removeQuestion(idx)}
                            aria-label={`Remove Question ${q.questionNumber}`}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-100 dark:hover:bg-red-950/50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <textarea
                        rows={2}
                        value={q.prompt}
                        onChange={(e) =>
                          updateQuestion(idx, { prompt: e.target.value, verified: false })
                        }
                        placeholder="Enter exact question wording..."
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {q.options.map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center gap-2">
                            <input
                              type="radio"
                              name={`correct_${q.id}`}
                              checked={q.correctIndex === optIdx}
                              onChange={() => updateQuestion(idx, { correctIndex: optIdx })}
                              aria-label={`Mark Option ${OPTION_LETTERS[optIdx]} correct for Question ${q.questionNumber}`}
                              className="h-4 w-4 shrink-0"
                            />
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 w-4">
                              {OPTION_LETTERS[optIdx]}.
                            </span>
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => updateOption(idx, optIdx, e.target.value)}
                              placeholder={`Option ${OPTION_LETTERS[optIdx]}`}
                              className={`flex-1 rounded-lg border px-3 py-1.5 text-xs text-slate-900 dark:text-white ${
                                q.correctIndex === optIdx
                                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'
                              }`}
                            />
                          </div>
                        ))}
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                          Answer Explanation (Optional — Shown in Student Solution Review)
                        </label>
                        <textarea
                          rows={2}
                          value={q.explanation}
                          onChange={(e) => updateQuestion(idx, { explanation: e.target.value })}
                          placeholder="Add verified explanation or reference..."
                          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Interactive CBT Test Preview Modal */}
      {previewOpen && (
        <NtetCbtExam
          test={{
            ...draft,
            title: draft.title.trim() || 'Untitled NTET Test Preview',
            totalQuestions: draft.questions.length,
            totalMarks: Math.round(draft.questions.length * draft.marksPerQuestion * 100) / 100,
          }}
          questions={draft.questions}
          candidateName={`${actorName} (Admin Preview)`}
          userId={actorUid}
          initialSession={null}
          isPreview
          onSubmitExam={async () => {
            setPreviewOpen(false);
          }}
          onExit={() => setPreviewOpen(false)}
        />
      )}
    </div>
  );
};
