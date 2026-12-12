import { auth } from './firebase';
import type { AccountStatus, SiteAnnouncement, WebsiteSettings } from '../types/academy';
import type {
  PublicSiteConfigResponse,
  SuperAdminOverviewAnalytics,
  SuperAdminStudentDetail,
  VerifiedSessionResponse,
} from '../types/superAdmin';

async function getBearerHeaders(forceRefresh = false): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required. Please sign in.');
  }
  const token = await user.getIdToken(forceRefresh);
  if (!token) {
    throw new Error('Unable to obtain authentication token.');
  }
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

export async function verifySessionWithServer(
  displayName?: string
): Promise<VerifiedSessionResponse> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/auth/verify-session', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      displayName: displayName ? displayName.trim().slice(0, 120) : undefined,
    }),
  });
  const data = (await res.json().catch(() => ({}))) as VerifiedSessionResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Unable to verify session with server.');
  }
  return data;
}

export async function fetchPublicSiteConfig(): Promise<PublicSiteConfigResponse> {
  const res = await fetch('/api/site/public-config');
  const data = (await res.json().catch(() => ({}))) as PublicSiteConfigResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load website settings.');
  }
  return data;
}

export async function fetchSuperAdminOverviewAnalytics(): Promise<SuperAdminOverviewAnalytics> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/overview-analytics', { headers });
  const data = (await res.json().catch(() => ({}))) as SuperAdminOverviewAnalytics & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load platform analytics.');
  }
  return data;
}

export async function fetchSuperAdminStudentDetail(uid: string): Promise<SuperAdminStudentDetail> {
  const headers = await getBearerHeaders(false);
  const res = await fetch(`/api/admin/students/${encodeURIComponent(uid)}/performance`, {
    headers,
  });
  const data = (await res.json().catch(() => ({}))) as SuperAdminStudentDetail & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load student performance details.');
  }
  return data;
}

export async function updateStudentAccountStatus(
  uid: string,
  accountStatus: AccountStatus,
  reason = ''
): Promise<{ ok: boolean; targetUid: string; accountStatus: AccountStatus; reason: string }> {
  const headers = await getBearerHeaders(false);
  const res = await fetch(`/api/admin/students/${encodeURIComponent(uid)}/status`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ accountStatus, reason }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    targetUid?: string;
    accountStatus?: AccountStatus;
    reason?: string;
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to update student account status.');
  }
  return {
    ok: Boolean(data.ok),
    targetUid: data.targetUid || uid,
    accountStatus: data.accountStatus || accountStatus,
    reason: data.reason || '',
  };
}

export async function fetchAdminAnnouncements(): Promise<SiteAnnouncement[]> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/announcements', { headers });
  const data = (await res.json().catch(() => ({}))) as {
    announcements?: SiteAnnouncement[];
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load announcements.');
  }
  return Array.isArray(data.announcements) ? data.announcements : [];
}

export async function saveAdminAnnouncement(payload: {
  id?: string;
  title: string;
  message: string;
  category: SiteAnnouncement['category'];
  priority: SiteAnnouncement['priority'];
  active: boolean;
}): Promise<SiteAnnouncement> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/announcements', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    announcement?: SiteAnnouncement;
    error?: string;
  };
  if (!res.ok || !data.announcement) {
    throw new Error(data.error || 'Failed to save announcement.');
  }
  return data.announcement;
}

export async function deleteAdminAnnouncement(id: string): Promise<void> {
  const headers = await getBearerHeaders(false);
  const res = await fetch(`/api/admin/announcements/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers,
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || 'Failed to delete announcement.');
  }
}

export async function fetchAdminSiteSettings(): Promise<WebsiteSettings> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/site-settings', { headers });
  const data = (await res.json().catch(() => ({}))) as {
    settings?: WebsiteSettings;
    error?: string;
  };
  if (!res.ok || !data.settings) {
    throw new Error(data.error || 'Failed to load website settings.');
  }
  return data.settings;
}

export async function saveAdminSiteSettings(
  payload: Partial<WebsiteSettings>
): Promise<WebsiteSettings> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/site-settings', {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    settings?: WebsiteSettings;
    error?: string;
  };
  if (!res.ok || !data.settings) {
    throw new Error(data.error || 'Failed to save website settings.');
  }
  return data.settings;
}

/**
 * Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) and quotes CSV cells safely.
 */
export function escapeCsvCell(value: unknown): string {
  let str = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadSafeCsv(
  filename: string,
  headers: string[],
  rows: Array<Array<unknown>>
): void {
  const csvLines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];
  const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
