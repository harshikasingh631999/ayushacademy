export type AyushStreamId = 'homoeopathy' | 'ayurveda' | 'unani' | 'siddha';

export type UserRole = 'student' | 'faculty' | 'content_manager' | 'super_admin';

export type ProfYearId =
  | 'first_prof'
  | 'second_prof'
  | 'third_prof'
  | 'final_prof'
  | 'aiapget'
  | 'faculty';

export type BhmsProfYear = 'first_prof' | 'second_prof' | 'third_prof' | 'final_prof';

export type ApprovalStatus = 'draft' | 'faculty_review' | 'admin_approval' | 'published';

export type MillerLevel = 'Knows' | 'Knows How' | 'Shows How' | 'Does';

export type CompetencyProgressStatus = 'not_started' | 'in_progress' | 'completed';

export type NoteCategory =
  | 'Detailed Notes'
  | 'Short Notes'
  | 'Quick Revision Notes'
  | 'One-Page Revision Sheets'
  | 'Important Definitions'
  | 'Tables and Comparisons'
  | 'Flowcharts'
  | 'Diagrams'
  | 'Clinical Correlations'
  | 'Mnemonics and Memory Tricks'
  | 'Frequently Asked Questions'
  | 'Important University Questions'
  | 'Exam-Oriented Notes';

export type QuestionFormat =
  | 'mcq'
  | 'long_answer'
  | 'short_answer'
  | 'short_note'
  | 'differentiate'
  | 'definition'
  | 'practical_viva';

export type QuestionSourceType =
  | 'verified_pyq'
  | 'reconstructed_pyq'
  | 'pyq_based_practice'
  | 'academy_practice';

export type TestCategory =
  | 'Daily Test'
  | 'Weekly Test'
  | 'Monthly Test'
  | 'Chapter Test'
  | 'Topic Test'
  | 'Competency Test'
  | 'Subject Test'
  | 'Professional Year Test'
  | 'University Model Test'
  | 'Full Syllabus Test'
  | 'Previous Paper Test'
  | 'AIAPGET Mock Test';

export interface AyushStream {
  id: string;
  code: string;
  name: string;
  description: string;
  active: boolean;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  mobile: string;
  profYear: ProfYearId;
  college: string;
  session: string;
  role: UserRole;
  studyStreak: number;
  onboardingCompleted: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BhmsSubjectMeta {
  code: string;
  name: string;
  shortName: string;
  profYear: BhmsProfYear;
  streamId: AyushStreamId;
  nchPaperStructure: string;
  practicalComponent: boolean;
  aiapgetWeightage: number;
}

export interface CurriculumNode {
  id: string;
  streamId: string;
  profYear: BhmsProfYear;
  subjectCode: string;
  subjectName: string;
  unit: string;
  chapter: string;
  topic: string;
  competencyCode: string;
  description: string;
  learningObjectives: string[];
  expectedOutcomes: string;
  millerLevel: MillerLevel;
  tlMethods: string;
  assessmentMethods: string;
  curriculumVersion: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudyNote {
  id: string;
  streamId: string;
  profYear: BhmsProfYear | 'aiapget';
  subjectCode: string;
  subjectName: string;
  unit: string;
  chapter: string;
  topic: string;
  competencyCode: string;
  title: string;
  category: NoteCategory;
  format: 'typed' | 'handwritten';
  accessTier: 'free' | 'preview';
  summary: string;
  content: string;
  handwrittenRef: string;
  bibliography: string;
  version: string;
  allowPrint: boolean;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  authorName: string;
  updatedLabel?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface QuestionItem {
  id: string;
  streamId: string;
  examTrack: 'bhms_ug' | 'aiapget';
  profYear: BhmsProfYear | 'aiapget';
  subjectCode: string;
  subjectName: string;
  unit: string;
  chapter: string;
  topic: string;
  competencyCode: string;
  questionFormat: QuestionFormat;
  sourceType: QuestionSourceType;
  examName: string;
  pyqYear: number;
  difficulty: 'Easy' | 'Moderate' | 'High-Yield';
  prompt: string;
  options: string[];
  correctIndex: number;
  modelAnswer: string;
  explanation: string;
  reference: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TestDefinition {
  id: string;
  streamId: string;
  title: string;
  category: TestCategory;
  examTrack: 'bhms_ug' | 'aiapget';
  profYear: BhmsProfYear | 'aiapget';
  subjectCode: string;
  durationMins: number;
  positiveMarks: number;
  negativeMarks: number;
  randomize: boolean;
  questionIds: string[];
  description: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ClinicalCase {
  id: string;
  streamId: string;
  profYear: 'second_prof' | 'third_prof' | 'final_prof';
  subjectCode: string;
  subjectName: string;
  title: string;
  patientProfile: string;
  chiefComplaints: string;
  hpi: string;
  pastHistory: string;
  clinicalExam: string;
  investigations: string;
  differentials: string[];
  caseAnalysis: string;
  learningQuestions: string[];
  discussion: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentProgressItem {
  id: string;
  ownerId: string;
  itemType: 'competency' | 'note' | 'question' | 'flashcard' | 'planner_task';
  refId: string;
  subjectCode: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'pending' | 'done';
  bookmarked: boolean;
  incorrectCount: number;
  title: string;
  body: string;
  dueDate: string;
  cadence: 'daily' | 'weekly' | 'monthly' | 'exam' | 'backlog' | 'none';
  updatedAt?: unknown;
}

export interface TestAttempt {
  id: string;
  ownerId: string;
  testId: string;
  testTitle: string;
  examTrack: 'bhms_ug' | 'aiapget';
  score: number;
  maxScore: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  timeSpentSec: number;
  incorrectQuestionIds: string[];
  status: 'completed';
  createdAt?: unknown;
}

export interface DoubtTicket {
  id: string;
  studentUid: string;
  studentName: string;
  subjectCode: string;
  topic: string;
  questionRefId: string;
  kind: 'academic_doubt' | 'error_report';
  title: string;
  body: string;
  status: 'open' | 'answered' | 'resolved';
  facultyReply: string;
  repliedByName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt?: unknown;
}

export interface PracticalVivaModule {
  id: string;
  profYear: BhmsProfYear;
  subjectCode: string;
  subjectName: string;
  title: string;
  practicalNotes: string[];
  spotters: { item: string; identificationPoints: string; clinicalNote: string }[];
  instrumentsOrSpecimens: { name: string; purpose: string }[];
  checklist: string[];
  vivaQuestions: { question: string; modelAnswer: string }[];
  logbookGuidance: string;
}

export interface FacultyProfile {
  id: string;
  name: string;
  qualifications: string;
  designation: string;
  subjects: string[];
  bio: string;
  reviewScope: string;
}

export type AppView =
  | 'home'
  | 'dashboard'
  | 'programs'
  | 'cbdc'
  | 'notes'
  | 'mcq'
  | 'pyq'
  | 'tests'
  | 'university-exam'
  | 'practical-viva'
  | 'clinical-cases'
  | 'aiapget'
  | 'revision'
  | 'planner'
  | 'doubts'
  | 'ai-assistant'
  | 'faculty-directory'
  | 'faculty-studio'
  | 'admin'
  | 'about'
  | 'contact'
  | 'legal';

export const PROF_YEAR_LABELS: Record<BhmsProfYear, { title: string; short: string; duration: string; summary: string }> = {
  first_prof: {
    title: 'First Professional BHMS',
    short: '1st Prof. BHMS',
    duration: '1.5 Years (NCH Regulations 2022)',
    summary:
      'Foundational medical sciences, human structure-function, Homoeopathic Pharmacy, introductory Materia Medica, Organon & Psychology, and Repertory orientation.',
  },
  second_prof: {
    title: 'Second Professional BHMS',
    short: '2nd Prof. BHMS',
    duration: '1 Year (NCH Regulations 2022)',
    summary:
      'Paraclinical pathology & microbiology, forensic medicine & toxicology, deeper Organon philosophy, and polychrest Materia Medica.',
  },
  third_prof: {
    title: 'Third Professional BHMS',
    short: '3rd Prof. BHMS',
    duration: '1 Year (NCH Regulations 2022)',
    summary:
      'Clinical surgical principles, obstetrics & gynaecology with homoeopathic therapeutics, community medicine, and intermediate clinical philosophy.',
  },
  final_prof: {
    title: 'Final Professional BHMS',
    short: 'Final Prof. BHMS',
    duration: '1 Year (NCH Regulations 2022)',
    summary:
      'Bedside Practice of Medicine, advanced Repertory & case analysis, chronic miasmatic Organon, comparative Materia Medica, and research methodology.',
  },
};

export const NOTE_CATEGORIES: NoteCategory[] = [
  'Detailed Notes',
  'Short Notes',
  'Quick Revision Notes',
  'One-Page Revision Sheets',
  'Important Definitions',
  'Tables and Comparisons',
  'Flowcharts',
  'Diagrams',
  'Clinical Correlations',
  'Mnemonics and Memory Tricks',
  'Frequently Asked Questions',
  'Important University Questions',
  'Exam-Oriented Notes',
];

export const SOURCE_TYPE_META: Record<
  QuestionSourceType,
  { label: string; toneClass: string; description: string }
> = {
  verified_pyq: {
    label: 'Verified Original PYQ',
    toneClass: 'text-emerald-700 dark:text-emerald-400 font-semibold',
    description: 'Verified directly against official university or NTA AIAPGET source paper.',
  },
  reconstructed_pyq: {
    label: 'Reconstructed PYQ',
    toneClass: 'text-amber-700 dark:text-amber-400 font-semibold',
    description: 'Memory-reconstructed from candidate exam reports; not an official NTA/university release.',
  },
  pyq_based_practice: {
    label: 'PYQ-Based Practice',
    toneClass: 'text-brand-ink font-medium',
    description: 'Academy practice item modeled on recurring historical exam concepts.',
  },
  academy_practice: {
    label: 'Academy Practice Question',
    toneClass: 'text-ink-secondary font-medium',
    description: 'Original AYUSH Universe question aligned to NCH CBDC learning objectives.',
  },
};

export const BHMS_SUBJECTS: BhmsSubjectMeta[] = [
  // First Professional BHMS (NCH CBDC Regulations 2022)
  {
    code: 'HomUG-AN',
    name: 'Human Anatomy, Histology & Embryology',
    shortName: 'Anatomy',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Practical/Dissection & OSPE',
    practicalComponent: true,
    aiapgetWeightage: 5,
  },
  {
    code: 'HomUG-PHY',
    name: 'Human Physiology & Biochemistry',
    shortName: 'Physiology',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Haematology/Biochemistry Lab',
    practicalComponent: true,
    aiapgetWeightage: 5,
  },
  {
    code: 'HomUG-HP',
    name: 'Homoeopathic Pharmacy',
    shortName: 'Pharmacy',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Pharmacognosy & Potentisation Lab',
    practicalComponent: true,
    aiapgetWeightage: 12,
  },
  {
    code: 'HomUG-OM-I',
    name: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
    shortName: 'Organon I',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Viva-Voce',
    practicalComponent: false,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-HMM-I',
    name: 'Homoeopathic Materia Medica — I',
    shortName: 'Materia Medica I',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Viva-Voce',
    practicalComponent: false,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-R-I',
    name: 'Homoeopathic Repertory & Case Taking — I (Orientation)',
    shortName: 'Repertory I',
    profYear: 'first_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: 'Non-exam foundational orientation (assessed in Final Prof.)',
    practicalComponent: false,
    aiapgetWeightage: 0,
  },

  // Second Professional BHMS
  {
    code: 'HomUG-PAT',
    name: 'Pathology & Microbiology',
    shortName: 'Pathology',
    profYear: 'second_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Histopathology & Microbiology Practical',
    practicalComponent: true,
    aiapgetWeightage: 5,
  },
  {
    code: 'HomUG-FMT',
    name: 'Forensic Medicine & Toxicology',
    shortName: 'FMT',
    profYear: 'second_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Toxicology Spotters & Medico-Legal Viva',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-OM-II',
    name: 'Organon of Medicine & Homoeopathic Philosophy — II',
    shortName: 'Organon II',
    profYear: 'second_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Viva-Voce',
    practicalComponent: false,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-HMM-II',
    name: 'Homoeopathic Materia Medica — II',
    shortName: 'Materia Medica II',
    profYear: 'second_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Practical/Viva',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },

  // Third Professional BHMS
  {
    code: 'HomUG-SUR',
    name: 'Surgery (General Surgery, ENT, Ophthalmology, Dentistry & Therapeutics)',
    shortName: 'Surgery',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Clinical Surgical Examination & Instruments',
    practicalComponent: true,
    aiapgetWeightage: 8,
  },
  {
    code: 'HomUG-OG',
    name: 'Obstetrics & Gynaecology (including Infant Care & Homoeopathic Therapeutics)',
    shortName: 'Obs & Gynae',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Clinical OSCE & Instruments Viva',
    practicalComponent: true,
    aiapgetWeightage: 8,
  },
  {
    code: 'HomUG-CM-I',
    name: 'Community Medicine (Preventive & Social Medicine)',
    shortName: 'Community Medicine',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Epidemiological Spotters & Field Viva',
    practicalComponent: true,
    aiapgetWeightage: 9,
  },
  {
    code: 'HomUG-OM-III',
    name: 'Organon of Medicine & Homoeopathic Philosophy — III',
    shortName: 'Organon III',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Clinical Case Discussion',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-HMM-III',
    name: 'Homoeopathic Materia Medica — III',
    shortName: 'Materia Medica III',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Viva-Voce',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },

  // Final Professional BHMS
  {
    code: 'HomUG-PM-III',
    name: 'Practice of Medicine (including Paediatrics, Psychiatry, Dermatology & Therapeutics)',
    shortName: 'Practice of Medicine',
    profYear: 'final_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Bedside Long/Short Case & Clinical Viva',
    practicalComponent: true,
    aiapgetWeightage: 16,
  },
  {
    code: 'HomUG-R-II',
    name: 'Homoeopathic Repertory & Case Taking — II',
    shortName: 'Repertory',
    profYear: 'final_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Repertorisation Practical & Viva',
    practicalComponent: true,
    aiapgetWeightage: 16,
  },
  {
    code: 'HomUG-OM-IV',
    name: 'Organon of Medicine & Homoeopathic Philosophy — IV',
    shortName: 'Organon IV',
    profYear: 'final_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Case Management Viva',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-HMM-IV',
    name: 'Homoeopathic Materia Medica — IV',
    shortName: 'Materia Medica IV',
    profYear: 'final_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Comparative Viva',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
];

// Official NTA AIAPGET Homoeopathy 120-Question Subject Distribution
export const AIAPGET_SUBJECT_BLUEPRINT = [
  { subject: 'Homoeopathic Materia Medica', subjectCodes: ['HomUG-HMM-I', 'HomUG-HMM-II', 'HomUG-HMM-III', 'HomUG-HMM-IV'], questions: 16, marks: 64 },
  { subject: 'Organon of Medicine & Philosophy', subjectCodes: ['HomUG-OM-I', 'HomUG-OM-II', 'HomUG-OM-III', 'HomUG-OM-IV'], questions: 16, marks: 64 },
  { subject: 'Homoeopathic Repertory', subjectCodes: ['HomUG-R-I', 'HomUG-R-II'], questions: 16, marks: 64 },
  { subject: 'Practice of Medicine', subjectCodes: ['HomUG-PM-III'], questions: 16, marks: 64 },
  { subject: 'Homoeopathic Pharmacy', subjectCodes: ['HomUG-HP'], questions: 12, marks: 48 },
  { subject: 'Community Medicine (PSM)', subjectCodes: ['HomUG-CM-I'], questions: 9, marks: 36 },
  { subject: 'Surgery', subjectCodes: ['HomUG-SUR'], questions: 8, marks: 32 },
  { subject: 'Obstetrics & Gynaecology', subjectCodes: ['HomUG-OG'], questions: 8, marks: 32 },
  { subject: 'Pathology & Microbiology', subjectCodes: ['HomUG-PAT'], questions: 5, marks: 20 },
  { subject: 'Human Anatomy', subjectCodes: ['HomUG-AN'], questions: 5, marks: 20 },
  { subject: 'Human Physiology & Biochemistry', subjectCodes: ['HomUG-PHY'], questions: 5, marks: 20 },
  { subject: 'Forensic Medicine & Toxicology', subjectCodes: ['HomUG-FMT'], questions: 4, marks: 16 },
];
