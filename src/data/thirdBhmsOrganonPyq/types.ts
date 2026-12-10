export type OrganonTopicId =
  | 'case-taking-evaluation'
  | 'mental-local-onesided'
  | 'miasms-chronic-disease'
  | 'second-prescription-prognosis'
  | 'drug-proving-posology'
  | 'susceptibility-idiosyncrasy'
  | 'philosophy-logic-scope'
  | 'history-diet-accessory';

export interface OrganonTopicMeta {
  id: OrganonTopicId;
  name: string;
  shortName: string;
  description: string;
}

export interface OrganonAphorismRef {
  aphorism: string;
  theme: string;
  essence: string;
}

export interface OrganonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface OrganonSectionBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: OrganonTable;
}

export interface OrganonSubAnswer {
  label: string;
  title: string;
  marks?: string;
  definitionAndIntro: string;
  principlesAndPoints: string[];
  relevantAphorisms?: OrganonAphorismRef[];
  clinicalSignificance?: string[];
  table?: OrganonTable;
  conclusion?: string;
}

export interface OrganonModelAnswer {
  definitionAndIntro: string;
  detailedExplanation?: OrganonSectionBlock[];
  principlesAndConcepts?: string[];
  relevantAphorisms?: OrganonAphorismRef[];
  examplesAndClinicalSignificance?: string[];
  tables?: OrganonTable[];
  subAnswers?: OrganonSubAnswer[];
  conclusion?: string;
  editorialNote?: string;
}

export interface ThirdBhmsOrganonPyqQuestion {
  id: string;
  year: number;
  paperKey: string;
  examSession: string;
  examType: string;
  paperCode: string;
  paperHeaderNote?: string;
  questionNumber: string;
  questionOrder: number;
  marks: string;
  topicId: OrganonTopicId;
  topicName: string;
  question: string;
  subQuestions?: string[];
  keywords: string[];
  answer: OrganonModelAnswer;
}

export interface OrganonPaperMeta {
  paperKey: string;
  year: number;
  paperCode: string;
  examSession: string;
  examType: string;
  courseLabel: string;
  headerNote?: string;
  questionCount: number;
}
