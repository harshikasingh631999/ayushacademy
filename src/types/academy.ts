export type AyushStreamId = 'homoeopathy' | 'ayurveda' | 'unani' | 'siddha';

export type AyushCourseId = 'BHMS' | 'BAMS' | 'BUMS' | 'BSMS' | 'BNYS' | 'Other';

export type AcademicStatusId =
  | 'first_prof'
  | 'second_prof'
  | 'third_prof'
  | 'final_prof'
  | 'intern'
  | 'passout'
  | 'other';

export type GoalTrackId = 'curriculum_only' | 'aiapget_only' | 'both' | 'other';

export type AiapgetPrepLevel = 'beginner' | 'intermediate' | 'advanced' | '';

export type AiapgetPreferredMode = 'subject_wise' | 'full_syllabus' | 'both' | '';

export type UserRole = 'student' | 'faculty' | 'content_manager' | 'super_admin';

export type AccountStatus = 'active' | 'suspended' | 'blocked';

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

export interface SiteAnnouncement {
  id: string;
  title: string;
  message: string;
  category: 'general' | 'ntet' | 'exam' | 'maintenance';
  priority: 'normal' | 'high';
  active: boolean;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface WebsiteSettings {
  id: string;
  bannerEnabled: boolean;
  bannerText: string;
  maintenanceNotice: string;
  showNtetSection: boolean;
  showAiapgetSection: boolean;
  showUniversityPyqsSection: boolean;
  showClinicalCasesSection: boolean;
  supportEmail: string;
  supportPhone: string;
  updatedBy: string;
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
  accountStatus?: AccountStatus;
  statusReason?: string;
  statusUpdatedAt?: unknown;
  statusUpdatedBy?: string;
  studyStreak: number;
  onboardingCompleted: boolean;
  // Smart Student Onboarding & Personalised Learning Profile fields
  course?: AyushCourseId;
  academicStatus?: AcademicStatusId;
  admissionYear?: string;
  expectedCompletionYear?: string;
  learningGoals?: string[];
  goalTrack?: GoalTrackId;
  aiapgetTargetYear?: string;
  aiapgetPrepLevel?: AiapgetPrepLevel;
  aiapgetPreferredMode?: AiapgetPreferredMode;
  profileCompletionPct?: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BhmsSubjectMeta {
  code: string;
  urlSlug?: string;
  officialCode?: string;
  name: string;
  shortName: string;
  profYear: BhmsProfYear;
  streamId: AyushStreamId;
  nchPaperStructure: string;
  teachingHours?: string;
  assessmentType?: 'FUE' | 'IA_ONLY' | 'NON_EXAM';
  officialPdfUrl?: string;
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

export type PaperPipelineStatus =
  | 'awaiting_pdf'
  | 'pdf_uploaded'
  | 'extracted_review'
  | 'published';

export type AnswerKeyStatus =
  | 'unverified'
  | 'partial_verified'
  | 'official_verified'
  | 'faculty_verified';

export interface AiapgetPaper {
  id: string;
  streamId: string;
  year: number;
  title: string;
  examBody: string;
  sourceLabel: string;
  sourceUrl: string;
  pdfUrl: string;
  pdfFileName: string;
  totalQuestions: number;
  durationMins: number;
  paperStatus: PaperPipelineStatus;
  answerKeyStatus: AnswerKeyStatus;
  verificationNotes: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type UniversityExamType = 'Regular' | 'Supplementary' | 'Annual' | 'Other' | 'Not Specified';

export interface UniversityPyqPaper {
  id: string;
  streamId: string;
  course: 'BHMS' | 'BAMS' | 'BUMS' | 'BSMS' | 'BNYS';
  profYear: BhmsProfYear;
  universityName: string;
  examYear: number;
  examSession?: string;
  examType: UniversityExamType;
  paperNumber: string;
  subjectCode: string;
  subjectName: string;
  title: string;
  pdfUrl: string;
  pdfFileName: string;
  fileSizeBytes: number;
  notes: string;
  incompleteNotice?: string;
  approvalStatus: ApprovalStatus;
  authorUid: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AppView =
  | 'home'
  | 'course-first-bhms'
  | 'course-second-bhms'
  | 'course-third-bhms'
  | 'course-final-bhms'
  | 'course-bhms-bridge'
  | 'course-aiapget'
  | 'dashboard'
  | 'profile'
  | 'programs'
  | 'cbdc'
  | 'notes'
  | 'mcq'
  | 'pyq'
  | 'university-pyqs'
  | 'third-bhms-surgery-pyqs'
  | 'third-bhms-organon-pyqs'
  | 'final-bhms-pyqs'
  | 'aiapget-pyq'
  | 'ntet'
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
  | 'founder'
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

  // Third Professional BHMS (Official NCH CBDC — 9 Subjects: https://nch.org.in/Third-bhms)
  {
    code: 'HomUG-HMM-III',
    name: 'Homoeopathic Materia Medica',
    shortName: 'Materia Medica III',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Practical/Viva & Internal Assessment (FUE)',
    teachingHours: '200 hrs (150L + 50NL)',
    assessmentType: 'FUE',
    officialPdfUrl: 'https://nch.org.in/upload/Homoeopathic%20Materia%20Medica.pdf',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-OM-III',
    name: 'Organon of Medicine and Homoeopathic Philosophy',
    shortName: 'Organon III',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Practical/Clinical Case Discussion & Viva (FUE)',
    teachingHours: '200 hrs (150L + 50NL)',
    assessmentType: 'FUE',
    officialPdfUrl:
      'https://nch.org.in/upload/Organon%20of%20Medicine%20and%20Homeopathic%20Philosophy.pdf',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-R-III',
    name: 'Homoeopathic Repertory and Case Taking',
    shortName: 'Repertory III',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Repertorisation Practical/Viva & IA (FUE)',
    teachingHours: '150 hrs (100L + 50NL)',
    assessmentType: 'FUE',
    officialPdfUrl:
      'https://nch.org.in/upload/Homoeopathic%20Repertory%20and%20case%20taking.pdf',
    practicalComponent: true,
    aiapgetWeightage: 4,
  },
  {
    code: 'HomUG-PM-II',
    name: 'Practice of Medicine',
    shortName: 'Practice of Medicine',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure:
      'Internal Assessment in III BHMS (PA I/II + TT I/II Clinical/Viva; carried forward to IV BHMS FUE)',
    teachingHours: '220 hrs (120L + 100NL)',
    assessmentType: 'IA_ONLY',
    officialPdfUrl: 'https://nch.org.in/upload/Practice%20of%20Medicine.pdf',
    practicalComponent: true,
    aiapgetWeightage: 6,
  },
  {
    code: 'HomUG-Mod.Phar',
    urlSlug: 'essentials-of-pharmacology',
    name: 'Essentials of Pharmacology',
    shortName: 'Pharmacology',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure:
      'FUE: 1 Theory Paper (50 Marks: 5 MCQs, 3 SAQs, 3 LAQs) + Viva-Voce (40 Marks) + IA (10 Marks) = 100 Marks',
    teachingHours: '45 Lecture Hours (Term I: 26 hrs · Term II: 19 hrs)',
    assessmentType: 'FUE',
    officialPdfUrl: 'https://nch.org.in/upload/Essentials%20of%20Pharmacology.pdf',
    practicalComponent: false,
    aiapgetWeightage: 0,
  },
  {
    code: 'HomUG-SUR',
    officialCode: 'HomUG-Sur-II',
    name: 'Surgery',
    shortName: 'Surgery',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Clinical Surgical Examination & Instruments (FUE)',
    assessmentType: 'FUE',
    officialPdfUrl: 'https://nch.org.in/upload/Surgery.pdf',
    practicalComponent: true,
    aiapgetWeightage: 8,
  },
  {
    code: 'HomUG-OG',
    officialCode: 'HomUG-ObGy-II',
    name: 'Gynecology and Obstetrics',
    shortName: 'Gynecology & Obstetrics',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '2 Theory Papers + Clinical OSCE & Instruments Viva (FUE)',
    assessmentType: 'FUE',
    officialPdfUrl: 'https://nch.org.in/upload/Gynecology%20and%20Obstetrics.pdf',
    practicalComponent: true,
    aiapgetWeightage: 8,
  },
  {
    code: 'HomUG-CM-I',
    name: 'Community Medicine',
    shortName: 'Community Medicine',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper + Epidemiological Spotters & Field Viva (FUE)',
    teachingHours: '160 hrs (100L + 60NL)',
    assessmentType: 'FUE',
    officialPdfUrl: 'https://nch.org.in/upload/Community%20Medicine.pdf',
    practicalComponent: true,
    aiapgetWeightage: 9,
  },
  {
    code: 'HomUG-YOGA-III',
    officialCode: 'Hom UG-YOGA III',
    name: 'Yoga for Health Promotion',
    shortName: 'Yoga for Health Promotion',
    profYear: 'third_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: 'Mandatory Non-Exam / Internal Practical Assessment (20 Hours)',
    teachingHours: '20 hrs (Theory & Practical)',
    assessmentType: 'NON_EXAM',
    officialPdfUrl: 'https://nch.org.in/upload/NCH%203rd%20year%20yoga.pdf',
    practicalComponent: true,
    aiapgetWeightage: 0,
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
  {
    code: 'HomUG-SPM',
    name: 'Social and Preventive Medicine (SPM / Community Medicine)',
    shortName: 'SPM (Community Medicine)',
    profYear: 'final_prof',
    streamId: 'homoeopathy',
    nchPaperStructure: '1 Theory Paper (100 Marks) + Epidemiological Spotters & Field Viva',
    practicalComponent: true,
    aiapgetWeightage: 9,
  },
];

// Official NTA AIAPGET Homoeopathy 120-Question Subject Distribution
export const AIAPGET_SUBJECT_BLUEPRINT = [
  { subject: 'Homoeopathic Materia Medica', subjectCodes: ['HomUG-HMM-I', 'HomUG-HMM-II', 'HomUG-HMM-III', 'HomUG-HMM-IV'], questions: 16, marks: 64 },
  { subject: 'Organon of Medicine & Philosophy', subjectCodes: ['HomUG-OM-I', 'HomUG-OM-II', 'HomUG-OM-III', 'HomUG-OM-IV'], questions: 16, marks: 64 },
  { subject: 'Homoeopathic Repertory', subjectCodes: ['HomUG-R-I', 'HomUG-R-II', 'HomUG-R-III'], questions: 16, marks: 64 },
  { subject: 'Practice of Medicine', subjectCodes: ['HomUG-PM-II', 'HomUG-PM-III'], questions: 16, marks: 64 },
  { subject: 'Homoeopathic Pharmacy', subjectCodes: ['HomUG-HP'], questions: 12, marks: 48 },
  { subject: 'Community Medicine (PSM)', subjectCodes: ['HomUG-CM-I'], questions: 9, marks: 36 },
  { subject: 'Surgery', subjectCodes: ['HomUG-SUR'], questions: 8, marks: 32 },
  { subject: 'Obstetrics & Gynaecology', subjectCodes: ['HomUG-OG'], questions: 8, marks: 32 },
  { subject: 'Pathology & Microbiology', subjectCodes: ['HomUG-PAT'], questions: 5, marks: 20 },
  { subject: 'Human Anatomy', subjectCodes: ['HomUG-AN'], questions: 5, marks: 20 },
  { subject: 'Human Physiology & Biochemistry', subjectCodes: ['HomUG-PHY'], questions: 5, marks: 20 },
  { subject: 'Forensic Medicine & Toxicology', subjectCodes: ['HomUG-FMT'], questions: 4, marks: 16 },
];

export const AIAPGET_ARCHIVE_YEARS = [2025, 2024, 2023, 2022, 2021, 2020, 2019] as const;

export const ANSWER_KEY_STATUS_META: Record<
  AnswerKeyStatus,
  { label: string; toneClass: string; description: string }
> = {
  official_verified: {
    label: 'Official NTA Key Verified',
    toneClass: 'text-emerald-700 dark:text-emerald-400 font-semibold',
    description: 'Matched directly against the official NTA Final Answer Key.',
  },
  faculty_verified: {
    label: 'Faculty Textbook Verified',
    toneClass: 'text-brand-ink font-semibold',
    description: 'Verified by MD (Hom) subject faculty against standard prescribed textbooks.',
  },
  partial_verified: {
    label: 'Partially Verified Key',
    toneClass: 'text-amber-700 dark:text-amber-400 font-semibold',
    description: 'Only verified items show answers and count toward test scoring; unverified items remain unmarked.',
  },
  unverified: {
    label: 'Answer Key Pending Verification',
    toneClass: 'text-ink-secondary font-medium',
    description: 'No official answer key has been verified yet. Answers are never assumed or guessed.',
  },
};

export const AYUSH_COURSES: Array<{
  id: AyushCourseId;
  name: string;
  fullName: string;
  curriculumReady: boolean;
  summary: string;
}> = [
  {
    id: 'BHMS',
    name: 'BHMS',
    fullName: 'Bachelor of Homoeopathic Medicine & Surgery',
    curriculumReady: true,
    summary: 'Full NCH CBDC curriculum, digital notes, clinical cases, university PYQs & AIAPGET Homoeopathy.',
  },
  {
    id: 'BAMS',
    name: 'BAMS',
    fullName: 'Bachelor of Ayurvedic Medicine & Surgery',
    curriculumReady: false,
    summary: 'NCISM Ayurveda curriculum architecture ready—full subject modules expanding soon.',
  },
  {
    id: 'BUMS',
    name: 'BUMS',
    fullName: 'Bachelor of Unani Medicine & Surgery',
    curriculumReady: false,
    summary: 'Unani academic pathway expandable—register your profile for upcoming modules.',
  },
  {
    id: 'BSMS',
    name: 'BSMS',
    fullName: 'Bachelor of Siddha Medicine & Surgery',
    curriculumReady: false,
    summary: 'Siddha academic pathway expandable—register your profile for upcoming modules.',
  },
  {
    id: 'BNYS',
    name: 'BNYS',
    fullName: 'Bachelor of Naturopathy & Yogic Sciences',
    curriculumReady: false,
    summary: 'Naturopathy & Yogic Sciences track planned for upcoming releases.',
  },
  {
    id: 'Other',
    name: 'Other',
    fullName: 'Other AYUSH / Allied Medical Track',
    curriculumReady: false,
    summary: 'General medical entrance, postgraduate, or interdisciplinary learner.',
  },
];

export const BHMS_ACADEMIC_STATUS_OPTIONS: Array<{
  id: AcademicStatusId;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'first_prof',
    label: '1st Professional',
    shortLabel: '1st Prof',
    description: 'Anatomy, Physiology, Homoeopathic Pharmacy, Organon I & Materia Medica I',
  },
  {
    id: 'second_prof',
    label: '2nd Professional',
    shortLabel: '2nd Prof',
    description: 'Pathology & Microbiology, FMT, Organon II & Materia Medica II',
  },
  {
    id: 'third_prof',
    label: '3rd Professional',
    shortLabel: '3rd Prof',
    description: 'Surgery, Obs & Gynae, Community Medicine, Organon III & Materia Medica III',
  },
  {
    id: 'final_prof',
    label: 'Final Professional',
    shortLabel: 'Final Prof',
    description: 'Practice of Medicine, Repertory II, Organon IV & Materia Medica IV',
  },
  {
    id: 'intern',
    label: 'Intern',
    shortLabel: 'Intern',
    description: 'Compulsory rotating internship—clinical case practice + AIAPGET preparation',
  },
  {
    id: 'passout',
    label: 'Passout / Graduate',
    shortLabel: 'Passout',
    description: 'BHMS graduate focusing on AIAPGET PG entrance, revision & full mock tests',
  },
  {
    id: 'other',
    label: 'Other',
    shortLabel: 'Other',
    description: 'Postgraduate student, practitioner, or general academic learner',
  },
];

export const GENERAL_ACADEMIC_STATUS_OPTIONS: Array<{
  id: AcademicStatusId;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'intern',
    label: 'Intern',
    shortLabel: 'Intern',
    description: 'Completing clinical internship while preparing for postgraduate entrance',
  },
  {
    id: 'passout',
    label: 'Passout / Graduate',
    shortLabel: 'Passout',
    description: 'Graduate preparing for AYUSH postgraduate entrance or competitive exams',
  },
  {
    id: 'other',
    label: 'Undergraduate / Other',
    shortLabel: 'Student / Other',
    description: 'Year-wise syllabus unlocks automatically as this course curriculum is launched',
  },
];

export const CURRICULUM_SUBGOALS: Array<{ id: string; label: string }> = [
  { id: 'cbdc_curriculum', label: 'CBDC-based curriculum' },
  { id: 'competency_learning', label: 'Competency-wise learning' },
  { id: 'subject_notes', label: 'Subject-wise notes' },
  { id: 'university_pyqs', label: 'University PYQs' },
  { id: 'internal_exam', label: 'Internal examination preparation' },
  { id: 'prof_exam', label: 'Professional examination preparation' },
  { id: 'practical_viva', label: 'Practical and viva' },
];

export const AIAPGET_SUBGOALS: Array<{ id: string; label: string }> = [
  { id: 'aiapget_pyqs', label: 'Previous year papers' },
  { id: 'aiapget_mcqs', label: 'Subject-wise MCQs' },
  { id: 'aiapget_mocks', label: 'Mock tests' },
  { id: 'aiapget_full_tests', label: 'Full-length tests' },
  { id: 'aiapget_explanations', label: 'Explanations' },
  { id: 'aiapget_revision', label: 'Revision and performance analysis' },
];

export const AIAPGET_TARGET_YEARS = ['2026', '2027', '2028', '2029', '2030'] as const;

export function calculateProfileCompletion(profile: Partial<UserProfile>): {
  pct: number;
  completedFields: number;
  totalFields: number;
  missingLabels: string[];
} {
  const isAiapgetTrack =
    profile.goalTrack === 'aiapget_only' || profile.goalTrack === 'both';

  const checks: Array<{ label: string; filled: boolean }> = [
    { label: 'Full Name', filled: Boolean(profile.fullName && profile.fullName.trim().length >= 2) },
    { label: 'Course', filled: Boolean(profile.course) },
    { label: 'Academic Status', filled: Boolean(profile.academicStatus) },
    { label: 'Learning Goal', filled: Boolean(profile.goalTrack && (profile.learningGoals?.length || 0) > 0) },
    { label: 'College / University', filled: Boolean(profile.college && profile.college.trim().length >= 2) },
    { label: 'Current Academic Session', filled: Boolean(profile.session && profile.session.trim().length >= 2) },
    { label: 'Admission Year', filled: Boolean(profile.admissionYear && profile.admissionYear.trim().length >= 4) },
    {
      label: 'Expected Completion Year',
      filled: Boolean(profile.expectedCompletionYear && profile.expectedCompletionYear.trim().length >= 4),
    },
  ];

  if (isAiapgetTrack) {
    checks.push(
      { label: 'AIAPGET Target Year', filled: Boolean(profile.aiapgetTargetYear) },
      { label: 'AIAPGET Preparation Level', filled: Boolean(profile.aiapgetPrepLevel) },
      { label: 'AIAPGET Study Mode', filled: Boolean(profile.aiapgetPreferredMode) }
    );
  }

  const completedFields = checks.filter((c) => c.filled).length;
  const totalFields = checks.length;
  const pct = Math.round((completedFields / totalFields) * 100);
  const missingLabels = checks.filter((c) => !c.filled).map((c) => c.label);
  return { pct, completedFields, totalFields, missingLabels };
}

export function deriveLegacyProfYear(
  status: AcademicStatusId | undefined,
  goalTrack: GoalTrackId | undefined,
  currentRole?: UserRole
): ProfYearId {
  if (currentRole === 'faculty') return 'faculty';
  if (status === 'first_prof' || status === 'second_prof' || status === 'third_prof' || status === 'final_prof') {
    return status;
  }
  if (goalTrack === 'aiapget_only' || status === 'passout' || status === 'intern') {
    return 'aiapget';
  }
  return 'final_prof';
}

export function getEffectiveAcademicStatus(profile: UserProfile): AcademicStatusId {
  if (profile.academicStatus) return profile.academicStatus;
  if (
    profile.profYear === 'first_prof' ||
    profile.profYear === 'second_prof' ||
    profile.profYear === 'third_prof' ||
    profile.profYear === 'final_prof'
  ) {
    return profile.profYear;
  }
  if (profile.profYear === 'aiapget') return 'passout';
  return 'other';
}

export function getEffectiveGoalTrack(profile: UserProfile): GoalTrackId {
  if (profile.goalTrack) return profile.goalTrack;
  if (profile.profYear === 'aiapget') return 'aiapget_only';
  return 'curriculum_only';
}

export type CurriculumAccessMode =
  | 'student_locked'
  | 'revision_library'
  | 'admin_all'
  | 'public_preview';

export interface CurriculumAccessPolicy {
  mode: CurriculumAccessMode;
  lockedProfYear: BhmsProfYear | null;
  defaultProfYear: BhmsProfYear | null;
  canSwitchYears: boolean;
  label: string;
}

function isBhmsProfYearStatus(status: AcademicStatusId): status is BhmsProfYear {
  return (
    status === 'first_prof' ||
    status === 'second_prof' ||
    status === 'third_prof' ||
    status === 'final_prof'
  );
}

export function getCurriculumAccessPolicy(
  profile: UserProfile | null,
  isFacultyOrAdmin: boolean
): CurriculumAccessPolicy {
  if (isFacultyOrAdmin) {
    const profileStatus = profile ? getEffectiveAcademicStatus(profile) : 'other';
    const preferredYear = isBhmsProfYearStatus(profileStatus) ? profileStatus : null;
    return {
      mode: 'admin_all',
      lockedProfYear: null,
      defaultProfYear: preferredYear,
      canSwitchYears: true,
      label: 'Admin & Editorial View · All Professional Years',
    };
  }

  if (!profile) {
    return {
      mode: 'public_preview',
      lockedProfYear: null,
      defaultProfYear: null,
      canSwitchYears: true,
      label: 'Public Curriculum Preview',
    };
  }

  const effectiveStatus = getEffectiveAcademicStatus(profile);

  if (isBhmsProfYearStatus(effectiveStatus)) {
    return {
      mode: 'student_locked',
      lockedProfYear: effectiveStatus,
      defaultProfYear: effectiveStatus,
      canSwitchYears: false,
      label: PROF_YEAR_LABELS[effectiveStatus].title,
    };
  }

  if (effectiveStatus === 'intern' || effectiveStatus === 'passout') {
    return {
      mode: 'revision_library',
      lockedProfYear: null,
      defaultProfYear: null,
      canSwitchYears: true,
      label:
        effectiveStatus === 'intern'
          ? 'Intern Revision & Curriculum Library · All 4 Professional Years'
          : 'Graduate / AIAPGET Revision Library · All 4 Professional Years',
    };
  }

  return {
    mode: 'public_preview',
    lockedProfYear: null,
    defaultProfYear: null,
    canSwitchYears: true,
    label: 'BHMS Curriculum Library',
  };
}



