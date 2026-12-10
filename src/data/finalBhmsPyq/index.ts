import { COMMUNITY_MEDICINE_PAPERS } from './papers/communityMedicinePapers';
import { MATERIA_MEDICA_PAPERS } from './papers/materiaMedicaPapers';
import { ORGANON_PAPERS } from './papers/organonPapers';
import { PRACTICE_OF_MEDICINE_PAPERS } from './papers/practiceOfMedicinePapers';
import { REPERTORY_PAPERS } from './papers/repertoryPapers';

import { COMMUNITY_MEDICINE_ANSWERS } from './answers/communityMedicineAnswers';
import { MATERIA_MEDICA_ANSWERS } from './answers/materiaMedicaAnswers';
import { ORGANON_ANSWERS } from './answers/organonAnswers';
import { PRACTICE_OF_MEDICINE_ANSWERS } from './answers/practiceOfMedicineAnswers';
import { REPERTORY_ANSWERS } from './answers/repertoryAnswers';

import {
  FINAL_BHMS_SUBJECTS,
  type FinalBhmsSubjectId,
  type FinalBhmsSubjectMeta,
} from './types';

import {
  FINAL_BHMS_UNIVERSITY,
  type AnswerRegistry,
  type FinalBhmsExamPaper,
  type ModelAnswerDiagram,
  type ModelAnswerEntry,
  type ModelAnswerSection,
  type ModelAnswerTable,
  type PaperOrAlternative,
  type PaperQuestionItem,
  type PaperSubPart,
} from './paperTypes';

export { FINAL_BHMS_SUBJECTS, FINAL_BHMS_UNIVERSITY };

export type {
  AnswerRegistry,
  FinalBhmsExamPaper,
  FinalBhmsSubjectId,
  FinalBhmsSubjectMeta,
  ModelAnswerDiagram,
  ModelAnswerEntry,
  ModelAnswerSection,
  ModelAnswerTable,
  PaperOrAlternative,
  PaperQuestionItem,
  PaperSubPart,
};

export const FINAL_BHMS_EXAM_PAPERS: FinalBhmsExamPaper[] = [
  ...COMMUNITY_MEDICINE_PAPERS,
  ...MATERIA_MEDICA_PAPERS,
  ...ORGANON_PAPERS,
  ...PRACTICE_OF_MEDICINE_PAPERS,
  ...REPERTORY_PAPERS,
];

export const FINAL_BHMS_ANSWER_REGISTRY: AnswerRegistry = {
  ...COMMUNITY_MEDICINE_ANSWERS,
  ...MATERIA_MEDICA_ANSWERS,
  ...ORGANON_ANSWERS,
  ...PRACTICE_OF_MEDICINE_ANSWERS,
  ...REPERTORY_ANSWERS,
};

export const FINAL_BHMS_PAPER_COUNTS: Record<FinalBhmsSubjectId, number> = {
  community_medicine: COMMUNITY_MEDICINE_PAPERS.length,
  materia_medica: MATERIA_MEDICA_PAPERS.length,
  organon: ORGANON_PAPERS.length,
  practice_of_medicine: PRACTICE_OF_MEDICINE_PAPERS.length,
  repertory: REPERTORY_PAPERS.length,
};

export const FINAL_BHMS_TOTAL_PAPERS = FINAL_BHMS_EXAM_PAPERS.length;

export const FINAL_BHMS_TOTAL_QUESTIONS = FINAL_BHMS_EXAM_PAPERS.reduce(
  (sum, paper) => sum + paper.questions.length,
  0
);

export const FINAL_BHMS_YEARS: number[] = Array.from(
  new Set(FINAL_BHMS_EXAM_PAPERS.map((p) => p.year))
).sort((a, b) => b - a);

export interface FinalBhmsSearchEntry {
  id: string;
  paperId: string;
  subjectId: FinalBhmsSubjectId;
  subjectName: string;
  paperLabel: string;
  year: number;
  setLabel?: string;
  questionNumber: string;
  marks: string;
  question: string;
  searchableText: string;
  keywords: string[];
}

function collectQuestionText(q: PaperQuestionItem, registry: AnswerRegistry): string {
  const parts: string[] = [q.prompt, ...(q.keywords ?? [])];
  const pushAnswer = (entry?: ModelAnswerEntry) => {
    if (!entry) return;
    parts.push(entry.title, entry.definition ?? '', entry.clinicalNote ?? '', entry.conclusion ?? '');
    for (const sec of entry.sections) {
      parts.push(sec.heading, ...(sec.paragraphs ?? []), ...(sec.bullets ?? []));
      if (sec.table) {
        parts.push(...sec.table.headers, ...sec.table.rows.flat());
      }
    }
  };
  if (q.inlineAnswer) pushAnswer(q.inlineAnswer);
  if (q.answerKey) pushAnswer(registry[q.answerKey]);
  for (const k of q.answerKeys ?? []) pushAnswer(registry[k]);
  for (const sp of q.subParts ?? []) {
    parts.push(sp.label, sp.text);
    if (sp.inlineAnswer) pushAnswer(sp.inlineAnswer);
    if (sp.answerKey) pushAnswer(registry[sp.answerKey]);
    for (const np of sp.nestedParts ?? []) {
      parts.push(np.label, np.text);
      if (np.answerKey) pushAnswer(registry[np.answerKey]);
    }
  }
  if (q.orAlternative) {
    parts.push(q.orAlternative.prompt);
    if (q.orAlternative.inlineAnswer) pushAnswer(q.orAlternative.inlineAnswer);
    if (q.orAlternative.answerKey) pushAnswer(registry[q.orAlternative.answerKey]);
    for (const k of q.orAlternative.answerKeys ?? []) pushAnswer(registry[k]);
  }
  return parts.filter(Boolean).join(' ').toLowerCase();
}

export const FINAL_BHMS_SEARCH_INDEX: FinalBhmsSearchEntry[] = FINAL_BHMS_EXAM_PAPERS.flatMap(
  (paper) =>
    paper.questions.map((q) => {
      const subPreview =
        q.subParts && q.subParts.length > 0
          ? ` — ${q.subParts.map((sp) => `${sp.label} ${sp.text}`).join('; ')}`
          : '';
      return {
        id: `${paper.id}__${q.id}`,
        paperId: paper.id,
        subjectId: paper.subjectId,
        subjectName: paper.subjectName,
        paperLabel: paper.paperLabel,
        year: paper.year,
        setLabel: paper.setLabel,
        questionNumber: q.numberLabel,
        marks: q.marks,
        question: `${q.prompt}${subPreview}`,
        searchableText: collectQuestionText(q, FINAL_BHMS_ANSWER_REGISTRY),
        keywords: q.keywords ?? [],
      };
    })
);

export interface ResolvedAnswerBlock {
  label?: string;
  prompt?: string;
  marks?: string;
  isOrAlternative?: boolean;
  entry: ModelAnswerEntry;
}

export function resolveQuestionAnswers(
  q: PaperQuestionItem,
  registry: AnswerRegistry = FINAL_BHMS_ANSWER_REGISTRY
): ResolvedAnswerBlock[] {
  const blocks: ResolvedAnswerBlock[] = [];
  if (q.inlineAnswer) {
    blocks.push({ entry: q.inlineAnswer });
  }
  if (q.answerKey && registry[q.answerKey]) {
    blocks.push({ entry: registry[q.answerKey] });
  }
  if (q.answerKeys) {
    for (const key of q.answerKeys) {
      if (registry[key]) blocks.push({ entry: registry[key] });
    }
  }
  if (q.subParts) {
    for (const sp of q.subParts) {
      if (sp.inlineAnswer) {
        blocks.push({ label: sp.label, prompt: sp.text, marks: sp.marks, entry: sp.inlineAnswer });
      } else if (sp.answerKey && registry[sp.answerKey]) {
        blocks.push({
          label: sp.label,
          prompt: sp.text,
          marks: sp.marks,
          entry: registry[sp.answerKey],
        });
      }
      if (sp.nestedParts) {
        for (const np of sp.nestedParts) {
          if (np.answerKey && registry[np.answerKey]) {
            blocks.push({
              label: `${sp.label} ${np.label}`,
              prompt: np.text,
              marks: np.marks,
              entry: registry[np.answerKey],
            });
          }
        }
      }
    }
  }
  if (q.orAlternative) {
    const alt = q.orAlternative;
    if (alt.inlineAnswer) {
      blocks.push({
        label: 'OR Alternative',
        prompt: alt.prompt,
        marks: alt.marks,
        isOrAlternative: true,
        entry: alt.inlineAnswer,
      });
    }
    if (alt.answerKey && registry[alt.answerKey]) {
      blocks.push({
        label: 'OR Alternative',
        prompt: alt.prompt,
        marks: alt.marks,
        isOrAlternative: true,
        entry: registry[alt.answerKey],
      });
    }
    if (alt.answerKeys) {
      for (const key of alt.answerKeys) {
        if (registry[key]) {
          blocks.push({
            label: 'OR Alternative',
            prompt: alt.prompt,
            marks: alt.marks,
            isOrAlternative: true,
            entry: registry[key],
          });
        }
      }
    }
  }
  return blocks;
}

export function getPaperDisplayTitle(paper: FinalBhmsExamPaper): string {
  const setSuffix = paper.setLabel ? ` (${paper.setLabel})` : '';
  return `${paper.subjectName} — ${paper.paperLabel} · ${paper.year}${setSuffix}`;
}
