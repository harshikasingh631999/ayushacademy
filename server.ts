import 'dotenv/config';
import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import mammoth from 'mammoth';
import { NTET_SEED_TESTS } from './src/data/ntetSeedPapers.ts';
import {
  buildAdminAnalyticsResponse,
  buildLeaderboardResponse,
  buildMyPerformanceSummary,
  buildOverallRankedCandidates,
  buildTestRankedCandidates,
  commitAttemptAndLeaderboardEntry,
  fetchAllCompletedLeaderboardEntries,
  fetchAllRegisteredUsersForAdmin,
  fetchExistingUserAttempts,
  fetchUserDisplayName,
  gradeNtetSubmissionOnServer,
  resolveAuthoritativeNtetTest,
} from './src/server/ntetRankingEngine.ts';
import {
  deleteAnnouncementOnServer,
  fetchAnnouncementsFromServer,
  fetchPlatformOverviewAnalytics,
  fetchPublicSiteConfig,
  fetchStudentDetailForSuperAdmin,
  fetchWebsiteSettingsFromServer,
  isAuthorizedSuperAdminEmail,
  normalizeAccountStatus,
  saveAnnouncementOnServer,
  saveWebsiteSettingsOnServer,
  updateStudentAccountStatusOnServer,
  verifyAndBootstrapSession,
} from './src/server/superAdminService.ts';
import type { NtetLeaderboardTopFilter, NtetSubmitResponse } from './src/types/ntetLeaderboard.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const PAPERS_ROOT = path.resolve(__dirname, 'public', 'papers');
const AIAPGET_PAPERS_DIR = path.resolve(PAPERS_ROOT, 'aiapget');
const UNIVERSITY_PAPERS_DIR = path.resolve(PAPERS_ROOT, 'university');
const PRIVATE_SCREENSHOTS_DIR = path.resolve(__dirname, '.private_uploads', 'payment_screenshots');
fs.mkdirSync(AIAPGET_PAPERS_DIR, { recursive: true });
fs.mkdirSync(UNIVERSITY_PAPERS_DIR, { recursive: true });
fs.mkdirSync(PRIVATE_SCREENSHOTS_DIR, { recursive: true });

const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB free local PDF limit
const MAX_SCREENSHOT_BYTES = 5 * 1024 * 1024; // 5 MB payment screenshot limit

const ALLOWED_PAPER_HOSTS = new Set([
  'ndl.iitkgp.ac.in',
  'www.ndl.iitkgp.ac.in',
  'exams.nta.ac.in',
  'aiapget.nta.nic.in',
  'nta.ac.in',
  'www.nta.ac.in',
  'nch.org.in',
  'www.nch.org.in',
  'aaccc.gov.in',
  'ayush.gov.in',
  'www.ayush.gov.in',
]);

const VALID_SUBJECT_CODES = new Set([
  'HomUG-AN',
  'HomUG-PHY',
  'HomUG-HP',
  'HomUG-OM-I',
  'HomUG-OM-II',
  'HomUG-OM-III',
  'HomUG-OM-IV',
  'HomUG-HMM-I',
  'HomUG-HMM-II',
  'HomUG-HMM-III',
  'HomUG-HMM-IV',
  'HomUG-R-I',
  'HomUG-R-II',
  'HomUG-PAT',
  'HomUG-FMT',
  'HomUG-SUR',
  'HomUG-OG',
  'HomUG-CM-I',
  'HomUG-PM-III',
]);

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseAppletConfig(): FirebaseAppletConfig | null {
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) return null;
    const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as FirebaseAppletConfig;
    if (!parsed.projectId || !parsed.apiKey) return null;
    return parsed;
  } catch {
    return null;
  }
}

const firebaseConfig = loadFirebaseAppletConfig();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface VerifiedActor {
  uid: string;
  email: string;
  role: string;
}

async function verifyFacultyOrAdminRequest(req: express.Request): Promise<{ actor?: VerifiedActor; status?: number; error?: string }> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { status: 401, error: 'Authentication required. Please sign in with an Admin or Faculty account.' };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 5000) {
    return { status: 401, error: 'Invalid authentication token.' };
  }
  if (!firebaseConfig) {
    return { status: 503, error: 'Firebase configuration is unavailable on the server.' };
  }

  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!lookupRes.ok) {
      return { status: 401, error: 'Session expired or invalid token. Please sign in again.' };
    }

    const lookupData = (await lookupRes.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const fbUser = lookupData.users?.[0];
    if (!fbUser?.localId || !fbUser?.email || !fbUser.emailVerified) {
      return { status: 403, error: 'Verified email account required for paper management.' };
    }

    if (isAuthorizedSuperAdminEmail(fbUser.email, fbUser.emailVerified)) {
      return { actor: { uid: fbUser.localId, email: fbUser.email, role: 'super_admin' } };
    }

    const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
    const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents/users/${encodeURIComponent(fbUser.localId)}`;
    const userDocRes = await fetch(docUrl, {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(8000),
    });

    if (!userDocRes.ok) {
      return { status: 403, error: 'Unable to verify Admin/Faculty permissions for this account.' };
    }

    const userDoc = (await userDocRes.json()) as {
      fields?: {
        role?: { stringValue?: string };
        accountStatus?: { stringValue?: string };
      };
    };
    const accountStatus = normalizeAccountStatus(userDoc.fields?.accountStatus?.stringValue);
    if (accountStatus !== 'active') {
      return { status: 403, error: `This account is currently ${accountStatus}.` };
    }
    const role = userDoc.fields?.role?.stringValue || 'student';
    if (!['super_admin', 'content_manager', 'faculty'].includes(role)) {
      return { status: 403, error: 'Admin or Faculty role required to upload or extract exam papers.' };
    }

    return { actor: { uid: fbUser.localId, email: fbUser.email, role } };
  } catch {
    return { status: 502, error: 'Could not verify account credentials with Firebase Authentication.' };
  }
}

interface VerifiedAuthUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName?: string;
  role: string;
  isSuperAdmin: boolean;
  isAdmin: boolean;
  accountStatus: 'active' | 'suspended' | 'blocked';
  statusReason: string;
  idToken: string;
}

function sanitizeFileUid(uid: string): string {
  return uid.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 96);
}

async function verifyAuthenticatedFirebaseUser(
  req: express.Request,
  options: { allowInactiveAccount?: boolean } = {}
): Promise<{ actor?: VerifiedAuthUser; status?: number; error?: string }> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { status: 401, error: 'Authentication required. Please sign in to continue.' };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 5000) {
    return { status: 401, error: 'Invalid authentication token.' };
  }
  if (!firebaseConfig) {
    return { status: 503, error: 'Firebase configuration is unavailable on the server.' };
  }

  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!lookupRes.ok) {
      return { status: 401, error: 'Session expired or invalid token. Please sign in again.' };
    }
    const lookupData = (await lookupRes.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        emailVerified?: boolean;
        displayName?: string;
      }>;
    };
    const fbUser = lookupData.users?.[0];
    if (!fbUser?.localId || !fbUser?.email) {
      return { status: 403, error: 'An authenticated account with a valid email is required.' };
    }

    const emailVerified = fbUser.emailVerified === true;
    if (isAuthorizedSuperAdminEmail(fbUser.email, emailVerified)) {
      return {
        actor: {
          uid: fbUser.localId,
          email: fbUser.email,
          emailVerified: true,
          displayName: fbUser.displayName,
          role: 'super_admin',
          isSuperAdmin: true,
          isAdmin: true,
          accountStatus: 'active',
          statusReason: '',
          idToken,
        },
      };
    }

    const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
    const userDocUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents/users/${encodeURIComponent(fbUser.localId)}`;
    let role = 'student';
    let accountStatus: 'active' | 'suspended' | 'blocked' = 'active';
    let statusReason = '';
    try {
      const userDocRes = await fetch(userDocUrl, {
        headers: { Authorization: `Bearer ${idToken}` },
        signal: AbortSignal.timeout(8000),
      });
      if (userDocRes.ok) {
        const userDoc = (await userDocRes.json()) as {
          fields?: {
            role?: { stringValue?: string };
            accountStatus?: { stringValue?: string };
            statusReason?: { stringValue?: string };
          };
        };
        role = userDoc.fields?.role?.stringValue || 'student';
        accountStatus = normalizeAccountStatus(userDoc.fields?.accountStatus?.stringValue);
        statusReason = userDoc.fields?.statusReason?.stringValue || '';
      }
    } catch {
      role = 'student';
      accountStatus = 'active';
    }

    if (!options.allowInactiveAccount && accountStatus !== 'active') {
      return {
        status: 403,
        error:
          accountStatus === 'blocked'
            ? `Your account has been blocked by the administrator.${statusReason ? ` Reason: ${statusReason}` : ''}`
            : `Your account is currently suspended.${statusReason ? ` Reason: ${statusReason}` : ''}`,
      };
    }

    const isSuperAdmin = accountStatus === 'active' && emailVerified && role === 'super_admin';
    const isAdmin =
      accountStatus === 'active' &&
      emailVerified &&
      (role === 'super_admin' || role === 'content_manager');
    return {
      actor: {
        uid: fbUser.localId,
        email: fbUser.email,
        emailVerified,
        displayName: fbUser.displayName,
        role,
        isSuperAdmin,
        isAdmin,
        accountStatus,
        statusReason,
        idToken,
      },
    };
  } catch {
    return { status: 502, error: 'Could not verify account credentials with Firebase Authentication.' };
  }
}

async function verifyActiveNtetCourseAccess(
  req: express.Request
): Promise<{ actor?: VerifiedAuthUser; status?: number; error?: string }> {
  const authResult = await verifyAuthenticatedFirebaseUser(req);
  if (!authResult.actor) {
    return authResult;
  }
  if (authResult.actor.isAdmin) {
    return { actor: authResult.actor };
  }
  if (!firebaseConfig) {
    return { status: 503, error: 'Firebase configuration is unavailable on the server.' };
  }

  try {
    const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
    const enrollmentId = `${authResult.actor.uid}__ntet_homoeopathy`;
    const enrollmentUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents/courseEnrollments/${encodeURIComponent(enrollmentId)}`;
    const enrollRes = await fetch(enrollmentUrl, {
      headers: { Authorization: `Bearer ${authResult.actor.idToken}` },
      signal: AbortSignal.timeout(8000),
    });

    if (enrollRes.status === 404) {
      return {
        status: 403,
        error: 'NTET Homoeopathy Course is locked. Please purchase the course and wait for admin approval.',
      };
    }
    if (!enrollRes.ok) {
      return {
        status: 403,
        error: 'Unable to verify active NTET Homoeopathy course enrollment.',
      };
    }

    const enrollDoc = (await enrollRes.json()) as {
      fields?: {
        accessStatus?: { stringValue?: string };
        expiryDate?: { timestampValue?: string; nullValue?: string | null };
      };
    };
    const accessStatus = enrollDoc.fields?.accessStatus?.stringValue || 'LOCKED';
    const expiryIso = enrollDoc.fields?.expiryDate?.timestampValue || null;

    if (accessStatus !== 'ACTIVE') {
      return {
        status: 403,
        error:
          accessStatus === 'PENDING'
            ? 'Your payment is pending admin verification. Course access will unlock after approval.'
            : 'Your NTET Homoeopathy course access is not active.',
      };
    }

    if (expiryIso) {
      const expiryMs = Date.parse(expiryIso);
      if (Number.isFinite(expiryMs) && expiryMs <= Date.now()) {
        return {
          status: 403,
          error: 'Your NTET Homoeopathy course access has expired. Please renew or contact support.',
        };
      }
    }

    return { actor: authResult.actor };
  } catch {
    return { status: 502, error: 'Could not verify NTET course enrollment status.' };
  }
}

interface ContextNotePayload {
  title: string;
  subjectName: string;
  competencyCode?: string;
  bibliography?: string;
  excerpt: string;
}

async function startServer() {
  const app = express();
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });
  app.use(express.json({ limit: '24mb' }));

  // Serve stored original PDFs cleanly in both dev and production (free local storage)
  app.use(
    '/papers',
    express.static(PAPERS_ROOT, {
      fallthrough: true,
      setHeaders: (res, filePath) => {
        if (filePath.toLowerCase().endsWith('.pdf')) {
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('X-Content-Type-Options', 'nosniff');
        }
      },
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'ayush-universe' });
  });

  // ---------------------------------------------------------------------------
  // 1. Free Local PDF Storage Upload for AIAPGET Papers (Admin/Faculty Only)
  // ---------------------------------------------------------------------------
  app.post('/api/papers/upload', async (req, res) => {
    const authCheck = await verifyFacultyOrAdminRequest(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    try {
      const { year, pdfBase64 } = req.body as { year?: number; pdfBase64?: string };
      const parsedYear = Number(year);
      if (!Number.isInteger(parsedYear) || parsedYear < 2015 || parsedYear > 2035) {
        return res.status(400).json({ error: 'Paper year must be a valid integer between 2015 and 2035.' });
      }
      if (!pdfBase64 || typeof pdfBase64 !== 'string') {
        return res.status(400).json({ error: 'PDF file payload is required.' });
      }

      const cleanedBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/i, '').trim();
      const buffer = Buffer.from(cleanedBase64, 'base64');

      if (buffer.length < 100 || buffer.length > MAX_PDF_BYTES) {
        return res.status(400).json({
          error: 'PDF size must be between 100 bytes and 15 MB.',
        });
      }

      // Verify real PDF magic header (%PDF-)
      const header = buffer.subarray(0, 5).toString('ascii');
      if (header !== '%PDF-') {
        return res.status(400).json({
          error: 'Uploaded file is not a valid PDF document (missing %PDF- signature).',
        });
      }

      const safeFileName = `aiapget-${parsedYear}-homoeopathy.pdf`;
      const targetPath = path.resolve(AIAPGET_PAPERS_DIR, safeFileName);
      if (!targetPath.startsWith(AIAPGET_PAPERS_DIR + path.sep)) {
        return res.status(400).json({ error: 'Invalid target file path.' });
      }

      fs.mkdirSync(AIAPGET_PAPERS_DIR, { recursive: true });
      fs.writeFileSync(targetPath, buffer);

      return res.json({
        pdfUrl: `/papers/aiapget/${safeFileName}`,
        fileName: safeFileName,
        sizeBytes: buffer.length,
        uploadedBy: authCheck.actor.email,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to store PDF on server.';
      return res.status(500).json({ error: message });
    }
  });

  // ---------------------------------------------------------------------------
  // 1B. Free Local PDF Storage Upload & Delete for BHMS University Exam PYQs
  //     Completely separate from AIAPGET PYQs; preserves exact original PDFs.
  // ---------------------------------------------------------------------------
  const slugifyPathPart = (raw: string, fallback: string, maxLen = 48): string => {
    const cleaned = String(raw || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, maxLen);
    return cleaned || fallback;
  };

  app.post('/api/university-pyqs/upload', async (req, res) => {
    const authCheck = await verifyFacultyOrAdminRequest(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    try {
      const { profYear, universityName, examYear, subjectCode, originalFileName, pdfBase64 } = req.body as {
        profYear?: string;
        universityName?: string;
        examYear?: number;
        subjectCode?: string;
        originalFileName?: string;
        pdfBase64?: string;
      };

      const validProfYears = new Set(['first_prof', 'second_prof', 'third_prof', 'final_prof']);
      if (!profYear || !validProfYears.has(profYear)) {
        return res.status(400).json({ error: 'Valid BHMS Professional Year is required.' });
      }

      const parsedYear = Number(examYear);
      if (!Number.isInteger(parsedYear) || parsedYear < 1990 || parsedYear > 2035) {
        return res.status(400).json({ error: 'Examination year must be a valid integer between 1990 and 2035.' });
      }

      if (!universityName || typeof universityName !== 'string' || universityName.trim().length < 2) {
        return res.status(400).json({ error: 'University name is required.' });
      }

      if (!pdfBase64 || typeof pdfBase64 !== 'string') {
        return res.status(400).json({ error: 'PDF file payload is required.' });
      }

      const cleanedBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/i, '').trim();
      const buffer = Buffer.from(cleanedBase64, 'base64');

      if (buffer.length < 100 || buffer.length > MAX_PDF_BYTES) {
        return res.status(400).json({
          error: 'PDF size must be between 100 bytes and 15 MB.',
        });
      }

      // Strictly verify genuine PDF binary header without modifying content
      const header = buffer.subarray(0, 5).toString('ascii');
      if (header !== '%PDF-') {
        return res.status(400).json({
          error: 'Uploaded file is not a valid PDF document (missing %PDF- signature).',
        });
      }

      const uniSlug = slugifyPathPart(universityName, 'university', 42);
      const subjSlug = slugifyPathPart(subjectCode || 'subject', 'subject', 30);
      const baseName = slugifyPathPart(
        (originalFileName || 'question-paper').replace(/\.pdf$/i, ''),
        `${subjSlug}-${parsedYear}`,
        48
      );
      const uniqueSuffix = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const safeFileName = `${baseName}-${uniqueSuffix}.pdf`;

      const targetDir = path.resolve(UNIVERSITY_PAPERS_DIR, profYear, uniSlug, String(parsedYear));
      const targetPath = path.resolve(targetDir, safeFileName);
      if (!targetPath.startsWith(UNIVERSITY_PAPERS_DIR + path.sep)) {
        return res.status(400).json({ error: 'Invalid target storage path.' });
      }

      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(targetPath, buffer);

      const safeDownloadName =
        typeof originalFileName === 'string' && originalFileName.trim().length > 0
          ? path.basename(originalFileName.trim()).slice(0, 180)
          : safeFileName;

      return res.json({
        pdfUrl: `/papers/university/${profYear}/${uniSlug}/${parsedYear}/${safeFileName}`,
        fileName: safeDownloadName.toLowerCase().endsWith('.pdf') ? safeDownloadName : `${safeDownloadName}.pdf`,
        storedFileName: safeFileName,
        sizeBytes: buffer.length,
        uploadedBy: authCheck.actor.email,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to store university question paper PDF.';
      return res.status(500).json({ error: message });
    }
  });

  app.delete('/api/university-pyqs/file', async (req, res) => {
    const authCheck = await verifyFacultyOrAdminRequest(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!['super_admin', 'content_manager'].includes(authCheck.actor.role)) {
      return res.status(403).json({ error: 'Administrator role required to delete stored PDF files.' });
    }

    try {
      const { pdfUrl } = req.body as { pdfUrl?: string };
      if (!pdfUrl || typeof pdfUrl !== 'string' || !pdfUrl.startsWith('/papers/university/')) {
        return res.json({ deleted: false, reason: 'Not a local university PDF path.' });
      }

      const relPath = pdfUrl.slice('/papers/university/'.length);
      const resolvedPath = path.resolve(UNIVERSITY_PAPERS_DIR, relPath);
      if (!resolvedPath.startsWith(UNIVERSITY_PAPERS_DIR + path.sep)) {
        return res.status(400).json({ error: 'Invalid PDF file path.' });
      }

      if (fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile()) {
        fs.unlinkSync(resolvedPath);
        return res.json({ deleted: true });
      }
      return res.json({ deleted: false, reason: 'File already removed.' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to remove PDF file.';
      return res.status(500).json({ error: message });
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Verify Official Paper Source Link (Allowlisted Academic/Gov Domains Only)
  // ---------------------------------------------------------------------------
  app.post('/api/papers/verify-url', async (req, res) => {
    const authCheck = await verifyFacultyOrAdminRequest(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    try {
      const { url } = req.body as { url?: string };
      if (!url || typeof url !== 'string' || url.length > 500) {
        return res.status(400).json({ error: 'Please provide a valid HTTPS paper URL (up to 500 characters).' });
      }

      let parsed: URL;
      try {
        parsed = new URL(url.trim());
      } catch {
        return res.status(400).json({ error: 'Malformed URL.' });
      }

      if (parsed.protocol !== 'https:') {
        return res.status(400).json({ error: 'Only HTTPS official portal links are allowed.' });
      }

      const hostname = parsed.hostname.toLowerCase();
      if (!ALLOWED_PAPER_HOSTS.has(hostname)) {
        return res.status(400).json({
          error: `Domain "${hostname}" is not on the allowlist of official NTA/NDLI/NCH/AYUSH portals (${Array.from(ALLOWED_PAPER_HOSTS).join(', ')}).`,
        });
      }

      const fetchRes = await fetch(parsed.toString(), {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; AYUSH-Universe-Verifier/1.0)',
          Accept: 'application/pdf,text/html;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(8000),
      });

      const contentType = (fetchRes.headers.get('content-type') || '').toLowerCase();
      const status = fetchRes.status;

      if (status === 200 && contentType.includes('application/pdf')) {
        return res.json({
          status: 'accessible_pdf',
          httpStatus: status,
          contentType,
          message: 'Verified: Direct open PDF accessible at this link.',
        });
      }

      const snippet = (await fetchRes.text()).slice(0, 4000).toLowerCase();
      const hasCaptchaOrLogin =
        status === 401 ||
        status === 403 ||
        snippet.includes('captcha') ||
        snippet.includes('login') ||
        snippet.includes('sign in');

      if (hasCaptchaOrLogin) {
        return res.json({
          status: 'auth_or_captcha_gated',
          httpStatus: status,
          contentType,
          message: `Portal returned HTTP ${status} with login/CAPTCHA verification. Download the PDF manually in your browser and upload it below.`,
        });
      }

      return res.json({
        status: status >= 200 && status < 400 ? 'html_portal_page' : 'unreachable',
        httpStatus: status,
        contentType,
        message: `Link returned HTTP ${status} (${contentType || 'unknown type'}). Not a direct PDF file—open it in browser to download the PDF, then upload it here.`,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to reach official link.';
      return res.json({
        status: 'unreachable',
        httpStatus: 0,
        contentType: '',
        message: `Verification could not complete: ${message}`,
      });
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Extract Verbatim MCQs & 4 Options from Uploaded AIAPGET PDF (Admin/Faculty)
  // ---------------------------------------------------------------------------
  app.post('/api/ai/extract-pyq-pdf', async (req, res) => {
    const authCheck = await verifyFacultyOrAdminRequest(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    try {
      const { year, pdfUrl, pdfBase64, rawText, startQuestion, endQuestion } = req.body as {
        year?: number;
        pdfUrl?: string;
        pdfBase64?: string;
        rawText?: string;
        startQuestion?: number;
        endQuestion?: number;
      };

      const parsedYear = Number(year);
      if (!Number.isInteger(parsedYear) || parsedYear < 2015 || parsedYear > 2035) {
        return res.status(400).json({ error: 'Valid paper year (2015–2035) is required.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to enable PDF question extraction.',
        });
      }

      let pdfDataBase64: string | null = null;

      if (pdfUrl && typeof pdfUrl === 'string' && pdfUrl.startsWith('/papers/aiapget/')) {
        const fileName = path.basename(pdfUrl);
        if (!/^aiapget-\d{4}-homoeopathy\.pdf$/.test(fileName)) {
          return res.status(400).json({ error: 'Invalid stored PDF filename.' });
        }
        const resolvedPath = path.resolve(AIAPGET_PAPERS_DIR, fileName);
        if (!resolvedPath.startsWith(AIAPGET_PAPERS_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
          return res.status(404).json({ error: 'Uploaded PDF file was not found on server storage.' });
        }
        pdfDataBase64 = fs.readFileSync(resolvedPath).toString('base64');
      } else if (pdfBase64 && typeof pdfBase64 === 'string') {
        const cleaned = pdfBase64.replace(/^data:application\/pdf;base64,/i, '').trim();
        const buf = Buffer.from(cleaned, 'base64');
        if (buf.length < 100 || buf.length > MAX_PDF_BYTES || buf.subarray(0, 5).toString('ascii') !== '%PDF-') {
          return res.status(400).json({ error: 'Invalid PDF data provided.' });
        }
        pdfDataBase64 = cleaned;
      }

      const safeRawText = typeof rawText === 'string' ? rawText.trim().slice(0, 140000) : '';
      if (!pdfDataBase64 && safeRawText.length < 30) {
        return res.status(400).json({
          error: 'Provide an uploaded PDF or paste at least 30 characters of official question paper text.',
        });
      }

      const qStart = Math.max(1, Math.min(200, Number(startQuestion) || 1));
      const qEnd = Math.max(qStart, Math.min(200, Number(endQuestion) || qStart + 29));

      const extractionInstruction = `You are a strict verbatim academic document extractor for NTA AIAPGET Homoeopathy previous year question papers.

NON-NEGOTIABLE INTEGRITY RULES:
1. Extract ONLY real questions visibly present in the supplied PDF/text between question numbers ${qStart} and ${qEnd}.
2. NEVER invent, paraphrase, fabricate, or complete missing questions or missing options. If fewer questions exist in the document, return only those actually present.
3. Every extracted question MUST include all four options [Option A, Option B, Option C, Option D] exactly as printed.
4. CRITICAL ANSWER KEY RULE: Do NOT guess or solve the answer! Set "answerKeyPrinted": true and "detectedAnswerIndex": 0..3 ONLY IF an official answer key / marked correct answer is explicitly printed in the uploaded document itself. Otherwise ALWAYS set "answerKeyPrinted": false and "detectedAnswerIndex": -1.
5. Classify each question into the closest BHMS/AIAPGET subjectCode from this exact list:
   HomUG-HMM-I, HomUG-HMM-II, HomUG-HMM-III, HomUG-HMM-IV, HomUG-OM-I, HomUG-OM-II, HomUG-OM-III, HomUG-OM-IV, HomUG-R-II, HomUG-PM-III, HomUG-HP, HomUG-CM-I, HomUG-SUR, HomUG-OG, HomUG-PAT, HomUG-AN, HomUG-PHY, HomUG-FMT.
6. Keep prompt and options clean (strip leading "1.", "(A)", "(1)" prefixes from options).`;

      const contents = pdfDataBase64
        ? [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: pdfDataBase64,
              },
            },
            {
              text: `Extract AIAPGET ${parsedYear} Homoeopathy MCQs from Question ${qStart} to Question ${qEnd} strictly verbatim from this PDF. Do not invent any question or guess any unprinted answer key.`,
            },
          ]
        : `Extract AIAPGET ${parsedYear} Homoeopathy MCQs from Question ${qStart} to Question ${qEnd} strictly verbatim from the following paper text:\n\n${safeRawText}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: extractionInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              documentLooksLikeHomoeopathyPaper: { type: Type.BOOLEAN },
              detectedExamTitle: { type: Type.STRING },
              verificationWarning: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionNumber: { type: Type.INTEGER },
                    prompt: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    subjectCode: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    answerKeyPrinted: { type: Type.BOOLEAN },
                    detectedAnswerIndex: { type: Type.INTEGER },
                    keyEvidence: { type: Type.STRING },
                  },
                  required: [
                    'questionNumber',
                    'prompt',
                    'options',
                    'subjectCode',
                    'topic',
                    'answerKeyPrinted',
                    'detectedAnswerIndex',
                  ],
                },
              },
            },
            required: ['documentLooksLikeHomoeopathyPaper', 'detectedExamTitle', 'questions'],
          },
        },
      });

      const rawJson = response.text?.trim();
      if (!rawJson) {
        return res.status(502).json({ error: 'Extractor returned an empty response. Try extracting a smaller range (e.g. 25 questions at a time).' });
      }

      const parsed = JSON.parse(rawJson) as {
        documentLooksLikeHomoeopathyPaper?: boolean;
        detectedExamTitle?: string;
        verificationWarning?: string;
        questions?: Array<{
          questionNumber?: number;
          prompt?: string;
          options?: string[];
          subjectCode?: string;
          topic?: string;
          answerKeyPrinted?: boolean;
          detectedAnswerIndex?: number;
          keyEvidence?: string;
        }>;
      };

      const sanitizedQuestions = (Array.isArray(parsed.questions) ? parsed.questions : [])
        .filter((q) => typeof q.prompt === 'string' && q.prompt.trim().length >= 5 && Array.isArray(q.options) && q.options.length === 4)
        .slice(0, 60)
        .map((q, idx) => {
          const subjectCode = VALID_SUBJECT_CODES.has(String(q.subjectCode || ''))
            ? String(q.subjectCode)
            : 'HomUG-HMM-I';
          const answerPrinted = Boolean(q.answerKeyPrinted);
          const rawIdx = Number(q.detectedAnswerIndex);
          const safeAnswerIdx = answerPrinted && Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx <= 3 ? rawIdx : -1;
          return {
            questionNumber: Number(q.questionNumber) || qStart + idx,
            prompt: String(q.prompt || '').trim().slice(0, 1950),
            options: (q.options || []).slice(0, 4).map((o) => String(o || '').trim().slice(0, 480)),
            subjectCode,
            topic: String(q.topic || `AIAPGET ${parsedYear} Q${Number(q.questionNumber) || qStart + idx}`).trim().slice(0, 180),
            answerKeyPrinted: answerPrinted && safeAnswerIdx >= 0,
            detectedAnswerIndex: safeAnswerIdx,
            keyEvidence: String(q.keyEvidence || '').trim().slice(0, 280),
          };
        });

      return res.json({
        documentLooksLikeHomoeopathyPaper: Boolean(parsed.documentLooksLikeHomoeopathyPaper),
        detectedExamTitle: String(parsed.detectedExamTitle || `AIAPGET ${parsedYear} Homoeopathy`).slice(0, 160),
        verificationWarning: String(parsed.verificationWarning || '').slice(0, 400),
        questions: sanitizedQuestions,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error while extracting questions from PDF.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Grounded Academic AI Study Assistant
  // ---------------------------------------------------------------------------
  app.post('/api/ai/study-assistant', async (req, res) => {
    try {
      const { question, subjectName, profYear, contextNotes } = req.body as {
        question?: string;
        subjectName?: string;
        profYear?: string;
        contextNotes?: ContextNotePayload[];
      };

      if (!question || typeof question !== 'string' || question.trim().length < 3) {
        return res.status(400).json({ error: 'Please enter a clear academic study question (at least 3 characters).' });
      }
      if (question.length > 1500) {
        return res.status(400).json({ error: 'Question exceeds maximum allowed length (1500 characters).' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets to enable the AI Study Assistant.',
        });
      }

      const safeNotes: ContextNotePayload[] = Array.isArray(contextNotes)
        ? contextNotes.slice(0, 6).map((n) => ({
            title: String(n.title || '').slice(0, 180),
            subjectName: String(n.subjectName || '').slice(0, 120),
            competencyCode: String(n.competencyCode || '').slice(0, 60),
            bibliography: String(n.bibliography || '').slice(0, 300),
            excerpt: String(n.excerpt || '').slice(0, 1800),
          }))
        : [];

      const contextBlock =
        safeNotes.length > 0
          ? safeNotes
              .map(
                (n, idx) =>
                  `[Academy Note ${idx + 1}] Title: ${n.title} | Subject: ${n.subjectName} | Competency: ${n.competencyCode || 'General'} | Reference: ${n.bibliography || 'Standard BHMS Reference'}\nExcerpt: ${n.excerpt}`
              )
              .join('\n\n')
          : 'No specific published academy note excerpts matched this query. Answer using established BHMS / NCH CBDC standard textbook principles only, and explicitly note that no matching academy note was attached.';

      const systemInstruction = `You are the AYUSH Universe Academic Study Assistant for BHMS (Homoeopathy) students and AIAPGET Homoeopathy aspirants.

STRICT ACADEMIC & MEDICAL SAFEGUARDS:
1. Prioritize the provided AYUSH Universe approved study notes above all else. When you draw from them, explicitly cite the Note Title and Competency Code (e.g., [Academy Note: ...]).
2. Never invent official NCH CBDC competency codes, fake AIAPGET previous year question numbers, or fabricated textbook page numbers.
3. Never give real-world patient diagnosis, clinical prescriptions, or dosage advice for an individual patient. If asked for medical treatment advice, clearly decline and state this platform is strictly for academic examination preparation.
4. Do not present unverified claims as established medical fact. Distinguish classical homoeopathic textual sources (e.g., Hahnemann's Organon 5th/6th ed., Boericke, Allen's Keynotes, Kent) from modern biomedical anatomy/physiology/pathology standards.
5. Structure your response cleanly using concise markdown headings:
   - **Direct Academic Answer**
   - **Curriculum & Exam Relevance**
   - **High-Yield Revision Points**
   - **Referenced Sources**
Keep the tone scholarly, concise, and clear (around 220–400 words).`;

      const userPrompt = `Student Context:
- Academic Track / Year: ${profYear || 'BHMS / AIAPGET'}
- Focused Subject: ${subjectName || 'All BHMS Subjects'}

Approved AYUSH Universe Note Excerpts:
${contextBlock}

Student Question:
${question.trim()}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res.status(502).json({ error: 'The study assistant returned an empty response. Please try again.' });
      }

      return res.json({
        answer,
        model: 'gemini-4-hydrogen',
        groundedNotes: safeNotes.map((n) => ({
          title: n.title,
          competencyCode: n.competencyCode || '',
          subjectName: n.subjectName,
        })),
        disclaimer:
          'AI-assisted study explanation grounded in AYUSH Universe materials. Always verify against faculty-approved academy notes and prescribed NCH/BHMS textbooks. Not for clinical patient management.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error while querying the study assistant.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  // Floating AYUSH UNIVERSE Assistant endpoint (Website guide & student support)
  app.post('/api/ai/site-assistant', async (req, res) => {
    try {
      interface SiteChatTurn {
        role?: string;
        text?: string;
      }

      const {
        message,
        history,
        activeView,
        isLoggedIn,
      } = req.body as {
        message?: string;
        history?: SiteChatTurn[];
        activeView?: string;
        isLoggedIn?: boolean;
      };

      if (!message || typeof message !== 'string' || message.trim().length < 1) {
        return res.status(400).json({ error: 'Please enter a message to ask the assistant.' });
      }
      if (message.length > 1000) {
        return res.status(400).json({ error: 'Message exceeds the 1000-character limit.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'The AI assistant is temporarily unavailable because GEMINI_API_KEY is not configured. Please use Contact Us for direct help.',
        });
      }

      const VALID_SUGGESTED_VIEWS = new Set([
        '',
        'home',
        'dashboard',
        'cbdc',
        'notes',
        'mcq',
        'university-pyqs',
        'aiapget-pyq',
        'tests',
        'aiapget',
        'clinical-cases',
        'practical-viva',
        'revision',
        'ai-assistant',
        'founder',
        'about',
        'contact',
      ]);

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-8)
            .filter((turn) => turn && typeof turn.text === 'string' && turn.text.trim().length > 0)
            .map((turn) => ({
              role: turn.role === 'assistant' ? 'Assistant' : 'User',
              text: turn.text!.trim().slice(0, 500),
            }))
        : [];

      const conversationTranscript =
        safeHistory.length > 0
          ? safeHistory.map((t) => `${t.role}: ${t.text}`).join('\n')
          : 'No prior messages.';

      const systemInstruction = `You are "AYUSH UNIVERSE Assistant", the helpful, polite floating guide for the AYUSH UNIVERSE educational website founded by Dr. Harshika Singh | BHMS | MD (Hom.).

GROUNDED WEBSITE FACTS (use ONLY these verified platform details):
- Courses & Curriculum (view: "cbdc"): BHMS is currently active with the complete NCH Competency Based Dynamic Curriculum (CBDC) covering 1st, 2nd, 3rd, and 4th Professional Years. BAMS, BUMS, BSMS, and BNYS are scheduled for upcoming expansion.
- Previous Year Question Papers (two strictly separate sections):
  1. University Examination PYQs (view: "university-pyqs"): Year-wise BHMS professional university question papers and model answers.
  2. AIAPGET PYQs (view: "aiapget-pyq"): Year-wise AIAPGET Homoeopathy previous year papers (2019–2025) supporting both Practice Mode and Full-Length NTA-style Computer Based Test (CBT) Exam Mode (+4 / -1 marking, 120 minutes).
- Mock Tests (view: "tests"): Timed NTA-style mock test series with question palette, review marking, instant scorecard, accuracy tracking, and review solutions.
- Notes & Study Materials (view: "notes"): Structured subject-wise digital notes and concise exam-oriented revision sheets.
- Competitive Exam Preparation (view: "aiapget"): Dedicated AIAPGET Homoeopathy preparation hub with exam strategy, high-yield practice, and CBT tests.
- Other Academic Tools: MCQ Practice Bank ("mcq"), Clinical Cases & Repertory ("clinical-cases"), Practical / OSPE / Viva ("practical-viva"), Revision Centre ("revision"), and in-depth Academic Study Assistant ("ai-assistant").
- Founder (view: "founder"): Dr. Harshika Singh | BHMS | MD (Hom.), Founder & Creator of AYUSH UNIVERSE (website: drharshika.in).
- Login & Dashboard (view: "dashboard"): Students can sign in using Google via the "Login / Sign Up" button in the top navigation bar to save mock test scores, bookmarks, and study progress.
- Contact & Support (view: "contact"): Users can reach out directly via the Contact Us page or Dr. Harshika Singh's official WhatsApp/social links.

STRICT HONESTY & SAFETY RULES:
1. Keep replies warm, clear, and concise (2 to 4 short sentences or a compact bullet list).
2. NEVER invent exam dates, admission cutoffs, official NCH notices, clinical prescriptions, or unverified facts.
3. NEVER provide patient diagnosis or medical treatment advice; clarify that AYUSH UNIVERSE is strictly an educational platform.
4. If you do not know the answer, or if the user asks for account/technical support, partnerships, or information not listed above, honestly say you do not have that exact detail and guide them to the Contact Us page (set suggestedView to "contact" and suggestedLabel to "Contact Us").
5. Only set suggestedView to one of: "", "home", "dashboard", "cbdc", "notes", "mcq", "university-pyqs", "aiapget-pyq", "tests", "aiapget", "clinical-cases", "practical-viva", "revision", "ai-assistant", "founder", "about", "contact".`;

      const userPrompt = `Current Page View: ${String(activeView || 'home').slice(0, 40)}
User Signed In: ${isLoggedIn ? 'Yes' : 'No'}

Recent Conversation:
${conversationTranscript}

Latest User Message:
${message.trim()}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Helpful, honest, concise reply from AYUSH UNIVERSE Assistant.',
              },
              suggestedView: {
                type: Type.STRING,
                description:
                  'Optional single page view key to help the user navigate directly, or empty string if none applies.',
              },
              suggestedLabel: {
                type: Type.STRING,
                description:
                  'Short 2-4 word button label for suggestedView (e.g., "Explore Curriculum", "Open AIAPGET PYQs", "Contact Us").',
              },
            },
            required: ['reply'],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
      }

      let parsed: { reply?: string; suggestedView?: string; suggestedLabel?: string };
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = { reply: rawText };
      }

      const reply = typeof parsed.reply === 'string' && parsed.reply.trim()
        ? parsed.reply.trim()
        : 'I could not formulate a response right now. Please try rephrasing or visit Contact Us.';

      const rawView = typeof parsed.suggestedView === 'string' ? parsed.suggestedView.trim() : '';
      const suggestedView = VALID_SUGGESTED_VIEWS.has(rawView) ? rawView : '';
      const suggestedLabel =
        suggestedView && typeof parsed.suggestedLabel === 'string' && parsed.suggestedLabel.trim()
          ? parsed.suggestedLabel.trim().slice(0, 40)
          : '';

      return res.json({
        reply,
        suggestedView,
        suggestedLabel,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error while contacting AYUSH UNIVERSE Assistant.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  // ------------------------------------------------------------------
  // NTET Homoeopathy: Admin-Only Question Paper Extraction (PDF / DOCX / Text)
  // NEVER saves uploaded files to disk or serves them to students.
  // ------------------------------------------------------------------
  app.post('/api/ntet/extract-paper', async (req, res) => {
    try {
      const authCheck = await verifyFacultyOrAdminRequest(req);
      if (!authCheck.actor) {
        return res.status(authCheck.status || 401).json({ error: authCheck.error || 'Unauthorized' });
      }
      if (!['super_admin', 'content_manager'].includes(authCheck.actor.role)) {
        return res.status(403).json({ error: 'Only NTET Administrators may upload and extract question papers.' });
      }

      const { fileName, fileType, fileBase64, rawText } = req.body ?? {};
      const safeName = typeof fileName === 'string' ? fileName.trim().slice(0, 180) : 'uploaded-paper';
      const safeType =
        fileType === 'pdf' || fileType === 'docx' || fileType === 'text' ? fileType : 'text';

      let extractedPlainText = typeof rawText === 'string' ? rawText.trim() : '';
      let pdfBase64Clean = '';

      if (safeType === 'docx') {
        if (typeof fileBase64 !== 'string' || !fileBase64.trim()) {
          return res.status(400).json({ error: 'Missing DOCX file payload.' });
        }
        const cleaned = fileBase64.replace(/^data:[^;]+;base64,/i, '').trim();
        const buffer = Buffer.from(cleaned, 'base64');
        if (buffer.byteLength === 0 || buffer.byteLength > MAX_PDF_BYTES) {
          return res.status(400).json({ error: 'DOCX file must be between 1 byte and 15 MB.' });
        }
        const docxResult = await mammoth.extractRawText({ buffer });
        extractedPlainText = (docxResult.value || '').trim();
        if (!extractedPlainText) {
          return res.status(422).json({ error: 'Could not read any text from the uploaded DOCX file.' });
        }
      } else if (safeType === 'pdf') {
        if (typeof fileBase64 !== 'string' || !fileBase64.trim()) {
          return res.status(400).json({ error: 'Missing PDF file payload.' });
        }
        const cleaned = fileBase64.replace(/^data:application\/pdf;base64,/i, '').trim();
        const buffer = Buffer.from(cleaned, 'base64');
        if (buffer.byteLength === 0 || buffer.byteLength > MAX_PDF_BYTES) {
          return res.status(400).json({ error: 'PDF file must be between 1 byte and 15 MB.' });
        }
        if (buffer.subarray(0, 4).toString('ascii') !== '%PDF') {
          return res.status(400).json({ error: 'Uploaded file is not a valid PDF document.' });
        }
        pdfBase64Clean = cleaned;
      } else if (!extractedPlainText) {
        return res.status(400).json({ error: 'Please upload a PDF/DOCX file or paste question text.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Server-side paper extraction is temporarily unavailable. You may paste formatted MCQ text in the Admin Panel instead.',
        });
      }
      const systemInstruction = `You are a strict academic exam parser for the NTET Homoeopathy (National Teachers Eligibility Test) CBT platform.
Extract EVERY multiple-choice question verbatim from the provided document into structured JSON.
STRICT INTEGRITY RULES:
1. Preserve the EXACT original wording of every question stem, match list, assertion/reason, and all four options (A, B, C, D). Do NOT paraphrase, invent, or generate dummy questions.
2. If an answer key or answer line is explicitly present in the document, map it to correctIndex (0=A, 1=B, 2=C, 3=D).
3. If an answer is NOT explicitly printed in the document, set correctIndex to -1 so the admin must manually verify it. NEVER guess an answer key.
4. Preserve printed explanations verbatim when present; otherwise leave explanation as an empty string "".
5. Infer the subject/domain label from section headings or standard NTET domains (Teaching & Training Methods, Communication, Classroom Management, Assessment Methods, Educational Technologies, Educational Psychology, Andragogy in Education, Learning and Pedagogy, Educational Policies).
6. Skip non-MCQ cover pages, forewords, tables of contents, or advertisements. Do not emit duplicate questions.`;

      const contents: Array<Record<string, unknown>> = [];
      if (pdfBase64Clean) {
        contents.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: pdfBase64Clean,
          },
        });
        contents.push({
          text: `Extract all MCQs verbatim from "${safeName}" following the JSON schema. Return every complete 4-option MCQ with exact wording.`,
        });
      } else {
        contents.push({
          text: `Document: ${safeName}\n\nExtract all MCQs verbatim from the following text:\n\n${extractedPlainText.slice(0, 120000)}`,
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: contents as never,
        config: {
          systemInstruction,
          temperature: 0.1,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionNumber: { type: Type.INTEGER },
                    subject: { type: Type.STRING },
                    prompt: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                  },
                  required: ['questionNumber', 'subject', 'prompt', 'options', 'correctIndex', 'explanation'],
                },
              },
              notes: { type: Type.STRING },
            },
            required: ['questions'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}') as {
        questions?: Array<{
          questionNumber?: number;
          subject?: string;
          prompt?: string;
          options?: string[];
          correctIndex?: number;
          explanation?: string;
        }>;
        notes?: string;
      };

      const rawList = Array.isArray(parsed.questions) ? parsed.questions : [];
      const seenStems = new Set<string>();
      const cleanedQuestions: Array<{
        id: string;
        questionNumber: number;
        subject: string;
        prompt: string;
        options: [string, string, string, string];
        correctIndex: number;
        explanation: string;
        verified: boolean;
      }> = [];

      let duplicatesRemoved = 0;

      for (const item of rawList) {
        const prompt = typeof item.prompt === 'string' ? item.prompt.trim() : '';
        if (!prompt) continue;
        const normKey = prompt.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
        if (seenStems.has(normKey)) {
          duplicatesRemoved += 1;
          continue;
        }
        seenStems.add(normKey);

        const opts = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()) : [];
        const paddedOpts: [string, string, string, string] = [
          opts[0] || '',
          opts[1] || '',
          opts[2] || '',
          opts[3] || '',
        ];
        const rawIdx = typeof item.correctIndex === 'number' ? Math.trunc(item.correctIndex) : -1;
        const correctIndex = rawIdx >= 0 && rawIdx <= 3 ? rawIdx : -1;
        const nextNum = cleanedQuestions.length + 1;

        cleanedQuestions.push({
          id: `ntet_ext_${Date.now()}_${String(nextNum).padStart(3, '0')}`,
          questionNumber: nextNum,
          subject:
            typeof item.subject === 'string' && item.subject.trim()
              ? item.subject.trim().slice(0, 120)
              : 'Teaching & Training Methods',
          prompt: prompt.slice(0, 3000),
          options: paddedOpts,
          correctIndex,
          explanation: typeof item.explanation === 'string' ? item.explanation.trim().slice(0, 3000) : '',
          // Strictly unverified until admin reviews and confirms every question & answer key
          verified: false,
        });
      }

      return res.json({
        questions: cleanedQuestions,
        duplicatesRemoved,
        notes: typeof parsed.notes === 'string' ? parsed.notes : '',
        rawPreviewChars: extractedPlainText.length,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error during NTET question extraction.';
      return res.status(500).json({ error: message });
    }
  });

  // ------------------------------------------------------------------
  // NTET Homoeopathy Freemium Test Series Locking:
  // - 1 complete Original PYQ (ntet_2024_original_paper) + 1 complete
  //   Mock Test (ntet_mock_test_1) are FREE – Open Access for everyone.
  // - All remaining PYQs, Mock Tests, questions, answer keys & explanations
  //   require verified ACTIVE enrollment (admin-approved) or Admin role.
  // - Payment screenshots remain private (owner + admin only).
  // ------------------------------------------------------------------
  const FREE_NTET_TEST_IDS = new Set([
    'ntet_2024_original_paper',
    'ntet_mock_test_1',
  ]);

  interface NtetLockOverride {
    isFree?: boolean;
    status?: string;
    deleted?: boolean;
  }

  async function fetchFirestoreNtetLockOverrides(
    idToken?: string
  ): Promise<Map<string, NtetLockOverride>> {
    const overrides = new Map<string, NtetLockOverride>();
    if (!firebaseConfig) return overrides;
    try {
      const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
      const runQueryUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents:runQuery?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (idToken) headers.Authorization = `Bearer ${idToken}`;

      const structuredQuery = idToken
        ? {
            from: [{ collectionId: 'ntetTests' }],
            limit: 120,
          }
        : {
            from: [{ collectionId: 'ntetTests' }],
            where: {
              fieldFilter: {
                field: { fieldPath: 'status' },
                op: 'IN',
                value: {
                  arrayValue: {
                    values: [{ stringValue: 'published' }, { stringValue: 'upcoming' }],
                  },
                },
              },
            },
            limit: 120,
          };

      const res = await fetch(runQueryUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({ structuredQuery }),
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) return overrides;
      const rows = (await res.json()) as Array<{
        document?: {
          name?: string;
          fields?: {
            isFree?: { booleanValue?: boolean };
            status?: { stringValue?: string };
            deleted?: { booleanValue?: boolean };
          };
        };
      }>;
      for (const row of rows) {
        const docName = row.document?.name;
        if (!docName) continue;
        const id = docName.split('/').pop() || '';
        if (!id) continue;
        const fields = row.document?.fields || {};
        overrides.set(id, {
          isFree: typeof fields.isFree?.booleanValue === 'boolean' ? fields.isFree.booleanValue : undefined,
          status: typeof fields.status?.stringValue === 'string' ? fields.status.stringValue : undefined,
          deleted: fields.deleted?.booleanValue === true,
        });
      }
    } catch {
      // Fall back safely to built-in default locks if Firestore REST is unreachable
    }
    return overrides;
  }

  async function resolveEffectiveNtetTestState(
    testId: string,
    idToken?: string
  ): Promise<{ isFree: boolean; deleted: boolean; statusOverride?: string }> {
    const defaultFree = FREE_NTET_TEST_IDS.has(testId);
    if (!firebaseConfig) {
      return { isFree: defaultFree, deleted: false };
    }
    try {
      const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
      const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}/databases/${encodeURIComponent(dbId)}/documents/ntetTests/${encodeURIComponent(testId)}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
      const headers: Record<string, string> = {};
      if (idToken) headers.Authorization = `Bearer ${idToken}`;
      const docRes = await fetch(docUrl, {
        headers,
        signal: AbortSignal.timeout(4000),
      });
      if (!docRes.ok) {
        return { isFree: defaultFree, deleted: false };
      }
      const data = (await docRes.json()) as {
        fields?: {
          isFree?: { booleanValue?: boolean };
          status?: { stringValue?: string };
          deleted?: { booleanValue?: boolean };
        };
      };
      const fields = data.fields || {};
      return {
        isFree:
          typeof fields.isFree?.booleanValue === 'boolean'
            ? fields.isFree.booleanValue
            : defaultFree,
        deleted: fields.deleted?.booleanValue === true,
        statusOverride:
          typeof fields.status?.stringValue === 'string' ? fields.status.stringValue : undefined,
      };
    } catch {
      return { isFree: defaultFree, deleted: false };
    }
  }

  app.get('/api/ntet/public-overview', async (_req, res) => {
    const overrides = await fetchFirestoreNtetLockOverrides();
    const modules = NTET_SEED_TESTS.filter((t) => {
      const ov = overrides.get(t.id);
      if (ov?.deleted) return false;
      const effectiveStatus = ov?.status || t.status;
      return effectiveStatus === 'published';
    }).map((t) => {
      const ov = overrides.get(t.id);
      const isFree = typeof ov?.isFree === 'boolean' ? ov.isFree : FREE_NTET_TEST_IDS.has(t.id);
      return {
        id: t.id,
        title: t.title,
        category: t.category,
        examYear: t.examYear,
        totalQuestions: t.totalQuestions,
        totalMarks: t.totalMarks,
        durationMins: t.durationMins,
        status: ov?.status || t.status,
        isFree,
      };
    });
    const pyqCount = modules.filter((m) => m.category === 'previous_year').length;
    const mockCount = modules.filter((m) => m.category !== 'previous_year').length;
    const totalQuestions = modules.reduce((acc, m) => acc + m.totalQuestions, 0);
    return res.json({
      courseId: 'ntet_homoeopathy',
      totalTests: modules.length,
      pyqCount,
      mockCount,
      totalQuestions,
      modules,
    });
  });

  // Returns NTET catalog METADATA ONLY (zero questions, options, answer keys, or explanations)
  // so every student can see both FREE – Open Access papers and Locked Test Series papers.
  app.get('/api/ntet/tests', async (req, res) => {
    let isAdminCaller = false;
    let adminToken: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      const authCheck = await verifyAuthenticatedFirebaseUser(req);
      isAdminCaller = Boolean(authCheck.actor?.isAdmin);
      if (isAdminCaller) {
        adminToken = authCheck.actor?.idToken;
      }
    }
    const overrides = await fetchFirestoreNtetLockOverrides(adminToken);
    res.setHeader('Cache-Control', 'private, no-store');
    const catalog = NTET_SEED_TESTS.filter((t) => {
      const ov = overrides.get(t.id);
      if (ov?.deleted) return false;
      const effectiveStatus = ov?.status || t.status;
      return isAdminCaller ? true : effectiveStatus === 'published' || effectiveStatus === 'upcoming';
    }).map(({ questions: _q, ...meta }) => {
      const ov = overrides.get(meta.id);
      const isFree = typeof ov?.isFree === 'boolean' ? ov.isFree : FREE_NTET_TEST_IDS.has(meta.id);
      return {
        ...meta,
        status: (ov?.status as typeof meta.status) || meta.status,
        isFree,
      };
    });
    return res.json({ tests: catalog });
  });

  app.get('/api/ntet/tests/:testId/questions', async (req, res) => {
    const testId = String(req.params.testId || '').trim();
    if (!/^[a-zA-Z0-9_-]{2,128}$/.test(testId)) {
      return res.status(400).json({ error: 'Invalid NTET test identifier.' });
    }
    const found = NTET_SEED_TESTS.find((t) => t.id === testId);
    if (!found) {
      return res.status(404).json({ error: 'NTET test paper not found.' });
    }

    const authHeader = req.headers.authorization;
    const optionalToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
    const lockState = await resolveEffectiveNtetTestState(found.id, optionalToken);
    if (lockState.deleted) {
      return res.status(404).json({ error: 'NTET test paper not found.' });
    }
    const effectiveStatus = lockState.statusOverride || found.status;
    const isFreePaper = lockState.isFree;

    if (isFreePaper && effectiveStatus === 'published') {
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({
        testId: found.id,
        isFree: true,
        questions: found.questions,
      });
    }

    // Locked NTET Test Series paper: strictly require admin-approved ACTIVE enrollment or Admin
    const accessCheck = await verifyActiveNtetCourseAccess(req);
    if (!accessCheck.actor) {
      return res.status(accessCheck.status || 403).json({
        error:
          accessCheck.error ||
          'Premium Access Required: This NTET test is locked. Request NTET Course Access to unlock.',
      });
    }
    if (effectiveStatus !== 'published' && !accessCheck.actor.isAdmin) {
      return res.status(403).json({ error: 'This NTET test paper is not currently published.' });
    }
    res.setHeader('Cache-Control', 'private, no-store');
    return res.json({
      testId: found.id,
      isFree: false,
      questions: found.questions,
    });
  });

  app.post('/api/ntet/payment-screenshots', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    try {
      const { imageBase64 } = req.body as { imageBase64?: string };
      if (!imageBase64 || typeof imageBase64 !== 'string') {
        return res.status(400).json({ error: 'Payment screenshot image is required.' });
      }

      const cleanedBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/i, '').trim();
      const buffer = Buffer.from(cleanedBase64, 'base64');

      if (buffer.length < 100 || buffer.length > MAX_SCREENSHOT_BYTES) {
        return res.status(400).json({
          error: 'Payment screenshot must be between 100 bytes and 5 MB.',
        });
      }

      // Detect and verify real image magic bytes (JPEG, PNG, or WEBP only)
      let ext: 'jpg' | 'png' | 'webp' | null = null;
      let mimeType = '';
      if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
        ext = 'jpg';
        mimeType = 'image/jpeg';
      } else if (
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47
      ) {
        ext = 'png';
        mimeType = 'image/png';
      } else if (
        buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buffer.subarray(8, 12).toString('ascii') === 'WEBP'
      ) {
        ext = 'webp';
        mimeType = 'image/webp';
      }

      if (!ext) {
        return res.status(400).json({
          error: 'Unsupported image format. Please upload a valid JPG, PNG, or WEBP payment screenshot.',
        });
      }

      const safeUid = sanitizeFileUid(authCheck.actor.uid);
      const randomToken = crypto.randomBytes(8).toString('hex');
      const fileName = `${safeUid}__${Date.now().toString(36)}_${randomToken}.${ext}`;
      const targetPath = path.resolve(PRIVATE_SCREENSHOTS_DIR, fileName);

      if (!targetPath.startsWith(PRIVATE_SCREENSHOTS_DIR + path.sep)) {
        return res.status(400).json({ error: 'Invalid screenshot target path.' });
      }

      fs.mkdirSync(PRIVATE_SCREENSHOTS_DIR, { recursive: true });
      fs.writeFileSync(targetPath, buffer);

      return res.json({
        fileName,
        sizeBytes: buffer.length,
        mimeType,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to store payment screenshot securely.';
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/ntet/payment-screenshots/:fileName', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }

    const fileName = String(req.params.fileName || '').trim();
    if (!/^[a-zA-Z0-9_-]{4,96}__[a-zA-Z0-9_-]{6,48}\.(jpg|png|webp)$/.test(fileName)) {
      return res.status(400).json({ error: 'Invalid screenshot filename.' });
    }

    const safeUid = sanitizeFileUid(authCheck.actor.uid);
    const isOwner = fileName.startsWith(`${safeUid}__`);
    if (!authCheck.actor.isAdmin && !isOwner) {
      return res.status(403).json({
        error: 'Access denied. Payment screenshots are restricted to the submitting student and authorized admins.',
      });
    }

    const resolvedPath = path.resolve(PRIVATE_SCREENSHOTS_DIR, fileName);
    if (!resolvedPath.startsWith(PRIVATE_SCREENSHOTS_DIR + path.sep)) {
      return res.status(400).json({ error: 'Invalid screenshot path.' });
    }
    if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isFile()) {
      return res.status(404).json({ error: 'Payment screenshot not found.' });
    }

    const ext = path.extname(fileName).toLowerCase();
    const contentType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.sendFile(resolvedPath);
  });

  // ------------------------------------------------------------------
  // NTET All India Leaderboard, Server-Side Grading & Student Analytics
  // - All ranks are calculated exclusively on the server from Firestore.
  // - Student scores are authoritatively graded on the server against
  //   official keys and persisted as immutable Firestore documents.
  // - Abandoned / unsubmitted tests are never recorded or ranked.
  // ------------------------------------------------------------------
  app.post('/api/ntet/submit', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const body = req.body as {
        attemptId?: unknown;
        testId?: unknown;
        answers?: unknown;
        timeSpentSec?: unknown;
      };

      const attemptId = typeof body.attemptId === 'string' ? body.attemptId.trim() : '';
      const testId = typeof body.testId === 'string' ? body.testId.trim() : '';
      if (!/^[a-zA-Z0-9_-]{4,128}$/.test(attemptId)) {
        return res.status(400).json({ error: 'Invalid attempt identifier.' });
      }
      if (!/^[a-zA-Z0-9_-]{2,128}$/.test(testId)) {
        return res.status(400).json({ error: 'Invalid NTET test identifier.' });
      }
      if (body.answers !== undefined && (typeof body.answers !== 'object' || body.answers === null || Array.isArray(body.answers))) {
        return res.status(400).json({ error: 'Invalid answers payload.' });
      }

      const lockState = await resolveEffectiveNtetTestState(testId, authCheck.actor.idToken);
      if (lockState.deleted) {
        return res.status(404).json({ error: 'NTET test paper not found.' });
      }
      const isFreePaper = lockState.isFree;
      if (!isFreePaper && !authCheck.actor.isAdmin) {
        const accessCheck = await verifyActiveNtetCourseAccess(req);
        if (!accessCheck.actor) {
          return res.status(accessCheck.status || 403).json({
            error:
              accessCheck.error ||
              'Premium Access Required: Active NTET course access is required to submit this locked exam.',
          });
        }
      }

      const test = await resolveAuthoritativeNtetTest(
        firebaseConfig,
        testId,
        authCheck.actor.idToken
      );
      if (!test) {
        return res.status(404).json({ error: 'NTET test paper not found.' });
      }
      if (test.status !== 'published' && !authCheck.actor.isAdmin) {
        return res.status(403).json({ error: 'This NTET test paper is not currently published.' });
      }

      const rawAnswers = (body.answers as Record<string, unknown>) || {};
      const rawTimeSpentSec =
        typeof body.timeSpentSec === 'number' ? body.timeSpentSec : Number(body.timeSpentSec || 1);

      const gradedAttempt = gradeNtetSubmissionOnServer({
        test,
        uid: authCheck.actor.uid,
        attemptId,
        rawAnswers,
        rawTimeSpentSec,
      });

      const studentName = await fetchUserDisplayName(
        firebaseConfig,
        authCheck.actor.uid,
        authCheck.actor.email,
        authCheck.actor.idToken
      );

      let alreadySubmitted = false;
      const commitRes = await commitAttemptAndLeaderboardEntry({
        config: firebaseConfig,
        idToken: authCheck.actor.idToken,
        attempt: gradedAttempt,
        studentName,
        writeUserAttemptDoc: true,
        writeLeaderboardDoc: true,
      });

      if (commitRes.alreadyExists) {
        alreadySubmitted = true;
        // Ensure leaderboard doc exists even if userAttempt was created earlier
        await commitAttemptAndLeaderboardEntry({
          config: firebaseConfig,
          idToken: authCheck.actor.idToken,
          attempt: gradedAttempt,
          studentName,
          writeUserAttemptDoc: false,
          writeLeaderboardDoc: true,
        }).catch(() => undefined);
      }

      // Recalculate live ranks immediately from Firestore
      const allEntries = await fetchAllCompletedLeaderboardEntries(
        firebaseConfig,
        authCheck.actor.idToken
      );
      const testRanking = buildTestRankedCandidates(allEntries, test.id);
      const overallRanking = buildOverallRankedCandidates(allEntries);

      const myTestRank =
        testRanking.ranked.find((r) => r.userId === authCheck.actor!.uid)?.rank ?? null;
      const myOverallRank =
        overallRanking.ranked.find((r) => r.userId === authCheck.actor!.uid)?.rank ?? null;

      res.setHeader('Cache-Control', 'private, no-store');
      const payload: NtetSubmitResponse = {
        attempt: gradedAttempt,
        testRank: myTestRank,
        totalTestParticipants: testRanking.ranked.length,
        overallRank: myOverallRank,
        totalOverallParticipants: overallRanking.ranked.length,
        alreadySubmitted,
      };
      return res.json(payload);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to grade and save NTET attempt.';
      return res.status(500).json({ error: message });
    }
  });

  // Backfills any pre-existing completed attempts for the signed-in student into
  // ntetLeaderboardEntries after re-verifying answers on the server.
  app.post('/api/ntet/sync-my-attempts', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const [existingAttempts, existingEntries, studentName] = await Promise.all([
        fetchExistingUserAttempts(firebaseConfig, authCheck.actor.uid, authCheck.actor.idToken),
        fetchAllCompletedLeaderboardEntries(firebaseConfig, authCheck.actor.idToken),
        fetchUserDisplayName(
          firebaseConfig,
          authCheck.actor.uid,
          authCheck.actor.email,
          authCheck.actor.idToken
        ),
      ]);

      const existingEntryIds = new Set(existingEntries.map((e) => e.attemptId));
      let syncedCount = 0;

      for (const rawAttempt of existingAttempts) {
        const attemptId = rawAttempt.id;
        if (!attemptId || existingEntryIds.has(attemptId)) continue;
        if (rawAttempt.data.status !== 'completed') continue;

        const testId = typeof rawAttempt.data.testId === 'string' ? rawAttempt.data.testId : '';
        if (!testId) continue;

        const test = await resolveAuthoritativeNtetTest(
          firebaseConfig,
          testId,
          authCheck.actor.idToken
        );
        if (!test) continue;

        const rawAnswers =
          rawAttempt.data.answers && typeof rawAttempt.data.answers === 'object'
            ? (rawAttempt.data.answers as Record<string, unknown>)
            : {};
        const timeSpentSec = Number(rawAttempt.data.timeSpentSec) || 60;

        const regraded = gradeNtetSubmissionOnServer({
          test,
          uid: authCheck.actor.uid,
          attemptId,
          rawAnswers,
          rawTimeSpentSec: timeSpentSec,
        });

        try {
          const writeRes = await commitAttemptAndLeaderboardEntry({
            config: firebaseConfig,
            idToken: authCheck.actor.idToken,
            attempt: regraded,
            studentName,
            writeUserAttemptDoc: false,
            writeLeaderboardDoc: true,
          });
          if (writeRes.created) {
            syncedCount += 1;
          }
        } catch {
          // Skip attempts where student no longer holds active access to a paid paper
        }
      }

      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ syncedCount });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to sync previous NTET attempts.';
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/ntet/leaderboard', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const rawScope = typeof req.query.scope === 'string' ? req.query.scope.trim() : 'overall';
      const scope =
        rawScope === 'overall' || /^[a-zA-Z0-9_-]{2,128}$/.test(rawScope) ? rawScope : 'overall';
      const rawTop = Number(req.query.top);
      const topLimit: NtetLeaderboardTopFilter =
        rawTop === 10 || rawTop === 50 || rawTop === 100 ? rawTop : 50;
      const searchQuery =
        typeof req.query.search === 'string' ? req.query.search.trim().slice(0, 80) : '';

      const entries = await fetchAllCompletedLeaderboardEntries(
        firebaseConfig,
        authCheck.actor.idToken
      );
      const response = buildLeaderboardResponse({
        entries,
        scope,
        topLimit,
        searchQuery,
        currentUid: authCheck.actor.uid,
      });

      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(response);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to compute All India Leaderboard.';
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/ntet/my-performance', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const entries = await fetchAllCompletedLeaderboardEntries(
        firebaseConfig,
        authCheck.actor.idToken
      );
      const summary = buildMyPerformanceSummary(entries, authCheck.actor.uid);
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(summary);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to load student performance metrics.';
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/ntet/admin/analytics', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isAdmin) {
      return res.status(403).json({
        error: 'Admin access required to view registered students, attempts, and ranking analytics.',
      });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const [entries, users] = await Promise.all([
        fetchAllCompletedLeaderboardEntries(firebaseConfig, authCheck.actor.idToken),
        fetchAllRegisteredUsersForAdmin(firebaseConfig, authCheck.actor.idToken),
      ]);

      const analytics = buildAdminAnalyticsResponse({
        entries,
        users,
        currentAdminUid: authCheck.actor.uid,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(analytics);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to load admin NTET analytics.';
      return res.status(500).json({ error: message });
    }
  });

  // -------------------------------------------------------------------------
  // SUPER ADMIN ROLE VERIFICATION, STUDENT GOVERNANCE, ANALYTICS & SETTINGS
  // -------------------------------------------------------------------------

  // Authoritative session verification: assigns & verifies SUPER ADMIN strictly on backend
  app.post('/api/auth/verify-session', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req, {
      allowInactiveAccount: true,
    });
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const displayNameFromBody =
        typeof req.body?.displayName === 'string' ? req.body.displayName.trim().slice(0, 120) : '';
      const session = await verifyAndBootstrapSession({
        config: firebaseConfig,
        uid: authCheck.actor.uid,
        email: authCheck.actor.email,
        emailVerified: authCheck.actor.emailVerified,
        displayName: displayNameFromBody || authCheck.actor.displayName,
        idToken: authCheck.actor.idToken,
      });

      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(session);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to verify authenticated session.';
      return res.status(500).json({ error: message });
    }
  });

  // Public site configuration & active announcements (no admin secrets or PII)
  app.get('/api/site/public-config', async (_req, res) => {
    const fallbackConfig = {
      settings: {
        id: 'main',
        bannerEnabled: false,
        bannerText: '',
        maintenanceNotice: '',
        showNtetSection: true,
        showAiapgetSection: true,
        showUniversityPyqsSection: true,
        showClinicalCasesSection: true,
        supportEmail: 'support@ayushuniverse.edu',
        supportPhone: '',
        updatedBy: 'system',
      },
      announcements: [],
    };
    if (!firebaseConfig) {
      return res.json(fallbackConfig);
    }
    try {
      const data = await fetchPublicSiteConfig(firebaseConfig);
      res.setHeader('Cache-Control', 'public, max-age=30');
      return res.json({
        settings: { ...fallbackConfig.settings, ...(data?.settings || {}) },
        announcements: Array.isArray(data?.announcements) ? data.announcements : [],
      });
    } catch {
      return res.json(fallbackConfig);
    }
  });

  // Platform-wide overview analytics & student directory (Super Admin / Admin only)
  app.get('/api/admin/overview-analytics', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isAdmin) {
      return res.status(403).json({
        error: 'Super Admin or Admin privileges required to access platform analytics.',
      });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const analytics = await fetchPlatformOverviewAnalytics(
        firebaseConfig,
        authCheck.actor.idToken
      );
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(analytics);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to load platform analytics.';
      return res.status(500).json({ error: message });
    }
  });

  // Individual student profile, activity, and test performance (Super Admin / Admin only)
  app.get('/api/admin/students/:uid/performance', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isAdmin) {
      return res.status(403).json({ error: 'Admin access required to inspect student records.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const targetUid = String(req.params.uid || '').trim();
      const detail = await fetchStudentDetailForSuperAdmin({
        config: firebaseConfig,
        idToken: authCheck.actor.idToken,
        targetUid,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(detail);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch student performance.';
      return res.status(400).json({ error: message });
    }
  });

  // Activate, Suspend, or Block a student account (STRICTLY Super Admin only)
  app.patch('/api/admin/students/:uid/status', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({
        error: 'Only the Super Admin can activate, suspend, or block student accounts.',
      });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }

    try {
      const targetUid = String(req.params.uid || '').trim();
      const accountStatus = req.body?.accountStatus;
      const reason = typeof req.body?.reason === 'string' ? req.body.reason : '';

      if (accountStatus !== 'active' && accountStatus !== 'suspended' && accountStatus !== 'blocked') {
        return res
          .status(400)
          .json({ error: 'accountStatus must be one of: active, suspended, blocked.' });
      }

      const result = await updateStudentAccountStatusOnServer({
        config: firebaseConfig,
        adminActor: {
          uid: authCheck.actor.uid,
          email: authCheck.actor.email,
          idToken: authCheck.actor.idToken,
        },
        targetUid,
        accountStatus,
        reason,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json(result);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to update student account status.';
      return res.status(400).json({ error: message });
    }
  });

  // Announcements CRUD (STRICTLY Super Admin only)
  app.get('/api/admin/announcements', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin access required.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }
    try {
      const announcements = await fetchAnnouncementsFromServer(firebaseConfig, {
        idToken: authCheck.actor.idToken,
        activeOnly: false,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ announcements });
    } catch (err: unknown) {
      return res
        .status(500)
        .json({ error: err instanceof Error ? err.message : 'Unable to load announcements.' });
    }
  });

  app.post('/api/admin/announcements', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin access required to manage announcements.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }
    try {
      const saved = await saveAnnouncementOnServer({
        config: firebaseConfig,
        adminActor: { uid: authCheck.actor.uid, idToken: authCheck.actor.idToken },
        id: typeof req.body?.id === 'string' ? req.body.id : undefined,
        title: String(req.body?.title || ''),
        message: String(req.body?.message || ''),
        category: req.body?.category,
        priority: req.body?.priority,
        active: req.body?.active !== false,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ announcement: saved });
    } catch (err: unknown) {
      return res
        .status(400)
        .json({ error: err instanceof Error ? err.message : 'Unable to save announcement.' });
    }
  });

  app.delete('/api/admin/announcements/:id', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin access required to delete announcements.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }
    try {
      await deleteAnnouncementOnServer({
        config: firebaseConfig,
        adminActor: { idToken: authCheck.actor.idToken },
        id: String(req.params.id || '').trim(),
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ deleted: true });
    } catch (err: unknown) {
      return res
        .status(400)
        .json({ error: err instanceof Error ? err.message : 'Unable to delete announcement.' });
    }
  });

  // Website settings management (STRICTLY Super Admin only)
  app.get('/api/admin/site-settings', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin access required.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }
    try {
      const settings = await fetchWebsiteSettingsFromServer(
        firebaseConfig,
        authCheck.actor.idToken
      );
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ settings });
    } catch (err: unknown) {
      return res
        .status(500)
        .json({ error: err instanceof Error ? err.message : 'Unable to load website settings.' });
    }
  });

  app.put('/api/admin/site-settings', async (req, res) => {
    const authCheck = await verifyAuthenticatedFirebaseUser(req);
    if (!authCheck.actor) {
      return res.status(authCheck.status || 401).json({ error: authCheck.error });
    }
    if (!authCheck.actor.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin access required to update website settings.' });
    }
    if (!firebaseConfig) {
      return res.status(503).json({ error: 'Firebase configuration is unavailable on the server.' });
    }
    try {
      const settings = await saveWebsiteSettingsOnServer({
        config: firebaseConfig,
        adminActor: { uid: authCheck.actor.uid, idToken: authCheck.actor.idToken },
        input: req.body || {},
      });
      res.setHeader('Cache-Control', 'private, no-store');
      return res.json({ settings });
    } catch (err: unknown) {
      return res
        .status(400)
        .json({ error: err instanceof Error ? err.message : 'Unable to save website settings.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          const lower = filePath.toLowerCase();
          if (lower.endsWith('sitemap.xml')) {
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.setHeader('Cache-Control', 'public, max-age=3600');
          } else if (lower.endsWith('robots.txt')) {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            res.setHeader('Cache-Control', 'public, max-age=3600');
          } else if (lower.endsWith('llms.txt') || lower.endsWith('llms-full.txt')) {
            res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
            res.setHeader('Cache-Control', 'public, max-age=3600');
          } else if (lower.endsWith('og-image.jpg')) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      })
    );
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AYUSH Universe server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
