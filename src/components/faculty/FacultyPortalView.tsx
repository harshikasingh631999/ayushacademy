import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FileUp,
  Layers,
  Loader2,
  MessageSquareText,
  Plus,
  Radio,
  RefreshCw,
  ShieldAlert,
  Video,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { AdminUniversityPyqPanel } from '../AdminUniversityPyqPanel';
import {
  createEdTechClass,
  fetchEdTechBatchesForAdmin,
  fetchEdTechBatchesForFaculty,
  fetchEdTechClassesForAdmin,
  fetchEdTechClassesForFaculty,
  updateEdTechClassStatus,
} from '../../lib/edtechService';
import {
  createNoteDocument,
  createQuestionDocument,
  createTestDocument,
  replyToDoubt,
} from '../../lib/firestoreService';
import {
  BHMS_SUBJECTS,
  NOTE_CATEGORIES,
  type ApprovalStatus,
  type NoteCategory,
  type QuestionFormat,
  type QuestionSourceType,
  type TestCategory,
} from '../../types/academy';
import type { EdTechBatch, EdTechClass, EdTechClassStatus } from '../../types/edtech';

type FacultyTab =
  | 'batches'
  | 'live-classes'
  | 'recorded-videos'
  | 'notes-pdf'
  | 'questions'
  | 'tests'
  | 'reports';

const FACULTY_TABS: Array<{
  id: FacultyTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'batches', label: 'Assigned Batches', icon: Layers },
  { id: 'live-classes', label: 'Class Scheduling & Live', icon: Radio },
  { id: 'recorded-videos', label: 'Video Upload', icon: Video },
  { id: 'notes-pdf', label: 'Notes & PDF Upload', icon: BookOpen },
  { id: 'questions', label: 'Question Creation', icon: FileText },
  { id: 'tests', label: 'Test Creation', icon: ClipboardCheck },
  { id: 'reports', label: 'Student Reports', icon: BarChart3 },
];

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0E1B16] text-[#112A22] dark:text-[#ECF5F0] border border-[#CFE0D6] dark:border-[#243C32] rounded-xl focus:outline-none focus:border-[#0F2744] dark:focus:border-[#DFC487]';

export const FacultyPortalView: React.FC = () => {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isFacultyOrAdmin,
    questions,
    notes,
    tests,
    doubts,
    refreshCatalog,
    refreshUserData,
    setActiveView,
    openAuthModal,
    showToast,
  } = useAcademy();

  const [tab, setTab] = useState<FacultyTab>('batches');
  const [batches, setBatches] = useState<EdTechBatch[]>([]);
  const [classes, setClasses] = useState<EdTechClass[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Live class scheduling form
  const [liveBatchId, setLiveBatchId] = useState('');
  const [liveSubject, setLiveSubject] = useState('HomUG-OM-I');
  const [liveChapter, setLiveChapter] = useState('');
  const [liveTitle, setLiveTitle] = useState('');
  const [liveDesc, setLiveDesc] = useState('');
  const [liveSchedule, setLiveSchedule] = useState('');
  const [liveDuration, setLiveDuration] = useState(60);
  const [liveMeetingUrl, setLiveMeetingUrl] = useState('');
  const [livePdfUrl, setLivePdfUrl] = useState('');

  // Video upload (recorded lecture) form
  const [vidBatchId, setVidBatchId] = useState('');
  const [vidSubject, setVidSubject] = useState('HomUG-OM-I');
  const [vidChapter, setVidChapter] = useState('');
  const [vidTitle, setVidTitle] = useState('');
  const [vidDesc, setVidDesc] = useState('');
  const [vidDuration, setVidDuration] = useState(45);
  const [vidUrl, setVidUrl] = useState('');
  const [vidPdfUrl, setVidPdfUrl] = useState('');

  // Notes form
  const [noteSubTab, setNoteSubTab] = useState<'typed' | 'pdf'>('typed');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState('HomUG-OM-I');
  const [noteCategory, setNoteCategory] = useState<NoteCategory>('Detailed Notes');
  const [noteSummary, setNoteSummary] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteBib, setNoteBib] = useState('');

  // Question form
  const [qSubject, setQSubject] = useState('HomUG-OM-I');
  const [qTrack, setQTrack] = useState<'bhms_ug' | 'aiapget'>('aiapget');
  const [qFormat, setQFormat] = useState<QuestionFormat>('mcq');
  const [qSource, setQSource] = useState<QuestionSourceType>('academy_practice');
  const [qDiff, setQDiff] = useState<'Easy' | 'Moderate' | 'High-Yield'>('Moderate');
  const [qTopic, setQTopic] = useState('');
  const [qPrompt, setQPrompt] = useState('');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [qRef, setQRef] = useState('');

  // Test Creation form
  const [testTitle, setTestTitle] = useState('');
  const [testCategory, setTestCategory] = useState<TestCategory>('Subject Test');
  const [testTrack, setTestTrack] = useState<'bhms_ug' | 'aiapget'>('aiapget');
  const [testSubject, setTestSubject] = useState('HomUG-OM-I');
  const [testDuration, setTestDuration] = useState(30);
  const [testPosMarks, setTestPosMarks] = useState(4);
  const [testNegMarks, setTestNegMarks] = useState(1);
  const [testDesc, setTestDesc] = useState('');
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);

  // Doubt reply draft
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const loadFacultyWorkspace = useCallback(async () => {
    if (!firebaseUser || !isFacultyOrAdmin) return;
    setLoading(true);
    try {
      const [loadedBatches, loadedClasses] = await Promise.all([
        isAdmin ? fetchEdTechBatchesForAdmin() : fetchEdTechBatchesForFaculty(firebaseUser.uid),
        isAdmin ? fetchEdTechClassesForAdmin() : fetchEdTechClassesForFaculty(firebaseUser.uid),
      ]);
      setBatches(loadedBatches);
      setClasses(loadedClasses);
      if (loadedBatches.length > 0) {
        setLiveBatchId((prev) => prev || loadedBatches[0].id);
        setVidBatchId((prev) => prev || loadedBatches[0].id);
      }
    } catch {
      showToast('Could not load faculty batches. Please verify your account permissions.');
    } finally {
      setLoading(false);
    }
  }, [firebaseUser, isAdmin, isFacultyOrAdmin, showToast]);

  useEffect(() => {
    void loadFacultyWorkspace();
  }, [loadFacultyWorkspace]);

  const liveClasses = useMemo(
    () => classes.filter((c) => c.classType === 'live'),
    [classes]
  );

  const recordedClasses = useMemo(
    () => classes.filter((c) => c.classType === 'recorded'),
    [classes]
  );

  const selectableMcqs = useMemo(
    () =>
      questions
        .filter((q) => q.questionFormat === 'mcq' && (!testSubject || q.subjectCode === testSubject))
        .slice(0, 40),
    [questions, testSubject]
  );

  if (!firebaseUser || !profile || !isFacultyOrAdmin) {
    return (
      <div className="max-w-xl mx-auto my-8 bg-white dark:bg-[#13201B] border border-[#DCEAE0] dark:border-[#243B32] rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#0F2744] dark:text-white">
          Faculty Portal Access Required
        </h1>
        <p className="text-sm text-[#4F6D60] dark:text-[#98B7A9]">
          This portal is restricted to verified AYUSH UNIVERSE Faculty, Content Managers, and Administrators. Contact the Super Admin to assign your account the Faculty role.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {!firebaseUser && (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="px-5 py-2.5 rounded-xl bg-[#0F2744] text-white text-xs font-semibold cursor-pointer"
            >
              Sign In
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveView(firebaseUser ? 'dashboard' : 'home')}
            className="px-5 py-2.5 rounded-xl bg-[#EEF5F1] dark:bg-[#1B2F27] text-[#112A22] dark:text-white text-xs font-semibold cursor-pointer"
          >
            Return to {firebaseUser ? 'Student Portal' : 'Home'}
          </button>
        </div>
      </div>
    );
  }

  const handleScheduleLiveClass = async (e: React.FormEvent) => {
    e.preventDefault();
    const batch = batches.find((b) => b.id === liveBatchId);
    if (!batch) {
      showToast('Please select an assigned batch first (Admin creates batches in Admin Portal).');
      return;
    }
    const subj = BHMS_SUBJECTS.find((s) => s.code === liveSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      await createEdTechClass({
        courseId: batch.courseId,
        batchId: batch.id,
        subjectCode: subj.code,
        subjectName: subj.name,
        chapter: liveChapter,
        title: liveTitle,
        description: liveDesc,
        classType: 'live',
        scheduledAtIso: liveSchedule,
        durationMins: liveDuration,
        meetingUrl: liveMeetingUrl,
        videoUrl: '',
        notesPdfUrl: livePdfUrl,
        facultyUid: firebaseUser.uid,
        facultyName: profile.fullName,
        status: 'scheduled',
        isPublished: true,
      });
      setLiveTitle('');
      setLiveChapter('');
      setLiveDesc('');
      setLiveMeetingUrl('');
      setLivePdfUrl('');
      showToast('Live class scheduled and saved to Firestore.');
      await loadFacultyWorkspace();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to schedule class.');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadRecordedVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const batch = batches.find((b) => b.id === vidBatchId);
    if (!batch) {
      showToast('Please select an assigned batch first.');
      return;
    }
    const subj = BHMS_SUBJECTS.find((s) => s.code === vidSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      await createEdTechClass({
        courseId: batch.courseId,
        batchId: batch.id,
        subjectCode: subj.code,
        subjectName: subj.name,
        chapter: vidChapter,
        title: vidTitle,
        description: vidDesc,
        classType: 'recorded',
        scheduledAtIso: new Date().toISOString().slice(0, 16),
        durationMins: vidDuration,
        meetingUrl: '',
        videoUrl: vidUrl,
        notesPdfUrl: vidPdfUrl,
        facultyUid: firebaseUser.uid,
        facultyName: profile.fullName,
        status: 'recorded',
        isPublished: true,
      });
      setVidTitle('');
      setVidChapter('');
      setVidDesc('');
      setVidUrl('');
      setVidPdfUrl('');
      showToast('Recorded lecture added to protected batch library.');
      await loadFacultyWorkspace();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save recorded lecture.');
    } finally {
      setSaving(false);
    }
  };

  const handleClassStatusChange = async (cls: EdTechClass, status: EdTechClassStatus) => {
    try {
      await updateEdTechClassStatus(cls.id, { status });
      showToast(`Class status updated to ${status.toUpperCase()}.`);
      await loadFacultyWorkspace();
    } catch {
      showToast('Could not update class status.');
    }
  };

  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const subj = BHMS_SUBJECTS.find((s) => s.code === noteSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      await createNoteDocument(
        { uid: firebaseUser.uid, fullName: profile.fullName, email: profile.email },
        {
          streamId: 'homoeopathy',
          profYear: subj.profYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: 'Faculty Portal Module',
          chapter: noteCategory,
          topic: noteTitle,
          competencyCode: `${subj.code}-NOTE`,
          title: noteTitle,
          category: noteCategory,
          format: 'typed',
          accessTier: 'free',
          summary: noteSummary,
          content: noteContent,
          handwrittenRef: '',
          bibliography: noteBib || 'NCH CBDC Standard Reference',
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
      showToast(`Study note saved (${targetStatus.replace('_', ' ')}).`);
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
          examName: 'AYUSH Universe Faculty Bank',
          pyqYear: 0,
          difficulty: qDiff,
          prompt: qPrompt,
          options: qFormat === 'mcq' ? [qOpt0, qOpt1, qOpt2, qOpt3] : [],
          correctIndex: qFormat === 'mcq' ? qCorrect : -1,
          modelAnswer: '',
          explanation: qExplanation,
          reference: qRef || 'Standard Homoeopathic Reference',
          approvalStatus: targetStatus,
        }
      );
      await refreshCatalog();
      setQPrompt('');
      setQOpt0('');
      setQOpt1('');
      setQOpt2('');
      setQOpt3('');
      setQExplanation('');
      showToast(`Question added to bank (${targetStatus.replace('_', ' ')}).`);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedQuestionIds.length === 0) {
      showToast('Select at least 1 MCQ for the test.');
      return;
    }
    const subj = BHMS_SUBJECTS.find((s) => s.code === testSubject) || BHMS_SUBJECTS[0];
    setSaving(true);
    try {
      const targetStatus: ApprovalStatus = isAdmin ? 'published' : 'faculty_review';
      await createTestDocument(
        { uid: firebaseUser.uid, email: profile.email },
        {
          streamId: 'homoeopathy',
          title: testTitle,
          category: testCategory,
          examTrack: testTrack,
          profYear: testTrack === 'aiapget' ? 'aiapget' : subj.profYear,
          subjectCode: subj.code,
          durationMins: testDuration,
          positiveMarks: testPosMarks,
          negativeMarks: testNegMarks,
          randomize: true,
          questionIds: selectedQuestionIds,
          description: testDesc || `${testCategory} for ${subj.name}`,
          approvalStatus: targetStatus,
        }
      );
      await refreshCatalog();
      setTestTitle('');
      setTestDesc('');
      setSelectedQuestionIds([]);
      showToast(`CBT Test created (${targetStatus.replace('_', ' ')}).`);
    } finally {
      setSaving(false);
    }
  };

  const handleReplyDoubt = async (doubtId: string) => {
    const replyText = (replyDrafts[doubtId] || '').trim();
    if (replyText.length < 3) {
      showToast('Enter a clear academic reply first.');
      return;
    }
    setSaving(true);
    try {
      await replyToDoubt(
        doubtId,
        replyText,
        profile.fullName || profile.email || 'AYUSH Faculty',
        'answered'
      );
      setReplyDrafts((prev) => ({ ...prev, [doubtId]: '' }));
      await refreshUserData();
      showToast('Academic reply published to student.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Faculty Portal Header */}
      <section className="rounded-[22px] bg-[#0F2744] text-white border border-[#C5A45D]/40 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#DFC487]">
            AYUSH UNIVERSE · Educator Console
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            Faculty Portal &mdash; {profile.fullName}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 mt-1.5 max-w-2xl">
            Manage assigned coaching batches, schedule live classes, upload recorded lectures and study PDFs, author verified questions, and create timed CBT assessments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void loadFacultyWorkspace()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveView('admin')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DFC487] hover:bg-[#C5A45D] text-[#0F2744] text-xs font-bold cursor-pointer"
            >
              Open Admin Portal
            </button>
          )}
        </div>
      </section>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Assigned Batches', value: batches.length, icon: Layers },
          { label: 'Live Classes Scheduled', value: liveClasses.length, icon: Radio },
          { label: 'Recorded Lectures', value: recordedClasses.length, icon: Video },
          { label: 'Open Student Doubts', value: doubts.filter((d) => d.status === 'open').length, icon: MessageSquareText },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs text-[#557065] dark:text-[#96B5A7]">{kpi.label}</p>
                <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-white mt-0.5 tabular-nums">
                  {kpi.value}
                </p>
              </div>
              <span className="w-10 h-10 rounded-xl bg-[#F2F6FA] dark:bg-[#1A2D25] text-[#0F2744] dark:text-[#DFC487] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
            </div>
          );
        })}
      </section>

      {/* Faculty Module Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {FACULTY_TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-[#0F2744] dark:bg-[#1D6B4A] text-white'
                  : 'bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] text-[#354E44] dark:text-[#A9C7B9] hover:border-[#C5A45D]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ASSIGNED BATCHES */}
      {tab === 'batches' && (
        <section className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#0F2744] dark:text-white">
            Assigned Coaching Batches
          </h2>
          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-[#0F2744]" />
            </div>
          ) : batches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D4] dark:border-[#284237] p-8 text-center space-y-2">
              <Layers className="w-8 h-8 text-[#9A772F] mx-auto" />
              <p className="text-sm font-bold text-[#112A22] dark:text-white">
                No Batches Assigned Yet
              </p>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] max-w-md mx-auto">
                Administrators assign coaching batches to faculty in Admin Portal &rarr; Batches &amp; Enrollments. Once assigned, your batches will appear here for live class scheduling and lecture uploads.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#101D18] p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">
                        {b.code}
                      </span>
                      <h3 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white">
                        {b.title}
                      </h3>
                      <p className="text-xs text-[#557065] dark:text-[#96B5A7]">{b.courseTitle}</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-[#0F2744]/10 dark:bg-white/10 text-[#0F2744] dark:text-[#DFC487] text-[11px] font-bold uppercase">
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#425B50] dark:text-[#B4D0C3]">
                    {b.scheduleSummary || 'Schedule customizable via Class Scheduling'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E4EFE8] dark:border-[#21362D]">
                    <button
                      type="button"
                      onClick={() => {
                        setLiveBatchId(b.id);
                        setTab('live-classes');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0F2744] text-white text-xs font-semibold cursor-pointer"
                    >
                      Schedule Live Class
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVidBatchId(b.id);
                        setTab('recorded-videos');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#EEF5F1] dark:bg-[#1B3329] text-[#112A22] dark:text-white text-xs font-semibold cursor-pointer"
                    >
                      Upload Video Lecture
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: CLASS SCHEDULING & LIVE CLASS MANAGEMENT */}
      {tab === 'live-classes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleScheduleLiveClass}
            className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 space-y-3.5"
          >
            <h2 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white flex items-center gap-2">
              <CalendarClock className="w-5 h-5 text-[#9A772F]" />
              Schedule New Live Class
            </h2>

            <div>
              <label className="block text-xs font-semibold text-[#425B50] dark:text-[#9BB8AA] mb-1">
                Assigned Batch
              </label>
              <select
                value={liveBatchId}
                onChange={(e) => setLiveBatchId(e.target.value)}
                required
                className={inputClass}
              >
                <option value="">Select Batch...</option>
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#425B50] dark:text-[#9BB8AA] mb-1">
                  BHMS Subject
                </label>
                <select
                  value={liveSubject}
                  onChange={(e) => setLiveSubject(e.target.value)}
                  className={inputClass}
                >
                  {BHMS_SUBJECTS.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#425B50] dark:text-[#9BB8AA] mb-1">
                  Duration (mins)
                </label>
                <input
                  type="number"
                  min={15}
                  max={240}
                  value={liveDuration}
                  onChange={(e) => setLiveDuration(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
            </div>

            <input
              type="text"
              required
              placeholder="Live Class Title (e.g., Organon Aphorisms 1–20 + AIAPGET MCQs)"
              value={liveTitle}
              onChange={(e) => setLiveTitle(e.target.value)}
              className={inputClass}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Chapter / Unit"
                value={liveChapter}
                onChange={(e) => setLiveChapter(e.target.value)}
                className={inputClass}
              />
              <input
                type="datetime-local"
                required
                value={liveSchedule}
                onChange={(e) => setLiveSchedule(e.target.value)}
                className={inputClass}
              />
            </div>
            <input
              type="url"
              placeholder="Live Stream / Meeting URL (https://...)"
              value={liveMeetingUrl}
              onChange={(e) => setLiveMeetingUrl(e.target.value)}
              className={inputClass}
            />
            <input
              type="url"
              placeholder="Class Handout PDF URL (optional, https://...)"
              value={livePdfUrl}
              onChange={(e) => setLivePdfUrl(e.target.value)}
              className={inputClass}
            />
            <textarea
              rows={2}
              placeholder="Session topics & AIAPGET focus points..."
              value={liveDesc}
              onChange={(e) => setLiveDesc(e.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              disabled={saving || batches.length === 0}
              className="w-full py-2.5 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
            >
              {saving ? 'Scheduling...' : 'Save Live Class Schedule'}
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 space-y-4">
            <h2 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white">
              Scheduled &amp; Live Sessions ({liveClasses.length})
            </h2>
            {liveClasses.length === 0 ? (
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] py-6 text-center">
                No live classes scheduled yet.
              </p>
            ) : (
              <div className="space-y-3">
                {liveClasses.map((cls) => (
                  <div
                    key={cls.id}
                    className="rounded-xl border border-[#DCEAE0] dark:border-[#243B32] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[#9A772F] dark:text-[#DFC487]">
                        {cls.subjectName} &middot; {cls.scheduledAtIso} &middot; {cls.durationMins} mins
                      </p>
                      <h3 className="font-serif text-base font-bold text-[#0F2744] dark:text-white">
                        {cls.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['scheduled', 'live', 'completed'] as EdTechClassStatus[]).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => void handleClassStatusChange(cls, st)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase cursor-pointer ${
                            cls.status === st
                              ? st === 'live'
                                ? 'bg-red-600 text-white'
                                : 'bg-[#0F2744] text-white'
                              : 'bg-[#EEF5F1] dark:bg-[#1B3329] text-[#425B50] dark:text-[#9BB8AA]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: VIDEO UPLOAD (RECORDED LECTURES) */}
      {tab === 'recorded-videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleUploadRecordedVideo}
            className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 space-y-3.5"
          >
            <h2 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-[#9A772F]" />
              Publish Recorded Lecture
            </h2>
            <select
              value={vidBatchId}
              onChange={(e) => setVidBatchId(e.target.value)}
              required
              className={inputClass}
            >
              <option value="">Select Assigned Batch...</option>
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} ({b.code})
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={vidSubject}
                onChange={(e) => setVidSubject(e.target.value)}
                className={inputClass}
              >
                {BHMS_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.shortName}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={5}
                max={300}
                value={vidDuration}
                onChange={(e) => setVidDuration(Number(e.target.value))}
                placeholder="Duration (mins)"
                className={inputClass}
              />
            </div>
            <input
              type="text"
              required
              placeholder="Recorded Lecture Title"
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Chapter / Topic"
              value={vidChapter}
              onChange={(e) => setVidChapter(e.target.value)}
              className={inputClass}
            />
            <input
              type="url"
              required
              placeholder="Video Stream URL (HLS / Vimeo / Bunny / YouTube Unlisted https://...)"
              value={vidUrl}
              onChange={(e) => setVidUrl(e.target.value)}
              className={inputClass}
            />
            <input
              type="url"
              placeholder="Attached Lecture Notes PDF URL (optional)"
              value={vidPdfUrl}
              onChange={(e) => setVidPdfUrl(e.target.value)}
              className={inputClass}
            />
            <textarea
              rows={2}
              placeholder="Lecture summary & key clinical takeaways..."
              value={vidDesc}
              onChange={(e) => setVidDesc(e.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              disabled={saving || batches.length === 0}
              className="w-full py-2.5 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
            >
              {saving ? 'Uploading...' : 'Save Recorded Lecture'}
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 space-y-3">
            <h2 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white">
              Uploaded Video Lectures ({recordedClasses.length})
            </h2>
            {recordedClasses.length === 0 ? (
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] py-6 text-center">
                No recorded lectures uploaded yet.
              </p>
            ) : (
              recordedClasses.map((lec) => (
                <div
                  key={lec.id}
                  className="rounded-xl border border-[#DCEAE0] dark:border-[#243B32] p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-[#9A772F] dark:text-[#DFC487]">
                      {lec.subjectName} &middot; {lec.durationMins} mins
                    </p>
                    <p className="font-serif text-base font-bold text-[#0F2744] dark:text-white">
                      {lec.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    Published
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: NOTES & PDF UPLOAD */}
      {tab === 'notes-pdf' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setNoteSubTab('typed')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                noteSubTab === 'typed'
                  ? 'bg-[#0F2744] text-white'
                  : 'bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] text-[#354E44] dark:text-[#A9C7B9]'
              }`}
            >
              Author Digital Study Notes
            </button>
            <button
              type="button"
              onClick={() => setNoteSubTab('pdf')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                noteSubTab === 'pdf'
                  ? 'bg-[#0F2744] text-white'
                  : 'bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] text-[#354E44] dark:text-[#A9C7B9]'
              }`}
            >
              <FileUp className="w-3.5 h-3.5" />
              Upload University PYQ / PDFs
            </button>
          </div>

          {noteSubTab === 'typed' ? (
            <form
              onSubmit={handleCreateNote}
              className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 sm:p-6 space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Note Title"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  className={inputClass}
                />
                <select
                  value={noteSubject}
                  onChange={(e) => setNoteSubject(e.target.value)}
                  className={inputClass}
                >
                  {BHMS_SUBJECTS.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name}
                    </option>
                  ))}
                </select>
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
              <input
                type="text"
                required
                placeholder="Executive summary (1–2 sentences)"
                value={noteSummary}
                onChange={(e) => setNoteSummary(e.target.value)}
                className={inputClass}
              />
              <textarea
                rows={7}
                required
                placeholder="Write complete exam-oriented notes, keynotes, comparisons, and clinical points..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Textbook References / Bibliography"
                value={noteBib}
                onChange={(e) => setNoteBib(e.target.value)}
                className={inputClass}
              />
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-bold cursor-pointer"
              >
                {saving ? 'Saving Note...' : isAdmin ? 'Publish Study Note' : 'Submit Note for Admin Approval'}
              </button>
            </form>
          ) : (
            <AdminUniversityPyqPanel />
          )}
        </div>
      )}

      {/* TAB 5: QUESTION CREATION */}
      {tab === 'questions' && (
        <form
          onSubmit={handleCreateQuestion}
          className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-serif text-xl font-bold text-[#0F2744] dark:text-white">
            Create Verified BHMS / AIAPGET Question
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select
              value={qSubject}
              onChange={(e) => setQSubject(e.target.value)}
              className={inputClass}
            >
              {BHMS_SUBJECTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.shortName}
                </option>
              ))}
            </select>
            <select
              value={qTrack}
              onChange={(e) => setQTrack(e.target.value as 'bhms_ug' | 'aiapget')}
              className={inputClass}
            >
              <option value="aiapget">AIAPGET Track</option>
              <option value="bhms_ug">BHMS University Track</option>
            </select>
            <select
              value={qDiff}
              onChange={(e) => setQDiff(e.target.value as 'Easy' | 'Moderate' | 'High-Yield')}
              className={inputClass}
            >
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="High-Yield">High-Yield</option>
            </select>
            <input
              type="text"
              placeholder="Topic / Chapter"
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              className={inputClass}
            />
          </div>

          <textarea
            rows={3}
            required
            placeholder="Question stem..."
            value={qPrompt}
            onChange={(e) => setQPrompt(e.target.value)}
            className={inputClass}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input type="text" required placeholder="Option A" value={qOpt0} onChange={(e) => setQOpt0(e.target.value)} className={inputClass} />
            <input type="text" required placeholder="Option B" value={qOpt1} onChange={(e) => setQOpt1(e.target.value)} className={inputClass} />
            <input type="text" required placeholder="Option C" value={qOpt2} onChange={(e) => setQOpt2(e.target.value)} className={inputClass} />
            <input type="text" required placeholder="Option D" value={qOpt3} onChange={(e) => setQOpt3(e.target.value)} className={inputClass} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={qCorrect}
              onChange={(e) => setQCorrect(Number(e.target.value))}
              className={inputClass}
            >
              <option value={0}>Correct Option: A</option>
              <option value={1}>Correct Option: B</option>
              <option value={2}>Correct Option: C</option>
              <option value={3}>Correct Option: D</option>
            </select>
            <input
              type="text"
              required
              placeholder="Textbook Reference (e.g., Organon 6th Ed., §148)"
              value={qRef}
              onChange={(e) => setQRef(e.target.value)}
              className={inputClass}
            />
          </div>

          <textarea
            rows={3}
            required
            placeholder="Detailed academic explanation..."
            value={qExplanation}
            onChange={(e) => setQExplanation(e.target.value)}
            className={inputClass}
          />

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-bold cursor-pointer"
          >
            {saving ? 'Saving Question...' : isAdmin ? 'Publish Question' : 'Submit Question for Review'}
          </button>
        </form>
      )}

      {/* TAB 6: TEST CREATION */}
      {tab === 'tests' && (
        <form
          onSubmit={handleCreateTest}
          className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-bold text-[#0F2744] dark:text-white">
              Create Timed CBT Test
            </h2>
            <span className="text-xs font-semibold text-[#9A772F] dark:text-[#DFC487]">
              Selected Questions: {selectedQuestionIds.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              placeholder="Test Title (e.g., Organon Aphorisms Rapid CBT)"
              value={testTitle}
              onChange={(e) => setTestTitle(e.target.value)}
              className={inputClass}
            />
            <select
              value={testSubject}
              onChange={(e) => {
                setTestSubject(e.target.value);
                setSelectedQuestionIds([]);
              }}
              className={inputClass}
            >
              {BHMS_SUBJECTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={testTrack}
              onChange={(e) => setTestTrack(e.target.value as 'bhms_ug' | 'aiapget')}
              className={inputClass}
            >
              <option value="aiapget">AIAPGET CBT Pattern</option>
              <option value="bhms_ug">BHMS University CBT Pattern</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <select
              value={testCategory}
              onChange={(e) => setTestCategory(e.target.value as TestCategory)}
              className={inputClass}
            >
              <option value="Subject Test">Subject Test</option>
              <option value="Chapter Test">Chapter Test</option>
              <option value="Weekly Test">Weekly Test</option>
              <option value="AIAPGET Mock Test">AIAPGET Mock Test</option>
            </select>
            <input
              type="number"
              min={5}
              max={180}
              value={testDuration}
              onChange={(e) => setTestDuration(Number(e.target.value))}
              placeholder="Duration (mins)"
              className={inputClass}
            />
            <input
              type="number"
              min={1}
              max={10}
              value={testPosMarks}
              onChange={(e) => setTestPosMarks(Number(e.target.value))}
              placeholder="+ Marks"
              className={inputClass}
            />
            <input
              type="number"
              min={0}
              max={5}
              step={0.25}
              value={testNegMarks}
              onChange={(e) => setTestNegMarks(Number(e.target.value))}
              placeholder="- Negative"
              className={inputClass}
            />
          </div>

          <input
            type="text"
            placeholder="Test instructions & syllabus scope..."
            value={testDesc}
            onChange={(e) => setTestDesc(e.target.value)}
            className={inputClass}
          />

          <div className="rounded-xl border border-[#DCEAE0] dark:border-[#243B32] p-4 space-y-2 max-h-64 overflow-y-auto">
            <p className="text-xs font-bold text-[#0F2744] dark:text-white">
              Select MCQs from Bank ({selectableMcqs.length} matching subject)
            </p>
            {selectableMcqs.length === 0 ? (
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">
                No MCQs found for this subject yet. Create questions in the Question Creation tab first.
              </p>
            ) : (
              selectableMcqs.map((q) => {
                const checked = selectedQuestionIds.includes(q.id);
                return (
                  <label
                    key={q.id}
                    className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#F3F8F5] dark:hover:bg-[#192B23] cursor-pointer text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedQuestionIds((prev) =>
                          checked ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                        )
                      }
                      className="mt-0.5"
                    />
                    <span className="text-[#112A22] dark:text-[#DCECE4]">{q.prompt}</span>
                  </label>
                );
              })
            )}
          </div>

          <button
            type="submit"
            disabled={saving || selectedQuestionIds.length === 0}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Creating Test...' : 'Create Timed CBT Test'}
          </button>
        </form>
      )}

      {/* TAB 7: STUDENT PERFORMANCE & DOUBT REPORTS */}
      {tab === 'reports' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5">
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Published Study Notes</p>
              <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                {notes.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5">
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Active Question Bank</p>
              <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                {questions.length}
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5">
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Active CBT Tests</p>
              <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                {tests.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#14221C] border border-[#DCEAE0] dark:border-[#21362D] p-5 space-y-4">
            <h2 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white">
              Student Doubts &amp; Academic Desk ({doubts.length})
            </h2>
            {doubts.length === 0 ? (
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] py-4 text-center">
                No student doubts submitted yet.
              </p>
            ) : (
              <div className="space-y-3">
                {doubts.slice(0, 15).map((d) => (
                  <div
                    key={d.id}
                    className="rounded-xl border border-[#DCEAE0] dark:border-[#243B32] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0F2744] dark:text-white">
                        {d.title} &mdash; <span className="font-normal">{d.studentName}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#EEF5F1] dark:bg-[#1B3329] text-[10px] font-bold uppercase text-[#146548] dark:text-[#6EE7B7]">
                        {d.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#425B50] dark:text-[#B4D0C3]">{d.body}</p>
                    {d.facultyReply ? (
                      <div className="rounded-lg bg-[#F4FAF6] dark:bg-[#102019] p-3 text-xs text-[#112A22] dark:text-[#DCECE4]">
                        <strong>Reply ({d.repliedByName}):</strong> {d.facultyReply}
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Write verified academic clarification..."
                          value={replyDrafts[d.id] || ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [d.id]: e.target.value }))
                          }
                          className={inputClass}
                        />
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void handleReplyDoubt(d.id)}
                          className="px-4 py-2 rounded-xl bg-[#0F2744] text-white text-xs font-semibold shrink-0 cursor-pointer"
                        >
                          Reply
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
