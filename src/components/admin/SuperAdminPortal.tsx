import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
  History,
  LayoutDashboard,
  Layers,
  Library,
  Loader2,
  LogOut,
  Megaphone,
  Menu,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Trophy,
  UserCheck,
  UserMinus,
  Users,
  UserX,
  X,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { AyushEmblem } from '../WorkspaceShell';
import { ThemeToggleButton } from '../ThemeControls';
import { NtetAdminPanel } from '../ntet/NtetAdminPanel';
import { NtetAccessAdminPanel } from '../ntet/NtetAccessAdminPanel';
import { NtetLeaderboardAdminPanel } from '../ntet/NtetLeaderboardAdminPanel';
import { AdminUniversityPyqPanel } from '../AdminUniversityPyqPanel';
import { AdminAiapgetPapersPanel } from '../AdminAiapgetPapersPanel';
import { AdminCourseManagementPanel } from './AdminCourseManagementPanel';
import { AdminBatchEnrollmentPanel } from './AdminBatchEnrollmentPanel';
import { fetchNtetTests } from '../../lib/ntetService';
import {
  createCurriculumNodeDocument,
  createNoteDocument,
  createQuestionDocument,
  deleteCurriculumNodeDocument,
  deleteNoteDocument,
  deleteQuestionDocument,
  fetchAuditLogs,
  syncStarterCatalogToFirestore,
  toggleAyushStream,
  updateContentApprovalStatus,
  updateNoteDocument,
  updateQuestionDocument,
  updateUserRoleByAdmin,
} from '../../lib/firestoreService';
import {
  deleteAdminAnnouncement,
  downloadSafeCsv,
  fetchAdminAnnouncements,
  fetchAdminSiteSettings,
  fetchSuperAdminOverviewAnalytics,
  fetchSuperAdminStudentDetail,
  saveAdminAnnouncement,
  saveAdminSiteSettings,
  updateStudentAccountStatus,
} from '../../lib/superAdminApi';
import {
  BHMS_SUBJECTS,
  NOTE_CATEGORIES,
  type AccountStatus,
  type ApprovalStatus,
  type AuditLog,
  type BhmsProfYear,
  type MillerLevel,
  type NoteCategory,
  type QuestionItem,
  type SiteAnnouncement,
  type StudyNote,
  type UserRole,
  type WebsiteSettings,
} from '../../types/academy';
import type { NtetTestMeta } from '../../types/ntet';
import type {
  SuperAdminOverviewAnalytics,
  SuperAdminStudentDetail,
  SuperAdminStudentSummary,
} from '../../types/superAdmin';

type AdminSection =
  | 'dashboard'
  | 'students'
  | 'faculty'
  | 'courses'
  | 'batches'
  | 'ntet-enrollments'
  | 'ntet'
  | 'pyqs'
  | 'mcqs'
  | 'notes'
  | 'leaderboard'
  | 'analytics'
  | 'settings';

const SIDEBAR_ITEMS: Array<{
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'faculty', label: 'Faculty Management', icon: GraduationCap },
  { id: 'courses', label: 'Courses & Lock Controls', icon: Layers },
  { id: 'batches', label: 'Batches & Enrollments', icon: CreditCard },
  { id: 'ntet-enrollments', label: 'NTET Enrollment Requests', icon: UserCheck },
  { id: 'ntet', label: 'NTET CBT', icon: ClipboardCheck },
  { id: 'pyqs', label: 'PYQs', icon: FileCheck2 },
  { id: 'mcqs', label: 'MCQs', icon: Library },
  { id: 'notes', label: 'Notes', icon: BookOpen },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand';

function formatShortDate(iso: string | undefined | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDuration(sec: number): string {
  if (!sec || sec <= 0) return '0m';
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
}

function statusBadgeClass(status: AccountStatus): string {
  if (status === 'blocked') return 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300';
  if (status === 'suspended') {
    return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300';
  }
  return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
}

export function SuperAdminPortal() {
  const {
    firebaseUser,
    profile,
    isAdmin,
    isSuperAdmin,
    setActiveView,
    signOutUser,
    streams,
    notes,
    questions,
    curriculumNodes,
    universityPyqPapers,
    aiapgetPapers,
    liveNotes,
    liveQuestions,
    liveCurriculumNodes,
    refreshCatalog,
    refreshPublicSiteConfig,
    showToast,
  } = useAcademy();

  const [section, setSection] = useState<AdminSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Overview analytics & students state
  const [analytics, setAnalytics] = useState<SuperAdminOverviewAnalytics | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);

  // Student filters & detail modal
  const [studentSearch, setStudentSearch] = useState('');
  const [studentStatusFilter, setStudentStatusFilter] = useState<'all' | AccountStatus>('all');
  const [studentRoleFilter, setStudentRoleFilter] = useState<'all' | UserRole>('all');
  const [selectedStudentDetail, setSelectedStudentDetail] = useState<SuperAdminStudentDetail | null>(null);
  const [studentDetailLoading, setStudentDetailLoading] = useState(false);
  const [statusModalStudent, setStatusModalStudent] = useState<SuperAdminStudentSummary | null>(null);
  const [statusModalTarget, setStatusModalTarget] = useState<AccountStatus>('suspended');
  const [statusModalReason, setStatusModalReason] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(false);

  // NTET CBT sub-tab & tests catalog
  const [ntetSubTab, setNtetSubTab] = useState<'tests' | 'approvals'>('tests');
  const [ntetTests, setNtetTests] = useState<NtetTestMeta[]>([]);
  const [ntetLoading, setNtetLoading] = useState(false);

  // PYQs sub-tab
  const [pyqSubTab, setPyqSubTab] = useState<'university' | 'aiapget'>('university');

  // MCQs management state
  const [mcqSearch, setMcqSearch] = useState('');
  const [mcqSubjectFilter, setMcqSubjectFilter] = useState('all');
  const [mcqSaving, setMcqSaving] = useState(false);
  const [showNewMcqForm, setShowNewMcqForm] = useState(false);
  const [editingMcq, setEditingMcq] = useState<QuestionItem | null>(null);
  const [mcqForm, setMcqForm] = useState({
    subjectCode: 'HomUG-OM-I',
    examTrack: 'aiapget' as 'aiapget' | 'bhms_ug',
    topic: '',
    difficulty: 'Moderate' as 'Easy' | 'Moderate' | 'High-Yield',
    prompt: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctIndex: 0,
    explanation: '',
    reference: '',
    approvalStatus: 'published' as ApprovalStatus,
  });

  // Notes & CBDC management state
  const [notesSubTab, setNotesSubTab] = useState<'notes' | 'subjects'>('notes');
  const [noteSearch, setNoteSearch] = useState('');
  const [noteSaving, setNoteSaving] = useState(false);
  const [showNewNoteForm, setShowNewNoteForm] = useState(false);
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);
  const [noteForm, setNoteForm] = useState({
    title: '',
    subjectCode: 'HomUG-OM-I',
    category: 'Detailed Notes' as NoteCategory,
    unit: 'Unit I',
    chapter: 'Chapter 1',
    topic: '',
    summary: '',
    content: '',
    bibliography: '',
    approvalStatus: 'published' as ApprovalStatus,
  });

  const [showNewCbdcForm, setShowNewCbdcForm] = useState(false);
  const [cbdcSaving, setCbdcSaving] = useState(false);
  const [cbdcForm, setCbdcForm] = useState({
    subjectCode: 'HomUG-OM-I',
    competencyCode: '',
    unit: 'Unit I',
    chapter: 'Chapter 1',
    topic: '',
    description: '',
    objectivesText: '',
    millerLevel: 'Knows How' as MillerLevel,
  });

  // Settings: Announcements, Site Settings, Audit Logs, Sync
  const [announcements, setAnnouncements] = useState<SiteAnnouncement[]>([]);
  const [annLoading, setAnnLoading] = useState(false);
  const [annSaving, setAnnSaving] = useState(false);
  const [annForm, setAnnForm] = useState({
    id: '',
    title: '',
    message: '',
    category: 'general' as SiteAnnouncement['category'],
    priority: 'normal' as SiteAnnouncement['priority'],
    active: true,
  });

  const [siteSettings, setSiteSettings] = useState<WebsiteSettings | null>(null);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [syncingCatalog, setSyncingCatalog] = useState(false);

  const loadOverviewAnalytics = useCallback(async () => {
    setAnalyticsLoading(true);
    setAnalyticsError(null);
    try {
      const data = await fetchSuperAdminOverviewAnalytics();
      setAnalytics(data);
    } catch (err) {
      setAnalyticsError(err instanceof Error ? err.message : 'Unable to load platform analytics.');
    } finally {
      setAnalyticsLoading(false);
    }
  }, []);

  const loadNtetCatalog = useCallback(async () => {
    setNtetLoading(true);
    try {
      const list = await fetchNtetTests(true);
      setNtetTests(list);
    } catch {
      // Handled gracefully
    } finally {
      setNtetLoading(false);
    }
  }, []);

  const loadSettingsData = useCallback(async () => {
    setAnnLoading(true);
    try {
      const [annList, settings, logs] = await Promise.all([
        fetchAdminAnnouncements().catch(() => []),
        fetchAdminSiteSettings().catch(() => null),
        fetchAuditLogs().catch(() => []),
      ]);
      setAnnouncements(annList);
      if (settings) setSiteSettings(settings);
      setAuditLogs(logs);
    } finally {
      setAnnLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    void loadOverviewAnalytics();
  }, [isAdmin, loadOverviewAnalytics]);

  useEffect(() => {
    if (!isAdmin) return;
    if (section === 'ntet' && ntetTests.length === 0) {
      void loadNtetCatalog();
    }
    if (section === 'settings' || section === 'dashboard') {
      void loadSettingsData();
    }
  }, [section, isAdmin, ntetTests.length, loadNtetCatalog, loadSettingsData]);

  const filteredStudents = useMemo(() => {
    const list = analytics?.students || [];
    const q = studentSearch.trim().toLowerCase();
    return list.filter((s) => {
      if (studentStatusFilter !== 'all' && s.accountStatus !== studentStatusFilter) return false;
      if (studentRoleFilter !== 'all' && s.role !== studentRoleFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.college.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q)
      );
    });
  }, [analytics?.students, studentSearch, studentStatusFilter, studentRoleFilter]);

  const filteredMcqs = useMemo(() => {
    const q = mcqSearch.trim().toLowerCase();
    return liveQuestions.filter((item) => {
      if (mcqSubjectFilter !== 'all' && item.subjectCode !== mcqSubjectFilter) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.subjectName.toLowerCase().includes(q)
      );
    });
  }, [liveQuestions, mcqSearch, mcqSubjectFilter]);

  const filteredNotes = useMemo(() => {
    const q = noteSearch.trim().toLowerCase();
    return liveNotes.filter((n) => {
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.subjectName.toLowerCase().includes(q) ||
        n.topic.toLowerCase().includes(q)
      );
    });
  }, [liveNotes, noteSearch]);

  if (!firebaseUser || !profile || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#F4F8F5] dark:bg-[#0D1612] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface border border-line rounded-2xl p-8 text-center space-y-3">
          <ShieldAlert className="w-8 h-8 text-red-600 mx-auto" />
          <h1 className="font-display text-xl font-bold text-ink">Super Admin Access Required</h1>
          <p className="text-sm text-ink-secondary">
            Only verified administrators can access the AYUSH Universe Admin Portal.
          </p>
        </div>
      </div>
    );
  }

  const openStudentPerformance = async (uid: string) => {
    setStudentDetailLoading(true);
    setSelectedStudentDetail(null);
    try {
      const detail = await fetchSuperAdminStudentDetail(uid);
      setSelectedStudentDetail(detail);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load student profile.');
    } finally {
      setStudentDetailLoading(false);
    }
  };

  const handleConfirmAccountStatus = async () => {
    if (!statusModalStudent) return;
    setStatusUpdating(true);
    try {
      await updateStudentAccountStatus(
        statusModalStudent.uid,
        statusModalTarget,
        statusModalReason.trim()
      );
      showToast(
        `${statusModalStudent.fullName} account marked as ${statusModalTarget.toUpperCase()}.`
      );
      setStatusModalStudent(null);
      setStatusModalReason('');
      await loadOverviewAnalytics();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update account status.');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleRoleUpdate = async (target: SuperAdminStudentSummary, nextRole: UserRole) => {
    if (!isSuperAdmin || target.uid === firebaseUser.uid) return;
    try {
      await updateUserRoleByAdmin(target.uid, nextRole);
      showToast(`Updated ${target.fullName} role to ${nextRole.replace('_', ' ')}.`);
      await loadOverviewAnalytics();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to update user role.');
    }
  };

  const handleExportStudentsCsv = () => {
    downloadSafeCsv(
      `ayush-universe-students-${new Date().toISOString().slice(0, 10)}.csv`,
      [
        'Full Name',
        'Email',
        'Role',
        'Account Status',
        'Course',
        'Prof Year',
        'College',
        'NTET Access',
        'NTET Attempts',
        'Avg NTET %',
        'Best NTET %',
        'Registered Date',
      ],
      filteredStudents.map((s) => [
        s.fullName,
        s.email,
        s.role,
        s.accountStatus,
        s.course,
        s.profYear,
        s.college,
        s.ntetAccessStatus,
        s.ntetAttemptsCount,
        s.avgNtetPct,
        s.bestNtetPct,
        formatShortDate(s.createdAt),
      ])
    );
    showToast('Student directory exported to CSV.');
  };

  const handleExportAnalyticsCsv = () => {
    if (!analytics) return;
    downloadSafeCsv(
      `ayush-universe-analytics-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Test Title', 'Category', 'Total Attempts', 'Unique Students', 'Average Score %', 'Highest Score'],
      analytics.mostAttemptedTests.map((t) => [
        t.testTitle,
        t.category,
        t.totalAttempts,
        t.uniqueStudents,
        t.avgPercentage,
        `${t.highestScore}/${t.maxScore}`,
      ])
    );
    showToast('Test analytics report exported to CSV.');
  };

  const handleSaveMcq = async (e: React.FormEvent) => {
    e.preventDefault();
    setMcqSaving(true);
    try {
      const subj = BHMS_SUBJECTS.find((s) => s.code === mcqForm.subjectCode) || BHMS_SUBJECTS[0];
      const actor = { uid: firebaseUser.uid, email: profile.email };
      if (editingMcq) {
        await updateQuestionDocument(actor, editingMcq.id, {
          subjectCode: subj.code,
          subjectName: subj.name,
          topic: mcqForm.topic || 'General',
          difficulty: mcqForm.difficulty,
          prompt: mcqForm.prompt,
          options: [mcqForm.optA, mcqForm.optB, mcqForm.optC, mcqForm.optD],
          correctIndex: mcqForm.correctIndex,
          explanation: mcqForm.explanation,
          reference: mcqForm.reference,
          approvalStatus: mcqForm.approvalStatus,
        });
        showToast('MCQ updated successfully.');
      } else {
        await createQuestionDocument(actor, {
          streamId: 'homoeopathy',
          examTrack: mcqForm.examTrack,
          profYear: mcqForm.examTrack === 'aiapget' ? 'aiapget' : subj.profYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: 'Unit I',
          chapter: mcqForm.topic || 'General',
          topic: mcqForm.topic || 'General',
          competencyCode: subj.code,
          questionFormat: 'mcq',
          sourceType: 'academy_practice',
          examName: mcqForm.examTrack === 'aiapget' ? 'AIAPGET Homoeopathy' : 'BHMS University',
          pyqYear: 0,
          difficulty: mcqForm.difficulty,
          prompt: mcqForm.prompt,
          options: [mcqForm.optA, mcqForm.optB, mcqForm.optC, mcqForm.optD],
          correctIndex: mcqForm.correctIndex,
          modelAnswer: '',
          explanation: mcqForm.explanation,
          reference: mcqForm.reference || 'Standard Homoeopathic Textbook',
          approvalStatus: mcqForm.approvalStatus,
        });
        showToast('New MCQ published to bank.');
      }
      setEditingMcq(null);
      setShowNewMcqForm(false);
      setMcqForm({
        subjectCode: 'HomUG-OM-I',
        examTrack: 'aiapget',
        topic: '',
        difficulty: 'Moderate',
        prompt: '',
        optA: '',
        optB: '',
        optC: '',
        optD: '',
        correctIndex: 0,
        explanation: '',
        reference: '',
        approvalStatus: 'published',
      });
      await refreshCatalog();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save MCQ.');
    } finally {
      setMcqSaving(false);
    }
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setNoteSaving(true);
    try {
      const subj = BHMS_SUBJECTS.find((s) => s.code === noteForm.subjectCode) || BHMS_SUBJECTS[0];
      const actor = { uid: firebaseUser.uid, email: profile.email };
      if (editingNote) {
        await updateNoteDocument(actor, editingNote.id, {
          title: noteForm.title,
          subjectCode: subj.code,
          subjectName: subj.name,
          profYear: subj.profYear as BhmsProfYear,
          unit: noteForm.unit,
          chapter: noteForm.chapter,
          topic: noteForm.topic,
          category: noteForm.category,
          summary: noteForm.summary,
          content: noteForm.content,
          bibliography: noteForm.bibliography,
          approvalStatus: noteForm.approvalStatus,
        });
        showToast('Study note updated.');
      } else {
        await createNoteDocument(
          { uid: firebaseUser.uid, fullName: profile.fullName, email: profile.email },
          {
            streamId: 'homoeopathy',
            profYear: subj.profYear as BhmsProfYear,
            subjectCode: subj.code,
            subjectName: subj.name,
            unit: noteForm.unit,
            chapter: noteForm.chapter,
            topic: noteForm.topic || noteForm.title,
            competencyCode: subj.code,
            title: noteForm.title,
            category: noteForm.category,
            format: 'typed',
            accessTier: 'free',
            summary: noteForm.summary || noteForm.title,
            content: noteForm.content,
            handwrittenRef: '',
            bibliography: noteForm.bibliography || 'NCH CBDC Syllabus Reference',
            version: 'v1.0',
            allowPrint: true,
            approvalStatus: noteForm.approvalStatus,
          }
        );
        showToast('New BHMS study note created.');
      }
      setEditingNote(null);
      setShowNewNoteForm(false);
      setNoteForm({
        title: '',
        subjectCode: 'HomUG-OM-I',
        category: 'Detailed Notes',
        unit: 'Unit I',
        chapter: 'Chapter 1',
        topic: '',
        summary: '',
        content: '',
        bibliography: '',
        approvalStatus: 'published',
      });
      await refreshCatalog();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save note.');
    } finally {
      setNoteSaving(false);
    }
  };

  const handleSaveCbdc = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbdcSaving(true);
    try {
      const subj = BHMS_SUBJECTS.find((s) => s.code === cbdcForm.subjectCode) || BHMS_SUBJECTS[0];
      await createCurriculumNodeDocument(
        { uid: firebaseUser.uid, email: profile.email },
        {
          streamId: 'homoeopathy',
          profYear: subj.profYear,
          subjectCode: subj.code,
          subjectName: subj.name,
          unit: cbdcForm.unit,
          chapter: cbdcForm.chapter,
          topic: cbdcForm.topic,
          competencyCode: cbdcForm.competencyCode || subj.code,
          description: cbdcForm.description,
          learningObjectives: cbdcForm.objectivesText
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
          expectedOutcomes: 'Demonstrate NCH CBDC competency accurately.',
          millerLevel: cbdcForm.millerLevel,
          tlMethods: 'Interactive Lecture, Clinical Discussion',
          assessmentMethods: 'MCQ, SAQ, Viva Voce',
          curriculumVersion: 'NCH CBDC 2022',
          approvalStatus: 'published',
        }
      );
      showToast('CBDC competency node saved.');
      setShowNewCbdcForm(false);
      setCbdcForm({
        subjectCode: 'HomUG-OM-I',
        competencyCode: '',
        unit: 'Unit I',
        chapter: 'Chapter 1',
        topic: '',
        description: '',
        objectivesText: '',
        millerLevel: 'Knows How',
      });
      await refreshCatalog();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save CBDC competency.');
    } finally {
      setCbdcSaving(false);
    }
  };

  const handleSaveAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setAnnSaving(true);
    try {
      await saveAdminAnnouncement({
        id: annForm.id || undefined,
        title: annForm.title,
        message: annForm.message,
        category: annForm.category,
        priority: annForm.priority,
        active: annForm.active,
      });
      setAnnForm({ id: '', title: '', message: '', category: 'general', priority: 'normal', active: true });
      showToast('Announcement saved.');
      await Promise.all([loadSettingsData(), refreshPublicSiteConfig()]);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save announcement.');
    } finally {
      setAnnSaving(false);
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    try {
      await deleteAdminAnnouncement(id);
      showToast('Announcement deleted.');
      await Promise.all([loadSettingsData(), refreshPublicSiteConfig()]);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete announcement.');
    }
  };

  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteSettings) return;
    setSettingsSaving(true);
    try {
      const updated = await saveAdminSiteSettings(siteSettings);
      setSiteSettings(updated);
      await refreshPublicSiteConfig();
      showToast('Website sections & banner settings saved.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save website settings.');
    } finally {
      setSettingsSaving(false);
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#0E4D37] via-[#0B3F2D] to-[#072B1E] text-white">
      <div className="px-5 pt-6 pb-5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <AyushEmblem white className="w-11 h-11 shrink-0" />
          <div className="min-w-0">
            <p className="font-serif text-[15px] font-bold tracking-[0.07em] text-[#F7F4EA] truncate">
              AYUSH UNIVERSE
            </p>
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md bg-[#F4CE65]/20 border border-[#F4CE65]/40 text-[10px] font-bold tracking-wider uppercase text-[#F8D983]">
              <ShieldCheck className="w-3 h-3" />
              {isSuperAdmin ? 'Super Admin' : 'Admin Portal'}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-white/80 hover:text-white rounded-lg cursor-pointer"
          aria-label="Close admin sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-r from-[#2E8C62] to-[#1D6B4A] text-white font-semibold shadow-sm'
                  : 'text-[#DCEEE5] hover:bg-white/10 hover:text-white font-medium'
              }`}
            >
              <Icon className={`w-[17px] h-[17px] shrink-0 ${active ? 'text-[#F8D983]' : 'text-[#A6D6C0]'}`} />
              <span className="truncate flex-1 text-left">{item.label}</span>
              {item.id === 'ntet-enrollments' && (analytics?.metrics.pendingPaymentRequests ?? 0) > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#F4CE65] text-[#112A22] text-[10px] font-extrabold tabular-nums">
                  {analytics?.metrics.pendingPaymentRequests}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3.5 border-t border-white/10 space-y-2 shrink-0">
        <button
          type="button"
          onClick={() => setActiveView('dashboard')}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#E5F4EC] transition-colors cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View Student Portal</span>
        </button>
        <button
          type="button"
          onClick={() => void signOutUser()}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#DFB95E]/80 text-[#F8D983] hover:bg-[#DFB95E]/15 text-[13px] font-semibold transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  const sectionTitle = SIDEBAR_ITEMS.find((i) => i.id === section)?.label || 'Dashboard';

  return (
    <div className="min-h-screen bg-[#F4F8F5] dark:bg-[#0D1612] text-[#112A22] dark:text-[#ECF5F0] flex">
      {/* Desktop Fixed Admin Sidebar */}
      <aside className="hidden lg:block w-[252px] shrink-0 sticky top-0 h-screen no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Out Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div className="w-[272px] max-w-[85vw] h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-[68px] bg-white/95 dark:bg-[#111C18]/95 backdrop-blur-md border-b border-[#E3EFE7] dark:border-[#1E3028] px-4 sm:px-7 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-1 text-[#0E4D37] dark:text-[#C4E4D5] hover:bg-[#EAF4EE] dark:hover:bg-[#1A2D25] rounded-xl cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#146C4B] dark:text-[#6EE7B7]">
                AYUSH Universe · Super Admin Portal
              </p>
              <h1 className="font-display text-lg sm:text-xl font-bold text-[#112A22] dark:text-[#ECF5F0] truncate">
                {sectionTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void loadOverviewAnalytics()}
              disabled={analyticsLoading}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#F6FAF7] dark:bg-[#172620] text-[#112A22] dark:text-[#ECF5F0] hover:bg-[#EAF4EE] dark:hover:bg-[#1E332A] cursor-pointer disabled:opacity-60"
              title="Refresh live data"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${analyticsLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <ThemeToggleButton className="w-9 h-9 rounded-full bg-[#F6FAF7] dark:bg-[#172620] border-[#DCEAE0] dark:border-[#243B32]" />
            <div className="hidden md:flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full bg-[#F1F7F3] dark:bg-[#182922] border border-[#DCEAE0] dark:border-[#243B32]">
              <span className="w-7 h-7 rounded-full bg-[#0E4D37] text-[#F8D983] text-xs font-bold flex items-center justify-center">
                SA
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-[#112A22] dark:text-[#ECF5F0] max-w-[140px] truncate">
                  {profile.fullName}
                </p>
                <p className="text-[10px] text-[#587669] dark:text-[#8FAEA0] max-w-[140px] truncate">
                  {profile.email}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-7 py-6">
          <div className="max-w-[1260px] mx-auto space-y-6">
            {analyticsError && (section === 'dashboard' || section === 'students' || section === 'analytics') && (
              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs text-red-800 dark:text-red-300 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{analyticsError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void loadOverviewAnalytics()}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer shrink-0"
                >
                  Retry
                </button>
              </div>
            )}

            {/* ============================================================
                1. DASHBOARD OVERVIEW
               ============================================================ */}
            {section === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
                  {[
                    {
                      label: 'Registered Students',
                      value: analytics?.metrics.totalRegisteredStudents ?? '—',
                      sub: `${analytics?.metrics.totalAccounts ?? 0} total accounts`,
                      icon: Users,
                    },
                    {
                      label: 'Active Students',
                      value: analytics?.metrics.activeStudents ?? '—',
                      sub: `${analytics?.metrics.recentlyActiveStudents30d ?? 0} active (30d)`,
                      icon: UserCheck,
                    },
                    {
                      label: 'Total Test Attempts',
                      value: analytics?.metrics.totalTestAttempts ?? '—',
                      sub: `${analytics?.contentCounts.ntetTests ?? 0} NTET tests published`,
                      icon: ClipboardCheck,
                    },
                    {
                      label: 'Average Score',
                      value: analytics ? `${analytics.metrics.averageScorePct}%` : '—',
                      sub: 'Across all attempts',
                      icon: BarChart3,
                    },
                    {
                      label: 'NTET Enrollments',
                      value: analytics?.metrics.activeNtetEnrollments ?? '—',
                      sub: 'Approved course access',
                      icon: ShieldCheck,
                    },
                    {
                      label: 'Pending Approvals',
                      value: analytics?.metrics.pendingPaymentRequests ?? '—',
                      sub: 'NTET enrollment requests',
                      icon: UserCheck,
                    },
                  ].map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="bg-surface border border-line rounded-2xl p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-ink-secondary">
                            {kpi.label}
                          </span>
                          <Icon className="w-4 h-4 text-brand-ink" />
                        </div>
                        <p className="font-display text-2xl font-bold text-ink">{kpi.value}</p>
                        <p className="text-[11px] text-ink-secondary truncate">{kpi.sub}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Admin Actions */}
                <div className="bg-surface border border-line rounded-2xl p-5">
                  <h2 className="font-display text-base font-bold text-ink mb-3.5">
                    Platform Control Shortcuts
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      {
                        label: 'Manage Students',
                        desc: 'Profiles, suspend/block, test history',
                        target: 'students' as AdminSection,
                        icon: Users,
                      },
                      {
                        label: 'NTET Mock Tests',
                        desc: 'Tests, questions, keys & approvals',
                        target: 'ntet' as AdminSection,
                        icon: ClipboardCheck,
                      },
                      {
                        label: 'All India Leaderboard',
                        desc: 'Ranks, scores & CSV exports',
                        target: 'leaderboard' as AdminSection,
                        icon: Trophy,
                      },
                      {
                        label: 'Announcements & Site',
                        desc: 'Banners, notices & sections',
                        target: 'settings' as AdminSection,
                        icon: Megaphone,
                      },
                    ].map((card) => {
                      const Icon = card.icon;
                      return (
                        <button
                          key={card.label}
                          type="button"
                          onClick={() => setSection(card.target)}
                          className="text-left p-4 rounded-xl bg-subtle hover:bg-[#E8F4EC] dark:hover:bg-[#192C24] border border-line transition-colors cursor-pointer space-y-1.5"
                        >
                          <Icon className="w-4 h-4 text-brand-ink" />
                          <p className="text-sm font-bold text-ink">{card.label}</p>
                          <p className="text-xs text-ink-secondary">{card.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Most Attempted Tests Preview */}
                  <div className="bg-surface border border-line rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-base font-bold text-ink">
                        Most Attempted Tests
                      </h2>
                      <button
                        type="button"
                        onClick={() => setSection('analytics')}
                        className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                      >
                        Full Analytics →
                      </button>
                    </div>
                    {analyticsLoading ? (
                      <div className="py-8 flex justify-center">
                        <Loader2 className="w-5 h-5 animate-spin text-brand-ink" />
                      </div>
                    ) : !analytics || analytics.mostAttemptedTests.length === 0 ? (
                      <p className="text-xs text-ink-secondary py-6 text-center">
                        No completed test attempts recorded yet.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {analytics.mostAttemptedTests.slice(0, 5).map((t) => (
                          <div
                            key={`${t.category}_${t.testId}`}
                            className="flex items-center justify-between gap-3 p-3 rounded-xl bg-subtle border border-line"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-ink truncate">{t.testTitle}</p>
                              <p className="text-[11px] text-ink-secondary">
                                {t.category} · {t.uniqueStudents} students · Avg {t.avgPercentage}%
                              </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-brand/10 text-brand-ink text-xs font-bold shrink-0">
                              {t.totalAttempts} attempts
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Content Library & Announcements Overview */}
                  <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                    <h2 className="font-display text-base font-bold text-ink">
                      Academic Catalog & Notices
                    </h2>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-subtle border border-line">
                        <p className="text-[11px] text-ink-secondary">Study Notes</p>
                        <p className="text-lg font-bold text-ink">{notes.length}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-subtle border border-line">
                        <p className="text-[11px] text-ink-secondary">MCQ Bank</p>
                        <p className="text-lg font-bold text-ink">{questions.length}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-subtle border border-line">
                        <p className="text-[11px] text-ink-secondary">University & AIAPGET PYQs</p>
                        <p className="text-lg font-bold text-ink">
                          {universityPyqPapers.length + aiapgetPapers.length}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-subtle border border-line">
                        <p className="text-[11px] text-ink-secondary">CBDC Competencies</p>
                        <p className="text-lg font-bold text-ink">{curriculumNodes.length}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-line">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-bold text-ink">Active Announcements</p>
                        <button
                          type="button"
                          onClick={() => setSection('settings')}
                          className="text-xs font-semibold text-brand-ink hover:underline cursor-pointer"
                        >
                          Manage
                        </button>
                      </div>
                      {announcements.filter((a) => a.active).length === 0 ? (
                        <p className="text-xs text-ink-secondary">No active announcements published.</p>
                      ) : (
                        <div className="space-y-1.5">
                          {announcements
                            .filter((a) => a.active)
                            .slice(0, 3)
                            .map((a) => (
                              <div
                                key={a.id}
                                className="p-2.5 rounded-lg bg-subtle border border-line text-xs"
                              >
                                <p className="font-semibold text-ink">{a.title}</p>
                                <p className="text-[11px] text-ink-secondary line-clamp-1">
                                  {a.message}
                                </p>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                2. STUDENT MANAGEMENT
               ============================================================ */}
            {section === 'students' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-surface border border-line rounded-xl p-4">
                    <p className="text-xs text-ink-secondary">Registered Students</p>
                    <p className="font-display text-2xl font-bold text-ink">
                      {analytics?.metrics.totalRegisteredStudents ?? 0}
                    </p>
                  </div>
                  <div className="bg-surface border border-line rounded-xl p-4">
                    <p className="text-xs text-ink-secondary">Active Accounts</p>
                    <p className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                      {analytics?.metrics.activeStudents ?? 0}
                    </p>
                  </div>
                  <div className="bg-surface border border-line rounded-xl p-4">
                    <p className="text-xs text-ink-secondary">Suspended</p>
                    <p className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400">
                      {analytics?.metrics.suspendedAccounts ?? 0}
                    </p>
                  </div>
                  <div className="bg-surface border border-line rounded-xl p-4">
                    <p className="text-xs text-ink-secondary">Blocked</p>
                    <p className="font-display text-2xl font-bold text-red-600 dark:text-red-400">
                      {analytics?.metrics.blockedAccounts ?? 0}
                    </p>
                  </div>
                </div>

                <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5 flex-1">
                      <div className="relative flex-1 min-w-[200px] max-w-sm">
                        <Search className="w-4 h-4 text-ink-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="search"
                          value={studentSearch}
                          onChange={(e) => setStudentSearch(e.target.value)}
                          placeholder="Search name, email, college..."
                          className="w-full pl-9 pr-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand"
                        />
                      </div>
                      <select
                        value={studentStatusFilter}
                        onChange={(e) =>
                          setStudentStatusFilter(e.target.value as 'all' | AccountStatus)
                        }
                        className="px-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl"
                      >
                        <option value="all">All Statuses</option>
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                        <option value="blocked">Blocked</option>
                      </select>
                      <select
                        value={studentRoleFilter}
                        onChange={(e) => setStudentRoleFilter(e.target.value as 'all' | UserRole)}
                        className="px-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl"
                      >
                        <option value="all">All Roles</option>
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="content_manager">Content Manager</option>
                        <option value="super_admin">Super Admin</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportStudentsCsv}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV ({filteredStudents.length})
                    </button>
                  </div>

                  {analyticsLoading ? (
                    <div className="py-10 flex justify-center">
                      <Loader2 className="w-6 h-6 animate-spin text-brand-ink" />
                    </div>
                  ) : filteredStudents.length === 0 ? (
                    <p className="text-sm text-ink-secondary py-8 text-center">
                      No accounts match the selected filters.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-secondary">
                            <th className="py-2.5 pr-3">Student</th>
                            <th className="py-2.5 px-3">Course / Year</th>
                            <th className="py-2.5 px-3">Performance</th>
                            <th className="py-2.5 px-3">Role</th>
                            <th className="py-2.5 px-3">Status</th>
                            <th className="py-2.5 pl-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line text-xs">
                          {filteredStudents.map((s) => {
                            const isSelf = s.uid === firebaseUser.uid;
                            return (
                              <tr key={s.uid} className="hover:bg-subtle/60">
                                <td className="py-3 pr-3">
                                  <p className="font-bold text-ink">{s.fullName}</p>
                                  <p className="text-[11px] text-ink-secondary">{s.email}</p>
                                  <p className="text-[10.5px] text-ink-secondary">
                                    Joined {formatShortDate(s.createdAt)}
                                    {s.college ? ` · ${s.college}` : ''}
                                  </p>
                                </td>
                                <td className="py-3 px-3">
                                  <p className="font-semibold text-ink">{s.course || 'BHMS'}</p>
                                  <p className="text-[11px] text-ink-secondary capitalize">
                                    {(s.profYear || 'General').replace(/_/g, ' ')}
                                  </p>
                                </td>
                                <td className="py-3 px-3">
                                  <p className="font-semibold text-ink">
                                    {s.ntetAttemptsCount} NTET attempts
                                  </p>
                                  <p className="text-[11px] text-ink-secondary">
                                    Avg {s.avgNtetPct}% · Best {s.bestNtetPct}%
                                  </p>
                                </td>
                                <td className="py-3 px-3">
                                  {isSuperAdmin && !isSelf ? (
                                    <select
                                      value={s.role}
                                      onChange={(e) =>
                                        void handleRoleUpdate(s, e.target.value as UserRole)
                                      }
                                      className="px-2 py-1 text-xs bg-subtle text-ink border border-line-strong rounded-lg"
                                    >
                                      <option value="student">Student</option>
                                      <option value="faculty">Faculty</option>
                                      <option value="content_manager">Content Manager</option>
                                      <option value="super_admin">Super Admin</option>
                                    </select>
                                  ) : (
                                    <span className="font-semibold capitalize text-ink">
                                      {s.role.replace('_', ' ')}
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 px-3">
                                  <span
                                    className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${statusBadgeClass(
                                      s.accountStatus
                                    )}`}
                                  >
                                    {s.accountStatus}
                                  </span>
                                  {s.statusReason && s.accountStatus !== 'active' && (
                                    <p className="text-[10px] text-ink-secondary mt-0.5 max-w-[140px] truncate">
                                      {s.statusReason}
                                    </p>
                                  )}
                                </td>
                                <td className="py-3 pl-3">
                                  <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                    <button
                                      type="button"
                                      onClick={() => void openStudentPerformance(s.uid)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-subtle border border-line hover:border-brand text-ink cursor-pointer"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                      Performance
                                    </button>
                                    {isSuperAdmin && !isSelf && (
                                      <>
                                        {s.accountStatus !== 'active' && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setStatusModalStudent(s);
                                              setStatusModalTarget('active');
                                              setStatusModalReason('');
                                            }}
                                            className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                                          >
                                            <UserCheck className="w-3.5 h-3.5" />
                                            Activate
                                          </button>
                                        )}
                                        {s.accountStatus !== 'suspended' && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setStatusModalStudent(s);
                                              setStatusModalTarget('suspended');
                                              setStatusModalReason(s.statusReason || '');
                                            }}
                                            className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
                                          >
                                            <UserMinus className="w-3.5 h-3.5" />
                                            Suspend
                                          </button>
                                        )}
                                        {s.accountStatus !== 'blocked' && (
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setStatusModalStudent(s);
                                              setStatusModalTarget('blocked');
                                              setStatusModalReason(s.statusReason || '');
                                            }}
                                            className="inline-flex items-center gap-1 px-2 py-1.5 text-[11px] font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                                          >
                                            <UserX className="w-3.5 h-3.5" />
                                            Block
                                          </button>
                                        )}
                                      </>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================
                2B. NTET ENROLLMENT REQUESTS (MANUAL APPROVAL)
               ============================================================ */}
            {section === 'ntet-enrollments' && (
              <div className="space-y-5">
                <div className="bg-surface border border-line rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-brand-ink" />
                      NTET Enrollment Requests
                    </h2>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Review student enrollment requests and manually approve or reject NTET course
                      access. Only verified Super Admins can approve or revoke enrollments.
                    </p>
                  </div>
                </div>

                <NtetAccessAdminPanel
                  adminUid={firebaseUser.uid}
                  adminEmail={profile.email}
                  onNotify={showToast}
                  onStatsChanged={() => void loadOverviewAnalytics()}
                />
              </div>
            )}

            {/* ============================================================
                3. NTET CBT MANAGEMENT
               ============================================================ */}
            {section === 'ntet' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setNtetSubTab('tests')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                      ntetSubTab === 'tests'
                        ? 'bg-brand text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    Mock Tests, Questions & Answer Keys
                  </button>
                  <button
                    type="button"
                    onClick={() => setNtetSubTab('approvals')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                      ntetSubTab === 'approvals'
                        ? 'bg-brand text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    NTET Enrollment Requests ({analytics?.metrics.pendingPaymentRequests ?? 0} Pending)
                  </button>
                </div>

                {ntetSubTab === 'tests' ? (
                  ntetLoading && ntetTests.length === 0 ? (
                    <div className="bg-surface border border-line rounded-2xl p-10 text-center">
                      <Loader2 className="w-6 h-6 animate-spin text-brand-ink mx-auto mb-2" />
                      <p className="text-xs text-ink-secondary">Loading NTET CBT test catalog...</p>
                    </div>
                  ) : (
                    <NtetAdminPanel
                      tests={ntetTests}
                      actorUid={firebaseUser.uid}
                      actorName={profile.fullName}
                      actorEmail={profile.email}
                      onRefreshCatalog={loadNtetCatalog}
                      onBackToDashboard={() => setSection('dashboard')}
                    />
                  )
                ) : (
                  <NtetAccessAdminPanel
                    adminUid={firebaseUser.uid}
                    adminEmail={profile.email}
                    onNotify={showToast}
                    onStatsChanged={() => void loadOverviewAnalytics()}
                  />
                )}
              </div>
            )}

            {/* ============================================================
                4. PYQs MANAGEMENT
               ============================================================ */}
            {section === 'pyqs' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPyqSubTab('university')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                      pyqSubTab === 'university'
                        ? 'bg-brand text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    BHMS University Exam PYQs
                  </button>
                  <button
                    type="button"
                    onClick={() => setPyqSubTab('aiapget')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                      pyqSubTab === 'aiapget'
                        ? 'bg-brand text-white'
                        : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    AIAPGET PYQ Papers
                  </button>
                </div>
                {pyqSubTab === 'university' ? <AdminUniversityPyqPanel /> : <AdminAiapgetPapersPanel />}
              </div>
            )}

            {/* ============================================================
                5. MCQs MANAGEMENT
               ============================================================ */}
            {section === 'mcqs' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">
                      BHMS & AIAPGET MCQ Bank Manager
                    </h2>
                    <p className="text-xs text-ink-secondary">
                      {liveQuestions.length} live Firestore MCQs · {questions.length} total visible to
                      students (including verified starter catalog).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMcq(null);
                      setShowNewMcqForm((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {showNewMcqForm ? 'Close Form' : 'Add New MCQ (Text)'}
                  </button>
                </div>

                {(showNewMcqForm || editingMcq) && (
                  <form
                    onSubmit={handleSaveMcq}
                    className="bg-surface border border-line rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-ink">
                        {editingMcq ? 'Edit MCQ' : 'Create New MCQ in Structured Text Format'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingMcq(null);
                          setShowNewMcqForm(false);
                        }}
                        className="text-xs text-ink-secondary hover:text-ink cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <select
                        value={mcqForm.subjectCode}
                        onChange={(e) => setMcqForm({ ...mcqForm, subjectCode: e.target.value })}
                        className={inputClass}
                      >
                        {BHMS_SUBJECTS.map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.code} — {s.shortName}
                          </option>
                        ))}
                      </select>
                      <select
                        value={mcqForm.examTrack}
                        onChange={(e) =>
                          setMcqForm({
                            ...mcqForm,
                            examTrack: e.target.value as 'aiapget' | 'bhms_ug',
                          })
                        }
                        className={inputClass}
                      >
                        <option value="aiapget">AIAPGET Homoeopathy</option>
                        <option value="bhms_ug">BHMS University</option>
                      </select>
                      <input
                        type="text"
                        value={mcqForm.topic}
                        onChange={(e) => setMcqForm({ ...mcqForm, topic: e.target.value })}
                        placeholder="Topic / Chapter"
                        className={inputClass}
                      />
                      <select
                        value={mcqForm.approvalStatus}
                        onChange={(e) =>
                          setMcqForm({ ...mcqForm, approvalStatus: e.target.value as ApprovalStatus })
                        }
                        className={inputClass}
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={mcqForm.prompt}
                      onChange={(e) => setMcqForm({ ...mcqForm, prompt: e.target.value })}
                      placeholder="Question stem..."
                      className={inputClass}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        type="text"
                        value={mcqForm.optA}
                        onChange={(e) => setMcqForm({ ...mcqForm, optA: e.target.value })}
                        placeholder="Option A"
                        className={inputClass}
                      />
                      <input
                        required
                        type="text"
                        value={mcqForm.optB}
                        onChange={(e) => setMcqForm({ ...mcqForm, optB: e.target.value })}
                        placeholder="Option B"
                        className={inputClass}
                      />
                      <input
                        required
                        type="text"
                        value={mcqForm.optC}
                        onChange={(e) => setMcqForm({ ...mcqForm, optC: e.target.value })}
                        placeholder="Option C"
                        className={inputClass}
                      />
                      <input
                        required
                        type="text"
                        value={mcqForm.optD}
                        onChange={(e) => setMcqForm({ ...mcqForm, optD: e.target.value })}
                        placeholder="Option D"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={mcqForm.correctIndex}
                        onChange={(e) =>
                          setMcqForm({ ...mcqForm, correctIndex: Number(e.target.value) })
                        }
                        className={inputClass}
                      >
                        <option value={0}>Correct Answer: Option A</option>
                        <option value={1}>Correct Answer: Option B</option>
                        <option value={2}>Correct Answer: Option C</option>
                        <option value={3}>Correct Answer: Option D</option>
                      </select>
                      <select
                        value={mcqForm.difficulty}
                        onChange={(e) =>
                          setMcqForm({
                            ...mcqForm,
                            difficulty: e.target.value as 'Easy' | 'Moderate' | 'High-Yield',
                          })
                        }
                        className={inputClass}
                      >
                        <option value="Easy">Easy</option>
                        <option value="Moderate">Moderate</option>
                        <option value="High-Yield">High-Yield</option>
                      </select>
                      <input
                        type="text"
                        value={mcqForm.reference}
                        onChange={(e) => setMcqForm({ ...mcqForm, reference: e.target.value })}
                        placeholder="Textbook Reference"
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={mcqForm.explanation}
                      onChange={(e) => setMcqForm({ ...mcqForm, explanation: e.target.value })}
                      placeholder="Verified explanation..."
                      className={inputClass}
                    />
                    <button
                      type="submit"
                      disabled={mcqSaving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-3.5 h-3.5" />
                      {mcqSaving ? 'Saving...' : editingMcq ? 'Update MCQ' : 'Save MCQ'}
                    </button>
                  </form>
                )}

                <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="w-4 h-4 text-ink-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={mcqSearch}
                        onChange={(e) => setMcqSearch(e.target.value)}
                        placeholder="Filter Firestore MCQs by keyword or topic..."
                        className="w-full pl-9 pr-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl"
                      />
                    </div>
                    <select
                      value={mcqSubjectFilter}
                      onChange={(e) => setMcqSubjectFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl"
                    >
                      <option value="all">All Subjects</option>
                      {BHMS_SUBJECTS.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.shortName}
                        </option>
                      ))}
                    </select>
                  </div>

                  {filteredMcqs.length === 0 ? (
                    <p className="text-xs text-ink-secondary py-6 text-center">
                      No custom Firestore MCQs match your filter. Use &ldquo;Add New MCQ&rdquo; above
                      or sync the starter catalog in Settings.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {filteredMcqs.slice(0, 60).map((q) => (
                        <div
                          key={q.id}
                          className="p-3.5 rounded-xl bg-subtle border border-line flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-[11px]">
                              <span className="font-mono font-semibold text-brand-ink">
                                {q.subjectCode}
                              </span>
                              <span className="text-ink-secondary">{q.topic}</span>
                              <span
                                className={`px-2 py-0.5 rounded-full font-semibold ${
                                  q.approvalStatus === 'published'
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                }`}
                              >
                                {q.approvalStatus}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-ink">{q.prompt}</p>
                            {q.options.length === 4 && q.correctIndex >= 0 && (
                              <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                                Answer: ({['A', 'B', 'C', 'D'][q.correctIndex]}){' '}
                                {q.options[q.correctIndex]}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingMcq(q);
                                setShowNewMcqForm(true);
                                setMcqForm({
                                  subjectCode: q.subjectCode,
                                  examTrack: q.examTrack === 'bhms_ug' ? 'bhms_ug' : 'aiapget',
                                  topic: q.topic,
                                  difficulty: q.difficulty,
                                  prompt: q.prompt,
                                  optA: q.options[0] || '',
                                  optB: q.options[1] || '',
                                  optC: q.options[2] || '',
                                  optD: q.options[3] || '',
                                  correctIndex: Math.max(0, q.correctIndex),
                                  explanation: q.explanation,
                                  reference: q.reference,
                                  approvalStatus: q.approvalStatus,
                                });
                              }}
                              className="p-2 rounded-lg bg-surface border border-line hover:border-brand text-ink cursor-pointer"
                              title="Edit MCQ"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                const next: ApprovalStatus =
                                  q.approvalStatus === 'published' ? 'draft' : 'published';
                                await updateContentApprovalStatus(
                                  { uid: firebaseUser.uid, email: profile.email },
                                  'questions',
                                  q.id,
                                  next
                                );
                                await refreshCatalog();
                                showToast(`MCQ marked as ${next}.`);
                              }}
                              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-surface border border-line hover:border-brand text-ink cursor-pointer"
                            >
                              {q.approvalStatus === 'published' ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteQuestionDocument(
                                  { uid: firebaseUser.uid, email: profile.email },
                                  q.id
                                );
                                await refreshCatalog();
                                showToast('MCQ deleted.');
                              }}
                              className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100 cursor-pointer"
                              title="Delete MCQ"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ============================================================
                6. NOTES & BHMS SUBJECTS MANAGEMENT
               ============================================================ */}
            {section === 'notes' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setNotesSubTab('notes')}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                        notesSubTab === 'notes'
                          ? 'bg-brand text-white'
                          : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                      }`}
                    >
                      Study Notes ({liveNotes.length} Live / {notes.length} Total)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotesSubTab('subjects')}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl cursor-pointer ${
                        notesSubTab === 'subjects'
                          ? 'bg-brand text-white'
                          : 'bg-surface border border-line text-ink-secondary hover:text-ink'
                      }`}
                    >
                      BHMS Subjects & CBDC ({liveCurriculumNodes.length} Live)
                    </button>
                  </div>
                  {notesSubTab === 'notes' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNote(null);
                        setShowNewNoteForm((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      {showNewNoteForm ? 'Close Note Editor' : 'Add Study Note (Text)'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowNewCbdcForm((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      {showNewCbdcForm ? 'Close Competency Form' : 'Add CBDC Competency'}
                    </button>
                  )}
                </div>

                {notesSubTab === 'notes' && (
                  <>
                    {(showNewNoteForm || editingNote) && (
                      <form
                        onSubmit={handleSaveNote}
                        className="bg-surface border border-line rounded-2xl p-5 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-base font-bold text-ink">
                            {editingNote ? 'Edit Study Note' : 'Publish New BHMS Study Note'}
                          </h3>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNote(null);
                              setShowNewNoteForm(false);
                            }}
                            className="text-xs text-ink-secondary hover:text-ink cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <select
                            value={noteForm.subjectCode}
                            onChange={(e) =>
                              setNoteForm({ ...noteForm, subjectCode: e.target.value })
                            }
                            className={inputClass}
                          >
                            {BHMS_SUBJECTS.map((s) => (
                              <option key={s.code} value={s.code}>
                                {s.code} — {s.shortName}
                              </option>
                            ))}
                          </select>
                          <select
                            value={noteForm.category}
                            onChange={(e) =>
                              setNoteForm({
                                ...noteForm,
                                category: e.target.value as NoteCategory,
                              })
                            }
                            className={inputClass}
                          >
                            {NOTE_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          <select
                            value={noteForm.approvalStatus}
                            onChange={(e) =>
                              setNoteForm({
                                ...noteForm,
                                approvalStatus: e.target.value as ApprovalStatus,
                              })
                            }
                            className={inputClass}
                          >
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                          </select>
                        </div>
                        <input
                          required
                          type="text"
                          value={noteForm.title}
                          onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                          placeholder="Study Note Title"
                          className={inputClass}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={noteForm.unit}
                            onChange={(e) => setNoteForm({ ...noteForm, unit: e.target.value })}
                            placeholder="Unit"
                            className={inputClass}
                          />
                          <input
                            type="text"
                            value={noteForm.chapter}
                            onChange={(e) => setNoteForm({ ...noteForm, chapter: e.target.value })}
                            placeholder="Chapter"
                            className={inputClass}
                          />
                          <input
                            type="text"
                            value={noteForm.topic}
                            onChange={(e) => setNoteForm({ ...noteForm, topic: e.target.value })}
                            placeholder="Topic"
                            className={inputClass}
                          />
                        </div>
                        <input
                          type="text"
                          value={noteForm.summary}
                          onChange={(e) => setNoteForm({ ...noteForm, summary: e.target.value })}
                          placeholder="Short exam summary..."
                          className={inputClass}
                        />
                        <textarea
                          required
                          rows={7}
                          value={noteForm.content}
                          onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                          placeholder="Write structured study note content in plain/markdown text..."
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={noteForm.bibliography}
                          onChange={(e) =>
                            setNoteForm({ ...noteForm, bibliography: e.target.value })
                          }
                          placeholder="Verified Textbook References"
                          className={inputClass}
                        />
                        <button
                          type="submit"
                          disabled={noteSaving}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-60"
                        >
                          <Save className="w-3.5 h-3.5" />
                          {noteSaving ? 'Saving...' : editingNote ? 'Update Note' : 'Publish Note'}
                        </button>
                      </form>
                    )}

                    <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                      <div className="relative max-w-md">
                        <Search className="w-4 h-4 text-ink-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="search"
                          value={noteSearch}
                          onChange={(e) => setNoteSearch(e.target.value)}
                          placeholder="Search Firestore study notes..."
                          className="w-full pl-9 pr-3 py-2 text-xs bg-subtle text-ink border border-line-strong rounded-xl"
                        />
                      </div>

                      {filteredNotes.length === 0 ? (
                        <p className="text-xs text-ink-secondary py-6 text-center">
                          No Firestore notes found. Add one above or sync the starter catalog in
                          Settings.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {filteredNotes.map((n) => (
                            <div
                              key={n.id}
                              className="p-3.5 rounded-xl bg-subtle border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-ink">{n.title}</p>
                                <p className="text-[11px] text-ink-secondary">
                                  {n.subjectCode} · {n.subjectName} · {n.category} ·{' '}
                                  <span className="capitalize font-semibold">{n.approvalStatus}</span>
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingNote(n);
                                    setShowNewNoteForm(true);
                                    setNoteForm({
                                      title: n.title,
                                      subjectCode: n.subjectCode,
                                      category: n.category,
                                      unit: n.unit,
                                      chapter: n.chapter,
                                      topic: n.topic,
                                      summary: n.summary,
                                      content: n.content,
                                      bibliography: n.bibliography,
                                      approvalStatus: n.approvalStatus,
                                    });
                                  }}
                                  className="p-2 rounded-lg bg-surface border border-line hover:border-brand text-ink cursor-pointer"
                                  title="Edit Note"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    const next: ApprovalStatus =
                                      n.approvalStatus === 'published' ? 'draft' : 'published';
                                    await updateContentApprovalStatus(
                                      { uid: firebaseUser.uid, email: profile.email },
                                      'notes',
                                      n.id,
                                      next
                                    );
                                    await refreshCatalog();
                                    showToast(`Note marked as ${next}.`);
                                  }}
                                  className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-surface border border-line hover:border-brand text-ink cursor-pointer"
                                >
                                  {n.approvalStatus === 'published' ? 'Unpublish' : 'Publish'}
                                </button>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await deleteNoteDocument(
                                      { uid: firebaseUser.uid, email: profile.email },
                                      n.id
                                    );
                                    await refreshCatalog();
                                    showToast('Study note deleted.');
                                  }}
                                  className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100 cursor-pointer"
                                  title="Delete Note"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {notesSubTab === 'subjects' && (
                  <div className="space-y-4">
                    {showNewCbdcForm && (
                      <form
                        onSubmit={handleSaveCbdc}
                        className="bg-surface border border-line rounded-2xl p-5 space-y-3"
                      >
                        <h3 className="font-display text-base font-bold text-ink">
                          Add BHMS Subject CBDC Competency Node
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <select
                            value={cbdcForm.subjectCode}
                            onChange={(e) =>
                              setCbdcForm({ ...cbdcForm, subjectCode: e.target.value })
                            }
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
                            value={cbdcForm.competencyCode}
                            onChange={(e) =>
                              setCbdcForm({ ...cbdcForm, competencyCode: e.target.value })
                            }
                            placeholder="Competency Code (e.g., HomUG-OM-1.1)"
                            className={inputClass}
                          />
                          <select
                            value={cbdcForm.millerLevel}
                            onChange={(e) =>
                              setCbdcForm({
                                ...cbdcForm,
                                millerLevel: e.target.value as MillerLevel,
                              })
                            }
                            className={inputClass}
                          >
                            <option value="Knows">Knows</option>
                            <option value="Knows How">Knows How</option>
                            <option value="Shows How">Shows How</option>
                            <option value="Does">Does</option>
                          </select>
                        </div>
                        <input
                          required
                          type="text"
                          value={cbdcForm.topic}
                          onChange={(e) => setCbdcForm({ ...cbdcForm, topic: e.target.value })}
                          placeholder="Topic Title"
                          className={inputClass}
                        />
                        <textarea
                          required
                          rows={2}
                          value={cbdcForm.description}
                          onChange={(e) =>
                            setCbdcForm({ ...cbdcForm, description: e.target.value })
                          }
                          placeholder="Competency description..."
                          className={inputClass}
                        />
                        <textarea
                          rows={2}
                          value={cbdcForm.objectivesText}
                          onChange={(e) =>
                            setCbdcForm({ ...cbdcForm, objectivesText: e.target.value })
                          }
                          placeholder="Learning objectives (one per line)..."
                          className={inputClass}
                        />
                        <button
                          type="submit"
                          disabled={cbdcSaving}
                          className="px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-60"
                        >
                          {cbdcSaving ? 'Saving...' : 'Save Competency Node'}
                        </button>
                      </form>
                    )}

                    <div className="bg-surface border border-line rounded-2xl p-5 space-y-2.5">
                      <h3 className="font-display text-base font-bold text-ink mb-2">
                        BHMS Subject Curriculum Nodes ({liveCurriculumNodes.length})
                      </h3>
                      {liveCurriculumNodes.length === 0 ? (
                        <p className="text-xs text-ink-secondary py-4">
                          No live Firestore CBDC nodes yet. Add one above or sync the starter
                          catalog in Settings.
                        </p>
                      ) : (
                        liveCurriculumNodes.slice(0, 60).map((node) => (
                          <div
                            key={node.id}
                            className="p-3 rounded-xl bg-subtle border border-line flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-ink">
                                {node.competencyCode} — {node.topic}
                              </p>
                              <p className="text-[11px] text-ink-secondary">
                                {node.subjectName} · {node.millerLevel} · {node.approvalStatus}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={async () => {
                                  const next: ApprovalStatus =
                                    node.approvalStatus === 'published' ? 'draft' : 'published';
                                  await updateContentApprovalStatus(
                                    { uid: firebaseUser.uid, email: profile.email },
                                    'curriculumNodes',
                                    node.id,
                                    next
                                  );
                                  await refreshCatalog();
                                  showToast(`Competency marked as ${next}.`);
                                }}
                                className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-surface border border-line text-ink cursor-pointer"
                              >
                                {node.approvalStatus === 'published' ? 'Unpublish' : 'Publish'}
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  await deleteCurriculumNodeDocument(
                                    { uid: firebaseUser.uid, email: profile.email },
                                    node.id
                                  );
                                  await refreshCatalog();
                                  showToast('CBDC node deleted.');
                                }}
                                className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                7. LEADERBOARD MANAGEMENT
               ============================================================ */}
            {section === 'leaderboard' && <NtetLeaderboardAdminPanel onNotify={showToast} />}

            {/* ============================================================
                8. PLATFORM ANALYTICS
               ============================================================ */}
            {section === 'analytics' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink">
                      Platform Growth & Performance Analytics
                    </h2>
                    <p className="text-xs text-ink-secondary">
                      Live aggregated statistics across student accounts, NTET CBT attempts, and BHMS
                      assessments.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportAnalyticsCsv}
                    disabled={!analytics}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export Test Report CSV
                  </button>
                </div>

                {analyticsLoading ? (
                  <div className="bg-surface border border-line rounded-2xl p-12 flex justify-center">
                    <Loader2 className="w-6 h-6 animate-spin text-brand-ink" />
                  </div>
                ) : analytics ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                      <div className="bg-surface border border-line rounded-2xl p-4">
                        <p className="text-xs text-ink-secondary">Total Registered Students</p>
                        <p className="font-display text-2xl font-bold text-ink mt-1">
                          {analytics.metrics.totalRegisteredStudents}
                        </p>
                      </div>
                      <div className="bg-surface border border-line rounded-2xl p-4">
                        <p className="text-xs text-ink-secondary">Active Students</p>
                        <p className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                          {analytics.metrics.activeStudents}
                        </p>
                      </div>
                      <div className="bg-surface border border-line rounded-2xl p-4">
                        <p className="text-xs text-ink-secondary">Active (Last 30 Days)</p>
                        <p className="font-display text-2xl font-bold text-ink mt-1">
                          {analytics.metrics.recentlyActiveStudents30d}
                        </p>
                      </div>
                      <div className="bg-surface border border-line rounded-2xl p-4">
                        <p className="text-xs text-ink-secondary">Total Test Attempts</p>
                        <p className="font-display text-2xl font-bold text-ink mt-1">
                          {analytics.metrics.totalTestAttempts}
                        </p>
                      </div>
                      <div className="bg-surface border border-line rounded-2xl p-4">
                        <p className="text-xs text-ink-secondary">Average Score</p>
                        <p className="font-display text-2xl font-bold text-brand-ink mt-1">
                          {analytics.metrics.averageScorePct}%
                        </p>
                      </div>
                    </div>

                    {/* Student Growth Statistics */}
                    <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                      <h3 className="font-display text-base font-bold text-ink">
                        Student Growth & Attempt Trend (Monthly)
                      </h3>
                      {analytics.studentGrowth.length === 0 ? (
                        <p className="text-xs text-ink-secondary py-6 text-center">
                          Growth data will appear automatically as students register and submit
                          tests.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {(() => {
                            const maxStudents = Math.max(
                              1,
                              ...analytics.studentGrowth.map((g) => g.newStudents)
                            );
                            const maxAttempts = Math.max(
                              1,
                              ...analytics.studentGrowth.map((g) => g.testAttempts)
                            );
                            return analytics.studentGrowth.map((point) => (
                              <div
                                key={point.periodKey}
                                className="grid grid-cols-12 items-center gap-3 text-xs"
                              >
                                <span className="col-span-3 sm:col-span-2 font-semibold text-ink">
                                  {point.periodLabel}
                                </span>
                                <div className="col-span-9 sm:col-span-10 space-y-1.5">
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 h-2.5 bg-subtle rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-[#0E4D37] dark:bg-[#34D399] rounded-full"
                                        style={{
                                          width: `${Math.max(
                                            point.newStudents > 0 ? 6 : 0,
                                            Math.round((point.newStudents / maxStudents) * 100)
                                          )}%`,
                                        }}
                                      />
                                    </div>
                                    <span className="w-24 text-right text-[11px] font-semibold text-ink">
                                      +{point.newStudents} students
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 h-2 bg-subtle rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-[#C5A45D] rounded-full"
                                        style={{
                                          width: `${Math.max(
                                            point.testAttempts > 0 ? 6 : 0,
                                            Math.round((point.testAttempts / maxAttempts) * 100)
                                          )}%`,
                                        }}
                                      />
                                    </div>
                                    <span className="w-24 text-right text-[11px] text-ink-secondary">
                                      {point.testAttempts} attempts
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ));
                          })()}
                        </div>
                      )}
                    </div>

                    {/* Most Attempted Tests Table */}
                    <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                      <h3 className="font-display text-base font-bold text-ink">
                        Most Attempted Tests
                      </h3>
                      {analytics.mostAttemptedTests.length === 0 ? (
                        <p className="text-xs text-ink-secondary py-6 text-center">
                          No test attempts recorded yet.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-line text-[11px] uppercase tracking-wider text-ink-secondary">
                                <th className="py-2 pr-3">#</th>
                                <th className="py-2 px-3">Test Name</th>
                                <th className="py-2 px-3">Track</th>
                                <th className="py-2 px-3">Attempts</th>
                                <th className="py-2 px-3">Unique Students</th>
                                <th className="py-2 pl-3 text-right">Avg Score</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-line">
                              {analytics.mostAttemptedTests.map((t, idx) => (
                                <tr key={`${t.category}_${t.testId}`}>
                                  <td className="py-2.5 pr-3 font-mono font-bold text-ink-secondary">
                                    {idx + 1}
                                  </td>
                                  <td className="py-2.5 px-3 font-semibold text-ink">
                                    {t.testTitle}
                                  </td>
                                  <td className="py-2.5 px-3">
                                    <span className="px-2 py-0.5 rounded bg-subtle border border-line text-[11px] font-semibold">
                                      {t.category}
                                    </span>
                                  </td>
                                  <td className="py-2.5 px-3 font-bold text-ink">
                                    {t.totalAttempts}
                                  </td>
                                  <td className="py-2.5 px-3 text-ink-secondary">
                                    {t.uniqueStudents}
                                  </td>
                                  <td className="py-2.5 pl-3 text-right font-bold text-brand-ink">
                                    {t.avgPercentage}%
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </>
                ) : null}
              </div>
            )}

            {/* ============================================================
                EDTECH COURSE MANAGEMENT & LOCK CONTROLS
               ============================================================ */}
            {section === 'courses' && <AdminCourseManagementPanel />}

            {/* ============================================================
                EDTECH BATCHES, ENROLLMENTS, PAYMENTS & FACULTY MANAGEMENT
               ============================================================ */}
            {(section === 'batches' || section === 'faculty') && (
              <AdminBatchEnrollmentPanel
                initialTab={section === 'faculty' ? 'faculty' : 'batches'}
                students={analytics?.students || []}
                onRefreshStudents={() => void loadOverviewAnalytics()}
              />
            )}

            {/* ============================================================
                9. SETTINGS & WEBSITE MANAGEMENT
               ============================================================ */}
            {section === 'settings' && (
              <div className="space-y-6">
                {/* Announcements Manager */}
                <div className="bg-surface border border-line rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-brand-ink" />
                    <h2 className="font-display text-base font-bold text-ink">
                      Website Announcements
                    </h2>
                  </div>

                  <form onSubmit={handleSaveAnnouncement} className="space-y-3 p-4 rounded-xl bg-subtle border border-line">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        required
                        type="text"
                        value={annForm.title}
                        onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
                        placeholder="Announcement Title"
                        className={inputClass}
                      />
                      <select
                        value={annForm.category}
                        onChange={(e) =>
                          setAnnForm({
                            ...annForm,
                            category: e.target.value as SiteAnnouncement['category'],
                          })
                        }
                        className={inputClass}
                      >
                        <option value="general">Category: General</option>
                        <option value="ntet">Category: NTET Homoeopathy</option>
                        <option value="exam">Category: Exam Update</option>
                        <option value="maintenance">Category: Maintenance</option>
                      </select>
                      <select
                        value={annForm.priority}
                        onChange={(e) =>
                          setAnnForm({
                            ...annForm,
                            priority: e.target.value as SiteAnnouncement['priority'],
                          })
                        }
                        className={inputClass}
                      >
                        <option value="normal">Priority: Normal</option>
                        <option value="high">Priority: High</option>
                      </select>
                    </div>
                    <textarea
                      required
                      rows={2}
                      value={annForm.message}
                      onChange={(e) => setAnnForm({ ...annForm, message: e.target.value })}
                      placeholder="Announcement details..."
                      className={inputClass}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                        <input
                          type="checkbox"
                          checked={annForm.active}
                          onChange={(e) => setAnnForm({ ...annForm, active: e.target.checked })}
                        />
                        Active & visible on website
                      </label>
                      <div className="flex gap-2">
                        {annForm.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setAnnForm({
                                id: '',
                                title: '',
                                message: '',
                                category: 'general',
                                priority: 'normal',
                                active: true,
                              })
                            }
                            className="px-3 py-2 text-xs font-semibold text-ink-secondary cursor-pointer"
                          >
                            Cancel Edit
                          </button>
                        )}
                        <button
                          type="submit"
                          disabled={annSaving}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-60"
                        >
                          <Save className="w-3.5 h-3.5" />
                          {annSaving
                            ? 'Saving...'
                            : annForm.id
                            ? 'Update Announcement'
                            : 'Publish Announcement'}
                        </button>
                      </div>
                    </div>
                  </form>

                  {annLoading ? (
                    <div className="py-4 flex justify-center">
                      <Loader2 className="w-5 h-5 animate-spin text-brand-ink" />
                    </div>
                  ) : announcements.length === 0 ? (
                    <p className="text-xs text-ink-secondary">No announcements created yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {announcements.map((a) => (
                        <div
                          key={a.id}
                          className="p-3.5 rounded-xl bg-subtle border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-bold text-ink">{a.title}</p>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  a.active
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                    : 'bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                }`}
                              >
                                {a.active ? 'Active' : 'Hidden'}
                              </span>
                              <span className="text-[10px] uppercase font-semibold text-ink-secondary">
                                {a.category} · {a.priority}
                              </span>
                            </div>
                            <p className="text-xs text-ink-secondary mt-0.5">{a.message}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setAnnForm({
                                  id: a.id,
                                  title: a.title,
                                  message: a.message,
                                  category: a.category,
                                  priority: a.priority,
                                  active: a.active,
                                })
                              }
                              className="p-2 rounded-lg bg-surface border border-line text-ink cursor-pointer"
                              title="Edit"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteAnnouncement(a.id)}
                              className="p-2 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Website Sections & Banner Configuration */}
                {siteSettings && (
                  <form
                    onSubmit={handleSaveSiteSettings}
                    className="bg-surface border border-line rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-brand-ink" />
                      <h2 className="font-display text-base font-bold text-ink">
                        Website Sections & Banner Settings
                      </h2>
                    </div>

                    <div className="space-y-3">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                        <input
                          type="checkbox"
                          checked={siteSettings.bannerEnabled}
                          onChange={(e) =>
                            setSiteSettings({ ...siteSettings, bannerEnabled: e.target.checked })
                          }
                        />
                        Show top announcement banner in student portal
                      </label>
                      <input
                        type="text"
                        value={siteSettings.bannerText}
                        onChange={(e) =>
                          setSiteSettings({ ...siteSettings, bannerText: e.target.value })
                        }
                        placeholder="Banner message (e.g., NTET Homoeopathy 2026 Mock Series Now Live!)"
                        className={inputClass}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="email"
                          value={siteSettings.supportEmail}
                          onChange={(e) =>
                            setSiteSettings({ ...siteSettings, supportEmail: e.target.value })
                          }
                          placeholder="Support Email"
                          className={inputClass}
                        />
                        <input
                          type="text"
                          value={siteSettings.supportPhone}
                          onChange={(e) =>
                            setSiteSettings({ ...siteSettings, supportPhone: e.target.value })
                          }
                          placeholder="Support Phone / WhatsApp"
                          className={inputClass}
                        />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                        {[
                          { key: 'showNtetSection', label: 'NTET Section' },
                          { key: 'showAiapgetSection', label: 'AIAPGET Prep' },
                          { key: 'showUniversityPyqsSection', label: 'University PYQs' },
                          { key: 'showClinicalCasesSection', label: 'Clinical Cases' },
                        ].map((toggle) => (
                          <label
                            key={toggle.key}
                            className="flex items-center gap-2 p-3 rounded-xl bg-subtle border border-line text-xs font-semibold text-ink cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={Boolean(
                                siteSettings[toggle.key as keyof WebsiteSettings]
                              )}
                              onChange={(e) =>
                                setSiteSettings({
                                  ...siteSettings,
                                  [toggle.key]: e.target.checked,
                                })
                              }
                            />
                            <span>{toggle.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={settingsSaving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-3.5 h-3.5" />
                      {settingsSaving ? 'Saving Settings...' : 'Save Website Settings'}
                    </button>
                  </form>
                )}

                {/* Multi-AYUSH Streams & Starter Catalog Sync */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-surface border border-line rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-ink inline-flex items-center gap-2">
                        <Layers className="w-4 h-4 text-brand-ink" />
                        Multi-AYUSH Streams
                      </h3>
                      <button
                        type="button"
                        disabled={syncingCatalog}
                        onClick={async () => {
                          setSyncingCatalog(true);
                          try {
                            const count = await syncStarterCatalogToFirestore({
                              uid: firebaseUser.uid,
                              email: profile.email,
                            });
                            await refreshCatalog();
                            showToast(`Synced ${count} verified catalog documents to Firestore.`);
                          } finally {
                            setSyncingCatalog(false);
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg cursor-pointer disabled:opacity-60"
                      >
                        <Database className="w-3.5 h-3.5" />
                        {syncingCatalog ? 'Syncing...' : 'Sync Starter Catalog'}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {streams.map((s) => (
                        <div
                          key={s.id}
                          className="p-3 rounded-xl bg-subtle border border-line flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs font-bold text-ink">
                              {s.name} ({s.code})
                            </p>
                            <p className="text-[11px] text-ink-secondary">{s.description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await toggleAyushStream(s, !s.active);
                              await refreshCatalog();
                              showToast(`${s.name} ${!s.active ? 'activated' : 'deactivated'}.`);
                            }}
                            className={`px-3 py-1.5 text-[11px] font-semibold rounded-lg cursor-pointer shrink-0 ${
                              s.active
                                ? 'bg-brand text-white'
                                : 'bg-surface border border-line text-ink-secondary'
                            }`}
                          >
                            {s.active ? 'Active' : 'Activate'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Audit Trail */}
                  <div className="bg-surface border border-line rounded-2xl p-5 space-y-3">
                    <h3 className="font-display text-base font-bold text-ink inline-flex items-center gap-2">
                      <History className="w-4 h-4 text-brand-ink" />
                      Immutable Admin Audit Trail
                    </h3>
                    <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                      {auditLogs.length === 0 ? (
                        <p className="text-xs text-ink-secondary py-4">
                          No audit logs recorded yet.
                        </p>
                      ) : (
                        auditLogs.slice(0, 30).map((log) => (
                          <div
                            key={log.id}
                            className="p-2.5 rounded-xl bg-subtle border border-line text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono font-bold text-[11px] text-brand-ink">
                                {log.action}
                              </span>
                              <span className="text-[10.5px] text-ink-secondary truncate">
                                {log.actorEmail}
                              </span>
                            </div>
                            <p className="text-ink mt-0.5">{log.summary}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ============================================================
          MODAL: STUDENT ACCOUNT STATUS CONFIRMATION (ACTIVATE / SUSPEND / BLOCK)
         ============================================================ */}
      {statusModalStudent && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface border border-line rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-ink capitalize">
                  {statusModalTarget} Student Account
                </h3>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {statusModalStudent.fullName} ({statusModalStudent.email})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStatusModalStudent(null)}
                className="p-1.5 text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed">
              {statusModalTarget === 'active'
                ? 'Restoring this account to Active will immediately allow the student to sign in and resume taking tests.'
                : statusModalTarget === 'suspended'
                ? 'Suspending this account will immediately sign out the student and block protected API & test access until reactivated.'
                : 'Blocking this account permanently restricts login and platform access until manually unblocked by Super Admin.'}
            </p>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Admin Reason / Note (optional)
              </label>
              <input
                type="text"
                value={statusModalReason}
                onChange={(e) => setStatusModalReason(e.target.value)}
                placeholder="Enter reason for audit trail & student notice..."
                className={inputClass}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStatusModalStudent(null)}
                className="px-4 py-2 text-xs font-semibold text-ink-secondary bg-subtle rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={statusUpdating}
                onClick={() => void handleConfirmAccountStatus()}
                className={`px-4 py-2 text-xs font-semibold text-white rounded-xl cursor-pointer disabled:opacity-60 ${
                  statusModalTarget === 'blocked'
                    ? 'bg-red-600 hover:bg-red-700'
                    : statusModalTarget === 'suspended'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {statusUpdating ? 'Updating...' : `Confirm ${statusModalTarget.toUpperCase()}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL: STUDENT INDIVIDUAL PERFORMANCE & PROFILE INSPECTOR
         ============================================================ */}
      {(studentDetailLoading || selectedStudentDetail) && (
        <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-surface border border-line rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">
                  {selectedStudentDetail?.profile.fullName || 'Loading Student Profile...'}
                </h3>
                {selectedStudentDetail && (
                  <p className="text-xs text-ink-secondary">
                    {selectedStudentDetail.profile.email} · {selectedStudentDetail.profile.course} ·{' '}
                    {selectedStudentDetail.profile.college || 'College not specified'}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedStudentDetail(null);
                  setStudentDetailLoading(false);
                }}
                className="p-1.5 text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {studentDetailLoading ? (
              <div className="py-12 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-brand-ink" />
              </div>
            ) : selectedStudentDetail ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-subtle border border-line">
                    <p className="text-ink-secondary">Account Status</p>
                    <p className="font-bold text-ink capitalize mt-0.5">
                      {selectedStudentDetail.profile.accountStatus}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-subtle border border-line">
                    <p className="text-ink-secondary">NTET Course Access</p>
                    <p className="font-bold text-ink mt-0.5">
                      {selectedStudentDetail.ntetAccessStatus}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-subtle border border-line">
                    <p className="text-ink-secondary">NTET Attempts</p>
                    <p className="font-bold text-ink mt-0.5">
                      {selectedStudentDetail.ntetAttempts.length}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-subtle border border-line">
                    <p className="text-ink-secondary">BHMS / AIAPGET Attempts</p>
                    <p className="font-bold text-ink mt-0.5">
                      {selectedStudentDetail.bhmsAttempts.length}
                    </p>
                  </div>
                </div>

                {/* NTET Test Attempts */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                    NTET CBT Performance History
                  </h4>
                  {selectedStudentDetail.ntetAttempts.length === 0 ? (
                    <p className="text-xs text-ink-secondary py-3">No NTET CBT attempts yet.</p>
                  ) : (
                    <div className="overflow-x-auto border border-line rounded-xl">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-subtle border-b border-line text-[11px] text-ink-secondary">
                            <th className="py-2 px-3">Test</th>
                            <th className="py-2 px-3">Score</th>
                            <th className="py-2 px-3">Accuracy</th>
                            <th className="py-2 px-3">AIR Rank</th>
                            <th className="py-2 px-3">Time</th>
                            <th className="py-2 px-3 text-right">Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                          {selectedStudentDetail.ntetAttempts.map((a) => (
                            <tr key={a.attemptId}>
                              <td className="py-2 px-3 font-semibold text-ink">{a.testTitle}</td>
                              <td className="py-2 px-3 font-bold text-brand-ink">
                                {a.score}/{a.maxScore} ({a.percentage}%)
                              </td>
                              <td className="py-2 px-3">{a.accuracy}%</td>
                              <td className="py-2 px-3 font-semibold">
                                {a.rank ? `#${a.rank} / ${a.totalParticipants}` : '—'}
                              </td>
                              <td className="py-2 px-3 text-ink-secondary">
                                {formatDuration(a.timeSpentSec)}
                              </td>
                              <td className="py-2 px-3 text-right text-ink-secondary">
                                {formatShortDate(a.submittedAt)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* BHMS / AIAPGET Attempts */}
                {selectedStudentDetail.bhmsAttempts.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      BHMS & AIAPGET Practice Attempts
                    </h4>
                    <div className="space-y-1.5">
                      {selectedStudentDetail.bhmsAttempts.slice(0, 10).map((b) => (
                        <div
                          key={b.id}
                          className="p-2.5 rounded-xl bg-subtle border border-line flex items-center justify-between text-xs"
                        >
                          <span className="font-semibold text-ink">{b.testTitle}</span>
                          <span className="text-ink-secondary">
                            {b.score}/{b.maxScore} · {b.accuracy}% · {formatShortDate(b.createdAt)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
