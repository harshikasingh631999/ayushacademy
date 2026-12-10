import type { FinalBhmsSubjectId } from './types';

export interface ModelAnswerTable {
  headers: string[];
  rows: string[][];
}

export interface ModelAnswerDiagram {
  title: string;
  ascii: string;
  caption?: string;
}

export interface ModelAnswerSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: ModelAnswerTable;
  diagram?: ModelAnswerDiagram;
}

export interface ModelAnswerEntry {
  title: string;
  definition?: string;
  sections: ModelAnswerSection[];
  clinicalNote?: string;
  conclusion?: string;
}

export interface PaperSubPart {
  label: string;
  text: string;
  marks?: string;
  answerKey?: string;
  inlineAnswer?: ModelAnswerEntry;
  nestedParts?: Array<{
    label: string;
    text: string;
    marks?: string;
    answerKey?: string;
  }>;
}

export interface PaperOrAlternative {
  prompt: string;
  marks?: string;
  answerKey?: string;
  answerKeys?: string[];
  inlineAnswer?: ModelAnswerEntry;
}

export interface PaperQuestionItem {
  id: string;
  numberLabel: string;
  sectionBanner?: string;
  marks: string;
  prompt: string;
  subParts?: PaperSubPart[];
  orAlternative?: PaperOrAlternative;
  answerKey?: string;
  answerKeys?: string[];
  inlineAnswer?: ModelAnswerEntry;
  keywords?: string[];
}

export interface FinalBhmsExamPaper {
  id: string;
  subjectId: FinalBhmsSubjectId;
  subjectName: string;
  paperLabel: string;
  year: number;
  setLabel?: string;
  university: string;
  maxMarks: number;
  questions: PaperQuestionItem[];
}

export type AnswerRegistry = Record<string, ModelAnswerEntry>;

export const FINAL_BHMS_UNIVERSITY = 'Dr. Bhimrao Ambedkar University, Agra';
