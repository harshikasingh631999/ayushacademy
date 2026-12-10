import { COMMUNITY_MEDICINE_PYQS } from './communityMedicinePyq';
import { MATERIA_MEDICA_PYQS } from './materiaMedicaPyq';
import { ORGANON_PYQS } from './organonPyq';
import { PRACTICE_OF_MEDICINE_PYQS } from './practiceOfMedicinePyq';
import { REPERTORY_PYQS } from './repertoryPyq';
import {
  FINAL_BHMS_SUBJECTS,
  type FinalBhmsPyqQuestion,
  type FinalBhmsSubjectId,
  type FinalBhmsSubjectMeta,
} from './types';

export type {
  FinalBhmsPyqQuestion,
  FinalBhmsSubjectId,
  FinalBhmsSubjectMeta,
  ModelAnswerExplanationBlock,
  StructuredModelAnswer,
} from './types';

export { FINAL_BHMS_SUBJECTS };

export const FINAL_BHMS_PYQ_QUESTIONS: FinalBhmsPyqQuestion[] = [
  ...COMMUNITY_MEDICINE_PYQS,
  ...MATERIA_MEDICA_PYQS,
  ...ORGANON_PYQS,
  ...PRACTICE_OF_MEDICINE_PYQS,
  ...REPERTORY_PYQS,
].sort((a, b) => {
  if (b.year !== a.year) return b.year - a.year;
  return a.subjectName.localeCompare(b.subjectName);
});

export const FINAL_BHMS_PYQ_YEARS: number[] = Array.from(
  new Set(FINAL_BHMS_PYQ_QUESTIONS.map((q) => q.year))
).sort((a, b) => b - a);

export const FINAL_BHMS_SUBJECT_COUNTS: Record<FinalBhmsSubjectId, number> = {
  community_medicine: COMMUNITY_MEDICINE_PYQS.length,
  materia_medica: MATERIA_MEDICA_PYQS.length,
  organon: ORGANON_PYQS.length,
  practice_of_medicine: PRACTICE_OF_MEDICINE_PYQS.length,
  repertory: REPERTORY_PYQS.length,
};
