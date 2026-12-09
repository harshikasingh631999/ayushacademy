import { useEffect, useMemo, useState } from 'react';
import { BarChart3, RefreshCw, Search, Users } from 'lucide-react';
import { listAllUsersAdmin } from '../lib/firestoreService';
import {
  AYUSH_COURSES,
  BHMS_ACADEMIC_STATUS_OPTIONS,
  calculateProfileCompletion,
  getEffectiveAcademicStatus,
  getEffectiveGoalTrack,
  type AcademicStatusId,
  type AyushCourseId,
  type GoalTrackId,
  type UserProfile,
} from '../types/academy';

export function AdminStudentAnalyticsPanel() {
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [includeNonStudents, setIncludeNonStudents] = useState(false);

  // Filters
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [goalFilter, setGoalFilter] = useState<string>('all');
  const [targetYearFilter, setTargetYearFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    try {
      const list = await listAllUsersAdmin();
      setAllUsers(list);
    } catch {
      setAllUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
  }, []);

  const population = useMemo(
    () => (includeNonStudents ? allUsers : allUsers.filter((u) => u.role === 'student')),
    [allUsers, includeNonStudents]
  );

  const analytics = useMemo(() => {
    const total = population.length;
    const onboarded = population.filter((u) => u.onboardingCompleted).length;
    const avgCompletion =
      total > 0
        ? Math.round(
            population.reduce(
              (acc, u) =>
                acc +
                (typeof u.profileCompletionPct === 'number'
                  ? u.profileCompletionPct
                  : calculateProfileCompletion(u).pct),
              0
            ) / total
          )
        : 0;

    const byCourse: Record<AyushCourseId, number> = {
      BHMS: 0,
      BAMS: 0,
      BUMS: 0,
      BSMS: 0,
      BNYS: 0,
      Other: 0,
    };

    const byStatus: Record<AcademicStatusId, number> = {
      first_prof: 0,
      second_prof: 0,
      third_prof: 0,
      final_prof: 0,
      intern: 0,
      passout: 0,
      other: 0,
    };

    const byGoal: Record<GoalTrackId, number> = {
      curriculum_only: 0,
      aiapget_only: 0,
      both: 0,
      other: 0,
    };

    const targetYearMap = new Map<string, number>();

    for (const u of population) {
      const c: AyushCourseId = u.course || 'BHMS';
      byCourse[c] = (byCourse[c] || 0) + 1;

      const s = getEffectiveAcademicStatus(u);
      byStatus[s] = (byStatus[s] || 0) + 1;

      const g = getEffectiveGoalTrack(u);
      byGoal[g] = (byGoal[g] || 0) + 1;

      if (g === 'aiapget_only' || g === 'both') {
        const yr = u.aiapgetTargetYear || 'Unspecified';
        targetYearMap.set(yr, (targetYearMap.get(yr) || 0) + 1);
      }
    }

    const targetYearDist = Array.from(targetYearMap.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => a.year.localeCompare(b.year));

    return {
      total,
      onboarded,
      avgCompletion,
      byCourse,
      byStatus,
      byGoal,
      internsAndPassouts: byStatus.intern + byStatus.passout,
      targetYearDist,
    };
  }, [population]);

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return population.filter((u) => {
      const c = u.course || 'BHMS';
      const s = getEffectiveAcademicStatus(u);
      const g = getEffectiveGoalTrack(u);
      const yr = u.aiapgetTargetYear || '';

      if (courseFilter !== 'all' && c !== courseFilter) return false;
      if (statusFilter !== 'all' && s !== statusFilter) return false;
      if (goalFilter !== 'all' && g !== goalFilter) return false;
      if (targetYearFilter !== 'all' && yr !== targetYearFilter) return false;
      if (q) {
        const hay = `${u.fullName} ${u.email} ${u.college} ${c}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [population, courseFilter, statusFilter, goalFilter, targetYearFilter, searchTerm]);

  const pct = (n: number, denom: number) => (denom > 0 ? Math.round((n / denom) * 100) : 0);

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-surface border border-line rounded-[16px] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-ink inline-flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-brand-ink" />
            Student Onboarding &amp; Learning Profile Analytics
          </h3>
          <p className="text-xs text-ink-secondary mt-0.5">
            Live breakdown of registered students by course, professional year, internship/passout status, learning
            goals, and AIAPGET target year.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 text-xs text-ink-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={includeNonStudents}
              onChange={(e) => setIncludeNonStudents(e.target.checked)}
              className="rounded"
            />
            Include Admin/Faculty accounts ({allUsers.length} total)
          </label>
          <button
            type="button"
            disabled={loading}
            onClick={() => void loadUsers()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-ink bg-subtle border border-line hover:border-ink/40 rounded-[12px] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-surface border border-line rounded-[16px] p-4">
          <p className="text-[11px] font-mono text-ink-muted">Total Registered Students</p>
          <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">{analytics.total}</p>
          <p className="text-[11px] text-ink-secondary mt-0.5">
            {analytics.onboarded} onboarded · {analytics.avgCompletion}% avg profile
          </p>
        </div>
        <div className="bg-surface border border-line rounded-[16px] p-4">
          <p className="text-[11px] font-mono text-ink-muted">Curriculum-Only</p>
          <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
            {analytics.byGoal.curriculum_only}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">
            {pct(analytics.byGoal.curriculum_only, analytics.total)}% of students
          </p>
        </div>
        <div className="bg-surface border border-line rounded-[16px] p-4">
          <p className="text-[11px] font-mono text-ink-muted">AIAPGET-Only</p>
          <p className="font-mono text-2xl font-bold text-brand-ink tabular-nums mt-1">
            {analytics.byGoal.aiapget_only}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">
            {pct(analytics.byGoal.aiapget_only, analytics.total)}% of students
          </p>
        </div>
        <div className="bg-surface border border-line rounded-[16px] p-4">
          <p className="text-[11px] font-mono text-ink-muted">Both (BHMS + AIAPGET)</p>
          <p className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-1">
            {analytics.byGoal.both}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">
            {pct(analytics.byGoal.both, analytics.total)}% dual-track
          </p>
        </div>
        <div className="bg-surface border border-line rounded-[16px] p-4">
          <p className="text-[11px] font-mono text-ink-muted">Interns &amp; Passouts</p>
          <p className="font-mono text-2xl font-bold text-ink tabular-nums mt-1">
            {analytics.internsAndPassouts}
          </p>
          <p className="text-[11px] text-ink-secondary mt-0.5">
            {analytics.byStatus.intern} Interns · {analytics.byStatus.passout} Passouts
          </p>
        </div>
      </div>

      {/* Distribution Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Students by Course */}
        <div className="bg-surface border border-line rounded-[16px] p-5 space-y-3">
          <h4 className="font-display text-base font-bold text-ink">Students by Course</h4>
          <div className="space-y-2.5">
            {AYUSH_COURSES.map((c) => {
              const count = analytics.byCourse[c.id] || 0;
              const width = pct(count, analytics.total);
              return (
                <div key={c.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-ink">{c.name}</span>
                    <span className="font-mono text-ink-secondary tabular-nums">
                      {count} ({width}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-subtle rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1B1A18] dark:bg-lime-accent rounded-full"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Students by Professional Year, Interns & Passouts */}
        <div className="bg-surface border border-line rounded-[16px] p-5 space-y-3">
          <h4 className="font-display text-base font-bold text-ink">
            By Professional Year, Interns &amp; Passouts
          </h4>
          <div className="space-y-2.5">
            {BHMS_ACADEMIC_STATUS_OPTIONS.map((st) => {
              const count = analytics.byStatus[st.id] || 0;
              const width = pct(count, analytics.total);
              return (
                <div key={st.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{st.label}</span>
                    <span className="font-mono text-ink-secondary tabular-nums">
                      {count} ({width}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-subtle rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AIAPGET Target-Year Distribution */}
        <div className="bg-surface border border-line rounded-[16px] p-5 space-y-3">
          <h4 className="font-display text-base font-bold text-ink">AIAPGET Target-Year Distribution</h4>
          {analytics.targetYearDist.length === 0 ? (
            <p className="text-xs text-ink-secondary pt-2">
              No students have selected an AIAPGET target year yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {analytics.targetYearDist.map((item) => {
                const aiapgetTotal = analytics.byGoal.aiapget_only + analytics.byGoal.both;
                const width = pct(item.count, aiapgetTotal);
                return (
                  <div key={item.year} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-ink">
                        {item.year === 'Unspecified' ? 'Unspecified' : `AIAPGET ${item.year}`}
                      </span>
                      <span className="font-mono text-ink-secondary tabular-nums">
                        {item.count} ({width}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-subtle rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 dark:bg-emerald-400 rounded-full"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Student Directory Filters & Table */}
      <div className="bg-surface border border-line rounded-[16px] overflow-hidden">
        <div className="p-5 border-b border-line space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-base font-bold text-ink inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-ink" />
              Filtered Student Profiles ({filteredRows.length})
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, email, college..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-subtle text-ink border border-line rounded-[10px] focus:outline-none focus:border-ink"
              />
            </div>
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-[10px]"
            >
              <option value="all">All Courses</option>
              {AYUSH_COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-[10px]"
            >
              <option value="all">All Academic Statuses</option>
              {BHMS_ACADEMIC_STATUS_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <select
              value={goalFilter}
              onChange={(e) => setGoalFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-[10px]"
            >
              <option value="all">All Learning Goals</option>
              <option value="curriculum_only">Curriculum-Only</option>
              <option value="aiapget_only">AIAPGET-Only</option>
              <option value="both">Both (Curriculum + AIAPGET)</option>
              <option value="other">Other</option>
            </select>
            <select
              value={targetYearFilter}
              onChange={(e) => setTargetYearFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-subtle text-ink border border-line rounded-[10px]"
            >
              <option value="all">All AIAPGET Target Years</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
              <option value="2028">2028</option>
              <option value="2029">2029</option>
              <option value="2030">2030</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-subtle font-mono text-ink-secondary">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Academic Status</th>
                <th className="px-4 py-3">Learning Goal</th>
                <th className="px-4 py-3">AIAPGET Target</th>
                <th className="px-4 py-3 text-right">Profile %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-ink-secondary">
                    No student profiles match the current filters.
                  </td>
                </tr>
              ) : (
                filteredRows.map((u) => {
                  const status = getEffectiveAcademicStatus(u);
                  const goal = getEffectiveGoalTrack(u);
                  const statusLabel =
                    BHMS_ACADEMIC_STATUS_OPTIONS.find((s) => s.id === status)?.shortLabel || status;
                  const completion =
                    typeof u.profileCompletionPct === 'number'
                      ? u.profileCompletionPct
                      : calculateProfileCompletion(u).pct;

                  return (
                    <tr key={u.uid} className="hover:bg-subtle/50">
                      <td className="px-5 py-3">
                        <p className="font-semibold text-ink">{u.fullName}</p>
                        <p className="text-[11px] text-ink-muted">
                          {u.email}
                          {u.college ? ` · ${u.college}` : ''}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-ink">{u.course || 'BHMS'}</td>
                      <td className="px-4 py-3 text-ink">{statusLabel}</td>
                      <td className="px-4 py-3 text-ink-secondary">
                        {goal === 'curriculum_only'
                          ? 'Curriculum Only'
                          : goal === 'aiapget_only'
                            ? 'AIAPGET Only'
                            : goal === 'both'
                              ? 'Both Tracks'
                              : 'Other'}
                      </td>
                      <td className="px-4 py-3 font-mono text-ink">
                        {u.aiapgetTargetYear
                          ? `${u.aiapgetTargetYear}${u.aiapgetPrepLevel ? ` · ${u.aiapgetPrepLevel}` : ''}`
                          : '—'}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-ink tabular-nums">
                        {completion}%
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
