import type { AppView } from '../types/academy';

export const SITE_ORIGIN = 'https://ayushuniverse.in';
export const SITE_NAME = 'AYUSH Universe';
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.jpg`;
export const OG_IMAGE_ALT =
  'AYUSH Universe academic study desk with classical Homoeopathy texts, botanical Materia Medica sketches, and brass compass';

export interface SeoFaqItem {
  id: string;
  question: string;
  answer: string;
  ctaLabel?: string;
  ctaView?: AppView;
}

/**
 * Single source of truth for both the visible Homepage FAQ accordion
 * and the Homepage FAQPage JSON-LD structured data.
 */
export const HOMEPAGE_SEO_FAQS: SeoFaqItem[] = [
  {
    id: 'what-is-ayush-universe',
    question: 'What is AYUSH Universe and who is it built for?',
    answer:
      'AYUSH Universe is a structured digital learning and exam preparation platform for BHMS undergraduates (1st to Final Professional) and AIAPGET Homoeopathy aspirants across India. It brings together the NCH CBDC 2022 curriculum, subject-wise digital notes, solved university PYQs with model answers, and NTA-style Computer-Based Test (CBT) mock exams.',
    ctaLabel: 'Explore BHMS Curriculum',
    ctaView: 'cbdc',
  },
  {
    id: 'bhms-pyq-model-answers',
    question: 'Are BHMS university previous year question papers provided with model answers?',
    answer:
      'Yes. AYUSH Universe organizes original BHMS university previous year questions year-wise and subject-wise across 1st, 2nd, 3rd, and Final Professional examinations—including dedicated solved banks for 3rd BHMS Surgery, 3rd BHMS Organon of Medicine, and all five Final BHMS subjects with structured, exam-oriented model answers.',
    ctaLabel: 'Browse University PYQs',
    ctaView: 'university-pyqs',
  },
  {
    id: 'nch-cbdc-alignment',
    question: 'Is the syllabus aligned with the latest NCH CBDC Regulations 2022?',
    answer:
      'Yes. All 24 BHMS subjects across First, Second, Third, and Final Professional years follow the official National Commission for Homoeopathy (NCH) Competency-Based Dynamic Curriculum (CBDC) Regulations 2022, complete with subject codes, theory/practical paper structures, and Miller competency levels.',
    ctaLabel: 'Open CBDC Explorer',
    ctaView: 'cbdc',
  },
  {
    id: 'aiapget-homoeopathy-cbt',
    question: 'How does AYUSH Universe prepare students for AIAPGET Homoeopathy?',
    answer:
      'Aspirants can practice year-wise AIAPGET Homoeopathy previous year papers and full-length 120-question NTA-style CBT mock tests using the official +4/-1 marking scheme, timed question palette, subject-wise weightage blueprint, and source-labeled MCQ explanations.',
    ctaLabel: 'Start AIAPGET CBT Prep',
    ctaView: 'aiapget-pyq',
  },
  {
    id: 'subject-notes-coverage',
    question: 'What subjects are covered in the BHMS digital notes and clinical sections?',
    answer:
      'Study resources span foundational, paraclinical, and clinical BHMS subjects—including Human Anatomy, Physiology & Biochemistry, Homoeopathic Pharmacy, Pathology, Forensic Medicine & Toxicology, Surgery, Gynecology & Obstetrics, Community Medicine (SPM), Organon of Medicine, Homoeopathic Materia Medica, Repertory, and Practice of Medicine.',
    ctaLabel: 'Read Digital Notes',
    ctaView: 'notes',
  },
  {
    id: 'who-founded-ayush-universe',
    question: 'Who founded AYUSH Universe and oversees its academic direction?',
    answer:
      'AYUSH Universe was founded and created by Dr. Harshika Singh (BHMS, MD Hom. Scholar) as an academic initiative to make authentic, textbook-grounded homoeopathic study materials, classical Organon references, and structured exam preparation accessible to students nationwide.',
    ctaLabel: 'Meet Dr. Harshika Singh',
    ctaView: 'founder',
  },
  {
    id: 'free-access-and-bookmarks',
    question: 'Can students study BHMS PYQs and notes for free without an account?',
    answer:
      'Yes. Core BHMS curriculum exploration, digital notes, solved university PYQ banks, and AIAPGET overview guides are openly accessible to students. Signing in with Google is optional and unlocks cloud-synced question bookmarks, competency progress tracking, and CBT mock test score history.',
    ctaLabel: 'Explore Final BHMS PYQs',
    ctaView: 'final-bhms-pyqs',
  },
  {
    id: 'other-ayush-streams',
    question: 'Does AYUSH Universe support BAMS, BUMS, BSMS, and BNYS courses?',
    answer:
      'BHMS (Homoeopathy) is currently live in complete academic depth from 1st Professional through AIAPGET postgraduate entrance. The platform architecture is also prepared for BAMS, BUMS, BSMS, and BNYS tracks, which will expand progressively in upcoming curriculum releases.',
    ctaLabel: 'About AYUSH Universe',
    ctaView: 'about',
  },
];
