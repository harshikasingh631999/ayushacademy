export type SurgeryTopicId =
  | 'wounds_ulcers'
  | 'burns'
  | 'shock_haemorrhage'
  | 'gangrene_vascular'
  | 'infections_swellings'
  | 'hernia_anorectal'
  | 'ophthalmology_systemic'
  | 'homoeopathic_therapeutics';

export interface SurgeryTopicMeta {
  id: SurgeryTopicId;
  name: string;
  shortName: string;
  description: string;
}

export interface SurgeryTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface SurgeryDiagram {
  title: string;
  ascii: string;
  caption?: string;
}

export interface SurgeryManagementBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: SurgeryTable;
  diagram?: SurgeryDiagram;
}

export interface SurgerySubAnswer {
  label: string;
  title: string;
  definition: string;
  etiology?: string[];
  classification?: {
    summary?: string;
    items?: string[];
  };
  clinicalFeatures?: string[];
  investigations?: string[];
  differentialDiagnosis?: string[];
  managementAndTreatment: string[];
  complications?: string[];
  table?: SurgeryTable;
  diagram?: SurgeryDiagram;
}

export interface SurgeryModelAnswer {
  definition: string;
  etiology?: string[];
  classification?: {
    summary?: string;
    items?: string[];
    table?: SurgeryTable;
  };
  clinicalFeatures?: {
    paragraphs?: string[];
    bullets?: string[];
    table?: SurgeryTable;
  };
  investigations?: string[];
  differentialDiagnosis?: {
    bullets?: string[];
    table?: SurgeryTable;
  };
  managementAndTreatment: SurgeryManagementBlock[];
  complications?: string[];
  subAnswers?: SurgerySubAnswer[];
  conclusion?: string;
}

export interface ThirdBhmsSurgeryPyqQuestion {
  id: string;
  year: number;
  examSession: string;
  paperCode: string;
  paperLabel: string;
  examType: string;
  section?: string;
  questionNumber: string;
  questionOrder: number;
  marks: string;
  topicId: SurgeryTopicId;
  topicName: string;
  question: string;
  subQuestions?: string[];
  keywords: string[];
  answer: SurgeryModelAnswer;
}
