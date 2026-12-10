import type {
  OrganonPaperMeta,
  OrganonTopicId,
  OrganonTopicMeta,
  ThirdBhmsOrganonPyqQuestion,
} from './types';
import { ORGANON_2022_TO_2020 } from './organon2022To2020';
import { ORGANON_2019_TO_2017 } from './organon2019To2017';
import { ORGANON_2016_TO_2013 } from './organon2016To2013';
import { ORGANON_2012_TO_2010 } from './organon2012To2010';

export * from './types';

export const THIRD_BHMS_ORGANON_TOPICS: OrganonTopicMeta[] = [
  {
    id: 'second-prescription-prognosis',
    name: "Second Prescription, Kent's Observations & Hering's Law",
    shortName: "2nd Rx & Kent's Obs.",
    description:
      "Second prescription modes, Kent's Twelve Observations on prognosis, and Hering's Law of Direction of Cure.",
  },
  {
    id: 'mental-local-onesided',
    name: 'Mental, Local & One-Sided Diseases',
    shortName: 'Mental, Local & One-Sided',
    description:
      'One-sided maladies (§172–§184), local diseases & surgical boundary (§185–§203), and Hahnemannian mental diseases (§210–§230).',
  },
  {
    id: 'case-taking-evaluation',
    name: 'Case Taking, Evaluation, Totality & Prophylaxis',
    shortName: 'Case Taking & Evaluation',
    description:
      'Case taking (§83–§104), epidemic Genus Epidemicus (§100–§103), Hahnemann & Kent evaluation (§153), totality (§7), and prophylaxis.',
  },
  {
    id: 'miasms-chronic-disease',
    name: 'Chronic Miasms, Psora & Intermittent Diseases',
    shortName: 'Miasms & Intermittent',
    description:
      'Doctrine of chronic miasms (§78–§81), Psora clinical features, and intermittent & alternating diseases (§231–§244).',
  },
  {
    id: 'drug-proving-posology',
    name: 'Drug Proving & Homoeopathic Posology',
    shortName: 'Drug Proving & Posology',
    description:
      'Healthy human drug proving (§105–§145), selection of potency (§275–§281), and repetition of doses (§245–§248).',
  },
  {
    id: 'susceptibility-idiosyncrasy',
    name: 'Susceptibility, Idiosyncrasy & Constitution',
    shortName: 'Susceptibility & Constitution',
    description:
      'Susceptibility and its relation to posology (§31–§33), idiosyncrasy (§117), indisposition (§150), mongrel sect, and constitution.',
  },
  {
    id: 'philosophy-logic-scope',
    name: 'Philosophy, Logic, Individualization & Scope',
    shortName: 'Philosophy, Logic & Scope',
    description:
      'Inductive & deductive logic, individualization (§82), Homoeopathy as Art & Science, scope, dynamic theory, and Practice of Medicine link.',
  },
  {
    id: 'history-diet-accessory',
    name: 'History, Pioneers, Diet & Accessory Measures',
    shortName: 'History, Diet & Accessory',
    description:
      'History of medicine in India, Hahnemann & Kent biographies, six editions of Organon, Diet & Regimen (§259–§263), and accessory therapeutics (§286–§291).',
  },
];

export const THIRD_BHMS_ORGANON_PYQS: ThirdBhmsOrganonPyqQuestion[] = [
  ...ORGANON_2022_TO_2020,
  ...ORGANON_2019_TO_2017,
  ...ORGANON_2016_TO_2013,
  ...ORGANON_2012_TO_2010,
];

export const THIRD_BHMS_ORGANON_PAPERS: OrganonPaperMeta[] = [
  {
    paperKey: '2022-P-534',
    year: 2022,
    paperCode: 'P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2021-P-498',
    year: 2021,
    paperCode: 'P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2020-P-539',
    year: 2020,
    paperCode: 'P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2019-P-666',
    year: 2019,
    paperCode: 'P-666',
    examSession: 'June – 2019',
    examType: 'Main Examination (New Course)',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2018-P-551',
    year: 2018,
    paperCode: 'P-551',
    examSession: 'Supplementary – 2018',
    examType: 'Supplementary Examination (New Course)',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2017-Dec-P-106',
    year: 2017,
    paperCode: 'P-106',
    examSession: 'December – 2017',
    examType: 'Supplementary Examination (Old Course)',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2017-Jun-P-472',
    year: 2017,
    paperCode: 'P-472',
    examSession: 'June – 2017',
    examType: 'Main Examination (New Course)',
    courseLabel: 'B.H.M.S. (Second Prof. Header in Source Bundle)',
    headerNote: 'Printed header: Second Prof. Main Exam June 2017 · Included verbatim from uploaded Organon bank',
    questionCount: 5,
  },
  {
    paperKey: '2016-P-175',
    year: 2016,
    paperCode: 'P-175',
    examSession: 'December – 2016',
    examType: 'Supplementary / Main Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2014-P-547',
    year: 2014,
    paperCode: 'P-547',
    examSession: 'December – 2014',
    examType: 'Third Prof. Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2013-P-184',
    year: 2013,
    paperCode: 'P-184',
    examSession: 'December – 2013',
    examType: 'Third Prof. Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2012-P-261',
    year: 2012,
    paperCode: 'P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2011-R-676',
    year: 2011,
    paperCode: 'R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
  {
    paperKey: '2010-R-674',
    year: 2010,
    paperCode: 'R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    courseLabel: 'B.H.M.S. (Third Prof.)',
    questionCount: 5,
  },
];

export const THIRD_BHMS_ORGANON_YEARS: number[] = Array.from(
  new Set(THIRD_BHMS_ORGANON_PAPERS.map((p) => p.year))
).sort((a, b) => b - a);

export const THIRD_BHMS_ORGANON_TOPIC_COUNTS: Record<OrganonTopicId, number> =
  THIRD_BHMS_ORGANON_PYQS.reduce(
    (acc, q) => {
      acc[q.topicId] = (acc[q.topicId] || 0) + 1;
      return acc;
    },
    {
      'second-prescription-prognosis': 0,
      'mental-local-onesided': 0,
      'case-taking-evaluation': 0,
      'miasms-chronic-disease': 0,
      'drug-proving-posology': 0,
      'susceptibility-idiosyncrasy': 0,
      'philosophy-logic-scope': 0,
      'history-diet-accessory': 0,
    } as Record<OrganonTopicId, number>
  );
