import type { AnswerRegistry } from '../paperTypes';
import { MATERIA_MEDICA_ANSWERS_A } from './materiaMedicaAnswersA';
import { MATERIA_MEDICA_ANSWERS_B } from './materiaMedicaAnswersB';
import { MATERIA_MEDICA_ANSWERS_C } from './materiaMedicaAnswersC';

export const MATERIA_MEDICA_ANSWERS: AnswerRegistry = {
  ...MATERIA_MEDICA_ANSWERS_A,
  ...MATERIA_MEDICA_ANSWERS_B,
  ...MATERIA_MEDICA_ANSWERS_C,
};
