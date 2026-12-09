import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileUp,
  Globe,
  Loader2,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  bulkCreateAiapgetQuestions,
  deleteAiapgetPaper,
  updateQuestionDocument,
  upsertAiapgetPaper,
} from '../lib/firestoreService';
import {
  ANSWER_KEY_STATUS_META,
  BHMS_SUBJECTS,
  type AiapgetPaper,
  type AnswerKeyStatus,
  type ApprovalStatus,
  type PaperPipelineStatus,
  type QuestionItem,
  type QuestionSourceType,
} from '../types/academy';

interface ExtractedDraftQuestion {
  tempId: string;
  questionNumber: number;
  prompt: string;
  options: [string, string, string, string];
  subjectCode: string;
  topic: string;
  correctIndex: number; // -1 when unverified
  answerKeyPrinted: boolean;
  keyEvidence: string;
  explanation: string;
  reference: string;
  sourceType: QuestionSourceType;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function AdminAiapgetPapersPanel() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isSuperAdmin,
    isFacultyOrAdmin,
    aiapgetPapers,
    questions,
    refreshCatalog,
    showToast,
  } = useAcademy();

  const [selectedPaperId, setSelectedPaperId] = useState<string>(aiapgetPapers[0]?.id || 'aiapget_2024');
  const [creatingNew, setCreatingNew] = useState(false);

  const activePaper = useMemo(
    () => aiapgetPapers.find((p) => p.id === selectedPaperId) || aiapgetPapers[0] || null,
    [aiapgetPapers, selectedPaperId]
  );

  // Form state synced when switching paper
  const [formYear, setFormYear] = useState<number>(activePaper?.year || 2024);
  const [formTitle, setFormTitle] = useState<string>(activePaper?.title || '');
  const [formExamBody, setFormExamBody] = useState<string>(activePaper?.examBody || 'National Testing Agency (NTA)');
  const [formSourceLabel, setFormSourceLabel] = useState<string>(activePaper?.sourceLabel || '');
  const [formSourceUrl, setFormSourceUrl] = useState<string>(activePaper?.sourceUrl || '');
  const [formPdfUrl, setFormPdfUrl] = useState<string>(activePaper?.pdfUrl || '');
  const [formPdfFileName, setFormPdfFileName] = useState<string>(activePaper?.pdfFileName || '');
  const [formTotalQs, setFormTotalQs] = useState<number>(activePaper?.totalQuestions || 120);
  const [formDurationMins, setFormDurationMins] = useState<number>(activePaper?.durationMins || 120);
  const [formPaperStatus, setFormPaperStatus] = useState<PaperPipelineStatus>(
    activePaper?.paperStatus || 'awaiting_pdf'
  );
  const [formAnswerKeyStatus, setFormAnswerKeyStatus] = useState<AnswerKeyStatus>(
    activePaper?.answerKeyStatus || 'unverified'
  );
  const [formNotes, setFormNotes] = useState<string>(activePaper?.verificationNotes || '');
  const [formApproval, setFormApproval] = useState<ApprovalStatus>(activePaper?.approvalStatus || 'published');

  const [savingPaper, setSavingPaper] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [verifyingUrl, setVerifyingUrl] = useState(false);
  const [urlCheckResult, setUrlCheckResult] = useState<{ status: string; message: string } | null>(null);

  // Extraction state
  const [extractMode, setExtractMode] = useState<'pdf' | 'text'>('pdf');
  const [extractStartQ, setExtractStartQ] = useState(1);
  const [extractEndQ, setExtractEndQ] = useState(30);
  const [rawPaperText, setRawPaperText] = useState('');
  const [extracting, setExtracting] = useState(false);
  const [extractWarning, setExtractWarning] = useState<string | null>(null);
  const [extractedDrafts, setExtractedDrafts] = useState<ExtractedDraftQuestion[]>([]);
  const [publishingDrafts, setPublishingDrafts] = useState(false);

  // Inline editing existing Firestore questions for selected year
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editCorrectIndex, setEditCorrectIndex] = useState<number>(-1);
  const [editSubjectCode, setEditSubjectCode] = useState<string>('HomUG-HMM-I');
  const [editExplanation, setEditExplanation] = useState<string>('');
  const [editReference, setEditReference] = useState<string>('');
  const [savingQuestionEdit, setSavingQuestionEdit] = useState(false);

  const loadPaperIntoForm = (paper: AiapgetPaper) => {
    setCreatingNew(false);
    setSelectedPaperId(paper.id);
    setFormYear(paper.year);
    setFormTitle(paper.title);
    setFormExamBody(paper.examBody);
    setFormSourceLabel(paper.sourceLabel);
    setFormSourceUrl(paper.sourceUrl);
    setFormPdfUrl(paper.pdfUrl);
    setFormPdfFileName(paper.pdfFileName);
    setFormTotalQs(paper.totalQuestions);
    setFormDurationMins(paper.durationMins);
    setFormPaperStatus(paper.paperStatus);
    setFormAnswerKeyStatus(paper.answerKeyStatus);
    setFormNotes(paper.verificationNotes);
    setFormApproval(paper.approvalStatus);
    setUrlCheckResult(null);
    setExtractWarning(null);
    setEditingQuestionId(null);
  };

  const startNewPaper = () => {
    const maxYear = aiapgetPapers.reduce((m, p) => Math.max(m, p.year), 2025);
    const nextYear = Math.min(2035, maxYear + 1);
    setCreatingNew(true);
    setFormYear(nextYear);
    setFormTitle(`AIAPGET ${nextYear} Homoeopathy Official Question Paper`);
    setFormExamBody('National Testing Agency (NTA)');
    setFormSourceLabel('');
    setFormSourceUrl('');
    setFormPdfUrl('');
    setFormPdfFileName('');
    setFormTotalQs(120);
    setFormDurationMins(120);
    setFormPaperStatus('awaiting_pdf');
    setFormAnswerKeyStatus('unverified');
    setFormNotes('');
    setFormApproval(isAdmin ? 'published' : 'faculty_review');
    setUrlCheckResult(null);
    setExtractWarning(null);
  };

  const yearQuestions = useMemo(
    () =>
      questions.filter(
        (q) => q.examTrack === 'aiapget' && q.questionFormat === 'mcq' && q.pyqYear === formYear
      ),
    [questions, formYear]
  );

  if (!firebaseUser || !profile || !isFacultyOrAdmin) {
    return (
      <div className="bg-surface border border-line rounded-[16px] p-6 text-center text-sm text-ink-secondary">
        Admin or Faculty sign-in is required to manage AIAPGET papers and upload PDFs.
      </div>
    );
  }

  const getBearerHeaders = async (): Promise<Record<string, string>> => {
    const idToken = await firebaseUser.getIdToken();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    };
  };

  const handleSavePaper = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPaper(true);
    try {
      const targetId = creatingNew ? `aiapget_${formYear}` : activePaper?.id || `aiapget_${formYear}`;
      const savedId = await upsertAiapgetPaper(
        { uid: firebaseUser.uid, email: profile.email },
        {
          id: targetId,
          streamId: 'homoeopathy',
          year: formYear,
          title: formTitle || `AIAPGET ${formYear} Homoeopathy Official Question Paper`,
          examBody: formExamBody,
          sourceLabel: formSourceLabel,
          sourceUrl: formSourceUrl,
          pdfUrl: formPdfUrl,
          pdfFileName: formPdfFileName,
          totalQuestions: formTotalQs,
          durationMins: formDurationMins,
          paperStatus: formPaperStatus,
          answerKeyStatus: formAnswerKeyStatus,
          verificationNotes: formNotes,
          approvalStatus: isAdmin ? formApproval : 'faculty_review',
        }
      );
      setCreatingNew(false);
      setSelectedPaperId(savedId);
      await refreshCatalog();
      showToast(`Saved AIAPGET ${formYear} paper record to Firestore.`);
    } finally {
      setSavingPaper(false);
    }
  };

  const handleVerifyOfficialUrl = async () => {
    if (!formSourceUrl.trim()) {
      showToast('Paste an official NTA or NDLI HTTPS link first.');
      return;
    }
    setVerifyingUrl(true);
    setUrlCheckResult(null);
    try {
      const headers = await getBearerHeaders();
      const res = await fetch('/api/papers/verify-url', {
        method: 'POST',
        headers,
        body: JSON.stringify({ url: formSourceUrl.trim() }),
      });
      const data = (await res.json()) as { status?: string; message?: string; error?: string };
      if (!res.ok) {
        setUrlCheckResult({ status: 'error', message: data.error || 'Could not verify link.' });
      } else {
        setUrlCheckResult({
          status: data.status || 'unknown',
          message: data.message || 'Verification complete.',
        });
      }
    } catch {
      setUrlCheckResult({ status: 'error', message: 'Network error while verifying link.' });
    } finally {
      setVerifyingUrl(false);
    }
  };

  const handlePdfFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a genuine PDF file (.pdf).');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast('PDF exceeds the 15 MB free local storage limit.');
      return;
    }

    setUploadingPdf(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read PDF file.'));
        reader.readAsDataURL(file);
      });

      const headers = await getBearerHeaders();
      const res = await fetch('/api/papers/upload', {
        method: 'POST',
        headers,
        body: JSON.stringify({ year: formYear, pdfBase64: base64 }),
      });
      const data = (await res.json()) as { pdfUrl?: string; fileName?: string; error?: string };
      if (!res.ok || !data.pdfUrl) {
        showToast(data.error || 'PDF upload failed.');
        return;
      }

      setFormPdfUrl(data.pdfUrl);
      setFormPdfFileName(data.fileName || file.name);
      const nextStatus: PaperPipelineStatus = formPaperStatus === 'awaiting_pdf' ? 'pdf_uploaded' : formPaperStatus;
      setFormPaperStatus(nextStatus);

      // Immediately persist PDF path to Firestore so View/Download PDF works right away
      const targetId = creatingNew ? `aiapget_${formYear}` : activePaper?.id || `aiapget_${formYear}`;
      await upsertAiapgetPaper(
        { uid: firebaseUser.uid, email: profile.email },
        {
          id: targetId,
          streamId: 'homoeopathy',
          year: formYear,
          title: formTitle || `AIAPGET ${formYear} Homoeopathy Official Question Paper`,
          examBody: formExamBody,
          sourceLabel: formSourceLabel || `Uploaded Official PDF (${file.name})`,
          sourceUrl: formSourceUrl,
          pdfUrl: data.pdfUrl,
          pdfFileName: data.fileName || file.name,
          totalQuestions: formTotalQs,
          durationMins: formDurationMins,
          paperStatus: nextStatus,
          answerKeyStatus: formAnswerKeyStatus,
          verificationNotes: formNotes,
          approvalStatus: isAdmin ? formApproval : 'faculty_review',
        }
      );
      setCreatingNew(false);
      setSelectedPaperId(targetId);
      await refreshCatalog();
      showToast(`Uploaded and stored ${data.fileName} cleanly. View & Download PDF are now active.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'PDF upload failed.');
    } finally {
      setUploadingPdf(false);
      e.target.value = '';
    }
  };

  const handleExtractQuestions = async () => {
    if (extractMode === 'pdf' && !formPdfUrl.startsWith('/papers/aiapget/')) {
      showToast('Upload the official PDF first (or switch to Paste Text mode).');
      return;
    }
    if (extractMode === 'text' && rawPaperText.trim().length < 30) {
      showToast('Paste at least 30 characters of official paper text to extract.');
      return;
    }

    setExtracting(true);
    setExtractWarning(null);
    try {
      const headers = await getBearerHeaders();
      const res = await fetch('/api/ai/extract-pyq-pdf', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          year: formYear,
          pdfUrl: extractMode === 'pdf' ? formPdfUrl : undefined,
          rawText: extractMode === 'text' ? rawPaperText : undefined,
          startQuestion: extractStartQ,
          endQuestion: extractEndQ,
        }),
      });
      const data = (await res.json()) as {
        documentLooksLikeHomoeopathyPaper?: boolean;
        detectedExamTitle?: string;
        verificationWarning?: string;
        questions?: Array<{
          questionNumber: number;
          prompt: string;
          options: string[];
          subjectCode: string;
          topic: string;
          answerKeyPrinted: boolean;
          detectedAnswerIndex: number;
          keyEvidence: string;
        }>;
        error?: string;
      };

      if (!res.ok) {
        showToast(data.error || 'Question extraction failed.');
        return;
      }

      if (!data.documentLooksLikeHomoeopathyPaper) {
        setExtractWarning(
          `Document verification warning: "${data.detectedExamTitle || 'Uploaded document'}" may not be an AIAPGET Homoeopathy paper. ${
            data.verificationWarning || 'Inspect carefully before publishing.'
          }`
        );
      } else if (data.verificationWarning) {
        setExtractWarning(data.verificationWarning);
      }

      const items: ExtractedDraftQuestion[] = (data.questions || []).map((q, idx) => ({
        tempId: `draft_${Date.now()}_${idx}`,
        questionNumber: q.questionNumber,
        prompt: q.prompt,
        options: [q.options[0] || '', q.options[1] || '', q.options[2] || '', q.options[3] || ''],
        subjectCode: q.subjectCode,
        topic: q.topic || `AIAPGET ${formYear} Q${q.questionNumber}`,
        correctIndex: q.answerKeyPrinted ? q.detectedAnswerIndex : -1,
        answerKeyPrinted: q.answerKeyPrinted,
        keyEvidence: q.keyEvidence || '',
        explanation: q.answerKeyPrinted
          ? `Verified from official printed key (${q.keyEvidence || `AIAPGET ${formYear}`}).`
          : 'Answer key and detailed explanation pending official NTA final answer key verification.',
        reference: `AIAPGET ${formYear} Homoeopathy Official Question Paper (Q.${q.questionNumber})`,
        sourceType: 'verified_pyq',
      }));

      setExtractedDrafts(items);
      showToast(`Extracted ${items.length} verbatim questions for review. Unprinted keys remain unmarked.`);
    } catch {
      showToast('Failed to reach extraction service.');
    } finally {
      setExtracting(false);
    }
  };

  const handlePublishDrafts = async () => {
    if (extractedDrafts.length === 0) return;
    setPublishingDrafts(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      const payload = extractedDrafts.map((d) => {
        const subj = BHMS_SUBJECTS.find((s) => s.code === d.subjectCode) || BHMS_SUBJECTS[0];
        return {
          streamId: 'homoeopathy',
          examTrack: 'aiapget' as const,
          profYear: 'aiapget' as const,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: `AIAPGET ${formYear} Homoeopathy`,
          chapter: `Question ${d.questionNumber}`,
          topic: d.topic,
          competencyCode: subj.code,
          questionFormat: 'mcq' as const,
          sourceType: d.sourceType,
          examName: `AIAPGET ${formYear} Homoeopathy`,
          pyqYear: formYear,
          difficulty: 'Moderate' as const,
          prompt: d.prompt,
          options: [...d.options],
          correctIndex: d.correctIndex,
          modelAnswer: '',
          explanation: d.explanation,
          reference: d.reference,
          approvalStatus: targetStatus,
        };
      });

      const savedCount = await bulkCreateAiapgetQuestions(
        { uid: firebaseUser.uid, email: profile.email },
        formYear,
        payload
      );

      const anyVerified = extractedDrafts.some((d) => d.correctIndex >= 0);
      const allVerified = extractedDrafts.every((d) => d.correctIndex >= 0);
      const nextKeyStatus: AnswerKeyStatus = allVerified
        ? formAnswerKeyStatus === 'unverified'
          ? 'faculty_verified'
          : formAnswerKeyStatus
        : anyVerified
          ? 'partial_verified'
          : formAnswerKeyStatus;

      setFormAnswerKeyStatus(nextKeyStatus);
      setFormPaperStatus(isAdmin ? 'published' : 'extracted_review');

      await upsertAiapgetPaper(
        { uid: firebaseUser.uid, email: profile.email },
        {
          id: activePaper?.id || `aiapget_${formYear}`,
          streamId: 'homoeopathy',
          year: formYear,
          title: formTitle || `AIAPGET ${formYear} Homoeopathy Official Question Paper`,
          examBody: formExamBody,
          sourceLabel: formSourceLabel,
          sourceUrl: formSourceUrl,
          pdfUrl: formPdfUrl,
          pdfFileName: formPdfFileName,
          totalQuestions: formTotalQs,
          durationMins: formDurationMins,
          paperStatus: isAdmin ? 'published' : 'extracted_review',
          answerKeyStatus: nextKeyStatus,
          verificationNotes: formNotes,
          approvalStatus: isAdmin ? 'published' : 'faculty_review',
        }
      );

      setExtractedDrafts([]);
      await refreshCatalog();
      showToast(`Saved ${savedCount} AIAPGET ${formYear} questions to Firestore (${targetStatus}).`);
    } finally {
      setPublishingDrafts(false);
    }
  };

  const beginEditExistingQuestion = (q: QuestionItem) => {
    setEditingQuestionId(q.id);
    setEditCorrectIndex(q.correctIndex);
    setEditSubjectCode(q.subjectCode);
    setEditExplanation(q.explanation);
    setEditReference(q.reference);
  };

  const handleSaveQuestionEdit = async (qId: string) => {
    setSavingQuestionEdit(true);
    try {
      const subj = BHMS_SUBJECTS.find((s) => s.code === editSubjectCode) || BHMS_SUBJECTS[0];
      await updateQuestionDocument(
        { uid: firebaseUser.uid, email: profile.email },
        qId,
        {
          subjectCode: subj.code,
          subjectName: subj.name,
          correctIndex: editCorrectIndex,
          explanation: editExplanation,
          reference: editReference,
        }
      );
      setEditingQuestionId(null);
      await refreshCatalog();
      showToast('Updated question verification & explanation.');
    } finally {
      setSavingQuestionEdit(false);
    }
  };

  const handleDeletePaper = async () => {
    if (!isSuperAdmin || !activePaper || creatingNew) return;
    await deleteAiapgetPaper({ uid: firebaseUser.uid, email: profile.email }, activePaper.id);
    await refreshCatalog();
    showToast(`Deleted AIAPGET ${activePaper.year} paper record.`);
  };

  const inputClass =
    'w-full px-3 py-2 text-xs bg-subtle text-ink placeholder:text-ink-muted border border-line-strong rounded-[12px] focus:outline-none focus:border-ink';

  return (
    <div className="space-y-6">
      {/* Year Selector Strip + Add Future Paper */}
      <div className="bg-surface border border-line rounded-[16px] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              AIAPGET Homoeopathy Paper Manager (2019–2025 &amp; Future Years)
            </h3>
            <p className="text-xs text-ink-secondary">
              Upload original PDFs to free local storage, verify official links, extract verbatim MCQs, and verify
              answer keys before publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewPaper}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Future Year Paper
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {aiapgetPapers.map((p) => {
            const selected = !creatingNew && activePaper?.id === p.id;
            const count = questions.filter((q) => q.examTrack === 'aiapget' && q.pyqYear === p.year).length;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => loadPaperIntoForm(p)}
                className={`px-3.5 py-2 rounded-[12px] border text-xs font-mono transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#000000] text-white border-[#000000] dark:bg-lime-accent dark:text-[#1B1A18] dark:border-lime-deep font-bold'
                    : 'bg-subtle text-ink border-line hover:border-ink/40'
                }`}
              >
                {p.year} {p.pdfUrl ? '· PDF' : ''} · {count} Qs
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 1: Paper Metadata & Free PDF Storage Upload */}
      <form onSubmit={handleSavePaper} className="bg-surface border border-line rounded-[16px] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <h4 className="font-display text-base font-bold text-ink">
            {creatingNew ? `Add New Paper (${formYear})` : `Edit AIAPGET ${formYear} Paper Metadata & PDF`}
          </h4>
          {isSuperAdmin && !creatingNew && activePaper && (
            <button
              type="button"
              onClick={() => void handleDeletePaper()}
              className="inline-flex items-center gap-1 text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Paper Record
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Exam Year</label>
            <input
              required
              type="number"
              min={2015}
              max={2035}
              value={formYear}
              onChange={(e) => setFormYear(Number(e.target.value))}
              className={`${inputClass} font-mono`}
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Paper Title</label>
            <input
              required
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="AIAPGET 2024 Homoeopathy Official Question Paper"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Examining Body</label>
            <input
              required
              type="text"
              value={formExamBody}
              onChange={(e) => setFormExamBody(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Official Source Label</label>
            <input
              type="text"
              value={formSourceLabel}
              onChange={(e) => setFormSourceLabel(e.target.value)}
              placeholder="e.g., NDLI IIT Kharagpur / NTA Official Archive"
              className={inputClass}
            />
          </div>
        </div>

        {/* Official Source Link + Live Verifier */}
        <div className="space-y-2">
          <label className="block text-[11px] font-mono text-ink-secondary">
            Official Portal / NDLI Source URL (Optional — Verified Against Official Allowlist)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={formSourceUrl}
              onChange={(e) => setFormSourceUrl(e.target.value)}
              placeholder="https://www.ndl.iitkgp.ac.in/cd_document/aiapget/aiapget/HOMEO_QP_2024"
              className={inputClass}
            />
            <button
              type="button"
              disabled={verifyingUrl || !formSourceUrl.trim()}
              onClick={() => void handleVerifyOfficialUrl()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-ink/40 rounded-[12px] whitespace-nowrap cursor-pointer disabled:opacity-45"
            >
              {verifyingUrl ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Globe className="w-3.5 h-3.5" />}
              Verify Link
            </button>
          </div>
          {urlCheckResult && (
            <p
              className={`text-xs px-3 py-2 rounded-[10px] border ${
                urlCheckResult.status === 'accessible_pdf'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-300'
              }`}
            >
              {urlCheckResult.message}
            </p>
          )}
        </div>

        {/* Free Local PDF Storage Upload Box */}
        <div className="bg-subtle border border-dashed border-line-strong rounded-[14px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-ink">
              Original Question Paper PDF (Free Local Server Storage · Max 15 MB)
            </p>
            <p className="text-[11px] text-ink-secondary">
              {formPdfUrl
                ? `Stored at ${formPdfUrl} (${formPdfFileName || 'PDF active'})`
                : 'No PDF uploaded yet. Download from NDLI/NTA in your browser and upload it here.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {formPdfUrl && (
              <a
                href={formPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-ink bg-surface border border-line rounded-[10px]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open PDF
              </a>
            )}
            <label className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#000000] hover:bg-[#282C35] dark:bg-lime-accent dark:text-[#1B1A18] rounded-[12px] cursor-pointer">
              {uploadingPdf ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileUp className="w-3.5 h-3.5" />}
              {uploadingPdf ? 'Uploading PDF...' : formPdfUrl ? 'Replace PDF' : 'Upload Original PDF'}
              <input
                type="file"
                accept="application/pdf"
                disabled={uploadingPdf}
                onChange={(e) => void handlePdfFileUpload(e)}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Answer Key Status</label>
            <select
              value={formAnswerKeyStatus}
              onChange={(e) => setFormAnswerKeyStatus(e.target.value as AnswerKeyStatus)}
              className={inputClass}
            >
              {(Object.keys(ANSWER_KEY_STATUS_META) as AnswerKeyStatus[]).map((k) => (
                <option key={k} value={k}>
                  {ANSWER_KEY_STATUS_META[k].label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Paper Status</label>
            <select
              value={formPaperStatus}
              onChange={(e) => setFormPaperStatus(e.target.value as PaperPipelineStatus)}
              className={inputClass}
            >
              <option value="awaiting_pdf">Awaiting PDF</option>
              <option value="pdf_uploaded">PDF Uploaded</option>
              <option value="extracted_review">Extracted (In Review)</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Total Qs / Mins</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                max={250}
                value={formTotalQs}
                onChange={(e) => setFormTotalQs(Number(e.target.value))}
                className={`${inputClass} font-mono`}
              />
              <input
                type="number"
                min={15}
                max={300}
                value={formDurationMins}
                onChange={(e) => setFormDurationMins(Number(e.target.value))}
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Visibility</label>
            <select
              value={formApproval}
              disabled={!isAdmin}
              onChange={(e) => setFormApproval(e.target.value as ApprovalStatus)}
              className={inputClass}
            >
              <option value="draft">Draft</option>
              <option value="faculty_review">Faculty Review</option>
              <option value="admin_approval">Admin Approval</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-mono text-ink-secondary mb-1">
            Verification Notes (Shown transparently to students)
          </label>
          <textarea
            rows={2}
            value={formNotes}
            onChange={(e) => setFormNotes(e.target.value)}
            placeholder="Document source verification details, NTA final key status, or NDLI download instructions..."
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={savingPaper}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          {savingPaper ? 'Saving Paper...' : `Save AIAPGET ${formYear} Paper`}
        </button>
      </form>

      {/* Step 2: Verbatim Question Extractor from Uploaded PDF or Text */}
      <div className="bg-surface border border-line rounded-[16px] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-base font-bold text-ink">
              Extract Verbatim Questions &amp; 4 Options (AIAPGET {formYear})
            </h4>
            <p className="text-xs text-ink-secondary">
              Extracts only real questions visibly printed in your uploaded PDF or pasted official text. Never invents
              questions or guesses unprinted answer keys.
            </p>
          </div>

          <div className="flex gap-1 p-1 bg-subtle border border-line rounded-[10px]">
            <button
              type="button"
              onClick={() => setExtractMode('pdf')}
              className={`px-3 py-1 text-xs font-semibold rounded-[8px] cursor-pointer ${
                extractMode === 'pdf' ? 'bg-surface text-ink' : 'text-ink-secondary'
              }`}
            >
              From Uploaded PDF
            </button>
            <button
              type="button"
              onClick={() => setExtractMode('text')}
              className={`px-3 py-1 text-xs font-semibold rounded-[8px] cursor-pointer ${
                extractMode === 'text' ? 'bg-surface text-ink' : 'text-ink-secondary'
              }`}
            >
              From Pasted Text
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">Start Question #</label>
            <input
              type="number"
              min={1}
              max={200}
              value={extractStartQ}
              onChange={(e) => setExtractStartQ(Number(e.target.value))}
              className={`${inputClass} font-mono`}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">End Question # (Batch of 25–30 recommended)</label>
            <input
              type="number"
              min={1}
              max={200}
              value={extractEndQ}
              onChange={(e) => setExtractEndQ(Number(e.target.value))}
              className={`${inputClass} font-mono`}
            />
          </div>
          <div className="flex items-end">
            <button
              type="button"
              disabled={extracting}
              onClick={() => void handleExtractQuestions()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#000000] hover:bg-[#282C35] dark:bg-lime-accent dark:text-[#1B1A18] rounded-[12px] cursor-pointer disabled:opacity-50"
            >
              {extracting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              {extracting ? 'Extracting Verbatim...' : `Extract Q${extractStartQ}–Q${extractEndQ}`}
            </button>
          </div>
        </div>

        {extractMode === 'text' && (
          <textarea
            rows={5}
            value={rawPaperText}
            onChange={(e) => setRawPaperText(e.target.value)}
            placeholder="Paste verbatim text copied from the official AIAPGET Homoeopathy question paper PDF..."
            className={`${inputClass} font-mono`}
          />
        )}

        {extractWarning && (
          <div className="bg-amber-500/10 border border-amber-500/40 rounded-[12px] p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{extractWarning}</span>
          </div>
        )}

        {/* Editable Extraction Review Workbench */}
        {extractedDrafts.length > 0 && (
          <div className="space-y-4 pt-3 border-t border-line">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-ink">
                Review Extracted Questions ({extractedDrafts.length}) — Verify Answer Keys Before Publishing
              </p>
              <button
                type="button"
                disabled={publishingDrafts}
                onClick={() => void handlePublishDrafts()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[12px] cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {publishingDrafts
                  ? 'Publishing to Firestore...'
                  : `Publish ${extractedDrafts.length} Questions to AIAPGET ${formYear}`}
              </button>
            </div>

            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {extractedDrafts.map((draft, idx) => (
                <div key={draft.tempId} className="bg-subtle border border-line rounded-[14px] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-ink">Q.{draft.questionNumber}</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={draft.subjectCode}
                        onChange={(e) =>
                          setExtractedDrafts((prev) =>
                            prev.map((d, i) => (i === idx ? { ...d, subjectCode: e.target.value } : d))
                          )
                        }
                        className="px-2.5 py-1 text-xs bg-surface text-ink border border-line rounded-[8px]"
                      >
                        {BHMS_SUBJECTS.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.code} — {s.shortName}
                          </option>
                        ))}
                      </select>
                      <select
                        value={draft.correctIndex}
                        onChange={(e) =>
                          setExtractedDrafts((prev) =>
                            prev.map((d, i) => (i === idx ? { ...d, correctIndex: Number(e.target.value) } : d))
                          )
                        }
                        className="px-2.5 py-1 text-xs bg-surface text-ink border border-line rounded-[8px]"
                      >
                        <option value={-1}>Key: Unverified (Pending)</option>
                        <option value={0}>Verified Key: Option A</option>
                        <option value={1}>Verified Key: Option B</option>
                        <option value={2}>Verified Key: Option C</option>
                        <option value={3}>Verified Key: Option D</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => setExtractedDrafts((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-xs text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={draft.prompt}
                    onChange={(e) =>
                      setExtractedDrafts((prev) =>
                        prev.map((d, i) => (i === idx ? { ...d, prompt: e.target.value } : d))
                      )
                    }
                    className="w-full px-3 py-1.5 text-xs bg-surface text-ink border border-line rounded-[10px]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {draft.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-ink-secondary">{OPTION_LETTERS[oIdx]}.</span>
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) =>
                            setExtractedDrafts((prev) =>
                              prev.map((d, i) => {
                                if (i !== idx) return d;
                                const nextOpts = [...d.options] as [string, string, string, string];
                                nextOpts[oIdx] = e.target.value;
                                return { ...d, options: nextOpts };
                              })
                            )
                          }
                          className="w-full px-2.5 py-1 text-xs bg-surface text-ink border border-line rounded-[8px]"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={draft.explanation}
                      onChange={(e) =>
                        setExtractedDrafts((prev) =>
                          prev.map((d, i) => (i === idx ? { ...d, explanation: e.target.value } : d))
                        )
                      }
                      placeholder="Verified explanation (only when answer key is verified)"
                      className="w-full px-2.5 py-1.5 text-xs bg-surface text-ink border border-line rounded-[8px]"
                    />
                    <input
                      type="text"
                      value={draft.reference}
                      onChange={(e) =>
                        setExtractedDrafts((prev) =>
                          prev.map((d, i) => (i === idx ? { ...d, reference: e.target.value } : d))
                        )
                      }
                      placeholder="Official NTA key / Textbook reference"
                      className="w-full px-2.5 py-1.5 text-xs bg-surface text-ink border border-line rounded-[8px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step 3: Manage & Verify Existing Questions for Selected Year */}
      <div className="bg-surface border border-line rounded-[16px] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-base font-bold text-ink">
            Stored AIAPGET {formYear} Questions ({yearQuestions.length})
          </h4>
          {formPdfUrl && (
            <a
              href={formPdfUrl}
              download={formPdfFileName || `aiapget-${formYear}-homoeopathy.pdf`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              Download Stored PDF
            </a>
          )}
        </div>

        {yearQuestions.length === 0 ? (
          <p className="text-xs text-ink-secondary">
            No questions stored for AIAPGET {formYear} yet. Upload the PDF above and run verbatim extraction.
          </p>
        ) : (
          <div className="divide-y divide-line">
            {yearQuestions.map((q, idx) => {
              const isEditing = editingQuestionId === q.id;
              return (
                <div key={q.id} className="py-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="max-w-2xl">
                      <p className="text-[11px] font-mono text-ink-secondary">
                        Q{idx + 1} · {q.subjectCode} ·{' '}
                        {q.correctIndex >= 0
                          ? `Verified Key: Option ${OPTION_LETTERS[q.correctIndex]}`
                          : 'Key Pending Verification'}
                      </p>
                      <p className="text-xs font-medium text-ink mt-0.5">{q.prompt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => (isEditing ? setEditingQuestionId(null) : beginEditExistingQuestion(q))}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-ink bg-subtle border border-line rounded-[10px] cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      {isEditing ? 'Cancel' : 'Verify Key / Edit'}
                    </button>
                  </div>

                  {isEditing && (
                    <div className="bg-subtle border border-line rounded-[12px] p-3.5 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <select
                          value={editSubjectCode}
                          onChange={(e) => setEditSubjectCode(e.target.value)}
                          className={inputClass}
                        >
                          {BHMS_SUBJECTS.map((s) => (
                            <option key={s.code} value={s.code}>
                              {s.code} — {s.shortName}
                            </option>
                          ))}
                        </select>
                        <select
                          value={editCorrectIndex}
                          onChange={(e) => setEditCorrectIndex(Number(e.target.value))}
                          className={inputClass}
                        >
                          <option value={-1}>Unverified (Pending Official Key)</option>
                          <option value={0}>Verified Correct: Option A — {q.options[0]?.slice(0, 45)}</option>
                          <option value={1}>Verified Correct: Option B — {q.options[1]?.slice(0, 45)}</option>
                          <option value={2}>Verified Correct: Option C — {q.options[2]?.slice(0, 45)}</option>
                          <option value={3}>Verified Correct: Option D — {q.options[3]?.slice(0, 45)}</option>
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        value={editExplanation}
                        onChange={(e) => setEditExplanation(e.target.value)}
                        placeholder="Detailed verified explanation..."
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={editReference}
                        onChange={(e) => setEditReference(e.target.value)}
                        placeholder="NTA Final Key / Textbook Reference..."
                        className={inputClass}
                      />
                      <button
                        type="button"
                        disabled={savingQuestionEdit}
                        onClick={() => void handleSaveQuestionEdit(q.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#1B1A18] bg-lime-accent hover:bg-lime-deep rounded-[10px] cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {savingQuestionEdit ? 'Saving...' : 'Save Verification'}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
