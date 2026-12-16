import React, { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  Edit3,
  Globe,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Unlock,
  X,
} from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import {
  buildDefaultEdTechCourses,
  fetchEdTechCourses,
  seedDefaultEdTechCourses,
  setEdTechCourseLockState,
  upsertEdTechCourse,
} from '../../lib/edtechService';
import {
  EDTECH_CATEGORY_LABELS,
  isCourseEffectivelyLocked,
  type EdTechCourse,
  type EdTechCourseCategory,
  type EdTechProfYear,
  type EdTechPublishStatus,
} from '../../types/edtech';
import type { AcademicProgramIconKey } from '../../data/academicPrograms';

const inputClass =
  'w-full px-3.5 py-2.5 text-sm bg-subtle text-ink border border-line-strong rounded-xl focus:outline-none focus:border-brand';

interface CourseDraft {
  id: string;
  slug: string;
  orderIndex: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  category: EdTechCourseCategory;
  profYear: EdTechProfYear;
  iconKey: AcademicProgramIconKey;
  durationLabel: string;
  priceInr: number;
  originalPriceInr: number;
  isLocked: boolean;
  publishStatus: EdTechPublishStatus;
  enrollmentEnabled: boolean;
  paymentReady: boolean;
  videoReady: boolean;
  featuresText: string;
}

function toDraft(course?: EdTechCourse): CourseDraft {
  if (!course) {
    return {
      id: '',
      slug: '',
      orderIndex: 7,
      title: '',
      shortTitle: '',
      subtitle: 'Integrated University + AIAPGET Track',
      description: '',
      category: 'bhms_first_year',
      profYear: 'first_prof',
      iconKey: 'foundation',
      durationLabel: '12 Months Integrated',
      priceInr: 4999,
      originalPriceInr: 7999,
      isLocked: true,
      publishStatus: 'coming_soon',
      enrollmentEnabled: false,
      paymentReady: true,
      videoReady: true,
      featuresText:
        'Complete year-wise BHMS University syllabus\nSubject-wise concept classes\nUniversity PYQs & AIAPGET MCQs\nRegular CBT Mock Tests & Analytics',
    };
  }
  return {
    id: course.id,
    slug: course.slug,
    orderIndex: course.orderIndex,
    title: course.title,
    shortTitle: course.shortTitle,
    subtitle: course.subtitle,
    description: course.description,
    category: course.category,
    profYear: course.profYear,
    iconKey: course.iconKey,
    durationLabel: course.durationLabel,
    priceInr: course.priceInr,
    originalPriceInr: course.originalPriceInr,
    isLocked: course.isLocked,
    publishStatus: course.publishStatus,
    enrollmentEnabled: course.enrollmentEnabled,
    paymentReady: course.paymentReady,
    videoReady: course.videoReady,
    featuresText: (course.features || []).join('\n'),
  };
}

export const AdminCourseManagementPanel: React.FC = () => {
  const { firebaseUser, showToast, refreshEdTechCourses } = useAcademy();
  const [courses, setCourses] = useState<EdTechCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState<CourseDraft>(() => toDraft());
  const [saving, setSaving] = useState(false);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    try {
      const live = await fetchEdTechCourses({ includeDrafts: true });
      setCourses(live);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const handleSeedDefaults = async () => {
    if (!firebaseUser) return;
    setSeeding(true);
    try {
      const count = await seedDefaultEdTechCourses({ uid: firebaseUser.uid });
      await Promise.all([loadCourses(), refreshEdTechCourses()]);
      showToast(
        count > 0
          ? `Synced ${count} missing Integrated BHMS + AIAPGET courses to Firestore (all kept LOCKED).`
          : 'All 6 Integrated BHMS + AIAPGET courses are already present in Firestore.'
      );
    } finally {
      setSeeding(false);
    }
  };

  const handleQuickToggleLock = async (course: EdTechCourse) => {
    if (!firebaseUser) return;
    const currentlyLocked = isCourseEffectivelyLocked(course);
    setBusyId(course.id);
    try {
      await setEdTechCourseLockState(
        { uid: firebaseUser.uid },
        course,
        currentlyLocked
          ? {
              isLocked: false,
              publishStatus: 'published',
              enrollmentEnabled: true,
            }
          : {
              isLocked: true,
              publishStatus: 'coming_soon',
              enrollmentEnabled: false,
            }
      );
      await Promise.all([loadCourses(), refreshEdTechCourses()]);
      showToast(
        currentlyLocked
          ? `"${course.shortTitle}" unlocked and published on the platform.`
          : `"${course.shortTitle}" locked as Coming Soon.`
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleStatusChange = async (course: EdTechCourse, publishStatus: EdTechPublishStatus) => {
    if (!firebaseUser) return;
    setBusyId(course.id);
    try {
      const isLocked = publishStatus !== 'published' ? true : course.isLocked;
      const enrollmentEnabled = publishStatus === 'published' && !isLocked;
      await setEdTechCourseLockState(
        { uid: firebaseUser.uid },
        course,
        { isLocked, publishStatus, enrollmentEnabled }
      );
      await Promise.all([loadCourses(), refreshEdTechCourses()]);
      showToast(
        `Updated publish status for "${course.shortTitle}" to ${publishStatus.replace('_', ' ')}.`
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    const title = draft.title.trim();
    if (title.length < 3) {
      showToast('Course title must be at least 3 characters.');
      return;
    }
    setSaving(true);
    try {
      const slug =
        draft.slug.trim() ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
          .slice(0, 48);
      const id = draft.id.trim() || slug.replace(/-/g, '_');
      const features = draft.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean)
        .slice(0, 12);

      await upsertEdTechCourse(
        { uid: firebaseUser.uid },
        {
          id,
          slug,
          orderIndex: Math.max(1, Number(draft.orderIndex) || 1),
          discipline: 'homoeopathy',
          category: draft.category,
          profYear: draft.profYear,
          iconKey: draft.iconKey,
          title,
          shortTitle: draft.shortTitle.trim() || title.slice(0, 60),
          subtitle: draft.subtitle.trim() || 'Integrated BHMS + AIAPGET Preparation',
          description: draft.description.trim() || title,
          durationLabel: draft.durationLabel.trim() || '12 Months Integrated',
          priceInr: Math.max(0, Number(draft.priceInr) || 0),
          originalPriceInr: Math.max(0, Number(draft.originalPriceInr) || 0),
          features,
          isLocked: draft.isLocked,
          publishStatus: draft.publishStatus,
          enrollmentEnabled:
            !draft.isLocked && draft.publishStatus === 'published' && draft.enrollmentEnabled,
          paymentReady: draft.paymentReady,
          videoReady: draft.videoReady,
        }
      );

      setEditorOpen(false);
      await Promise.all([loadCourses(), refreshEdTechCourses()]);
      showToast(`Saved course "${title}".`);
    } finally {
      setSaving(false);
    }
  };

  const defaultsCount = buildDefaultEdTechCourses().length;
  const unlockedCount = courses.filter((c) => !isCourseEffectivelyLocked(c)).length;
  const lockedCount = courses.length - unlockedCount;

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-surface border border-line rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-ink">
            <ShieldCheck className="w-4 h-4" />
            <span>Homoeopathy Integrated Course Architecture · Live Homepage Sync</span>
          </div>
          <h2 className="font-display text-lg font-bold text-ink mt-1">
            Course Management &amp; Lock / Unlock Controls
          </h2>
          <p className="text-xs text-ink-secondary mt-1 max-w-2xl">
            All unreleased programs remain strictly <strong>Coming Soon &amp; Locked</strong> on the homepage and student portal until you explicitly unlock and publish them here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={seeding}
            onClick={() => void handleSeedDefaults()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-line-strong bg-subtle hover:bg-surface text-ink cursor-pointer disabled:opacity-60"
          >
            {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
            Sync {defaultsCount} Default Courses
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(toDraft());
              setEditorOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-[#0F2744] hover:bg-[#173860] text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Course
          </button>
          <button
            type="button"
            onClick={() => void loadCourses()}
            className="p-2 rounded-xl border border-line bg-subtle hover:bg-surface text-ink-secondary cursor-pointer"
            title="Refresh courses"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Summary KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-line rounded-2xl p-4">
          <p className="text-xs text-ink-muted font-medium">Total Courses</p>
          <p className="font-display text-2xl font-bold text-ink mt-1 tabular-nums">{courses.length}</p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-4">
          <p className="text-xs text-ink-muted font-medium">Locked / Coming Soon</p>
          <p className="font-display text-2xl font-bold text-amber-700 dark:text-amber-300 mt-1 tabular-nums">
            {lockedCount}
          </p>
        </div>
        <div className="bg-surface border border-line rounded-2xl p-4">
          <p className="text-xs text-ink-muted font-medium">Unlocked &amp; Published</p>
          <p className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-300 mt-1 tabular-nums">
            {unlockedCount}
          </p>
        </div>
      </div>

      {/* Create / Edit Course Drawer Card */}
      {editorOpen && (
        <form
          onSubmit={handleSaveCourse}
          className="bg-surface border-2 border-[#0F2744]/25 dark:border-[#C5A45D]/40 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-ink flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-ink" />
              {draft.id ? `Edit Course: ${draft.shortTitle}` : 'Create New EdTech Course'}
            </h3>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="p-1.5 rounded-lg hover:bg-subtle text-ink-secondary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Course Title *</label>
              <input
                required
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g., First BHMS + AIAPGET Integrated Program"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Short Title *</label>
              <input
                required
                type="text"
                value={draft.shortTitle}
                onChange={(e) => setDraft({ ...draft, shortTitle: e.target.value })}
                placeholder="e.g., 1st BHMS + AIAPGET"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Program Category</label>
              <select
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value as EdTechCourseCategory })}
                className={inputClass}
              >
                {Object.entries(EDTECH_CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Professional Year Scope</label>
              <select
                value={draft.profYear}
                onChange={(e) => setDraft({ ...draft, profYear: e.target.value as EdTechProfYear })}
                className={inputClass}
              >
                <option value="first_prof">1st Prof BHMS</option>
                <option value="second_prof">2nd Prof BHMS</option>
                <option value="third_prof">3rd Prof BHMS</option>
                <option value="final_prof">Final Prof BHMS</option>
                <option value="all">All Years / AIAPGET</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Subtitle</label>
              <input
                type="text"
                value={draft.subtitle}
                onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-secondary mb-1">Duration Label</label>
              <input
                type="text"
                value={draft.durationLabel}
                onChange={(e) => setDraft({ ...draft, durationLabel: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Fee (INR)</label>
                <input
                  type="number"
                  min={0}
                  max={500000}
                  value={draft.priceInr}
                  onChange={(e) => setDraft({ ...draft, priceInr: Number(e.target.value) })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">MRP (INR)</label>
                <input
                  type="number"
                  min={0}
                  max={500000}
                  value={draft.originalPriceInr}
                  onChange={(e) => setDraft({ ...draft, originalPriceInr: Number(e.target.value) })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Publish Status</label>
                <select
                  value={draft.publishStatus}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      publishStatus: e.target.value as EdTechPublishStatus,
                      isLocked: e.target.value !== 'published' ? true : draft.isLocked,
                    })
                  }
                  className={inputClass}
                >
                  <option value="coming_soon">Coming Soon</option>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-secondary mb-1">Display Order</label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={draft.orderIndex}
                  onChange={(e) => setDraft({ ...draft, orderIndex: Number(e.target.value) })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">Description</label>
            <textarea
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Key Features (one per line)
            </label>
            <textarea
              rows={4}
              value={draft.featuresText}
              onChange={(e) => setDraft({ ...draft, featuresText: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isLocked}
                onChange={(e) => setDraft({ ...draft, isLocked: e.target.checked })}
                className="w-4 h-4 accent-[#0F2744]"
              />
              Course Locked (Coming Soon protection)
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={draft.enrollmentEnabled}
                onChange={(e) => setDraft({ ...draft, enrollmentEnabled: e.target.checked })}
                className="w-4 h-4 accent-[#0F2744]"
              />
              Enable Student Enrollment Requests
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="px-4 py-2 text-xs font-semibold rounded-xl border border-line bg-subtle text-ink-secondary cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-xl bg-[#0E4D37] hover:bg-[#0A3C2A] text-white cursor-pointer disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              Save Course to Firestore
            </button>
          </div>
        </form>
      )}

      {/* Course Catalog Cards */}
      {loading ? (
        <div className="bg-surface border border-line rounded-2xl p-10 text-center text-sm text-ink-muted">
          <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-brand-ink" />
          Loading Homoeopathy course catalog...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {courses.map((course) => {
            const locked = isCourseEffectivelyLocked(course);
            const isBusy = busyId === course.id;

            return (
              <div
                key={course.id}
                className={`bg-surface rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  locked
                    ? 'border-amber-300/60 dark:border-amber-700/40'
                    : 'border-emerald-400/60 dark:border-emerald-700/50'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider">
                        #{course.orderIndex} · {EDTECH_CATEGORY_LABELS[course.category]}
                      </span>
                      <h3 className="font-display text-base font-bold text-ink mt-0.5 leading-snug">
                        {course.title}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                        locked
                          ? 'bg-[#0F2744] text-[#DFC487] border border-[#C5A45D]/50'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      }`}
                    >
                      {locked ? <Lock className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                      {locked ? 'Coming Soon · Locked' : 'Unlocked · Live'}
                    </span>
                  </div>

                  <p className="text-xs text-ink-secondary leading-relaxed">{course.description}</p>

                  <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-ink-muted pt-1">
                    <span>Duration: <strong className="text-ink">{course.durationLabel}</strong></span>
                    <span>·</span>
                    <span>
                      Fee:{' '}
                      <strong className="text-ink">
                        {course.priceInr === 0 ? 'Free' : `₹${course.priceInr.toLocaleString('en-IN')}`}
                      </strong>
                    </span>
                    <span>·</span>
                    <span>
                      Enrollment:{' '}
                      <strong className={course.enrollmentEnabled && !locked ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}>
                        {course.enrollmentEnabled && !locked ? 'Open' : 'Disabled'}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Admin Lock / Publish Action Bar */}
                <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-ink-muted" />
                    <select
                      disabled={isBusy}
                      value={course.publishStatus}
                      onChange={(e) =>
                        void handleStatusChange(course, e.target.value as EdTechPublishStatus)
                      }
                      className="text-xs px-2.5 py-1.5 rounded-lg bg-subtle border border-line-strong text-ink font-medium cursor-pointer"
                    >
                      <option value="coming_soon">Coming Soon</option>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(toDraft(course));
                        setEditorOpen(true);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-line-strong bg-subtle hover:bg-surface text-ink cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleQuickToggleLock(course)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors disabled:opacity-60 ${
                        locked
                          ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                          : 'bg-amber-700 hover:bg-amber-800 text-white'
                      }`}
                    >
                      {isBusy ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : locked ? (
                        <Unlock className="w-3.5 h-3.5" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      {locked ? 'Unlock & Publish' : 'Lock (Coming Soon)'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
