import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Loader2,
  Lock,
  Megaphone,
  PlayCircle,
  Radio,
  RefreshCw,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import {
  fetchAuthorizedClassesForCourses,
  fetchEdTechBatchById,
  fetchMyEdTechEnrollments,
  requestEdTechCourseEnrollment,
} from '../../lib/edtechService';
import {
  COURSE_ID_TO_PROGRAM_VIEW,
  EDTECH_CATEGORY_LABELS,
  isCourseEffectivelyLocked,
  type EdTechBatch,
  type EdTechClass,
  type EdTechCourse,
  type EdTechCourseEnrollment,
} from '../../types/edtech';

type StudentWorkspaceTab =
  | 'courses'
  | 'batches'
  | 'live'
  | 'recorded'
  | 'materials'
  | 'practice'
  | 'tests'
  | 'results'
  | 'announcements'
  | 'ai-tutor';

const WORKSPACE_TABS: Array<{
  id: StudentWorkspaceTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'courses', label: 'My Courses', icon: GraduationCap },
  { id: 'batches', label: 'My Batches', icon: Layers },
  { id: 'live', label: 'Live Classes', icon: Radio },
  { id: 'recorded', label: 'Recorded Lectures', icon: Video },
  { id: 'materials', label: 'Study Materials', icon: BookOpen },
  { id: 'practice', label: 'Practice Questions', icon: ClipboardCheck },
  { id: 'tests', label: 'Mock Tests', icon: Trophy },
  { id: 'results', label: 'Results', icon: BarChart3 },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'ai-tutor', label: 'AI Tutor', icon: Sparkles },
];

export const StudentCoachingWorkspace: React.FC = () => {
  const {
    firebaseUser,
    profile,
    edtechCourses,
    notes,
    questions,
    tests,
    universityPyqPapers,
    aiapgetPapers,
    testAttempts,
    publicSiteConfig,
    setActiveView,
    showToast,
  } = useAcademy();

  const [activeTab, setActiveTab] = useState<StudentWorkspaceTab>('courses');
  const [enrollments, setEnrollments] = useState<EdTechCourseEnrollment[]>([]);
  const [batches, setBatches] = useState<EdTechBatch[]>([]);
  const [classes, setClasses] = useState<EdTechClass[]>([]);
  const [loading, setLoading] = useState(false);
  const [requestingCourseId, setRequestingCourseId] = useState<string | null>(null);

  const loadCoachingData = useCallback(async () => {
    if (!firebaseUser) {
      setEnrollments([]);
      setBatches([]);
      setClasses([]);
      return;
    }
    setLoading(true);
    try {
      const myEnrollments = await fetchMyEdTechEnrollments(firebaseUser.uid);
      setEnrollments(myEnrollments);

      const activeCourseIds = myEnrollments
        .filter((e) => e.status === 'active')
        .map((e) => e.courseId);

      const uniqueBatchIds = Array.from(
        new Set(
          myEnrollments
            .filter((e) => e.status === 'active' && Boolean(e.batchId))
            .map((e) => e.batchId)
        )
      );

      const [loadedBatches, loadedClasses] = await Promise.all([
        Promise.all(uniqueBatchIds.map((bid) => fetchEdTechBatchById(bid))),
        fetchAuthorizedClassesForCourses(activeCourseIds),
      ]);

      setBatches(loadedBatches.filter((b): b is EdTechBatch => Boolean(b)));
      setClasses(loadedClasses);
    } catch {
      // Non-fatal fallback; keep existing dashboard usable
    } finally {
      setLoading(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    void loadCoachingData();
  }, [loadCoachingData]);

  const enrollmentByCourseId = useMemo(() => {
    const map = new Map<string, EdTechCourseEnrollment>();
    for (const e of enrollments) {
      map.set(e.courseId, e);
    }
    return map;
  }, [enrollments]);

  const liveClasses = useMemo(
    () => classes.filter((c) => c.classType === 'live'),
    [classes]
  );

  const recordedLectures = useMemo(
    () => classes.filter((c) => c.classType === 'recorded'),
    [classes]
  );

  const avgAccuracy = useMemo(() => {
    if (testAttempts.length === 0) return 0;
    const sum = testAttempts.reduce((acc, item) => acc + (item.accuracy || 0), 0);
    return Math.round(sum / testAttempts.length);
  }, [testAttempts]);

  const handleRequestEnrollment = async (course: EdTechCourse) => {
    if (!firebaseUser || !profile) return;
    if (isCourseEffectivelyLocked(course) || !course.enrollmentEnabled) {
      showToast('This course is currently Coming Soon / Locked.');
      return;
    }
    setRequestingCourseId(course.id);
    try {
      await requestEdTechCourseEnrollment(
        {
          uid: firebaseUser.uid,
          fullName: profile.fullName,
          email: profile.email,
        },
        course
      );
      showToast(`Enrollment request submitted for ${course.shortTitle}. Awaiting Admin approval.`);
      await loadCoachingData();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to submit enrollment request.');
    } finally {
      setRequestingCourseId(null);
    }
  };

  const announcements = publicSiteConfig?.announcements || [];

  return (
    <section
      aria-label="Student Coaching Portal Workspace"
      className="bg-white dark:bg-[#14221C] border border-[#DDEBE3] dark:border-[#21362D] rounded-[22px] p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(14,72,52,0.1)] space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A772F] dark:text-[#DFC487]">
            AYUSH UNIVERSE Student Portal
          </p>
          <h2 className="font-serif text-[21px] sm:text-[24px] font-bold text-[#0F2744] dark:text-[#ECF5F0] mt-0.5">
            Coaching &amp; Learning Workspace
          </h2>
        </div>

        <button
          type="button"
          onClick={() => void loadCoachingData()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3F8F5] dark:bg-[#1B2F27] hover:bg-[#E7F2EC] dark:hover:bg-[#223B31] text-xs font-semibold text-[#112A22] dark:text-[#DCECE4] border border-[#D4E6DC] dark:border-[#294338] cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Sync Portal
        </button>
      </div>

      {/* 10-Module Scrollable Tab Rail */}
      <div
        role="tablist"
        aria-label="Student portal modules"
        className="flex items-center gap-1.5 overflow-x-auto pb-1.5 border-b border-[#E5F0EA] dark:border-[#21362D]"
      >
        {WORKSPACE_TABS.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-[#0F2744] dark:bg-[#1D6B4A] text-white shadow-xs'
                  : 'text-[#425B50] dark:text-[#A4C1B3] hover:bg-[#F1F7F4] dark:hover:bg-[#1A2D25]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MY COURSES */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#557065] dark:text-[#96B5A7]">
            <span>
              Integrated BHMS + AIAPGET Coaching Programs ({edtechCourses.length} catalog courses)
            </span>
            <span className="font-semibold text-[#0F2744] dark:text-[#DFC487]">
              Active Enrollments: {enrollments.filter((e) => e.status === 'active').length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {edtechCourses.map((course) => {
              const locked = isCourseEffectivelyLocked(course);
              const enrollment = enrollmentByCourseId.get(course.id);
              const hasActive = enrollment?.status === 'active' && !locked;
              const isPending = enrollment?.status === 'pending';
              const programViewId = COURSE_ID_TO_PROGRAM_VIEW[course.id];

              return (
                <div
                  key={course.id}
                  className="rounded-2xl border border-[#0F2744]/12 dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#9A772F] dark:text-[#DFC487]">
                        {EDTECH_CATEGORY_LABELS[course.category]}
                      </span>
                      {locked ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#0F2744] text-[#DFC487] text-[10px] font-bold tracking-wider uppercase">
                          <Lock className="w-2.5 h-2.5" />
                          COMING SOON
                        </span>
                      ) : hasActive ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold uppercase">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          Enrolled
                        </span>
                      ) : isPending ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px] font-bold uppercase">
                          <Clock className="w-2.5 h-2.5" />
                          Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#E8F4EC] dark:bg-[#1B352B] text-[#146548] dark:text-[#6EE7B7] text-[10px] font-bold uppercase">
                          Open
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-[16.5px] font-bold text-[#0F2744] dark:text-white leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs text-[#4F685E] dark:text-[#9AB7AA] leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E4EFE8] dark:border-[#21362D] flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-medium text-[#5D786C] dark:text-[#8FAEA0]">
                      {course.durationLabel}
                    </span>

                    {locked ? (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2F7] dark:bg-[#1A2B24] text-[#5B6E84] dark:text-[#8FAEA0] text-xs font-semibold cursor-not-allowed"
                      >
                        <Lock className="w-3 h-3 text-[#9A772F] dark:text-[#DFC487]" />
                        Locked
                      </button>
                    ) : hasActive ? (
                      <button
                        type="button"
                        onClick={() => setActiveTab('live')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#145B42] hover:bg-[#0F4934] text-white text-xs font-semibold cursor-pointer"
                      >
                        Open Classroom
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : isPending ? (
                      <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                        Awaiting Approval
                      </span>
                    ) : course.enrollmentEnabled ? (
                      <button
                        type="button"
                        disabled={requestingCourseId === course.id}
                        onClick={() => void handleRequestEnrollment(course)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                      >
                        {requestingCourseId === course.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : null}
                        Request Access
                      </button>
                    ) : programViewId ? (
                      <button
                        type="button"
                        onClick={() => setActiveView(programViewId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF5F1] dark:bg-[#1B3329] text-[#112A22] dark:text-[#ECF5F0] text-xs font-semibold cursor-pointer"
                      >
                        View Details
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: MY BATCHES */}
      {activeTab === 'batches' && (
        <div className="space-y-4">
          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-[#146548]" />
            </div>
          ) : batches.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D4] dark:border-[#284237] p-8 text-center space-y-2">
              <Layers className="w-8 h-8 text-[#9A772F] dark:text-[#DFC487] mx-auto" />
              <h3 className="font-display text-base font-bold text-[#112A22] dark:text-white">
                No Active Coaching Batch Assigned Yet
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] max-w-md mx-auto">
                Once an Integrated BHMS + AIAPGET course is published by the Admin and your enrollment is activated, your assigned batch schedule and faculty mentor will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {batches.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-5 space-y-3"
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
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold uppercase">
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#425B50] dark:text-[#B4D0C3]">
                    {b.description || 'Structured integrated batch combining university curriculum & AIAPGET practice.'}
                  </p>
                  <div className="text-xs text-[#557065] dark:text-[#96B5A7] space-y-1 pt-2 border-t border-[#E4EFE8] dark:border-[#21362D]">
                    <p>
                      <strong className="text-[#112A22] dark:text-white">Faculty Mentor:</strong>{' '}
                      {b.facultyName}
                    </p>
                    {b.scheduleSummary && (
                      <p>
                        <strong className="text-[#112A22] dark:text-white">Schedule:</strong>{' '}
                        {b.scheduleSummary}
                      </p>
                    )}
                    {(b.startDate || b.endDate) && (
                      <p>
                        <strong className="text-[#112A22] dark:text-white">Duration:</strong>{' '}
                        {b.startDate || 'TBA'} &rarr; {b.endDate || 'Ongoing'}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: UPCOMING LIVE CLASSES */}
      {activeTab === 'live' && (
        <div className="space-y-4">
          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-[#146548]" />
            </div>
          ) : liveClasses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D4] dark:border-[#284237] p-8 text-center space-y-2">
              <CalendarClock className="w-8 h-8 text-[#9A772F] dark:text-[#DFC487] mx-auto" />
              <h3 className="font-display text-base font-bold text-[#112A22] dark:text-white">
                No Upcoming Live Classes Available
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] max-w-md mx-auto">
                Live classes are strictly protected for enrolled students of unlocked courses. Scheduled sessions from your assigned faculty will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {liveClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded uppercase ${
                          cls.status === 'live'
                            ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                            : 'bg-[#E8F4EC] text-[#146548] dark:bg-[#1B3329] dark:text-[#6EE7B7]'
                        }`}
                      >
                        {cls.status}
                      </span>
                      <span className="text-[#9A772F] dark:text-[#DFC487]">{cls.subjectName}</span>
                      <span className="text-[#5D786C] dark:text-[#8FAEA0]">
                        {cls.scheduledAtIso || 'Schedule TBA'} &middot; {cls.durationMins} mins
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#0F2744] dark:text-white">
                      {cls.title}
                    </h3>
                    <p className="text-xs text-[#557065] dark:text-[#96B5A7]">
                      Faculty: {cls.facultyName} {cls.chapter ? `· Chapter: ${cls.chapter}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {cls.meetingUrl ? (
                      <a
                        href={cls.meetingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-semibold"
                      >
                        <Radio className="w-3.5 h-3.5 text-[#DFC487]" />
                        Join Live Class
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs font-semibold text-[#5D786C] dark:text-[#8FAEA0]">
                        Link Opens Before Class
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: RECORDED LECTURES */}
      {activeTab === 'recorded' && (
        <div className="space-y-4">
          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-[#146548]" />
            </div>
          ) : recordedLectures.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D4] dark:border-[#284237] p-8 text-center space-y-2">
              <Video className="w-8 h-8 text-[#9A772F] dark:text-[#DFC487] mx-auto" />
              <h3 className="font-display text-base font-bold text-[#112A22] dark:text-white">
                Recorded Lectures Library Ready
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] max-w-md mx-auto">
                Recorded video lectures uploaded by faculty for your enrolled unlocked courses will stream here with attached lecture PDFs.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recordedLectures.map((lec) => (
                <div
                  key={lec.id}
                  className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-[#9A772F] dark:text-[#DFC487]">
                      {lec.subjectName} &middot; {lec.durationMins} mins
                    </p>
                    <h3 className="font-serif text-base font-bold text-[#0F2744] dark:text-white mt-1">
                      {lec.title}
                    </h3>
                    <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1">
                      {lec.description || `Recorded lecture by ${lec.facultyName}`}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E4EFE8] dark:border-[#21362D]">
                    {lec.videoUrl && (
                      <a
                        href={lec.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#145B42] hover:bg-[#0F4934] text-white text-xs font-semibold"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        Watch Lecture
                      </a>
                    )}
                    {lec.notesPdfUrl && (
                      <a
                        href={lec.notesPdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF5F1] dark:bg-[#1B3329] text-[#112A22] dark:text-[#ECF5F0] text-xs font-semibold"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Lecture PDF
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: STUDY MATERIALS */}
      {activeTab === 'materials' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'BHMS Digital Notes & Monographs',
              count: `${notes.length} Published Notes`,
              desc: 'Structured NCH CBDC study notes, flowcharts, comparisons & revision sheets.',
              view: 'notes' as const,
            },
            {
              title: 'University Examination PYQs',
              count: `${universityPyqPapers.length + 102} Archive Papers`,
              desc: '1st to Final Professional BHMS solved & original university question papers.',
              view: 'university-pyqs' as const,
            },
            {
              title: 'AIAPGET PYQ Archive',
              count: `${aiapgetPapers.length} Entrance Papers`,
              desc: 'Year-wise NTA AIAPGET Homoeopathy question papers with verified keys.',
              view: 'aiapget-pyq' as const,
            },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveView(item.view)}
              className="text-left rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] hover:border-[#C5A45D] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <p className="text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">{item.count}</p>
                <h3 className="font-serif text-base font-bold text-[#0F2744] dark:text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#146548] dark:text-[#6EE7B7]">
                Open Library <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      )}

      {/* TAB 6: PRACTICE QUESTIONS */}
      {activeTab === 'practice' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">
                {questions.length} Source-Labeled Questions
              </p>
              <h3 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white mt-1">
                Topic-Wise BHMS &amp; AIAPGET MCQ Bank
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1.5">
                Filter by professional year, subject, difficulty, and textbook references with instant explanations and bookmarking.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('mcq')}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-semibold cursor-pointer"
            >
              Start Practicing MCQs <ArrowRight className="w-3.5 h-3.5 text-[#DFC487]" />
            </button>
          </div>

          <div className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">
                NCH Regulations 2022
              </p>
              <h3 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white mt-1">
                Subject-Wise CBDC Competency Explorer
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1.5">
                Track every BHMS chapter and competency across First, Second, Third, and Final Professional years.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('cbdc')}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#145B42] hover:bg-[#0F4934] text-white text-xs font-semibold cursor-pointer"
            >
              Open BHMS Curriculum <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 7: MOCK TESTS */}
      {activeTab === 'tests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">
                {tests.length} Timed CBT Tests Ready
              </p>
              <h3 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white mt-1">
                AIAPGET &amp; BHMS CBT Mock Test Engine
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1.5">
                Real NTA-style Computer-Based Tests with negative marking (+4 / -1), question palette, mark for review, auto-evaluation, and detailed solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('tests')}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0F2744] hover:bg-[#1B3A63] text-white text-xs font-semibold cursor-pointer"
            >
              Launch Mock Tests <ArrowRight className="w-3.5 h-3.5 text-[#DFC487]" />
            </button>
          </div>

          <div className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold text-[#9A772F] dark:text-[#DFC487]">
                National Teachers Eligibility Test
              </p>
              <h3 className="font-serif text-lg font-bold text-[#0F2744] dark:text-white mt-1">
                NTET Homoeopathy CBT Series &amp; Leaderboard
              </h3>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7] mt-1.5">
                Attempt unlocked NTET PYQ &amp; Mock Test papers with All India Rank and percentile benchmarking.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('ntet')}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#145B42] hover:bg-[#0F4934] text-white text-xs font-semibold cursor-pointer"
            >
              Open NTET Section <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 8: RESULTS & PERFORMANCE */}
      {activeTab === 'results' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl bg-[#FAFDFB] dark:bg-[#11201A] border border-[#DCEAE0] dark:border-[#243B32] p-4">
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Completed CBT Attempts</p>
              <p className="font-display text-2xl font-bold text-[#0F2744] dark:text-white mt-1 tabular-nums">
                {testAttempts.length}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAFDFB] dark:bg-[#11201A] border border-[#DCEAE0] dark:border-[#243B32] p-4">
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Average Test Accuracy</p>
              <p className="font-display text-2xl font-bold text-[#146548] dark:text-[#6EE7B7] mt-1 tabular-nums">
                {avgAccuracy}%
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAFDFB] dark:bg-[#11201A] border border-[#DCEAE0] dark:border-[#243B32] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#557065] dark:text-[#96B5A7]">Revision Centre</p>
                <p className="text-xs font-semibold text-[#0F2744] dark:text-white mt-1">
                  Weak-area &amp; Mistake Deck
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('revision')}
                className="px-3 py-1.5 rounded-lg bg-[#0F2744] text-white text-xs font-semibold cursor-pointer"
              >
                Open
              </button>
            </div>
          </div>

          {testAttempts.length > 0 && (
            <div className="space-y-2">
              {testAttempts.slice(0, 5).map((att) => (
                <div
                  key={att.id}
                  className="rounded-xl border border-[#E4EFE8] dark:border-[#21362D] px-4 py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#112A22] dark:text-white truncate">
                      {att.testTitle}
                    </p>
                    <p className="text-[#557065] dark:text-[#96B5A7]">
                      Correct: {att.correctCount} · Incorrect: {att.incorrectCount} · Accuracy: {att.accuracy}%
                    </p>
                  </div>
                  <span className="font-display font-bold text-[#0F2744] dark:text-[#DFC487] tabular-nums shrink-0">
                    {att.score} / {att.maxScore}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 9: ANNOUNCEMENTS */}
      {activeTab === 'announcements' && (
        <div className="space-y-3">
          {announcements.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBE0D4] dark:border-[#284237] p-8 text-center space-y-2">
              <Megaphone className="w-7 h-7 text-[#9A772F] dark:text-[#DFC487] mx-auto" />
              <p className="text-sm font-semibold text-[#112A22] dark:text-white">
                No Active Announcements Right Now
              </p>
              <p className="text-xs text-[#557065] dark:text-[#96B5A7]">
                Official exam schedules, batch launch updates, and Admin notices will appear here live.
              </p>
            </div>
          ) : (
            announcements.map((a) => (
              <div
                key={a.id}
                className="rounded-2xl border border-[#DCEAE0] dark:border-[#243B32] bg-[#FAFDFB] dark:bg-[#11201A] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A772F] dark:text-[#DFC487]">
                    {a.category}
                  </span>
                  {a.priority === 'high' && (
                    <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-[10px] font-bold uppercase">
                      Important
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-base font-bold text-[#0F2744] dark:text-white">
                  {a.title}
                </h3>
                <p className="text-xs text-[#425B50] dark:text-[#B4D0C3] leading-relaxed">
                  {a.message}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 10: AI TUTOR */}
      {activeTab === 'ai-tutor' && (
        <div className="rounded-2xl bg-[#0F2744] text-white border border-[#C5A45D]/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#DFC487]">
              <Sparkles className="w-3.5 h-3.5" />
              AYUSH UNIVERSE Academic AI Tutor
            </span>
            <h3 className="font-serif text-xl font-bold">
              24/7 Grounded BHMS &amp; AIAPGET Doubt Resolution
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Ask conceptual Organon aphorism questions, Materia Medica comparisons, Repertory rubrics, or AIAPGET MCQ explanations anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveView('ai-assistant')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#DFC487] hover:bg-[#C5A45D] text-[#0F2744] text-xs font-bold shrink-0 cursor-pointer"
          >
            Open AI Tutor
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
