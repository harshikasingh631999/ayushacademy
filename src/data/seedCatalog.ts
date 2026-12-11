import type {
  AiapgetPaper,
  AyushStream,
  ClinicalCase,
  CurriculumNode,
  FacultyProfile,
  PracticalVivaModule,
  QuestionItem,
  StudyNote,
  TestDefinition,
} from '../types/academy';
import {
  OTHER_THIRD_PROF_CURRICULUM_NODES,
  PHARMACOLOGY_CURRICULUM_NODES,
  PHARMACOLOGY_OFFICIAL_NOTES,
} from './thirdProfOfficialSyllabus';
import {
  AIAPGET_2025_PAPER_RECORD,
  AIAPGET_2025_QUESTIONS,
  AIAPGET_2025_TEST_DEFINITION,
} from './aiapget2025Paper';
import {
  AIAPGET_2024_PAPER_RECORD,
  AIAPGET_2024_QUESTIONS,
  AIAPGET_2024_TEST_DEFINITION,
} from './aiapget2024Paper';
import {
  AIAPGET_2023_PAPER_RECORD,
  AIAPGET_2023_QUESTIONS,
  AIAPGET_2023_TEST_DEFINITION,
} from './aiapget2023Paper';
import {
  AIAPGET_2022_PAPER_RECORD,
  AIAPGET_2022_QUESTIONS,
  AIAPGET_2022_TEST_DEFINITION,
} from './aiapget2022Paper';
import {
  AIAPGET_2021_PAPER_RECORD,
  AIAPGET_2021_QUESTIONS,
  AIAPGET_2021_TEST_DEFINITION,
} from './aiapget2021Paper';
import {
  AIAPGET_2020_PAPER_RECORD,
  AIAPGET_2020_QUESTIONS,
  AIAPGET_2020_TEST_DEFINITION,
} from './aiapget2020Paper';
import { THORAX_ANATOMY_STUDY_NOTE } from './anatomyThoraxNotes';
import { PATHOLOGY_INFLAMMATION_STUDY_NOTE } from './pathologyInflammationNotes';

export const VISUAL_ASSETS = {
  readingRoom: '/src/assets/images/clay_cbt_engine_1796732317750.jpg',
};

export const INITIAL_STREAMS: AyushStream[] = [
  {
    id: 'homoeopathy',
    code: 'BHMS',
    name: 'Homoeopathy',
    description:
      'Active flagship discipline covering First to Final Professional BHMS under NCH CBDC Regulations 2022 and NTA AIAPGET Homoeopathy.',
    active: true,
  },
  {
    id: 'ayurveda',
    code: 'BAMS',
    name: 'Ayurveda',
    description:
      'Isolated stream architecture prepared for NCISM BAMS syllabus, Samhita study modules, and AIAPGET Ayurveda expansion (Phase 8).',
    active: false,
  },
  {
    id: 'unani',
    code: 'BUMS',
    name: 'Unani',
    description:
      'Isolated stream architecture prepared for BUMS undergraduate curriculum and AIAPGET Unani preparation (Phase 8).',
    active: false,
  },
  {
    id: 'siddha',
    code: 'BSMS',
    name: 'Siddha',
    description:
      'Isolated stream architecture prepared for BSMS undergraduate curriculum and AIAPGET Siddha preparation (Phase 8).',
    active: false,
  },
];

// Official NCH CBDC Regulations 2022 Subject Codes & Structured Learning Nodes
// Note: Subject prefixes (HomUG-AN, HomUG-PHY, HomUG-HP, HomUG-OM-I..IV, HomUG-HMM-I..IV,
// HomUG-R-I..II, HomUG-PAT, HomUG-FMT, HomUG-SUR, HomUG-OG, HomUG-CM-I, HomUG-PM-III)
// follow NCH Homoeopathy Degree Course (BHMS) Regulations 2022.
export const INITIAL_CURRICULUM_NODES: CurriculumNode[] = [
  {
    id: 'node_om1_mission',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-OM-I',
    subjectName: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
    unit: 'Unit I — Introduction to Organon & Cardinal Principles',
    chapter: 'Aphorisms 1–6: Physician’s Mission & Unprejudiced Observer',
    topic: 'Highest Ideal of Cure, Physician’s Mission & Knowledge of Disease',
    competencyCode: 'HomUG-OM-I-U1',
    description:
      'Explain Hahnemann’s concept of the physician’s high and only mission (§1), highest ideal of cure (§2), requisite knowledge of the physician (§3), preserver of health (§4), exciting/fundamental causes (§5), and the unprejudiced observer (§6).',
    learningObjectives: [
      'Define the rapid, gentle, and permanent restoration of health as stated in Aphorism 2.',
      'Differentiate exciting causes, maintaining causes (causa occasionalis), and fundamental miasmatic causes.',
      'Illustrate clinical attitudes required of an unprejudiced observer during case recording.',
    ],
    expectedOutcomes:
      'Student articulates foundational philosophical principles of Homoeopathy with accurate aphorism citations in written and viva assessments.',
    millerLevel: 'Knows How',
    tlMethods: 'Interactive Lecture, Small Group Discussion, Classical Text Seminar',
    assessmentMethods: 'Structured Essay (LAQ/SAQ), MCQ Quiz, Viva-Voce',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-OM-I)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_an_brachial',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-AN',
    subjectName: 'Human Anatomy, Histology & Embryology',
    unit: 'Unit II — Upper Limb Gross Anatomy',
    chapter: 'Axilla & Brachial Plexus',
    topic: 'Formation, Branches, Relations & Clinical Lesions of Brachial Plexus',
    competencyCode: 'HomUG-AN-UL-BP',
    description:
      'Describe the roots, trunks, divisions, cords, and terminal branches of the brachial plexus (C5–T1) and correlate upper trunk (Erb’s palsy) and lower trunk (Klumpke’s paralysis) injuries.',
    learningObjectives: [
      'Draw and label a schematic diagram of the brachial plexus from roots to terminal nerves.',
      'Identify clinical deformities associated with Erb-Duchenne and Klumpke’s palsies.',
      'Relate axillary artery segments to the medial, lateral, and posterior cords.',
    ],
    expectedOutcomes:
      'Student reproduces labeled plexus schematics and identifies nerve-root deficits in OSPE spotters and university long questions.',
    millerLevel: 'Shows How',
    tlMethods: 'Dissection Demonstration, Prosected Specimen Study, Diagrammatic Tutorial',
    assessmentMethods: 'OSPE Spotters, Structured Diagram Question, Dissection Viva',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-AN)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_phy_cardiac',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-PHY',
    subjectName: 'Human Physiology & Biochemistry',
    unit: 'Unit III — Cardiovascular Physiology',
    chapter: 'Cardiac Cycle & Electrocardiography',
    topic: 'Mechanical Phases of Cardiac Cycle, Heart Sounds & Normal ECG Waves',
    competencyCode: 'HomUG-PHY-CVS-CC',
    description:
      'Explain pressure-volume changes during ventricular systole and diastole, genesis of heart sounds (S1–S4), and physiological correlation with P-QRS-T complexes of a standard 12-lead ECG.',
    learningObjectives: [
      'Sequence isovolumetric contraction, rapid ejection, isovolumetric relaxation, and filling phases.',
      'Correlate closure of AV and semilunar valves with S1 and S2 auscultatory findings.',
      'State normal durations of PR interval, QRS complex, and QT interval.',
    ],
    expectedOutcomes:
      'Student interprets Wiggers diagram relationships and basic normal ECG intervals in theory and practical viva.',
    millerLevel: 'Knows How',
    tlMethods: 'Physiology Lecture, Wiggers Diagram Workshop, Clinical Auscultation Lab',
    assessmentMethods: 'Short Notes, Practical Viva, Objective MCQ Evaluation',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-PHY)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_hp_scales',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HP',
    subjectName: 'Homoeopathic Pharmacy',
    unit: 'Unit IV — Potentisation & Scales of Preparation',
    chapter: 'Decimal, Centesimal & Fifty Millesimal (LM) Scales',
    topic: 'Drug-to-Vehicle Ratios, Succussion, Trituration & 50-Millesimal Scale',
    competencyCode: 'HomUG-HP-POT',
    description:
      'Compare Decimal (1:9, Hering), Centesimal (1:99, Hahnemann 5th ed.), and Fifty Millesimal / LM (1:50,000, Hahnemann 6th ed.) scales of potentisation, including mother tincture preparation and vehicle standards.',
    learningObjectives: [
      'Calculate dilution ratios across X, C, and LM potencies.',
      'Describe Hahnemann’s 6th Edition preparation steps for 0/1 (LM1) from 3C trituration.',
      'Identify standard vehicles (sugar of milk, purified water, dispensing alcohol) per HPI.',
    ],
    expectedOutcomes:
      'Student accurately prepares trituration/dilution protocols in pharmacy practicals and differentiates scales in theory exams.',
    millerLevel: 'Shows How',
    tlMethods: 'Pharmacy Lab Practical, HPI Monograph Review, Demonstration',
    assessmentMethods: 'Practical Potentisation Exercise, Spotters, Theory SAQ/MCQ',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-HP)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_hmm1_polychrest',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HMM-I',
    subjectName: 'Homoeopathic Materia Medica — I',
    unit: 'Unit II — Introductory Drug Pictures',
    chapter: 'Aconitum napellus, Arnica montana & Calendula officinalis',
    topic: 'Sphere of Action, Guiding Symptoms & Modalities of Acute Remedies',
    competencyCode: 'HomUG-HMM-I-ACU',
    description:
      'Analyze source, common name, proving background, guiding characteristic symptoms, and thermal/time modalities of introductory First Professional medicines including Aconitum napellus and Arnica montana.',
    learningObjectives: [
      'Distinguish sudden violent onset with intense fear of death in Aconitum napellus.',
      'Identify bruised, sore sensation and trauma indications of Arnica montana.',
      'Compare acute inflammatory presentations of Aconitum napellus and Belladonna.',
    ],
    expectedOutcomes:
      'Student summarizes drug pictures systematically using Constitution, Mental Generals, Physical Generals, Particulars, and Modalities.',
    millerLevel: 'Knows How',
    tlMethods: 'Drug Picture Seminar, Comparative Charting, Classical Materia Medica Reading',
    assessmentMethods: 'Long Answer Drug Picture, Comparative Short Notes, Viva',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-HMM-I)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_pat_inflammation',
    streamId: 'homoeopathy',
    profYear: 'second_prof',
    subjectCode: 'HomUG-PAT',
    subjectName: 'Pathology & Microbiology',
    unit: 'Unit I — General Pathology',
    chapter: 'Acute & Chronic Inflammation',
    topic: 'Vascular & Cellular Events, Chemical Mediators & Granulomatous Inflammation',
    competencyCode: 'HomUG-PAT-INF',
    description:
      'Explain hemodynamic changes, leukocyte extravasation (margination, rolling, adhesion, transmigration, chemotaxis), arachidonic acid mediators, and morphologic hallmarks of caseating vs non-caseating granulomas.',
    learningObjectives: [
      'Differentiate exudate from transudate by specific gravity, protein content, and cellularity.',
      'Describe the cellular composition of a tuberculous granuloma.',
      'Correlate cardinal clinical signs of inflammation with underlying vascular mechanisms.',
    ],
    expectedOutcomes:
      'Student identifies inflammatory tissue sections under microscopy and explains pathophysiologic cascades.',
    millerLevel: 'Knows How',
    tlMethods: 'Histopathology Microscopy, Case-Based Discussion, Lecture',
    assessmentMethods: 'Slide Spotters, Structured Long Answer, MCQ Assessment',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-PAT)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_fmt_toxicology',
    streamId: 'homoeopathy',
    profYear: 'second_prof',
    subjectCode: 'HomUG-FMT',
    subjectName: 'Forensic Medicine & Toxicology',
    unit: 'Unit III — Clinical & Forensic Toxicology',
    chapter: 'Metallic & Plant Poisons',
    topic: 'Arsenic, Organophosphorus & Deliriant Plant Poisoning (Datura)',
    competencyCode: 'HomUG-FMT-TOX',
    description:
      'Detail fatal dose, fatal period, clinical presentation, post-mortem appearances, and medico-legal management of acute/chronic arsenic poisoning and anticholinergic Datura poisoning.',
    learningObjectives: [
      'Recognize Aldrich-Mees lines, rain-drop pigmentation, and rice-water stools in arsenic toxicity.',
      'Summarize emergency decontamination and chelating antidotes (BAL/DMPS).',
      'Describe medico-legal duties of a registered medical practitioner in suspected poisoning.',
    ],
    expectedOutcomes:
      'Student identifies toxicological specimens and outlines legal reporting duties accurately.',
    millerLevel: 'Knows How',
    tlMethods: 'Museum Specimen Demonstration, Medico-Legal Case Review',
    assessmentMethods: 'Toxicology Spotters, Short Notes, Viva-Voce',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-FMT)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_sur_ulcers',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-SUR',
    subjectName: 'Surgery (General Surgery, ENT, Ophthalmology, Dentistry & Therapeutics)',
    unit: 'Unit I — Principles of General Surgery',
    chapter: 'Ulcers, Sinuses & Fistulae',
    topic: 'Clinical Classification, Edge Morphology & Surgical Examination of Ulcers',
    competencyCode: 'HomUG-SUR-ULC',
    description:
      'Classify clinical ulcers by edge morphology (sloping, undermined, punched-out, raised/beaded, everted), describe bedside examination sequence, and recognize surgical referral criteria alongside homoeopathic adjuvant scope.',
    learningObjectives: [
      'Match all five classic ulcer edges to their prototype etiologies (healing, tuberculous, syphilitic, rodent/BCC, squamous cell carcinoma).',
      'Perform systematic inspection and palpation of floor, base, surrounding skin, and regional lymph nodes.',
      'Identify red-flag features mandating biopsy and surgical intervention.',
    ],
    expectedOutcomes:
      'Student demonstrates structured ulcer examination during surgical clinical postings and OSCE stations.',
    millerLevel: 'Shows How',
    tlMethods: 'Bedside Clinical Posting, OSCE Practice, Case Seminar',
    assessmentMethods: 'Clinical Short Case, OSCE Checklist, Theory LAQ/SAQ',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-SUR)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_og_pph',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-OG',
    subjectName: 'Obstetrics & Gynaecology (including Infant Care & Homoeopathic Therapeutics)',
    unit: 'Unit II — Normal & Abnormal Labour',
    chapter: 'Antepartum & Postpartum Haemorrhage',
    topic: 'Differentiation of Placenta Praevia vs Abruptio Placentae & Emergency Referral',
    competencyCode: 'HomUG-OG-APH',
    description:
      'Distinguish clinical presentation, uterine tone, fetal heart status, and diagnostic approach between placenta praevia and abruptio placentae, emphasizing prompt obstetric emergency management.',
    learningObjectives: [
      'Contrast painless causeless recurrent bright-red bleeding with painful dark concealed/revealed bleeding.',
      'State why per-vaginal examination is strictly contraindicated before ruling out placenta praevia.',
      'Outline maternal stabilization and obstetric referral protocols.',
    ],
    expectedOutcomes:
      'Student differentiates APH causes rapidly in written tables, viva, and clinical triage scenarios.',
    millerLevel: 'Knows How',
    tlMethods: 'Clinical Ward Teaching, Comparative Case Discussion',
    assessmentMethods: 'Differentiate-Between Question, Clinical Viva, MCQ',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-OG)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_cm_epidemiology',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-CM-I',
    subjectName: 'Community Medicine (Preventive & Social Medicine)',
    unit: 'Unit II — Principles of Epidemiology & Screening',
    chapter: 'Epidemiological Study Designs & Screening Test Validity',
    topic: 'Sensitivity, Specificity, Predictive Values, Case-Control & Cohort Studies',
    competencyCode: 'HomUG-CM-EPI',
    description:
      'Compute and interpret sensitivity, specificity, positive/negative predictive values, odds ratio, and relative risk; distinguish levels of prevention (primordial, primary, secondary, tertiary).',
    learningObjectives: [
      'Construct a 2x2 contingency table and calculate sensitivity and specificity.',
      'Explain how disease prevalence alters positive predictive value.',
      'Classify public health interventions across the four levels of prevention.',
    ],
    expectedOutcomes:
      'Student solves epidemiological numericals reliably for both BHMS University and AIAPGET exams.',
    millerLevel: 'Knows How',
    tlMethods: 'Epidemiology Problem-Solving Tutorial, Field Survey Orientation',
    assessmentMethods: 'Numerical Problems, Short Notes, AIAPGET-Style MCQs',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-CM-I)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_pm_copd_asthma',
    streamId: 'homoeopathy',
    profYear: 'final_prof',
    subjectCode: 'HomUG-PM-III',
    subjectName: 'Practice of Medicine (including Paediatrics, Psychiatry, Dermatology & Therapeutics)',
    unit: 'Unit I — Respiratory System Medicine',
    chapter: 'Obstructive Airway Diseases',
    topic: 'Bronchial Asthma vs COPD: Pathophysiology, Spirometry & Clinical Approach',
    competencyCode: 'HomUG-PM-RESP',
    description:
      'Compare reversible airway obstruction in bronchial asthma against progressive airflow limitation in COPD, interpret FEV1/FVC spirometry ratios, identify acute exacerbation red flags, and map individualized constitutional therapeutics.',
    learningObjectives: [
      'Interpret post-bronchodilator FEV1/FVC < 0.70 and reversibility criteria (>12% and >200 mL).',
      'Differentiate chronic bronchitis and emphysema phenotypes clinically.',
      'Recognize emergency signs of status asthmaticus requiring immediate critical care.',
    ],
    expectedOutcomes:
      'Student integrates modern respiratory diagnostics with structured homoeopathic case analysis.',
    millerLevel: 'Does',
    tlMethods: 'OPD/IPD Bedside Case Taking, Spirometry Interpretation, Clinical Seminar',
    assessmentMethods: 'Long Bedside Case, Viva-Voce, Clinical Vignette MCQs',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-PM-III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_rep_kent_bog',
    streamId: 'homoeopathy',
    profYear: 'final_prof',
    subjectCode: 'HomUG-R-II',
    subjectName: 'Homoeopathic Repertory & Case Taking — II',
    unit: 'Unit II — Classical Repertories & Repertorisation',
    chapter: 'Kent’s Repertory, Boenninghausen’s TPB & Boger-Boenninghausen (BBCR)',
    topic: 'Philosophical Background, Plan & Construction, Gradation and Case Selection',
    competencyCode: 'HomUG-R-II-REP',
    description:
      'Compare Kent’s General-to-Particular deductive structure (3 grades), Boenninghausen’s Doctrine of Complete Symptom & Concordances (5 grades), and Boger’s Pathological Generals & Time Dimension (BBCR).',
    learningObjectives: [
      'Select the optimal repertory based on symptom availability (mentals/generals vs complete concomitant/pathological picture).',
      'State exact typography and numerical value of grades across Kent, TPB, and BBCR.',
      'Execute systematic totality construction and elimination method.',
    ],
    expectedOutcomes:
      'Student justifies repertory choice and performs accurate manual repertorisation in Final Prof practical exams.',
    millerLevel: 'Shows How',
    tlMethods: 'Repertory Workshop, Case-Based Repertorisation Lab',
    assessmentMethods: 'Repertorisation Practical Sheet, Comparative Tables, Viva',
    curriculumVersion: 'NCH CBDC BHMS Regulations 2022 (HomUG-R-II)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  ...PHARMACOLOGY_CURRICULUM_NODES,
  ...OTHER_THIRD_PROF_CURRICULUM_NODES,
];

export const INITIAL_NOTES: StudyNote[] = [
  {
    id: 'note_om1_aphorisms',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-OM-I',
    subjectName: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
    unit: 'Unit I — Introduction to Organon & Cardinal Principles',
    chapter: 'Aphorisms 1–6',
    topic: 'Physician’s Mission, Ideal of Cure & Unprejudiced Observer',
    competencyCode: 'HomUG-OM-I-U1',
    title: 'Aphorisms 1–6: Foundational Duties of the Homoeopathic Physician',
    category: 'Detailed Notes',
    format: 'typed',
    accessTier: 'free',
    summary:
      'Comprehensive exam-oriented breakdown of Hahnemann’s opening six aphorisms from the 5th and 6th editions of Organon of Medicine with viva pointers and clinical correlations.',
    content: `## 1. Aphorism 1 — Mission of the Physician
"The physician's high and only mission is to restore the sick to health, to cure, as it is termed."
- **Footnote to §1**: Hahnemann explicitly rejects theoretical speculation (*theoretic medicine*) and abstract system-building that fails to heal the suffering patient.
- **Exam Focus**: Quote the exact wording and highlight the footnote distinction between clinical healing and speculative hypotheses.

## 2. Aphorism 2 — Highest Ideal of Cure
The highest ideal of cure is **rapid, gentle, and permanent** restoration of health, or removal and annihilation of the disease in its whole extent, in the **shortest, most reliable, and most harmless way**, on easily comprehensible principles.
- **Key Attributes**:
  1. Rapid (without unnecessary delay)
  2. Gentle (non-violent, minimal aggravation)
  3. Permanent (addressing dynamic derangement, not mere palliation)
  4. Shortest, most reliable, most harmless way

## 3. Aphorism 3 — Requisite Knowledge of the Physician
A true practitioner of the healing art must clearly perceive four domains:
1. **Knowledge of Disease**: What is to be cured in diseases in every individual case (*indication*).
2. **Knowledge of Medicines**: What is curative in each individual medicine (*Materia Medica*).
3. **Application of Medicine to Disease**: How to adapt the curative power to the morbid state—selecting the exact remedy, appropriate preparation, exact dose, and proper repetition.
4. **Knowledge of Obstacles to Recovery**: Recognizing maintaining causes (*causa occasionalis*) and removing them so restoration remains permanent.

## 4. Aphorism 4 & 5 — Preserver of Health & Causes of Disease
- **§4**: The physician is likewise a *preserver of health* when knowledgeable about things that derange health and how to remove them from healthy persons (hygiene, lifestyle, preventive medicine).
- **§5**: Investigation requires noting the **most probable exciting cause** (in acute diseases) and the **most significant points in the whole history of a chronic disease** to discover its **fundamental cause** (usually a chronic miasm), alongside physical constitution, moral/intellectual character, occupation, habits, social/domestic relations, age, and sexual function.

## 5. Aphorism 6 — The Unprejudiced Observer
The unprejudiced observer perceives nothing in each individual disease except the **changes in the health of the body and of the mind** (morbid phenomena, accidents, symptoms) externally perceptible through the senses—deviations from the former healthy state felt by the patient, remarked by those around them, and observed by the physician.

## Quick Viva & University Takeaways
- **Mnemonic for §3 (D-M-A-O)**: **D**isease knowledge, **M**edicine knowledge, **A**daptation (remedy/dose/repetition), **O**bstacles to recovery.
- **Difference between 5th & 6th Edition**: Core wording of §1–§6 remains structurally consistent; always verify footnote emphasis on *prima causa morbi* in §6.`,
    handwrittenRef: '',
    bibliography:
      'Hahnemann S. Organon of Medicine, 5th & 6th Editions (Trans. R.E. Dudgeon & W. Boericke); B.K. Sarkar, Commentary on Organon of Medicine.',
    version: 'v1.2 (2026 CBDC Aligned)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-11-18',
  },
  {
    id: 'note_hp_scales_table',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HP',
    subjectName: 'Homoeopathic Pharmacy',
    unit: 'Unit IV — Potentisation & Scales of Preparation',
    chapter: 'Decimal, Centesimal & Fifty Millesimal Scales',
    topic: 'Comparative Study of Potentisation Scales',
    competencyCode: 'HomUG-HP-POT',
    title: 'One-Page Comparison Sheet: Decimal, Centesimal & 50-Millesimal (LM) Scales',
    category: 'Tables and Comparisons',
    format: 'typed',
    accessTier: 'free',
    summary:
      'High-yield tabular comparison of all three potentisation scales covering introducer, ratio, strokes, Organon edition, and clinical/exam distinctions.',
    content: `## Comparative Matrix of Potentisation Scales

| Feature | Decimal Scale (X / D) | Centesimal Scale (C) | Fifty Millesimal Scale (LM / Q) |
| :--- | :--- | :--- | :--- |
| **Introduced By** | Dr. Constantine Hering | Dr. Samuel Hahnemann | Dr. Samuel Hahnemann |
| **Organon Reference** | Not in Hahnemann's Organon (adopted in HPI) | 5th Edition (§270) | 6th Edition (§270) |
| **Drug : Vehicle Ratio** | **1 : 9** (1/10) | **1 : 99** (1/100) | **1 : 50,000** (approx. per degree) |
| **Designation** | 1X, 3X, 6X, 12X | 6C, 30C, 200C, 1M | 0/1, 0/2, 0/3 (or LM1, LM2) |
| **Succussion Strokes** | 10 downward strokes | 10 downward strokes | **100** strong downward strokes |
| **Starting Material** | Mother tincture / 1X trituration | Mother tincture / 3C trituration | **3C trituration** (1 grain dissolved in 500 drops of 1:4 alcohol-water) |
| **Globule Size Used** | Standard dispensing globules | Standard dispensing globules | Poppy-seed size (No. 10; 100 globules weigh 1 grain) |

## High-Yield AIAPGET & University Points
- **1 grain of 3C trituration** dissolved in **500 drops** (400 drops distilled water + 100 drops alcohol) gives the mother solution for the 50-millesimal scale.
- **1 drop** of this solution + **100 drops** alcohol + **100 succussions** moistens **500 poppy-seed globules** -> produces **0/1 (LM1)**.
- **Conversion Rule**: 2X = 1C, 6X = 3C, 12X = 6C in material dilution equivalence (though succussion history differs!).
- **Biochemic Tissue Remedies** (Dr. Schüssler) are traditionally prepared on the **Decimal scale** (3X, 6X, 12X).`,
    handwrittenRef: '',
    bibliography:
      'Homoeopathic Pharmacopoeia of India (HPI), Vol. I; Mandal & Mandal, A Textbook of Homoeopathic Pharmacy; Hahnemann S., Organon of Medicine 6th Ed. §270.',
    version: 'v1.4 (High-Yield Table)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-11-24',
  },
  {
    id: 'note_an_brachial_handwritten',
    streamId: 'homoeopathy',
    profYear: 'first_prof',
    subjectCode: 'HomUG-AN',
    subjectName: 'Human Anatomy, Histology & Embryology',
    unit: 'Unit II — Upper Limb Gross Anatomy',
    chapter: 'Axilla & Brachial Plexus',
    topic: 'Brachial Plexus Schematic & Clinical Palsies',
    competencyCode: 'HomUG-AN-UL-BP',
    title: 'Brachial Plexus: Mnemonic Blueprint, Branches & Erb vs Klumpke Comparison',
    category: 'Mnemonics and Memory Tricks',
    format: 'handwritten',
    accessTier: 'free',
    summary:
      'Quick-revision schematic study sheet with structured mnemonics for cords and branches plus clinical palsy differentiation for 1st Prof Anatomy exams.',
    content: `## Structure Mnemonic: "Read That Damn Cadaver Book"
- **R**oots: C5, C6, C7, C8, T1 (ventral rami)
- **T**runks: Upper (C5–C6), Middle (C7), Lower (C8–T1)
- **D**ivisions: Each trunk splits into Anterior & Posterior (3 ant + 3 post)
- **C**ords (named by relation to 2nd part of Axillary Artery):
  - **Lateral Cord**: Anterior divisions of Upper + Middle trunks
  - **Medial Cord**: Anterior division of Lower trunk
  - **Posterior Cord**: All three Posterior divisions
- **B**ranches (Terminal & Collateral)

## Cord Branch Mnemonics
- **Lateral Cord ("LML")**: **L**ateral pectoral, **M**usculocutaneous, **L**ateral root of median nerve.
- **Medial Cord ("M4U")**: **M**edial pectoral, **M**edial cutaneous nerve of arm, **M**edial cutaneous nerve of forearm, **M**edial root of median nerve, **U**lnar nerve.
- **Posterior Cord ("ULNAR")**: **U**pper subscapular, **L**ower subscapular, **N**erve to latissimus dorsi (thoracodorsal), **A**xillary nerve, **R**adial nerve.

## Clinical Correlation: Erb’s Palsy vs Klumpke’s Paralysis
- **Erb-Duchenne Palsy (Upper Trunk, C5–C6, Erb's Point)**:
  - Mechanism: Undue separation of head from shoulder (birth trauma, fall on shoulder).
  - Deformity: **Policeman's / Porter's tip hand** (arm adducted & medially rotated, forearm extended & pronated).
- **Klumpke’s Paralysis (Lower Trunk, C8–T1)**:
  - Mechanism: Undue abduction of arm (clutching branch while falling, breech traction).
  - Deformity: **Claw hand** (intrinsic muscles of hand paralyzed) + possible **Horner’s syndrome** if T1 sympathetic fibers are injured.`,
    handwrittenRef: 'Annotated Sketch Sheet Ref: AN-UL-04 (Faculty Desk Revision Plate)',
    bibliography:
      'BD Chaurasia’s Human Anatomy, Vol. 1 (Upper Limb & Thorax); Gray’s Anatomy for Students.',
    version: 'v1.1 (Revision Sheet)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-11-20',
  },
  THORAX_ANATOMY_STUDY_NOTE,
  PATHOLOGY_INFLAMMATION_STUDY_NOTE,
  {
    id: 'note_rep_comparative',
    streamId: 'homoeopathy',
    profYear: 'final_prof',
    subjectCode: 'HomUG-R-II',
    subjectName: 'Homoeopathic Repertory & Case Taking — II',
    unit: 'Unit II — Classical Repertories',
    chapter: 'Kent vs TPB vs BBCR',
    topic: 'Comparative Architecture of Major Classical Repertories',
    competencyCode: 'HomUG-R-II-REP',
    title: 'High-Yield Comparison: Kent’s Repertory, Boenninghausen’s TPB & BBCR',
    category: 'One-Page Revision Sheets',
    format: 'typed',
    accessTier: 'free',
    summary:
      'Essential Final Professional & AIAPGET comparative summary of philosophy, chapter counts, gradation systems, and clinical suitability across the three cornerstone repertories.',
    content: `## Cornerstone Classical Repertories Compared

| Parameter | Boenninghausen's TPB (1846) | Kent's Repertory (1897) | Boger-Boenninghausen (BBCR, 1905) |
| :--- | :--- | :--- | :--- |
| **Philosophical Basis** | Doctrine of Complete Symptom, Analogy & Concomitants | Inductive/Deductive logic; **General to Particular** | Pathological Generals, Time Dimension, Causation & Concomitants |
| **Sections / Chapters** | **7** Main Sections (Mind, Parts of Body, Sensations, Sleep/Dreams, Fever, Aggravation/Amelioration, Concordances) | **37** Chapters (Mind to Generalities) | **53** Chapters (Mind to Generalities + Concordances) |
| **Gradation System** | **5 Grades** (5 = CAPITALS, 4 = **Bold**, 3 = *Italics*, 2 = Roman, 1 = (Parentheses)) | **3 Grades** (3 = **Bold**, 2 = *Italics*, 1 = Roman) | **5 Grades** (CAPITALS, **Bold**, *Italics*, Roman, (Parentheses)) |
| **Best Clinical Scope** | Cases rich in modalities, concomitants, and incomplete local symptoms | Cases rich in strong **Mental & Physical Generals** | Cases with strong **Pathological Generals**, tissue affinity, and clear time modalities |

## AIAPGET Rapid-Fire Anchors
- **Doctrine of Concomitants** is the signature contribution of **C.M.F. von Boenninghausen**.
- **Kent’s 37th Chapter** is *Generalities*; **1st Chapter** is *Mind*.
- **BBCR** restores the **Mind** section and integrates **Pathological Generals** (e.g., suppuration, induration, dropsy) that bridge pathology with homoeopathic prescribing.`,
    handwrittenRef: '',
    bibliography:
      'Tiwari S.K., Essentials of Repertorization; Kent J.T., Repertory of the Homoeopathic Materia Medica; Boger C.M., Boenninghausen’s Characteristics & Repertory.',
    version: 'v1.3 (AIAPGET & Final Prof)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-12-01',
  },
  {
    id: 'note_sur_ulcers_exam',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-SUR',
    subjectName: 'Surgery (General Surgery, ENT, Ophthalmology, Dentistry & Therapeutics)',
    unit: 'Unit I — Principles of General Surgery',
    chapter: 'Ulcers, Sinuses & Fistulae',
    topic: 'Five Classic Ulcer Edges & Bedside Clinical Classification',
    competencyCode: 'HomUG-SUR-ULC',
    title: 'Exam-Oriented Clinical Note: Edges of Ulcer & Bedside Assessment',
    category: 'Exam-Oriented Notes',
    format: 'typed',
    accessTier: 'free',
    summary:
      'Direct university long/short-answer framework covering the 5 classical ulcer edge patterns, Wagner grading, and bedside examination sequence.',
    content: `## Five Classic Morphological Edges of an Ulcer
1. **Sloping Edge**: Characteristic of a **healing venous or traumatic ulcer**. Shows three zones from periphery inward: white (fibrosis/scar), bluish (growing epithelium), and red (healthy granulation tissue).
2. **Undermined Edge**: Prototype is **Tuberculous ulcer**. Disease spreads faster in subcutaneous tissue than in overlying skin, creating an overhanging thin bluish-red skin margin.
3. **Punched-Out Edge**: Prototype is **Gummatous (tertiary syphilitic) ulcer** and **trophic/neuropathic (diabetic/leprotic) ulcer**. Vertical wall drops straight down at 90 degrees due to rapid local endarteritis or pressure necrosis.
4. **Raised & Pearly-White Beaded Edge**: Prototype is **Rodent ulcer (Basal Cell Carcinoma)**—commonly seen above a line joining the angle of the mouth to the ear lobule (medial canthus area).
5. **Raised & Everted (Rolled-Out) Edge**: Prototype is **Squamous Cell Carcinoma (Epithelioma)**—rapid cellular proliferation at margins spills outward over surrounding normal skin.

## Bedside Examination Checklist (OSCE)
- **Inspection**: Site, size, shape, number, edge, margin, floor (granulation/slough/wash-leather), discharge, surrounding skin.
- **Palpation**: Tenderness, temperature, edge induration, **base** (structure on which ulcer rests), mobility over deeper structures, bleeding on touch, regional lymph node palpation.`,
    handwrittenRef: '',
    bibliography:
      'Sriram Bhat M., SRB’s Manual of Surgery; Bailey & Love’s Short Practice of Surgery.',
    version: 'v1.0',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-11-29',
  },
  {
    id: 'note_aiapget_highyield_cm',
    streamId: 'homoeopathy',
    profYear: 'aiapget',
    subjectCode: 'HomUG-CM-I',
    subjectName: 'Community Medicine (Preventive & Social Medicine)',
    unit: 'Unit II — Epidemiology & Screening',
    chapter: 'Screening Tests & Epidemiological Measures',
    topic: 'High-Yield AIAPGET Epidemiology Formulas',
    competencyCode: 'HomUG-CM-EPI',
    title: 'AIAPGET Quick Revision Sheet: Screening Validity & Levels of Prevention',
    category: 'Quick Revision Notes',
    format: 'typed',
    accessTier: 'free',
    summary:
      'Focused AIAPGET formula sheet covering Sensitivity, Specificity, Predictive Values, Odds Ratio, Relative Risk, and Primordial vs Primary Prevention.',
    content: `## 2x2 Screening Test Validity Formulas
Let **a** = True Positive, **b** = False Positive, **c** = False Negative, **d** = True Negative.
- **Sensitivity** = \`a / (a + c) × 100\` — Ability to correctly identify those **with** the disease (True Positive Rate). High sensitivity tests **rule OUT** disease when negative (**SnNOut**).
- **Specificity** = \`d / (b + d) × 100\` — Ability to correctly identify those **without** the disease (True Negative Rate). High specificity tests **rule IN** disease when positive (**SpPIn**).
- **Positive Predictive Value (PPV)** = \`a / (a + b) × 100\` — Directly proportional to **disease prevalence**.
- **Negative Predictive Value (NPV)** = \`d / (c + d) × 100\` — Inversely related to prevalence.

## Levels of Prevention (Park’s Textbook Standard)
1. **Primordial Prevention**: Preventing the emergence of risk factors themselves in populations where they have not yet appeared (e.g., discouraging smoking uptake in schoolchildren).
2. **Primary Prevention**: Action taken *prior* to disease onset (Health Promotion + Specific Protection like immunization).
3. **Secondary Prevention**: Early diagnosis and prompt treatment (screening programs, Pap smear, sputum microscopy).
4. **Tertiary Prevention**: Disability limitation and rehabilitation.`,
    handwrittenRef: '',
    bibliography: 'Park K., Park’s Textbook of Preventive and Social Medicine.',
    version: 'v1.2 (AIAPGET High-Yield)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-12-03',
  },
  ...PHARMACOLOGY_OFFICIAL_NOTES,
];

// Carefully verified, textbook-grounded MCQs and University Questions.
// Every item carries an honest sourceType tag ('academy_practice', 'pyq_based_practice', etc.).
// Never mislabel practice questions as 'verified_pyq'.
export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 'q_om1_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'first_prof',
    subjectCode: 'HomUG-OM-I',
    subjectName: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
    unit: 'Unit I — Introduction to Organon',
    chapter: 'Aphorisms 1–6',
    topic: 'Physician’s Mission & Unprejudiced Observer',
    competencyCode: 'HomUG-OM-I-U1',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Organon)',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt:
      'In Hahnemann’s Organon of Medicine, which aphorism specifically defines the "unprejudiced observer" who notes only externally perceptible changes in health of body and mind?',
    options: ['Aphorism 2', 'Aphorism 3', 'Aphorism 6', 'Aphorism 9'],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'Aphorism 6 defines the unprejudiced observer who takes note of nothing in every individual disease except the changes in health of the body and mind perceptible through the senses. Aphorism 2 describes the highest ideal of cure, §3 lists knowledge required of the physician, and §9 describes the vital force in health.',
    reference: 'Hahnemann S., Organon of Medicine, 5th & 6th Editions, §6.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_hp_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HP',
    subjectName: 'Homoeopathic Pharmacy',
    unit: 'Unit IV — Potentisation',
    chapter: 'Fifty Millesimal Scale',
    topic: 'LM Scale Preparation (§270)',
    competencyCode: 'HomUG-HP-POT',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Pharmacy)',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt:
      'According to Aphorism 270 of the 6th Edition of Organon of Medicine, how many downward succussion strokes are given to each degree of dynamization in the Fifty Millesimal (LM) scale?',
    options: ['10 strokes', '50 strokes', '100 strokes', '1000 strokes'],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'In the 6th Edition (§270), Hahnemann specifies 100 powerful downward strokes against a hard but elastic body (such as a leather-bound book) for each degree of the Fifty Millesimal (LM) scale, compared with 10 strokes in the Centesimal scale.',
    reference: 'Hahnemann S., Organon of Medicine 6th Ed. §270; Mandal & Mandal, Homoeopathic Pharmacy.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_hp_02',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HP',
    subjectName: 'Homoeopathic Pharmacy',
    unit: 'Unit IV — Potentisation',
    chapter: 'Scales of Potentisation',
    topic: 'Decimal Scale Origin',
    competencyCode: 'HomUG-HP-POT',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'First Prof BHMS CBDC Practice',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt: 'Who introduced the Decimal scale (1:9 drug-to-vehicle ratio) into Homoeopathic Pharmacy?',
    options: [
      'Dr. Samuel Hahnemann',
      'Dr. Constantine Hering',
      'Dr. James Tyler Kent',
      'Dr. William Boericke',
    ],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'Dr. Constantine Hering introduced the Decimal scale (designated X or D) using a 1:9 drug-to-vehicle ratio. Hahnemann introduced the Centesimal (5th Ed.) and Fifty Millesimal (6th Ed.) scales.',
    reference: 'Homoeopathic Pharmacopoeia of India (HPI), Vol. I; Mandal & Mandal.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_an_01',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'first_prof',
    subjectCode: 'HomUG-AN',
    subjectName: 'Human Anatomy, Histology & Embryology',
    unit: 'Unit II — Upper Limb Gross Anatomy',
    chapter: 'Brachial Plexus',
    topic: 'Clinical Nerve Lesions',
    competencyCode: 'HomUG-AN-UL-BP',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'First Prof BHMS Anatomy CBDC',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt:
      'Injury to the upper trunk of the brachial plexus (C5–C6, Erb’s point) characteristically produces which clinical posture of the upper limb?',
    options: [
      'Claw hand deformity with Horner’s syndrome',
      'Wrist drop with loss of extension at MCP joints',
      'Policeman’s tip hand (adducted, medially rotated arm with pronated forearm)',
      'Ape-thumb deformity with thenar wasting',
    ],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'Erb-Duchenne palsy involves C5–C6 (upper trunk), paralyzing deltoid, supraspinatus, infraspinatus, biceps, brachialis, and supinator—leaving the limb adducted, medially rotated, extended at the elbow, and pronated ("policeman’s tip" or "waiter’s tip").',
    reference: 'BD Chaurasia’s Human Anatomy, Vol. 1, Chapter 4 (Axilla).',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_phy_01',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'first_prof',
    subjectCode: 'HomUG-PHY',
    subjectName: 'Human Physiology & Biochemistry',
    unit: 'Unit III — Cardiovascular Physiology',
    chapter: 'Cardiac Cycle & ECG',
    topic: 'Heart Sounds & Valves',
    competencyCode: 'HomUG-PHY-CVS-CC',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'First Prof BHMS Physiology CBDC',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt: 'The first heart sound (S1) is primarily produced by the sudden closure of which valves?',
    options: [
      'Aortic and pulmonary semilunar valves',
      'Mitral and tricuspid atrioventricular (AV) valves',
      'Eustachian and Thebesian valves',
      'Mitral and aortic valves simultaneously',
    ],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'S1 ("lub") occurs at the onset of ventricular systole due to sudden closure of the mitral and tricuspid (AV) valves. S2 ("dub") occurs at the end of systole due to closure of the aortic and pulmonary semilunar valves.',
    reference: 'Guyton & Hall Textbook of Medical Physiology; Sembulingam.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_hmm1_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HMM-I',
    subjectName: 'Homoeopathic Materia Medica — I',
    unit: 'Unit II — Acute Remedies',
    chapter: 'Aconitum napellus',
    topic: 'Guiding Symptoms & Modalities',
    competencyCode: 'HomUG-HMM-I-ACU',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Materia Medica)',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt:
      'Sudden, violent onset of complaints after exposure to dry, cold wind accompanied by intense restlessness, anguish, and fear of death (even predicting the hour of death) is a classic keynote of:',
    options: ['Gelsemium sempervirens', 'Aconitum napellus', 'Bryonia alba', 'Rhus toxicodendron'],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'Aconitum napellus (Monkshood) is indicated in sudden, intense acute storms triggered by dry, cold winds or fright, marked by extreme mental restlessness, anxiety, and fear of death. Gelsemium exhibits dullness/drowsiness; Bryonia wants absolute stillness.',
    reference: 'H.C. Allen’s Keynotes & Characteristics; William Boericke’s Pocket Manual.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_pat_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'second_prof',
    subjectCode: 'HomUG-PAT',
    subjectName: 'Pathology & Microbiology',
    unit: 'Unit I — General Pathology',
    chapter: 'Inflammation',
    topic: 'Exudate vs Transudate',
    competencyCode: 'HomUG-PAT-INF',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'Second Prof BHMS & AIAPGET Pathology',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt:
      'Which combination of laboratory findings most reliably characterizes an inflammatory exudate rather than a transudate?',
    options: [
      'Specific gravity < 1.012 and protein < 2.5 g/dL',
      'Specific gravity > 1.020, high protein (> 3 g/dL), and elevated cellular debris',
      'Low LDH ratio and absence of fibrinogen',
      'Clear straw-colored fluid with negative Rivalta test',
    ],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'Inflammatory exudates result from increased vascular permeability, producing protein-rich fluid (>3 g/dL), specific gravity >1.020, high LDH, positive Rivalta test, and abundant inflammatory cells.',
    reference: 'Robbins & Cotran Pathologic Basis of Disease; Harsh Mohan Textbook of Pathology.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_fmt_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'second_prof',
    subjectCode: 'HomUG-FMT',
    subjectName: 'Forensic Medicine & Toxicology',
    unit: 'Unit III — Toxicology',
    chapter: 'Metallic Poisons',
    topic: 'Chronic Arsenic Toxicity',
    competencyCode: 'HomUG-FMT-TOX',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (FMT)',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt:
      'Transverse white striae across the fingernails (Aldrich-Mees lines) paired with "rain-drop" skin pigmentation and hyperkeratosis of palms and soles are classic hallmarks of chronic poisoning with:',
    options: ['Lead (Plumbism)', 'Mercury (Hydrargyrism)', 'Arsenic', 'Copper'],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'Chronic arsenic poisoning manifests with Aldrich-Mees lines in nails, rain-drop mottled pigmentation, palmar/plantar hyperkeratosis, and stocking-glove peripheral neuropathy. Lead produces Burtonian blue line on gums and basophilic stippling.',
    reference: 'K.S. Narayan Reddy, The Essentials of Forensic Medicine and Toxicology.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_sur_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'third_prof',
    subjectCode: 'HomUG-SUR',
    subjectName: 'Surgery (General Surgery, ENT, Ophthalmology, Dentistry & Therapeutics)',
    unit: 'Unit I — Principles of Surgery',
    chapter: 'Ulcers',
    topic: 'Ulcer Edge Morphology',
    competencyCode: 'HomUG-SUR-ULC',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Surgery)',
    pyqYear: 0,
    difficulty: 'Easy',
    prompt: 'A chronic ulcer with a classic "undermined edge" and bluish overhanging skin margins is characteristic of:',
    options: ['Basal cell carcinoma (Rodent ulcer)', 'Squamous cell carcinoma', 'Tuberculous ulcer', 'Venous stasis ulcer'],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'Tuberculous ulcers display undermined edges because necrosis destroys subcutaneous fat faster than overlying skin. Rodent ulcers have raised pearly-beaded edges; squamous cell carcinomas have everted edges; healing venous ulcers have sloping edges.',
    reference: 'SRB’s Manual of Surgery, Chapter 1 (Ulcers).',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_og_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'third_prof',
    subjectCode: 'HomUG-OG',
    subjectName: 'Obstetrics & Gynaecology (including Infant Care & Homoeopathic Therapeutics)',
    unit: 'Unit II — Abnormal Labour',
    chapter: 'Antepartum Haemorrhage',
    topic: 'Placenta Praevia vs Abruptio Placentae',
    competencyCode: 'HomUG-OG-APH',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'Third Prof BHMS & AIAPGET Obs-Gynae',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt:
      'A pregnant woman at 33 weeks gestation presents with sudden painless, causeless, recurrent bright-red vaginal bleeding; the uterus is soft and non-tender with normal fetal heart tones. The most likely diagnosis is:',
    options: ['Concealed abruptio placentae', 'Placenta praevia', 'Uterine rupture', 'Vasa praevia with fetal demise'],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'Placenta praevia classically presents with painless, causeless, recurrent bright-red bleeding, soft/relaxed non-tender uterus, and usually unaffected fetal heart rate initially. Per-vaginal examination must be avoided until ultrasound confirms placental location.',
    reference: 'D.C. Dutta’s Textbook of Obstetrics.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_cm_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'third_prof',
    subjectCode: 'HomUG-CM-I',
    subjectName: 'Community Medicine (Preventive & Social Medicine)',
    unit: 'Unit II — Epidemiology',
    chapter: 'Screening Validity',
    topic: 'Sensitivity, Specificity & Prevalence',
    competencyCode: 'HomUG-CM-EPI',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Community Medicine)',
    pyqYear: 0,
    difficulty: 'High-Yield',
    prompt:
      'When a diagnostic screening test with fixed sensitivity and specificity is applied to a population with a higher disease prevalence, which metric increases significantly?',
    options: [
      'Sensitivity',
      'Specificity',
      'Positive Predictive Value (PPV)',
      'False Negative Rate',
    ],
    correctIndex: 2,
    modelAnswer: '',
    explanation:
      'Sensitivity and specificity are intrinsic properties of a test and do not depend on prevalence. Positive Predictive Value (PPV) rises directly as the prevalence of disease in the tested population increases.',
    reference: 'Park’s Textbook of Preventive and Social Medicine, Screening for Disease.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_rep_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'final_prof',
    subjectCode: 'HomUG-R-II',
    subjectName: 'Homoeopathic Repertory & Case Taking — II',
    unit: 'Unit II — Classical Repertories',
    chapter: 'Kent’s Repertory',
    topic: 'Plan & Construction',
    competencyCode: 'HomUG-R-II-REP',
    questionFormat: 'mcq',
    sourceType: 'pyq_based_practice',
    examName: 'AIAPGET Concept Bank (Repertory)',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt:
      'How many total chapters (sections) are contained in Dr. J.T. Kent’s Repertory of the Homoeopathic Materia Medica (6th American Edition)?',
    options: ['7 sections', '37 chapters', '42 chapters', '53 chapters'],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'Kent’s Repertory comprises 37 chapters beginning with Mind and ending with Generalities. Boenninghausen’s TPB has 7 sections, while Boger-Boenninghausen’s Characteristics & Repertory (BBCR) has 53 chapters.',
    reference: 'S.K. Tiwari, Essentials of Repertorization; Kent’s Repertory.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_pm_01',
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'final_prof',
    subjectCode: 'HomUG-PM-III',
    subjectName: 'Practice of Medicine (including Paediatrics, Psychiatry, Dermatology & Therapeutics)',
    unit: 'Unit I — Respiratory Medicine',
    chapter: 'Obstructive Airway Diseases',
    topic: 'Spirometry Criteria',
    competencyCode: 'HomUG-PM-RESP',
    questionFormat: 'mcq',
    sourceType: 'academy_practice',
    examName: 'Final Prof BHMS & AIAPGET Practice of Medicine',
    pyqYear: 0,
    difficulty: 'High-Yield',
    prompt:
      'According to GOLD diagnostic standards, persistent airflow limitation confirming COPD on spirometry is defined by a post-bronchodilator FEV1/FVC ratio of:',
    options: ['Greater than 0.80', 'Less than 0.70', 'Exactly 0.75–0.85', 'Increase in FEV1 > 20% after salbutamol'],
    correctIndex: 1,
    modelAnswer: '',
    explanation:
      'A post-bronchodilator FEV1/FVC ratio < 0.70 confirms persistent airflow limitation diagnostic of COPD in patients with appropriate clinical symptoms and risk exposure. Marked reversibility (>12% and >200 mL increase in FEV1) favors bronchial asthma.',
    reference: 'Davidson’s Principles and Practice of Medicine; Harrison’s Principles of Internal Medicine.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  // University Descriptive / Long / Short / Differentiate / Viva Questions (BHMS UG Track)
  {
    id: 'q_ug_laq_om1',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'first_prof',
    subjectCode: 'HomUG-OM-I',
    subjectName: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
    unit: 'Unit I — Introduction to Organon',
    chapter: 'Aphorisms 1–6',
    topic: 'Knowledge of Physician (§3) & Ideal of Cure (§2)',
    competencyCode: 'HomUG-OM-I-U1',
    questionFormat: 'long_answer',
    sourceType: 'pyq_based_practice',
    examName: 'BHMS First Prof University Exam Pattern (LAQ — 10/15 Marks)',
    pyqYear: 0,
    difficulty: 'High-Yield',
    prompt:
      'Discuss the physician’s mission (§1), the highest ideal of cure (§2), and the four requisites of a true practitioner of the healing art (§3) as laid down in Hahnemann’s Organon of Medicine.',
    options: [],
    correctIndex: -1,
    modelAnswer:
      '1. Introduction & Exact Quotes (§1 & Footnote): Contrast practical healing mission against theoretical speculation.\n2. Highest Ideal of Cure (§2): Expand rapid, gentle, permanent restoration in the shortest, most reliable, harmless way.\n3. Four Pillars of §3: (a) Knowledge of Disease (indication), (b) Knowledge of Medicines (pathogenetic power), (c) Application/Adaptation (remedy choice, preparation, dose, repetition), (d) Obstacles to Recovery (maintaining causes).\n4. Clinical & Preventive Correlation (§4–§5): Preserver of health and exciting vs fundamental causes.\n5. Conclusion: Integrate how §1–§3 form the ethical and scientific core of homoeopathic practice.',
    explanation:
      'In university long answers (10–15 marks), structure headings clearly by aphorism number, quote exact keywords ("rapid, gentle, permanent", "unprejudiced observer"), and include a concise summary flow diagram.',
    reference: 'Hahnemann S., Organon of Medicine, 5th & 6th Editions, §1–§5.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_ug_diff_og',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'third_prof',
    subjectCode: 'HomUG-OG',
    subjectName: 'Obstetrics & Gynaecology (including Infant Care & Homoeopathic Therapeutics)',
    unit: 'Unit II — Abnormal Labour',
    chapter: 'Antepartum Haemorrhage',
    topic: 'Placenta Praevia vs Abruptio Placentae',
    competencyCode: 'HomUG-OG-APH',
    questionFormat: 'differentiate',
    sourceType: 'pyq_based_practice',
    examName: 'BHMS Third Prof University Exam Pattern (Differentiate — 5 Marks)',
    pyqYear: 0,
    difficulty: 'High-Yield',
    prompt: 'Differentiate between Placenta Praevia and Abruptio Placentae on clinical, abdominal, and fetal findings.',
    options: [],
    correctIndex: -1,
    modelAnswer:
      '• Nature of Bleeding: Placenta Praevia = painless, causeless, recurrent, bright red | Abruptio = painful, continuous, dark red (revealed/concealed).\n• General Condition: Placenta Praevia = proportionate to visible blood loss | Abruptio = shock out of proportion to visible blood loss.\n• Uterine Height & Tone: Placenta Praevia = proportionate to gestation, soft & relaxed | Abruptio = larger than dates (concealed), tense, tender, woody hard.\n• Fetal Parts & FHS: Placenta Praevia = easily felt, FHS usually present | Abruptio = difficult to palpate, FHS often absent/distressed.\n• Malpresentation: Common in Placenta Praevia | Uncommon in Abruptio.',
    explanation:
      'Always present "Differentiate Between" university questions in a clean 3-column table (Feature | Entity A | Entity B) with at least 6–8 contrasting clinical rows.',
    reference: 'D.C. Dutta’s Textbook of Obstetrics.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'q_ug_sn_rep',
    streamId: 'homoeopathy',
    examTrack: 'bhms_ug',
    profYear: 'final_prof',
    subjectCode: 'HomUG-R-II',
    subjectName: 'Homoeopathic Repertory & Case Taking — II',
    unit: 'Unit II — Classical Repertories',
    chapter: 'Boenninghausen’s TPB',
    topic: 'Doctrine of Complete Symptom & Concomitants',
    competencyCode: 'HomUG-R-II-REP',
    questionFormat: 'short_note',
    sourceType: 'pyq_based_practice',
    examName: 'BHMS Final Prof University Exam Pattern (Short Note — 5 Marks)',
    pyqYear: 0,
    difficulty: 'Moderate',
    prompt: 'Write a structured short note on Boenninghausen’s Concept of Complete Symptom and Doctrine of Concomitants.',
    options: [],
    correctIndex: -1,
    modelAnswer:
      '1. Four Components of a Complete Symptom: Location, Sensation, Modalities (Aggravation/Amelioration), and Concomitants.\n2. Doctrine of Analogy: Modalities observed in one part of a proving may extend to the whole patient (Grand Generalization).\n3. Concomitant Symptom: An accompanying symptom that has no apparent pathological relation to the chief complaint yet co-exists in time—giving high individualizing value.\n4. Practical Utility: Enables repertorisation of fragmentary cases using Boenninghausen’s Therapeutic Pocket Book (TPB).',
    explanation:
      'Short notes carry 5 marks; aim for 4 crisp subheadings, clear definitions, and 1 clinical example demonstrating individualizing value.',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  ...AIAPGET_2025_QUESTIONS,
  ...AIAPGET_2024_QUESTIONS,
  ...AIAPGET_2023_QUESTIONS,
  ...AIAPGET_2022_QUESTIONS,
  ...AIAPGET_2021_QUESTIONS,
  ...AIAPGET_2020_QUESTIONS,
];

export const INITIAL_TESTS: TestDefinition[] = [
  AIAPGET_2025_TEST_DEFINITION,
  AIAPGET_2024_TEST_DEFINITION,
  AIAPGET_2023_TEST_DEFINITION,
  AIAPGET_2022_TEST_DEFINITION,
  AIAPGET_2021_TEST_DEFINITION,
  AIAPGET_2020_TEST_DEFINITION,
  {
    id: 'test_aiapget_mini_mock',
    streamId: 'homoeopathy',
    title: 'AIAPGET Homoeopathy Pattern Diagnostic Mock (+4 / -1)',
    category: 'AIAPGET Mock Test',
    examTrack: 'aiapget',
    profYear: 'aiapget',
    subjectCode: '',
    durationMins: 15,
    positiveMarks: 4,
    negativeMarks: 1,
    randomize: false,
    questionIds: [
      'q_om1_01',
      'q_hp_01',
      'q_hmm1_01',
      'q_pat_01',
      'q_fmt_01',
      'q_sur_01',
      'q_og_01',
      'q_cm_01',
      'q_rep_01',
      'q_pm_01',
    ],
    description:
      'Multi-subject CBT assessment modeled strictly on the official NTA AIAPGET marking scheme (+4 for correct, -1 for incorrect, 0 unattempted) across core Homoeopathic and allied clinical subjects.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'test_bhms_first_prof_cbdc',
    streamId: 'homoeopathy',
    title: 'First Professional BHMS — NCH CBDC Foundation Assessment',
    category: 'Professional Year Test',
    examTrack: 'bhms_ug',
    profYear: 'first_prof',
    subjectCode: '',
    durationMins: 10,
    positiveMarks: 2,
    negativeMarks: 0,
    randomize: false,
    questionIds: ['q_om1_01', 'q_hp_01', 'q_hp_02', 'q_an_01', 'q_phy_01', 'q_hmm1_01'],
    description:
      'No-negative-marking competency checkpoint spanning Organon I, Homoeopathic Pharmacy, Human Anatomy, Physiology, and Materia Medica I.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'test_clinical_subjects_sprint',
    streamId: 'homoeopathy',
    title: 'Third & Final Prof Clinical Integration Sprint',
    category: 'Subject Test',
    examTrack: 'bhms_ug',
    profYear: 'final_prof',
    subjectCode: 'HomUG-PM-III',
    durationMins: 10,
    positiveMarks: 2,
    negativeMarks: 0.5,
    randomize: false,
    questionIds: ['q_sur_01', 'q_og_01', 'q_cm_01', 'q_rep_01', 'q_pm_01'],
    description:
      'Integrated clinical reasoning test covering Surgery, Obstetrics & Gynaecology, Community Medicine, Repertory, and Practice of Medicine.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
];

export const INITIAL_CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case_resp_asthma_01',
    streamId: 'homoeopathy',
    profYear: 'final_prof',
    subjectCode: 'HomUG-PM-III',
    subjectName: 'Practice of Medicine (including Paediatrics, Psychiatry, Dermatology & Therapeutics)',
    title: 'Episodic Nocturnal Wheezing in a Young Adult (Educational Case)',
    patientProfile: 'Fictional / Anonymized Profile: 24-year-old university student, non-smoker, urban residence.',
    chiefComplaints:
      'Recurrent episodes of breathlessness, chest tightness, and audible wheezing for 18 months, predominantly between 2:00 AM and 4:00 AM and on exposure to cold dust.',
    hpi:
      'Symptoms began during winter two years ago following a viral upper respiratory tract infection. Episodes subside partially on sitting upright near an open window and resolve rapidly with inhaled short-acting beta-agonist prescribed by a physician. No hemoptysis, fever, or weight loss.',
    pastHistory: 'Childhood flexural eczema (atopic dermatitis) and seasonal allergic rhinitis.',
    clinicalExam:
      'Vitals stable (SpO2 98% on room air, RR 18/min, afebrile). Chest auscultation during mild episode reveals bilateral diffuse expiratory polyphonic rhonchi without focal crackles. No digital clubbing or pedal edema.',
    investigations:
      'Spirometry shows FEV1/FVC = 0.66 pre-bronchodilator, improving by 16% (+320 mL) post-salbutamol. Absolute eosinophil count mildly elevated (480 cells/µL). Chest X-ray PA view normal.',
    differentials: [
      'Bronchial Asthma (Atopic / Allergic phenotype)',
      'Post-infectious reactive airway dysfunction',
      'Allergic bronchopulmonary aspergillosis (ABPA)',
      'Vocal cord dysfunction (rule out inspiratory stridor)',
    ],
    caseAnalysis:
      'Classic atopic triad (childhood eczema + allergic rhinitis + reversible airway obstruction) confirmed by spirometric reversibility (>12% and >200 mL). From a homoeopathic case-taking standpoint (§5, §84–99), note the clear time modality (2–4 AM aggravation), thermal/trigger sensitivity (cold dust), positional amelioration (sitting upright), and background psoric-sycotic constitutional predisposition.',
    learningQuestions: [
      'Which spirometric threshold distinguishes reversible asthma from persistent COPD airflow limitation?',
      'What clinical red flags during an acute attack require urgent emergency hospitalization rather than OPD management?',
      'Which classical repertory (Kent vs BBCR) best accommodates prominent time modalities and constitutional history in this case?',
    ],
    discussion:
      'Educational takeaway: Always establish an accurate clinical diagnosis and assess acute severity (ability to speak full sentences, respiratory rate, SpO2, peak expiratory flow) before formulating long-term individualized therapeutic plans. Never discontinue emergency bronchodilators abruptly.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'case_sur_ulcer_02',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-SUR',
    subjectName: 'Surgery (General Surgery, ENT, Ophthalmology, Dentistry & Therapeutics)',
    title: 'Non-Healing Medial Malleolar Ulcer (Educational Case)',
    patientProfile: 'Fictional / Anonymized Profile: 56-year-old shopkeeper with prolonged daily standing occupation.',
    chiefComplaints:
      'Slowly enlarging shallow ulcer over the medial aspect of the left ankle (gaiter zone) for 4 months with dull aching heaviness of the leg worsened by evening.',
    hpi:
      'Started after minor scratch over hyperpigmented skin above the medial malleolus. Surrounding skin shows brownish hemosiderin discoloration and dilated tortuous superficial veins along the medial calf. Pain reduces on leg elevation.',
    pastHistory: 'No diabetes mellitus or hypertension. No history of intermittent claudication.',
    clinicalExam:
      'Single 3 × 2.5 cm shallow ulcer in left gaiter area with sloping edges, pale-pink granulation floor, serous discharge, surrounding lipodermatosclerosis. Dorsalis pedis and posterior tibial arterial pulses are well felt bilaterally.',
    investigations:
      'Venous duplex Doppler demonstrates saphenofemoral junction incompetence with great saphenous vein reflux. Ankle-Brachial Pressure Index (ABPI) = 1.05 (normal arterial perfusion).',
    differentials: [
      'Venous (Gravitational) Stasis Ulcer',
      'Arterial / Ischemic Ulcer (excluded by normal pulses and ABPI 1.05)',
      'Neuropathic / Diabetic Ulcer',
      'Marjolin’s Ulcer (squamous malignant change in chronic scar — biopsy if edge becomes everted)',
    ],
    caseAnalysis:
      'Prolonged venous hypertension causes pericapillary fibrin cuffing and hemosiderin deposition in the gaiter zone. Normal ABPI (>0.9) is mandatory before applying graduated compression therapy. In BHMS Surgery Viva, examiners frequently test the difference between venous vs arterial ulcer site, pain pattern, and edge morphology.',
    learningQuestions: [
      'Why is measuring ABPI essential before initiating compression bandaging in a lower limb ulcer?',
      'What change in the ulcer edge would prompt immediate wedge biopsy to rule out Marjolin’s ulcer?',
      'Which clinical bedside test assesses saphenofemoral valve competence?',
    ],
    discussion:
      'Educational takeaway: Venous ulcers sit classically in the medial gaiter zone with sloping edges and relief on leg elevation, whereas ischemic arterial ulcers occur over pressure points/toes with punched-out edges and nocturnal rest pain relieved by dependency.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
];

export const PRACTICAL_VIVA_MODULES: PracticalVivaModule[] = [
  {
    id: 'pv_hp_first',
    profYear: 'first_prof',
    subjectCode: 'HomUG-HP',
    subjectName: 'Homoeopathic Pharmacy',
    title: 'Pharmacy Lab: Potentisation, Pharmacognosy Spotters & HPI Standards',
    practicalNotes: [
      'Verify absolute cleanliness of pestle and mortar (porcelain/agate) before trituration; warm gently if required per HPI guidelines.',
      'For Centesimal liquid potency (1C to 30C), measure 1 part drug to 99 parts dispensing alcohol and perform 10 uniform downward succussions.',
      'Always document batch reference, drug strength (1/10 or 1/6), vehicle purity, and date in the practical record book.',
    ],
    spotters: [
      {
        item: 'Sugar of Milk (Saccharum lactis)',
        identificationPoints: 'White crystalline powder, odorless, faintly sweet, gritty on tongue; obtained from whey of cow’s milk.',
        clinicalNote: 'Inert vehicle used for trituration (1X–3C) and dispensing powders due to hard crystals that aid mechanical grinding.',
      },
      {
        item: 'Porcelain Mortar & Pestle',
        identificationPoints: 'Unglazed inner grinding surface with heavy rounded pestle head.',
        clinicalNote: 'Essential for 1-hour Hahnemannian trituration (three 20-minute stages with scraping).',
      },
      {
        item: 'Specific Gravity Bottle (Pyknometer)',
        identificationPoints: 'Calibrated glass flask with ground-glass capillary stopper.',
        clinicalNote: 'Used to verify specific gravity of alcohol and mother tinctures against HPI monographs.',
      },
    ],
    instrumentsOrSpecimens: [
      { name: 'Hydrometer / Alcoholometer', purpose: 'Determines percentage of ethyl alcohol by volume/weight in dispensing spirit.' },
      { name: 'Percolator (Conical Glass)', purpose: 'Continuous extraction of dried vegetable/animal drug substances into mother tincture.' },
      { name: 'Poppy-Seed Globules (No. 10)', purpose: 'Standard globules used in 50-millesimal (LM) potency preparation.' },
    ],
    checklist: [
      'Label vial with Latin botanical name, potency scale, date, and dispenser initials.',
      'State exact Hahnemannian trituration timing (6 + 4 + 6 + 4 min per stage = 60 min total).',
      'Verify absence of contaminants in purified water and sugar of milk.',
    ],
    vivaQuestions: [
      {
        question: 'Why is Saccharum lactis preferred over cane sugar for trituration?',
        modelAnswer: 'Its hard crystalline edges physically grind insoluble medicinal particles while remaining chemically inert and non-hygroscopic.',
      },
      {
        question: 'What is the drug strength of Class I mother tinctures under the old Hahnemannian method?',
        modelAnswer: '1/2 (equal parts by weight of freshly expressed plant juice and strong alcohol).',
      },
      {
        question: 'At what potency does an insoluble substance become liquid-soluble for further dynamization?',
        modelAnswer: 'After completing the 3C (or 6X) trituration stage, 1 grain is dissolved in 50 drops water + 50 drops alcohol to prepare 4C.',
      },
    ],
    logbookGuidance:
      'Maintain signed entries for all HPI vehicle purity tests, 5 pharmacognosy specimens, 1 trituration log, 1 mother tincture maceration/percolation record, and prescription writing exercises.',
  },
  {
    id: 'pv_an_first',
    profYear: 'first_prof',
    subjectCode: 'HomUG-AN',
    subjectName: 'Human Anatomy, Histology & Embryology',
    title: 'Anatomy OSPE: Osteology, Dissection Spotters & Histology Slides',
    practicalNotes: [
      'Hold every long bone strictly in anatomical position before naming surfaces, borders, or muscle attachments.',
      'For histology slides, state low-power architecture first (epithelium, lamina propria, muscularis) before zooming to high-power identifying cells.',
    ],
    spotters: [
      {
        item: 'Humerus — Surgical Neck & Radial Groove',
        identificationPoints: 'Surgical neck lies below tubercles (axillary nerve); spiral groove runs obliquely on posterior shaft (radial nerve + profunda brachii).',
        clinicalNote: 'Mid-shaft fracture risks radial nerve injury causing wrist drop.',
      },
      {
        item: 'Hyaline Cartilage Slide (H&E)',
        identificationPoints: 'Homogeneous basophilic matrix, chondrocytes in lacunae forming isogenous cell nests, distinct perichondrium.',
        clinicalNote: 'Found in costal cartilages, tracheal rings, and articular surfaces (lacking perichondrium on articular ends).',
      },
    ],
    instrumentsOrSpecimens: [
      { name: 'Prosected Heart Specimen', purpose: 'Demonstrate right atrium crista terminalis, fossa ovalis, papillary muscles, and coronary sulci.' },
      { name: 'Skull Norma Basalis', purpose: 'Identify foramen ovale (MALE), foramen spinosum (middle meningeal artery), and jugular foramen (CN IX, X, XI).' },
    ],
    checklist: [
      'Demonstrate side determination of clavicle, scapula, humerus, radius, ulna, femur, and tibia.',
      'Identify basic surface landmarks (McBurney’s point, apex beat, Erb’s point).',
      'Draw labeled histology diagrams with H&E purple/pink pencil convention in record book.',
    ],
    vivaQuestions: [
      {
        question: 'Which structures pass through the foramen ovale? (Mnemonic: MALE)',
        modelAnswer: 'Mandibular nerve (V3), Accessory meningeal artery, Lesser petrosal nerve, and Emissary vein.',
      },
      {
        question: 'Why is the clavicle unique among long bones?',
        modelAnswer: 'It lies horizontally, lacks a medullary cavity, is the first bone to start ossifying (5th–6th week), and ossifies mostly in membrane with two primary centers.',
      },
    ],
    logbookGuidance:
      'Complete certified dissection attendance sheets, osteology checklists, and verified histology diagram plates prior to First Professional University Practicals.',
  },
  {
    id: 'pv_rep_final',
    profYear: 'final_prof',
    subjectCode: 'HomUG-R-II',
    subjectName: 'Homoeopathic Repertory & Case Taking — II',
    title: 'Final Prof Repertory Practical: Case Taking, Rubric Conversion & Repertorisation',
    practicalNotes: [
      'Record symptoms in the patient’s own language first (§84), then analyze and classify into Mental Generals, Physical Generals, and Characteristic Particulars.',
      'Select Kent’s Repertory for strong mental/general cases, Boenninghausen’s TPB for complete modalities/concomitants, and BBCR when pathological generals dominate.',
    ],
    spotters: [
      {
        item: 'Rubric Conversion Exercise',
        identificationPoints: 'Map patient complaint "worse from slightest draft of cold air, craves open room" into precise Kent Generalities / Mind rubrics.',
        clinicalNote: 'Always cross-verify selected top remedies in Materia Medica before final prescription.',
      },
    ],
    instrumentsOrSpecimens: [
      { name: 'Standardized BHMS Case Record Proforma', purpose: 'Structured capture of chief complaints, HPI, life space, generals, physical examination, and miasmatic assessment.' },
      { name: 'Manual Repertorisation Grid Sheet', purpose: 'Tabulates remedy coverage (marks/rubrics covered) across prioritized rubrics.' },
    ],
    checklist: [
      'Construct clear Totality of Symptoms separating common diagnostic symptoms from characteristic individualizing symptoms.',
      'Justify repertory choice and rubric hierarchy clearly during viva.',
      'Differentiate the top 3 remedies emerging from the repertorial chart using Materia Medica.',
    ],
    vivaQuestions: [
      {
        question: 'What is the difference between a "General Symptom" and a "Particular Symptom" in Kentian philosophy?',
        modelAnswer: 'A General symptom reflects the person as a whole ("I feel cold", "I feel anxious"), whereas a Particular pertains to a single organ or anatomical part ("stitching pain in right knee").',
      },
      {
        question: 'What is the Eliminating Rubric method and its main risk?',
        modelAnswer: 'Starting with one strong general rubric to filter remedies; its main risk is accidentally eliminating the true similimum if the chosen rubric is incomplete or inaccurately interpreted.',
      },
    ],
    logbookGuidance:
      'NCH Final Prof practical requires documented chronic and acute OPD/IPD repertorised cases certified by departmental faculty.',
  },
];

export const FACULTY_EDITORIAL_PROFILES: FacultyProfile[] = [
  {
    id: 'fac_editorial_om',
    name: 'Department of Organon & Homoeopathic Philosophy',
    qualifications: 'MD (Hom) — Organon of Medicine',
    designation: 'Academic Review Panel',
    subjects: ['HomUG-OM-I', 'HomUG-OM-II', 'HomUG-OM-III', 'HomUG-OM-IV'],
    bio: 'Reviews textual fidelity against Hahnemann’s 5th and 6th Editions of Organon of Medicine, Chronic Diseases, and Kent’s Lectures on Homoeopathic Philosophy.',
    reviewScope: 'Aphorism accuracy, miasmatic correlation, and NCH CBDC competency alignment.',
  },
  {
    id: 'fac_editorial_hmm',
    name: 'Department of Homoeopathic Materia Medica & Pharmacy',
    qualifications: 'MD (Hom) — Materia Medica & Homoeopathic Pharmacy',
    designation: 'Academic Review Panel',
    subjects: ['HomUG-HMM-I', 'HomUG-HMM-II', 'HomUG-HMM-III', 'HomUG-HMM-IV', 'HomUG-HP'],
    bio: 'Curates comparative drug pictures, HPI potentisation tables, and high-yield keynote differentiations grounded in Allen, Boericke, Kent, and HPI monographs.',
    reviewScope: 'Drug proving citations, HPI formulas, and AIAPGET objective item verification.',
  },
  {
    id: 'fac_editorial_clinical',
    name: 'Department of Clinical Medicine, Surgery & Repertory',
    qualifications: 'MD (Hom) — Practice of Medicine & Repertory',
    designation: 'Academic Review Panel',
    subjects: ['HomUG-PM-III', 'HomUG-R-II', 'HomUG-SUR', 'HomUG-OG', 'HomUG-CM-I'],
    bio: 'Oversees anonymized educational clinical cases, bedside OSCE checklists, repertorisation labs, and modern diagnostic referral safety guidelines.',
    reviewScope: 'Clinical case anonymization, diagnostic accuracy, and red-flag triage standards.',
  },
  {
    id: 'fac_editorial_preclin',
    name: 'Department of Pre-Clinical & Paraclinical Sciences',
    qualifications: 'BHMS, MD (Hom) / Subject Specialists',
    designation: 'Academic Review Panel',
    subjects: ['HomUG-AN', 'HomUG-PHY', 'HomUG-PAT', 'HomUG-FMT'],
    bio: 'Maintains Anatomy, Physiology, Pathology, and Forensic Medicine study sheets, osteology spotters, and laboratory OSPE guides.',
    reviewScope: 'Standard biomedical textbook citations and 1st/2nd Prof CBDC learning outcomes.',
  },
];

export const INITIAL_AIAPGET_PAPERS: AiapgetPaper[] = [
  AIAPGET_2025_PAPER_RECORD,
  AIAPGET_2024_PAPER_RECORD,
  AIAPGET_2023_PAPER_RECORD,
  AIAPGET_2022_PAPER_RECORD,
  AIAPGET_2021_PAPER_RECORD,
  AIAPGET_2020_PAPER_RECORD,
  {
    id: 'aiapget_2019',
    streamId: 'homoeopathy',
    year: 2019,
    title: 'AIAPGET 2019 Homoeopathy Official Question Paper',
    examBody: 'National Testing Agency (NTA)',
    sourceLabel: 'Awaiting Official NTA / NDLI Homoeopathy PDF',
    sourceUrl: '',
    pdfUrl: '',
    pdfFileName: '',
    totalQuestions: 100,
    durationMins: 90,
    paperStatus: 'awaiting_pdf',
    answerKeyStatus: 'unverified',
    verificationNotes:
      'Official AIAPGET 2019 Homoeopathy PDF (100 questions, 90 minutes, +4/−1) has not been uploaded yet. Upload the genuine Homoeopathy PDF in Admin Paper Manager to publish verbatim questions.',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
];

