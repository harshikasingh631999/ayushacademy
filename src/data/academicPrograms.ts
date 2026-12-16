import type { AppView, BhmsProfYear } from '../types/academy';

export type AcademicProgramViewId =
  | 'course-first-bhms'
  | 'course-second-bhms'
  | 'course-third-bhms'
  | 'course-final-bhms'
  | 'course-bhms-bridge'
  | 'course-aiapget';

export type AcademicProgramIconKey =
  | 'foundation'
  | 'mastery'
  | 'clinical'
  | 'excellence'
  | 'bridge'
  | 'aiapget';

export interface AcademicProgramSpec {
  id: AcademicProgramViewId;
  slug: string;
  orderLabel: string;
  stageLabel: string;
  durationLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  overviewParagraph: string;
  iconKey: AcademicProgramIconKey;
  profYear: BhmsProfYear | null;
  locked: boolean;
  statusBadge: string;
  features: string[];
  learningOutcomes: string[];
  examFocus: string;
}

export const INTEGRATED_LEARNING_FEATURES: string[] = [
  'Complete year-wise BHMS University syllabus',
  'Subject-wise concept learning',
  'University examination preparation',
  'University previous year questions',
  'Topic-wise AIAPGET MCQs alongside each BHMS subject',
  'AIAPGET previous year questions',
  'Competitive-level practice tests',
  'Regular assessments and performance tracking',
];

export const ACADEMIC_PROGRAMS: AcademicProgramSpec[] = [
  {
    id: 'course-first-bhms',
    slug: 'first-bhms',
    orderLabel: 'Program 01',
    stageLabel: 'First Professional · Integrated',
    durationLabel: '1.5 Years · BHMS + AIAPGET',
    title: 'First BHMS + AIAPGET Integrated Program',
    shortTitle: 'First BHMS + AIAPGET',
    subtitle: 'Build rock-solid pre-clinical foundations with early AIAPGET MCQ alignment from day one.',
    description:
      'Integrated First Professional BHMS university syllabus coverage paired with subject-wise concept classes, university PYQs, and topic-wise AIAPGET MCQs.',
    overviewParagraph:
      'Structured for incoming First Professional BHMS students under NCH CBDC Regulations 2022. Master Human Anatomy, Physiology & Biochemistry, Homoeopathic Pharmacy, Organon I, and Materia Medica I for university exams while simultaneously building high-yield AIAPGET competitive proficiency through topic-mapped MCQs and weekly assessments.',
    iconKey: 'foundation',
    profYear: 'first_prof',
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Complete First Year BHMS University syllabus',
      'Subject-wise concept learning & exam preparation',
      'University previous year questions & model answers',
      'Topic-wise AIAPGET MCQs alongside each BHMS subject',
      'Competitive-level practice tests & performance tracking',
    ],
    learningOutcomes: [
      'Complete command of First Professional NCH CBDC university syllabus and theory presentation',
      'Early AIAPGET foundation in Homoeopathic Pharmacy, Anatomy, Physiology, and Organon I',
      'Regular topic-wise competitive assessments to eliminate exam-season backlog',
      'Continuous accuracy and score analytics across both university and entrance modules',
    ],
    examFocus: '1st Prof. BHMS University Exams + Early AIAPGET Subject Foundation',
  },
  {
    id: 'course-second-bhms',
    slug: 'second-bhms',
    orderLabel: 'Program 02',
    stageLabel: 'Second Professional · Integrated',
    durationLabel: '1 Year · BHMS + AIAPGET',
    title: 'Second BHMS + AIAPGET Integrated Program',
    shortTitle: 'Second BHMS + AIAPGET',
    subtitle: 'Unite paraclinical mastery and homoeopathic philosophy with competitive entrance drills.',
    description:
      'Complete Second Year BHMS syllabus across Pathology, FMT, Organon II, and Materia Medica II integrated with university PYQs and AIAPGET MCQ practice.',
    overviewParagraph:
      'Designed to convert paraclinical subjects into scoring strengths for both university examinations and AIAPGET. Connect Pathology & Microbiology, Forensic Medicine & Toxicology, Organon II, and polychrest Materia Medica with previous year questions, topic-aligned AIAPGET MCQs, and regular performance-tracked assessments.',
    iconKey: 'mastery',
    profYear: 'second_prof',
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Complete Second Year BHMS University syllabus',
      'Subject-wise concept learning for Pathology, FMT, Organon & HMM',
      'University examination preparation & previous year questions',
      'Topic-wise AIAPGET MCQs & AIAPGET previous year questions',
      'Regular assessments and performance tracking',
    ],
    learningOutcomes: [
      'Deep conceptual integration of Pathology, Microbiology, and FMT with clinical correlations',
      'High-retention drug picture mastery across Second Year Materia Medica polychrests',
      'University theory & viva readiness paired with AIAPGET-level MCQ speed and accuracy',
      'Structured progress tracking across every completed chapter and mock test',
    ],
    examFocus: '2nd Prof. BHMS University Exams + Paraclinical AIAPGET Weightage',
  },
  {
    id: 'course-third-bhms',
    slug: 'third-bhms',
    orderLabel: 'Program 03',
    stageLabel: 'Third Professional · Integrated',
    durationLabel: '1 Year · BHMS + AIAPGET',
    title: 'Third BHMS + AIAPGET Integrated Program',
    shortTitle: 'Third BHMS + AIAPGET',
    subtitle: 'Advance into clinical subjects with synchronized university and AIAPGET test rigor.',
    description:
      'Complete Third Year clinical & homoeopathic preparation uniting Surgery, OBG, Organon III, HMM III, university PYQs, and competitive AIAPGET tests.',
    overviewParagraph:
      'Built for the pivotal clinical transition year of BHMS. Master Surgery, Gynecology & Obstetrics, Community Medicine, Pharmacology, Practice of Medicine, Repertory, Organon III, and Materia Medica III with structured clinical concept learning, university PYQ archives, topic-wise AIAPGET MCQs, and competitive practice tests.',
    iconKey: 'clinical',
    profYear: 'third_prof',
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Complete Third Year BHMS University syllabus',
      'Clinical concept learning & university examination preparation',
      'University previous year questions (Surgery, OBG, Organon & HMM)',
      'Topic-wise AIAPGET MCQs & AIAPGET previous year questions',
      'Competitive-level practice tests & performance tracking',
    ],
    learningOutcomes: [
      'Complete coverage of all 9 NCH CBDC Third Professional clinical and homoeopathic subjects',
      'Focused Surgery, OBG, and Organon III university PYQ mastery with clinical clarity',
      'Seamless dual preparation for clinical ward exams and AIAPGET high-yield clinical MCQs',
      'Timed competitive mock evaluations with detailed weak-topic analytics',
    ],
    examFocus: '3rd Prof. BHMS Clinical Exams + AIAPGET Clinical MCQ Mastery',
  },
  {
    id: 'course-final-bhms',
    slug: 'final-bhms',
    orderLabel: 'Program 04',
    stageLabel: 'Final Professional · Integrated',
    durationLabel: '1 Year · BHMS + AIAPGET',
    title: 'Final BHMS + AIAPGET Integrated Program',
    shortTitle: 'Final BHMS + AIAPGET',
    subtitle: 'Excel in Final Professional exams while locking in top AIAPGET core-subject scores.',
    description:
      'Graduating-year mastery covering Practice of Medicine, Repertory, Organon IV, HMM IV, and SPM with university PYQs, AIAPGET PYQs, and full tests.',
    overviewParagraph:
      'Our flagship final-year integrated pathway uniting Final Professional university exam excellence with the highest-weightage AIAPGET subjects. Master Practice of Medicine, Repertory & Case Taking, Organon IV, Materia Medica IV, and Community Medicine through structured revision, university PYQs, AIAPGET previous year questions, and comprehensive performance-tracked tests.',
    iconKey: 'excellence',
    profYear: 'final_prof',
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Complete Final Year BHMS University syllabus',
      'Subject-wise concept learning & university examination preparation',
      'University previous year questions across all Final BHMS papers',
      'AIAPGET previous year questions & topic-wise AIAPGET MCQs',
      'Competitive-level practice tests & performance tracking',
    ],
    learningOutcomes: [
      'High-scoring Final Professional university preparation across Medicine, Repertory, Organon, HMM & SPM',
      'Direct mastery of core subjects carrying the highest NTA AIAPGET question weightage',
      'Integrated PYQ + MCQ revision system to transition smoothly into internship and PG entrance',
      'Comprehensive full-syllabus testing with accuracy, speed, and rank-readiness insights',
    ],
    examFocus: 'Final Prof. BHMS University Exams + Core High-Weightage AIAPGET Subjects',
  },
  {
    id: 'course-bhms-bridge',
    slug: 'bhms-bridge-booster',
    orderLabel: 'Program 05',
    stageLabel: 'Revision & Transition · Booster',
    durationLabel: 'All-Year Bridge · Concept + MCQ',
    title: 'BHMS Bridge Course + AIAPGET Booster',
    shortTitle: 'BHMS Bridge + Booster',
    subtitle: 'Close conceptual gaps across earlier BHMS years and accelerate AIAPGET readiness.',
    description:
      'High-yield cross-year bridge program connecting pre-clinical, paraclinical, and clinical BHMS fundamentals with rapid AIAPGET MCQ & PYQ boosters.',
    overviewParagraph:
      'Crafted for BHMS students and interns who want to consolidate foundational gaps from earlier professional years while rapidly elevating competitive accuracy. Reconnect Anatomy, Physiology, Pharmacy, Pathology, FMT, Organon, Materia Medica, and Repertory through rapid concept revision, university & AIAPGET PYQ boosters, and regular performance tracking.',
    iconKey: 'bridge',
    profYear: null,
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Cross-year BHMS foundation consolidation & concept revision',
      'Subject-wise concept learning for high-yield weak areas',
      'University previous year questions & rapid exam boosters',
      'Topic-wise AIAPGET MCQs & AIAPGET previous year questions',
      'Competitive-level practice tests & performance tracking',
    ],
    learningOutcomes: [
      'Rapidly bridge backlogs across 1st, 2nd, 3rd, and Final BHMS subjects without overwhelm',
      'Strengthen high-frequency Organon aphorisms, Materia Medica keynotes, and Repertory rubrics',
      'Convert weak subjects into reliable AIAPGET scoring pillars through targeted MCQ boosters',
      'Measure steady weekly improvement with regular diagnostic assessments',
    ],
    examFocus: 'Cross-Year BHMS Consolidation + Rapid AIAPGET Score Acceleration',
  },
  {
    id: 'course-aiapget',
    slug: 'aiapget',
    orderLabel: 'Program 06',
    stageLabel: 'Postgraduate Entrance · NTA CBT',
    durationLabel: 'Complete 120-Question Blueprint',
    title: 'Complete AIAPGET Target Preparation Program',
    shortTitle: 'Complete AIAPGET Target',
    subtitle: 'Strategic All-India-Rank preparation spanning all 12 BHMS subjects in real NTA CBT format.',
    description:
      'End-to-end AIAPGET Homoeopathy preparation combining all BHMS subjects, previous year papers, subject-wise & full-length CBT mocks, and analytics.',
    overviewParagraph:
      'Built for BHMS interns, graduates, and focused aspirants targeting top MD (Hom.) ranks in NTA AIAPGET Homoeopathy. Align every revision cycle with the complete 120-question (+4/-1) blueprint—uniting complete all-subject BHMS concept revision, AIAPGET previous year questions, topic-wise MCQs, competitive-level full-length CBT tests, and deep performance tracking.',
    iconKey: 'aiapget',
    profYear: null,
    locked: true,
    statusBadge: 'COMING SOON',
    features: [
      'Complete AIAPGET syllabus across all 12 BHMS subjects',
      'Subject-wise concept learning & high-yield revision modules',
      'AIAPGET previous year questions with detailed explanations',
      'Topic-wise AIAPGET MCQs alongside each BHMS subject',
      'Competitive-level full-length CBT practice tests & performance tracking',
    ],
    learningOutcomes: [
      'Complete alignment with the official 120-question NTA AIAPGET Homoeopathy subject blueprint',
      'Authentic +4/-1 Computer-Based Test (CBT) training for speed and negative-mark discipline',
      'Comprehensive mastery of Materia Medica, Organon, Repertory, Medicine, Pharmacy & allied subjects',
      'Regular assessments and granular performance analytics to pinpoint and close rank gaps',
    ],
    examFocus: 'NTA AIAPGET Homoeopathy (120 MCQs · 480 Marks · 120 Mins · +4 / -1 Marking)',
  },
];

export const ACADEMIC_PROGRAM_BY_ID: Record<AcademicProgramViewId, AcademicProgramSpec> =
  ACADEMIC_PROGRAMS.reduce(
    (acc, prog) => {
      acc[prog.id] = prog;
      return acc;
    },
    {} as Record<AcademicProgramViewId, AcademicProgramSpec>
  );

export function isAcademicProgramView(view: AppView): view is AcademicProgramViewId {
  return (
    view === 'course-first-bhms' ||
    view === 'course-second-bhms' ||
    view === 'course-third-bhms' ||
    view === 'course-final-bhms' ||
    view === 'course-bhms-bridge' ||
    view === 'course-aiapget'
  );
}
