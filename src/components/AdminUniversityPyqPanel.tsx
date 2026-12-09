import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FileUp,
  Loader2,
  Pencil,
  Save,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import {
  createUniversityPyqPaper,
  deleteUniversityPyqPaper,
  updateUniversityPyqPaper,
} from '../lib/firestoreService';
import {
  BHMS_SUBJECTS,
  PROF_YEAR_LABELS,
  type ApprovalStatus,
  type BhmsProfYear,
  type UniversityExamType,
  type UniversityPyqPaper,
} from '../types/academy';

interface QueuedPdfUpload {
  queueId: string;
  file: File;
  profYear: BhmsProfYear;
  universityName: string;
  examYear: number;
  examType: UniversityExamType;
  paperNumber: string;
  subjectCode: string;
  title: string;
  notes: string;
  status: 'ready' | 'uploading' | 'done' | 'error';
  errorMessage?: string;
}

const EXAM_TYPES: UniversityExamType[] = ['Regular', 'Supplementary', 'Annual', 'Other'];
const MAX_PDF_SIZE_BYTES = 15 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(`Could not read file "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

function guessMetadataFromFilename(
  fileName: string,
  fallbackProfYear: BhmsProfYear,
  fallbackExamYear: number,
  fallbackExamType: UniversityExamType
): {
  examYear: number;
  examType: UniversityExamType;
  paperNumber: string;
  subjectCode: string;
} {
  const lower = fileName.toLowerCase();

  // Detect 4-digit examination year in filename if present (e.g., 2023)
  const yearMatch = lower.match(/\b(199\d|20[0-3]\d)\b/);
  const examYear = yearMatch ? Number(yearMatch[1]) : fallbackExamYear;

  // Detect exam type from filename if obvious
  let examType: UniversityExamType = fallbackExamType;
  if (lower.includes('supp') || lower.includes('supply')) {
    examType = 'Supplementary';
  } else if (lower.includes('annual')) {
    examType = 'Annual';
  } else if (lower.includes('regular') || lower.includes('reg')) {
    examType = 'Regular';
  }

  // Detect Paper I / Paper II if present
  let paperNumber = '';
  if (/paper[\s_-]*(ii|2)\b/i.test(fileName) || /\bp2\b/i.test(lower)) {
    paperNumber = 'Paper II';
  } else if (/paper[\s_-]*(i|1)\b/i.test(fileName) || /\bp1\b/i.test(lower)) {
    paperNumber = 'Paper I';
  }

  // Match subject within the selected Professional Year first
  const yearSubjects = BHMS_SUBJECTS.filter((s) => s.profYear === fallbackProfYear);
  const keywordRules: Array<{ keywords: string[]; match: (code: string, name: string) => boolean }> = [
    { keywords: ['anatomy', 'anat'], match: (c) => c === 'HomUG-AN' },
    { keywords: ['physiology', 'physio', 'biochem'], match: (c) => c === 'HomUG-PHY' },
    { keywords: ['pharmacy', 'pharm'], match: (c) => c === 'HomUG-HP' },
    { keywords: ['pharmacology', 'pharmacol'], match: (c) => c === 'HomUG-Mod.Phar' },
    { keywords: ['pathology', 'patho', 'microbio'], match: (c) => c === 'HomUG-PAT' },
    { keywords: ['forensic', 'fmt', 'toxicology'], match: (c) => c === 'HomUG-FMT' },
    { keywords: ['surgery', 'surg'], match: (c) => c === 'HomUG-SUR' },
    { keywords: ['gynae', 'gynec', 'obstet', 'obg', 'obgy'], match: (c) => c === 'HomUG-OG' },
    { keywords: ['community', 'psm', 'preventive'], match: (c) => c === 'HomUG-CM-I' },
    { keywords: ['yoga'], match: (c) => c === 'HomUG-YOGA-III' },
    { keywords: ['practice', 'medicine', 'pom'], match: (c) => c.startsWith('HomUG-PM') },
    { keywords: ['repertory', 'repert'], match: (c) => c.startsWith('HomUG-R-') },
    { keywords: ['organon', 'philosophy'], match: (c) => c.startsWith('HomUG-OM-') },
    { keywords: ['materia', 'hmm'], match: (c) => c.startsWith('HomUG-HMM-') },
  ];

  let matchedSubject = yearSubjects[0];
  for (const rule of keywordRules) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      const found = yearSubjects.find((s) => rule.match(s.code, s.name));
      if (found) {
        matchedSubject = found;
        break;
      }
    }
  }

  return {
    examYear,
    examType,
    paperNumber,
    subjectCode: matchedSubject?.code || yearSubjects[0]?.code || 'HomUG-AN',
  };
}

function buildPaperTitle(
  universityName: string,
  examYear: number,
  subjectName: string,
  paperNumber: string,
  examType: UniversityExamType
): string {
  const parts = [
    subjectName,
    paperNumber ? `(${paperNumber})` : '',
    '—',
    universityName.trim() || 'University',
    String(examYear),
    examType !== 'Regular' ? `[${examType}]` : '',
  ].filter(Boolean);
  return parts.join(' ').slice(0, 210);
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return 'PDF';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AdminUniversityPyqPanel() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isFacultyOrAdmin,
    universityPyqPapers,
    refreshCatalog,
    showToast,
  } = useAcademy();

  // Batch upload defaults
  const [defaultProfYear, setDefaultProfYear] = useState<BhmsProfYear>('first_prof');
  const [defaultUniversity, setDefaultUniversity] = useState('');
  const [defaultExamYear, setDefaultExamYear] = useState<number>(new Date().getFullYear());
  const [defaultExamType, setDefaultExamType] = useState<UniversityExamType>('Regular');
  const [defaultApproval, setDefaultApproval] = useState<ApprovalStatus>('published');

  const [queue, setQueue] = useState<QueuedPdfUpload[]>([]);
  const [uploadingBatch, setUploadingBatch] = useState(false);

  // Existing papers management filters
  const [listProfFilter, setListProfFilter] = useState<BhmsProfYear | 'all'>('all');
  const [listUniFilter, setListUniFilter] = useState<string>('all');
  const [listYearFilter, setListYearFilter] = useState<string>('all');
  const [listSearch, setListSearch] = useState('');

  // Inline editing state
  const [editingPaper, setEditingPaper] = useState<UniversityPyqPaper | null>(null);
  const [editProfYear, setEditProfYear] = useState<BhmsProfYear>('first_prof');
  const [editUniversity, setEditUniversity] = useState('');
  const [editExamYear, setEditExamYear] = useState<number>(2024);
  const [editExamType, setEditExamType] = useState<UniversityExamType>('Regular');
  const [editPaperNumber, setEditPaperNumber] = useState('');
  const [editSubjectCode, setEditSubjectCode] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editApproval, setEditApproval] = useState<ApprovalStatus>('published');
  const [editPdfUrl, setEditPdfUrl] = useState('');
  const [editPdfFileName, setEditPdfFileName] = useState('');
  const [editFileSizeBytes, setEditFileSizeBytes] = useState(0);
  const [replacingPdf, setReplacingPdf] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Confirm delete state (no window.confirm)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const existingUniversities = useMemo(() => {
    const set = new Set<string>();
    for (const p of universityPyqPapers) {
      if (p.universityName.trim()) set.add(p.universityName.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [universityPyqPapers]);

  const existingYears = useMemo(() => {
    const set = new Set<number>();
    for (const p of universityPyqPapers) set.add(p.examYear);
    return Array.from(set).sort((a, b) => b - a);
  }, [universityPyqPapers]);

  const filteredExistingPapers = useMemo(() => {
    const term = listSearch.trim().toLowerCase();
    return universityPyqPapers.filter((p) => {
      if (listProfFilter !== 'all' && p.profYear !== listProfFilter) return false;
      if (listUniFilter !== 'all' && p.universityName !== listUniFilter) return false;
      if (listYearFilter !== 'all' && String(p.examYear) !== listYearFilter) return false;
      if (term) {
        const hay = `${p.title} ${p.universityName} ${p.subjectName} ${p.subjectCode} ${p.examYear} ${p.examType} ${p.pdfFileName}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [universityPyqPapers, listProfFilter, listUniFilter, listYearFilter, listSearch]);

  if (!firebaseUser || !profile || !isFacultyOrAdmin) {
    return (
      <div className="bg-surface border border-line rounded-2xl p-6 text-center text-sm text-ink-secondary">
        Admin or Faculty sign-in is required to upload and manage BHMS University Examination PYQs.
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

  const handleSelectFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const newRows: QueuedPdfUpload[] = [];
    let skipped = 0;

    for (const file of Array.from(fileList)) {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf || file.size > MAX_PDF_SIZE_BYTES || file.size < 100) {
        skipped++;
        continue;
      }

      const guessed = guessMetadataFromFilename(
        file.name,
        defaultProfYear,
        defaultExamYear,
        defaultExamType
      );
      const subj = BHMS_SUBJECTS.find((s) => s.code === guessed.subjectCode) ||
        BHMS_SUBJECTS.find((s) => s.profYear === defaultProfYear) ||
        BHMS_SUBJECTS[0];

      newRows.push({
        queueId: `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        file,
        profYear: defaultProfYear,
        universityName: defaultUniversity.trim(),
        examYear: guessed.examYear,
        examType: guessed.examType,
        paperNumber: guessed.paperNumber,
        subjectCode: subj.code,
        title: buildPaperTitle(
          defaultUniversity.trim() || 'University',
          guessed.examYear,
          subj.name,
          guessed.paperNumber,
          guessed.examType
        ),
        notes: '',
        status: 'ready',
      });
    }

    if (newRows.length > 0) {
      setQueue((prev) => [...prev, ...newRows]);
    }
    if (skipped > 0) {
      showToast(`Skipped ${skipped} file(s). Only genuine PDF files up to 15 MB are accepted.`);
    }
  };

  const applyDefaultsToReadyQueue = () => {
    const defaultSubjects = BHMS_SUBJECTS.filter((s) => s.profYear === defaultProfYear);
    setQueue((prev) =>
      prev.map((item) => {
        if (item.status !== 'ready') return item;
        const subjectStillMatches = defaultSubjects.some((s) => s.code === item.subjectCode);
        const nextSubj = subjectStillMatches
          ? BHMS_SUBJECTS.find((s) => s.code === item.subjectCode)!
          : defaultSubjects[0];
        return {
          ...item,
          profYear: defaultProfYear,
          universityName: defaultUniversity.trim() || item.universityName,
          examYear: defaultExamYear,
          examType: defaultExamType,
          subjectCode: nextSubj.code,
          title: buildPaperTitle(
            defaultUniversity.trim() || item.universityName || 'University',
            defaultExamYear,
            nextSubj.name,
            item.paperNumber,
            defaultExamType
          ),
        };
      })
    );
    showToast('Applied batch defaults to queued PDFs.');
  };

  const updateQueueRow = (queueId: string, patch: Partial<QueuedPdfUpload>) => {
    setQueue((prev) =>
      prev.map((row) => {
        if (row.queueId !== queueId) return row;
        const next = { ...row, ...patch };
        // If profYear changed, ensure subject belongs to the new profYear
        if (patch.profYear && patch.profYear !== row.profYear) {
          const validSubjects = BHMS_SUBJECTS.filter((s) => s.profYear === patch.profYear);
          if (!validSubjects.some((s) => s.code === next.subjectCode)) {
            next.subjectCode = validSubjects[0]?.code || next.subjectCode;
          }
        }
        // Auto-refresh title when structural metadata changes unless user explicitly edited title
        if (
          patch.title === undefined &&
          (patch.universityName !== undefined ||
            patch.examYear !== undefined ||
            patch.subjectCode !== undefined ||
            patch.paperNumber !== undefined ||
            patch.examType !== undefined ||
            patch.profYear !== undefined)
        ) {
          const subj = BHMS_SUBJECTS.find((s) => s.code === next.subjectCode);
          if (subj) {
            next.title = buildPaperTitle(
              next.universityName || 'University',
              next.examYear,
              subj.name,
              next.paperNumber,
              next.examType
            );
          }
        }
        return next;
      })
    );
  };

  const handleUploadAllQueued = async () => {
    const readyItems = queue.filter((q) => q.status === 'ready' || q.status === 'error');
    if (readyItems.length === 0) return;

    const missingUni = readyItems.find((r) => r.universityName.trim().length < 2);
    if (missingUni) {
      showToast('Please enter the University Name for all queued question papers before uploading.');
      return;
    }

    setUploadingBatch(true);
    let successCount = 0;

    try {
      const headers = await getBearerHeaders();

      for (const item of readyItems) {
        setQueue((prev) =>
          prev.map((r) =>
            r.queueId === item.queueId ? { ...r, status: 'uploading', errorMessage: undefined } : r
          )
        );

        try {
          const pdfBase64 = await readFileAsDataUrl(item.file);
          const res = await fetch('/api/university-pyqs/upload', {
            method: 'POST',
            headers,
            body: JSON.stringify({
              profYear: item.profYear,
              universityName: item.universityName.trim(),
              examYear: item.examYear,
              subjectCode: item.subjectCode,
              originalFileName: item.file.name,
              pdfBase64,
            }),
          });

          const data = (await res.json()) as {
            pdfUrl?: string;
            fileName?: string;
            sizeBytes?: number;
            error?: string;
          };

          if (!res.ok || !data.pdfUrl) {
            throw new Error(data.error || 'PDF upload failed.');
          }

          const subj =
            BHMS_SUBJECTS.find((s) => s.code === item.subjectCode) ||
            BHMS_SUBJECTS.find((s) => s.profYear === item.profYear) ||
            BHMS_SUBJECTS[0];

          await createUniversityPyqPaper(
            { uid: firebaseUser.uid, email: profile.email },
            {
              streamId: 'homoeopathy',
              course: 'BHMS',
              profYear: item.profYear,
              universityName: item.universityName.trim(),
              examYear: item.examYear,
              examType: item.examType,
              paperNumber: item.paperNumber.trim(),
              subjectCode: subj.code,
              subjectName: subj.name,
              title:
                item.title.trim() ||
                buildPaperTitle(
                  item.universityName.trim(),
                  item.examYear,
                  subj.name,
                  item.paperNumber.trim(),
                  item.examType
                ),
              pdfUrl: data.pdfUrl,
              pdfFileName: data.fileName || item.file.name,
              fileSizeBytes: data.sizeBytes || item.file.size,
              notes: item.notes.trim(),
              approvalStatus: isAdmin ? defaultApproval : 'faculty_review',
            }
          );

          successCount++;
          setQueue((prev) =>
            prev.map((r) => (r.queueId === item.queueId ? { ...r, status: 'done' } : r))
          );
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'Upload failed.';
          setQueue((prev) =>
            prev.map((r) =>
              r.queueId === item.queueId ? { ...r, status: 'error', errorMessage: msg } : r
            )
          );
        }
      }

      if (successCount > 0) {
        await refreshCatalog();
        showToast(
          `Uploaded ${successCount} original BHMS University Examination PDF${
            successCount === 1 ? '' : 's'
          } cleanly.`
        );
      }
    } finally {
      setUploadingBatch(false);
    }
  };

  const openEditPaper = (paper: UniversityPyqPaper) => {
    setEditingPaper(paper);
    setEditProfYear(paper.profYear);
    setEditUniversity(paper.universityName);
    setEditExamYear(paper.examYear);
    setEditExamType(paper.examType);
    setEditPaperNumber(paper.paperNumber);
    setEditSubjectCode(paper.subjectCode);
    setEditTitle(paper.title);
    setEditNotes(paper.notes);
    setEditApproval(paper.approvalStatus);
    setEditPdfUrl(paper.pdfUrl);
    setEditPdfFileName(paper.pdfFileName);
    setEditFileSizeBytes(paper.fileSizeBytes);
    setConfirmDeleteId(null);
  };

  const handleReplaceEditPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPaper) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a genuine PDF file (.pdf).');
      return;
    }
    if (file.size > MAX_PDF_SIZE_BYTES) {
      showToast('PDF exceeds the 15 MB free local storage limit.');
      return;
    }

    setReplacingPdf(true);
    try {
      const pdfBase64 = await readFileAsDataUrl(file);
      const headers = await getBearerHeaders();
      const res = await fetch('/api/university-pyqs/upload', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          profYear: editProfYear,
          universityName: editUniversity.trim() || editingPaper.universityName,
          examYear: editExamYear,
          subjectCode: editSubjectCode,
          originalFileName: file.name,
          pdfBase64,
        }),
      });
      const data = (await res.json()) as {
        pdfUrl?: string;
        fileName?: string;
        sizeBytes?: number;
        error?: string;
      };
      if (!res.ok || !data.pdfUrl) {
        showToast(data.error || 'Could not replace PDF file.');
        return;
      }

      const oldPdfUrl = editPdfUrl;
      setEditPdfUrl(data.pdfUrl);
      setEditPdfFileName(data.fileName || file.name);
      setEditFileSizeBytes(data.sizeBytes || file.size);

      // Remove old local PDF if replacing with a new file
      if (isAdmin && oldPdfUrl.startsWith('/papers/university/') && oldPdfUrl !== data.pdfUrl) {
        await fetch('/api/university-pyqs/file', {
          method: 'DELETE',
          headers,
          body: JSON.stringify({ pdfUrl: oldPdfUrl }),
        }).catch(() => {});
      }

      showToast(`Uploaded replacement PDF (${data.fileName || file.name}). Click Save Changes.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'PDF replacement failed.');
    } finally {
      setReplacingPdf(false);
      e.target.value = '';
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPaper) return;
    if (editUniversity.trim().length < 2) {
      showToast('University name must be at least 2 characters.');
      return;
    }

    setSavingEdit(true);
    try {
      const subj =
        BHMS_SUBJECTS.find((s) => s.code === editSubjectCode) ||
        BHMS_SUBJECTS.find((s) => s.profYear === editProfYear) ||
        BHMS_SUBJECTS[0];

      await updateUniversityPyqPaper(
        { uid: firebaseUser.uid, email: profile.email },
        editingPaper.id,
        {
          profYear: editProfYear,
          universityName: editUniversity.trim(),
          examYear: editExamYear,
          examType: editExamType,
          paperNumber: editPaperNumber.trim(),
          subjectCode: subj.code,
          subjectName: subj.name,
          title: editTitle.trim() || editingPaper.title,
          notes: editNotes.trim(),
          pdfUrl: editPdfUrl,
          pdfFileName: editPdfFileName,
          fileSizeBytes: editFileSizeBytes,
          approvalStatus: isAdmin ? editApproval : 'faculty_review',
        }
      );

      setEditingPaper(null);
      await refreshCatalog();
      showToast('Updated University Examination PYQ paper record.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeletePaper = async (paper: UniversityPyqPaper) => {
    if (!isAdmin) return;
    setDeletingId(paper.id);
    try {
      await deleteUniversityPyqPaper({ uid: firebaseUser.uid, email: profile.email }, paper.id);

      if (paper.pdfUrl.startsWith('/papers/university/')) {
        const headers = await getBearerHeaders();
        await fetch('/api/university-pyqs/file', {
          method: 'DELETE',
          headers,
          body: JSON.stringify({ pdfUrl: paper.pdfUrl }),
        }).catch(() => {});
      }

      setConfirmDeleteId(null);
      if (editingPaper?.id === paper.id) {
        setEditingPaper(null);
      }
      await refreshCatalog();
      showToast(`Deleted "${paper.title}".`);
    } finally {
      setDeletingId(null);
    }
  };

  const inputClass =
    'w-full px-3 py-2 text-xs bg-subtle text-ink placeholder:text-ink-muted border border-line-strong rounded-xl focus:outline-none focus:border-brand';

  const readyQueueCount = queue.filter((q) => q.status === 'ready' || q.status === 'error').length;

  return (
    <div className="space-y-6">
      {/* Multi-PDF Batch Upload Card */}
      <div className="bg-surface border border-line rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="text-[11px] font-mono font-semibold text-brand-ink mb-0.5">
              BHMS → Professional Year → University → Exam Year → Subject → Original PDF
            </p>
            <h3 className="font-display text-lg font-bold text-ink">
              Upload BHMS University Examination PYQs (Multi-PDF Batch)
            </h3>
            <p className="text-xs text-ink-secondary mt-0.5">
              Upload one or multiple original university PDFs at once using free local server storage
              (max 15 MB per PDF). Original PDFs are preserved verbatim and kept strictly separate
              from AIAPGET PYQs.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-brand-soft text-brand-ink font-semibold tabular-nums">
            {universityPyqPapers.length} Uploaded Papers
          </span>
        </div>

        {/* Batch Default Metadata Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">
              Professional Year
            </label>
            <select
              value={defaultProfYear}
              onChange={(e) => setDefaultProfYear(e.target.value as BhmsProfYear)}
              className={inputClass}
            >
              <option value="first_prof">First BHMS</option>
              <option value="second_prof">Second BHMS</option>
              <option value="third_prof">Third BHMS</option>
              <option value="final_prof">Final BHMS</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">
              University Name (Required)
            </label>
            <input
              type="text"
              list="existing-universities-list"
              value={defaultUniversity}
              onChange={(e) => setDefaultUniversity(e.target.value)}
              placeholder="e.g., MUHS Nashik, RGUHS Karnataka, KUHS, MPMSU..."
              className={inputClass}
            />
            <datalist id="existing-universities-list">
              {existingUniversities.map((u) => (
                <option key={u} value={u} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">
              Examination Year
            </label>
            <input
              type="number"
              min={1990}
              max={2035}
              value={defaultExamYear}
              onChange={(e) => setDefaultExamYear(Number(e.target.value))}
              className={`${inputClass} font-mono`}
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono text-ink-secondary mb-1">
              Examination Type
            </label>
            <select
              value={defaultExamType}
              onChange={(e) => setDefaultExamType(e.target.value as UniversityExamType)}
              className={inputClass}
            >
              {EXAM_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dropzone / Multi-PDF Picker */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleSelectFiles(e.dataTransfer.files);
          }}
          className="rounded-2xl border-2 border-dashed border-line-strong bg-subtle/60 hover:bg-subtle transition-colors p-6 text-center space-y-3"
        >
          <div className="w-11 h-11 rounded-2xl bg-brand-soft text-brand-ink flex items-center justify-center mx-auto">
            <FileUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">
              Drop multiple BHMS University Question Paper PDFs here
            </p>
            <p className="text-xs text-ink-secondary mt-0.5">
              Select all PDFs for a year or university at once—you can verify each file’s subject,
              year, and exam type below before uploading.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-semibold cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              Select Multiple PDF Files
              <input
                type="file"
                accept="application/pdf"
                multiple
                disabled={uploadingBatch}
                onChange={(e) => {
                  handleSelectFiles(e.target.files);
                  e.target.value = '';
                }}
                className="hidden"
              />
            </label>
            {queue.length > 0 && (
              <button
                type="button"
                disabled={uploadingBatch}
                onClick={applyDefaultsToReadyQueue}
                className="px-3.5 py-2.5 rounded-xl bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
              >
                Apply Above Defaults to Queued Files
              </button>
            )}
          </div>
        </div>

        {/* Queued Files Review & Upload Workbench */}
        {queue.length > 0 && (
          <div className="space-y-3 pt-2 border-t border-line">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-ink">
                Upload Queue ({queue.length} {queue.length === 1 ? 'PDF' : 'PDFs'})
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {isAdmin && (
                  <select
                    value={defaultApproval}
                    onChange={(e) => setDefaultApproval(e.target.value as ApprovalStatus)}
                    className="px-2.5 py-1.5 text-xs bg-subtle text-ink border border-line rounded-xl"
                  >
                    <option value="published">Publish Immediately</option>
                    <option value="draft">Save as Draft</option>
                  </select>
                )}
                <button
                  type="button"
                  disabled={uploadingBatch}
                  onClick={() => setQueue((prev) => prev.filter((q) => q.status === 'uploading'))}
                  className="px-3 py-1.5 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-medium text-ink-secondary cursor-pointer"
                >
                  Clear Queue
                </button>
                <button
                  type="button"
                  disabled={uploadingBatch || readyQueueCount === 0}
                  onClick={() => void handleUploadAllQueued()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  {uploadingBatch ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  {uploadingBatch
                    ? 'Uploading PDFs...'
                    : `Upload ${readyQueueCount} Original PDF${readyQueueCount === 1 ? '' : 's'}`}
                </button>
              </div>
            </div>

            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {queue.map((row) => {
                const subjectsForRow = BHMS_SUBJECTS.filter((s) => s.profYear === row.profYear);
                return (
                  <div
                    key={row.queueId}
                    className={`rounded-xl border p-4 space-y-3 ${
                      row.status === 'done'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-500/40'
                        : row.status === 'error'
                          ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-500/40'
                          : 'bg-subtle/60 border-line'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-brand-ink shrink-0" />
                        <span className="text-xs font-semibold text-ink truncate">
                          {row.file.name}
                        </span>
                        <span className="text-[11px] font-mono text-ink-muted shrink-0">
                          ({formatBytes(row.file.size)})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {row.status === 'uploading' && (
                          <span className="inline-flex items-center gap-1 text-xs text-brand-ink font-medium">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Uploading...
                          </span>
                        )}
                        {row.status === 'done' && (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Uploaded
                          </span>
                        )}
                        {row.status === 'error' && (
                          <span className="inline-flex items-center gap-1 text-xs text-rose-700 dark:text-rose-400 font-semibold">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {row.errorMessage || 'Failed'}
                          </span>
                        )}
                        {row.status !== 'uploading' && (
                          <button
                            type="button"
                            onClick={() =>
                              setQueue((prev) => prev.filter((q) => q.queueId !== row.queueId))
                            }
                            className="p-1 text-ink-muted hover:text-ink cursor-pointer"
                            aria-label="Remove from queue"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {row.status !== 'done' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                        <select
                          value={row.profYear}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, {
                              profYear: e.target.value as BhmsProfYear,
                            })
                          }
                          className={inputClass}
                        >
                          <option value="first_prof">First BHMS</option>
                          <option value="second_prof">Second BHMS</option>
                          <option value="third_prof">Third BHMS</option>
                          <option value="final_prof">Final BHMS</option>
                        </select>

                        <input
                          type="text"
                          list="existing-universities-list"
                          value={row.universityName}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, { universityName: e.target.value })
                          }
                          placeholder="University Name *"
                          className={`${inputClass} lg:col-span-2`}
                        />

                        <select
                          value={row.subjectCode}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, { subjectCode: e.target.value })
                          }
                          className={`${inputClass} lg:col-span-2`}
                        >
                          {subjectsForRow.map((s) => (
                            <option key={s.code} value={s.code}>
                              {s.name} ({s.officialCode || s.code})
                            </option>
                          ))}
                        </select>

                        <input
                          type="number"
                          min={1990}
                          max={2035}
                          value={row.examYear}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, { examYear: Number(e.target.value) })
                          }
                          className={`${inputClass} font-mono`}
                        />

                        <select
                          value={row.examType}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, {
                              examType: e.target.value as UniversityExamType,
                            })
                          }
                          className={inputClass}
                        >
                          {EXAM_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>

                        <input
                          type="text"
                          value={row.paperNumber}
                          onChange={(e) =>
                            updateQueueRow(row.queueId, { paperNumber: e.target.value })
                          }
                          placeholder="Paper I / Paper II (optional)"
                          className={inputClass}
                        />

                        <input
                          type="text"
                          value={row.title}
                          onChange={(e) => updateQueueRow(row.queueId, { title: e.target.value })}
                          placeholder="Display Title"
                          className={`${inputClass} sm:col-span-2 lg:col-span-3`}
                        />

                        <input
                          type="text"
                          value={row.notes}
                          onChange={(e) => updateQueueRow(row.queueId, { notes: e.target.value })}
                          placeholder="Session / Scheme Note (optional)"
                          className={inputClass}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Inline Edit Panel (When Editing an Uploaded Paper) */}
      {editingPaper && (
        <form
          onSubmit={handleSaveEdit}
          className="bg-surface border-2 border-brand/50 rounded-2xl p-5 sm:p-6 space-y-4 shadow-md"
        >
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <div>
              <p className="text-[11px] font-mono text-brand-ink font-semibold">
                Editing Uploaded University Question Paper
              </p>
              <h4 className="font-display text-base font-bold text-ink">{editingPaper.title}</h4>
            </div>
            <button
              type="button"
              onClick={() => setEditingPaper(null)}
              className="p-1.5 rounded-xl bg-subtle border border-line text-ink cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Professional Year
              </label>
              <select
                value={editProfYear}
                onChange={(e) => {
                  const nextYr = e.target.value as BhmsProfYear;
                  setEditProfYear(nextYr);
                  const validSubjs = BHMS_SUBJECTS.filter((s) => s.profYear === nextYr);
                  if (!validSubjs.some((s) => s.code === editSubjectCode)) {
                    setEditSubjectCode(validSubjs[0]?.code || '');
                  }
                }}
                className={inputClass}
              >
                <option value="first_prof">First BHMS</option>
                <option value="second_prof">Second BHMS</option>
                <option value="third_prof">Third BHMS</option>
                <option value="final_prof">Final BHMS</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                University Name
              </label>
              <input
                required
                type="text"
                list="existing-universities-list"
                value={editUniversity}
                onChange={(e) => setEditUniversity(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Examination Year
              </label>
              <input
                required
                type="number"
                min={1990}
                max={2035}
                value={editExamYear}
                onChange={(e) => setEditExamYear(Number(e.target.value))}
                className={`${inputClass} font-mono`}
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Examination Type
              </label>
              <select
                value={editExamType}
                onChange={(e) => setEditExamType(e.target.value as UniversityExamType)}
                className={inputClass}
              >
                {EXAM_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="lg:col-span-2">
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">Subject</label>
              <select
                value={editSubjectCode}
                onChange={(e) => setEditSubjectCode(e.target.value)}
                className={inputClass}
              >
                {BHMS_SUBJECTS.filter((s) => s.profYear === editProfYear).map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name} ({s.officialCode || s.code})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Paper Number (Optional)
              </label>
              <input
                type="text"
                value={editPaperNumber}
                onChange={(e) => setEditPaperNumber(e.target.value)}
                placeholder="e.g., Paper I"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Visibility
              </label>
              <select
                value={editApproval}
                disabled={!isAdmin}
                onChange={(e) => setEditApproval(e.target.value as ApprovalStatus)}
                className={inputClass}
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="faculty_review">Faculty Review</option>
                <option value="admin_approval">Admin Approval</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Display Title
              </label>
              <input
                required
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-ink-secondary mb-1">
                Notes (Optional — Session Month / Scheme)
              </label>
              <input
                type="text"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Replace PDF file bar */}
          <div className="bg-subtle border border-line rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-ink-secondary">
              <span className="font-semibold text-ink">Current PDF:</span> {editPdfFileName} (
              {formatBytes(editFileSizeBytes)})
            </div>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer">
              {replacingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileUp className="w-3.5 h-3.5" />
              )}
              {replacingPdf ? 'Replacing PDF...' : 'Replace PDF File'}
              <input
                type="file"
                accept="application/pdf"
                disabled={replacingPdf}
                onChange={(e) => void handleReplaceEditPdf(e)}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={savingEdit || replacingPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {savingEdit ? 'Saving Changes...' : 'Save Paper Changes'}
            </button>
            <button
              type="button"
              onClick={() => setEditingPaper(null)}
              className="px-4 py-2 rounded-xl bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-ink cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Uploaded Papers Table / Library */}
      <div className="bg-surface border border-line rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-base font-bold text-ink">
              Uploaded BHMS University Question Papers ({filteredExistingPapers.length})
            </h4>
            <p className="text-xs text-ink-secondary">
              Edit metadata, replace PDFs, or delete papers at any time.
            </p>
          </div>
        </div>

        {/* Management Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={listSearch}
              onChange={(e) => setListSearch(e.target.value)}
              placeholder="Search uploaded papers..."
              className={`${inputClass} pl-8`}
            />
          </div>

          <select
            value={listProfFilter}
            onChange={(e) => setListProfFilter(e.target.value as BhmsProfYear | 'all')}
            className={inputClass}
          >
            <option value="all">All Professional Years</option>
            <option value="first_prof">First BHMS</option>
            <option value="second_prof">Second BHMS</option>
            <option value="third_prof">Third BHMS</option>
            <option value="final_prof">Final BHMS</option>
          </select>

          <select
            value={listUniFilter}
            onChange={(e) => setListUniFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Universities</option>
            {existingUniversities.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>

          <select
            value={listYearFilter}
            onChange={(e) => setListYearFilter(e.target.value)}
            className={`${inputClass} font-mono`}
          >
            <option value="all">All Exam Years</option>
            {existingYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {filteredExistingPapers.length === 0 ? (
          <div className="rounded-xl bg-subtle/60 border border-line p-8 text-center text-xs text-ink-secondary">
            {universityPyqPapers.length === 0
              ? 'No BHMS university examination papers uploaded yet. Select your PDF files above to begin building the year-wise archive.'
              : 'No uploaded papers match the current filter.'}
          </div>
        ) : (
          <div className="divide-y divide-line">
            {filteredExistingPapers.map((paper) => {
              const isConfirmingDelete = confirmDeleteId === paper.id;
              return (
                <div
                  key={paper.id}
                  className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded-full bg-brand-soft text-brand-ink font-semibold">
                        {PROF_YEAR_LABELS[paper.profYear].short}
                      </span>
                      <span className="font-semibold text-ink">{paper.universityName}</span>
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink font-semibold">{paper.examYear}</span>
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink-secondary">{paper.examType}</span>
                      {paper.paperNumber && (
                        <>
                          <span className="text-ink-muted">·</span>
                          <span className="text-ink-secondary">{paper.paperNumber}</span>
                        </>
                      )}
                      {paper.approvalStatus !== 'published' && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300 uppercase text-[10px]">
                          {paper.approvalStatus}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-ink">{paper.title}</p>
                    <p className="text-[11.5px] text-ink-muted">
                      {paper.subjectName} ({paper.subjectCode}) · {paper.pdfFileName} (
                      {formatBytes(paper.fileSizeBytes)})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={paper.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-xs font-medium text-ink"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View
                    </a>
                    <a
                      href={paper.pdfUrl}
                      download={paper.pdfFileName}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-xs font-medium text-ink"
                    >
                      <Download className="w-3.5 h-3.5" />
                      PDF
                    </a>
                    <button
                      type="button"
                      onClick={() => openEditPaper(paper)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-subtle hover:bg-elevated border border-line text-xs font-semibold text-brand-ink cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>

                    {isAdmin &&
                      (isConfirmingDelete ? (
                        <div className="inline-flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/35 rounded-lg px-2 py-1">
                          <button
                            type="button"
                            disabled={deletingId === paper.id}
                            onClick={() => void handleDeletePaper(paper)}
                            className="text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                          >
                            {deletingId === paper.id ? 'Deleting...' : 'Confirm Delete'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-xs text-ink-secondary hover:text-ink cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(paper.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-semibold text-rose-700 dark:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
