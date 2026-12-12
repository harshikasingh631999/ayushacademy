import { auth } from './firebase';
import { getOrCreateUserProfile } from './firestoreService';
import type { AccountStatus, SiteAnnouncement, UserRole, WebsiteSettings } from '../types/academy';
import {
  DEFAULT_PUBLIC_SITE_CONFIG,
  normalizePublicSiteConfig,
  normalizeWebsiteSettings,
  type PublicSiteConfigResponse,
  type SuperAdminOverviewAnalytics,
  type SuperAdminStudentDetail,
  type VerifiedSessionResponse,
} from '../types/superAdmin';

const BOOTSTRAPPED_SUPER_ADMIN_EMAIL = 'harshikasingh631999@gmail.com';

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

async function parseJsonObject<T>(res: Response): Promise<(Partial<T> & { error?: string }) | null> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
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

async function buildFirestoreFallbackSession(
  displayName?: string
): Promise<VerifiedSessionResponse> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required. Please sign in.');
  }
  const email = (user.email || '').trim().toLowerCase();
  const isBootstrappedSuperAdmin =
    user.emailVerified === true && email === BOOTSTRAPPED_SUPER_ADMIN_EMAIL;

  const profile = await getOrCreateUserProfile({
    uid: user.uid,
    email: user.email,
    displayName: displayName || user.displayName,
  });

  const accountStatus: AccountStatus = isBootstrappedSuperAdmin
    ? 'active'
    : profile.accountStatus === 'suspended' || profile.accountStatus === 'blocked'
      ? profile.accountStatus
      : 'active';

  const role: UserRole = isBootstrappedSuperAdmin
    ? 'super_admin'
    : profile.role || 'student';

  const isActive = accountStatus === 'active';
  const isSuperAdmin = isBootstrappedSuperAdmin || (isActive && role === 'super_admin');
  const isAdmin =
    isSuperAdmin || (isActive && (role === 'super_admin' || role === 'content_manager'));
  const isFacultyOrAdmin = isAdmin || (isActive && role === 'faculty');

  return {
    uid: user.uid,
    email,
    emailVerified: user.emailVerified === true,
    role,
    isSuperAdmin,
    isAdmin,
    isFacultyOrAdmin,
    accountStatus,
    statusReason: profile.statusReason || '',
    redirectView: isSuperAdmin ? 'admin' : 'dashboard',
  };
}

export async function verifySessionWithServer(
  displayName?: string
): Promise<VerifiedSessionResponse> {
  const headers = await getBearerHeaders(false);
  try {
    const res = await fetch('/api/auth/verify-session', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        displayName: displayName ? displayName.trim().slice(0, 120) : undefined,
      }),
    });
    const data = await parseJsonObject<VerifiedSessionResponse>(res);
    if (res.ok && data && typeof data.uid === 'string') {
      return data as VerifiedSessionResponse;
    }
    // Respect explicit backend auth rejections when the API server is active and returned JSON
    if (data && (res.status === 401 || res.status === 403)) {
      throw new Error(data.error || 'Authentication was rejected by the server.');
    }
    // On static SPA hosting (e.g. Cloudflare Pages returning 404/405 or HTML), fall back to
    // Firebase Auth + Firestore profile verification (still enforced server-side by firestore.rules)
    return await buildFirestoreFallbackSession(displayName);
  } catch (err) {
    if (err instanceof Error && err.message.includes('rejected by the server')) {
      throw err;
    }
    return await buildFirestoreFallbackSession(displayName);
  }
}

export async function fetchPublicSiteConfig(): Promise<PublicSiteConfigResponse> {
  try {
    const res = await fetch('/api/site/public-config');
    if (!res.ok) {
      return normalizePublicSiteConfig(DEFAULT_PUBLIC_SITE_CONFIG);
    }
    const data = await parseJsonObject<PublicSiteConfigResponse>(res);
    if (!data || !data.settings || typeof data.settings !== 'object') {
      return normalizePublicSiteConfig(DEFAULT_PUBLIC_SITE_CONFIG);
    }
    return normalizePublicSiteConfig(data);
  } catch {
    return normalizePublicSiteConfig(DEFAULT_PUBLIC_SITE_CONFIG);
  }
}

export async function fetchSuperAdminOverviewAnalytics(): Promise<SuperAdminOverviewAnalytics> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/overview-analytics', { headers });
  const data = await parseJsonObject<SuperAdminOverviewAnalytics>(res);
  if (!res.ok || !data || !data.metrics) {
    throw new Error(data?.error || 'Failed to load platform analytics.');
  }
  return data as SuperAdminOverviewAnalytics;
}

export async function fetchSuperAdminStudentDetail(uid: string): Promise<SuperAdminStudentDetail> {
  const headers = await getBearerHeaders(false);
  const res = await fetch(`/api/admin/students/${encodeURIComponent(uid)}/performance`, {
    headers,
  });
  const data = await parseJsonObject<SuperAdminStudentDetail>(res);
  if (!res.ok || !data || !data.profile) {
    throw new Error(data?.error || 'Failed to load student performance details.');
  }
  return data as SuperAdminStudentDetail;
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
  const data = await parseJsonObject<{
    ok?: boolean;
    targetUid?: string;
    accountStatus?: AccountStatus;
    reason?: string;
  }>(res);
  if (!res.ok || !data) {
    throw new Error(data?.error || 'Failed to update student account status.');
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
  const data = await parseJsonObject<{ announcements?: SiteAnnouncement[] }>(res);
  if (!res.ok || !data) {
    throw new Error(data?.error || 'Failed to load announcements.');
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
  const data = await parseJsonObject<{ announcement?: SiteAnnouncement }>(res);
  if (!res.ok || !data?.announcement) {
    throw new Error(data?.error || 'Failed to save announcement.');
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
    const data = await parseJsonObject<Record<string, unknown>>(res);
    throw new Error(data?.error || 'Failed to delete announcement.');
  }
}

export async function fetchAdminSiteSettings(): Promise<WebsiteSettings> {
  const headers = await getBearerHeaders(false);
  const res = await fetch('/api/admin/site-settings', { headers });
  const data = await parseJsonObject<{ settings?: WebsiteSettings }>(res);
  if (!res.ok || !data?.settings) {
    throw new Error(data?.error || 'Failed to load website settings.');
  }
  return normalizeWebsiteSettings(data.settings);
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
  const data = await parseJsonObject<{ settings?: WebsiteSettings }>(res);
  if (!res.ok || !data?.settings) {
    throw new Error(data?.error || 'Failed to save website settings.');
  }
  return normalizeWebsiteSettings(data.settings);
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
