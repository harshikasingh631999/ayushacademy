import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  Loader2,
  RefreshCw,
  Search,
  ShieldAlert,
  Trophy,
  Users,
} from 'lucide-react';
import {
  downloadCsvFile,
  fetchNtetAdminAnalytics,
  formatDurationShort,
} from '../../lib/ntetLeaderboardService';
import type { NtetAdminAnalyticsResponse } from '../../types/ntetLeaderboard';

interface NtetLeaderboardAdminPanelProps {
  onNotify?: (message: string) => void;
}

type AdminSubTab = 'leaderboards' | 'students' | 'attempts' | 'suspicious';

export const NtetLeaderboardAdminPanel: React.FC<NtetLeaderboardAdminPanelProps> = ({
  onNotify,
}) => {
  const [data, setData] = useState<NtetAdminAnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subTab, setSubTab] = useState<AdminSubTab>('leaderboards');

  const [selectedScope, setSelectedScope] = useState<string>('overall');
  const [searchQuery, setSearchQuery] = useState('');
  const [attemptTestFilter, setAttemptTestFilter] = useState<string>('all');

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchNtetAdminAnalytics();
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load NTET ranking analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const activeLeaderboard = useMemo(() => {
    if (!data) return { title: 'Overall NTET Performance', totalParticipants: 0, rows: [] };
    if (selectedScope === 'overall') {
      return {
        title: 'Overall NTET Homoeopathy Leaderboard',
        totalParticipants: data.overallLeaderboard.length,
        rows: data.overallLeaderboard,
      };
    }
    const board = data.testLeaderboards[selectedScope];
    return {
      title: board?.testTitle || selectedScope,
      totalParticipants: board?.totalParticipants || 0,
      rows: board?.rows || [],
    };
  }, [data, selectedScope]);

  const filteredLeaderboardRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeLeaderboard.rows;
    return activeLeaderboard.rows.filter(
      (r) =>
        r.studentName.toLowerCase().includes(q) ||
        r.studentEmail.toLowerCase().includes(q)
    );
  }, [activeLeaderboard.rows, searchQuery]);

  const filteredStudents = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data.students;
    return data.students.filter((s) =>
      `${s.fullName} ${s.email} ${s.mobile} ${s.college} ${s.course}`.toLowerCase().includes(q)
    );
  }, [data, searchQuery]);

  const filteredAttempts = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.attempts.filter((a) => {
      if (attemptTestFilter !== 'all' && a.testId !== attemptTestFilter) return false;
      if (q) {
        const hay = `${a.studentName} ${a.studentEmail} ${a.testTitle} ${a.attemptId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data, attemptTestFilter, searchQuery]);

  const handleExportLeaderboardCsv = () => {
    if (!data) return;
    const safeScopeSlug = selectedScope.replace(/[^a-zA-Z0-9_-]/g, '_');
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadCsvFile(
      `ntet_leaderboard_${safeScopeSlug}_${dateStamp}.csv`,
      [
        'All India Rank',
        'Student Name',
        'Email',
        'Marks Obtained',
        'Maximum Marks',
        'Percentage (%)',
        'Accuracy (%)',
        'Correct',
        'Incorrect',
        'Unattempted',
        'Completion Time (sec)',
        'Completion Time',
        'Tests Attempted',
        'Submitted At',
      ],
      filteredLeaderboardRows.map((row) => [
        row.rank,
        row.studentName,
        row.studentEmail,
        row.score,
        row.maxScore,
        row.percentage,
        row.accuracy,
        row.correctCount,
        row.incorrectCount,
        row.unattemptedCount,
        row.timeSpentSec,
        formatDurationShort(row.timeSpentSec),
        row.testsAttempted,
        row.submittedAt,
      ])
    );
    onNotify?.(`Exported ${filteredLeaderboardRows.length} leaderboard rows to CSV.`);
  };

  const handleExportStudentsCsv = () => {
    if (!data) return;
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadCsvFile(
      `ntet_registered_students_${dateStamp}.csv`,
      [
        'Full Name',
        'Email',
        'Mobile',
        'College',
        'Course',
        'Year',
        'Role',
        'Overall AIR',
        'Total Attempts',
        'Distinct Papers',
        'Best %',
        'Average %',
        'Last Attempt At',
        'Registered At',
      ],
      filteredStudents.map((s) => [
        s.fullName,
        s.email,
        s.mobile,
        s.college,
        s.course,
        s.profYear,
        s.role,
        s.overallRank ?? 'Unranked',
        s.testsAttempted,
        s.distinctTests,
        s.bestPercentage ?? '',
        s.averagePercentage ?? '',
        s.lastAttemptAt ?? '',
        s.createdAt,
      ])
    );
    onNotify?.(`Exported ${filteredStudents.length} registered student records to CSV.`);
  };

  const handleExportAttemptsCsv = () => {
    if (!data) return;
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadCsvFile(
      `ntet_all_attempts_${dateStamp}.csv`,
      [
        'Attempt ID',
        'Student Name',
        'Email',
        'Test Title',
        'Score',
        'Max Marks',
        'Percentage (%)',
        'Correct',
        'Incorrect',
        'Unattempted',
        'Accuracy (%)',
        'Time Spent',
        'Test Rank',
        'Server Verified',
        'Suspicious Flags',
        'Submitted At',
      ],
      filteredAttempts.map((a) => [
        a.attemptId,
        a.studentName,
        a.studentEmail,
        a.testTitle,
        a.score,
        a.maxScore,
        a.percentage,
        a.correctCount,
        a.incorrectCount,
        a.unattemptedCount,
        a.accuracy,
        formatDurationShort(a.timeSpentSec),
        a.testRank ?? '',
        a.verifiedByServer ? 'Yes' : 'No',
        a.suspiciousFlags.join('; '),
        a.submittedAt,
      ])
    );
    onNotify?.(`Exported ${filteredAttempts.length} NTET attempt records to CSV.`);
  };

  if (loading && !data) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 flex flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="w-6 h-6 animate-spin text-[#0F2744] dark:text-amber-400" />
        <p className="text-sm font-semibold">Loading registered students, attempts &amp; live rankings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-6 space-y-3">
        <div className="flex items-center gap-2 text-rose-800 dark:text-rose-200 font-bold text-sm">
          <AlertTriangle className="w-4 h-4" />
          <span>{error}</span>
        </div>
        <button
          type="button"
          onClick={() => void loadAnalytics()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] text-white px-4 py-2 text-xs font-bold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Admin Summary KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Registered Students
          </p>
          <p className="text-2xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
            {data.summary.totalRegisteredStudents}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Ranked Participants
          </p>
          <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
            {data.summary.activeParticipants}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Valid Attempts
          </p>
          <p className="text-2xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
            {data.summary.totalSubmittedAttempts}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Avg Overall %
          </p>
          <p className="text-2xl font-extrabold text-[#0F2744] dark:text-white mt-1 tabular-nums">
            {data.summary.averageOverallPercentage !== null
              ? `${data.summary.averageOverallPercentage}%`
              : '—'}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 col-span-2 lg:col-span-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Suspicious Flags
          </p>
          <p
            className={`text-2xl font-extrabold mt-1 tabular-nums ${
              data.summary.suspiciousSubmissionCount > 0
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {data.summary.suspiciousSubmissionCount}
          </p>
        </div>
      </section>

      {/* Main Admin Workspace Card */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        {/* Sub-Tabs & Refresh */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['leaderboards', 'Live Leaderboards', Trophy],
                ['students', `Registered Students (${data.students.length})`, Users],
                ['attempts', `All Attempts (${data.attempts.length})`, ClipboardList],
                [
                  'suspicious',
                  `Suspicious / Duplicates (${data.suspiciousSubmissions.length})`,
                  ShieldAlert,
                ],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSubTab(key)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  subTab === key
                    ? 'bg-[#0F2744] text-white dark:bg-amber-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => void loadAnalytics()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#0F2744] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>

        {/* Shared Filter / Export Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student, email, or test..."
                className="w-60 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-8 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1D3E6E]/30"
              />
            </div>

            {subTab === 'leaderboards' && (
              <select
                aria-label="Select leaderboard scope"
                value={selectedScope}
                onChange={(e) => setSelectedScope(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-[#0F2744] dark:text-slate-100"
              >
                <option value="overall">
                  Overall NTET Leaderboard ({data.overallLeaderboard.length} students)
                </option>
                {data.availableTests.map((t) => (
                  <option key={t.testId} value={t.testId}>
                    {t.testTitle} ({t.participantsCount} students · {t.submissionsCount} attempts)
                  </option>
                ))}
              </select>
            )}

            {subTab === 'attempts' && (
              <select
                aria-label="Filter attempts by test"
                value={attemptTestFilter}
                onChange={(e) => setAttemptTestFilter(e.target.value)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-[#0F2744] dark:text-slate-100"
              >
                <option value="all">All Tests ({data.attempts.length})</option>
                {data.availableTests.map((t) => (
                  <option key={t.testId} value={t.testId}>
                    {t.testTitle} ({t.submissionsCount})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex items-center gap-2">
            {subTab === 'leaderboards' && (
              <button
                type="button"
                onClick={handleExportLeaderboardCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Leaderboard CSV
              </button>
            )}
            {subTab === 'students' && (
              <button
                type="button"
                onClick={handleExportStudentsCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Students CSV
              </button>
            )}
            {subTab === 'attempts' && (
              <button
                type="button"
                onClick={handleExportAttemptsCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Attempts CSV
              </button>
            )}
          </div>
        </div>

        {/* SUB-TAB 1: LIVE LEADERBOARDS */}
        {subTab === 'leaderboards' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                <strong className="text-[#0F2744] dark:text-white">
                  {activeLeaderboard.title}
                </strong>{' '}
                · {activeLeaderboard.totalParticipants} total participants
              </span>
              <span>Sorted by Score ↓ · Accuracy ↓ · Completion Time ↑</span>
            </div>

            {filteredLeaderboardRows.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-xs text-slate-500">
                No ranked student submissions recorded for this selection yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="py-2.5 pr-3">AIR</th>
                      <th className="py-2.5 px-3">Student</th>
                      <th className="py-2.5 px-3 text-right">Marks</th>
                      <th className="py-2.5 px-3 text-right">%</th>
                      <th className="py-2.5 px-3 text-right">Accuracy</th>
                      <th className="py-2.5 px-3 text-right">Time</th>
                      <th className="py-2.5 pl-3 text-right">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredLeaderboardRows.map((row) => (
                      <tr
                        key={`${row.userId}-${row.rank}`}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                      >
                        <td className="py-3 pr-3 font-extrabold text-[#0F2744] dark:text-amber-300 tabular-nums">
                          #{row.rank}
                        </td>
                        <td className="py-3 px-3">
                          <p className="font-semibold text-[#0F2744] dark:text-white">
                            {row.studentName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {row.studentEmail || row.userId}
                          </p>
                        </td>
                        <td className="py-3 px-3 text-right tabular-nums font-bold text-[#0F2744] dark:text-white">
                          {row.score}/{row.maxScore}
                        </td>
                        <td className="py-3 px-3 text-right tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
                          {row.percentage}%
                        </td>
                        <td className="py-3 px-3 text-right tabular-nums">{row.accuracy}%</td>
                        <td className="py-3 px-3 text-right tabular-nums text-xs text-slate-600 dark:text-slate-300">
                          {formatDurationShort(row.timeSpentSec)}
                        </td>
                        <td className="py-3 pl-3 text-right text-xs text-slate-500 tabular-nums">
                          {new Date(row.submittedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 2: REGISTERED STUDENTS */}
        {subTab === 'students' && (
          <div className="overflow-x-auto">
            {filteredStudents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-xs text-slate-500">
                No registered student accounts match your filter.
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-3">Student</th>
                    <th className="py-2.5 px-3">College / Course</th>
                    <th className="py-2.5 px-3 text-center">Overall AIR</th>
                    <th className="py-2.5 px-3 text-center">Attempts</th>
                    <th className="py-2.5 px-3 text-right">Best %</th>
                    <th className="py-2.5 px-3 text-right">Avg %</th>
                    <th className="py-2.5 pl-3 text-right">Last Attempt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {filteredStudents.map((s) => (
                    <tr
                      key={s.uid}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-[#0F2744] dark:text-white">
                          {s.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {s.email}
                          {s.mobile ? ` · ${s.mobile}` : ''}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300">
                        <p>{s.college || '—'}</p>
                        <p className="text-[11px] text-slate-500">
                          {[s.course, s.profYear].filter(Boolean).join(' · ') || s.role}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-center font-bold tabular-nums text-[#0F2744] dark:text-amber-300">
                        {s.overallRank ? `AIR #${s.overallRank}` : '—'}
                      </td>
                      <td className="py-3 px-3 text-center tabular-nums">
                        <span className="font-bold">{s.testsAttempted}</span>
                        <span className="block text-[11px] text-slate-500">
                          {s.distinctTests} papers
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums font-bold text-emerald-700 dark:text-emerald-400">
                        {s.bestPercentage !== null ? `${s.bestPercentage}%` : '—'}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums">
                        {s.averagePercentage !== null ? `${s.averagePercentage}%` : '—'}
                      </td>
                      <td className="py-3 pl-3 text-right text-xs text-slate-500 tabular-nums">
                        {s.lastAttemptAt ? new Date(s.lastAttemptAt).toLocaleDateString() : 'Never'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* SUB-TAB 3: ALL TEST ATTEMPTS */}
        {subTab === 'attempts' && (
          <div className="overflow-x-auto">
            {filteredAttempts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-xs text-slate-500">
                No completed test attempts found.
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500">
                    <th className="py-2.5 pr-3">Student</th>
                    <th className="py-2.5 px-3">Test</th>
                    <th className="py-2.5 px-3 text-right">Score</th>
                    <th className="py-2.5 px-3 text-right">Accuracy</th>
                    <th className="py-2.5 px-3 text-right">Time</th>
                    <th className="py-2.5 px-3 text-center">Rank</th>
                    <th className="py-2.5 pl-3 text-right">Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {filteredAttempts.map((a) => (
                    <tr
                      key={a.attemptId}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                    >
                      <td className="py-3 pr-3">
                        <p className="font-semibold text-[#0F2744] dark:text-white">
                          {a.studentName}
                        </p>
                        <p className="text-[11px] text-slate-500">{a.studentEmail || a.userId}</p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {a.testTitle}
                        </p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          {new Date(a.submittedAt).toLocaleString()}
                        </p>
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums">
                        <span className="font-bold text-[#0F2744] dark:text-white">
                          {a.score}/{a.maxScore}
                        </span>
                        <span className="block text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                          {a.percentage}%
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums">
                        <span>{a.accuracy}%</span>
                        <span className="block text-[11px] text-slate-500">
                          {a.correctCount}C · {a.incorrectCount}W · {a.unattemptedCount}U
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-xs text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDurationShort(a.timeSpentSec)}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-bold tabular-nums text-[#0F2744] dark:text-amber-300">
                        {a.testRank ? `#${a.testRank}` : '—'}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        {a.suspiciousFlags.length > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-3 h-3" />
                            Flagged ({a.suspiciousFlags.length})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* SUB-TAB 4: SUSPICIOUS & DUPLICATE AUDIT */}
        {subTab === 'suspicious' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Automated integrity monitor checks for rapid repeat submissions (&lt;5 minutes), exact
              duplicate score/accuracy/time entries, impossibly fast high-score completions (&lt;15s),
              or attempts missing server verification.
            </p>

            {data.suspiciousSubmissions.length === 0 ? (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/25 p-6 text-center space-y-1">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  No Suspicious or Duplicate Submissions Detected
                </p>
                <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  All {data.summary.totalSubmittedAttempts} recorded NTET submissions passed
                  server-side verification and duplicate checks.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {data.suspiciousSubmissions.map((item) => (
                  <div
                    key={item.attemptId}
                    className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/60 dark:bg-rose-950/25 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-rose-950 dark:text-rose-200">
                          {item.studentName}{' '}
                          <span className="font-normal text-xs opacity-80">
                            ({item.studentEmail || item.userId})
                          </span>
                        </p>
                        <p className="text-xs text-rose-900/80 dark:text-rose-300/80">
                          {item.testTitle} · Score: <strong>{item.score}/{item.maxScore}</strong> (
                          {item.percentage}%) · Accuracy: {item.accuracy}% · Time:{' '}
                          {formatDurationShort(item.timeSpentSec)}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-rose-800 dark:text-rose-300">
                        {new Date(item.submittedAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.suspiciousFlags.map((flag) => (
                        <span
                          key={flag}
                          className="inline-flex items-center gap-1 rounded-md bg-rose-200/80 dark:bg-rose-900/70 px-2.5 py-1 text-[11px] font-bold text-rose-900 dark:text-rose-100"
                        >
                          <AlertTriangle className="w-3 h-3" />
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
