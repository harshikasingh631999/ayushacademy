export type FinalBhmsSubjectId =
  | 'community_medicine'
  | 'materia_medica'
  | 'organon'
  | 'practice_of_medicine'
  | 'repertory';

export interface FinalBhmsSubjectMeta {
  id: FinalBhmsSubjectId;
  name: string;
  shortName: string;
  code: string;
  papersLabel: string;
  description: string;
}

export interface ModelAnswerExplanationBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  diagram?: {
    title: string;
    ascii: string;
    caption?: string;
  };
}

export interface StructuredModelAnswer {
  definition: string;
  introduction: string;
  classification?: {
    summary?: string;
    items?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  };
  mainExplanation: ModelAnswerExplanationBlock[];
  clinicalImportance: string[];
  conclusion: string;
}

export interface FinalBhmsPyqQuestion {
  id: string;
  subjectId: FinalBhmsSubjectId;
  subjectName: string;
  paper: string;
  year: number;
  questionNumber: string;
  marks: number;
  university: string;
  question: string;
  subQuestions?: string[];
  keywords: string[];
  answer: StructuredModelAnswer;
}

export const FINAL_BHMS_SUBJECTS: FinalBhmsSubjectMeta[] = [
  {
    id: 'community_medicine',
    name: 'Community Medicine (SPM)',
    shortName: 'Community Medicine',
    code: 'SPM',
    papersLabel: 'Paper I · 2010–2019',
    description:
      'Epidemiology, National Health Programmes, Immunization, Maternal & Child Health, Environment, Nutrition & Preventive Homoeopathy.',
  },
  {
    id: 'materia_medica',
    name: 'Homoeopathic Materia Medica',
    shortName: 'Materia Medica',
    code: 'HMM',
    papersLabel: 'Paper I & II · 2010–2019',
    description:
      'Deep-acting polychrests, nosodes, drug pen pictures, comparative therapeutics, organ affinities, and Biochemic philosophy.',
  },
  {
    id: 'organon',
    name: 'Organon of Medicine & Philosophy',
    shortName: 'Organon of Medicine',
    code: 'OM',
    papersLabel: 'Paper I & II · 2010–2019',
    description:
      'Chronic miasms, Kent’s 12 observations, symptom evaluation, posology, second prescription, susceptibility, and Hahnemannian principles.',
  },
  {
    id: 'practice_of_medicine',
    name: 'Practice of Medicine & Therapeutics',
    shortName: 'Practice of Medicine',
    code: 'PM',
    papersLabel: 'Paper I, II & III · 2011–2019',
    description:
      'Internal medicine, differential diagnosis, clinical case scenarios, systemic pathology, bedside investigations, and homoeopathic therapeutics.',
  },
  {
    id: 'repertory',
    name: 'Homoeopathic Repertory & Case Taking',
    shortName: 'Repertory',
    code: 'REP',
    papersLabel: 'Paper I · 2010–2019',
    description:
      'Kent, BTPB & BBCR plan and construction, steps of repertorisation, rubrics, record keeping, card and computer repertories.',
  },
];
