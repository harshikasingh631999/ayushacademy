import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  CreditCard,
  Database,
  FileCheck2,
  FileText,
  FileUp,
  History,
  Layers,
  PenSquare,
  Shield,
  Users,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { AdminAiapgetPapersPanel } from './AdminAiapgetPapersPanel';
import { AdminUniversityPyqPanel } from './AdminUniversityPyqPanel';
import { AdminStudentAnalyticsPanel } from './AdminStudentAnalyticsPanel';
import { NtetAccessAdminPanel } from './ntet/NtetAccessAdminPanel';
import {
  createCurriculumNodeDocument,
  createNoteDocument,
  createQuestionDocument,
  fetchAuditLogs,
  listAllUsersAdmin,
  syncStarterCatalogToFirestore,
  toggleAyushStream,
  updateContentApprovalStatus,
  updateUserRoleByAdmin,
} from '../lib/firestoreService';
import {
  BHMS_SUBJECTS,
  NOTE_CATEGORIES,
  type ApprovalStatus,
  type AuditLog,
  type BhmsProfYear,
  type MillerLevel,
  type NoteCategory,
  type QuestionFormat,
  type QuestionSourceType,
  type UserProfile,
  type UserRole,
} from '../types/academy';

// ---------------------------------------------------------------------------
// 1. FACULTY CONTENT AUTHORING STUDIO (Notes, MCQs, CSV Bulk Import, CBDC)
// ---------------------------------------------------------------------------
export function FacultyStudioView() {
  const { firebaseUser, profile, isAdmin, isFacultyOrAdmin, refreshCatalog, showToast } = useAcademy();
  const [tab, setTab] = useState<
    'note' | 'question' | 'csv' | 'cbdc' | 'aiapget-papers' | 'university-pyqs'
  >('note');
  const [saving, setSaving] = useState(false);

  // Note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState('HomUG-OM-I');
  const [noteCategory, setNoteCategory] = useState<NoteCategory>('Detailed Notes');
  const [noteFormat, setNoteFormat] = useState<'typed' | 'handwritten'>('typed');
  const [noteSummary, setNoteSummary] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteHandwrittenRef, setNoteHandwrittenRef] = useState('');
  const [noteBib, setNoteBib] = useState('');
  const [noteStatus, setNoteStatus] = useState<ApprovalStatus>('faculty_review');

  // Question form
  const [qSubject, setQSubject] = useState('HomUG-OM-I');
  const [qTrack, setQTrack] = useState<'bhms_ug' | 'aiapget'>('aiapget');
  const [qFormat, setQFormat] = useState<QuestionFormat>('mcq');
  const [qSource, setQSource] = useState<QuestionSourceType>('academy_practice');
  const [qExamName, setQExamName] = useState('AYUSH Universe Verified Bank');
  const [qYear, setQYear] = useState(0);
  const [qDiff, setQDiff] = useState<'Easy' | 'Moderate' | 'High-Yield'>('Moderate');
  const [qTopic, setQTopic] = useState('');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qModelAns, setQModelAns] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [qRef, setQRef] = useState('');

  // CSV bulk import
  const [csvText, setCsvText] = useState(
    'HomUG-HP,aiapget,academy_practice,Easy,What is the drug-to-vehicle ratio in the Centesimal scale?,1:9,1:99,1:500,1:50000,1,Centesimal scale uses 1 part medicinal substance to 99 parts vehicle (1:99).,HPI Vol. I & Organon 5th Ed.'
  );

  // CBDC form
  const [cbdcSubject, setCbdcSubject] = useState('HomUG-OM-I');
  const [cbdcCode, setCbdcCode] = useState('');
  const [cbdcUnit, setCbdcUnit] = useState('');
  const [cbdcChapter, setCbdcChapter] = useState('');
  const [cbdcTopic, setCbdcTopic] = useState('');
  const [cbdcDesc, setCbdcDesc] = useState('');
  const [cbdcObjectives, setCbdcObjectives] = useState('');
  const [cbdcMiller, setCbdcMiller] = useState<MillerLevel>('Knows How');

  if (!firebaseUser || !profile || !isFacultyOrAdmin) {
    return (
      <div className="bg-surface border border-line rounded-2xl p-8 text-center">
        <p className="font-display text-xl font-semibold text-ink mb-2">
          Faculty &amp; Content Manager Access Required
        </p>
        <p className="text-sm text-ink-secondary">
          Only verified Faculty, Content Managers, or Super Admins can author curriculum material.
        </p>
      </div>
    );
  }

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = BHMS_SUBJECTS.find((s) => s.code === noteSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? noteStatus : 'faculty_review';
      await createNoteDocument(
        { uid: firebaseUser.uid, fullName: profile.fullName, email: profile.email },
        {
          streamId: 'homoeopathy',
          profYear: subj.profYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: 'Faculty Authored Unit',
          chapter: noteCategory,
          topic: noteTitle,
          competencyCode: `${subj.code}-NOTE`,
          title: noteTitle,
          category: noteCategory,
          format: noteFormat,
          accessTier: 'free',
          summary: noteSummary,
          content: noteContent,
          handwrittenRef: noteFormat === 'handwritten' ? noteHandwrittenRef : '',
          bibliography: noteBib,
          version: 'v1.0',
          allowPrint: true,
          approvalStatus: targetStatus,
        }
      );
      await refreshCatalog();
      setNoteTitle('');
      setNoteSummary('');
      setNoteContent('');
      setNoteBib('');
      showToast(`Note saved with status: ${targetStatus.replace('_', ' ')}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = BHMS_SUBJECTS.find((s) => s.code === qSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      await createQuestionDocument(
        { uid: firebaseUser.uid, email: profile.email },
        {
          streamId: 'homoeopathy',
          examTrack: qTrack,
          profYear: qTrack === 'aiapget' ? 'aiapget' : subj.profYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: 'Core Syllabus',
          chapter: qTopic || 'General',
          topic: qTopic || 'General',
          competencyCode: subj.code,
          questionFormat: qFormat,
          sourceType: qSource,
          examName: qExamName,
          pyqYear: Number(qYear) || 0,
          difficulty: qDiff,
          prompt: qPrompt,
          options: qFormat === 'mcq' ? [qOpt0, qOpt1, qOpt2, qOpt3] : [],
          correctIndex: qFormat === 'mcq' ? qCorrect : -1,
          modelAnswer: qFormat === 'mcq' ? '' : qModelAns,
          explanation: qExplanation,
          reference: qRef,
          approvalStatus: targetStatus,
        }
      );
      await refreshCatalog();
      setQPrompt('');
      setQOpt0('');
      setQOpt1('');
      setQOpt2('');
      setQOpt3('');
      setQModelAns('');
      setQExplanation('');
      showToast(`Question submitted (${targetStatus.replace('_', ' ')}).`);
    } finally {
      setSaving(false);
    }
  };

  const handleCsvBulkImport = async () => {
    const rows = csvText
      .split('\n')
      .map((r) => r.trim())
      .filter((r) => r.length > 0 && !r.toLowerCase().startsWith('subjectcode,'));

    if (rows.length === 0) {
      showToast('Paste at least one CSV question row before importing.');
      return;
    }

    setSaving(true);
    let imported = 0;
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      for (const row of rows.slice(0, 25)) {
        const cols = row.split(',').map((c) => c.trim());
        if (cols.length < 12) continue;
        const [
          sCode,
          track,
          srcType,
          diff,
          prompt,
          o0,
          o1,
          o2,
          o3,
          corrIdx,
          expl,
          ref,
        ] = cols;
        const subj = BHMS_SUBJECTS.find((s) => s.code === sCode) || BHMS_SUBJECTS[0];
        await createQuestionDocument(
          { uid: firebaseUser.uid, email: profile.email },
          {
            streamId: 'homoeopathy',
            examTrack: track === 'bhms_ug' ? 'bhms_ug' : 'aiapget',
            profYear: track === 'aiapget' ? 'aiapget' : subj.profYear,
            subjectCode: subj.code,
            subjectName: subj.name,
            unit: 'CSV Imported Batch',
            chapter: 'Bulk Import',
            topic: subj.shortName,
            competencyCode: subj.code,
            questionFormat: 'mcq',
            sourceType: (['verified_pyq', 'reconstructed_pyq', 'pyq_based_practice', 'academy_practice'].includes(srcType)
              ? srcType
              : 'academy_practice') as QuestionSourceType,
            examName: 'CSV Bulk Import',
            pyqYear: 0,
            difficulty: (['Easy', 'Moderate', 'High-Yield'].includes(diff) ? diff : 'Moderate') as 'Easy' | 'Moderate' | 'High-Yield',
            prompt,
            options: [o0, o1, o2, o3],
            correctIndex: Math.max(0, Math.min(3, Number(corrIdx) || 0)),
            modelAnswer: '',
            explanation: expl,
            reference: ref,
            approvalStatus: targetStatus,
          }
        );
        imported++;
      }
      await refreshCatalog();
      showToast(`Imported ${imported} MCQs into Firestore (${targetStatus.replace('_', ' ')}).`);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateCbdc = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = BHMS_SUBJECTS.find((s) => s.code === cbdcSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      await createCurriculumNodeDocument(
        { uid: firebaseUser.uid, email: profile.email },
        {
          streamId: 'homoeopathy',
          profYear: subj.profYear as BhmsProfYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: cbdcUnit,
          chapter: cbdcChapter,
          topic: cbdcTopic,
          competencyCode: cbdcCode,
          description: cbdcDesc,
          learningObjectives: cbdcObjectives
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
          expectedOutcomes: 'Verified under NCH CBDC Regulations 2022 faculty governance.',
          millerLevel: cbdcMiller,
          tlMethods: 'Interactive Lecture, Small Group Discussion, Clinical Demonstration',
          assessmentMethods: 'SAQ/LAQ, OSPE/OSCE, Viva-Voce',
          curriculumVersion: 'NCH CBDC BHMS Regulations 2022',
          approvalStatus: targetStatus,
        }
      );
      await refreshCatalog();
      setCbdcCode('');
      setCbdcTopic('');
      setCbdcDesc('');
      setCbdcObjectives('');
      showToast(`Competency node saved (${targetStatus.replace('_', ' ')}).`);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2 text-sm bg-subtle text-ink placeholder:text-ink-muted border border-line-strong rounded-xl focus:outline-none focus:border-brand transition-colors';

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
            Approval Pipeline: Draft → Faculty Review → Admin Approval → Published
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Faculty Authoring Studio</h2>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-subtle border border-line rounded-xl">
          {(
            [
              { id: 'note', label: 'Add Digital Note' },
              { id: 'question', label: 'Add MCQ / PYQ' },
              { id: 'university-pyqs', label: 'University Exam PYQs' },
              { id: 'aiapget-papers', label: 'AIAPGET PYQ Papers' },
              { id: 'csv', label: 'Bulk CSV Import' },
              { id: 'cbdc', label: 'Add CBDC Node' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-surface text-brand-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'note' && (
        <form onSubmit={handleCreateNote} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Subject</label>
              <select
                value={noteSubject}
                onChange={(e) => setNoteSubject(e.target.value)}
                className={inputClass}
              >
                {BHMS_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.shortName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Note Category</label>
              <select
                value={noteCategory}
                onChange={(e) => setNoteCategory(e.target.value as NoteCategory)}
                className={inputClass}
              >
                {NOTE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Format</label>
              <select
                value={noteFormat}
                onChange={(e) => setNoteFormat(e.target.value as 'typed' | 'handwritten')}
                className={inputClass}
              >
                <option value="typed">Typed Monograph</option>
                <option value="handwritten">Handwritten / Scanned Sheet</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-1.5">Note Title</label>
            <input
              required
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="e.g., Organon §245–251: Posology & Repetition of Doses"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-1.5">Executive Summary</label>
            <input
              required
              type="text"
              value={noteSummary}
              onChange={(e) => setNoteSummary(e.target.value)}
              placeholder="Concise 1–2 sentence overview..."
              className={inputClass}
            />
          </div>

          {noteFormat === 'handwritten' && (
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">
                Handwritten Sheet Reference / URL
              </label>
              <input
                type="text"
                value={noteHandwrittenRef}
                onChange={(e) => setNoteHandwrittenRef(e.target.value)}
                placeholder="Sheet identifier or document reference..."
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-ink mb-1.5">
              Full Note Body (supports ## headings, bullets, and markdown tables)
            </label>
            <textarea
              required
              rows={7}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              className={`${inputClass} font-mono`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">
                Reference Bibliography (Required)
              </label>
              <input
                required
                type="text"
                value={noteBib}
                onChange={(e) => setNoteBib(e.target.value)}
                placeholder="Standard textbook & edition citations..."
                className={inputClass}
              />
            </div>
            {isAdmin && (
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">Workflow Status</label>
                <select
                  value={noteStatus}
                  onChange={(e) => setNoteStatus(e.target.value as ApprovalStatus)}
                  className={inputClass}
                >
                  <option value="draft">Draft</option>
                  <option value="faculty_review">Faculty Review</option>
                  <option value="admin_approval">Admin Approval</option>
                  <option value="published">Published</option>
                </select>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer disabled:opacity-60"
          >
            <PenSquare className="w-3.5 h-3.5" />
            {saving ? 'Saving Note...' : 'Submit Note to Workflow'}
          </button>
        </form>
      )}

      {tab === 'question' && (
        <form onSubmit={handleCreateQuestion} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Subject</label>
              <select
                value={qSubject}
                onChange={(e) => setQSubject(e.target.value)}
                className={inputClass}
              >
                {BHMS_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.shortName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Exam Track</label>
              <select
                value={qTrack}
                onChange={(e) => setQTrack(e.target.value as 'bhms_ug' | 'aiapget')}
                className={inputClass}
              >
                <option value="aiapget">AIAPGET Homoeopathy</option>
                <option value="bhms_ug">BHMS University</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Format</label>
              <select
                value={qFormat}
                onChange={(e) => setQFormat(e.target.value as QuestionFormat)}
                className={inputClass}
              >
                <option value="mcq">Objective MCQ</option>
                <option value="long_answer">Long Answer (LAQ)</option>
                <option value="short_answer">Short Answer (SAQ)</option>
                <option value="short_note">Short Note</option>
                <option value="differentiate">Differentiate Between</option>
                <option value="definition">Definition</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1.5">Provenance</label>
              <select
                value={qSource}
                onChange={(e) => setQSource(e.target.value as QuestionSourceType)}
                className={inputClass}
              >
                <option value="academy_practice">Academy Practice</option>
                <option value="pyq_based_practice">PYQ-Based Practice</option>
                <option value="reconstructed_pyq">Reconstructed PYQ</option>
                <option value="verified_pyq">Verified Original PYQ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              placeholder="Topic / Chapter"
              className={inputClass}
            />
            <input
              type="text"
              value={qExamName}
              onChange={(e) => setQExamName(e.target.value)}
              placeholder="Exam / Source Paper Name"
              className={inputClass}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={qYear}
                onChange={(e) => setQYear(Number(e.target.value))}
                placeholder="PYQ Year (0 if N/A)"
                className={`${inputClass} font-mono`}
              />
              <select
                value={qDiff}
                onChange={(e) => setQDiff(e.target.value as 'Easy' | 'Moderate' | 'High-Yield')}
                className={inputClass}
              >
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="High-Yield">High-Yield</option>
              </select>
            </div>
          </div>

          <textarea
            required
            rows={3}
            value={qPrompt}
            onChange={(e) => setQPrompt(e.target.value)}
            placeholder="Question stem..."
            className={inputClass}
          />

          {qFormat === 'mcq' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input required type="text" value={qOpt0} onChange={(e) => setQOpt0(e.target.value)} placeholder="Option A" className={inputClass} />
                <input required type="text" value={qOpt1} onChange={(e) => setQOpt1(e.target.value)} placeholder="Option B" className={inputClass} />
                <input required type="text" value={qOpt2} onChange={(e) => setQOpt2(e.target.value)} placeholder="Option C" className={inputClass} />
                <input required type="text" value={qOpt3} onChange={(e) => setQOpt3(e.target.value)} placeholder="Option D" className={inputClass} />
              </div>
              <select
                value={qCorrect}
                onChange={(e) => setQCorrect(Number(e.target.value))}
                className="px-3.5 py-2 text-sm bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
              >
                <option value={0}>Correct Answer: Option A</option>
                <option value={1}>Correct Answer: Option B</option>
                <option value={2}>Correct Answer: Option C</option>
                <option value={3}>Correct Answer: Option D</option>
              </select>
            </div>
          ) : (
            <textarea
              rows={4}
              value={qModelAns}
              onChange={(e) => setQModelAns(e.target.value)}
              placeholder="Structured University Model Answer..."
              className={inputClass}
            />
          )}

          <textarea
            required
            rows={2}
            value={qExplanation}
            onChange={(e) => setQExplanation(e.target.value)}
            placeholder="Detailed explanation..."
            className={inputClass}
          />
          <input
            required
            type="text"
            value={qRef}
            onChange={(e) => setQRef(e.target.value)}
            placeholder="Verified Reference / Textbook Citation (e.g., Organon 6th Ed. §270)"
            className={inputClass}
          />

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Submitting...' : 'Submit Question to Bank'}
          </button>
        </form>
      )}

      {tab === 'csv' && (
        <div className="bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              Bulk MCQ Import via CSV (Excel / Sheets Compatible)
            </h3>
            <p className="text-xs text-ink-secondary mt-1 font-mono break-all">
              Format: subjectCode,examTrack,sourceType,difficulty,prompt,optA,optB,optC,optD,correctIndex(0-3),explanation,reference
            </p>
          </div>
          <textarea
            rows={7}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs font-mono bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
          />
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleCsvBulkImport()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer disabled:opacity-60"
          >
            <FileUp className="w-3.5 h-3.5" />
            {saving ? 'Importing Batch...' : 'Import CSV Rows to Firestore'}
          </button>
        </div>
      )}

      {tab === 'cbdc' && (
        <form onSubmit={handleCreateCbdc} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select
              value={cbdcSubject}
              onChange={(e) => setCbdcSubject(e.target.value)}
              className={inputClass}
            >
              {BHMS_SUBJECTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.shortName}
                </option>
              ))}
            </select>
            <input
              required
              type="text"
              value={cbdcCode}
              onChange={(e) => setCbdcCode(e.target.value)}
              placeholder="Official NCH Competency Code"
              className={`${inputClass} font-mono`}
            />
            <select
              value={cbdcMiller}
              onChange={(e) => setCbdcMiller(e.target.value as MillerLevel)}
              className={inputClass}
            >
              <option value="Knows">Knows</option>
              <option value="Knows How">Knows How</option>
              <option value="Shows How">Shows How</option>
              <option value="Does">Does</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required type="text" value={cbdcUnit} onChange={(e) => setCbdcUnit(e.target.value)} placeholder="Unit Name" className={inputClass} />
            <input required type="text" value={cbdcChapter} onChange={(e) => setCbdcChapter(e.target.value)} placeholder="Chapter Name" className={inputClass} />
          </div>
          <input required type="text" value={cbdcTopic} onChange={(e) => setCbdcTopic(e.target.value)} placeholder="Topic Title" className={inputClass} />
          <textarea required rows={3} value={cbdcDesc} onChange={(e) => setCbdcDesc(e.target.value)} placeholder="Verified NCH Competency Description..." className={inputClass} />
          <textarea required rows={3} value={cbdcObjectives} onChange={(e) => setCbdcObjectives(e.target.value)} placeholder="Specific Learning Objectives (one per line)..." className={inputClass} />
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Saving Competency...' : 'Submit CBDC Node'}
          </button>
        </form>
      )}

      {tab === 'university-pyqs' && <AdminUniversityPyqPanel />}

      {tab === 'aiapget-papers' && <AdminAiapgetPapersPanel />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. ADMIN GOVERNANCE CONSOLE (Approvals, RBAC Users, Multi-AYUSH, Audit Logs)
// ---------------------------------------------------------------------------
export function AdminConsoleView() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isSuperAdmin,
    streams,
    liveNotes,
    liveQuestions,
    liveCurriculumNodes,
    refreshCatalog,
    showToast,
  } = useAcademy();

  const [tab, setTab] = useState<
    | 'student-analytics'
    | 'university-pyqs'
    | 'aiapget-papers'
    | 'approvals'
    | 'users'
    | 'streams'
    | 'ntet-access'
    | 'audit'
  >('student-analytics');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    if (tab === 'users' && isSuperAdmin) {
      void listAllUsersAdmin().then(setUsers).catch(() => {});
    }
    if (tab === 'audit') {
      void fetchAuditLogs().then(setLogs).catch(() => {});
    }
  }, [tab, isAdmin, isSuperAdmin]);

  if (!firebaseUser || !profile || !isAdmin) {
    return (
      <div className="bg-surface border border-line rounded-2xl p-8 text-center">
        <Shield className="w-7 h-7 text-brand-ink mx-auto mb-2" />
        <p className="font-display text-xl font-semibold text-ink mb-1">
          Administrator Governance Restricted
        </p>
        <p className="text-sm text-ink-secondary">
          Only Super Admins and Content Managers may access the governance console.
        </p>
      </div>
    );
  }

  const handleStatusChange = async (
    col: 'notes' | 'questions' | 'curriculumNodes',
    id: string,
    status: ApprovalStatus
  ) => {
    await updateContentApprovalStatus(
      { uid: firebaseUser.uid, email: profile.email },
      col,
      id,
      status
    );
    await refreshCatalog();
    showToast(`Updated item status to ${status.replace('_', ' ')}.`);
  };

  const handleSyncStarter = async () => {
    setSyncing(true);
    try {
      const count = await syncStarterCatalogToFirestore({
        uid: firebaseUser.uid,
        email: profile.email,
      });
      await refreshCatalog();
      showToast(`Synced ${count} verified NCH CBDC starter records to Firestore.`);
    } finally {
      setSyncing(false);
    }
  };

  const handleRoleUpdate = async (uid: string, nextRole: UserRole) => {
    await updateUserRoleByAdmin(uid, nextRole);
    setUsers((prev) => prev.map((u) => (u.uid === uid ? { ...u, role: nextRole } : u)));
    showToast(`Role updated to ${nextRole.replace('_', ' ')}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-mono font-semibold text-brand-ink mb-1">
            Role-Based Governance · Approval Gate · Multi-AYUSH Registry · Audit Logs
          </p>
          <h2 className="font-display text-3xl font-bold text-ink">Admin Governance Console</h2>
        </div>

        <button
          type="button"
          disabled={syncing}
          onClick={() => void handleSyncStarter()}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl transition-colors cursor-pointer self-start md:self-auto disabled:opacity-60"
        >
          <Database className="w-3.5 h-3.5" />
          {syncing ? 'Syncing Catalog...' : 'Sync Verified Starter Catalog to Firestore'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-subtle border border-line rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setTab('student-analytics')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'student-analytics'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          Student Analytics
        </button>
        <button
          type="button"
          onClick={() => setTab('university-pyqs')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'university-pyqs'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <FileCheck2 className="w-3.5 h-3.5" />
          University Exam PYQs
        </button>
        <button
          type="button"
          onClick={() => setTab('aiapget-papers')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'aiapget-papers'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          AIAPGET Papers (2019–25)
        </button>
        <button
          type="button"
          onClick={() => setTab('approvals')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'approvals'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Content Approval Queue
        </button>
        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setTab('users')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              tab === 'users'
                ? 'bg-surface text-brand-ink shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            User Roles (RBAC)
          </button>
        )}
        {isSuperAdmin && (
          <button
            type="button"
            onClick={() => setTab('streams')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              tab === 'streams'
                ? 'bg-surface text-brand-ink shadow-xs'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Multi-AYUSH Streams
          </button>
        )}
        <button
          type="button"
          onClick={() => setTab('ntet-access')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'ntet-access'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          NTET Paid Access
        </button>
        <button
          type="button"
          onClick={() => setTab('audit')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            tab === 'audit'
              ? 'bg-surface text-brand-ink shadow-xs'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          Audit Trail
        </button>
      </div>

      {tab === 'student-analytics' && <AdminStudentAnalyticsPanel />}

      {tab === 'university-pyqs' && <AdminUniversityPyqPanel />}

      {tab === 'aiapget-papers' && <AdminAiapgetPapersPanel />}

      {tab === 'ntet-access' && (
        <NtetAccessAdminPanel
          adminUid={firebaseUser.uid}
          adminEmail={profile.email}
          onNotify={showToast}
        />
      )}

      {tab === 'approvals' && (
        <div className="space-y-4">
          <div className="bg-surface border border-line rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-ink">
              Firestore Live Notes ({liveNotes.length}) · Questions ({liveQuestions.length}) · CBDC (
              {liveCurriculumNodes.length})
            </h3>
            {liveNotes.length + liveQuestions.length + liveCurriculumNodes.length === 0 ? (
              <p className="text-sm text-ink-secondary">
                No custom Firestore documents yet. Click &quot;Sync Verified Starter Catalog to Firestore&quot; above or submit items in Faculty Studio.
              </p>
            ) : (
              <div className="divide-y divide-line">
                {liveNotes.map((n) => (
                  <div key={n.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono font-semibold text-brand-ink">
                        NOTE · {n.subjectCode} · {n.approvalStatus.toUpperCase()}
                      </p>
                      <p className="text-sm font-semibold text-ink mt-0.5">{n.title}</p>
                    </div>
                    <select
                      value={n.approvalStatus}
                      onChange={(e) =>
                        void handleStatusChange('notes', n.id, e.target.value as ApprovalStatus)
                      }
                      className="px-3 py-1.5 text-xs bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
                    >
                      <option value="draft">Draft</option>
                      <option value="faculty_review">Faculty Review</option>
                      <option value="admin_approval">Admin Approval</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                ))}
                {liveQuestions.map((q) => (
                  <div key={q.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="max-w-xl">
                      <p className="text-xs font-mono font-semibold text-brand-ink">
                        QUESTION · {q.subjectCode} · {q.approvalStatus.toUpperCase()}
                      </p>
                      <p className="text-xs text-ink line-clamp-1 mt-0.5">{q.prompt}</p>
                    </div>
                    <select
                      value={q.approvalStatus}
                      onChange={(e) =>
                        void handleStatusChange('questions', q.id, e.target.value as ApprovalStatus)
                      }
                      className="px-3 py-1.5 text-xs bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
                    >
                      <option value="draft">Draft</option>
                      <option value="faculty_review">Faculty Review</option>
                      <option value="admin_approval">Admin Approval</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'users' && isSuperAdmin && (
        <div className="bg-surface border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="font-display text-lg font-bold text-ink">
              Registered Accounts &amp; Role Assignment ({users.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-subtle text-xs font-mono text-ink-secondary">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Prof Year</th>
                  <th className="px-6 py-3">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {users.map((u) => (
                  <tr key={u.uid} className="hover:bg-subtle/60 transition-colors">
                    <td className="px-6 py-3 font-semibold text-ink">{u.fullName}</td>
                    <td className="px-6 py-3 text-xs text-ink-secondary">{u.email}</td>
                    <td className="px-6 py-3 font-mono text-xs text-ink-secondary">{u.profYear}</td>
                    <td className="px-6 py-3">
                      <select
                        value={u.role}
                        onChange={(e) => void handleRoleUpdate(u.uid, e.target.value as UserRole)}
                        className="px-3 py-1.5 text-xs bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
                      >
                        <option value="student">Student</option>
                        <option value="faculty">Subject Expert / Faculty</option>
                        <option value="content_manager">Content Manager</option>
                        <option value="super_admin">Super Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'streams' && isSuperAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {streams.map((st) => (
            <div key={st.id} className="bg-surface border border-line rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-xs text-brand-ink font-semibold">
                  {st.code} · {st.active ? 'ACTIVE' : 'INACTIVE (PHASE 8 READY)'}
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    await toggleAyushStream(st, !st.active);
                    await refreshCatalog();
                    showToast(`${st.name} stream set to ${!st.active ? 'Active' : 'Inactive'}.`);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                    st.active
                      ? 'bg-brand text-white border-brand hover:bg-brand-hover'
                      : 'bg-subtle text-ink border-line-strong hover:border-brand'
                  }`}
                >
                  {st.active ? 'Deactivate' : 'Activate Stream'}
                </button>
              </div>
              <h3 className="font-display text-xl font-bold text-ink">{st.name}</h3>
              <p className="text-xs text-ink-secondary leading-relaxed">{st.description}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="bg-surface border border-line rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-line">
            <h3 className="font-display text-lg font-bold text-ink">
              Immutable Admin &amp; Faculty Activity Log ({logs.length})
            </h3>
          </div>
          {logs.length === 0 ? (
            <div className="p-8 text-center text-sm text-ink-secondary">
              No audit log entries recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-line">
              {logs.map((l) => (
                <div key={l.id} className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-brand-ink mr-2">{l.action}</span>
                    <span className="text-ink">{l.summary}</span>
                  </div>
                  <span className="font-mono text-ink-muted">{l.actorEmail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
