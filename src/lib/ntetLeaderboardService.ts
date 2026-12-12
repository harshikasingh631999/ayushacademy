import { auth } from './firebase';
import {
  fetchMyNtetPerformanceFromFirestore,
  fetchNtetAdminAnalyticsFromFirestore,
  fetchNtetLeaderboardFromFirestore,
} from './superAdminFirestoreFallback';
import type {
  NtetAdminAnalyticsResponse,
  NtetLeaderboardResponse,
  NtetLeaderboardTopFilter,
  NtetMyPerformanceSummary,
  NtetSubmitResponse,
} from '../types/ntetLeaderboard';

async function getRequiredBearerHeaders(): Promise<Record<string, string>> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Please sign in to access NTET rankings and performance records.');
  }
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

async function parseJsonBody<T>(res: Response): Promise<(Partial<T> & { error?: string }) | null> {
  const ct = res.headers.get('content-type') || '';
  if (!ct.toLowerCase().includes('application/json')) {
    return null;
  }
  try {
    const parsed = await res.json();
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as Partial<T> & { error?: string };
  } catch {
    return null;
  }
}

export async function submitNtetAttemptServer(params: {
  attemptId: string;
  testId: string;
  answers: Record<string, number>;
  timeSpentSec: number;
}): Promise<NtetSubmitResponse> {
  const headers = await getRequiredBearerHeaders();
  const res = await fetch('/api/ntet/submit', {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  });
  const payload = await parseJsonBody<NtetSubmitResponse>(res);
  if (!res.ok || !payload || !payload.attempt) {
    throw new Error(payload?.error || 'Failed to submit and grade NTET exam on server.');
  }
  return payload as NtetSubmitResponse;
}

export async function syncMyNtetAttemptsServer(): Promise<{ syncedCount: number }> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) return { syncedCount: 0 };
  try {
    const res = await fetch('/api/ntet/sync-my-attempts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) {
      return { syncedCount: 0 };
    }
    const payload = await parseJsonBody<{ syncedCount?: number }>(res);
    return { syncedCount: typeof payload?.syncedCount === 'number' ? payload.syncedCount : 0 };
  } catch {
    return { syncedCount: 0 };
  }
}

export async function fetchNtetLeaderboard(params: {
  scope?: string;
  top?: NtetLeaderboardTopFilter;
  search?: string;
}): Promise<NtetLeaderboardResponse> {
  const headers = await getRequiredBearerHeaders();
  const qs = new URLSearchParams();
  qs.set('scope', params.scope || 'overall');
  qs.set('top', String(params.top || 50));
  if (params.search && params.search.trim()) {
    qs.set('search', params.search.trim());
  }

  try {
    const res = await fetch(`/api/ntet/leaderboard?${qs.toString()}`, {
      method: 'GET',
      headers,
    });
    const payload = await parseJsonBody<NtetLeaderboardResponse>(res);
    if (res.ok && payload && Array.isArray(payload.entries)) {
      return payload as NtetLeaderboardResponse;
    }
    if (payload && (res.status === 401 || res.status === 403)) {
      throw new Error(payload.error || 'Authentication required for leaderboard.');
    }
    return await fetchNtetLeaderboardFromFirestore(params);
  } catch (err) {
    if (err instanceof Error && err.message.includes('Authentication required')) {
      throw err;
    }
    return await fetchNtetLeaderboardFromFirestore(params);
  }
}

export async function fetchMyNtetPerformance(): Promise<NtetMyPerformanceSummary> {
  const headers = await getRequiredBearerHeaders();
  try {
    const res = await fetch('/api/ntet/my-performance', {
      method: 'GET',
      headers,
    });
    const payload = await parseJsonBody<NtetMyPerformanceSummary>(res);
    if (res.ok && payload && Array.isArray(payload.recentTestRanks)) {
      return payload as NtetMyPerformanceSummary;
    }
    if (payload && (res.status === 401 || res.status === 403)) {
      throw new Error(payload.error || 'Authentication required for performance summary.');
    }
    return await fetchMyNtetPerformanceFromFirestore();
  } catch (err) {
    if (err instanceof Error && err.message.includes('Authentication required')) {
      throw err;
    }
    return await fetchMyNtetPerformanceFromFirestore();
  }
}

export async function fetchNtetAdminAnalytics(): Promise<NtetAdminAnalyticsResponse> {
  const headers = await getRequiredBearerHeaders();
  try {
    const res = await fetch('/api/ntet/admin/analytics', {
      method: 'GET',
      headers,
    });
    const payload = await parseJsonBody<NtetAdminAnalyticsResponse>(res);
    if (res.ok && payload && payload.summary && Array.isArray(payload.availableTests)) {
      return payload as NtetAdminAnalyticsResponse;
    }
    if (payload && (res.status === 401 || res.status === 403)) {
      throw new Error(payload.error || 'Administrator access required.');
    }
    return await fetchNtetAdminAnalyticsFromFirestore();
  } catch (err) {
    if (err instanceof Error && err.message.includes('Administrator access required')) {
      throw err;
    }
    return await fetchNtetAdminAnalyticsFromFirestore();
  }
}

export function formatDurationShort(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

// Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) and quotes RFC 4180 CSV cells
export function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  const sanitized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  const escaped = sanitized.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: Array<Array<unknown>>
): void {
  const lines = [
    headers.map((h) => escapeCsvCell(h)).join(','),
    ...rows.map((row) => row.map((cell) => escapeCsvCell(cell)).join(',')),
  ];
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
