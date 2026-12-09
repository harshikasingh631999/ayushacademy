import type { AiapgetPaper } from '../types/academy';

export interface VerifiedAiapgetMarkingScheme {
  examName: string;
  year: number;
  positiveMarks: number;
  negativeMarks: number;
  unansweredMarks: number;
  officialQuestionCount: number;
  officialDurationMins: number;
  schemeLabel: string;
  verifiedSourceNote: string;
}

/**
 * Verified official NTA AIAPGET Homoeopathy examination settings by year.
 * Since NTA began conducting AIAPGET (2019 onwards), the official scheme is
 * +4 for each correct response, -1 for each incorrect response, and 0 for unanswered.
 * Note: For actual CBT delivery, the engine ALWAYS uses the paper's actual stored
 * question count (never hardcoded to 120) and the configured duration stored on the paper.
 */
const VERIFIED_YEAR_DEFAULTS: Record<
  number,
  {
    positiveMarks: number;
    negativeMarks: number;
    unansweredMarks: number;
    officialQuestionCount: number;
    officialDurationMins: number;
    verifiedSourceNote: string;
  }
> = {
  2025: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2025 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2024: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2024 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2023: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2023 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2022: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2022 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2021: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2021 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2020: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 120,
    officialDurationMins: 120,
    verifiedSourceNote: 'NTA AIAPGET 2020 Information Bulletin (+4 / -1 / 0 · 120 Minutes)',
  },
  2019: {
    positiveMarks: 4,
    negativeMarks: 1,
    unansweredMarks: 0,
    officialQuestionCount: 100,
    officialDurationMins: 90,
    verifiedSourceNote:
      'NTA AIAPGET 2019 Information Bulletin (+4 / -1 / 0 · 100 Questions · 90 Minutes)',
  },
};

export function getVerifiedAiapgetExamSettings(
  paper: AiapgetPaper
): VerifiedAiapgetMarkingScheme {
  const known = VERIFIED_YEAR_DEFAULTS[paper.year];
  const positiveMarks = known?.positiveMarks ?? 4;
  const negativeMarks = known?.negativeMarks ?? 1;
  const unansweredMarks = known?.unansweredMarks ?? 0;
  const officialDurationMins =
    paper.durationMins > 0 ? paper.durationMins : known?.officialDurationMins ?? 120;
  const officialQuestionCount =
    paper.totalQuestions > 0 ? paper.totalQuestions : known?.officialQuestionCount ?? 120;

  return {
    examName: 'AIAPGET Homoeopathy',
    year: paper.year,
    positiveMarks,
    negativeMarks,
    unansweredMarks,
    officialQuestionCount,
    officialDurationMins,
    schemeLabel: `+${positiveMarks} / −${negativeMarks}`,
    verifiedSourceNote:
      known?.verifiedSourceNote ??
      `NTA AIAPGET ${paper.year} Homoeopathy Standard Scheme (+${positiveMarks} / −${negativeMarks} / 0)`,
  };
}
