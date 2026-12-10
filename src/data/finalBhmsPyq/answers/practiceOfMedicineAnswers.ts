import type { AnswerRegistry } from '../paperTypes';
import { PRACTICE_OF_MEDICINE_ANSWERS_A } from './practiceOfMedicineAnswersA';
import { PRACTICE_OF_MEDICINE_ANSWERS_B1 } from './practiceOfMedicineAnswersB1';
import { PRACTICE_OF_MEDICINE_ANSWERS_B2 } from './practiceOfMedicineAnswersB2';
import { PRACTICE_OF_MEDICINE_ANSWERS_C1 } from './practiceOfMedicineAnswersC1';
import { PRACTICE_OF_MEDICINE_ANSWERS_C2 } from './practiceOfMedicineAnswersC2';

export const PRACTICE_OF_MEDICINE_ANSWERS: AnswerRegistry = {
  ...PRACTICE_OF_MEDICINE_ANSWERS_A,
  ...PRACTICE_OF_MEDICINE_ANSWERS_B1,
  ...PRACTICE_OF_MEDICINE_ANSWERS_B2,
  ...PRACTICE_OF_MEDICINE_ANSWERS_C1,
  ...PRACTICE_OF_MEDICINE_ANSWERS_C2,
};
