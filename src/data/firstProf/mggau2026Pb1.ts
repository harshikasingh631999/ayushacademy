import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const MGGAU_2026_PB1_PAPER: UniversityPyqPaper = {
  id: 'mggau-2026-bhms-1st-homug-pb-1',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'first_prof',
  universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
  examYear: 2026,
  examSession: 'Not Specified on Paper',
  examType: 'Not Specified',
  paperNumber: 'HomeUG-PB-1 (Paper I)',
  subjectCode: 'HomUG-PHY',
  subjectName: 'Human Physiology & Biochemistry',
  title: 'Human Physiology and Biochemistry-1 (HomeUG-PB-1) — B.H.M.S. Ist Professional Examination 2026',
  pdfUrl: '',
  pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-HomeUG-PB-1-Human-Physiology-and-Biochemistry-1.pdf',
  fileSizeBytes: 0,
  notes:
    'Pipri, Bhathat, Gorakhpur · Time: 3 Hours · Min Marks: 50, Max Marks: 100 · Printed Subject Code: HomeUG-PB-1 · 10 MCQs + 13 Subjective Questions (8 SAQ + 5 LAQ)',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const MGGAU_2026_PB1_VERBATIM = `MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY
Pipri, Bhathat, Gorakhpur.
B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026
Subject Code – HomeUG-PB-1
Paper Name– Human Physiology and Biochemistry-1
Time : 3 Hours]                                                [Minimum Marks : 50, Maximum Marks : 100

Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.

Section-A
(Multiple Choice Questions)
This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.

1. The Exocytosis Require which Ion:-
a. Na⁺
b. K⁺
c. Ca²⁺
d. Mg²⁺

2. Approx 90% osmolality of plasma is contributed by:-
a. Plasma protein
b. Glucose
c. Sodium
d. Urea

3. Normal Blood PH is:-
a. 7.20
b. 7.30
c. 7.40
d. 7.50

4. Which one of the following is not a crystalloid?
a. Urea
b. Na⁺
c. Glucose
d. Albumin

5. Lipoprotein with maximum Fat Contents in:-
a. HDL
b. LDL
c. VLDL
d. Chylomicrons

6. Each Haemoglobin molecules carries how many molecules of Oxygen:-
a. 2
b. 4
c. 6
d. 8

7. Haemophillia is:-
a. Autosomal dominant
b. Autosomal Recessive
c. X-Linked Recessive
d. X-link dominant

8. Agglutimin α and β are globulin of:-
a. IgG type
b. IgA type
c. IgM type
d. IgD type

9. The percentage of T-Lymphocyte in peripheral blood is:-
a. 20-30%
b. 40-60%
c. 60-80%
d. Above 85%

10. Which is not a Autoimmune disorder:-
a. Hashimoto's thyroiditis
b. Grave's disease
c. Endemic goitre
d. Myasthenia Gravis

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. Labelled digram and function of Mitochondrion?
12. Structure of Haemoglobin molecule and function?
13. Classification and Number of Different type of Leucocytes?
14. Diagram and morphology of cardiac muscle?
15. Baroreceptor and its classification?
16. Labelled Diagram and Classification of Tracheo-Bronchil Tree?
17. Define nervous regulation of respiration?
18. Define Anaemic Hypoxia in brief?

Section- C
Long Answer Question
All questions are compulsory. Each question carries 10 Makrs.

19. Describe Immunity in brief?
20. Describe mechanism of Respiration?
21. Describe Different types of Haemoglobinopathys?
22. Describe cardiac output in brief?
23. Describe the Type of Nephron?

*****`;

export const MGGAU_2026_PB1_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: MGGAU_2026_PB1_PAPER.id,
  header: {
    universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY',
    locationLine: 'Pipri, Bhathat, Gorakhpur.',
    examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026',
    subjectCodeLine: 'Subject Code – HomeUG-PB-1',
    paperNameLine: 'Paper Name– Human Physiology and Biochemistry-1',
    timeLine: 'Time : 3 Hours]',
    marksLine: '[Minimum Marks : 50, Maximum Marks : 100',
    generalNote:
      'Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.',
  },
  originalPageImages: [
    {
      label: 'Original Question Paper — Page 1 (Header & Section A: Q1–Q8)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.39.59__1__30073b90.jpeg',
    },
    {
      label: 'Original Question Paper — Page 2 (Q9–Q10, Section B & Section C)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.39.59__3__0f20055c.jpeg',
    },
  ],
  sectionA: {
    heading: 'Section-A',
    subheading: '(Multiple Choice Questions)',
    instruction:
      'This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.',
    questions: [
      {
        number: 1,
        question: 'The Exocytosis Require which Ion:-',
        options: [
          { key: 'a', text: 'Na⁺' },
          { key: 'b', text: 'K⁺' },
          { key: 'c', text: 'Ca²⁺' },
          { key: 'd', text: 'Mg²⁺' },
        ],
        correctOption: 'c',
        correctAnswer: 'Ca²⁺ (Calcium ions)',
        explanation:
          'Exocytosis (fusion of secretory vesicles with the plasma membrane to release neurotransmitters, hormones, or enzymes) is triggered by an influx of intracellular Ca²⁺, which activates synaptotagmin and SNARE complex fusion.',
        reference: 'Guyton & Hall — Textbook of Medical Physiology; Sembulingam',
      },
      {
        number: 2,
        question: 'Approx 90% osmolality of plasma is contributed by:-',
        options: [
          { key: 'a', text: 'Plasma protein' },
          { key: 'b', text: 'Glucose' },
          { key: 'c', text: 'Sodium' },
          { key: 'd', text: 'Urea' },
        ],
        correctOption: 'c',
        correctAnswer: 'Sodium',
        explanation:
          'Normal plasma osmolality is ~280–295 mOsm/kg H₂O. Sodium (Na⁺) and its accompanying anions (Cl⁻, HCO₃⁻) account for approximately 90% of extracellular/plasma osmolality, whereas plasma proteins contribute only ~0.5% (oncotic pressure).',
        reference: 'Ganong’s Review of Medical Physiology',
      },
      {
        number: 3,
        question: 'Normal Blood PH is:-',
        options: [
          { key: 'a', text: '7.20' },
          { key: 'b', text: '7.30' },
          { key: 'c', text: '7.40' },
          { key: 'd', text: '7.50' },
        ],
        correctOption: 'c',
        correctAnswer: '7.40',
        explanation:
          'Normal arterial blood pH is tightly regulated at 7.35–7.45, with an average physiological value of 7.40 maintained by blood buffers (bicarbonate, phosphate, protein), lungs, and kidneys.',
        reference: 'Guyton & Hall — Acid-Base Regulation',
      },
      {
        number: 4,
        question: 'Which one of the following is not a crystalloid?',
        options: [
          { key: 'a', text: 'Urea' },
          { key: 'b', text: 'Na⁺' },
          { key: 'c', text: 'Glucose' },
          { key: 'd', text: 'Albumin' },
        ],
        correctOption: 'd',
        correctAnswer: 'Albumin',
        explanation:
          'Urea, Na⁺, and glucose are low-molecular-weight crystalloids that freely diffuse across capillary membranes. Albumin (~69 kDa) is a high-molecular-weight plasma protein (colloid) responsible for ~80% of plasma colloid osmotic (oncotic) pressure.',
        reference: 'A.K. Jain — Textbook of Physiology',
      },
      {
        number: 5,
        question: 'Lipoprotein with maximum Fat Contents in:-',
        options: [
          { key: 'a', text: 'HDL' },
          { key: 'b', text: 'LDL' },
          { key: 'c', text: 'VLDL' },
          { key: 'd', text: 'Chylomicrons' },
        ],
        correctOption: 'd',
        correctAnswer: 'Chylomicrons',
        explanation:
          'Chylomicrons have the highest lipid (triglyceride) content (~98–99% lipid, ~85–90% triacylglycerol, only 1–2% protein) and the lowest density among all plasma lipoproteins. They transport exogenous dietary triglycerides from the intestine.',
        reference: 'U. Satyanarayana — Biochemistry',
      },
      {
        number: 6,
        question: 'Each Haemoglobin molecules carries how many molecules of Oxygen:-',
        options: [
          { key: 'a', text: '2' },
          { key: 'b', text: '4' },
          { key: 'c', text: '6' },
          { key: 'd', text: '8' },
        ],
        correctOption: 'b',
        correctAnswer: '4',
        explanation:
          'Adult haemoglobin (HbA) is a tetramer (α₂β₂) containing 4 haem groups, each with one ferrous iron (Fe²⁺) atom capable of reversibly binding 1 molecule of O₂. Thus, 1 Hb molecule binds up to 4 molecules of O₂ (8 oxygen atoms).',
        reference: 'Guyton & Hall — Transport of Oxygen in Blood',
      },
      {
        number: 7,
        question: 'Haemophillia is:-',
        options: [
          { key: 'a', text: 'Autosomal dominant' },
          { key: 'b', text: 'Autosomal Recessive' },
          { key: 'c', text: 'X-Linked Recessive' },
          { key: 'd', text: 'X-link dominant' },
        ],
        correctOption: 'c',
        correctAnswer: 'X-Linked Recessive',
        explanation:
          'Classical Haemophilia A (Factor VIII deficiency) and Haemophilia B / Christmas disease (Factor IX deficiency) are inherited as X-linked recessive disorders; males are affected while females are usually asymptomatic carriers.',
        reference: 'Sembulingam — Essentials of Medical Physiology',
      },
      {
        number: 8,
        question: 'Agglutimin α and β are globulin of:-',
        options: [
          { key: 'a', text: 'IgG type' },
          { key: 'b', text: 'IgA type' },
          { key: 'c', text: 'IgM type' },
          { key: 'd', text: 'IgD type' },
        ],
        correctOption: 'c',
        correctAnswer: 'IgM type',
        explanation:
          'Anti-A (α) and Anti-B (β) isoagglutinins of the ABO blood group system are naturally occurring pentameric IgM globulins (cold antibodies) that do not cross the placenta (printed as “Agglutimin” on the original paper).',
        reference: 'A.K. Jain — Blood Groups & Transfusion',
      },
      {
        number: 9,
        question: 'The percentage of T-Lymphocyte in peripheral blood is:-',
        options: [
          { key: 'a', text: '20-30%' },
          { key: 'b', text: '40-60%' },
          { key: 'c', text: '60-80%' },
          { key: 'd', text: 'Above 85%' },
        ],
        correctOption: 'c',
        correctAnswer: '60-80%',
        explanation:
          'In circulating peripheral blood lymphocytes, T-lymphocytes comprise approximately 60–80% (thymus-derived, mediating cell-mediated immunity), B-lymphocytes ~10–20%, and NK cells ~5–15%.',
        reference: 'G.K. Pal — Textbook of Medical Physiology',
      },
      {
        number: 10,
        question: 'Which is not a Autoimmune disorder:-',
        options: [
          { key: 'a', text: "Hashimoto's thyroiditis" },
          { key: 'b', text: "Grave's disease" },
          { key: 'c', text: 'Endemic goitre' },
          { key: 'd', text: 'Myasthenia Gravis' },
        ],
        correctOption: 'c',
        correctAnswer: 'Endemic goitre',
        explanation:
          'Endemic goitre is a nutritional deficiency disorder caused by inadequate dietary iodine intake (leading to compensatory TSH-driven thyroid hyperplasia). Hashimoto’s thyroiditis, Graves’ disease, and Myasthenia gravis are classic autoimmune disorders.',
        reference: 'Robbins Basic Pathology; Sembulingam',
      },
    ],
  },
  sectionB: {
    heading: 'Section – B',
    subheading: 'Short Answer Question',
    instruction: 'All questions are compulsory. Each question carries 05 marks.',
    questions: [
      {
        number: 11,
        question: 'Labelled digram and function of Mitochondrion?',
        marks: 5,
        questionType: 'short_answer',
        editorialNote: 'Printed verbatim as “digram” on the original paper.',
        answerSections: [
          {
            heading: 'Introduction',
            paragraphs: [
              'Mitochondria are rod-shaped or filamentous, double-membrane-bound cytoplasmic organelles (0.5–1.0 µm diameter, 1–4 µm length) known as the “Powerhouse of the Cell” because they generate most of the cell’s ATP via oxidative phosphorylation.',
            ],
          },
          {
            heading: 'Labelled Schematic Diagram of Mitochondrion',
            diagram: {
              title: 'Ultrastructure of a Mitochondrion (Longitudinal Section)',
              ascii: `          Outer Mitochondrial Membrane (smooth, porin channels)
          ┌─────────────────────────────────────────────────────┐
          │  Intermembrane Space                                │
          │  ┌───────────────────────────────────────────────┐  │
          │  │ Inner Membrane   ╭──╮      ╭──╮      ╭──╮     │  │
          │  │ (folded into     │  │      │  │      │  │     │  │
          │  │  Cristae)        │  ╰──────╯  ╰──────╯  │     │  │
          │  │                  │  F₀-F₁ ATP Synthase  │     │  │
          │  │   Mitochondrial  │  (Elementary/Oxysome │     │  │
          │  │   Matrix:        │   particles)         │     │  │
          │  │   • Circular DNA │      ╭──╮      ╭──╮  │     │  │
          │  │   • 70S Ribosomes│      │  │      │  │  │     │  │
          │  │   • Krebs Enzymes╰──────╯  ╰──────╯  ╰──╯     │  │
          │  └───────────────────────────────────────────────┘  │
          └─────────────────────────────────────────────────────┘`,
              caption: 'Key labels for exam drawing: Outer membrane, Inner membrane, Intermembrane space, Cristae, F₀-F₁ Oxysomes, Matrix, Circular mtDNA, 70S ribosomes.',
            },
          },
          {
            heading: 'Principal Functions of Mitochondrion',
            bullets: [
              'ATP Production (Energy Currency): Houses TCA (Krebs) cycle enzymes in the matrix and Electron Transport Chain (ETC) + ATP synthase on the inner membrane cristae for oxidative phosphorylation.',
              'Beta-Oxidation of Fatty Acids: Oxidizes long-chain fatty acids into acetyl-CoA for energy generation.',
              'Apoptosis (Programmed Cell Death): Releases Cytochrome c from the intermembrane space to activate caspases via the intrinsic apoptotic pathway.',
              'Thermogenesis: Uncoupling protein-1 (thermogenin) in brown adipose tissue dissipates the proton gradient as heat.',
              'Calcium Homeostasis & Biosynthesis: Stores and buffers intracellular Ca²⁺; participates in haem synthesis (first and last steps), urea cycle (initial steps), and steroid hormone synthesis.',
              'Self-Replication: Contains circular double-stranded mitochondrial DNA (maternally inherited) and 70S ribosomes for semi-autonomous division.',
            ],
          },
        ],
      },
      {
        number: 12,
        question: 'Structure of Haemoglobin molecule and function?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition & Overview',
            paragraphs: [
              'Haemoglobin (Hb) is an iron-containing, red-colored conjugated chromoprotein (MW ~64,450 Da) present inside erythrocytes. Normal blood concentration: 14–16 g/dL in adult males and 12–14 g/dL in adult females.',
            ],
          },
          {
            heading: 'Structure of Haemoglobin (Hb = Haem + Globin)',
            bullets: [
              'Quaternary Tetrameric Structure: Adult haemoglobin (HbA, ~97%) consists of 4 polypeptide globin chains (2 alpha [141 amino acids each] + 2 beta [146 amino acids each]), each linked to 1 haem prosthetic group.',
              'Haem Moiety (~4%): An iron-protoporphyrin IX complex formed by 4 pyrrole rings joined by methene bridges (=CH−) with a central ferrous iron (Fe²⁺) atom. Fe²⁺ forms 6 coordinate bonds: 4 with pyrrole nitrogens, 1 with proximal histidine of globin, and 1 reversible bond with O₂.',
              'Globin Moiety (~96%): Folded into a hydrophobic pocket that protects Fe²⁺ from oxidation to ferric (Fe³⁺) methaemoglobin and permits cooperative oxygen binding (sigmoid O₂ dissociation curve).',
              'Normal Physiological Types: HbA (α₂β₂, ~97%), HbA₂ (α₂δ₂, ~2–3%), and Foetal HbF (α₂γ₂, predominant in foetus; higher O₂ affinity).',
            ],
          },
          {
            heading: 'Functions of Haemoglobin',
            bullets: [
              'Oxygen Transport: Reversibly binds O₂ in lungs to form oxyhaemoglobin (1 g Hb carries ~1.34 mL O₂; 1 Hb molecule carries 4 O₂ molecules) and delivers it to tissues.',
              'Carbon Dioxide Transport: Transports ~20–23% of CO₂ from tissues to lungs as carbaminohaemoglobin (bound to terminal −NH₂ groups of globin).',
              'Acid-Base Buffering: Imidazole rings of histidine residues make Hb the principal intracellular blood buffer (~70% of total non-bicarbonate buffering capacity of whole blood).',
              'Nitric Oxide (NO) Transport & Vasoregulation: Binds and releases NO to regulate microvascular tone and local tissue perfusion.',
            ],
          },
        ],
      },
      {
        number: 13,
        question: 'Classification and Number of Different type of Leucocytes?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Overview & Total Leucocyte Count (TLC)',
            paragraphs: [
              'Leucocytes (White Blood Corpuscles / WBCs) are nucleated, colourless mobile defence cells of the blood. Normal Total Leucocyte Count (TLC) in adults is 4,000–11,000 cells/mm³ (µL) of blood.',
            ],
          },
          {
            heading: 'Classification, Differential Count (DLC) & Absolute Count',
            table: {
              headers: ['Category', 'Leucocyte Type', 'DLC (%)', 'Absolute Count (/mm³)', 'Key Identifying Feature & Role'],
              rows: [
                ['Granulocytes', 'Neutrophils (PMNs)', '50–70%', '2,000–7,000', '2–5 lobed nucleus; first-line phagocytosis of bacteria'],
                ['Granulocytes', 'Eosinophils', '1–4%', '40–440', 'Bilobed nucleus, coarse brick-red granules; allergic reactions & helminthic defence'],
                ['Granulocytes', 'Basophils', '0–1%', '0–100', 'S-shaped nucleus masked by deep blue-violet granules; histamine & heparin release'],
                ['Agranulocytes', 'Lymphocytes (T, B, NK)', '20–40%', '1,500–4,000', 'Large round dense nucleus, scanty rim of cytoplasm; humoral & cell-mediated immunity'],
                ['Agranulocytes', 'Monocytes', '2–8%', '200–800', 'Largest WBC, kidney/horseshoe-shaped nucleus; differentiates into tissue macrophages'],
              ],
            },
          },
          {
            heading: 'Clinical Note',
            bullets: [
              'Leucocytosis (>11,000/mm³): Seen in acute bacterial infections, inflammation, stress, or leukaemia.',
              'Leucopenia (<4,000/mm³): Seen in typhoid fever, viral infections, bone marrow suppression, or radiation.',
            ],
          },
        ],
      },
      {
        number: 14,
        question: 'Diagram and morphology of cardiac muscle?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Labelled Schematic Diagram of Cardiac Muscle Fibre',
            diagram: {
              title: 'Histological Structure of Cardiac Muscle',
              ascii: `     Striations (A & I bands)         Intercalated Disc (step-like)
     ║  ││││  ┌───────┐  ││││  ║      ║  ││││            ││││  ║
     ╠══╪╪╪╪══╡Nucleus╞══╪╪╪╪══╬══════╬══╪╪╪╪════════════╪╪╪╪══╣
     ║  ││││  └───────┘  ││││  ║      ║  ││││  Branching ││││  ║
     ║           ╲             ║      ║        Y-junction      ║
     ║            ╲  ┌───────┐ ║      ║  Gap Junctions +       ║
     ║             ══╡Nucleus╞═╬══════╬  Desmosomes            ║
     ║               └───────┘ ║      ║  (Functional Syncytium)║`,
              caption: 'Key labels: Branching cylindrical fibres, Single central oval nucleus, Faint cross-striations, Intercalated discs (gap junctions & desmosomes), Rich capillaries.',
            },
          },
          {
            heading: 'Morphological Characteristics of Cardiac Muscle',
            bullets: [
              'Shape & Arrangement: Short, cylindrical, involuntarily controlled fibres (10–15 µm diameter, 80–100 µm length) that branch and anastomose into a 3D network.',
              'Nucleus: Typically single (occasionally binucleate), oval, and centrally located (unlike peripheral multinucleated skeletal muscle).',
              'Striations: Shows regular alternating dark A-bands and light I-bands with Z-discs due to orderly arrangement of actin and myosin myofibrils (sarcomeres).',
              'Intercalated Discs: Specialized step-like end-to-end cell junctions unique to cardiac muscle containing: (a) Fascia adherens & Desmosomes (mechanical anchoring) and (b) Gap junctions / Nexuses (low-resistance electrical coupling forming a functional syncytium).',
              'Sarcoplasmic Reticulum & T-Tubules: T-tubules are wide and situated at the level of Z-lines, forming diads (1 T-tubule + 1 terminal cisterna) rather than triads.',
              'Abundant Mitochondria: Occupy ~30–40% of cell volume along with rich myoglobin and capillary supply, ensuring aerobic endurance and resistance to fatigue.',
            ],
          },
        ],
      },
      {
        number: 15,
        question: 'Baroreceptor and its classification?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'Baroreceptors (pressoreceptors) are specialized spray-type mechanoreceptor nerve endings located in the walls of major arteries and cardiac chambers that detect stretch caused by changes in blood pressure or blood volume and initiate rapid reflex adjustments to maintain blood pressure homeostasis.',
            ],
          },
          {
            heading: 'Classification of Baroreceptors',
            table: {
              headers: ['Class', 'Anatomical Location', 'Afferent Nerve Pathway', 'Primary Stimulus & Reflex Role'],
              rows: [
                [
                  '1. High-Pressure (Arterial) Baroreceptors',
                  'Carotid sinus (dilatation at origin of internal carotid artery) & Arch of Aorta',
                  'Carotid sinus → Sinus nerve (Hering’s nerve) → Glossopharyngeal nerve (CN IX); Aortic arch → Aortic nerve → Vagus nerve (CN X) → NTS in medulla',
                  'Activated by arterial stretch (60–180 mmHg). Rise in BP stimulates vagal cardio-inhibitory area & inhibits vasomotor centre (RVLM) → ↓ heart rate, ↓ peripheral resistance → normalizes BP (short-term BP buffer).',
                ],
                [
                  '2. Low-Pressure (Cardiopulmonary / Volume) Baroreceptors',
                  'Venoatrial junctions (SVC/IVC–right atrium), left atrium, right & left ventricles, pulmonary vessels',
                  'Vagal afferents (CN X) to medullary NTS & hypothalamus',
                  'Detect central venous volume/fullness. Stretch inhibits ADH secretion, reduces renal sympathetic tone, and releases ANP → diuresis & natriuresis (Bainbridge reflex & blood volume regulation).',
                ],
              ],
            },
          },
          {
            heading: 'Physiological Significance',
            bullets: [
              'Buffer Nerves: Prevent wide beat-to-beat swings in arterial pressure (e.g., maintaining cerebral perfusion during postural change from supine to standing).',
              'Resetting in Chronic Hypertension: Baroreceptors adapt to sustained high pressure within 1–2 days, so they are chiefly short-term regulators.',
            ],
          },
        ],
      },
      {
        number: 16,
        question: 'Labelled Diagram and Classification of Tracheo-Bronchil Tree?',
        marks: 5,
        questionType: 'short_answer',
        editorialNote: 'Printed verbatim as “Tracheo-Bronchil” on the original paper.',
        answerSections: [
          {
            heading: 'Labelled Diagram of the Tracheo-Bronchial Tree (Weibel’s 23 Generations)',
            diagram: {
              title: 'Conducting & Respiratory Zones of the Tracheo-Bronchial Tree',
              ascii: `               ┌──────────┐  Gen 0: Trachea (C-shaped cartilage)
               │  Trachea │
               └────┬─────┘
             ───────┴─────── Carina (T4–T5)
            ╱               ╲
  Gen 1: Right Main       Left Main Bronchus
         Bronchus           │
            │            Gen 2–3: Lobar & Segmental Bronchi
            │               │
  CONDUCTING ZONE        Gen 4–15: Subsegmental Bronchi & Bronchioles
  (Gen 0–16, ~150 mL        │      (No cartilage in bronchioles)
   Anatomical Dead Space)Gen 16: Terminal Bronchioles
  ═══════════════════════════════════════════════════════════
  RESPIRATORY ZONE       Gen 17–19: Respiratory Bronchioles (few alveoli)
  (Gen 17–23, ~2.5–3 L      │
   Gas Exchange Zone)    Gen 20–22: Alveolar Ducts
                            │
                         Gen 23: Alveolar Sacs & Alveoli (~300 million)`,
              caption: 'Weibel’s model divides the airway tree into 23 dichotomous generations: Conducting Zone (0–16) and Respiratory Zone (17–23).',
            },
          },
          {
            heading: 'Classification of Tracheo-Bronchial Tree',
            table: {
              headers: ['Zone', 'Generations', 'Airway Structures Included', 'Structural & Functional Characteristics'],
              rows: [
                [
                  '1. Conducting Zone (Anatomical Dead Space)',
                  'Gen 0 to Gen 16',
                  'Trachea → Primary, Secondary (lobar), Tertiary (segmental) bronchi → Small bronchi → Bronchioles → Terminal bronchioles',
                  'No alveoli; no gas exchange (~150 mL dead space). Warms, humidifies, and filters inspired air via mucociliary escalator. Cartilage disappears at bronchioles; smooth muscle predominates.',
                ],
                [
                  '2. Transitional & Respiratory Zone (Gas Exchange Unit / Acinus)',
                  'Gen 17 to Gen 23',
                  'Respiratory bronchioles (17–19) → Alveolar ducts (20–22) → Alveolar sacs & Alveoli (23)',
                  'Alveoli appear on walls; thin respiratory membrane (~0.5 µm) lined by Type I (gas exchange) and Type II (surfactant-secreting) pneumocytes. Total exchange surface area ~70–80 m².',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 17,
        question: 'Define nervous regulation of respiration?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'Nervous (neural) regulation of respiration refers to the rhythmic generation and modulation of breathing rate, depth, and pattern by specialized neuronal centres located in the brainstem (pons and medulla oblongata) and higher cortical centres, integrated with peripheral sensory reflexes.',
            ],
          },
          {
            heading: '1. Automatic Brainstem Respiratory Centres',
            table: {
              headers: ['Centre', 'Location', 'Primary Physiological Function'],
              rows: [
                ['Dorsal Respiratory Group (DRG)', 'Medulla (nucleus tractus solitarius)', 'Generates basic inspiratory ramp signal; controls quiet inspiration via phrenic (diaphragm) & external intercostal nerves.'],
                ['Ventral Respiratory Group (VRG) + Pre-Bötzinger Complex', 'Ventrolateral medulla', 'Pre-Bötzinger complex acts as the respiratory pacemaker; VRG remains silent in quiet breathing and activates both forced inspiration & forced expiration during exercise.'],
                ['Pneumotaxic Centre', 'Upper Pons (nucleus parabrachialis)', 'Inhibits apneustic centre and “switches off” inspiratory ramp → limits tidal volume and increases respiratory rate.'],
                ['Apneustic Centre', 'Lower Pons', 'Sends tonic excitatory drive to DRG to prolong inspiration; checked by pneumotaxic centre and vagal stretch afferents.'],
              ],
            },
          },
          {
            heading: '2. Voluntary Control & Peripheral Neural Reflexes',
            bullets: [
              'Voluntary Control: Motor cortex sends impulses via corticospinal tracts to respiratory muscles for speaking, singing, breath-holding, and coughing (limited by rising PaCO₂ breaking point).',
              'Hering-Breuer Inflation Reflex: Pulmonary stretch receptors in airway smooth muscle fire via vagal afferents (CN X) when lungs overinflate (>1–1.5 L), inhibiting DRG to terminate inspiration.',
              'Irritant & J-Receptor Reflexes: Airway irritant receptors trigger coughing/bronchoconstriction; juxtacapillary (J) receptors in alveolar walls trigger rapid shallow breathing (tachypnoea) during pulmonary congestion/oedema.',
            ],
          },
        ],
      },
      {
        number: 18,
        question: 'Define Anaemic Hypoxia in brief?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'Anaemic hypoxia is a type of hypoxia in which arterial oxygen tension (PaO₂) and percentage O₂ saturation of available haemoglobin are normal, but the total oxygen-carrying capacity of blood is reduced due to decreased functional haemoglobin concentration or altered haemoglobin unable to bind/release O₂.',
            ],
          },
          {
            heading: 'Principal Causes',
            bullets: [
              'Quantitative Decrease in Hb: Iron deficiency anaemia, megaloblastic anaemia, haemolytic anaemia, aplastic anaemia, or acute massive haemorrhage.',
              'Qualitative Inactivation of Hb: Carbon monoxide (CO) poisoning (CO binds Hb with ~210–250× higher affinity than O₂ forming carboxyhaemoglobin and shifting ODC left); Methaemoglobinaemia (Fe²⁺ oxidized to Fe³⁺ by nitrites, sulpha drugs, or dapsone).',
            ],
          },
          {
            heading: 'Characteristic Blood Gas & Clinical Features',
            bullets: [
              'Arterial PaO₂: Normal (~95–100 mmHg).',
              'Arterial O₂ Content: Markedly decreased (below normal 19–20 mL/100 mL blood).',
              'Cyanosis: Usually ABSENT (cyanosis requires >5 g/dL of deoxyhaemoglobin in capillary blood; in severe anaemia, total Hb is too low, and CO poisoning gives cherry-red skin).',
              'Compensatory Response & O₂ Therapy: Increased cardiac output and elevated 2,3-BPG shift ODC right to facilitate O₂ unloading. Pure O₂ therapy has limited benefit in simple anaemia (increases dissolved O₂ slightly), except in CO poisoning where 100% or hyperbaric O₂ rapidly displaces CO.',
            ],
          },
        ],
      },
    ],
  },
  sectionC: {
    heading: 'Section- C',
    subheading: 'Long Answer Question',
    instruction: 'All questions are compulsory. Each question carries 10 Makrs.',
    questions: [
      {
        number: 19,
        question: 'Describe Immunity in brief?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition',
            paragraphs: [
              'Immunity is the physiological capacity of the human body to resist, neutralize, and eliminate invading pathogenic microorganisms, toxins, and foreign macromolecules while preserving tolerance to self-antigens.',
            ],
          },
          {
            heading: '2. Classification of Immunity',
            diagram: {
              title: 'Overview Classification of Human Immunity',
              ascii: `                                   IMMUNITY
                     ┌────────────────┴────────────────┐
        1. INNATE (Non-Specific)            2. ACQUIRED (Adaptive / Specific)
        • Present from birth                ┌──────────┴──────────┐
        • Physical, Chemical, Cellular   ACTIVE                 PASSIVE
          & Inflammatory barriers       ┌───┴───┐             ┌───┴───┐
                                    Natural  Artificial   Natural  Artificial
                                  (Infection) (Vaccines) (IgG/IgA) (Antisera)`,
            },
          },
          {
            heading: '3. Innate (Non-Specific) Immunity',
            bullets: [
              'Anatomical & Physiological Barriers: Intact skin, mucosal cilia, gastric HCl (pH ~1.5–2), lysozyme in tears/saliva, commensal flora.',
              'Cellular Defences: Neutrophils (acute phagocytosis), macrophages (monocyte-macrophage system), dendritic cells, and Natural Killer (NK) cells (destroy virus-infected and tumour cells without prior sensitization).',
              'Humoral Innate Factors: Complement cascade (opsonization, MAC lysis), interferons (antiviral), acute-phase proteins (CRP, mannose-binding lectin), and fever.',
            ],
          },
          {
            heading: '4. Acquired (Adaptive / Specific) Immunity — Two Arms',
            table: {
              headers: ['Feature', 'Humoral Immunity (B-Cell Mediated)', 'Cell-Mediated Immunity (T-Cell Mediated)'],
              rows: [
                ['Primary Effector Cell', 'B-lymphocytes → Plasma cells + Memory B cells', 'T-lymphocytes: Helper T (CD4⁺), Cytotoxic T (CD8⁺), Regulatory T, Memory T cells'],
                ['Maturation Site', 'Bone marrow (bursa equivalent)', 'Thymus gland'],
                ['Mechanism of Action', 'Secretes specific immunoglobulins (IgG, IgM, IgA, IgD, IgE) that neutralize toxins, agglutinate microbes, opsonize, and fix complement.', 'CD8⁺ cells directly lyse infected/malignant cells via perforin & granzymes; CD4⁺ cells secrete cytokines (IL-2, IFN-γ) activating macrophages & B cells.'],
                ['Primary Targets', 'Extracellular bacteria, circulating bacterial toxins, free viruses.', 'Intracellular pathogens (viruses, M. tuberculosis, fungi), tumour cells, transplanted grafts (graft rejection).'],
              ],
            },
          },
          {
            heading: '5. Immunoglobulins (Antibodies) — Summary',
            bullets: [
              'IgG (~75–80%): Most abundant; crosses placenta (confers natural passive immunity to foetus); secondary immune response.',
              'IgM (~5–10%): Pentamer; first antibody produced in primary immune response; potent complement fixer; ABO agglutinins.',
              'IgA (~10–15%): Secretory dimer in breast milk (colostrum), saliva, tears, gut & respiratory mucosa.',
              'IgE (<0.05%): Binds mast cells & basophils; mediates Type I hypersensitivity (allergy/anaphylaxis) & helminthic defence.',
              'IgD (<1%): Surface antigen receptor on mature naive B-lymphocytes.',
            ],
          },
          {
            heading: '6. Applied Physiology (Disorders of Immunity)',
            bullets: [
              'Immunodeficiency: Primary (SCID, Bruton’s agammaglobulinaemia) or Secondary (HIV/AIDS targeting CD4⁺ T cells).',
              'Autoimmunity: Breakdown of self-tolerance causing tissue injury (SLE, Rheumatoid arthritis, Graves’ disease, Type 1 diabetes).',
              'Hypersensitivity: Exaggerated immune response (Types I–IV, e.g., anaphylaxis, transfusion reactions, contact dermatitis).',
            ],
          },
        ],
      },
      {
        number: 20,
        question: 'Describe mechanism of Respiration?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Phases of Respiration',
            paragraphs: [
              'Mechanism of respiration (pulmonary ventilation) is the mechanical process by which atmospheric air is drawn into the alveoli (inspiration) and alveolar air is expelled into the atmosphere (expiration) due to rhythmic pressure gradients governed by Boyle’s Law (P ∝ 1/V).',
            ],
          },
          {
            heading: '2. Muscles of Respiration',
            table: {
              headers: ['Phase', 'Quiet Breathing (Eupnoea)', 'Forced / Deep Breathing (Hyperventilation / Exercise)'],
              rows: [
                ['Inspiration (Active)', 'Diaphragm (~75% of tidal volume; phrenic nerve C3–C5) & External intercostal muscles', 'Accessory inspiratory muscles: Sternocleidomastoid, Scaleni, Serratus anterior, Pectoralis major/minor, Alae nasi'],
                ['Expiration', 'Passive process driven by elastic recoil of lungs & chest wall', 'Active process using Internal intercostals & Abdominal muscles (Rectus abdominis, External/Internal obliques, Transversus abdominis)'],
              ],
            },
          },
          {
            heading: '3. Mechanics of Inspiration (Active Process)',
            bullets: [
              'Increase in Vertical Diameter: Contraction of the dome-shaped diaphragm flattens and pulls its central tendon downward by ~1.5 cm (up to 7–10 cm in deep inspiration).',
              'Increase in Anteroposterior Diameter (Pump-Handle Movement): External intercostals elevate the upper ribs (2nd–6th) and thrust the sternum upward and forward.',
              'Increase in Transverse Diameter (Bucket-Handle Movement): Elevation and outward eversion of the lower ribs (7th–10th) widens the lateral thoracic cage.',
              'Pressure Changes: Expansion of thoracic cavity makes intrapleural pressure more negative (from −2.5 mmHg to −6 mmHg), expanding the lungs → intra-alveolar (intrapulmonary) pressure drops to −1 mmHg below atmospheric pressure → ~500 mL (Tidal Volume) of air flows into the alveoli.',
            ],
          },
          {
            heading: '4. Mechanics of Expiration (Passive in Quiet Breathing)',
            bullets: [
              'Relaxation of Inspiratory Muscles: Inspiratory ramp ceases; diaphragm relaxes and ascends to its dome position; ribs descend by gravity and elastic recoil.',
              'Elastic Recoil Forces: Mediated by elastic/collagen fibres of lung parenchyma (~1/3) and surface tension of the alveolar fluid lining (~2/3, modulated by pulmonary surfactant secreted by Type II pneumocytes).',
              'Pressure Reversal: Intrapleural pressure returns from −6 mmHg to −2.5 mmHg; intra-alveolar pressure rises transiently to +1 mmHg above atmospheric pressure → air flows out until alveolar pressure equals atmospheric pressure (0 mmHg).',
            ],
          },
          {
            heading: '5. Key Pressure & Compliance Summary',
            diagram: {
              title: 'Pressure Gradient Flow During One Respiratory Cycle',
              ascii: `  INSPIRATION:  Thoracic Vol ↑ → Intrapleural P (−2.5 → −6 mmHg)
                → Alveolar P (0 → −1 mmHg) → Air flows IN (500 mL)

  EXPIRATION:   Recoil Vol ↓   → Intrapleural P (−6 → −2.5 mmHg)
                → Alveolar P (0 → +1 mmHg) → Air flows OUT (500 mL)`,
            },
            bullets: [
              'Transpulmonary Pressure (P_alv − P_ip): Keeps alveoli distended and prevents lung collapse.',
              'Lung Compliance (ΔV / ΔP): Normal ~200 mL/cm H₂O; reduced in pulmonary fibrosis and neonatal RDS (surfactant deficiency); increased in emphysema.',
              'Clinical Note: Loss of negative intrapleural pressure (e.g., chest wall trauma introducing air into pleural cavity → pneumothorax) causes immediate lung collapse (atelectasis).',
            ],
          },
        ],
      },
      {
        number: 21,
        question: 'Describe Different types of Haemoglobinopathys?',
        marks: 10,
        questionType: 'long_answer',
        editorialNote: 'Printed verbatim as “Haemoglobinopathys” on the original paper.',
        answerSections: [
          {
            heading: '1. Definition',
            paragraphs: [
              'Haemoglobinopathies are a group of inherited genetic disorders affecting either the structure (qualitative amino acid substitution in globin chains) or the rate of synthesis (quantitative reduction of normal globin chains) of the haemoglobin molecule, resulting in chronic haemolytic anaemia and organ dysfunction.',
            ],
          },
          {
            heading: '2. Broad Classification',
            bullets: [
              'A. Qualitative (Structural) Haemoglobinopathies: Abnormal globin chain structure due to point mutations — e.g., Sickle Cell Anaemia (HbS), Haemoglobin C (HbC), Haemoglobin E (HbE), Haemoglobin D (HbD), Haemoglobin M (congenital methaemoglobinaemia).',
              'B. Quantitative Haemoglobinopathies (Thalassaemias): Decreased or absent synthesis of structurally normal α- or β-globin chains — α-Thalassaemia and β-Thalassaemia.',
            ],
          },
          {
            heading: '3. Major Structural Haemoglobinopathies',
            bullets: [
              'Sickle Cell Disease (HbS): Autosomal recessive point mutation in the β-globin gene (chromosome 11) replacing hydrophilic Glutamic acid with hydrophobic Valine at position 6 (β6 Glu → Val). Under hypoxia/acidosis/dehydration, deoxygenated HbS polymerizes into rigid tactoids, distorting RBCs into sickle shapes → vaso-occlusive painful crises, autosplenectomy, haemolytic anaemia, and leg ulcers. Heterozygotes (HbAS — Sickle cell trait) show resistance to Plasmodium falciparum malaria.',
              'Haemoglobin C Disease (HbC): β6 Glu → Lys substitution; causes mild haemolytic anaemia with target cells and intra-erythrocytic crystals.',
              'Haemoglobin E Disease (HbE): β26 Glu → Lys substitution; common in Southeast Asia & Northeast India; mild microcytic anaemia unless co-inherited with β-thalassaemia (HbE/β-thalassaemia).',
              'Haemoglobin M (HbM): Substitution of histidine by tyrosine near haem iron stabilizes Fe³⁺ (ferric state), causing congenital methaemoglobinaemia and slate-grey cyanosis.',
            ],
          },
          {
            heading: '4. Thalassaemias (Quantitative Haemoglobinopathies)',
            table: {
              headers: ['Type', 'Genetic Defect', 'Clinical Syndromes', 'Key Laboratory & Clinical Features'],
              rows: [
                [
                  'β-Thalassaemia',
                  'Point mutations on chromosome 11 reducing (β⁺) or abolishing (β⁰) β-chain synthesis',
                  'Thalassaemia Major (Cooley’s anaemia, homozygous), Intermedia, Minor (trait, heterozygous)',
                  'Excess α-chains precipitate damaging RBC precursors (ineffective erythropoiesis). Severe microcytic hypochromic anaemia, target cells, elevated HbF & HbA₂, hepatosplenomegaly, “chipmunk” facies & “crew-cut” skull X-ray.',
                ],
                [
                  'α-Thalassaemia',
                  'Gene deletions of 1 to 4 α-globin genes on chromosome 16',
                  '1 gene: Silent carrier; 2 genes: α-trait; 3 genes: HbH disease (β₄ tetramers); 4 genes: Hydrops foetalis (Hb Bart’s, γ₄)',
                  'HbH forms Heinz-like inclusion bodies causing moderate haemolysis; 4-gene deletion (Hb Bart’s) has extreme O₂ affinity and is incompatible with extrauterine life.',
                ],
              ],
            },
          },
          {
            heading: '5. Diagnostic Confirmation',
            bullets: [
              'Peripheral Blood Smear (sickle cells, target cells, microcytosis, hypochromia) & Sickling Test (sodium metabisulphite).',
              'Haemoglobin Electrophoresis & High-Performance Liquid Chromatography (HPLC): Gold standard to separate and quantify HbA, HbA₂, HbF, HbS, HbC, and HbE.',
            ],
          },
        ],
      },
      {
        number: 22,
        question: 'Describe cardiac output in brief?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definitions & Normal Values',
            bullets: [
              'Cardiac Output (CO / Minute Volume): The volume of blood pumped by each ventricle per minute. Formula: CO = Stroke Volume (SV) × Heart Rate (HR).',
              'Normal Adult Resting Value: SV (~70 mL/beat) × HR (~72 beats/min) ≈ 5.0–5.5 L/min.',
              'Cardiac Index (CI): Cardiac output per square metre of body surface area (Normal: 3.0–3.2 L/min/m²).',
              'Cardiac Reserve: Maximum percentage increase in CO above resting level during peak exercise (300–400% in healthy adults; up to 500–600% in trained athletes).',
            ],
          },
          {
            heading: '2. Physiological & Pathological Variations',
            bullets: [
              'Physiological Increase: Muscular exercise (up to 20–30 L/min), pregnancy (↑ 30–40%), anxiety/excitement, high environmental temperature, after meals.',
              'Physiological Decrease: Standing suddenly from supine posture (↓ ~20% due to venous pooling), sleep (slight decrease), advancing age.',
              'Pathological Increase: Hyperthyroidism, severe anaemia, fever, beri-beri, arteriovenous fistula.',
              'Pathological Decrease: Haemorrhagic/cardiogenic shock, congestive heart failure, hypothyroidism, severe arrhythmias/heart block.',
            ],
          },
          {
            heading: '3. Determinants & Regulation of Cardiac Output',
            table: {
              headers: ['Determinant', 'Governing Mechanism', 'Effect on Cardiac Output'],
              rows: [
                ['1. Preload (End-Diastolic Volume — EDV)', 'Frank-Starling Law of the Heart: Within physiological limits, greater ventricular filling stretches sarcomeres → stronger contraction.', '↑ Venous return (muscle pump, respiratory pump, venoconstriction) → ↑ EDV → ↑ SV → ↑ CO.'],
                ['2. Myocardial Contractility (Inotropy)', 'Sympathetic noradrenaline (β₁ receptors) increases intracellular Ca²⁺ independent of preload.', 'Positive inotropes (sympathetic tone, catecholamines) ↑ SV & ejection fraction; hypoxia/acidosis/ischaemia ↓ contractility.'],
                ['3. Afterload (Total Peripheral Resistance)', 'Aortic pressure the left ventricle must overcome to open the aortic valve and eject blood.', 'Marked ↑ in afterload (severe hypertension, aortic stenosis) opposes ejection → ↓ SV.'],
                ['4. Heart Rate (Chronotropy)', 'Controlled by SA node balance between Sympathetic (↑ HR) and Vagal parasympathetic (↓ HR) tone.', 'Moderate ↑ HR raises CO; extreme tachycardia (>180 bpm) shortens diastole → ↓ ventricular filling → ↓ CO.'],
              ],
            },
          },
          {
            heading: '4. Measurement of Cardiac Output',
            bullets: [
              'Direct Fick Principle: CO = O₂ consumption (mL/min) ÷ [Arterial O₂ content − Mixed Venous O₂ content]. Example: 250 ÷ (200 − 150) = 5 L/min.',
              'Indicator Dilution Method (Hamilton) & Thermodilution (Swan-Ganz catheter): Measures area under downstream dye/cold-saline concentration curve.',
              'Non-Invasive Methods: Doppler Echocardiography (most common clinically), Cardiac MRI, and Impedance Cardiography.',
            ],
          },
        ],
      },
      {
        number: 23,
        question: 'Describe the Type of Nephron?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Introduction',
            paragraphs: [
              'The nephron is the structural and functional unit of the kidney (~1 to 1.2 million nephrons per kidney). Each nephron consists of a Renal Corpuscle (Glomerulus + Bowman’s capsule) and a Renal Tubule (Proximal Convoluted Tubule, Loop of Henle, Distal Convoluted Tubule, draining into a Collecting Duct). Based on the location of their glomeruli in the renal cortex and the length of the Loop of Henle, nephrons are classified into two major types: Cortical Nephrons and Juxtamedullary Nephrons.',
            ],
          },
          {
            heading: '2. Labelled Schematic Diagram of the Two Types of Nephrons',
            diagram: {
              title: 'Cortical Nephron vs. Juxtamedullary Nephron',
              ascii: `  OUTER CORTEX    ╭──(G)──PCT      DCT          ╭─── Collecting Duct
                  │        │        │           │
  INNER CORTEX    │       LoH       │     ╭─(G)─┼─PCT   DCT──┐
                  │      (short)    │     │     │   │    │   │
  ═══ CORTICOMEDULLARY JUNCTION ══════════╪═════╪═══╪════╪═══╪═══
  OUTER MEDULLA   │        ╰────────╯     │     │   │    │   │
                  │   [Peritubular        │     │  Long  │   │
                  │    Capillaries]       │     │ Loop of│   │
  INNER MEDULLA   │                       │     │ Henle  │   │
  (Papilla)       │                       │     │ + Vasa │   │
                  │                       │     │ Recta  │   │
                  │                       ╰─────╯   ╰────╯   ▼
               CORTICAL NEPHRON (85%)        JUXTAMEDULLARY NEPHRON (15%)`,
              caption: 'G = Glomerulus; PCT = Proximal Convoluted Tubule; LoH = Loop of Henle; DCT = Distal Convoluted Tubule.',
            },
          },
          {
            heading: '3. Detailed Comparison: Cortical vs. Juxtamedullary Nephrons',
            table: {
              headers: ['Feature', 'Cortical Nephrons', 'Juxtamedullary Nephrons'],
              rows: [
                ['Proportion in Human Kidney', '~85% of total nephrons', '~15% of total nephrons'],
                ['Location of Glomerulus', 'Outer and middle renal cortex', 'Deep inner cortex close to the corticomedullary junction'],
                ['Size of Glomerulus & GFR', 'Relatively smaller glomerulus; lower individual GFR', 'Larger glomerulus; higher individual single-nephron GFR'],
                ['Loop of Henle', 'Short; barely dips into the outer medulla (hairpin turn in outer medulla)', 'Very long; extends deep down into the inner medulla near the renal papilla'],
                ['Thin Ascending Limb', 'Absent or extremely short', 'Well-developed thin ascending limb essential for countercurrent multiplier'],
                ['Peritubular Blood Supply', 'Extensive peritubular capillary plexus surrounding cortical tubules', 'Efferent arteriole forms long hairpin capillary loops called Vasa Recta descending alongside the Loop of Henle'],
                ['Sympathetic Innervation', 'Rich sympathetic nerve supply', 'Scanty sympathetic innervation'],
                ['Primary Physiological Role', 'Bulk glomerular filtration, reabsorption of glucose/amino acids/electrolytes, and tubular secretion', 'Establishes medullary hyperosmolarity gradient (300 → 1200 mOsm/L) via countercurrent multiplier & exchanger (vasa recta) to produce concentrated urine'],
              ],
            },
          },
          {
            heading: '4. Functional & Clinical Significance',
            bullets: [
              'Countercurrent Mechanism: Only juxtamedullary nephrons possess long Loops of Henle and vasa recta required to concentrate urine during water deprivation under ADH action.',
              'Renal Autoregulation & Juxtaglomerular Apparatus (JGA): Both nephron types contain macula densa and JG cells (renin secretion) regulating GFR and systemic blood pressure.',
              'Clinical Correlation: Damage to the renal medulla (e.g., analgesic nephropathy, sickle cell papillary necrosis) impairs juxtamedullary nephrons, causing loss of urine-concentrating ability (isosthenuria / polyuria).',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: MGGAU_2026_PB1_VERBATIM,
};
