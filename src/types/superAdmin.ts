import type { AccountStatus, SiteAnnouncement, UserRole, WebsiteSettings } from './academy';

export interface VerifiedSessionResponse {
  uid: string;
  email: string;
  emailVerified: boolean;
  role: UserRole;
  isSuperAdmin: boolean;
  isAdmin: boolean;
  isFacultyOrAdmin: boolean;
  accountStatus: AccountStatus;
  statusReason: string;
  redirectView: 'admin' | 'dashboard';
}

export interface SuperAdminStudentSummary {
  uid: string;
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  course: string;
  profYear: string;
  role: UserRole;
  accountStatus: AccountStatus;
  statusReason: string;
  createdAt: string;
  updatedAt: string;
  ntetAttemptsCount: number;
  avgNtetPct: number;
  bestNtetPct: number;
  lastActivityAt: string;
  ntetAccessStatus: string;
}

export interface MostAttemptedTestStat {
  testId: string;
  testTitle: string;
  category: string;
  totalAttempts: number;
  uniqueStudents: number;
  avgPercentage: number;
  highestScore: number;
  maxScore: number;
}

export interface StudentGrowthPoint {
  periodKey: string;
  periodLabel: string;
  newStudents: number;
  testAttempts: number;
  cumulativeStudents: number;
}

export interface SuperAdminOverviewAnalytics {
  generatedAt: string;
  metrics: {
    totalRegisteredStudents: number;
    totalAccounts: number;
    activeStudents: number;
    recentlyActiveStudents30d: number;
    suspendedAccounts: number;
    blockedAccounts: number;
    totalTestAttempts: number;
    averageScorePct: number;
    activeNtetEnrollments: number;
    pendingPaymentRequests: number;
  };
  contentCounts: {
    notes: number;
    questions: number;
    tests: number;
    ntetTests: number;
    aiapgetPapers: number;
    universityPyqPapers: number;
    activeAnnouncements: number;
  };
  mostAttemptedTests: MostAttemptedTestStat[];
  studentGrowth: StudentGrowthPoint[];
  students: SuperAdminStudentSummary[];
}

export interface SuperAdminStudentDetail {
  profile: SuperAdminStudentSummary;
  ntetAccessStatus: string;
  ntetExpiryDate: string | null;
  overallRank: number | null;
  totalOverallParticipants: number;
  ntetAttempts: Array<{
    attemptId: string;
    testId: string;
    testTitle: string;
    score: number;
    maxScore: number;
    percentage: number;
    correctCount: number;
    incorrectCount: number;
    unattemptedCount: number;
    accuracy: number;
    timeSpentSec: number;
    submittedAt: string;
    rank: number | null;
    totalParticipants: number;
  }>;
  bhmsAttempts: Array<{
    id: string;
    testId: string;
    testTitle: string;
    examTrack: string;
    score: number;
    maxScore: number;
    accuracy: number;
    correctCount: number;
    incorrectCount: number;
    unansweredCount: number;
    timeSpentSec: number;
    createdAt: string;
  }>;
}

export interface PublicSiteConfigResponse {
  settings: WebsiteSettings;
  announcements: SiteAnnouncement[];
}
