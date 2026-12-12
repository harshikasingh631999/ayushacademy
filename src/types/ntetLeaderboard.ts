import type { NtetAttempt, NtetCategory } from './ntet';

export interface NtetLeaderboardRow {
  rank: number;
  studentName: string;
  score: number;
  maxScore: number;
  percentage: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeSpentSec: number;
  testsAttempted: number;
  attemptsCount: number;
  submittedAt: string;
  isCurrentUser: boolean;
}

export interface NtetLeaderboardTestOption {
  testId: string;
  testTitle: string;
  category: NtetCategory;
  examYear: number;
  participantsCount: number;
  submissionsCount: number;
}

export type NtetLeaderboardTopFilter = 10 | 50 | 100;

export interface NtetLeaderboardResponse {
  scope: string; // 'overall' | testId
  scopeTitle: string;
  topLimit: NtetLeaderboardTopFilter;
  searchQuery: string;
  totalParticipants: number;
  totalSubmissions: number;
  entries: NtetLeaderboardRow[];
  myEntry: NtetLeaderboardRow | null;
  availableTests: NtetLeaderboardTestOption[];
  recalculatedAt: string;
}

export interface NtetScoreHighlight {
  score: number;
  maxScore: number;
  percentage: number;
  testId: string;
  testTitle: string;
  submittedAt: string;
}

export interface NtetMyTestRankItem {
  testId: string;
  testTitle: string;
  score: number;
  maxScore: number;
  percentage: number;
  accuracy: number;
  timeSpentSec: number;
  rank: number;
  totalParticipants: number;
  submittedAt: string;
}

export interface NtetMyPerformanceSummary {
  totalTestsAttempted: number;
  distinctTestsAttempted: number;
  latestScore: NtetScoreHighlight | null;
  highestScore: NtetScoreHighlight | null;
  currentOverallRank: number | null;
  totalOverallParticipants: number;
  bestTestRank: {
    rank: number;
    totalParticipants: number;
    testId: string;
    testTitle: string;
  } | null;
  averagePercentage: number | null;
  improvementDelta: number | null;
  improvementPreviousPct: number | null;
  recentTestRanks: NtetMyTestRankItem[];
  recalculatedAt: string;
}

export interface NtetSubmitResponse {
  attempt: NtetAttempt;
  testRank: number | null;
  totalTestParticipants: number;
  overallRank: number | null;
  totalOverallParticipants: number;
  alreadySubmitted: boolean;
}

export interface NtetAdminRegisteredStudent {
  uid: string;
  fullName: string;
  email: string;
  mobile: string;
  college: string;
  course: string;
  profYear: string;
  role: string;
  createdAt: string;
  testsAttempted: number;
  distinctTests: number;
  bestPercentage: number | null;
  averagePercentage: number | null;
  overallRank: number | null;
  lastAttemptAt: string | null;
}

export interface NtetAdminAttemptRecord {
  attemptId: string;
  userId: string;
  studentName: string;
  studentEmail: string;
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
  testRank: number | null;
  submittedAt: string;
  verifiedByServer: boolean;
  suspiciousFlags: string[];
}

export interface NtetAdminLeaderboardRow extends NtetLeaderboardRow {
  userId: string;
  studentEmail: string;
}

export interface NtetAdminAnalyticsResponse {
  summary: {
    totalRegisteredStudents: number;
    activeParticipants: number;
    totalSubmittedAttempts: number;
    suspiciousSubmissionCount: number;
    averageOverallPercentage: number | null;
  };
  students: NtetAdminRegisteredStudent[];
  attempts: NtetAdminAttemptRecord[];
  suspiciousSubmissions: NtetAdminAttemptRecord[];
  overallLeaderboard: NtetAdminLeaderboardRow[];
  testLeaderboards: Record<
    string,
    {
      testId: string;
      testTitle: string;
      totalParticipants: number;
      rows: NtetAdminLeaderboardRow[];
    }
  >;
  availableTests: NtetLeaderboardTestOption[];
  generatedAt: string;
}
