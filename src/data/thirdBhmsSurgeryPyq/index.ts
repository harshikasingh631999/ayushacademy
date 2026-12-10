import { SURGERY_PYQ_2021_AND_2020 } from './surgery2021And2020';
import { SURGERY_PYQ_2019_AND_2018 } from './surgery2019And2018';
import { SURGERY_PYQ_2017_AND_2014 } from './surgery2017And2014';
import type {
  SurgeryTopicId,
  SurgeryTopicMeta,
  ThirdBhmsSurgeryPyqQuestion,
} from './types';

export * from './types';

export const THIRD_BHMS_SURGERY_TOPICS: SurgeryTopicMeta[] = [
  {
    id: 'wounds_ulcers',
    name: 'Wounds, Healing & Ulcers',
    shortName: 'Wounds & Ulcers',
    description: 'Open wounds, primary & secondary intention healing, trophic ulcers, Marjolin’s ulcer, and Cock’s tumour.',
  },
  {
    id: 'burns',
    name: 'Burns & Thermal Injuries',
    shortName: 'Burns',
    description: 'Depth classification, Wallace’s Rule of Nines, pathophysiology, Parkland resuscitation, and complications.',
  },
  {
    id: 'shock_haemorrhage',
    name: 'Shock & Haemorrhage',
    shortName: 'Shock & Haemorrhage',
    description: 'Physiological types of shock, clinical & haemodynamic monitoring, resuscitation, and haemorrhage types.',
  },
  {
    id: 'gangrene_vascular',
    name: 'Gangrene & Vascular Disorders',
    shortName: 'Gangrene & Vascular',
    description: 'Dry vs. wet gangrene, gas gangrene, aneurysms, and peripheral vascular disorders.',
  },
  {
    id: 'infections_swellings',
    name: 'Infections, Abscesses, Cysts & Swellings',
    shortName: 'Infections & Swellings',
    description: 'Tetanus, SIRS, cold & collar-stud abscesses, TB lymphadenitis, sebaceous cysts, lipoma, and keloids.',
  },
  {
    id: 'hernia_anorectal',
    name: 'Hernia, Sinus & Anorectal Surgery',
    shortName: 'Hernia & Anorectal',
    description: 'Inguinal hernia anatomy & mesh repair, fistula-in-ano (Goodsall’s rule), and sinus vs. fistula.',
  },
  {
    id: 'ophthalmology_systemic',
    name: 'Ophthalmology & Systemic Surgery',
    shortName: 'Ophthalmology & Systemic',
    description: 'Primary open-angle glaucoma, trachoma (WHO SAFE), senile cataract, hydrocele, and bronchiectasis.',
  },
  {
    id: 'homoeopathic_therapeutics',
    name: 'Homoeopathic Surgical Therapeutics',
    shortName: 'Surgical Therapeutics',
    description: 'Individualised & comparative homoeopathic therapeutics for stones, abscess, burns, shock, boils, haemorrhage, lipoma, and ulcers.',
  },
];

export const THIRD_BHMS_SURGERY_PYQS: ThirdBhmsSurgeryPyqQuestion[] = [
  ...SURGERY_PYQ_2021_AND_2020,
  ...SURGERY_PYQ_2019_AND_2018,
  ...SURGERY_PYQ_2017_AND_2014,
];

export interface SurgeryExamYearMeta {
  year: number;
  examSession: string;
  paperCode: string;
  paperLabel: string;
  examType: string;
  questionCount: number;
}

export const THIRD_BHMS_SURGERY_YEARS: SurgeryExamYearMeta[] = Array.from(
  THIRD_BHMS_SURGERY_PYQS.reduce((acc, q) => {
    const existing = acc.get(q.year);
    if (existing) {
      existing.questionCount += 1;
    } else {
      acc.set(q.year, {
        year: q.year,
        examSession: q.examSession,
        paperCode: q.paperCode,
        paperLabel: q.paperLabel,
        examType: q.examType,
        questionCount: 1,
      });
    }
    return acc;
  }, new Map<number, SurgeryExamYearMeta>()).values()
).sort((a, b) => b.year - a.year);

export const THIRD_BHMS_SURGERY_TOPIC_COUNTS: Record<SurgeryTopicId, number> =
  THIRD_BHMS_SURGERY_TOPICS.reduce(
    (acc, topic) => {
      acc[topic.id] = THIRD_BHMS_SURGERY_PYQS.filter((q) => q.topicId === topic.id).length;
      return acc;
    },
    {} as Record<SurgeryTopicId, number>
  );
