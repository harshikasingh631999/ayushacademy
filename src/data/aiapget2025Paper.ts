import type { AiapgetPaper, QuestionItem, TestDefinition } from '../types/academy';

export const AIAPGET_2025_PDF_URL = '';

export const AIAPGET_2025_EXAM_META = {
  testId: 'aiapget_2025_official_cbt',
  title: 'AIAPGET 2025 Homoeopathy — Official NTA Computer-Based Mock Test',
  shortTitle: 'AIAPGET 2025 Homoeopathy Official Paper',
  examBody: 'National Testing Agency (NTA)',
  examDate: '04-Jul-2025',
  examBatch: '10:00–12:00',
  durationMins: 120,
  totalQuestions: 120,
  positiveMarks: 4,
  negativeMarks: 1,
  maxMarks: 480,
  pdfUrl: AIAPGET_2025_PDF_URL,
  pdfFileName: 'AIAPGET-2025-Homoeopathy-Question-Paper.pdf',
} as const;

interface RawAiapget2025Item {
  qNo: number;
  qid: number;
  prompt: string;
  options: [string, string, string, string];
  /** 0 = A (1), 1 = B (2), 2 = C (3), 3 = D (4) — exact official PDF answer key */
  ans: 0 | 1 | 2 | 3;
  topic: string;
  explanation: string;
  reference: string;
}

function subjectMetaFromQid(qid: number): {
  subjectCode: string;
  subjectName: string;
  unit: string;
} {
  if (qid >= 5001 && qid <= 5012) {
    return {
      subjectCode: 'HomUG-HP',
      subjectName: 'Homoeopathic Pharmacy',
      unit: 'AIAPGET 2025 — Homoeopathic Pharmacy',
    };
  }
  if (qid >= 5013 && qid <= 5028) {
    return {
      subjectCode: 'HomUG-HMM-IV',
      subjectName: 'Homoeopathic Materia Medica',
      unit: 'AIAPGET 2025 — Homoeopathic Materia Medica',
    };
  }
  if (qid >= 5029 && qid <= 5036) {
    return {
      subjectCode: 'HomUG-OG',
      subjectName: 'Obstetrics & Gynaecology',
      unit: 'AIAPGET 2025 — Obstetrics & Gynaecology',
    };
  }
  if (qid >= 5037 && qid <= 5048) {
    return {
      subjectCode: 'HomUG-CM-I',
      subjectName: 'Community Medicine (PSM)',
      unit: 'AIAPGET 2025 — Community Medicine',
    };
  }
  if (qid >= 5049 && qid <= 5056) {
    return {
      subjectCode: 'HomUG-SUR',
      subjectName: 'Surgery',
      unit: 'AIAPGET 2025 — Surgery',
    };
  }
  if (qid >= 5057 && qid <= 5072) {
    return {
      subjectCode: 'HomUG-PM-III',
      subjectName: 'Practice of Medicine',
      unit: 'AIAPGET 2025 — Practice of Medicine',
    };
  }
  if (qid >= 5073 && qid <= 5076) {
    return {
      subjectCode: 'HomUG-PAT',
      subjectName: 'Pathology & Microbiology',
      unit: 'AIAPGET 2025 — Pathology & Microbiology',
    };
  }
  if (qid >= 5077 && qid <= 5080) {
    return {
      subjectCode: 'HomUG-PHY',
      subjectName: 'Human Physiology & Biochemistry',
      unit: 'AIAPGET 2025 — Human Physiology & Biochemistry',
    };
  }
  if (qid >= 5081 && qid <= 5084) {
    return {
      subjectCode: 'HomUG-AN',
      subjectName: 'Human Anatomy',
      unit: 'AIAPGET 2025 — Human Anatomy',
    };
  }
  if (qid >= 5085 && qid <= 5088) {
    return {
      subjectCode: 'HomUG-FMT',
      subjectName: 'Forensic Medicine & Toxicology',
      unit: 'AIAPGET 2025 — Forensic Medicine & Toxicology',
    };
  }
  if (qid >= 5089 && qid <= 5104) {
    return {
      subjectCode: 'HomUG-R-II',
      subjectName: 'Homoeopathic Repertory & Case Taking',
      unit: 'AIAPGET 2025 — Homoeopathic Repertory',
    };
  }
  return {
    subjectCode: 'HomUG-OM-IV',
    subjectName: 'Organon of Medicine & Homoeopathic Philosophy',
    unit: 'AIAPGET 2025 — Organon of Medicine',
  };
}

const RAW_AIAPGET_2025_ITEMS: RawAiapget2025Item[] = [
  {
    qNo: 1,
    qid: 5038,
    prompt:
      'Arrange the following phases of evolution of concept of public health in ascending chronological order from earliest to latest:\n\n(A) Health Promotion Phase\n(B) Social Engineering Phase\n(C) Disease Control Phase\n(D) Health for all\n\nChoose the correct answer from the options given below :',
    options: [
      '(C), (B), (A), (D)',
      '(A), (C), (B), (D)',
      '(C), (A), (D), (B)',
      '(C), (A), (B), (D)',
    ],
    ans: 3,
    topic: 'Evolution of Public Health',
    explanation:
      'Public health evolved chronologically through: Disease Control Phase (1880–1920) → Health Promotion Phase (1920–1960) → Social Engineering Phase (1960–1980) → Health for All Phase (1981–2000).',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 2,
    qid: 5023,
    prompt:
      'Spinal affections with burning along whole length of spine; backache, much < from sitting, > by walking about. Nape of neck weary from writing or any exertion. Pain in small of back; cannot bear back touched. Dull aching about the last dorsal or first lumbar vertebrae; worse sitting.\n\nSelect the right remedy for the symptom :',
    options: [
      'Rhus Toxicodendron',
      'Agaricus Muscarius',
      'Theridion Curassavicum',
      'Zincum Metallicum',
    ],
    ans: 3,
    topic: 'Spinal Affections — Zincum Metallicum',
    explanation:
      'Zincum metallicum features burning along the whole spine, dull aching about the last dorsal/first lumbar vertebrae, marked aggravation from sitting, and relief by walking about.',
    reference: 'H.C. Allen’s Keynotes and Characteristics — Zincum Metallicum.',
  },
  {
    qNo: 3,
    qid: 5011,
    prompt:
      'Which of the following statements are correct in reference to Fifty millesimal scale of potency?\n\n(A) Cones are used as vehicle\n(B) Dr. Hahnemann had termed the new preparation as – ‘Medicaments au globule’\n(C) The name ‘50 millesimal scale’ was coined by Dr. P. Schmidt\n(D) The scale was introduced in sixth edition of Organon of medicine\n(E) As per HPI instruction to start the process of preparation, 1 mg of drug substance is triturated with 1000 g of sugar of milk\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B) and (C) only',
      '(B), (C) and (D) only',
      '(B), (C) and (E) only',
      '(C), (D) and (E) only',
    ],
    ans: 1,
    topic: 'Fifty Millesimal (LM) Scale',
    explanation:
      'Hahnemann introduced the 50-millesimal scale in the 6th edition of Organon (§270), calling it "Medicaments au globule"; Dr. Pierre Schmidt coined the term "50 millesimal scale". Poppy-seed sized globules (not cones) are used, and initial trituration begins with 1 grain (65 mg) up to 3C.',
    reference: 'D.D. Banerjee, Augmented Textbook of Homoeopathic Pharmacy; Organon 6th Ed. §270.',
  },
  {
    qNo: 4,
    qid: 5010,
    prompt:
      'The Mother preparation of which of the following Drug does not have a Drug power of 1/100 in New method?',
    options: ['Acidum Picricum', 'Spigelia', 'Glonoinum', 'Arsenicum album'],
    ans: 1,
    topic: 'Drug Strength — New Method',
    explanation:
      'Under the New Method (American Homoeopathic Pharmacopoeia / HPI), Spigelia mother tincture has a standard drug strength of 1/10, whereas Acidum picricum, Glonoinum, and Arsenicum album solutions/preparations are prepared at 1/100 strength.',
    reference: 'Mandal & Mandal, A Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 5,
    qid: 5006,
    prompt: 'Which of the following is an artificial source of Imponderabilia?',
    options: [
      'Magnetis polus australis',
      'Magnetis poli ambo',
      'Sol',
      'Radium bromide',
    ],
    ans: 3,
    topic: 'Sources of Homoeopathic Drugs — Imponderabilia',
    explanation:
      'Natural imponderabilia include Sol, Luna, Magnetis poli ambo, and Magnetis polus australis/arcticus; artificial imponderabilia include X-ray, Electricity, and Radium preparations (Radium bromide is listed under artificial/radioactive energy sources in pharmacy textbooks).',
    reference: 'D.D. Banerjee / Mandal & Mandal, Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 6,
    qid: 5030,
    prompt:
      'Given below are two statements :\n\nStatement I : Pus protruding through Fibrial end of fallopian tube is sure sign of Genital TB.\nStatement II : HSG is contraindicated in Genital TB\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Genital Tuberculosis',
    explanation:
      'In genital tuberculosis, caseous pus protruding through the fimbrial ostium of the fallopian tube is classically described, and hysterosalpingography (HSG) is contraindicated in active/suspected pelvic tuberculosis due to risk of flare-up and dissemination.',
    reference: 'D.C. Dutta’s Textbook of Gynecology.',
  },
  {
    qNo: 7,
    qid: 5052,
    prompt: 'Policeman’s Heel is',
    options: [
      'Plantar fascitis',
      'Hallux Vulgus',
      'Hallux rigidus',
      'Hammer Toe',
    ],
    ans: 0,
    topic: 'Foot & Heel Disorders',
    explanation:
      'Policeman’s heel is the classical clinical name for plantar fasciitis (calcaneal spur/enthesopathy causing inferior heel pain worse on first morning steps).',
    reference: 'S. Das, A Concise Textbook of Surgery / Maheshwari Orthopaedics.',
  },
  {
    qNo: 8,
    qid: 5063,
    prompt: 'Austin flint murmur is heard in',
    options: [
      'Tricuspid regurgitation',
      'Mitral regurgitation',
      'Aortic regurgitation',
      'Pulmonary regurgitation',
    ],
    ans: 2,
    topic: 'Valvular Heart Disease — Murmurs',
    explanation:
      'Austin Flint murmur is a low-pitched mid-to-late diastolic rumbling murmur heard at the cardiac apex in severe chronic aortic regurgitation due to the regurgitant jet impinging on the anterior mitral leaflet.',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 9,
    qid: 5075,
    prompt:
      'Choose the correct sequence of cellular events in acute inflammation :\n\n(A) Chemotaxis\n(B) Margination\n(C) Phagocytosis\n(D) Rolling and Adhesion\n(E) Transmigration',
    options: [
      '(A), (D), (E), (B), (C)',
      '(B), (D), (E), (A), (C)',
      '(A), (B), (C), (D), (E)',
      '(D), (B), (E), (A), (C)',
    ],
    ans: 1,
    topic: 'Acute Inflammation — Leukocyte Recruitment',
    explanation:
      'Leukocyte extravasation and action proceed in sequence: Margination (B) → Rolling and Adhesion (D) → Transmigration/Diapedesis (E) → Chemotaxis (A) → Phagocytosis (C).',
    reference: 'Robbins Basic Pathology / Harsh Mohan Textbook of Pathology.',
  },
  {
    qNo: 10,
    qid: 5091,
    prompt: 'The Rubric “Related Remedies” is found in :',
    options: [
      'Boenninghausen’s Therapeutic Pocket Book',
      'Clinical repertory by Oscar E. Boericke',
      'Repertory of the Homeopathic materia medica – by J.T. Kent',
      'Boger Boenninghausen’s Characteristics and Repertory',
    ],
    ans: 3,
    topic: 'BBCR Structure',
    explanation:
      'Boger Boenninghausen’s Characteristics and Repertory (BBCR) includes the section/rubric "Related Remedies" (Concordances/Relationship of Remedies) as part of its classical Boenninghausen lineage.',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 11,
    qid: 5074,
    prompt:
      'Which of the following is the commonest histologic form of malignant epithelial lung tumors?',
    options: [
      'Small – Cell lung carcinoma',
      'Squamous cell carcinoma',
      'Adeno carcinoma',
      'Large cell carcinoma',
    ],
    ans: 2,
    topic: 'Lung Neoplasms',
    explanation:
      'Adenocarcinoma is currently the most common histologic type of primary malignant lung cancer overall, especially in non-smokers and women.',
    reference: 'Robbins & Cotran Pathologic Basis of Disease.',
  },
  {
    qNo: 12,
    qid: 5104,
    prompt:
      'Who emphasized the importance of relationship of remedies in the following statement :\n\n“Some remedies are in harmony with others, some neutral, some inimical. The most similar ones, as a rule, are complementary. They antidote each other’s bad effects, follow each other well and often make up for the deficiencies of others”.',
    options: [
      'Dr. Boenninghausen',
      'Dr. T.F. Allen',
      'Dr. H.A. Roberts',
      'Dr. C.M. Boger',
    ],
    ans: 2,
    topic: 'Relationship of Remedies',
    explanation:
      'Dr. H.A. Roberts emphasized remedy relationships (complementary, inimical, antidotal, following well) in The Principles and Art of Cure by Homoeopathy.',
    reference: 'H.A. Roberts, The Principles and Art of Cure by Homoeopathy.',
  },
  {
    qNo: 13,
    qid: 5015,
    prompt:
      '“Amblyopia or asthenopia from over exertion of eyes or anomalies of refraction, from over-use in bad light; fine sewing, over-reading at night; misty, dim vision, with complete obscuration at a distance”.\n\nChoose the correct option from below :',
    options: [
      'Natrum Sulph.',
      'Argentum Metallicum',
      'Ruta Graveolens',
      'Physostigma',
    ],
    ans: 2,
    topic: 'Eye Strain — Ruta Graveolens',
    explanation:
      'Ruta graveolens is the classic keynote remedy for asthenopia and eye strain from fine sewing, over-reading at night, or working in bad light with aching, burning eyes.',
    reference: 'H.C. Allen’s Keynotes — Ruta Graveolens.',
  },
  {
    qNo: 14,
    qid: 5013,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Urine dribbles while sitting\n(B) Red sand in urine\n(C) Ailments after catheterization\n(D) Radiating pain with bubbling sensation in kidneys\n\nList II\n(I) Mag. phos\n(II) Sarsaparilla\n(III) Berberis vulg\n(IV) Ocimum can\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
      '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
    ],
    ans: 0,
    topic: 'Urinary Remedies Comparison',
    explanation:
      'Sarsaparilla: urine dribbles while sitting, passes freely standing (A-II); Ocimum canum: red sand/brick-dust sediment in urine (B-IV); Magnesia phosphorica: ailments/spasms after catheterization (C-I); Berberis vulgaris: radiating renal pain with bubbling sensation (D-III).',
    reference: 'William Boericke, Pocket Manual of Homoeopathic Materia Medica; Allen’s Keynotes.',
  },
  {
    qNo: 15,
    qid: 5094,
    prompt: 'The first step of repertorization is',
    options: [
      'Selection of repertory',
      'Case taking',
      'Converting patient’s symptoms into rubrics of the repertory',
      'Analysis and evaluation of symptoms',
    ],
    ans: 1,
    topic: 'Steps of Repertorization',
    explanation:
      'Proper case taking is the foundational first step of repertorization, followed by recording, analysis and evaluation of symptoms, erecting totality, selection of repertory, conversion to rubrics, and repertorial work-up.',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 16,
    qid: 5073,
    prompt:
      'The greatest elevation of serum alkaline phosphatase level is most likely to be found in which of the following liver disease?',
    options: [
      'Hepatitis',
      'Fatty liver',
      'Cirrhosis of liver',
      'Biliary tract obstruction',
    ],
    ans: 3,
    topic: 'Liver Function Tests',
    explanation:
      'Serum alkaline phosphatase (ALP) is synthesized by biliary canalicular epithelium and shows its most marked elevation (>3–4× normal) in extrahepatic or intrahepatic biliary tract obstruction (cholestasis).',
    reference: 'Harsh Mohan, Textbook of Pathology; Davidson’s Medicine.',
  },
  {
    qNo: 17,
    qid: 5047,
    prompt: 'The Bivalent OPV (bOPV) does not contain',
    options: [
      'Poliovirus Serotype 1',
      'Poliovirus Serotype 3',
      'Poliovirus Serotype 2',
      'Killed Poliovirus',
    ],
    ans: 2,
    topic: 'Polio Immunization — bOPV',
    explanation:
      'Following global eradication of wild poliovirus type 2, the 2016 global "switch" replaced trivalent OPV with bivalent OPV (bOPV) containing live attenuated serotypes 1 and 3 only (omitting Serotype 2).',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 18,
    qid: 5026,
    prompt:
      'Match List I with List II :\n\nList I (Drugs)\n(A) Iodium\n(B) Ruta graveolens\n(C) Thuja Occ\n(D) Nux Vomica\n\nList II (Complementary)\n(I) Lycopodium\n(II) Medorrhinum\n(III) Calcarea Phos.\n(IV) Sulphur\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
      '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)',
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
    ],
    ans: 3,
    topic: 'Complementary Remedies',
    explanation:
      'Classical complementary pairs: Iodium — Lycopodium (A-I); Ruta graveolens — Calcarea phosphorica (B-III); Thuja occidentalis — Medorrhinum (C-II); Nux vomica — Sulphur (D-IV).',
    reference: 'H.C. Allen’s Keynotes; Gibson Miller’s Relationship of Remedies.',
  },
  {
    qNo: 19,
    qid: 5107,
    prompt:
      'While taking an acute case, little attention needs to be given to chronic symptoms because in acute condition',
    options: [
      'Chronic symptoms usually retire into background',
      'Lucid interval is common',
      'Administration of sulphur is the first line of treatment',
      'Chronic symptoms cause indisposition',
    ],
    ans: 0,
    topic: 'Acute Case Taking — Kent / Organon',
    explanation:
      'During an acute disease episode, chronic miasmatic symptoms temporarily retire into the background and only the presenting acute symptom totality is prescribed upon; chronic symptoms re-emerge once the acute storm subsides.',
    reference: 'J.T. Kent, Lectures on Homoeopathic Philosophy; Organon of Medicine.',
  },
  {
    qNo: 20,
    qid: 5022,
    prompt:
      'Inflammation of ovaries or uterus after abortions or premature labour. Promotes expulsion of moles or foreign bodies from uterus. Retained Placenta from atony of uterus; intense after pains.\n\nIdentify the medicine from below :',
    options: ['Sabina', 'Caulophyllum', 'Secale cor', 'Actea racemosa'],
    ans: 0,
    topic: 'Female Therapeutics — Sabina',
    explanation:
      'Allen’s Keynotes lists under Sabina: inflammation of ovaries or uterus after abortion or premature labour, promotes expulsion of moles or foreign bodies from uterus, and retained placenta from uterine atony with intense after-pains.',
    reference: 'H.C. Allen’s Keynotes — Sabina.',
  },
  {
    qNo: 21,
    qid: 5117,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Hydrogenoid constitution\n(B) Sphere of Similia\n(C) Law of least action\n(D) Determinative symptom\n\nList II\n(I) Maupertius\n(II) Garthe Boericke\n(III) Grauvogl\n(IV) Dake\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
    ],
    ans: 1,
    topic: 'Homoeopathic Philosophy & Pioneers',
    explanation:
      'Hydrogenoid constitution — von Grauvogl (A-III); Sphere of Similia — J.P. Dake (B-IV); Law of Least Action — Maupertuis (C-I); Determinative symptoms — Garth Boericke (D-II).',
    reference: 'Stuart Close, Genius of Homoeopathy; Garth Boericke, Compend of Principles of Homoeopathy.',
  },
  {
    qNo: 22,
    qid: 5029,
    prompt:
      'Which of the following is the most common presenting symptom of Pelvic Inflammatory Disease (PID)?',
    options: [
      'High grade fever',
      'Lower abdominal pain',
      'Dorsal backache',
      'Abnormal vaginal discharge with dyspareunia',
    ],
    ans: 1,
    topic: 'Pelvic Inflammatory Disease',
    explanation:
      'Bilateral lower abdominal / pelvic pain (often dull aching, starting during or shortly after menses) is the most common presenting symptom of Pelvic Inflammatory Disease.',
    reference: 'D.C. Dutta’s Textbook of Gynecology.',
  },
  {
    qNo: 23,
    qid: 5045,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Terminal Method\n(B) First generation IUD\n(C) Second generation IUD\n(D) Third generation IUD\n\nList II\n(I) Lippe’s loop\n(II) Cu-T\n(III) Levonorgestrel\n(IV) Vasectomy\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(III), (B)-(II), (C)-(I), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
    ],
    ans: 1,
    topic: 'Contraception & Family Planning',
    explanation:
      'Terminal method = Vasectomy/Tubectomy (A-IV); 1st-gen non-medicated IUD = Lippes loop (B-I); 2nd-gen copper IUD = Cu-T (C-II); 3rd-gen hormone-releasing IUD = Levonorgestrel LNG-IUS (D-III).',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 24,
    qid: 5039,
    prompt:
      'Which of the following statements are correct?\n\n(A) Most common route of HIV transmission is Sexual Transmission\n(B) HIV was previously known as “lymphadenopathy associated virus”\n(C) AIDS related complex is the end stage of HIV infection\n(D) Primary Immune system disorder associated with HIV infection is gradual depletion of CD 8+ T – lymphocytes',
    options: [
      '(A) and (C) only',
      '(B) and (D) only',
      '(C) and (D) only',
      '(A) and (B) only',
    ],
    ans: 3,
    topic: 'HIV / AIDS Epidemiology',
    explanation:
      'Sexual transmission is the commonest route of HIV spread (A) and HIV was originally called LAV (lymphadenopathy-associated virus) / HTLV-III (B). HIV primarily depletes CD4+ T-lymphocytes (not CD8+), and AIDS-related complex is an earlier symptomatic stage, not the end stage.',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 25,
    qid: 5115,
    prompt:
      'In introduction to Organon of Medicine, Hahnemann had recommended Male Fern root in the treatment of morbid symptoms of',
    options: ['Obstructive jaundice', 'Purpura miliaris', 'Tape worm', 'Scabies'],
    ans: 2,
    topic: 'Introduction to Organon of Medicine',
    explanation:
      'In the Introduction to the Organon of Medicine, Hahnemann cites Filix mas (male fern root) as an example of a remedy acting homoeopathically/specifically on the morbid symptoms associated with tapeworm.',
    reference: 'Samuel Hahnemann, Organon of Medicine (Introduction).',
  },
  {
    qNo: 26,
    qid: 5086,
    prompt:
      'The force of constriction necessary for occlusion of trachea is equivalent of',
    options: ['1 kg', '3 kgs', '5 kgs', '15 kgs'],
    ans: 3,
    topic: 'Asphyxial Deaths — Hanging & Strangulation',
    explanation:
      'Approximate neck constriction weights required for occlusion: Jugular veins ~2 kg, Carotid arteries ~3.5–5 kg, Trachea ~15 kg, Vertebral arteries ~16–30 kg.',
    reference: 'K.S. Narayan Reddy, The Essentials of Forensic Medicine and Toxicology.',
  },
  {
    qNo: 27,
    qid: 5002,
    prompt:
      'Which of the following statements are correct regarding Homoeopathic Pharmacopoeia of India (HPI)?\n\n(A) First volume had monograph of 180 drugs.\n(B) Third volume was published in 1988.\n(C) First HPI was compiled by committee under chairmanship of J.N. Kanjilal.\n(D) HPI is included in second schedule of Drugs and Cosmetics Act 1940.\n\nChoose the correct answer from the options given below :',
    options: [
      '(A) and (D) only',
      '(B) and (C) only',
      '(B) and (D) only',
      '(A), (C) and (D) only',
    ],
    ans: 0,
    topic: 'Homoeopathic Pharmacopoeia of India (HPI)',
    explanation:
      'HPI Volume I (1971) contained 180 drug monographs (A) and HPI is recognized under the Second Schedule of the Drugs and Cosmetics Act, 1940 (D). Volume I was chaired by Dr. B.K. Sarkar (not J.N. Kanjilal), and Volume III was published in 1978.',
    reference: 'Homoeopathic Pharmacopoeia of India (HPI); Mandal & Mandal Pharmacy.',
  },
  {
    qNo: 28,
    qid: 5031,
    prompt:
      'The vaginal discharge for the first fortnight during puerperium, which is pale white in colour, is known as',
    options: ['Lochia rubra', 'Lochia serosa', 'Lochia alba', 'Leucorrhoea'],
    ans: 2,
    topic: 'Normal Puerperium — Lochia',
    explanation:
      'Lochia progresses from Lochia rubra (red, days 1–4) → Lochia serosa (yellowish/pinkish, days 5–9) → Lochia alba (pale white, days 10–15).',
    reference: 'D.C. Dutta’s Textbook of Obstetrics.',
  },
  {
    qNo: 29,
    qid: 5070,
    prompt:
      'Consider the following statements about their correctness about the different gait disturbance and their description :\n\n(A) Parkinsonian : Stooped posture, shuffling, loss of arm swing, postural instability, freezing.\n(B) Spastic : Stiff ‘walking – through – mud’ or scissor’s gait.\n(C) Central ataxia : wide-based, ‘drunken’. Tandem gait poor\n(D) Sensory ataxia : Waddling (Proximal Weakness), Bilateral Trendelenburg Signs.\n(E) Myopathic : Wide – based, Positive Romberg Sign\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B) and (C) only',
      '(B) and (E) only',
      '(A), (C) and (D) only',
      '(A), (C), (D) and (E) only',
    ],
    ans: 0,
    topic: 'Neurological Gait Disturbances',
    explanation:
      'Statements (A), (B), and (C) are accurate. Statements (D) and (E) are swapped: waddling/Trendelenburg gait is myopathic, whereas wide-based stamping gait with positive Romberg sign is sensory ataxia.',
    reference: 'Davidson’s Principles and Practice of Medicine; Harrison’s Internal Medicine.',
  },
  {
    qNo: 30,
    qid: 5046,
    prompt:
      'The process of rapid screening of a child with Severe Acute Malnutrition (SAM) is known as',
    options: ['Track', 'Trace', 'Triad', 'Triage'],
    ans: 3,
    topic: 'Paediatric Nutrition & SAM',
    explanation:
      'Triage is the rapid initial screening of sick/malnourished children arriving at a health facility to prioritize emergency signs, priority signs, and non-urgent cases.',
    reference: 'WHO / NHM Facility-Based Management of Children with SAM; K. Park.',
  },
  {
    qNo: 31,
    qid: 5108,
    prompt:
      'The first line of homoeopathic treatment of acute topical affections is administration of',
    options: [
      'Sulphur',
      'Anti-syphilitic remedy',
      'General class of proved medicines',
      'Cauterisation',
    ],
    ans: 2,
    topic: 'Local Diseases — Organon §195–196',
    explanation:
      'For acute local/topical maladies of recent origin, Hahnemann recommends internal administration from the general class of proved homoeopathic medicines selected on the totality of symptoms (whereas chronic local maladies require antipsoric remedies).',
    reference: 'Samuel Hahnemann, Organon of Medicine (§194–196).',
  },
  {
    qNo: 32,
    qid: 5089,
    prompt:
      'The Rubric ‘Vertigo’ is given in Boenninghausen’s TPB under which chapter :',
    options: ['Internal head', 'External head', 'Intellect', 'Sensations'],
    ans: 2,
    topic: 'Boenninghausen’s TPB Structure',
    explanation:
      'In Boenninghausen’s Therapeutic Pocket Book (BTPB), the rubric "Vertigo" is placed under the chapter "Mind and Intellect" (specifically Intellect / Sensorium section).',
    reference: 'C.M.F. von Boenninghausen, Therapeutic Pocket Book; S.K. Tiwari.',
  },
  {
    qNo: 33,
    qid: 5083,
    prompt: 'Following structures form part of the stomach bed, except',
    options: [
      'Diaphragm',
      'Left suprarenal gland',
      'Pancreas',
      'Coeliac Trunk',
    ],
    ans: 3,
    topic: 'Gross Anatomy — Stomach Bed',
    explanation:
      'The stomach bed consists of the diaphragm, left kidney, left suprarenal gland, pancreas, splenic artery, transverse mesocolon, splenic flexure of colon, and spleen (separated by lesser sac). The coeliac trunk does not form part of the stomach bed.',
    reference: 'B.D. Chaurasia’s Human Anatomy, Vol. 2.',
  },
  {
    qNo: 34,
    qid: 5050,
    prompt: 'Heimlich Manoeuvre is prerformed :',
    options: [
      'To correct BPPV',
      'To Stop Epistaxis',
      'To dislodge foreign body in ear',
      'To dislodge foreign body in Air passage',
    ],
    ans: 3,
    topic: 'Emergency Airway Management',
    explanation:
      'The Heimlich manoeuvre (subdiaphragmatic abdominal thrusts) increases intrathoracic pressure to expel an obstructing foreign body from the airway (choking).',
    reference: 'Bailey & Love’s Short Practice of Surgery; Dhingra ENT.',
  },
  {
    qNo: 35,
    qid: 5025,
    prompt:
      'Vertigo when stooping, or when rising after stooping; on every change of position.\n\n(A) Bryonia Alba\n(B) Belladonna\n(C) Colocynthis\n(D) Conium Mac\n(E) Theridion Curassavicum\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B) only',
      '(A), (C) only',
      '(A), (D) only',
      '(A), (E) only',
    ],
    ans: 0,
    topic: 'Vertigo Modalities — Materia Medica',
    explanation:
      'Allen’s Keynotes records under Belladonna: "Vertigo when stooping, or when rising after stooping; on every change of position" and cross-references Bryonia alba as the paired remedy.',
    reference: 'H.C. Allen’s Keynotes — Belladonna / Bryonia Alba.',
  },
  {
    qNo: 36,
    qid: 5081,
    prompt: 'Which bone does not follow the “Law of ossification”.',
    options: ['Femur', 'Tibia', 'Humerus', 'Fibula'],
    ans: 3,
    topic: 'General Osteology — Law of Ossification',
    explanation:
      'The fibula violates the law of ossification because its lower epiphysis appears first (around 1st year) and also unites first (16–18 years), whereas the law states the epiphysis appearing first normally unites last.',
    reference: 'B.D. Chaurasia’s Handbook of General Anatomy.',
  },
  {
    qNo: 37,
    qid: 5014,
    prompt:
      '“Pains flying like electric shocks; shooting, lancinating; rapidly shifting; worse from motion and at night”.\n\nChoose the correct remedy from below :',
    options: ['Belladonna', 'Apis mell', 'Phytolacca', 'Chamomilla'],
    ans: 2,
    topic: 'Characteristic Pains — Phytolacca',
    explanation:
      'Phytolacca decandra has shooting, lancinating, rapidly shifting pains flying like electric shocks, aggravated by motion and at night.',
    reference: 'H.C. Allen’s Keynotes — Phytolacca Decandra.',
  },
  {
    qNo: 38,
    qid: 5096,
    prompt:
      'Arrange the following regional repertories in the chronological order of their first publication\n\n(A) Repertory on uterine therapeutics by – Henry Minton\n(B) Repertory of diarrhoea by – J. Bell\n(C) Repertory of Fevers by – H.C. Allen\n(D) Repertory of Eyes by – Berridge\n(E) Repertory of Heamorrhoids – By Guernsey\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (D), (B), (C), (E)',
      '(B), (D), (C), (E), (A)',
      '(D), (B), (E), (A), (C)',
      '(D), (A), (B), (C), (E)',
    ],
    ans: 1,
    topic: 'Chronology of Regional Repertories',
    explanation:
      'First publication years: Bell’s Diarrhoea (1869, B) → Berridge’s Eyes (1873, D) → H.C. Allen’s Intermittent Fever (1879, C) → Guernsey’s Haemorrhoids (1882, E) → Minton’s Uterine Therapeutics (1884, A).',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 39,
    qid: 5003,
    prompt:
      'Match List I with List II :\n\nList I (Drug)\n(A) Aethusa cynapium\n(B) Asafoetida\n(C) Phytolacca decandra\n(D) Coffea cruda\n\nList II (Part used)\n(I) Roots\n(II) Seeds\n(III) Whole plant\n(IV) Gum resin\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
    ],
    ans: 3,
    topic: 'Parts Used of Vegetable Drugs',
    explanation:
      'Aethusa cynapium = whole fresh flowering plant (A-III); Asafoetida = gum resin (B-IV); Phytolacca decandra = fresh root (C-I); Coffea cruda = unroasted seeds/beans (D-II).',
    reference: 'Homoeopathic Pharmacopoeia of India; Mandal & Mandal Pharmacy.',
  },
  {
    qNo: 40,
    qid: 5061,
    prompt: 'Hamman’s sign is related with :',
    options: [
      'Oesophageal Atresia',
      'Oesophageal Rupture',
      'Achalasia of Oesophagus',
      'Oesophagael Diverticulum',
    ],
    ans: 1,
    topic: 'Oesophageal Emergencies — Boerhaave Syndrome',
    explanation:
      'Hamman’s sign is a crunching, rasping sound synchronous with the heartbeat heard over the precordium due to pneumomediastinum, classically associated with oesophageal rupture (Boerhaave syndrome).',
    reference: 'Bailey & Love’s Surgery; Davidson’s Medicine.',
  },
  {
    qNo: 41,
    qid: 5098,
    prompt:
      'Given below are two statements :\n\nStatement I : The Rubric ‘cold breath’ is found in ‘respiration’ chapter of Kent’s repertory.\nStatement II : The Rubric ‘Hot breath’ is found in ‘mouth’ chapter of Kent’s repertory.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 1,
    topic: 'Kent’s Repertory — Rubric Locations',
    explanation:
      'In Kent’s Repertory, "Breath, cold" is located in the Mouth chapter (and also Respiration has "Cold"), while "Hot" breath is found under Respiration (not Mouth) — per official NTA key, both statements as paired are incorrect.',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica.',
  },
  {
    qNo: 42,
    qid: 5056,
    prompt:
      'Which of the following features are true for direct inguinal hernia?\n\n(A) Women particularly never develop this\n(B) Very common to encounter strangulation in this\n(C) Elderly individuals are usually affected\n(D) It appears as a forward bulge\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (C) and (D) only',
      '(A), (B) and (C) only',
      '(B), (C) and (D) only',
      '(A), (B) and (D) only',
    ],
    ans: 0,
    topic: 'Inguinal Hernia',
    explanation:
      'Direct inguinal hernia protrudes directly forward through Hesselbach’s triangle, occurs predominantly in elderly men with weak abdominal musculature, is rare in women, and has a wide neck so strangulation is uncommon (making B false).',
    reference: 'S. Das, A Concise Textbook of Surgery; Bailey & Love’s Surgery.',
  },
  {
    qNo: 43,
    qid: 5005,
    prompt: 'Plussing method is',
    options: [
      'Extension of dose by adding water to the remedy solution and succussing further',
      'Addition of back potency in remedy solution',
      'Conversion of solid vehicle into liquid vehicle',
      'Method of preparation of straight potency',
    ],
    ans: 0,
    topic: 'Posology & Plussing Method',
    explanation:
      'The plussing method consists of dissolving the remedy in water, administering a dose, then adding fresh water and succussing the solution before subsequent doses to slightly modify potency each time.',
    reference: 'D.D. Banerjee, Augmented Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 44,
    qid: 5119,
    prompt:
      'Identify the correct statements in relation to mental disease as mentioned below :\n\n(A) Insanity or mania caused by fright, vexation etc. that have suddenly broken out as an acute disease, may be treated with opium.\n(B) It never happens that a mental or emotional disease of long standing ceases spontaneously (for the internal dyscrasia itself again transfers to the grosser corporeal organs).\n(C) The state of the disposition of the patient often chiefly determines the selection of the homoeopathic remedy\n(D) Hahnemann has recommended auxiliary mental regimen in management of mental and emotional diseases resulting from corporeal maladies.\n(E) A cold caught a many years ago, a former fright, a sprain or vexation etc. are too significant to develop and maintain chronic disease in a healthy body.\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B), (D) only',
      '(A), (C), (E) only',
      '(B), (C), (D) only',
      '(C), (D), (E) only',
    ],
    ans: 2,
    topic: 'Mental Diseases — Organon §210–230',
    explanation:
      'Statements (B), (C) [§211], and (D) [§228–229] align with Hahnemann’s teachings on mental diseases. In §221, acute insanity from fright/vexation is treated with remedies like Aconite, Belladonna, Stramonium, Hyoscyamus, Mercury (not specifically Opium alone), and §207/§78 notes such past events are too insignificant to produce chronic disease in a healthy body.',
    reference: 'Samuel Hahnemann, Organon of Medicine (§210–230).',
  },
  {
    qNo: 45,
    qid: 5060,
    prompt:
      'The clinical condition Phaeochromocytoma results due to which Hormone produced in excess :',
    options: [
      'Insulin',
      'Aldosterone',
      'Cortisol',
      'Noradrenaline (norepinephrine) and Adrenaline (epinephrine)',
    ],
    ans: 3,
    topic: 'Endocrinology — Adrenal Medulla',
    explanation:
      'Phaeochromocytoma is a catecholamine-secreting tumour of chromaffin cells (usually adrenal medulla) producing excess adrenaline (epinephrine) and noradrenaline (norepinephrine).',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 46,
    qid: 5007,
    prompt: '“Snow bread” is the common name of',
    options: [
      'Arum triphyllum',
      'Cyclamen europeum',
      'Ruta graveolens',
      'Urtica urens',
    ],
    ans: 1,
    topic: 'Common Names of Homoeopathic Drugs',
    explanation:
      'Cyclamen europaeum is commonly known as "Sow bread" (printed as "Snow bread" in this question paper).',
    reference: 'William Boericke, Materia Medica; Homoeopathic Pharmacy Common Names.',
  },
  {
    qNo: 47,
    qid: 5082,
    prompt: 'Which of the following structure does not pass through the carpal tunnel?',
    options: [
      'Palmaris longus',
      'Tendons of flexor digitorum superficialis',
      'Tendon of flexor pollicis longus',
      'Tendon of flexor carpi radialis',
    ],
    ans: 0,
    topic: 'Upper Limb Anatomy — Carpal Tunnel',
    explanation:
      'The Palmaris longus tendon passes superficial to the flexor retinaculum (not through the carpal tunnel) and inserts into the palmar aponeurosis. (Note: FCR passes through a split compartment of the flexor retinaculum, while Palmaris longus lies clearly superficial.)',
    reference: 'B.D. Chaurasia’s Human Anatomy, Vol. 1.',
  },
  {
    qNo: 48,
    qid: 5068,
    prompt:
      'Which of the following statements are correct about Human Papilloma Virus (HPV) infection?\n\n(A) HPV infection has no viremic phase which may account for incomplete antibody response to HPV infection.\n(B) People with no history of sexual intercourse have a lower detection rate of HPV.\n(C) Subclinical cervical HPV infections do not occur.\n(D) Genital warts are caused primarily by HPV type 6 or 11.',
    options: [
      '(A), (B), (C) only',
      '(A), (C), (D) only',
      '(A), (B), (D) only',
      '(B), (C), (D) only',
    ],
    ans: 2,
    topic: 'Infectious Diseases — HPV',
    explanation:
      'HPV remains confined to epithelium with no viremic phase (A), is strongly linked to sexual contact (B), and HPV types 6 and 11 cause ~90% of genital warts (D). Subclinical cervical HPV infections are actually very common, so (C) is false.',
    reference: 'Harrison’s Principles of Internal Medicine.',
  },
  {
    qNo: 49,
    qid: 5100,
    prompt:
      'Identify the correct statements from the options given below :\n\n(A) Dr. George Broussalian’s card repertory was based on Kent’s work having 640 medicines and 1861 cards.\n(B) Dr. Jugal Kishore made the first card repertory in India.\n(C) Dr. Kent encouraged Dr. Margaret Tyler to prepare and publish a punched card repertory based on Kent’s Repertory\n(D) Dr. P. Sankaran prepared and published a card repertory based on Boger’s card repertory having 292 medicines and 420 cards.\n(E) Jaminez’s card repertory first introduced the evaluation of drugs on the cards.\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B), (C) only',
      '(A), (D), (E) only',
      '(C), (D), (B) only',
      '(E), (C), (B) only',
    ],
    ans: 1,
    topic: 'Card Repertories',
    explanation:
      'Statements (A), (D), and (E) are correct. Dr. P. Sankaran (not Dr. Jugal Kishore) published the first Indian card repertory (1955), and Kent did not encourage Margaret Tyler to publish a punched card repertory (Tyler & Weir worked on Kent’s Repertory teaching/repertorising cards).',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 50,
    qid: 5084,
    prompt:
      'Match List I with List II :\n\nList I (Structure)\n(A) Foramen Ovale\n(B) Foramen Magnum\n(C) Anterior Condylar Canal\n(D) Jugular Foramen\n\nList II (Content)\n(I) Hypoglossal nerve\n(II) Meningeal branch of occipital artery\n(III) Mandibular nerve\n(IV) Vertebral arteries\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
      '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)',
    ],
    ans: 1,
    topic: 'Foramina of Base of Skull',
    explanation:
      'Foramen ovale transmits Mandibular nerve (A-III); Foramen magnum transmits Vertebral arteries (B-IV); Anterior condylar (hypoglossal) canal transmits Hypoglossal nerve (C-I); Jugular foramen transmits meningeal branch of occipital/ascending pharyngeal artery (D-II).',
    reference: 'B.D. Chaurasia’s Human Anatomy, Vol. 3.',
  },
  {
    qNo: 51,
    qid: 5120,
    prompt:
      'Consider the following statements :\n\n(A) Cognates are closely related to each other\n(B) Administration of antidote after wrong administration of medicine is a form of second prescription\n(C) When the symptoms commence to change in an orderly way and finally go back to their original state it is indication for administration of complementary medicine.\n(D) Change of the remedy is required when striking new symptoms appear and there is an entire change of base in the symptoms.\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B) and (D) only',
      '(A), (C), (D) only',
      '(B) and (D) only',
      '(A) and (B) only',
    ],
    ans: 0,
    topic: 'Second Prescription — Kent’s Philosophy',
    explanation:
      'Statements (A), (B), and (D) are correct per Kent’s lecture on Second Prescription. When symptoms return in reverse order to their original state, it calls for repeating the same remedy (or waiting), not a complementary remedy.',
    reference: 'J.T. Kent, Lectures on Homoeopathic Philosophy (Second Prescription).',
  },
  {
    qNo: 52,
    qid: 5041,
    prompt:
      'Match List I with List II :\n\nList I (Zoonosis)\n(A) Q-Fever\n(B) Lassa Fever\n(C) Toxoplasmosis\n(D) Schistosomiasis\n\nList II (Class of Infective agent)\n(I) Protozoa\n(II) Bacteria\n(III) Helminth\n(IV) Virus\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(II), (B)-(IV), (C)-(III), (D)-(I)',
    ],
    ans: 3,
    topic: 'Zoonotic Diseases',
    explanation:
      'Q-Fever is caused by Coxiella burnetii (Bacteria, II) and Lassa fever by Arenavirus (Virus, IV) — matching Option D in the official NTA AIAPGET 2025 PDF key. Academic note: In standard microbiology, Toxoplasmosis is caused by a Protozoan (Toxoplasma gondii, I) and Schistosomiasis by a Helminth/trematode (III), though none of the printed options pair (A)-(II), (B)-(IV), (C)-(I), (D)-(III); Option D is retained strictly per the official PDF key.',
    reference: 'Official NTA AIAPGET 2025 Key; K. Park, Preventive and Social Medicine.',
  },
  {
    qNo: 53,
    qid: 5077,
    prompt:
      'The cells in the last part of Distal Convoluted tubule and in the collecting ducts that reabsorb sodium and are regulated by ADH and Aldosterone are known as',
    options: [
      'Macula Densa',
      'Juxtaglomerular Cells',
      'Principal Cells',
      'Mesangial Cells',
    ],
    ans: 2,
    topic: 'Renal Physiology — Collecting Duct',
    explanation:
      'Principal cells in the late distal convoluted tubule and collecting ducts reabsorb Na+ and water (and secrete K+) under the regulation of Aldosterone and ADH.',
    reference: 'Guyton & Hall, Textbook of Medical Physiology; Tortora.',
  },
  {
    qNo: 54,
    qid: 5090,
    prompt: 'Which of the following rubrics is NOT found in Kent’s Repertory?',
    options: ['Playful', 'Prophesying', 'Power, love of', 'Paranoia'],
    ans: 3,
    topic: 'Kent’s Repertory — Mind Chapter',
    explanation:
      'Playful, Prophesying, and Power, love of appear in Kent’s Mind chapter, whereas the modern psychiatric term "Paranoia" is not a rubric in Kent’s Repertory.',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica (Mind).',
  },
  {
    qNo: 55,
    qid: 5093,
    prompt:
      'The Rubric FROST-BITTEN is found in this chapter of Kent’s repertory',
    options: ['Nose', 'Abdomen', 'Skin', 'Chill'],
    ans: 0,
    topic: 'Kent’s Repertory — Rubric Location',
    explanation:
      'In Kent’s Repertory, the rubric "FROST-BITTEN" is found under the Nose chapter (and also Extremities/Face, among the listed choices Nose is correct).',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica.',
  },
  {
    qNo: 56,
    qid: 5067,
    prompt:
      'Given below are two statements :\n\nStatement I : The two cardinal clinical manifestation of folate deficiency are macrocytic megaloblastic anaemia and glossitis.\nStatement II : The two main Laboratory tests used to detect folate deficiency are serum folate assay and Red Cell folate assay.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Haematology — Folate Deficiency',
    explanation:
      'Folate deficiency classically manifests with megaloblastic macrocytic anaemia and glossitis (without the subacute combined degeneration seen in B12 deficiency), and is diagnosed by serum folate and RBC folate assays.',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 57,
    qid: 5035,
    prompt:
      'A 43 yrs female reported with the complaints of persistent pelvic pain, worsening with menstruation. This pain worsens with every passing menstrual cycle, not able to conceive even 10 yrs after marriage. Laparoscopy shows “powder burns” lesion in Pouch of Douglas. What is the diagnosis?',
    options: [
      'PCOS',
      'Genital prolapse',
      'Endometriosis',
      'Ovarian cancer',
    ],
    ans: 2,
    topic: 'Endometriosis',
    explanation:
      'Progressive dysmenorrhoea, chronic pelvic pain, infertility, and classic laparoscopic "powder-burn" / matchstick bluish-black spots in the Pouch of Douglas are pathognomonic of endometriosis.',
    reference: 'D.C. Dutta’s Textbook of Gynecology.',
  },
  {
    qNo: 58,
    qid: 5024,
    prompt:
      'From the following symptoms, select those symptoms that are present in ‘VIBURNUM OPULUS’\n\n(A) Pregnancy; nausea, sleeplessness, sharp pains across abdomen, abortion at third month.\n(B) Spasmodic and congestive affections of ovarian or uterine origin. False-labour pains.\n(C) Frequent and very early miscarriage, seeming like sterility.\n(D) Pains from back to loins and womb worse early morning.\n(E) Aching in sacrum and pubes, with pain in anterior muscles of thigh.\n\nSelect the right remedy for the symptom :',
    options: [
      '(A), (B), (C), (D) only',
      '(B), (C), (D), (E) only',
      '(C), (D), (E), (A) only',
      '(D), (E), (A), (B) only',
    ],
    ans: 1,
    topic: 'Materia Medica — Viburnum Opulus',
    explanation:
      'Statements (B), (C), (D), and (E) are direct keynote indications of Viburnum opulus (spasmodic dysmenorrhoea, false labour pains, frequent very early miscarriage, pains going from back/sacrum to anterior thighs). Statement (A) ("abortion at third month") belongs to Cimicifuga/Sabina.',
    reference: 'H.C. Allen’s Keynotes — Viburnum Opulus; Boericke’s Materia Medica.',
  },
  {
    qNo: 59,
    qid: 5087,
    prompt:
      'Given below are two statements :\n\nStatement I : The caliber of a rifled firearm is measured between two diagonally opposite grooves.\nStatement II : The caliber of a rifled firearm is measured between two diagonally opposite lands.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 3,
    topic: 'Forensic Ballistics',
    explanation:
      'The calibre (bore diameter) of a rifled firearm is measured across the bore between two diagonally opposite lands (raised ridges), not grooves.',
    reference: 'K.S. Narayan Reddy, The Essentials of Forensic Medicine and Toxicology.',
  },
  {
    qNo: 60,
    qid: 5097,
    prompt:
      'Arrange according to the number of medicines in the following repertories in the ascending order, ie – lowest to highest\n\n(A) Gentry’s concordance repertory\n(B) C.B. Knerr’s repertory of Hering’s guiding symptoms\n(C) Boenninghausen’s therapeutic pocket book\n(D) Boger Boenninghausen’s characteristics and repertory\n(E) Repertory of the homoeopathic materia medica – J.T. Kent\n\nChoose the correct answer from the options given below :',
    options: [
      '(B), (C), (D), (A), (E)',
      '(A), (C), (B), (E), (D)',
      '(C), (B), (A), (D), (E)',
      '(C), (A), (B), (D), (E)',
    ],
    ans: 2,
    topic: 'Number of Remedies in Classical Repertories',
    explanation:
      'Approximate remedy counts in ascending order: BTPB (~126/342 in Allen’s ed., C) → Knerr’s Repertory (~408, B) → Gentry’s Concordance (~435, A) → BBCR (~464, D) → Kent’s Repertory (~648, E).',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 61,
    qid: 5114,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Hippocrates\n(B) Lord Bacon\n(C) Horace\n(D) Paracelsus\n\nList II\n(I) Aude Sapere\n(II) Doctrine of signature\n(III) Inductive logic\n(IV) Similia similibus curantur\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
    ],
    ans: 0,
    topic: 'History & Philosophy of Medicine',
    explanation:
      'Hippocrates foreshadowed Similia similibus curantur (A-IV); Lord Francis Bacon pioneered Inductive Logic (B-III); Horace coined "Aude Sapere" (C-I); Paracelsus formulated the Doctrine of Signatures (D-II).',
    reference: 'Stuart Close, Genius of Homoeopathy; Organon of Medicine.',
  },
  {
    qNo: 62,
    qid: 5105,
    prompt:
      'A sour smelling child develops colicky abdominal pain after getting wet in rain. Pains are better from lying on abdomen. He wants constant attention and must be rocked. The predominant miasm is',
    options: ['Psora', 'Sycosis', 'Syphilis', 'Pseudo-psora'],
    ans: 1,
    topic: 'Miasmatic Prescribing — Sycosis',
    explanation:
      'Sour-smelling child, colic aggravated by dampness/getting wet, ameliorated by pressure/lying on abdomen and motion/rocking (Medorrhinum / sycotic keynote picture) points to Sycosis as the predominant miasm.',
    reference: 'J.H. Allen, The Chronic Miasms; Banerjea’s Miasmatic Prescribing.',
  },
  {
    qNo: 63,
    qid: 5027,
    prompt:
      'Given below are two statements :\n\nRegarding TRILLIUM PENDULUM.\n\nStatement I : Menses : profuse, every two weeks, lasting a week or longer; after over-exertion or too long a ride.\nStatement II : Menorrhagia : flow profuse, gushing, bright red; at least movement; from displaced uterus; at the climacteric; every two weeks, dark, clotted.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Materia Medica — Trillium Pendulum',
    explanation:
      'Both statements are verbatim keynote descriptions of Trillium pendulum in H.C. Allen’s Keynotes regarding its profuse, gushing, bright-red or dark-clotted menses recurring every two weeks and aggravated by the least movement.',
    reference: 'H.C. Allen’s Keynotes — Trillium Pendulum.',
  },
  {
    qNo: 64,
    qid: 5053,
    prompt:
      'Arrange the following hernias in sequence from more common to less common in appearance :\n\n(A) Umbilical\n(B) Femoral\n(C) Direct Inguinal\n(D) Indirect Inguinal\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (C), (B), (D)',
      '(D), (B), (C), (A)',
      '(D), (C), (B), (A)',
      '(C), (D), (A), (B)',
    ],
    ans: 2,
    topic: 'Abdominal Wall Hernias — Incidence',
    explanation:
      'In classical surgical teaching, external abdominal hernias decrease in frequency as: Indirect Inguinal (D) > Direct Inguinal (C) > Femoral (B) > Umbilical (A).',
    reference: 'S. Das, A Concise Textbook of Surgery; Bailey & Love’s Surgery.',
  },
  {
    qNo: 65,
    qid: 5017,
    prompt:
      '“Extremely sensitive to open air; hoarseness; worse evenings; after exposure to cold; voice uncertain; covers head with bed clothes to make air warmer; little or no expectoration” – Identify the correct option',
    options: [
      'Hepar sulphuris',
      'Rumex crispus',
      'Argentum metallicum',
      'Silicea',
    ],
    ans: 1,
    topic: 'Respiratory Remedies — Rumex Crispus',
    explanation:
      'Rumex crispus has extreme sensitivity to inhaling cold/open air (covering head with bedclothes to warm inspired air), hoarseness worse evenings, and tickling cough with little or no expectoration.',
    reference: 'H.C. Allen’s Keynotes — Rumex Crispus.',
  },
  {
    qNo: 66,
    qid: 5066,
    prompt:
      'Arrange the Gross motor development attainment of preschool children in Increasing order of age (from 4 month – 3 yrs) :\n\n(A) Sits unsupported, pulls to stand.\n(B) Has good head control on pull to sit keep back straight when held in sitting position.\n(C) Walk without support.\n(D) Runs, Bounces on trampoline\n(E) Support weight on hands when laid prone, Rolls front to back.\n\nChoose the correct answer from the options given below :',
    options: [
      '(E), (B), (D), (C), (A)',
      '(A), (B), (C), (E), (D)',
      '(B), (E), (A), (C) (D)',
      '(E), (A), (C), (D) (B)',
    ],
    ans: 2,
    topic: 'Paediatric Milestones — Gross Motor',
    explanation:
      'Gross motor developmental sequence: 4 mo — good head control/straight back when held sitting (B) → 6 mo — supports weight on hands prone & rolls front to back (E) → 9 mo — sits unsupported, pulls to stand (A) → 12–15 mo — walks without support (C) → 2–3 yrs — runs, bounces (D).',
    reference: 'O.P. Ghai, Essential Pediatrics.',
  },
  {
    qNo: 67,
    qid: 5079,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Period of time when semilunar valves are open and blood flows out of ventricles\n(B) Amount of blood ejected by ventricle during each systole\n(C) Amount of blood ejected per minute by the left ventricle into aorta\n(D) Difference between maximum cardiac output and cardiac output at rest\n\nList II\n(I) Stroke volume\n(II) Cardiac output\n(III) Cardiac reserve\n(IV) Ventricular ejection\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
    ],
    ans: 1,
    topic: 'Cardiovascular Physiology',
    explanation:
      'Semilunar valves open/outflow = Ventricular ejection (A-IV); volume ejected per beat = Stroke volume (B-I); volume per minute = Cardiac output (C-II); difference between max and resting CO = Cardiac reserve (D-III).',
    reference: 'Tortora & Derrickson, Principles of Anatomy and Physiology.',
  },
  {
    qNo: 68,
    qid: 5020,
    prompt:
      'Renal Pain/colic : violent spasmodic pains along ureter, left side; deathly nausea and cold perspiration with palpitation; violent when lying on left side; goes off when turning to the right.\n\nChoose the correct option :',
    options: [
      'Lycopodium clavatum',
      'Sarsaparilla',
      'Berberis vulgaris',
      'Tabacum',
    ],
    ans: 3,
    topic: 'Renal Colic — Tabacum',
    explanation:
      'Tabacum is indicated in left-sided renal colic accompanied by deathly nausea, cold sweat, pallor, and palpitation, markedly worse lying on the left side and relieved on turning to the right.',
    reference: 'H.C. Allen’s Keynotes — Tabacum.',
  },
  {
    qNo: 69,
    qid: 5057,
    prompt:
      'On clinical examination Pupils are bilaterally small and irregular and react to near accommodation but not to light (light - near dissociation) is known as :',
    options: [
      'Adie’s Pupil',
      'Argyll Robertson Pupil',
      'Horner’s Syndrome',
      'Holmes - Adie Syndrome',
    ],
    ans: 1,
    topic: 'Neuro-Ophthalmology — Pupillary Signs',
    explanation:
      'Argyll Robertson pupil (classically in neurosyphilis) exhibits small, irregular bilateral pupils with accommodation reflex present and light reflex absent (ARP: Accommodation Reflex Present; PRA: Pupillary Reflex Absent).',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 70,
    qid: 5048,
    prompt:
      'Number of live births per 1000 women in reproductive age group in a given year is known as',
    options: [
      'Total Fertility Rate',
      'Birth Rate',
      'General Fertility Rate',
      'Net Reproduction Rate',
    ],
    ans: 2,
    topic: 'Demography & Fertility Indicators',
    explanation:
      'General Fertility Rate (GFR) is defined as the number of live births per 1,000 women in the reproductive age group (15–44 or 15–49 years) in a given year.',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 71,
    qid: 5012,
    prompt: 'Which of the following does not produce volatile oil?',
    options: [
      'Mentha spicata',
      'Rosmarinus officinalis',
      'Ricinus communis',
      'Santalam album',
    ],
    ans: 2,
    topic: 'Pharmacognosy — Fixed vs Volatile Oils',
    explanation:
      'Ricinus communis (castor bean) yields castor oil, which is a fixed (non-volatile) oil, whereas Mentha spicata (spearmint), Rosmarinus officinalis (rosemary), and Santalum album (sandalwood) yield volatile/essential oils.',
    reference: 'Homoeopathic Pharmacy & Pharmacognosy Textbooks.',
  },
  {
    qNo: 72,
    qid: 5118,
    prompt:
      'Arrange the following works of Boenninghausen in the ascending order of year of publication :\n\n(A) Repertory of the Antipsoric Medicines\n(B) Therapeutic Manual for Homoeopathic Physicians\n(C) The Two sides of the human body and their relationship\n(D) Homoeopathic treatment of whooping cough\n(E) Attempt at showing relative kinship of Homoeopathic Medicines\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (E), (B), (C), (D)',
      '(A), (B), (C), (E), (D)',
      '(B), (A), (D), (C), (E)',
      '(A), (C), (B), (E), (D)',
    ],
    ans: 0,
    topic: 'Chronology of Boenninghausen’s Works',
    explanation:
      'Publication years: Repertory of Antipsoric Medicines (1832, A) → Relative Kinship of Homoeopathic Medicines (1836, E) → Therapeutic Manual / Pocket Book (1846, B) → Two Sides of the Human Body (1853, C) → Homoeopathic Treatment of Whooping Cough (1860, D).',
    reference: 'S.K. Tiwari, Essentials of Repertorization; Bradford’s Pioneers of Homoeopathy.',
  },
  {
    qNo: 73,
    qid: 5085,
    prompt: 'The Myelohyoid line in mandible helps us in the determination of :',
    options: ['Age', 'Race', 'Sex', 'Stature'],
    ans: 2,
    topic: 'Forensic Osteology — Mandible',
    explanation:
      'A prominent, well-marked mylohyoid line (along with everted gonial angle and square chin) on the mandible assists in sex determination (more prominent in males than females).',
    reference: 'K.S. Narayan Reddy, The Essentials of Forensic Medicine and Toxicology.',
  },
  {
    qNo: 74,
    qid: 5058,
    prompt: 'The most common cause of Congenital hypothyroidism is',
    options: [
      'Inborn errors of thyroid hormone synthesis',
      'Thyroid gland dysgenesis',
      'TSH - R antibody mediated',
      'Amyloidosis',
    ],
    ans: 1,
    topic: 'Paediatric Endocrinology — Congenital Hypothyroidism',
    explanation:
      'Thyroid dysgenesis (aplasia, hypoplasia, or ectopic thyroid gland) accounts for approximately 80–85% of cases of congenital hypothyroidism worldwide.',
    reference: 'O.P. Ghai, Essential Pediatrics; Nelson Textbook of Pediatrics.',
  },
  {
    qNo: 75,
    qid: 5092,
    prompt:
      'If a person develops urticaria after taking meat, as per Kent’s repertory the only medicine which will be indicated is',
    options: ['Pulsatilla', 'Urtica Urens', 'Dulcamara', 'Antim crud'],
    ans: 3,
    topic: 'Kent’s Repertory — Single-Remedy Rubrics',
    explanation:
      'In Kent’s Repertory, under Skin → Eruptions → Urticaria → meat, after, Antimonium crudum is the sole indicated remedy.',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica (Skin).',
  },
  {
    qNo: 76,
    qid: 5113,
    prompt:
      'In order to effect a cure, several antipsoric remedies in succession, every successive one being homoeopathically chosen in consonance with the group of symptoms remaining, are required in case of',
    options: [
      'Indisposition',
      'One-sided disease',
      'Acute sporadic disease',
      'Acute individual disease',
    ],
    ans: 1,
    topic: 'One-Sided Diseases — Organon §172–184',
    explanation:
      'In chronic one-sided diseases (few symptoms visible), Hahnemann explains (§173–184) that the first imperfectly matched remedy brings out latent accessory symptoms, requiring several antipsoric remedies in succession selected on the remaining symptom group.',
    reference: 'Samuel Hahnemann, Organon of Medicine (§172–184).',
  },
  {
    qNo: 77,
    qid: 5034,
    prompt:
      'Find out the correct statement related to ovary :\n\n(A) Function : Germ cell maturation, storage and its release\n(B) Function : Steroidogenesis\n(C) Pinkish – gray in colour\n(D) Covered by three layers of cubical cells\n(E) Measures 3 × 2 × 1 cm\n\nChoose the correct answer from the options given below :',
    options: [
      '(A) and (B) only',
      '(A), (B) and (E) only',
      '(A), (C), (D) and (E) only',
      '(A), (B), (C) and (E) only',
    ],
    ans: 3,
    topic: 'Anatomy & Physiology of Ovary',
    explanation:
      'The ovary is pinkish-grey (C), measures approximately 3 × 2 × 1 cm (E), and performs germ cell maturation/release (A) and steroidogenesis (B). It is covered by a single layer of cuboidal germinal epithelium (not three layers, making D incorrect).',
    reference: 'D.C. Dutta’s Textbook of Gynecology.',
  },
  {
    qNo: 78,
    qid: 5044,
    prompt:
      'As per National Immunization schedule, the Booster doses of Pneumococcal conjugate vaccine should be given in between',
    options: [
      '9 -12 months',
      '16 - 24 months',
      '5 - 6 years',
      '16 - 18 years',
    ],
    ans: 0,
    topic: 'National Immunization Schedule — PCV',
    explanation:
      'Under India’s National Immunization Schedule (UIP), PCV is given as 2 primary doses at 6 and 14 weeks followed by 1 booster dose at 9–12 months of age.',
    reference: 'National Immunization Schedule (MoHFW); K. Park.',
  },
  {
    qNo: 79,
    qid: 5016,
    prompt:
      'A person is disposed to Paronychia, at present suffering from Felon-early when pains are sharp and agonizing, when pricking is first felt; nails brittle. The most appropriate remedy is:',
    options: [
      'Hepar sulphuris',
      'Antimonium crudum',
      'Dioscorea Villosa',
      'Silicea',
    ],
    ans: 2,
    topic: 'Materia Medica — Dioscorea Villosa',
    explanation:
      'Allen’s Keynotes states verbatim under Dioscorea villosa: "Disposition to paronychia; felon, early when pains are sharp and agonizing, when pricking is first felt; nails brittle."',
    reference: 'H.C. Allen’s Keynotes — Dioscorea Villosa.',
  },
  {
    qNo: 80,
    qid: 5033,
    prompt:
      'Which vitamin is deficient in breast milk, which promotes the bone growth and protects the baby against rickets?',
    options: ['A', 'D', 'E', 'K'],
    ans: 1,
    topic: 'Infant Nutrition & Breastfeeding',
    explanation:
      'Human breast milk is naturally low in Vitamin D (and Vitamin K); Vitamin D promotes calcium absorption and bone mineralization, protecting infants against rickets.',
    reference: 'D.C. Dutta’s Textbook of Obstetrics; O.P. Ghai Essential Pediatrics.',
  },
  {
    qNo: 81,
    qid: 5065,
    prompt:
      'Which of the following statements are correct about Autosomal Dominant Polycystic Kidney disease (ADPKD)?\n\n(A) ADPKD is caused by mutations in PKD 1 and PKD 2 genes.\n(B) ADPKD is the most common life-threatening monogenic disease\n(C) Proteinuria is a major clinical feature of ADPKD\n(D) Hypertension is a risk factor for kidney disease progression in ADPKD\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B), (C) only',
      '(A), (C), (D) only',
      '(A), (B), (D) only',
      '(B), (C), (D) only',
    ],
    ans: 2,
    topic: 'Nephrology — ADPKD',
    explanation:
      'ADPKD results from PKD1/PKD2 mutations (A), is the most common life-threatening monogenic renal disorder (B), and hypertension accelerates CKD progression (D). Significant proteinuria is NOT a major feature of ADPKD (usually mild or absent).',
    reference: 'Harrison’s Principles of Internal Medicine.',
  },
  {
    qNo: 82,
    qid: 5042,
    prompt:
      'Which of the following parameters is based on life expectancy at birth but includes an adjustment for time spent in poor health.',
    options: [
      'Health Adjusted Life Expectancy (HALE)',
      'Disability Adjusted Life Years (DALY)',
      'Quality Adjusted Life Years (QALY)',
      'Disability Free Life Expectancy (DFLE)',
    ],
    ans: 0,
    topic: 'Health Indicators — HALE',
    explanation:
      'Health-Adjusted Life Expectancy (HALE) is based on life expectancy at birth adjusted for time lived in states of less than full health (equivalent number of years in full health).',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 83,
    qid: 5099,
    prompt:
      'Given below are two statements :\n\nStatement I : The Rubric ‘DIARRHOEA’ will be found in ‘Anus and rectum’ chapter of BBCR.\nStatement II : The Rubric ‘DIARRHOEA’ will be found in ‘abdomen’ chapter of O.E. Boericke’s clinical repertory.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 3,
    topic: 'Comparative Repertory — BBCR & Boericke',
    explanation:
      'In BBCR, Diarrhoea appears under the "Stool" chapter (not Anus and Rectum), whereas in O.E. Boericke’s Clinical Repertory, Diarrhoea is placed in the "Abdomen" chapter — making Statement I incorrect and Statement II correct.',
    reference: 'C.M. Boger (BBCR); O.E. Boericke Clinical Repertory; S.K. Tiwari.',
  },
  {
    qNo: 84,
    qid: 5004,
    prompt:
      'The best time for collection of barks of Non-Resinous trees for drug preparation is',
    options: [
      'Damp rainy weather',
      'Late autumn',
      'When seeds are fully ripe',
      'Early flowering season',
    ],
    ans: 1,
    topic: 'Collection of Vegetable Drugs',
    explanation:
      'Barks of non-resinous trees are collected in late autumn or early spring (when sap is inactive/rising gently and bark strips cleanly), whereas resinous barks are collected in spring.',
    reference: 'D.D. Banerjee / Mandal & Mandal, Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 85,
    qid: 5062,
    prompt: 'The Body Mass Index (BMI) is calculated by formula',
    options: [
      'BMI = wt(Kg) / ht(m)',
      'BMI = wt(Kg)² / ht(m)',
      'BMI = ht(m)² / wt Kg',
      'BMI = wt Kg / ht(m)²',
    ],
    ans: 3,
    topic: 'Nutritional Assessment — Quetelet Index',
    explanation:
      'Body Mass Index (Quetelet’s Index) is calculated as weight in kilograms divided by the square of height in metres: BMI = Weight (kg) / [Height (m)]².',
    reference: 'K. Park, Preventive and Social Medicine; Davidson’s Medicine.',
  },
  {
    qNo: 86,
    qid: 5116,
    prompt:
      'The proving symptoms appearing Last in the order of appearance are the most important. This concept was given by',
    options: ['J.T. Kent', 'R. Hughes', 'C.M. Boger', 'C. Hering'],
    ans: 3,
    topic: 'Evaluation of Proving Symptoms — Hering',
    explanation:
      'Constantine Hering observed that in drug provings, symptoms appearing last in order are the deepest and most characteristic (mirroring the reverse order of cure in Hering’s Law).',
    reference: 'Stuart Close, Genius of Homoeopathy; Organon Philosophy.',
  },
  {
    qNo: 87,
    qid: 5080,
    prompt:
      'Given below are two statements :\n\nStatement I : In a cord-blood transplant, stem cells from the placenta are removed from the umbilical cord, while Bone marrow transplants involve removal of red bone marrow as a source of stem cells from the iliac crest.\nStatement II : Cord-blood transplants have several advantages over bone marrow transplants.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Haematopoietic Stem Cell Transplantation',
    explanation:
      'Both statements are directly supported by standard physiology texts (Tortora): cord-blood stem cells are harvested from the umbilical cord/placenta, bone marrow from the iliac crest, and cord-blood transplants offer lower GVHD incidence and easier collection/HLA tolerance.',
    reference: 'Tortora & Derrickson, Principles of Anatomy and Physiology.',
  },
  {
    qNo: 88,
    qid: 5018,
    prompt:
      'Adapted to diseases from spinal origin. Muscular atrophy from sclerosis of spinal system Excessive and rapid emaciation; general or partial paralysis; extreme, with anaemia and great weakness\n\nIdentify the correct remedy from below :',
    options: ['Plumbum met', 'Phosphorus', 'Picric acid', 'Zincum met'],
    ans: 0,
    topic: 'Materia Medica — Plumbum Metallicum',
    explanation:
      'Allen’s Keynotes describes Plumbum metallicum as adapted to diseases of spinal origin, muscular atrophy from sclerosis of the cerebrospinal system, and rapid emaciation with paralysis and anaemia.',
    reference: 'H.C. Allen’s Keynotes — Plumbum Metallicum.',
  },
  {
    qNo: 89,
    qid: 5088,
    prompt:
      'The venom of which snake is NOT used for preparation of polyvalent antivenin',
    options: [
      'King cobra',
      'Saw - scaled viper',
      'Common krait',
      'Russell’s viper',
    ],
    ans: 0,
    topic: 'Toxicology — Snake Venom & ASV',
    explanation:
      'Indian polyvalent anti-snake venom (ASV) is prepared against the "Big Four": Common Cobra (Naja naja), Common Krait (Bungarus caeruleus), Russell’s Viper, and Saw-scaled Viper — NOT King Cobra.',
    reference: 'K.S. Narayan Reddy, Essentials of Forensic Medicine and Toxicology.',
  },
  {
    qNo: 90,
    qid: 5103,
    prompt:
      'Match rubrics in List I with Chapter of Kent’s Repertory in List II :\n\nList I\n(A) Expression\n(B) Retention of urine\n(C) Antics plays\n(D) Suppression of urine\n\nList II\n(I) Mind\n(II) Kidneys\n(III) Face\n(IV) Bladder\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(III), (B)-(II), (C)-(I), (D)-(IV)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
    ],
    ans: 2,
    topic: 'Kent’s Repertory — Rubric Chapters',
    explanation:
      'In Kent’s Repertory: Expression → Face (A-III); Retention of urine → Bladder (B-IV); Antics, plays → Mind (C-I); Suppression of urine → Kidneys (D-II).',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica.',
  },
  {
    qNo: 91,
    qid: 5110,
    prompt:
      'Olfaction method of remedy administration is mentioned in which aphorism of sixth edition of Organon of Medicine',
    options: ['§ 66', '§ 155', '§ 234', '§ 248'],
    ans: 3,
    topic: 'Modes of Administration — Organon 6th Ed.',
    explanation:
      'In the 6th edition of Organon of Medicine, Hahnemann mentions olfaction (smelling the medicine) in Aphorism §248 (footnote) as well as §288.',
    reference: 'Samuel Hahnemann, Organon of Medicine, 6th Edition (§248).',
  },
  {
    qNo: 92,
    qid: 5037,
    prompt:
      'Arrange the following steps in conducting Randomised Control Trial (RCT), starting from first to last\n\n(A) Intervention\n(B) Drawing up a protocol\n(C) Selecting reference and experimental population\n(D) Randomisation\n(E) Assessment of outcome\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B), (E), (C), (D)',
      '(B), (C), (D), (A), (E)',
      '(B), (A), (E), (D), (C)',
      '(D), (B), (A), (C), (E)',
    ],
    ans: 1,
    topic: 'Epidemiology — Steps of an RCT',
    explanation:
      'Standard sequence of a Randomized Controlled Trial: Drawing up a protocol (B) → Selecting reference and experimental populations (C) → Randomisation (D) → Manipulation/Intervention (A) → Follow-up & Assessment of outcome (E).',
    reference: 'K. Park, Textbook of Preventive and Social Medicine.',
  },
  {
    qNo: 93,
    qid: 5064,
    prompt: 'Peritoneal dialysis is principally used in the treatment of',
    options: [
      'Chronic liver disease',
      'Chronic kidney disease',
      'Chronic heart disease',
      'Chronic respiratory disease',
    ],
    ans: 1,
    topic: 'Renal Replacement Therapy',
    explanation:
      'Peritoneal dialysis (CAPD / APD) is a modality of renal replacement therapy used principally in end-stage Chronic Kidney Disease (CKD).',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 94,
    qid: 5106,
    prompt:
      'Given below are two statements : Consider following statement regarding Kent’s Eleventh observation :\n\nStatement I : Old symptoms are observed to reappear\nStatement II : It indicates that the medicine needs to be repeated at frequent interval.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 2,
    topic: 'Kent’s Twelve Observations',
    explanation:
      'Kent’s 11th Observation states: "When old symptoms are observed to reappear" — this is a very favourable curative sign (Hering’s Law) indicating the physician must WAIT and NOT interfere or repeat the medicine.',
    reference: 'J.T. Kent, Lectures on Homoeopathic Philosophy (Prognosis After Observing the Action of the Remedy).',
  },
  {
    qNo: 95,
    qid: 5072,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Murphy’s Sign\n(B) Rovsing’s Sign\n(C) Signet-ring Sign\n(D) Grey Turner’s Sign\n\nList II\n(I) Haemorrhagic Pancreatitis\n(II) Bronchiectasis\n(III) Acute Cholecystitis\n(IV) Acute Appendicitis\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(II), (D)-(I)',
    ],
    ans: 3,
    topic: 'Clinical & Radiological Signs',
    explanation:
      'Murphy’s sign → Acute Cholecystitis (A-III); Rovsing’s sign → Acute Appendicitis (B-IV); Signet-ring sign on HRCT → Bronchiectasis (C-II); Grey Turner’s flank ecchymosis → Haemorrhagic Pancreatitis (D-I).',
    reference: 'Davidson’s Medicine; Bailey & Love’s Surgery.',
  },
  {
    qNo: 96,
    qid: 5059,
    prompt:
      'Acute febrile illness characterized by fever, myalgia, arthralgia and rash with abnormalities in hemostasis and by leakage of plasma from the capillaries may lead to shock is seen in:',
    options: [
      'Chikungunya',
      'Dengue',
      'Hand-Foot and Mouth Disease',
      'Rheumatic Fever',
    ],
    ans: 1,
    topic: 'Vector-Borne Diseases — Dengue',
    explanation:
      'Dengue (specifically Dengue Haemorrhagic Fever / Dengue Shock Syndrome) is characterized by acute fever, myalgia, arthralgia, rash, thrombocytopenia/haemostatic defects, and increased capillary permeability causing plasma leakage and shock.',
    reference: 'Harrison’s Principles of Internal Medicine; K. Park.',
  },
  {
    qNo: 97,
    qid: 5043,
    prompt: '6 × 6 × 6 strategy comes in purview of which program',
    options: [
      'Ayushman Bharat Programme',
      'Rashtriya Baal Swasthya Karyakaram',
      'Anaemia Mukt Bharat Programme',
      'TB control programme',
    ],
    ans: 2,
    topic: 'National Health Programmes — AMB',
    explanation:
      'The 6×6×6 strategy (6 target beneficiary groups, 6 interventions, and 6 institutional mechanisms) is the core framework of the Anaemia Mukt Bharat (AMB) programme.',
    reference: 'MoHFW Anaemia Mukt Bharat Guidelines; K. Park.',
  },
  {
    qNo: 98,
    qid: 5055,
    prompt:
      'Which phase of wound healing is characterised by replacement of type III Collagen by stronger type I Collagen :',
    options: [
      'Haemostasis',
      'Inflammation',
      'Proliferation',
      'Remodelling',
    ],
    ans: 3,
    topic: 'General Surgery — Wound Healing',
    explanation:
      'During the Remodelling (Maturation) phase of wound healing, disorganized Type III collagen deposited in the proliferative phase is progressively replaced by stronger, cross-linked Type I collagen.',
    reference: 'Bailey & Love’s Short Practice of Surgery; Robbins Pathology.',
  },
  {
    qNo: 99,
    qid: 5028,
    prompt:
      'The eyes of a young person is acutely inflamed. Feels red, dry and hot as if sand in them. Profuse watering after exposure to dry cold winds, reflection from snow, after extraction of cinders and other foreign bodies. Aversion to light.\n\nIdentify the remedy :',
    options: [
      'Euphrasia',
      'Aconitum napellus',
      'Rhus toxicodendron',
      'Belladonna',
    ],
    ans: 1,
    topic: 'Ophthalmic Indications — Aconitum Napellus',
    explanation:
      'H.C. Allen’s Keynotes under Aconitum napellus lists acute eye inflammation: red, dry, hot, as if sand in them; profuse watering after exposure to dry cold winds, reflection from snow, or after extraction of cinders/foreign bodies.',
    reference: 'H.C. Allen’s Keynotes — Aconitum Napellus.',
  },
  {
    qNo: 100,
    qid: 5040,
    prompt:
      'Which of the following statement is not true\n\n(A) Fat helps in digestion, transportation, absorption of Vitamin A, D, E, K\n(B) Eicosapentaenoic acid is the most important precursor of production of linolenic acid\n(C) MUFA reduces the LDL cholesterol\n(D) Cereal proteins are deficient in essential amino acid, Lysine\n\nChoose the correct answer from the options given below :',
    options: ['(A) only', '(B) only', '(C) only', '(D) only'],
    ans: 1,
    topic: 'Nutrition — Essential Fatty Acids',
    explanation:
      'Statement (B) is false because it reverses the metabolic pathway: Alpha-linolenic acid (an essential omega-3 fatty acid) is the precursor for endogenous synthesis of Eicosapentaenoic acid (EPA), not vice versa.',
    reference: 'K. Park, Textbook of Preventive and Social Medicine (Nutrition and Health).',
  },
  {
    qNo: 101,
    qid: 5001,
    prompt:
      'Given below are two statements :\n\nStatement I : Oil of wintergren test is used to detect presence of methyl alcohol in Ethyl alcohol vehicle.\nStatement II : Iodine test is used to detect starch in sugar of milk.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Purity Tests of Homoeopathic Vehicles',
    explanation:
      'Salicylic acid + H2SO4 produces the characteristic odour of methyl salicylate (oil of wintergreen) if methyl alcohol contaminates ethyl alcohol (Statement I), and Iodine turns blue-black in the presence of starch adulterating sugar of milk (Statement II).',
    reference: 'Mandal & Mandal, A Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 102,
    qid: 5112,
    prompt:
      'Arrange the following concepts in chronological order of their appearance in the aphorisms / footnotes of Organon of Medicine (6th edition), starting from lowest to highest:\n\n(A) Antitype of curative artificial disease\n(B) Intermediate remedy\n(C) First rudiments of the true pure Materia Medica\n(D) Quidquid in buccam venit\n(E) Dynamic neutralization\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (C), (B), (E), (D)',
      '(B), (C), (D), (A), (E)',
      '(E), (C), (D), (A), (B)',
      '(C), (D), (A), (B), (E)',
    ],
    ans: 2,
    topic: 'Aphorism Chronology — Organon 6th Edition',
    explanation:
      'Order of appearance in Organon 6th Edition: Dynamic neutralization (§67 footnote, E) → First rudiments of true pure Materia Medica (§143, C) → Quidquid in buccam venit (§149 footnote, D) → Antitype of curative artificial disease (§162–164/§163–167, A) → Intermediate remedy (§167/§171 footnote, B).',
    reference: 'Samuel Hahnemann, Organon of Medicine, 6th Edition.',
  },
  {
    qNo: 103,
    qid: 5095,
    prompt:
      'In Kent’s repertory ‘Diarrhoea ameliorates all symptoms’ will be found under this chapter :',
    options: ['Stool', 'Rectum', 'Abdomen', 'Generalities'],
    ans: 1,
    topic: 'Kent’s Repertory — Rectum Chapter',
    explanation:
      'In Kent’s Repertory, Diarrhoea and its modalities (including "Diarrhoea, ameliorates all symptoms") are listed under the Rectum chapter (whereas Stool describes the physical characteristics of stool).',
    reference: 'J.T. Kent, Repertory of the Homoeopathic Materia Medica (Rectum).',
  },
  {
    qNo: 104,
    qid: 5076,
    prompt:
      'Match List I with List II :\n\nList I — Pathology\n(A) Increased Reid Index\n(B) Mallory Hyaline\n(C) Reed Sternberg cell\n(D) Caseous necrosis\n\nList II — Associated disease condition\n(I) Hodgkin lymphoma\n(II) Chronic bronchitis\n(III) Alcoholic liver injury\n(IV) Tuberculosis\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(III), (B)-(II), (C)-(IV), (D)-(I)',
    ],
    ans: 2,
    topic: 'Diagnostic Pathologic Hallmarks',
    explanation:
      'Increased Reid Index (>0.4) → Chronic bronchitis (A-II); Mallory hyaline bodies → Alcoholic liver injury (B-III); Reed-Sternberg cells → Hodgkin lymphoma (C-I); Caseous necrosis → Tuberculosis (D-IV).',
    reference: 'Robbins Basic Pathology; Harsh Mohan Textbook of Pathology.',
  },
  {
    qNo: 105,
    qid: 5109,
    prompt:
      'Given below are two statements :\n\nStatement I : Surrogates have been recommended by Hahnemann in individualising selection of remedy.\nStatement II : Every medicine exhibits peculiar action in human drug proving, which are not produced in exactly the same manner by any other medicinal substance of a different kind.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 3,
    topic: 'Individuality of Medicines — Organon §118–119',
    explanation:
      'Hahnemann strictly rejects surrogates/substitutes in §119 (making Statement I incorrect), because every medicine produces unique, peculiar actions in healthy human provings not duplicated by any other substance (§118, making Statement II correct).',
    reference: 'Samuel Hahnemann, Organon of Medicine (§118–119).',
  },
  {
    qNo: 106,
    qid: 5036,
    prompt:
      'Match List I with List II :\n\nList I\n(A) Goodell Sign\n(B) Banana Sign\n(C) Snowstorm appearance on sonogram\n(D) Jacquemiers Sign\n\nList II\n(I) Molar pregnancy\n(II) Neural tube defect\n(III) Softening of cervix\n(IV) Bluish discoloration of vaginal wall\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(III), (B)-(II), (C)-(I), (D)-(IV)',
      '(A)-(IV), (B)-(I), (C)-(II), (D)-(III)',
      '(A)-(I), (B)-(IV), (C)-(III), (D)-(II)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
    ],
    ans: 0,
    topic: 'Obstetric Clinical & Ultrasound Signs',
    explanation:
      'Goodell’s sign = softening of cervix (A-III); Banana sign (curved cerebellum on USG) = Neural tube defect/spina bifida (B-II); Snowstorm appearance = Hydatidiform molar pregnancy (C-I); Jacquemier’s/Chadwick’s sign = bluish-violet discoloration of anterior vaginal wall (D-IV).',
    reference: 'D.C. Dutta’s Textbook of Obstetrics.',
  },
  {
    qNo: 107,
    qid: 5049,
    prompt:
      'Which of the following is not a characteristic of Venous Ulcer :',
    options: [
      'Shallow and superficial',
      'Penetrates deep fascia',
      'Usually painless',
      'Pigmentation is present.',
    ],
    ans: 1,
    topic: 'Peripheral Vascular Surgery — Venous Ulcer',
    explanation:
      'Venous ulcers are classically shallow/superficial, located in the medial gaiter zone with surrounding hemosiderin pigmentation, and usually painless/dull aching — they do NOT penetrate the deep fascia (unlike ischaemic/neuropathic ulcers).',
    reference: 'S. Das, A Concise Textbook of Surgery; Bailey & Love’s Surgery.',
  },
  {
    qNo: 108,
    qid: 5032,
    prompt:
      'Match List I with List II :\n\nList I — Female genitalia\n(A) Labia majora\n(B) Labia minora\n(C) Clitoris\n(D) Bartholin’s gland\n\nList II — Correspondence with male genitalia\n(I) Ventral aspect of penis\n(II) Bulbo-urethral gland of male\n(III) Scrotum\n(IV) Penis\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
      '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
    ],
    ans: 0,
    topic: 'Embryological Homologues of Genitalia',
    explanation:
      'Labia majora ↔ Scrotum (A-III); Labia minora ↔ Ventral aspect of penis / floor of penile urethra (B-I); Clitoris ↔ Penis (C-IV); Bartholin’s gland ↔ Bulbourethral / Cowper’s gland (D-II).',
    reference: 'D.C. Dutta’s Textbook of Gynecology; Langman’s Embryology.',
  },
  {
    qNo: 109,
    qid: 5069,
    prompt:
      'Given below are two statements :\n\nWith respect to Von Willebrand’s Disease :\n\nStatement I : Von Willebrand’s disease is an inherited disorder of haemostasis, which resembles haemophilia.\nStatement II : Von Willebrand’s disease is characterised by a defect of platelet function, giving rise to long bleeding time and a coagulation defect due to deficiency of factor VIII activity in the plasma.\n\nIn the light of the above statements, choose the most appropriate answer from the options given below :',
    options: [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    ans: 0,
    topic: 'Coagulation Disorders — Von Willebrand Disease',
    explanation:
      'Von Willebrand factor mediates platelet adhesion and acts as the carrier protein stabilizing Factor VIII in plasma; thus vWD causes both a prolonged bleeding time (platelet adhesion defect) and secondary Factor VIII deficiency.',
    reference: 'Davidson’s Principles and Practice of Medicine.',
  },
  {
    qNo: 110,
    qid: 5102,
    prompt:
      'Match List I with List II :\n\nName of the Repertory in List I with their corresponding Gradation in List II :\n\nList I\n(A) BTPB\n(B) Kent’s Repertory\n(C) Homoeopathic medical repertory by Robin Murphy\n(D) Clinical repertory – O.E. Boericke\n\nList II\n(I) 2 grades\n(II) 4 grades\n(III) 3 grades\n(IV) 5 grades\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)',
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
    ],
    ans: 3,
    topic: 'Gradation of Remedies in Repertories',
    explanation:
      'BTPB uses 5 grades (A-IV); Kent’s Repertory uses 3 grades (B-III); Murphy’s Homoeopathic Medical Repertory uses 4 grades (C-II); O.E. Boericke’s Clinical Repertory uses 2 grades (D-I).',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 111,
    qid: 5111,
    prompt:
      'Which element of Boenninghausen’s hexameter of symptoms is applicable in patient complaining of Right supra orbital pain?',
    options: ['Cur', 'Quomodo', 'Quando', 'Ubi'],
    ans: 3,
    topic: 'Boenninghausen’s Hexameter (Doctrine of Complete Symptom)',
    explanation:
      'In Boenninghausen’s Latin hexameter ("Quis, Quid, Ubi, Quibus auxiliis, Cur, Quomodo, Quando"), "Ubi" means WHERE — referring to the anatomical location/seat of the symptom (Right supra-orbital region).',
    reference: 'H.A. Roberts / S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 112,
    qid: 5101,
    prompt:
      'Which of the following fundamental concept does NOT form the basis of Therapeutic pocket book?\n\n(A) Doctrine of pathological general\n(B) Doctrine of analogy\n(C) Doctrine of concomitant\n(D) Evaluation of remedies\n\nChoose the correct answer from the options given below :',
    options: ['(A) only', '(B) only', '(C) only', '(D) only'],
    ans: 0,
    topic: 'Philosophical Basis of BTPB vs BBCR',
    explanation:
      'Doctrine of Pathological Generals was introduced later by Dr. C.M. Boger in BBCR (not BTPB), whereas Doctrine of Analogy, Doctrine of Concomitants, and Evaluation/Gradation of Remedies are core foundations of Boenninghausen’s TPB.',
    reference: 'S.K. Tiwari, Essentials of Repertorization.',
  },
  {
    qNo: 113,
    qid: 5008,
    prompt:
      'Match List I with List II :\n\nList I — Pioneer\n(A) Korsakoff\n(B) Higgins\n(C) B. Fincke\n(D) Thomas Skinner\n\nList II — Contribution\n(I) Fluxion Centesimal Attenuator\n(II) Fluxion Potency\n(III) Preparation of Luna\n(IV) Proponent of high potencies\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(III), (C)-(II), (D)-(IV)',
      '(A)-(IV), (B)-(III), (C)-(I), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)',
    ],
    ans: 2,
    topic: 'Pioneers of Homoeopathic Potentisation',
    explanation:
      'Korsakoff → Proponent of high potencies / single-vial method (A-IV); Higgins → Preparation of Luna (B-III); B. Fincke → Fluxion potency (C-II); Thomas Skinner → Fluxion Centesimal Attenuator (D-I).',
    reference: 'D.D. Banerjee, Augmented Textbook of Homoeopathic Pharmacy.',
  },
  {
    qNo: 114,
    qid: 5054,
    prompt:
      'Loss of sensation in the upper part of the lateral aspect of arm (regimental badge area) indicates damage to :',
    options: [
      'Median nerve',
      'Ulnar nerve',
      'Axillary nerve',
      'Radial nerve',
    ],
    ans: 2,
    topic: 'Peripheral Nerve Injuries — Upper Limb',
    explanation:
      'The upper lateral cutaneous nerve of the arm is a branch of the Axillary nerve (C5–C6); injury (e.g. shoulder dislocation or surgical neck of humerus fracture) causes sensory loss over the "regimental badge" area overlying the deltoid.',
    reference: 'B.D. Chaurasia’s Human Anatomy, Vol. 1; Maheshwari Orthopaedics.',
  },
  {
    qNo: 115,
    qid: 5051,
    prompt:
      'Which of the following statement is not true regarding sensorineural hearing loss:',
    options: [
      'Results from lesions of Cochlea',
      'Speech discrimination is poor',
      'Weber lateralised to better ear',
      'Hearing is good in presence of noise',
    ],
    ans: 3,
    topic: 'ENT — Sensorineural vs Conductive Hearing Loss',
    explanation:
      'Hearing better in noisy surroundings (Paracusis Willisii) is a feature of Conductive hearing loss (especially otosclerosis), NOT sensorineural hearing loss (where patients struggle badly in background noise).',
    reference: 'P.L. Dhingra, Diseases of Ear, Nose and Throat.',
  },
  {
    qNo: 116,
    qid: 5019,
    prompt:
      'Cannot sleep after 3 a.m. until towards morning; awakes feeling wretchedly. Drowsy after meals, and in early evening. Dreams full of bustle and hurry. Better after a short sleep, unless aroused.\n\nSelect the appropriate remedy from below :',
    options: [
      'Phosphorus',
      'Bellis perennis',
      'Nux vomica',
      'Pulsatilla nigricans',
    ],
    ans: 2,
    topic: 'Sleep Pattern — Nux Vomica',
    explanation:
      'Nux vomica has the classic sleep keynote: wakes at 3 a.m., lies awake with crowding thoughts until towards morning, awakes feeling wretched, drowsy after meals and early evening, and better after a short uninterrupted nap.',
    reference: 'H.C. Allen’s Keynotes — Nux Vomica.',
  },
  {
    qNo: 117,
    qid: 5021,
    prompt:
      'Is useful in bad effects from excessive tea drinking or abuse of chamomile tea, when haemorrhage results.\n\nChoose the correct option :',
    options: [
      'Pulsatilla Nigricans',
      'Cinchona',
      'Abies Nigra',
      'Ipecacuanha',
    ],
    ans: 1,
    topic: 'Materia Medica — Cinchona Officinalis',
    explanation:
      'Allen’s Keynotes states verbatim under Cinchona officinalis (China): "Useful in bad effects from excessive tea drinking or abuse of chamomile tea, when haemorrhage results."',
    reference: 'H.C. Allen’s Keynotes — Cinchona Officinalis.',
  },
  {
    qNo: 118,
    qid: 5071,
    prompt:
      'Match List I with List II :\n\nList I (Disorder)\n(A) Byssinosis disorder\n(B) Inhalation (Humidifier) fever disorder\n(C) Farmer’s lung disorder\n(D) Saxophone Player’s lung\n\nList II (Precipitating factor)\n(I) Contamination of air conditioning\n(II) Textile Industries\n(III) Reed of any Wind Instrument\n(IV) Mouldy, hay, straw, grain\n\nChoose the correct answer from the options given below :',
    options: [
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)',
    ],
    ans: 1,
    topic: 'Occupational Lung Diseases',
    explanation:
      'Byssinosis → Cotton/textile industries (A-II); Humidifier fever → Contaminated air conditioning (B-I); Farmer’s lung → Mouldy hay/straw/grain (C-IV); Saxophone player’s lung → Mouldy reed of wind instruments (D-III).',
    reference: 'Davidson’s Principles and Practice of Medicine; Harrison’s Internal Medicine.',
  },
  {
    qNo: 119,
    qid: 5078,
    prompt:
      'In which of the following ways does the cerebrospinal fluid contribute to homeostasis?\n\n(A) Mechanical Protection\n(B) Chemical Protection\n(C) Electrical Protection\n(D) Osmotic Pressure\n(E) Circulation of Nutrients\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (B), (C) and (E) only',
      '(A), (B) and (E) only',
      '(A), (B), (D) and (E) only',
      '(B), (C) and (E) only',
    ],
    ans: 1,
    topic: 'Neurophysiology — Functions of CSF',
    explanation:
      'According to Tortora’s Principles of Anatomy and Physiology, CSF contributes to homeostasis in three primary ways: Mechanical protection (shock absorption/buoyancy, A), Chemical protection (optimal ionic environment, B), and Circulation of nutrients and waste products (E).',
    reference: 'Tortora & Derrickson, Principles of Anatomy and Physiology.',
  },
  {
    qNo: 120,
    qid: 5009,
    prompt:
      'Which of the following statements are correct in connection with Mother Tincture preparation in New Method?\n\n(A) Decantation prior to filtration is necessary in maceration\n(B) Percolation is a long process, requiring 2-4 week\n(C) Powdered green glass can be used in place of sand porous material in percolation\n(D) Gummy and mucilaginous drug substances are percolated\n(E) Viscosity and adhesion are two of the physical forces acting in the process of percolation\n\nChoose the correct answer from the options given below :',
    options: [
      '(A), (C) and (D) only',
      '(A), (C) and (E) only',
      '(B), (C) and (E) only',
      '(A), (B) and (E) only',
    ],
    ans: 1,
    topic: 'Mother Tincture Preparation — Maceration & Percolation',
    explanation:
      'In the New Method: decantation precedes filtration in maceration (A), powdered green glass may substitute for sand as porous material in percolation (C), and viscosity & adhesion are among the physical forces in percolation (E). Maceration (not percolation) is the 2–4 week process used for gummy/mucilaginous substances.',
    reference: 'Mandal & Mandal, A Textbook of Homoeopathic Pharmacy; HPI.',
  },
];

export const AIAPGET_2025_QUESTIONS: QuestionItem[] = RAW_AIAPGET_2025_ITEMS.map((item) => {
  const meta = subjectMetaFromQid(item.qid);
  return {
    id: `aiapget_2025_q${String(item.qNo).padStart(3, '0')}_id${item.qid}`,
    streamId: 'homoeopathy',
    examTrack: 'aiapget',
    profYear: 'aiapget',
    subjectCode: meta.subjectCode,
    subjectName: meta.subjectName,
    unit: meta.unit,
    chapter: `Question ${item.qNo} · NTA ID ${item.qid}`,
    topic: item.topic,
    competencyCode: `AIAPGET-2025-Q${String(item.qNo).padStart(3, '0')}`,
    questionFormat: 'mcq',
    sourceType: 'verified_pyq',
    examName: `AIAPGET 2025 Homoeopathy (04-Jul-2025 · 10:00–12:00 · Q${item.qNo} / ID ${item.qid})`,
    pyqYear: 2025,
    difficulty: 'High-Yield',
    prompt: item.prompt,
    options: [...item.options],
    correctIndex: item.ans,
    modelAnswer: `${['A', 'B', 'C', 'D'][item.ans]}. ${item.options[item.ans]}`,
    explanation: item.explanation,
    reference: item.reference,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  };
});

export const AIAPGET_2025_PAPER_RECORD: AiapgetPaper = {
  id: 'aiapget_2025',
  streamId: 'homoeopathy',
  year: 2025,
  title: 'AIAPGET 2025 Homoeopathy Official Question Paper (04-Jul-2025)',
  examBody: 'National Testing Agency (NTA) · Batch 10:00–12:00',
  sourceLabel: 'Official NTA AIAPGET 2025 Homoeopathy Question Paper PDF (All 120 Questions)',
  sourceUrl: '',
  pdfUrl: AIAPGET_2025_PDF_URL,
  pdfFileName: AIAPGET_2025_EXAM_META.pdfFileName,
  totalQuestions: 120,
  durationMins: 120,
  paperStatus: 'published',
  answerKeyStatus: 'official_verified',
  verificationNotes:
    'Complete verbatim 120-question official AIAPGET 2025 Homoeopathy paper (Question IDs 5001–5120, Exam Date: 04-Jul-2025) digitized directly from the uploaded PDF with official answer keys and full 120-minute NTA CBT Mock Test support.',
  approvalStatus: 'published',
  authorUid: 'academy_editorial',
};

export const AIAPGET_2025_TEST_DEFINITION: TestDefinition = {
  id: AIAPGET_2025_EXAM_META.testId,
  streamId: 'homoeopathy',
  title: AIAPGET_2025_EXAM_META.title,
  category: 'Previous Paper Test',
  examTrack: 'aiapget',
  profYear: 'aiapget',
  subjectCode: '',
  durationMins: 120,
  positiveMarks: 4,
  negativeMarks: 1,
  randomize: false,
  questionIds: AIAPGET_2025_QUESTIONS.map((q) => q.id),
  description:
    'Complete 120-question official AIAPGET 2025 Homoeopathy paper (04-Jul-2025) in authentic NTA Computer-Based Test format: 120 minutes countdown timer, +4 / -1 marking, full 4-state question palette, auto-submit on expiry, and post-submission answer key analysis.',
  approvalStatus: 'published',
  authorUid: 'academy_editorial',
};
