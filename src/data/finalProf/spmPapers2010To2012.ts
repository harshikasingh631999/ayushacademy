import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';
import {
  SPM_UPLOADED_PDF_BYTES,
  SPM_UPLOADED_PDF_FILENAME,
  SPM_UPLOADED_PDF_URL,
} from './spmPapers2017To2020';

/* ============================================================================
 * 9. P-266 — B.H.M.S. (Fourth Prof.) Examination, Dec. 2012
 *    Source: Uploaded PDF Page 2
 * ========================================================================== */

export const SPM_2012_P266_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2012-p266',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2012,
  examSession: 'December 2012',
  examType: 'Not Specified',
  paperNumber: 'P-266',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Examination, Dec. 2012 (P-266)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 2 · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2012_P266_VERBATIM = `P-266
B.H.M.S. (Fourth Prof.) Examination, Dec. 2012
COMMUNITY MEDICINE (S.P.M.)
Time: Three Hours ]                                            [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. What are National Health Programmes? Explain its kinds & groups.            (5+5+10=20)

2. What are different types of refuse? Explain different method of refuse disposal. (5+15=20)

3. What is BMW? Explain different categories of BMW with their containers code. (5+15=20)

4. What are objectives of RCH? Explain emblem of under Five Clinic.            (20)

5. Write short notes on (any five) :                                           (5×4=20)
   (i) Social Pathology
   (ii) PQLI
   (iii) HDI
   (iv) Spectrum of health
   (v) Demographic gap
   (vi) Seed Virus`;

export const SPM_2012_P266_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2012_P266_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 2',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, Dec. 2012',
    subjectCodeLine: 'Paper Code: P-266',
    paperNameLine: 'COMMUNITY MEDICINE (S.P.M.)',
    timeLine: 'Time: Three Hours ]',
    marksLine: '[ Maximum Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks.',
  },
  originalPageImages: [],
  sectionA: {
    heading: 'Objective / MCQ Section',
    subheading: 'No MCQs in this paper',
    instruction: 'This examination paper consists entirely of subjective questions (Q.1–Q.5).',
    questions: [],
  },
  sectionB: {
    heading: 'Section B',
    subheading: '',
    instruction: '',
    questions: [],
  },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks (20 marks each).',
    questions: [
      {
        number: 1,
        question: 'What are National Health Programmes? Explain its kinds & groups.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of National Health Programmes (5 Marks)',
            paragraphs: [
              'National Health Programmes are centrally planned, organized, and funded public health initiatives launched by the Government of India (Ministry of Health & Family Welfare and partner ministries) to prevent, control, eliminate, or eradicate major communicable diseases, non-communicable diseases, nutritional deficiencies, and maternal-child health problems affecting large segments of the population.',
            ],
            bullets: [
              'Core Purpose: Reduce preventable morbidity and mortality, ensure equitable access to primary healthcare, improve sanitation/nutrition, and meet national health policy & SDG targets.',
            ],
          },
          {
            heading: '2. Kinds of National Health Programmes (Operational / Goal-Based Classification — 5 Marks)',
            bullets: [
              '1. Eradication Programmes: Aim for complete permanent worldwide elimination of the infectious agent so interventions are no longer needed (e.g., National Smallpox Eradication Programme — achieved 1977/1980; Guinea Worm Eradication Programme — achieved in India 2000; Pulse Polio Eradication).',
              '2. Elimination Programmes: Aim to reduce disease incidence/prevalence below a defined public health threshold (<1 case/10,000) in a geographical area (e.g., National Leprosy Eradication/Elimination Programme — NLEP; National TB Elimination Programme — NTEP; Kala-azar & Lymphatic Filariasis Elimination).',
              '3. Control Programmes: Aim to reduce morbidity, mortality, and transmission to a locally acceptable level through sustained ongoing measures (e.g., NVBDCP for Malaria/Dengue/JE, NACP for HIV/AIDS, NP-NCD for Diabetes/HTN/Cancer).',
              '4. Health Promotion, Nutrition & MCH Programmes: Improve baseline physiological resilience and health infrastructure (e.g., RMNCAH+N, UIP, ICDS/Poshan Abhiyaan, National Health Mission, Swachh Bharat Mission, Ayushman Bharat).',
            ],
          },
          {
            heading: '3. Major Groups of National Health Programmes in India (10 Marks)',
            table: {
              headers: ['Group', 'Major National Programmes (with Key Focus)'],
              rows: [
                [
                  'Group I: Communicable Disease Programmes',
                  'National Center for Vector Borne Diseases Control (NCVBDC / NVBDCP — Malaria, Dengue, Chikungunya, JE, Kala-azar, Filariasis); NTEP (formerly RNTCP — Tuberculosis); NLEP (Leprosy); NACP (HIV/AIDS); IDSP (Integrated Disease Surveillance Programme); NVHCP (Viral Hepatitis); National Rabies Control Programme.',
                ],
                [
                  'Group II: Maternal, Child & Reproductive Health',
                  'RMNCAH+N (RCH Programme), Universal Immunization Programme (UIP / Mission Indradhanush), Janani Suraksha Yojana (JSY), JSSK, PMSMA, RBSK (4 Ds in children), RKSK (adolescent health), National Family Planning Programme.',
                ],
                [
                  'Group III: Non-Communicable Disease (NCD) Programmes',
                  'NP-NCD (formerly NPCDCS — Cancer, Diabetes, CVD, Stroke), NPCBVI (Control of Blindness & Visual Impairment), National Mental Health Programme (NMHP), National Programme for Health Care of the Elderly (NPHCE), National Tobacco Control Programme (NTCP), NPPCD (Deafness), National Oral Health Programme.',
                ],
                [
                  'Group IV: Nutritional Programmes',
                  'ICDS / Mission Poshan 2.0, Mid-Day Meal (PM-POSHAN), Anaemia Mukt Bharat (AMB — IFA prophylaxis), National Iodine Deficiency Disorders Control Programme (NIDDCP), National Prophylaxis Programme against Nutritional Blindness (Vitamin A).',
                ],
                [
                  'Group V: Environmental, Health Systems & Insurance',
                  'National Health Mission (NHM — NRHM + NUHM), Ayushman Bharat (AB-PMJAY + Ayushman Arogya Mandirs), National AYUSH Mission (NAM), Swachh Bharat Mission, Jal Jeevan Mission, Minimum Needs Programme.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 2,
        question: 'What are different types of refuse? Explain different method of refuse disposal.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Types of Refuse (5 Marks)',
            paragraphs: [
              'Refuse (Solid Waste) denotes discarded dry waste material generated by residential, commercial, street, industrial, and agricultural activities (excluding liquid sewage and human excreta).',
            ],
            bullets: [
              '1. Garbage: Putrescible biodegradable organic waste from preparation, cooking, and consumption of food (vegetable peels, leftover food) — decomposes rapidly and breeds flies/odour.',
              '2. Rubbish: Non-putrescible dry solid waste — combustible (paper, wood, rags, plastics) and non-combustible (glass, tin cans, crockery, metals).',
              '3. Ashes: Residue from burning wood, coal, or coke in kitchens and furnaces.',
              '4. Street Refuse: Sweeping dust, leaves, animal droppings, and litter from public roads.',
              '5. Market, Stable & Industrial Refuse: Decomposing fruit/vegetable market waste, animal dung/bedding, and factory scrap/chemical waste.',
            ],
          },
          {
            heading: '2. Methods of Refuse Disposal (15 Marks)',
            table: {
              headers: ['Method', 'Principle & Procedure', 'Suitability, Merits & Limitations'],
              rows: [
                [
                  '1. Dumping (Open)',
                  'Refuse dumped in low-lying land without soil cover.',
                  'Unsanitary (condemned by WHO) — breeds flies/rodents, causes odour, fire, and groundwater pollution.',
                ],
                [
                  '2. Controlled Tipping / Sanitary Landfill',
                  'Refuse deposited in trenches/cells (Trench, Ramp, or Area method), compacted, and covered daily with 20–30 cm earth. Anaerobic/aerobic decomposition stabilizes waste in 4–6 months (temp rises to 60°C killing pathogens).',
                  'Most satisfactory & economical method where suitable land is available; prevents fly breeding and reclaims wasteland.',
                ],
                [
                  '3. Incineration',
                  'High-temperature controlled burning of refuse in incinerators (850–1,050°C), reducing volume by ~85–90% to sterile ash.',
                  'Method of choice for hospital/infectious refuse and cities lacking landfill land; expensive and risks air pollution if wet garbage/plastics are burned.',
                ],
                [
                  '4. Composting (Bangalore & Mechanical Methods)',
                  'Combined biological decomposition of refuse + nightsoil/sludge producing nutrient-rich humus/manure. Bangalore Method (hot fermentation): alternate layers of refuse (15 cm) and nightsoil (5 cm) in trenches covered with earth for 4–6 months. Mechanical Method: shredded refuse aerobically digested in 4–6 weeks.',
                  'Eco-friendly recycling of organic nutrients for agriculture; high temperatures (60°C) destroy helminth ova and pathogens.',
                ],
                [
                  '5. Manure Pits',
                  'Individual rural household digs pit in backyard; daily garbage/cattle dung dumped and covered with earth; two pits used alternately (manure ready in 5–6 months).',
                  'Simple, cheap, effective method for individual rural households.',
                ],
                [
                  '6. Burial',
                  'Trench 1.5 m wide × 2 m deep; daily refuse covered with 20–30 cm earth; sealed with 40 cm earth when 40 cm from top.',
                  'Suitable for small temporary camps, fairs, and remote villages.',
                ],
              ],
            },
            bullets: [
              'Modern Solid Waste Management Hierarchy (Swachh Bharat Mission): Source segregation (Wet Green / Dry Blue / Domestic Hazardous Red) → Reduce, Reuse, Recycle (3Rs) → Biomethanation / Waste-to-Energy → Scientific Landfill for inert residue only.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'What is BMW? Explain different categories of BMW with their containers code.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Importance of BMW (5 Marks)',
            paragraphs: [
              'Biomedical Waste (BMW) refers to any waste generated during the diagnosis, treatment, or immunization of human beings or animals, research activities pertaining thereto, or production/testing of biologicals or health camps (Biomedical Waste Management Rules, 2016, Govt. of India). Although 75–85% of hospital waste is general non-hazardous waste, the remaining 15–25% hazardous BMW poses severe risks of Hepatitis B, Hepatitis C, HIV, needle-stick injuries, antimicrobial resistance, and dioxin pollution if mismanaged.',
            ],
          },
          {
            heading: '2. BMW Categories, Container Colour Codes & Treatment (15 Marks)',
            table: {
              headers: ['Container Colour & Type', 'Waste Included (BMW Rules, 2016)', 'Approved Treatment & Disposal'],
              rows: [
                [
                  'YELLOW — Non-chlorinated plastic bag / container',
                  'Human & animal anatomical waste; blood-soaked dressings/cotton/POP casts; expired medicines & cytotoxic drugs; chemical solid & liquid waste; blood-stained linen; microbiology/lab waste & blood bags.',
                  'Incineration / Plasma Pyrolysis / Deep Burial (remote areas); autoclaving pre-treatment for lab waste/blood bags; ETP for chemical liquid waste.',
                ],
                [
                  'RED — Non-chlorinated plastic bag / container',
                  'Contaminated recyclable plastic items: IV sets/tubings, catheters, urine bags, syringes without needles, vacutainers, plastic bottles, gloves.',
                  'Autoclaving / Microwaving / Hydroclaving + shredding → sent to authorized recyclers (never incinerated).',
                ],
                [
                  'WHITE (Translucent) — Puncture-proof, leak-proof, tamper-proof container',
                  'Metal sharps: needles, syringes with fixed needles, scalpels, blades, lancets.',
                  'Autoclaving / Dry heat sterilization + shredding/encapsulation → iron foundry or concrete sharps pit.',
                ],
                [
                  'BLUE — Cardboard box with blue marking / puncture-proof container',
                  'Broken/discarded glassware, medicine vials & ampoules (non-cytotoxic), metallic body implants.',
                  'Sodium hypochlorite disinfection or autoclaving/microwaving → sent for authorized recycling.',
                ],
              ],
            },
            bullets: [
              'Historical Note (BMW Rules 1998 vs 2016): The earlier 1998 rules had 10 numbered categories (Cat 1–10) across Yellow, Red, Blue/White, and Black bags. The revised 2016 Rules simplified this into 4 streamlined colour-coded schedules (Yellow, Red, White, Blue) for error-free segregation at point of generation, with mandatory bar-coding, 48-hour max storage limit, and CBWTF linkage.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'What are objectives of RCH? Explain emblem of under Five Clinic.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Reproductive and Child Health (RCH) Programme & Its Objectives (10 Marks)',
            paragraphs: [
              'Launched by the Government of India in October 1997 (RCH Phase I: 1997–2004; RCH Phase II: 2005 under NRHM; now expanded to RMNCAH+N — Reproductive, Maternal, Newborn, Child, Adolescent Health + Nutrition), RCH integrates Child Survival & Safe Motherhood (CSSM) with Family Planning and STI/RTI management using a target-free, client-centered approach.',
            ],
            bullets: [
              '1. Reduce Maternal Mortality Ratio (MMR) through quality ANC, 100% skilled institutional deliveries, 24×7 Emergency Obstetric Care (BEmOC/CEmOC), safe abortion (MTP), and postnatal care.',
              '2. Reduce Infant Mortality Rate (IMR) & Under-5 Mortality Rate (U5MR) via Essential Newborn Care, Home-Based Newborn Care, SNCUs, Universal Immunization, ORS/Zinc for diarrhoea, and IMNCI for pneumonia.',
              '3. Stabilize Population Growth (Total Fertility Rate TFR ≤2.1) through voluntary, informed Cafeteria Approach contraception and spacing.',
              '4. Prevent & Manage Reproductive Tract Infections (RTIs) and STIs via Syndromic Management and adolescent reproductive health (RKSK).',
              '5. Eliminate Gender Bias & Promote Safe Motherhood: Ensure dignity, zero out-of-pocket expenses (JSSK/SUMAN), and convergence with nutrition (ICDS/Anaemia Mukt Bharat).',
            ],
          },
          {
            heading: '2. Under-Five Clinic — Concept & Emblem Diagram (10 Marks)',
            paragraphs: [
              'An Under-Five Clinic provides integrated preventive, promotive, curative, referral, and educational care for children aged 0–5 years under one roof, delivered largely by trained nurses/health workers to maximize reach in developing countries (Morley / Park’s PSM).',
            ],
            diagram: {
              title: 'Emblem (Symbol) of the Under-Five Clinic',
              ascii: `                          /\\
                         /  \\
                        /    \\   <-- Apex: CARE IN ILLNESS
                       / CARE \\      (Acute illness, X-ray, lab,
                      /   IN   \\      referral — 70-90% visits)
                     / ILLNESS  \\
                    /------------\\
                   /   /      \\   \\
                  /   / FAMILY \\   \\  <-- Central Inverted Triangle (RED):
                 /   / PLANNING \\   \\     FAMILY PLANNING (Heart of clinic)
                /   /------------\\   \\
               /   /              \\   \\
    Left:     /   /   ADEQUATE     \\   \\   Right:
    PREVENTIVE   /    NUTRITION     \\      GROWTH MONITORING
    CARE        /--------------------\\     (Road-to-Health Chart)
               /  HEALTH  EDUCATION   \\ <-- Outer Border / Base:
              /________________________\\    HEALTH EDUCATION (Encompasses all)`,
              caption: 'Triangular emblem showing the 5 core integrated components of an Under-Five Clinic.',
            },
            bullets: [
              '1. Apex Triangle — Care in Illness: Diagnosis & treatment of common childhood illnesses (ARI, diarrhoea/ORS, skin/ear infections), X-ray/lab support, and prompt referral.',
              '2. Left Small Triangle — Preventive Care: Immunization (UIP), Nutritional surveillance (Vitamin A, IFA, deworming), Oral rehydration, and periodic health check-ups.',
              '3. Right Small Triangle — Growth Monitoring: Monthly weighing (<1 yr), bi-monthly (1–3 yrs), and quarterly (3–5 yrs) plotted on WHO Growth Chart ("Road-to-Health" card) to detect early growth faltering/malnutrition.',
              '4. Central Inverted Red Triangle — Family Planning: Core element emphasizing spacing and small family norm so every child receives adequate maternal care and nutrition.',
              '5. Outer Enclosing Border / Base — Health Education: Permeates every visit — educating mothers on breastfeeding, complementary feeding, hygiene, immunization, and home ORS preparation.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write short notes on (any five) :',
        subLines: [
          '(i) Social Pathology',
          '(ii) PQLI',
          '(iii) HDI',
          '(iv) Spectrum of health',
          '(v) Demographic gap',
          '(vi) Seed Virus',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'All six sub-parts (i)–(vi) are answered below for complete exam readiness (attempt any five in exam: 5 × 4 = 20 marks).',
        answerSections: [
          {
            heading: '(i) Social Pathology (4 Marks)',
            bullets: [
              'Definition: Study of social problems, maladjustments, and structural inequalities in a community that undermine health — e.g., poverty, illiteracy, slums, alcoholism, drug addiction, juvenile delinquency, child labour, domestic violence, and caste/disease stigma.',
              'Public Health Action: Diagnosed through social surveys and addressed via Social Therapy (welfare schemes, compulsory education, social security laws, de-addiction, and gender empowerment).',
            ],
          },
          {
            heading: '(ii) PQLI — Physical Quality of Life Index (4 Marks)',
            bullets: [
              'Composite non-economic health & welfare index (Morris, 1979) combining three indicators: (1) Infant Mortality Rate, (2) Life Expectancy at Age 1, and (3) Adult Literacy Rate.',
              'Each indicator is scored 0–100 and averaged equally (0 = worst, 100 = best). Highlights social development independently of GNP per capita.',
            ],
          },
          {
            heading: '(iii) HDI — Human Development Index (4 Marks)',
            bullets: [
              'UNDP composite development index (scale 0–1) measuring geometric mean of three dimensions: (1) Life expectancy at birth (Health), (2) Mean & Expected years of schooling (Knowledge), and (3) GNI per capita in PPP US$ (Standard of Living).',
              'Categorizes nations into Very High (≥0.800), High (0.700–0.799), Medium (0.550–0.699 — includes India), and Low (<0.550) human development.',
            ],
          },
          {
            heading: '(iv) Spectrum of Health (4 Marks)',
            bullets: [
              'Concept: Health and disease are NOT binary opposites; they lie along a continuous dynamic spectrum where an individual’s health fluctuates over time (Park’s PSM).',
              'Grades of the Spectrum (Top to Bottom): (1) Positive Health (highest optimum physical, mental, social well-being) → (2) Better Health → (3) Freedom from Sickness → (4) Unrecognized Sickness → (5) Mild Sickness → (6) Severe Sickness → (7) Death.',
              'Significance: Emphasizes that preventive medicine aims not merely to treat sickness, but to shift individuals and populations upward toward Positive Health.',
            ],
          },
          {
            heading: '(v) Demographic Gap (4 Marks)',
            bullets: [
              'Definition: The difference (gap) between the Crude Birth Rate (CBR) and the Crude Death Rate (CDR) in a population over time (Annual Natural Growth Rate = CBR − CDR).',
              'Mechanism: In Stage 2 (Early Expanding) and Stage 3 (Late Expanding) of the demographic cycle, death rates fall sharply due to antibiotics, vaccines, and sanitation while birth rates remain high, widening the demographic gap and causing rapid population explosion (e.g., India during 1951–1981). Narrowing the gap requires sustained reduction in fertility.',
            ],
          },
          {
            heading: '(vi) Seed Virus (4 Marks)',
            bullets: [
              'Definition: In vaccine manufacturing and virology, a Seed Virus (Master Seed Virus / Working Seed Virus) is a well-characterized, pure, genetically stable reference stock of attenuated or inactivated viral strain preserved under strict standardized conditions (ultra-low temperature) to manufacture consecutive vaccine lots.',
              'Seed-Lot System (WHO Standard): Every vaccine batch is produced within a strictly limited number of passages from the original Master Seed Virus (e.g., Sabin OPV, Yellow Fever 17D, Measles Edmonston-Zagreb, Rabies, Influenza WHO candidate vaccine viruses).',
              'Importance: Guarantees batch-to-batch uniformity, immunogenic potency, safety, and prevents genetic reversion to neurovirulence or contamination.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2012_P266_VERBATIM,
};

/* ============================================================================
 * 10. R-681 — B.H.M.S. (Fourth Prof.) Examination- 2012
 *     Source: Uploaded PDF Page 6
 * ========================================================================== */

export const SPM_2012_R681_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2012-r681',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2012,
  examSession: '2012 (Session Not Specified)',
  examType: 'Not Specified',
  paperNumber: 'R-681',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine — B.H.M.S. (Fourth Prof.) Examination 2012 (R-681)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 6 · Time: Three Hours · Max. Marks: 100 · Attempt all question. All question carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2012_R681_VERBATIM = `R-681
B.H.M.S. (Fourth Prof.) Examination- 2012
Community Medicine
Time : Three Hours ]                                           [ Max. Marks : 100

Note : Attempt all question. All question carry equal marks.

1. Describe Dengue Haemorrhagic Syndrome in details with classification and the measures you will take to control an out break of Dengue in your locality?            (20)

2. Describe Sewage Treatment Plant with Draw label diagram?                    (20)

3. Write short notes on :-                                                     (5×4)
   (a) Montoux Test
   (b) Level of Prevention
   (c) Immunization schedule
   (d) Well Baby clinic

4. Difference between -                                                        (5×4)
   (a) Mortality and morbidity
   (b) Contact Infection and droplet infection.
   (c) Communicable and Non-Communicable disease
   (d) Water born and vector born disease

5. Family planning and type of Contraceptive Methods ?                         (20)`;

export const SPM_2012_R681_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2012_R681_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 6',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination- 2012',
    subjectCodeLine: 'Paper Code: R-681',
    paperNameLine: 'Community Medicine',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Max. Marks : 100',
    generalNote: 'Note : Attempt all question. All question carry equal marks.',
  },
  originalPageImages: [],
  sectionA: {
    heading: 'Objective / MCQ Section',
    subheading: 'No MCQs in this paper',
    instruction: 'This examination paper consists entirely of subjective questions (Q.1–Q.5).',
    questions: [],
  },
  sectionB: {
    heading: 'Section B',
    subheading: '',
    instruction: '',
    questions: [],
  },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks (20 marks each).',
    questions: [
      {
        number: 1,
        question:
          'Describe Dengue Haemorrhagic Syndrome in details with classification and the measures you will take to control an out break of Dengue in your locality?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Aetiology, Vector & Pathogenesis of Dengue Haemorrhagic Fever (DHF / DSS)',
            bullets: [
              'Causative Agent: Dengue virus (Flavivirus, 4 antigenically distinct serotypes: DENV-1, DENV-2, DENV-3, DENV-4).',
              'Vector: Female Aedes aegypti (principal urban daytime-biting "tiger mosquito") and Aedes albopictus. Breeds in clean stagnant domestic water (desert coolers, overhead tanks, flower pots, discarded tyres). Intrinsic incubation period: 4–7 days (range 3–10 days).',
              'Pathogenesis (Antibody-Dependent Enhancement — ADE): Secondary infection with a different DENV serotype triggers non-neutralizing cross-reactive antibodies → amplified viral replication in macrophages → cytokine storm → increased capillary permeability → plasma leakage (haemoconcentration, pleural effusion, ascites), thrombocytopenia, and coagulopathy.',
            ],
          },
          {
            heading: '2. Clinical Classification (WHO 1997 DHF Grading & WHO 2009 Classification)',
            table: {
              headers: ['WHO Traditional DHF Grading (I–IV)', 'Defining Clinical & Laboratory Criteria'],
              rows: [
                ['DHF Grade I', 'Fever + non-specific constitutional symptoms + Positive Tourniquet Test (≥20 petechiae per 2.5 cm² square) + Thrombocytopenia (<100,000/mm³) + Haemoconcentration (Hct rise ≥20%).'],
                ['DHF Grade II', 'Grade I PLUS spontaneous bleeding (petechiae, epistaxis, gum bleeding, haematemesis, melaena).'],
                ['DHF Grade III (DSS)', 'Circulatory failure: rapid weak pulse, narrow pulse pressure (≤20 mmHg) or hypotension, cold clammy skin, restlessness.'],
                ['DHF Grade IV (DSS)', 'Profound shock with undetectable blood pressure and pulse.'],
              ],
            },
            bullets: [
              'WHO Revised Classification (2009 / NVBDCP): (1) Dengue without Warning Signs, (2) Dengue with Warning Signs (severe abdominal pain, persistent vomiting, fluid accumulation, mucosal bleed, lethargy, liver enlargement >2 cm, rising Hct with falling platelets), and (3) Severe Dengue (severe plasma leakage/shock, severe haemorrhage, severe organ impairment).',
              'Diagnosis & Clinical Management: NS1 Antigen ELISA (Days 1–5) and IgM MAC-ELISA (after Day 5). Fluid management (ORS in mild cases; isotonic crystalloids RL/NS titrated to Hct & urine output in DHF/DSS); Paracetamol for fever (strictly AVOID Aspirin/NSAIDs); platelet transfusion only if active bleeding or count <10,000/mm³.',
            ],
          },
          {
            heading: '3. Outbreak Control Measures in a Locality (NVBDCP Protocol)',
            bullets: [
              '1. Surveillance & Rapid Case Notification: Active fever surveillance, sentinel lab confirmation (IDSP/NVBDCP), daily monitoring of warning signs, and patient isolation under mosquito nets during febrile viraemic phase (first 5 days).',
              '2. Anti-Larval Source Reduction (Cornerstone): Weekly "Dry Day" emptying/scrubbing of coolers, flower vases, bird baths, fridge trays; tight covers on overhead tanks; removal of discarded tyres/containers; chemical larviciding with Temephos (Abate 1 ppm) in non-potable water; biological control using Gambusia/Guppy fish & Bti.',
              '3. Anti-Adult Vector Control (Outbreak Emergency): Indoor thermal fogging / Ultra-Low Volume (ULV) space spraying with Malathion/Pyrethrum within 100 m radius of positive cases.',
              '4. Personal Protection & Community IEC: Full-sleeve clothing, DEET/picaridin repellents, window wire-mesh screens, school/resident welfare campaigns, and municipal bye-laws penalizing domestic mosquito breeding.',
            ],
          },
        ],
      },
      {
        number: 2,
        question: 'Describe Sewage Treatment Plant with Draw label diagram?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Goal of Sewage Treatment',
            paragraphs: [
              'Sewage is wastewater from a community containing solid and liquid human excreta (99.9% water + 0.1% organic/inorganic solids). A modern Sewage Treatment Plant (STP) purifies sewage biologically and physically to reduce its Biochemical Oxygen Demand (BOD <30 mg/L) and suspended solids (<100 mg/L) so the effluent can be safely discharged into rivers/land without causing water-borne disease or oxygen depletion.',
            ],
          },
          {
            heading: '2. Labelled Flow Diagram of a Modern Sewage Treatment Plant',
            diagram: {
              title: 'Modern Sewage Treatment Plant (Primary + Secondary Treatment)',
              ascii: `Raw Sewage
   |
   v
[1. SCREENING] (Removes rags, sticks, plastics)
   |
   v
[2. GRIT CHAMBER] (Settles sand & gravel; 30-60 sec)
   |
   v
[3. PRIMARY SEDIMENTATION TANK] (6-8 hrs; settles 50-70% solids)
   |                                           |
   | (Primary Effluent)                        | (Primary Sludge)
   v                                           v
[4. BIOLOGICAL TREATMENT]               [SLUDGE DIGESTION TANK]
  (a) Trickling Filter (Zoogleal layer)  (Anaerobic digestion ->
   OR (b) Activated Sludge Process        Methane gas + Dried Manure)
   |
   v
[5. SECONDARY SEDIMENTATION TANK] (Humus / Activated sludge settled)
   |
   v
[6. EFFLUENT DISINFECTION (Chlorination)] --> River / Irrigation Reuse`,
              caption: 'Two-stage purification: Primary (physical separation) followed by Secondary (aerobic biological oxidation) + anaerobic sludge digestion.',
            },
          },
          {
            heading: '3. Detailed Stages of Sewage Treatment',
            bullets: [
              'A. Primary Treatment (Physical Removal of Solids): (1) Screening — vertical/inclined metal bar screens trap large floating objects (wood, plastics, rags); (2) Grit Chamber — narrow channel slowing velocity to ~0.3 m/s for 30–60 sec so heavy mineral grit/sand settles without organic matter; (3) Primary Sedimentation Tank — large settling tank (retention 6–8 hours) where 50–70% suspended solids settle as primary sludge (scraped to sludge digester) and floating grease/scum is skimmed off. Reduces BOD by ~30–40%.',
              'B. Secondary Treatment (Aerobic Biological Oxidation): Primary effluent still contains dissolved/colloidal organic matter and pathogens; oxidized aerobically via either: (1) Trickling Filter (Percolating Filter) — circular bed of crushed stones (1–2 m deep) coated with biological slime ("Zoogleal layer" of bacteria, fungi, protozoa) onto which sewage is sprinkled by a revolving arm; OR (2) Activated Sludge Process (Heart of modern STP) — effluent mixed with biologically active "activated sludge" (rich in aerobic bacteria) in an Aeration Tank (6–8 hours compressed air/mechanical agitation) oxidizing organic matter into CO₂, nitrates, and water.',
              'C. Secondary Sedimentation Tank: Clarifies effluent (2–3 hours); settled humus/activated sludge is partly recycled to aeration tank and excess sent to sludge digester.',
              'D. Sludge Digestion & Disposal: Anaerobic bacterial digestion (3–4 weeks) converts foul sludge into stable odourless humus manure + usable Methane (biogas); dewatered on drying beds.',
              'E. Final Effluent Disposal: Chlorinated (tertiary disinfection) and discharged into rivers (BOD ≤30 mg/L), used for land irrigation/sewage farming, or treated via Oxidation Ponds (waste stabilization ponds) in small towns.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'Write short notes on :-',
        subLines: [
          '(a) Montoux Test',
          '(b) Level of Prevention',
          '(c) Immunization schedule',
          '(d) Well Baby clinic',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'Printed verbatim as "Montoux Test" on the original paper (standard spelling: "Mantoux Test").',
        answerSections: [
          {
            heading: '(a) Mantoux Test — Tuberculin Skin Test (5 Marks)',
            bullets: [
              'Principle: Delayed-type (Type IV, cell-mediated) hypersensitivity skin reaction detecting prior infection/sensitization with Mycobacterium tuberculosis.',
              'Procedure: 0.1 mL of Purified Protein Derivative (PPD — 1 TU or 2 TU of PPD-RT23 with Tween-80 in India) is injected strictly INTRADERMALLY on the flexor aspect of the left forearm using a 27G tuberculin syringe, raising a 6–8 mm pale wheal.',
              'Reading (After 48–72 Hours): Measure ONLY the transverse diameter of INDURATION (palpable hardness — NOT erythema) in millimetres using ballpoint pen method.',
              'Interpretation: ≥10 mm = Positive (indicates latent TB infection or active TB; in HIV/severely malnourished children ≥5 mm is positive); 6–9 mm = Doubtful; <6 mm = Negative. Limitations: Cannot differentiate active disease from latent infection; false positive after BCG/atypical mycobacteria; false negative in miliary TB, HIV, measles, severe PEM, or steroid therapy.',
            ],
          },
          {
            heading: '(b) Levels of Prevention (5 Marks)',
            bullets: [
              '1. Primordial Prevention: Preventing emergence of risk factors in populations where they have not yet appeared (e.g., preventing childhood smoking/obesity via health education & food policy).',
              '2. Primary Prevention: Action taken prior to disease onset in pre-pathogenesis phase — Health Promotion (sanitation, nutrition) + Specific Protection (immunization, condoms, helmets, chemoprophylaxis).',
              '3. Secondary Prevention: Halting disease progression at incipient stage and preventing complications/transmission — Early Diagnosis (screening, sputum microscopy, BP check) + Prompt Treatment (DOTS, MDT).',
              '4. Tertiary Prevention: Reducing impairments and maximizing residual function in advanced disease — Disability Limitation + Rehabilitation (physical, vocational, social, psychological).',
            ],
          },
          {
            heading: '(c) National Immunization Schedule — India (5 Marks)',
            table: {
              headers: ['Age', 'Vaccines Administered (UIP)'],
              rows: [
                ['Pregnant Woman', 'Td-1, Td-2 (4 weeks apart) or Td-Booster'],
                ['Birth', 'BCG, OPV-0, Hepatitis B (Birth dose)'],
                ['6, 10, 14 Weeks', 'OPV-1,2,3; Pentavalent-1,2,3; Rotavirus-1,2,3; fIPV (6 & 14 wks); PCV (6 & 14 wks)'],
                ['9–12 Months', 'MR-1, JE-1 (endemic areas), PCV-Booster, Vitamin A (1st dose)'],
                ['16–24 Months', 'DPT Booster-1, OPV Booster, MR-2, JE-2, Vitamin A (2nd dose; q6mo till 5 yrs)'],
                ['5–6, 10 & 16 Years', 'DPT Booster-2 (5–6 yrs); Td at 10 yrs & 16 yrs'],
              ],
            },
          },
          {
            heading: '(d) Well Baby Clinic (5 Marks)',
            bullets: [
              'Definition: A dedicated preventive outpatient clinic focusing exclusively on healthy infants and young children (0–5 years) to promote optimal physical growth, neurodevelopment, and disease prevention (predecessor to the integrated Under-Five Clinic).',
              'Core Services: (1) Anthropometric growth monitoring (weight, length/height, head & mid-upper arm circumference plotted on WHO charts); (2) Developmental milestone assessment (gross motor, fine motor, language, social); (3) Timely immunization as per NIS; (4) Nutritional counselling (exclusive breastfeeding for 6 months, complementary feeding, Vitamin A/IFA); (5) Early screening for congenital defects (RBSK), hearing/vision, and maternal health education.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Difference between -',
        subLines: [
          '(a) Mortality and morbidity',
          '(b) Contact Infection and droplet infection.',
          '(c) Communicable and Non-Communicable disease',
          '(d) Water born and vector born disease',
        ],
        marks: 20,
        questionType: 'differentiate',
        editorialNote: 'Printed verbatim as "Water born and vector born disease" on the original paper (standard spelling: "borne").',
        answerSections: [
          {
            heading: '(a) Mortality vs. Morbidity (5 Marks)',
            table: {
              headers: ['Feature', 'Mortality', 'Morbidity'],
              rows: [
                ['Definition', 'Occurrence of death in a population.', 'Any departure (subjective or objective) from a state of physiological/psychological well-being (illness, injury, disability).'],
                ['Key Indicators', 'Crude Death Rate (CDR), IMR, MMR, Age-specific death rate, Case Fatality Rate (CFR).', 'Incidence rate, Prevalence (point & period), Attack rate, Disability-Adjusted Life Years (DALYs).'],
                ['Frequency per Person', 'Occurs only ONCE per individual.', 'May occur repeatedly (multiple episodes/diseases) in the same individual.'],
                ['Public Health Utility', 'Measures fatal diseases reliably, but misses non-fatal chronic burden (e.g., arthritis, depression, cataract).', 'Measures true total disease burden and healthcare service demand in the community.'],
              ],
            },
          },
          {
            heading: '(b) Contact Infection vs. Droplet Infection (5 Marks)',
            table: {
              headers: ['Feature', 'Contact Infection', 'Droplet Infection'],
              rows: [
                ['Mode of Spread', 'Direct skin-to-skin / mucosal touch (kissing, sexual intercourse) or indirect contact via contaminated fomites.', 'Direct projection of infectious respiratory droplets (>5–10 μm) sprayed during coughing, sneezing, speaking, or singing.'],
                ['Transmission Distance', 'Physical touch (direct) or shared objects (indirect).', 'Short-range spray within ~1 metre (30–60 cm) onto host conjunctiva, nasal, or oral mucosa.'],
                ['Examples', 'STDs (Syphilis, Gonorrhoea, HIV), Scabies, Trachoma, Ringworm, Leprosy (prolonged contact).', 'Pulmonary TB, Influenza, Measles, Diphtheria, Pertussis, COVID-19, Meningococcal meningitis.'],
                ['Primary Prevention', 'Hand hygiene, safe sex/condoms, avoiding shared towels/fomites, treating lesions.', 'Cough etiquette, masks, physical distancing (>1 m), good indoor ventilation, vaccines.'],
              ],
            },
          },
          {
            heading: '(c) Communicable vs. Non-Communicable Diseases (5 Marks)',
            table: {
              headers: ['Feature', 'Communicable Diseases', 'Non-Communicable Diseases (NCDs)'],
              rows: [
                ['Causation', 'Specific biological infectious agent (bacteria, virus, parasite, fungus).', 'Multifactorial ("Web of Causation") — genetics, lifestyle, diet, tobacco, obesity, environment; no microbial agent.'],
                ['Transmissibility', 'Transmissible from person/animal/vector to susceptible host.', 'Non-transmissible from person to person.'],
                ['Onset & Course', 'Usually acute onset, short incubation period (exceptions: TB, leprosy, HIV), often curable.', 'Insidious onset, long latent period (years), chronic/lifelong progressive course requiring long-term management.'],
                ['Examples', 'Malaria, TB, Cholera, Measles, Dengue, Typhoid, HIV.', 'Hypertension, Diabetes Mellitus, Coronary Heart Disease, Stroke, Cancer, COPD.'],
              ],
            },
          },
          {
            heading: '(d) Water-Borne vs. Vector-Borne Diseases (5 Marks)',
            table: {
              headers: ['Feature', 'Water-Borne Diseases', 'Vector-Borne Diseases'],
              rows: [
                ['Transmission Route', 'Ingestion of drinking water contaminated by faeces/pathogens or toxic chemicals.', 'Bite or mechanical transfer by an arthropod vector (mosquito, sandfly, flea, tick, louse).'],
                ['Role of Water', 'Direct vehicle carrying pathogen into the GI tract.', 'Acts as breeding habitat for aquatic vector larvae (e.g., Anopheles, Aedes, Culex), not ingested directly.'],
                ['Examples', 'Cholera, Typhoid, Hepatitis A & E, Amoebiasis, Giardiasis, Polio, Rotavirus.', 'Malaria (Anopheles), Dengue/Chikungunya (Aedes), JE/Filariasis (Culex), Kala-azar (Sandfly), Plague (Rat flea).'],
                ['Primary Control', 'Safe water filtration & chlorination, sanitary latrines, handwashing.', 'Integrated Vector Management (source reduction, larvicides, IRS/LLINs, fogging) & early case treatment.'],
              ],
            },
          },
        ],
      },
      {
        number: 5,
        question: 'Family planning and type of Contraceptive Methods ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Health Benefits of Family Planning',
            paragraphs: [
              'Family Planning (WHO) is a voluntary, responsible way of thinking and living adopted by individuals and couples to avoid unwanted births, achieve wanted births, space pregnancies (≥3 years), and regulate family size to promote maternal, child, and family welfare.',
            ],
            bullets: [
              'Health Impact: Prevents high-risk pregnancies (too young <18 yrs, too old >35 yrs, too many >3, too close <2 yrs), dramatically lowering MMR, IMR, unsafe abortions, and maternal anaemia.',
            ],
          },
          {
            heading: '2. Classification & Details of Contraceptive Methods',
            table: {
              headers: ['Type', 'Specific Methods', 'Mechanism, Efficacy & Key Notes'],
              rows: [
                [
                  'I. Spacing — Barrier Methods',
                  'Male Condom (Nirodh), Female Condom, Diaphragm, Vaginal Sponge, Spermicides.',
                  'Physical/chemical barrier blocking sperm entry. Condoms uniquely provide dual protection against pregnancy AND STIs/HIV.',
                ],
                [
                  'II. Spacing — Intra-Uterine Devices (IUCDs)',
                  'CuT-380A (10 yrs), CuT-375 (5 yrs), LNG-IUS / Mirena (5–8 yrs).',
                  'Sterile foreign-body & copper-ion spermicidal effect (LNG thickens cervical mucus & thins endometrium). Highly effective (>99%), reversible, ideal for interval or postpartum (PPIUCD) spacing.',
                ],
                [
                  'III. Spacing — Hormonal Methods',
                  'Combined OCP (Mala-N), Progestogen-Only Pill (POP), Injectable DMPA (Antara — 3-monthly), Subdermal Implants, Emergency Pill (LNG 1.5 mg).',
                  'Inhibits ovulation (LH surge), thickens cervical mucus. Combined OCPs also regulate cycles & reduce ovarian/endometrial cancer risk; contraindicated in thromboembolism, liver disease, smokers >35 yrs.',
                ],
                [
                  'IV. Non-Steroidal Oral Pill',
                  'Centchroman / Ormeloxifene (Chhaya — developed by CDRI Lucknow).',
                  'SERM taken twice weekly for 3 months, then once weekly. Safe in lactating women, hormone-free, free under Indian Govt. programme.',
                ],
                [
                  'V. Natural / Behavioural',
                  'Safe period (rhythm), BBT, Cervical mucus, Coitus interruptus, Lactational Amenorrhoea Method (LAM).',
                  'No devices/hormones; higher failure rate except LAM (98% effective in first 6 months if exclusive breastfeeding + amenorrhoeic).',
                ],
                [
                  'VI. Terminal (Permanent) Methods',
                  'Male: No-Scalpel Vasectomy (NSV). Female: Minilap Tubectomy & Laparoscopic Sterilization.',
                  'Permanent surgical occlusion of vas deferens or fallopian tubes. NSV is safer, faster, cheaper than tubectomy (needs 3-month backup).',
                ],
              ],
            },
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2012_R681_VERBATIM,
};

/* ============================================================================
 * 11. R-495 — B.H.M.S. (Fourth Prof.) Examination, 2011 (INCOMPLETE: Page 1 of 2 Only)
 *     Source: Uploaded PDF Page 4
 * ========================================================================== */

export const SPM_2011_R495_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2011-r495',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2011,
  examSession: '2011 (Session Not Specified)',
  examType: 'Not Specified',
  paperNumber: 'R-495 (Page 1 of 2 Only)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'S.P.M. — B.H.M.S. (Fourth Prof.) Examination, 2011 (R-495 — Page 1 of 2 Only)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 4 · Header prints "[ Total Pages : 2 ]" with "P.T.O." at bottom, but Page 2 is missing from the uploaded PDF. Questions 1–3 extracted verbatim.',
  incompleteNotice:
    'Needs Verification — Incomplete Upload (Page 1 of 2 Only): The original paper prints "[ Total Pages : 2 ]" and "P.T.O." after Q.3. Page 2 (expected Q.4 and Q.5) is not included in the uploaded PDF and has not been assumed.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2011_R495_VERBATIM = `R-495                                                          [ Total Pages : 2 ]
B.H.M.S. (Fourth Prof.) Examination, 2011
S.P.M.
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. Write in detail about epidemiology, aim, mode of transmission, measurement and epidemiology of Malaria.                                                               (20)

2. Describe Immunization, Host defences, Immunizing agent and write about national Immunization schedule.                                                              (20)

3. Describe in short of following :                                            (10 + 10 = 20)
   (i) Occupational diseases & legislation.
   (ii) Problem and Solution of Excreta disposal in India.

                                                               [ P.T.O. ]
[NEEDS VERIFICATION: Page 2 containing Q.4 and Q.5 is missing from the uploaded PDF.]`;

export const SPM_2011_R495_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2011_R495_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 4 (Page 1 of 2 Only · Page 2 Missing)',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, 2011',
    subjectCodeLine: 'Paper Code: R-495 · [ Total Pages : 2 ]',
    paperNameLine: 'S.P.M.',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Maximum Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks. (Only Page 1 — Q.1 to Q.3 — present in PDF.)',
  },
  originalPageImages: [],
  sectionA: {
    heading: 'Objective / MCQ Section',
    subheading: 'No MCQs in this paper',
    instruction: 'Only Page 1 (subjective Q.1–Q.3) was present in the uploaded PDF.',
    questions: [],
  },
  sectionB: {
    heading: 'Section B',
    subheading: '',
    instruction: '',
    questions: [],
  },
  sectionC: {
    heading: 'Available Paper Questions — Page 1 of 2 (Original Sequence)',
    subheading: 'Subjective Questions Q.1–Q.3 Extracted (Page 2 Missing — Needs Verification)',
    instruction: 'Original paper states 5 equal-mark questions (20 marks each); Q.1–Q.3 extracted verbatim from Page 1.',
    questions: [
      {
        number: 1,
        question:
          'Write in detail about epidemiology, aim, mode of transmission, measurement and epidemiology of Malaria.',
        marks: 20,
        questionType: 'long_answer',
        editorialNote:
          'Printed verbatim with "epidemiology" repeated in the original question stem; model answer comprehensively covers epidemiology, transmission, malariometric measurement indices, and control/elimination aims.',
        answerSections: [
          {
            heading: '1. Epidemiology of Malaria (Agent, Host & Environment)',
            bullets: [
              'Agent: Protozoan parasite Plasmodium — 4 human species (+ P. knowlesi): P. vivax (most common in India, benign tertian, hypnozoites cause relapse), P. falciparum (malignant tertian, cerebral malaria, blackwater fever, drug resistance — major killer), P. malariae (quartan), P. ovale.',
              'Host Factors: Affects all ages (pregnant women and children <5 yrs at highest risk of severe anaemia/cerebral malaria). Genetic resistance: Sickle-cell trait (HbAS protects against severe P. falciparum), Duffy-negative RBCs (resistant to P. vivax), G6PD deficiency.',
              'Environmental & Vector Factors: Female Anopheles mosquitoes — A. culicifacies (rural plains), A. stephensi (urban overhead tanks), A. fluviatilis (foothills/streams), A. minimus & A. dirus (North-East forests). Optimal breeding: temperature 20–30°C, relative humidity ≥60%, monsoon/post-monsoon rainfall.',
            ],
          },
          {
            heading: '2. Modes of Transmission & Incubation Period',
            bullets: [
              '1. Vector Transmission (Principal): Bite of infective female Anopheles mosquito inoculating sporozoites from salivary glands (Extrinsic Incubation Period in mosquito: 10–20 days; Intrinsic Incubation Period in man: P. falciparum 12 days, P. vivax 14 days, P. malariae 28 days).',
              '2. Direct Transmission (Trophozoite-induced — no liver exo-erythrocytic stage/no relapse): Infected blood transfusion, contaminated needles/syringes (IDUs).',
              '3. Congenital (Vertical) Malaria: Rare transplacental transmission from infected mother to newborn.',
            ],
          },
          {
            heading: '3. Measurement of Malaria (Malariometric & Epidemiological Indices)',
            table: {
              headers: ['Parameter / Index', 'Formula / Definition & Significance'],
              rows: [
                ['Annual Parasite Incidence (API)', '(Confirmed malaria cases in a year ÷ Population under surveillance) × 1,000. Most important operational indicator under NVBDCP (API ≥2 defines high-risk area for IRS/LLINs).'],
                ['Annual Blood Examination Rate (ABER)', '(Total blood slides examined in a year ÷ Total population) × 100. Indicator of surveillance efficiency (target ≥10% per year).'],
                ['Slide Positivity Rate (SPR)', '(Positive slides ÷ Total slides examined) × 100. Measures malaria trend independent of surveillance coverage.'],
                ['Slide Falciparum Rate (SFR)', '(P. falciparum positive slides ÷ Total slides examined) × 100. Assesses severe/resistant malaria burden.'],
                ['Pre-Eradication Indices', 'Spleen Rate (% children 2–10 yrs with enlarged spleen — endemicity classification: Hypo <10%, Meso 11–50%, Hyper 51–75%, Holo >75%), Infant Parasite Rate (most sensitive index of recent transmission).'],
              ],
            },
          },
          {
            heading: '4. Aim & Strategy of Malaria Control / Elimination (NVBDCP — National Framework 2016–2030)',
            bullets: [
              'Aim: Eliminate malaria (zero indigenous cases) across India by 2030 and prevent re-establishment of transmission.',
              'Core Interventions: (1) Early Diagnosis & Complete Treatment (EDCT): Bivalent Rapid Diagnostic Test (RDT) / peripheral blood smear; P. vivax = Chloroquine (3 days) + Primaquine (0.25 mg/kg × 14 days for radical cure); P. falciparum = ACT (Artesunate + Sulfadoxine-Pyrimethamine, or Artemether-Lumefantrine in North-East) + single-dose Primaquine (0.75 mg/kg) on Day 2 as gametocytocidal; (2) Integrated Vector Management: LLINs (Long-Lasting Insecticidal Nets), Indoor Residual Spraying (IRS), larviciding/Gambusia fish; (3) Surveillance & chemoprophylaxis for travellers.',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          'Describe Immunization, Host defences, Immunizing agent and write about national Immunization schedule.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Immunization',
            paragraphs: [
              'Immunization is the process by which a person is made immune or resistant to an infectious disease, typically by the administration of a vaccine or immunoglobulin, stimulating the body’s immune system to protect the individual against subsequent infection or disease (WHO).',
            ],
          },
          {
            heading: '2. Host Defences (Mechanisms of Immunity)',
            bullets: [
              '1. Non-Specific (Innate) Host Defences: Physical & chemical barriers (intact skin, respiratory mucociliary escalator, gastric HCl, lysozyme in tears/saliva), cellular defences (neutrophils, macrophages, NK cells), complement cascade, interferons, and normal commensal flora.',
              '2. Specific (Adaptive) Host Defences: (a) Active Immunity — host produces its own antibodies & memory cells following clinical/subclinical infection (natural) or vaccination (artificial); slow onset but long-lasting; (b) Passive Immunity — preformed antibodies transferred via placenta/breastmilk (natural IgG/IgA) or antisera/immunoglobulins (artificial); immediate protection but short-lived (weeks to months); (c) Humoral (B-cell antibodies — IgG, IgM, IgA, IgE, IgD) vs. Cell-Mediated Immunity (T-lymphocytes — crucial against intracellular pathogens like TB, viruses, fungi).',
              '3. Herd Immunity: Collective resistance of a community when a critical threshold of individuals is immunized, breaking transmission chains and protecting even unvaccinated vulnerable persons.',
            ],
          },
          {
            heading: '3. Classification of Immunizing Agents',
            table: {
              headers: ['Class', 'Examples', 'Key Characteristics'],
              rows: [
                ['1. Live Attenuated Vaccines', 'BCG, OPV (Sabin), Measles/MR/MMR, Yellow Fever 17D, Rotavirus, JE (SA 14-14-2), Varicella.', 'Multiply in host, induce strong lifelong humoral + cellular immunity (often 1–2 doses); heat-sensitive (strict cold chain); contraindicated in severe immunodeficiency & pregnancy.'],
                ['2. Inactivated (Killed) Vaccines', 'IPV (Salk), Rabies, Hepatitis A, Pertussis (whole cell), Cholera, Covaxin.', 'Safe in immunocompromised/pregnant; require multiple primary doses + boosters; induce chiefly humoral immunity.'],
                ['3. Subunit / Recombinant / Polysaccharide', 'Hepatitis B (rDNA), Acellular Pertussis, PCV (conjugate), HPV, Hib.', 'Highly purified antigenic fragments; minimal reactogenicity.'],
                ['4. Toxoids', 'Diphtheria toxoid (D), Tetanus toxoid (T / Td).', 'Detoxified bacterial exotoxins retaining immunogenicity; stimulate neutralizing antitoxins.'],
                ['5. Immunoglobulins & Antisera (Passive)', 'Human Normal Ig, Specific Ig (HRIG, TIG, HBIG), Equine antisera (ADS, ATS, ASV).', 'Immediate temporary protection for post-exposure prophylaxis (rabies, tetanus, Hep B, diphtheria).'],
              ],
            },
          },
          {
            heading: '4. National Immunization Schedule (NIS — India, UIP)',
            table: {
              headers: ['Target Age / Group', 'Vaccines Given', 'Dose, Route & Site'],
              rows: [
                ['Pregnant Women', 'Td-1, Td-2 (4 wks later) or Td-Booster', '0.5 mL, IM — Upper arm'],
                ['At Birth', 'BCG; OPV-0; Hepatitis B (Birth dose within 24 hrs)', 'BCG: 0.05/0.1 mL ID left upper arm; OPV: 2 drops oral; HepB: 0.5 mL IM anterolateral thigh'],
                ['6, 10 & 14 Weeks', 'OPV-1,2,3; Pentavalent-1,2,3; Rotavirus-1,2,3; fIPV (6 & 14 wks); PCV (6 & 14 wks)', 'Penta/PCV: 0.5 mL IM thigh; fIPV: 0.1 mL ID right upper arm; OPV/RVV: Oral'],
                ['9–12 Months', 'MR-1; JE-1 (endemic districts); PCV-Booster; Vitamin A (1st dose — 1 lakh IU)', 'MR/JE: 0.5 mL SC upper arm; Vit A: Oral'],
                ['16–24 Months', 'DPT Booster-1; OPV Booster; MR-2; JE-2; Vitamin A (2nd dose — 2 lakh IU, q6mo till 5 yrs)', 'DPT: 0.5 mL IM thigh; MR/JE: SC upper arm'],
                ['5–6, 10 & 16 Years', 'DPT Booster-2 (5–6 yrs); Td at 10 yrs & Td at 16 yrs', '0.5 mL, IM — Upper arm'],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'Describe in short of following :',
        subLines: [
          '(i) Occupational diseases & legislation. (10)',
          '(ii) Problem and Solution of Excreta disposal in India. (10)',
        ],
        marks: 20,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '(i) Occupational Diseases & Legislation in India (10 Marks)',
            bullets: [
              'Classification of Occupational Diseases (by Agent — Park’s PSM): (1) Physical Agents: Heat exhaustion/cataract, frostbite, Caisson disease (decompression sickness), Noise-induced hearing loss, Radiation leukaemia, Miner’s nystagmus; (2) Chemical Agents: Pneumoconioses — Silicosis (quarries/mining), Anthracosis (coal), Asbestosis (mesothelioma), Byssinosis (cotton dust), Bagassosis (sugarcane), Farmer’s lung (mouldy hay); Heavy metal poisoning — Lead (plumbism), Mercury, Arsenic, Chromium; Occupational cancers (bladder — aniline dyes, skin — tar, lung — asbestos/arsenic); (3) Biological Agents: Anthrax, Brucellosis, Leptospirosis, Tetanus, HBV/HIV in healthcare workers; (4) Psychosocial & Ergonomic: Burnout, carpal tunnel syndrome, low back pain.',
              'Preventive Measures: Medical (pre-placement & periodic exams, notification, health supervision), Engineering (substitution, enclosure, local exhaust ventilation, wet drilling, PPE), and Legislative.',
              'Key Occupational Legislation in India: (1) The Factories Act, 1948 (applicable to factories with ≥10 workers with power / ≥20 without power; mandates health, ventilation, 500 cu.ft/worker space, safety fencing, crèches if ≥30 women, welfare officer if ≥500 workers, max 48 hrs/week, ban on employment of children <14 yrs, compulsory notification of 29 occupational diseases); (2) Employees’ State Insurance (ESI) Act, 1948 (medical, sickness, maternity, disablement & dependants’ benefits); (3) Mines Act, 1952; (4) Employees’ Compensation Act, 1923; (5) Maternity Benefit Act, 1961 (26 weeks paid leave); (6) Occupational Safety, Health and Working Conditions (OSH) Code, 2020 (consolidating 13 central labour laws).',
            ],
          },
          {
            heading: '(ii) Problem and Solution of Excreta Disposal in India (10 Marks)',
            bullets: [
              'Magnitude & Health Problem: Improper excreta disposal and open defecation historically contaminated soil, surface/groundwater, and food via the "5 Fs" (Faeces → Fluids, Fingers, Flies, Fields, Food → New Host), driving massive burden of cholera, typhoid, viral hepatitis A/E, polio, hookworm anaemia, ascariasis, and childhood stunting/diarrhoea.',
              'Barriers in India: Lack of water supply in rural/arid areas, poverty, high groundwater table/flood-prone zones, urban slum overcrowding, and socio-cultural habits preferring open fields.',
              'Sanitation Barrier Concept: Placing a sanitary latrine and safe disposal pit breaks the faeco-oral transmission chain completely.',
              'Appropriate Solutions — Rural India: (1) RCA (Research-Cum-Action) Water-Seal Pour-Flush Latrine (squatting plate + trap with 2 cm water seal blocking flies/odour + connecting pipe + twin leaching pits used alternately — WHO/India rural standard); (2) Sulabh Shauchalaya (twin-pit pour-flush household & community complexes); (3) Septic Tank (water-tight underground anaerobic digestion tank + soakage pit for individual houses/schools without sewers); (4) Bore-hole / Dug-well / VIP (Ventilated Improved Pit) latrines for camps/remote zones.',
              'Appropriate Solutions — Urban India & National Programme: Underground water-carriage Sewerage System connected to modern Sewage Treatment Plants (STPs) + Faecal Sludge & Septage Management (FSSM). National Mission: Swachh Bharat Mission (Gramin & Urban, launched 2nd Oct 2014; Phase II ODF-Plus) achieved massive latrine construction, behaviour change (IEC), and solid/liquid waste management.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2011_R495_VERBATIM,
};

/* ============================================================================
 * 12. R-378 — B.H.M.S. (Fourth Prof.) Examination, 2010 (NEW COURSE)
 *     Source: Uploaded PDF Page 5
 * ========================================================================== */

export const SPM_2010_R378_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2010-r378',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2010,
  examSession: '2010 (Session Not Specified)',
  examType: 'Not Specified',
  paperNumber: 'R-378 (New Course)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'S.P.M. (New Course) — B.H.M.S. (Fourth Prof.) Examination, 2010 (R-378)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 5 · New Course · Time: Three Hours · Max. Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). Minor faded print on Q.1, Q.3(d), and Q.5(b) transparently flagged as Needs Verification.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2010_R378_VERBATIM = `R-378
B.H.M.S. (Fourth Prof.) Examination, 2010
S.P.M.
(NEW COURSE)
Time : Three Hours ]                                           [ Max. Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. If you are appointed [m]edical officer in a fair [de]scribe your duties in detail.   [Marks faded; 20 by Note]

2. What is Tuberculosis? Write sign, symptoms, pathogenesis, complication and its preventive measure.   [Marks faded; 20 by Note]

3. Write short notes on:-                                                      (5×4)
   (a) Case Load
   (b) Opportunistic Infections
   (c) H.I.V.
   (d) L.P.                                                    [Needs Verification: abbreviation printed as "L.P."]

4. Make the list of vector borne diseases. Describe in detail at least one.    [Marks faded; 20 by Note]

5. Notes on the following:-                                                    [Marks faded; 20 by Note]
   (a) Balanced Diet
   (b) Daily requirem[ent] of a pregnant lady & [lact]ating moth[er]  [Needs Verification: faded/clipped right margin]
   (c) H1N1 Virus
   (d) Pernicious Anaemia
   (e) R.N.T.C.P.`;

export const SPM_2010_R378_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2010_R378_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 5',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, 2010',
    subjectCodeLine: 'Paper Code: R-378 · NEW COURSE',
    paperNameLine: 'S.P.M.',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Max. Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks.',
  },
  originalPageImages: [],
  sectionA: {
    heading: 'Objective / MCQ Section',
    subheading: 'No MCQs in this paper',
    instruction: 'This examination paper consists entirely of subjective questions (Q.1–Q.5).',
    questions: [],
  },
  sectionB: {
    heading: 'Section B',
    subheading: '',
    instruction: '',
    questions: [],
  },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks (20 marks each).',
    questions: [
      {
        number: 1,
        question:
          'If you are appointed [m]edical officer in a fair [de]scribe your duties in detail.',
        marks: 20,
        questionType: 'long_answer',
        needsVerificationNote:
          'Faded left/inner letters on scan in "[m]edical" and "[de]scribe", and right-margin mark column is faded (20 marks inferred directly from the paper header note "All questions carry equal marks" for 5 questions / 100 marks).',
        answerSections: [
          {
            heading: '1. Public Health Risks of Fairs & Festivals (Mass Gatherings)',
            paragraphs: [
              'Large Indian religious fairs and melas (e.g., Kumbh Mela, Magh Mela, Urs, Rath Yatra) concentrate lakhs of pilgrims in temporary camps, creating acute risks of water-borne outbreaks (cholera, typhoid, hepatitis A/E, gastroenteritis), respiratory droplet outbreaks, food poisoning, vector breeding, stampedes, heat/cold stress, and drowning. The Medical Officer (Mela Health Officer) leads comprehensive preventive, sanitary, and emergency medical arrangements.',
            ],
          },
          {
            heading: '2. Detailed Duties of the Medical Officer at a Fair',
            bullets: [
              '1. Pre-Fair Site Selection & Planning: Inspect site topography (well-drained elevated land, away from marshy swamps), divide fairgrounds into sanitary sectors with designated housing, food stalls, latrines (downwind & ≥15 m away from water sources), bathing ghats, and medical posts.',
              '2. Safe Drinking Water Supply (Top Priority): Ensure adequate piped/tanker water (~20–40 L/person/day) with mandatory super-chlorination (free residual chlorine ≥0.5–1.0 mg/L at delivery points checked daily by Orthotolidine test); prevent bathing/washing near drinking water taps.',
              '3. Sanitary Excreta & Refuse Disposal: Construct trench latrines / mobile bio-toilets / Sulabh complexes (at least 1 seat per 50–100 persons, separate for men & women), disinfect regularly with lime/bleaching powder, deploy sanitation workers, place covered dustbins every 50 m, and arrange daily refuse collection for burial/controlled tipping.',
              '4. Food Hygiene & Licensing: Inspect all temporary food stalls, sweet shops, and milk vendors; mandate fly-proof glass showcases, clean utensils, covered food, safe water for cooking, medical screening of food handlers (rule out typhoid/skin sepsis), and seize/destroy stale or adulterated food.',
              '5. Communicable Disease Surveillance & Isolation: Establish temporary Infectious Disease Isolation Hospital/ward (for suspected cholera/acute watery diarrhoea/measles); maintain 24×7 syndromic surveillance (IDSP reporting), oral rehydration corners (ORS depots), and rapid outbreak investigation team.',
              '6. Vector & Fly Control: Pre-fair anti-larval spraying, thermal fogging, larviciding stagnant pools, and anti-fly insecticides around kitchens and latrines.',
              '7. Emergency Medical & Disaster Preparedness: Set up first-aid posts, 24×7 ambulance & referral links to district hospitals, emergency drugs/IV fluids/antivenom/splints, crowd-stampede triage protocols, and health education announcements (PA system, posters on handwashing, safe water, and ORS).',
              '8. Post-Fair Sanitation: Supervise closing cleanup, filling/disinfection of trench latrines, incineration/burial of leftover refuse, and submit an epidemiological report to District Health Authorities.',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          'What is Tuberculosis? Write sign, symptoms, pathogenesis, complication and its preventive measure.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Causative Agent',
            paragraphs: [
              'Tuberculosis (TB) is a chronic, specific infectious granulomatous disease caused primarily by Mycobacterium tuberculosis (acid-fast, aerobic, non-motile, non-sporing bacillus; occasionally M. bovis), affecting chiefly the lungs (Pulmonary TB — ~80–85%) and also any other organ (Extrapulmonary TB — lymph nodes, pleura, meninges, spine/bones, abdomen, genitourinary tract).',
            ],
          },
          {
            heading: '2. Pathogenesis of Tuberculosis',
            bullets: [
              '1. Inhalation & Primary Infection: Droplet nuclei (1–5 μm) coughed by an open smear-positive pulmonary TB patient reach alveoli and are phagocytosed by alveolar macrophages, where bacilli survive by inhibiting phagolysosome fusion.',
              '2. Primary Complex (Ghon Complex): Within 2–8 weeks, T-cell mediated immunity (Th1/IFN-γ) activates macrophages forming caseating epithelioid cell granulomas (tubercles with Langhans giant cells). Primary subpleural parenchymal lesion (Ghon focus) + draining hilar lymphadenitis = Primary Complex. In ~90% immunocompetent hosts, it heals by fibrosis/calcification (latent TB).',
              '3. Post-Primary (Secondary / Adult) TB: Occurs via endogenous reactivation of dormant bacilli (triggered by malnutrition, HIV, diabetes, silicosis, steroids) or exogenous reinfection. Involves lung apices (high O₂ tension) with extensive caseous necrosis, liquefaction, and cavitation → bronchus erosion → open infectious case.',
            ],
          },
          {
            heading: '3. Signs & Symptoms',
            bullets: [
              'Pulmonary TB Symptoms (Presumptive TB Criteria): Persistent cough ≥2 weeks (dry initially, later mucopurulent sputum), haemoptysis (blood-streaked sputum), evening rise of low-grade fever, drenching night sweats, anorexia, significant unexplained weight loss, fatigue, and pleuritic chest pain.',
              'Clinical Signs: Pallor, emaciation, clubbing (chronic/bronchiectasis), cervical/supraclavicular lymphadenopathy, apical dullness on percussion, bronchial breathing, and post-tussive crepitations on auscultation.',
              'Extrapulmonary Presentations: Matted cold cervical lymph nodes (scrofula), pleural effusion, TB meningitis (neck stiffness, cranial nerve palsies), Pott’s spine (gibbus, paraplegia).',
            ],
          },
          {
            heading: '4. Complications of Tuberculosis',
            bullets: [
              'Pulmonary: Massive haemoptysis (Rasmussen’s aneurysm rupture), spontaneous pneumothorax, pleural effusion/empyema, fibrothorax, bronchiectasis, aspergilloma (fungus ball in healed cavity), cor pulmonale, respiratory failure.',
              'Disseminated & Systemic: Miliary TB, TB meningitis/hydrocephalus, secondary amyloidosis, adrenal insufficiency (Addison’s disease), and Multidrug-Resistant (MDR/XDR) TB.',
            ],
          },
          {
            heading: '5. Preventive & Control Measures (NTEP / RNTCP)',
            bullets: [
              '1. Early Case Detection & Complete Cure (Most Effective Prevention): Sputum AFB microscopy & rapid CBNAAT/TrueNat testing; uninterrupted 6-month daily FDC regimen (2HRZE + 4HRE) converts infectious cases non-infectious within ~2 weeks.',
              '2. BCG Vaccination: 0.05–0.1 mL intradermal at birth under UIP (protects infants against severe miliary TB & TB meningitis).',
              '3. TB Preventive Therapy (TPT / Chemoprophylaxis): Isoniazid (6H) or Rifapentine + Isoniazid (3HP) for household child/adult contacts and PLHIV after ruling out active TB.',
              '4. Infection Control & Socio-Economic Measures: Cough etiquette, masks, natural cross-ventilation & sunlight (UV kills bacilli), pasteurization of milk (M. bovis), Nikshay Poshan Yojana nutrition support (₹1,000/month), and screening diabetics/HIV patients.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'Write short notes on:-',
        subLines: [
          '(a) Case Load',
          '(b) Opportunistic Infections',
          '(c) H.I.V.',
          '(d) L.P.',
        ],
        marks: 20,
        questionType: 'short_note',
        needsVerificationNote:
          'Sub-question 3(d) prints the abbreviation "L.P." without expansion on the original paper (ambiguous — in BHMS SPM exams this most commonly refers to Leprosy Programme [NLEP] or Lumbar Puncture / Lipoprotein). Model answer transparently covers NLEP (Leprosy Programme) with brief reference to Lumbar Puncture so students are completely protected.',
        answerSections: [
          {
            heading: '(a) Case Load (5 Marks)',
            bullets: [
              'Definition: In epidemiology and public health administration, Case Load refers to the total number of active disease cases (existing + newly diagnosed cases requiring clinical care, follow-up, or surveillance) managed by a health facility, healthcare worker, or disease control programme within a defined area and time period.',
              'Epidemiological Importance: Determines drug supply forecasting (e.g., MDT packs under NLEP, FDC kits under NTEP, ART regimens under NACP), bed/staff allocation, referral burden, and programme evaluation (e.g., declining leprosy/malaria caseload tracks elimination progress).',
            ],
          },
          {
            heading: '(b) Opportunistic Infections (5 Marks)',
            bullets: [
              'Definition: Infections caused by normally harmless commensal or low-virulence pathogens that rarely cause disease in immunocompetent hosts, but produce severe, life-threatening illness when host immunity is impaired (e.g., HIV/AIDS, chemotherapy, organ transplant, uncontrolled diabetes, severe malnutrition).',
              'Major Opportunistic Infections in HIV/AIDS (by CD4 Threshold): (1) Any CD4: Tuberculosis (most common OI & killer in Indian PLHIV), Herpes Zoster, Bacterial pneumonia; (2) CD4 <200: Pneumocystis jirovecii pneumonia (PCP), Oral/oesophageal Candidiasis (thrush); (3) CD4 <100: Cerebral Toxoplasmosis, Cryptococcal meningitis, Cryptosporidiosis diarrhoea; (4) CD4 <50: Cytomegalovirus (CMV) retinitis, Mycobacterium avium complex (MAC).',
              'Prevention: Early ART initiation (restores CD4 count), Cotrimoxazole Preventive Therapy (CPT), TB Preventive Therapy (TPT), safe boiled water, and hygiene.',
            ],
          },
          {
            heading: '(c) H.I.V. — Human Immunodeficiency Virus (5 Marks)',
            bullets: [
              'Virology: Enveloped RNA retrovirus (Lentivirus) containing reverse transcriptase; two types — HIV-1 (predominant worldwide & in India) and HIV-2 (less virulent, chiefly West Africa).',
              'Transmission: Unprotected sexual intercourse, contaminated blood/products, shared infected needles, and vertical mother-to-child transmission (pregnancy, delivery, breastfeeding).',
              'Natural History: Acute seroconversion illness (2–6 wks) → Clinical latency/asymptomatic phase (5–10 yrs) → Persistent Generalized Lymphadenopathy (PGL) → AIDS (CD4 <200/mm³ + OIs/malignancies).',
              'Diagnosis & National Control: 3-test ELISA/Rapid testing at ICTCs, CD4 & viral load monitoring; universal free lifelong ART (TLD regimen) under NACO / NACP Phase V; condom promotion, PPTCT, blood safety, and post-exposure prophylaxis (PEP within 72 hrs).',
            ],
          },
          {
            heading: '(d) L.P. [Needs Verification — Printed Without Expansion] (5 Marks)',
            paragraphs: [
              'Note: The original paper prints only "L.P." In Fourth BHMS Community Medicine (SPM) papers, "L.P." typically refers to the Leprosy Programme (National Leprosy Eradication Programme — NLEP); in clinical/public health contexts it can also denote Lumbar Puncture (CSF diagnosis in meningitis/JE) or Levels of Prevention. Both primary community-medicine interpretations are concisely covered:',
            ],
            bullets: [
              '1. National Leprosy Eradication Programme (NLEP / Leprosy Programme): Launched as NLCP (1955), upgraded to NLEP (1983) introducing free WHO Multi-Drug Therapy (MDT — Rifampicin, Clofazimine, Dapsone). Key milestones: India achieved national elimination (<1 case/10,000) in Dec 2005. Current strategies: Active Leprosy Case Detection Campaigns (LCDC), Single-Dose Rifampicin (SDR) post-exposure prophylaxis for contacts, Disability Prevention & Medical Rehabilitation (DPMR), and zero-stigma community awareness.',
              '2. Lumbar Puncture (Clinical Public Health Context): Diagnostic tap in L3–L4 / L4–L5 interspace to collect CSF for confirming Meningococcal meningitis, Tuberculous meningitis (cobweb coagulum, high lymphocytes/protein, low glucose), or Japanese Encephalitis (IgM ELISA in CSF) during acute encephalitis/meningitis outbreaks.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Make the list of vector borne diseases. Describe in detail at least one.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Comprehensive List of Vector-Borne Diseases (by Arthropod Vector)',
            table: {
              headers: ['Vector', 'Diseases Transmitted'],
              rows: [
                ['Anopheles mosquito', 'Malaria, Bancroftian Filariasis (rural/occasionally).'],
                ['Aedes mosquito (A. aegypti / albopictus)', 'Dengue & DHF, Chikungunya, Yellow Fever, Zika virus, Rift Valley Fever.'],
                ['Culex mosquito (C. quinquefasciatus / tritaeniorhynchus)', 'Lymphatic Filariasis (Wuchereria bancrofti), Japanese Encephalitis, West Nile Fever.'],
                ['Mansonia mosquito', 'Brugian (Malayan) Filariasis (Brugia malayi).'],
                ['Sandfly (Phlebotomus argentipes)', 'Kala-azar (Visceral Leishmaniasis), Oriental Sore (Cutaneous Leishmaniasis), Sandfly Fever.'],
                ['Rat Flea (Xenopsylla cheopis)', 'Bubonic Plague, Endemic (Murine) Typhus, Hymenolepis diminuta.'],
                ['Housefly (Musca domestica — mechanical)', 'Typhoid, Cholera, Dysentery, Diarrhoea, Polio, Trachoma, Amoebiasis.'],
                ['Louse / Ticks / Mites', 'Body louse: Epidemic typhus, Relapsing fever, Trench fever. Hard ticks: Kyasanur Forest Disease (KFD — India), Tick typhus. Trombiculid mite: Scrub Typhus.'],
              ],
            },
          },
          {
            heading: '2. Detailed Description of One Major Vector-Borne Disease: LYMPHATIC FILARIASIS',
            bullets: [
              'Causative Agent: Nematode parasites — Wuchereria bancrofti (~98–99% of Indian cases), Brugia malayi (Kerala, Odisha, Assam), and Brugia timori. Adult worms live in human lymphatics (5–10 yrs); microfilariae (Mf) circulate in peripheral blood exhibiting nocturnal periodicity (peak 10 PM – 2 AM).',
              'Vector & Transmission: Culex quinquefasciatus (breeds in dirty polluted drains, cesspools, septic tanks) for W. bancrofti; Mansonia (breeds on aquatic Pistia/water-hyacinth plants) for B. malayi. Cyclo-developmental transmission (L1 → L3 infective larva in mosquito over 10–14 days; enters skin puncture wound when mosquito bites).',
              'Clinical Manifestations: (1) Asymptomatic microfilaraemia; (2) Acute Adenolymphangitis (ADL): recurrent fever with chills, painful inflamed lymph nodes & retrograde lymphangitis, funiculitis/epididymo-orchitis; (3) Chronic Obstructive Stage (after 10–15 yrs): Hydrocele (commonest in men), lymphoedema/elephantiasis of legs, arms, scrotum, vulva, or breasts, and chyluria; (4) Occult Filariasis (Tropical Pulmonary Eosinophilia — nocturnal cough/wheeze, high eosinophils, microfilariae absent in blood).',
              'Diagnosis: Night blood smear (thick film taken 8:30 PM – midnight stained with Giemsa/JSB), Filarial Antigen Card Test (ICT/FTS — works anytime of day), DEC provocation test (100 mg DEC → smear after 30–45 min).',
              'Control & Elimination Programme (NVBDCP — Elimination of Lymphatic Filariasis): (1) Twin Pillar Strategy — Annual Mass Drug Administration (MDA) with single-dose Diethylcarbamazine (DEC 6 mg/kg) + Albendazole (400 mg) [or Triple-Drug IDA regimen: Ivermectin + DEC + Albendazole in select districts] for 5+ consecutive years covering ≥65% population (excludes <2 yrs, pregnant women, seriously ill); (2) Morbidity Management & Disability Prevention (MMDP): daily limb hygiene/washing, elevation, exercises, and free hydrocelectomy; (3) Anti-larval vector control (environmental drainage, larvicides, removing Pistia plants).',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Notes on the following:-',
        subLines: [
          '(a) Balanced Diet',
          '(b) Daily requirem[ent] of a pregnant lady & [lact]ating moth[er]',
          '(c) H1N1 Virus',
          '(d) Pernicious Anaemia',
          '(e) R.N.T.C.P.',
        ],
        marks: 20,
        questionType: 'short_note',
        needsVerificationNote:
          'Sub-question 5(b) has faded/clipped letters at the right edge of the scanned page ("Daily requirem[ent] of a pregnant lady & [lact]ating moth[er]"). Right-margin mark breakdown is faded (5 sub-notes × 4 = 20 marks by paper header note).',
        answerSections: [
          {
            heading: '(a) Balanced Diet (4 Marks)',
            bullets: [
              'Definition: A diet providing all essential nutrients (carbohydrates, proteins, fats, vitamins, minerals, fibre, and water) in optimal amounts and proportions to sustain health, growth, activity, and a small physiological reserve.',
              'ICMR–NIN Proportions: 55–65% energy from complex carbohydrates, 10–15% from proteins, 20–30% from visible & invisible fats; salt <5 g/day; ≥400 g/day fruits & vegetables; variety across all five food groups.',
            ],
          },
          {
            heading: '(b) Daily Nutritional Requirements of a Pregnant Lady & Lactating Mother (4 Marks)',
            table: {
              headers: ['Nutrient (ICMR–NIN RDA)', 'Reference Woman (Sedentary)', 'Additional in Pregnancy', 'Additional in Lactation (0–6 mo / 7–12 mo)'],
              rows: [
                ['Energy (kcal/day)', '1,660 kcal (Mod: 2,130)', '+350 kcal/day', '+600 kcal/day (0–6 mo) / +520 kcal/day (7–12 mo)'],
                ['Protein (g/day)', '46 g/day', '+9.5 g (2nd tri) / +22 g (3rd tri)', '+17 g/day (0–6 mo) / +13 g/day (7–12 mo)'],
                ['Calcium (mg/day)', '1,000 mg/day', '1,000 mg/day total', '1,200 mg/day total'],
                ['Iron (mg/day)', '29 mg/day', '27–40 mg/day (+100 mg IFA tablet)', '23 mg/day (+prophylactic IFA for 6 mo postpartum)'],
                ['Folic Acid (μg/day)', '220 μg/day', '570 μg/day (+350 μg)', '330 μg/day'],
                ['Vitamin A (μg/day)', '840 μg/day', '900 μg/day', '950 μg/day'],
              ],
            },
          },
          {
            heading: '(c) H1N1 Virus — Pandemic Influenza A / Swine Flu (4 Marks)',
            bullets: [
              'Agent: Influenza A (H1N1) pdm09 virus — segmented negative-sense RNA Orthomyxovirus bearing Haemagglutinin (H1) and Neuraminidase (N1) surface glycoproteins; caused the 2009 global pandemic via antigenic shift (triple reassortant).',
              'Transmission & Clinical Features: Respiratory droplets & fomites; incubation period 1–4 days. High fever, sore throat, cough, body ache, rhinorrhoea, diarrhoea/vomiting; severe cases (pregnant women, elderly, obese, chronic lung/heart disease) progress to viral pneumonia and ARDS.',
              'Diagnosis, Treatment & Prevention: Nasopharyngeal swab RT-PCR (Category C patients); antiviral Oseltamivir (Tamiflu 75 mg BD × 5 days, started within 48 hrs); seasonal inactivated trivalent/quadrivalent influenza vaccine, cough etiquette, hand hygiene, and N95/isolation for severe cases.',
            ],
          },
          {
            heading: '(d) Pernicious Anaemia (4 Marks)',
            bullets: [
              'Definition: An autoimmune megaloblastic anaemia caused by Vitamin B₁₂ (cobalamin) malabsorption due to destruction of gastric parietal cells and autoantibodies against Intrinsic Factor (IF) — leading to atrophic gastritis and achlorhydria.',
              'Clinical & Lab Features: Lemon-yellow pallor, fatigue, smooth beefy-red glossitis, and neurological Subacute Combined Degeneration (SCD) of the spinal cord (paraesthesias, loss of vibration/position sense, ataxia). Blood smear: Macrocytic anaemia (MCV >100 fL), hypersegmented neutrophils, low serum B₁₂, positive anti-IF / anti-parietal cell antibodies.',
              'Management: Lifelong parenteral Vitamin B₁₂ (Hydroxocobalamin / Cyanocobalamin 1,000 μg IM loading then monthly maintenance). Caution: Never treat isolated B₁₂ deficiency with folic acid alone (improves haematology while worsening neurological damage).',
            ],
          },
          {
            heading: '(e) R.N.T.C.P. — Revised National Tuberculosis Control Programme (4 Marks)',
            bullets: [
              'Evolution: Launched in 1993 (pilot) and expanded nationwide by 2006 adopting WHO’s DOTS (Directly Observed Treatment, Short-course) strategy to overcome low cure rates (<30%) of the older 1962 NTP. Renamed National TB Elimination Programme (NTEP) in January 2020.',
              '5 Pillars of DOTS: (1) Political & administrative commitment; (2) Good quality diagnosis by sputum smear microscopy (now augmented by CBNAAT/TrueNat); (3) Uninterrupted supply of quality-assured anti-TB drugs (patient-wise boxes / daily FDCs); (4) Directly Observed Treatment (DOTS / digital adherence 99DOTS); (5) Systematic monitoring & accountability (Nikshay portal).',
              'Achievements & Expansion: Achieved >85% treatment success rate; expanded to Programmatic Management of Drug-Resistant TB (PMDT), TB-HIV collaborative activities, mandatory TB notification, and Nikshay Poshan Yojana.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2010_R378_VERBATIM,
};

/* ============================================================================
 * 13. R-684 — B.H.M.S. (Fourth Prof.) Examination, 2010
 *     Source: Uploaded PDF Page 10
 * ========================================================================== */

export const SPM_2010_R684_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2010-r684',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2010,
  examSession: '2010 (Session Not Specified)',
  examType: 'Not Specified',
  paperNumber: 'R-684',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'S.P.M. — B.H.M.S. (Fourth Prof.) Examination, 2010 (R-684)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 10 · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2010_R684_VERBATIM = `R-684
B.H.M.S. (Fourth Prof.) Examination, 2010
S.P.M.
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. What are common maternal and child health problems in India? Discuss provision of M.C.H. Service in Government Health System.                                            (20)

2. Define 'diarrhoeal diseases'. Mention the component of a diarrhoeal disease control program as an homoeopath. How would you treat the same?                               (20)

3. What are the hazards of water pollution? How to purify water on large scale? (20)

4. Define 'PEM'. Mention in tabular form the principal feature of severe PEM. Give a short homoeopathic point of view of the same.                                            (20)

5. Write short notes on--                                                      (4×5=20)
   (a) Immunity from the homoeopathic point of view.                           (5)
   (b) Occupational hygiene.                                                   (5)
   (c) Social Pathology                                                        (5)
   (d) Comfort zones.                                                          (5)`;

export const SPM_2010_R684_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2010_R684_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 10',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, 2010',
    subjectCodeLine: 'Paper Code: R-684',
    paperNameLine: 'S.P.M.',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Max. Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks.',
  },
  originalPageImages: [],
  sectionA: {
    heading: 'Objective / MCQ Section',
    subheading: 'No MCQs in this paper',
    instruction: 'This examination paper consists entirely of subjective questions (Q.1–Q.5).',
    questions: [],
  },
  sectionB: {
    heading: 'Section B',
    subheading: '',
    instruction: '',
    questions: [],
  },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks (20 marks each).',
    questions: [
      {
        number: 1,
        question:
          'What are common maternal and child health problems in India? Discuss provision of M.C.H. Service in Government Health System.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Common Maternal & Child Health (MCH) Problems in India (10 Marks)',
            bullets: [
              'A. Maternal Health Problems: (1) Nutritional Anaemia (affects >50% pregnant women — NFHS-5, contributing to PPH, sepsis, LBW); (2) Obstetric Haemorrhage (PPH — leading direct cause of MMR); (3) Hypertensive disorders of pregnancy (Pre-eclampsia/Eclampsia); (4) Puerperal Sepsis & RTIs/STIs; (5) Unsafe abortions & obstructed labour; (6) Early teenage marriage/pregnancy & short birth intervals.',
              'B. Child Health Problems: (1) Low Birth Weight (<2.5 kg) & Prematurity (leading cause of neonatal deaths); (2) Birth Asphyxia & Neonatal Sepsis; (3) Protein-Energy Malnutrition (stunting, wasting, underweight — NFHS-5) & Micronutrient Deficiencies (Vitamin A, Iron, Iodine); (4) Acute Diarrhoeal Diseases & Acute Respiratory Infections / Pneumonia (major post-neonatal killers); (5) Vaccine-preventable infections & developmental delays/congenital defects.',
            ],
          },
          {
            heading: '2. Provision of MCH Services Across the 3-Tier Indian Government Health System (10 Marks)',
            table: {
              headers: ['Health System Tier', 'Population Norm & Staff', 'MCH Services Delivered'],
              rows: [
                [
                  'Community / Village Level',
                  'ASHA (1/1,000) & Anganwadi Worker (AWW)',
                  'Early pregnancy registration, ANC mobilization, JSY escort, HBNC visits (6–7 visits), ORS/IFA/condom distribution, VHSND sessions, ICDS supplementary nutrition.',
                ],
                [
                  'Sub-Centre / Ayushman Arogya Mandir',
                  '1 per 5,000 (3,000 tribal); CHO + ANM + MPW(M)',
                  'Minimum 4 ANC check-ups (Hb, BP, urine), Td vaccine, IFA/Calcium, normal delivery (if SBA-trained), UIP immunization, growth monitoring, family planning (IUCD/OCPs/condoms), referral of High-Risk Pregnancies (HRPs).',
                ],
                [
                  'Primary Health Centre (PHC)',
                  '1 per 30,000 (20,000 tribal); Medical Officer + Staff Nurses + AYUSH MO',
                  '24×7 normal delivery & Basic Emergency Obstetric Care (BEmOC), Newborn Care Corner (NBCC), MTP services, laboratory investigations (Hb, HIV, Syphilis, GDM), IMNCI & stabilization before referral.',
                ],
                [
                  'Community Health Centre (CHC / FRU) & District Hospital',
                  '1 CHC per 120,000 (80,000 tribal); Specialists (OBGYN, Paediatrician, Anaesthetist)',
                  'Comprehensive Emergency Obstetric Care (CEmOC — C-section, blood transfusion), Newborn Stabilization Units (NBSU) at CHC, Special Newborn Care Units (SNCU) & Nutrition Rehabilitation Centres (NRC) at District Hospitals, PMSMA specialist clinics.',
                ],
              ],
            },
            bullets: [
              'Flagship MCH Schemes: RMNCAH+N, Janani Suraksha Yojana (JSY), Janani Shishu Suraksha Karyakram (JSSK — zero-expense care & free transport), PMSMA, SUMAN, LaQshya, Mission Indradhanush, RBSK, and Anaemia Mukt Bharat.',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          "Define 'diarrhoeal diseases'. Mention the component of a diarrhoeal disease control program as an homoeopath. How would you treat the same?",
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Clinical Types of Diarrhoeal Diseases',
            paragraphs: [
              'Diarrhoea is defined by WHO as the passage of three or more loose or liquid stools per day (or more frequent passage than is normal for the individual). Frequent passing of formed stools or pasty stools by exclusively breastfed babies is NOT diarrhoea.',
            ],
            bullets: [
              'Clinical Types: (1) Acute Watery Diarrhoea (<14 days — Rotavirus, ETEC, V. cholerae); (2) Acute Bloody Diarrhoea / Dysentery (Shigella, E. histolytica, Campylobacter); (3) Persistent Diarrhoea (≥14 days — malnutrition risk); (4) Diarrhoea with Severe Malnutrition.',
            ],
          },
          {
            heading: '2. Components of Diarrhoeal Disease Control Programme (WHO / Govt. of India — IDCF)',
            bullets: [
              '1. Short-Term Appropriate Clinical Management (Cornerstone): (a) Oral Rehydration Therapy (WHO Reduced-Osmolarity ORS — 245 mOsm/L: NaCl 2.6 g, Glucose 13.5 g, KCl 1.5 g, Trisodium citrate 2.9 g in 1 L water) — Plan A (no dehydration, home fluids), Plan B (some dehydration, 75 mL/kg ORS over 4 hrs), Plan C (severe dehydration, immediate IV Ringer’s Lactate); (b) Oral Zinc Supplementation (20 mg/day for 14 days; 10 mg if <6 mo); (c) Continued breastfeeding and energy-dense feeding.',
              '2. Better MCH & Nutrition Practices: Exclusive breastfeeding for 6 months, clean complementary feeding, Vitamin A prophylaxis, Measles & Rotavirus vaccination (under UIP).',
              '3. Preventive Environmental Strategies: Safe chlorinated drinking water, sanitary latrines (Swachh Bharat), handwashing with soap at critical times, and fly-proof food hygiene.',
              '4. Epidemic Control & Surveillance: Active reporting (IDSP), Intensified Diarrhoea Control Fortnight (IDCF) with ASHA pre-positioning ORS+Zinc packets in every under-5 household, and rapid cholera outbreak response.',
            ],
          },
          {
            heading: '3. Homoeopathic Approach & Integrated Clinical Management',
            paragraphs: [
              'As a responsible homoeopathic physician, correcting fluid-electrolyte depletion with WHO ORS (or urgent IV Ringer’s Lactate referral in Plan C severe dehydration/shock) and maintaining nutrition + Zinc is MANDATORY alongside individualized homoeopathic prescribing.',
            ],
            table: {
              headers: ['Homoeopathic Remedy', 'Keynote Clinical Indications in Diarrhoea / Dysentery'],
              rows: [
                ['Podophyllum peltatum', 'Painless, profuse, gushing, offensive, yellowish watery morning diarrhoea (4–5 AM); child rolls head; rectal prolapse.'],
                ['Aloe socotrina', 'Sudden early morning urgency driving patient out of bed (5 AM); insecurity of anal sphincter (passes stool with flatus); jelly-like mucus.'],
                ['Croton tiglium', 'Sudden forcible yellow watery stool "coming out like a shot" immediately after eating or drinking.'],
                ['Arsenicum album', 'Scanty, dark, offensive, burning watery stools with great prostration, restlessness, anxiety, and frequent sips of warm water; food poisoning.'],
                ['Veratrum album', 'Profuse rice-water choleraic stools & vomiting with icy coldness of body, cold sweat on forehead, cramps, and rapid collapse (immediate IV fluid referral essential!).'],
                ['Mercurius corrosivus / Sol.', 'Dysentery with scanty bloody-mucus stools, intense tenesmus ("never-get-done" feeling), worse at night.'],
                ['Chamomilla / Calcarea phos.', 'Infantile teething diarrhoea — Chamomilla: hot, green, watery stools like chopped eggs & spinach with extreme irritability.'],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'What are the hazards of water pollution? How to purify water on large scale?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Hazards of Water Pollution (8 Marks)',
            bullets: [
              'A. Biological Hazards (Infectious Water-Borne Diseases): Bacterial (Cholera, Typhoid, Bacillary dysentery, E. coli diarrhoea), Viral (Hepatitis A & E, Polio, Rotavirus), Protozoal (Amoebiasis, Giardiasis, Cryptosporidiosis), Helminthic (Ascariasis, Trichuriasis, Hydatid disease).',
              'B. Chemical & Toxic Hazards: Excess Fluoride (>1.5 mg/L → dental & skeletal fluorosis); Arsenic (>0.01–0.05 mg/L → hyperkeratosis, blackfoot disease, skin/internal cancers); Nitrates (>45 mg/L → infantile methaemoglobinaemia / Blue Baby Syndrome); Lead (plumbism, neurotoxicity in children); Mercury (Minamata disease); Cadmium (Itai-Itai disease); Pesticides & endocrine disruptors.',
              'C. Ecological & Aesthetic Hazards: Eutrophication (algal blooms depleting dissolved oxygen and killing fish), foul odour/turbidity, thermal pollution, and economic loss of fisheries/agriculture.',
            ],
          },
          {
            heading: '2. Purification of Water on a Large Scale — Municipal Water Treatment (12 Marks)',
            diagram: {
              title: 'Large-Scale Municipal Water Purification Flow',
              ascii: `Raw Surface Water (River / Reservoir)
   |
   v
[1. STORAGE] (10-14 days: physical settling, 90% bacterial drop, oxidation)
   |
   v
[2. FILTRATION]
   |-- Slow Sand (Biological) Filter [Vital Layer / Schmutzdecke]
   |-- OR Rapid Sand (Mechanical) Filter [Alum Coagulation -> Flocculation
   |      -> Sedimentation -> Filtration -> Backwashing]
   |
   v
[3. DISINFECTION — CHLORINATION]
   (Breakpoint Chlorination; Contact >= 1 hr; Free Residual Chlorine >= 0.5 mg/L)
   |
   v
Safe Potable Municipal Supply`,
              caption: 'Three core stages of large-scale purification (Park’s PSM).',
            },
            bullets: [
              'Stage 1 — Storage (Natural Purification): Storing raw river water in reservoirs for 10–14 days achieves (a) Physical settling of ~90% suspended impurities in 24 hrs; (b) Chemical oxidation of free ammonia into nitrates by aerobic bacteria; (c) Biological reduction of ~90% pathogenic bacteria within 5–7 days via sunlight and starvation. (Avoid >2 weeks to prevent algal growth.)',
              'Stage 2 — Filtration (Removes 98–99% of bacteria): Two types — (a) Slow Sand (Biological) Filter: Supernatant water (1–1.5 m) → Sand bed (1 m thick, effective grain size 0.2–0.3 mm) → Gravel support → Under-drainage. Heart of filter is the "Vital Layer" (Schmutzdecke — slimy biological mat of algae, plankton, diatoms & bacteria forming over top sand within days that digests organic matter and destroys pathogens). Rate: 0.1–0.4 m³/hr/m²; cleaned by scraping top 1–2 cm sand. (b) Rapid Sand (Mechanical) Filter (used in large cities): 5 steps — Coagulation (Alum 5–40 mg/L) → Rapid mixing → Flocculation (30 min gentle stirring forming aluminium hydroxide floc) → Sedimentation (2–6 hrs) → Rapid sand filtration (5–15 m³/hr/m², grain 0.4–0.7 mm). Cleaned rapidly in 15 minutes by Backwashing.',
              'Stage 3 — Disinfection (Chlorination): Destroys remaining pathogens (except some cysts/spores) and provides residual safety in distribution pipes. Chlorine reacts with water forming Hypochlorous acid (HOCl — main disinfectant). Breakpoint Chlorination ensures all ammonia/organic demand is satisfied so Free Residual Chlorine appears — standard ≥0.5 mg/L after 1 hour contact time (measured by Orthotolidine Arsenite / DPD test). Alternatives: Ozonation, UV irradiation (no residual protection).',
            ],
          },
        ],
      },
      {
        number: 4,
        question:
          "Define 'PEM'. Mention in tabular form the principal feature of severe PEM. Give a short homoeopathic point of view of the same.",
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of PEM (Protein-Energy Malnutrition)',
            paragraphs: [
              'Protein-Energy Malnutrition (PEM) — now also termed Severe/Moderate Acute Malnutrition (SAM/MAM) — is a spectrum of pathological nutritional deficiency conditions arising from coincident inadequate intake or utilization of proteins and calories in varying proportions, occurring most frequently in infants and young children under 5 years of age and commonly precipitated by infections (diarrhoea, measles, ARI).',
            ],
          },
          {
            heading: '2. Principal Features of Severe PEM: Kwashiorkor vs. Marasmus (Tabular Form)',
            table: {
              headers: ['Feature', 'Kwashiorkor (Protein Deficiency Dominant)', 'Marasmus (Total Calorie + Protein Deficiency)'],
              rows: [
                ['Typical Age Group', '1–4 years (classically after weaning / arrival of next sibling).', 'Infants <1 year (early weaning, diluted bottle feeds).'],
                ['Oedema (Cardinal)', 'ALWAYS PRESENT (bilateral pitting pedal oedema, puffiness of face/moon face).', 'ABSENT (skin & bones appearance).'],
                ['Muscle Wasting & Subcutaneous Fat', 'Mild to moderate muscle wasting; subcutaneous fat preserved (masked by oedema).', 'SEVERE generalized muscle wasting & complete loss of subcutaneous fat (baggy-pants buttocks, old-man/monkey face).'],
                ['Growth Failure (Weight)', 'Weight-for-age 60–80% (Wellcome classification) with oedema.', 'Severe growth retardation (<60% expected weight-for-age) without oedema.'],
                ['Mental Changes', 'Marked apathy, listlessness, miserable, peevish, uninterested in surroundings.', 'Alert, irritable, restless, anxious, cries with hunger.'],
                ['Appetite', 'Poor (anorexia).', 'Good / voracious initially.'],
                ['Skin & Hair Changes', 'Flaky-paint dermatosis, hyper/hypopigmentation; hair thin, sparse, dry, easily pluckable, reddish-brown ("Flag Sign").', 'Dry, wrinkled, loose skin; hair changes mild or absent.'],
                ['Liver & Biochemistry', 'Enlarged fatty liver (hepatomegaly); markedly low serum albumin (<2.5 g/dL).', 'Liver usually not enlarged; serum albumin normal or mildly reduced.'],
              ],
            },
            bullets: [
              'Marasmic-Kwashiorkor: Mixed intermediate form presenting with BOTH severe wasting (<60% weight-for-age) AND nutritional oedema.',
              'WHO Severe Acute Malnutrition (SAM) Diagnostic Criteria (6–59 months): Weight-for-Height Z-score < −3 SD, OR Mid-Upper Arm Circumference (MUAC) <11.5 cm, OR Bilateral pitting oedema. Managed via WHO 10-Step Protocol (stabilization → rehabilitation with F-75/F-100 feeds) at Nutrition Rehabilitation Centres (NRCs).',
            ],
          },
          {
            heading: '3. Homoeopathic Point of View of PEM',
            bullets: [
              'Constitutional & Assimilative Perspective: While primary PEM is fundamentally a nutritional-deficiency / socio-economic maintaining cause (Organon Aph. 77) requiring urgent correction of calories, proteins, micronutrients, and infection control first, Homoeopathy views chronic marasmus/failure-to-thrive in children receiving adequate food as defective cellular assimilation rooted in underlying Psoric/Tubercular miasm.',
              'Key Supportive Homoeopathic Remedies (Adjunct to Nutritional Rehabilitation): (1) Abrotanum — progressive marasmus starting from lower limbs upward, wrinkled face, ravenous appetite yet emaciates; (2) Natrum muriaticum — emaciation especially around the neck despite eating well, craves salt; (3) Iodium — extreme emaciation with canine hunger, hyperactive, warm child; (4) Calcarea phosphorica — thin, scrawny, sunken abdomen, delayed fontanelle closure/dentition, rickets; (5) Silicea — defective assimilation, large head, thin limbs, sweaty head/feet; (6) Tuberculinum — recurrent infections with rapid weight loss despite good appetite.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write short notes on--',
        subLines: [
          '(a) Immunity from the homoeopathic point of view. (5)',
          '(b) Occupational hygiene. (5)',
          '(c) Social Pathology (5)',
          '(d) Comfort zones. (5)',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(a) Immunity from the Homoeopathic Point of View (5 Marks)',
            bullets: [
              'Dynamic Vital Force & Susceptibility: In Homoeopathy (Organon Aphorisms 9–16, 31–33), immunity is governed by the dynamic, self-regulating Vital Force (Dynamis) and the individual’s level of Susceptibility. External pathogens ("exciting causes") can produce disease ONLY when the organism is constitutionally susceptible (Aph. 31).',
              'Miasmatic Predisposition: Chronic miasms (Psora, Sycosis, Syphilis) weaken baseline constitutional resistance, explaining why only some exposed individuals fall severely ill or suffer recurrent infections.',
              'Role of Simillimum & Constitutional Care: Individualized homoeopathic medicines do not act as direct bactericides; rather, they gently stimulate the Vital Force to restore homeostatic balance and strengthen host resistance — complementing (never replacing) standard vaccines, nutrition, and hygiene.',
            ],
          },
          {
            heading: '(b) Occupational Hygiene (5 Marks)',
            bullets: [
              'Definition: The applied science and art devoted to the anticipation, recognition, evaluation, and control of environmental hazards and stresses arising in or from the workplace that may cause sickness, impaired health, or significant discomfort among workers (AIHA / WHO).',
              'Key Measures: (1) Environmental Monitoring — measuring dust concentrations (silica, cotton, asbestos), toxic gases/fumes, noise levels (≤85 dB), illumination, and thermal stress (CET/P4SR); (2) Engineering Controls — substitution of toxic materials, closed-process enclosure, local exhaust ventilation, wet dust-suppression methods, acoustic shielding; (3) Administrative & Personal Hygiene — job rotation, safe work hours (Factories Act), washing/changing rooms, clean eating areas away from toxic workshops, and Personal Protective Equipment (respirators, goggles, earplugs, gloves).',
            ],
          },
          {
            heading: '(c) Social Pathology (5 Marks)',
            bullets: [
              'Definition: The study of social defects, disorganization, and adverse community conditions that generate ill health and impede human welfare.',
              'Major Determinants: Poverty, illiteracy, unemployment, urban slums, alcoholism/substance abuse, child labour, juvenile delinquency, gender violence, and social stigma around leprosy, TB, HIV, and mental illness.',
              'Remediation: Addressed through Social Surveys (diagnosis) and Social Therapy — welfare legislation, equitable education, social security (ESI, pensions), health education, and community rehabilitation.',
            ],
          },
          {
            heading: '(d) Comfort Zones (5 Marks)',
            bullets: [
              'Definition: The range of indoor thermal environment parameters (air temperature, relative humidity, air movement, and radiant heat) in which the majority of lightly clothed resting individuals experience thermal comfort without physiological strain (shivering or sweating).',
              'Indian Comfort Zone Standards (Park’s PSM): Dry-bulb temperature 25–27°C; Relative humidity 30–65%; Air velocity 0.1–0.25 m/s; Corrected Effective Temperature (CET) 25–27°C (77–80°F). Exceeding 28–30°C CET causes discomfort and risk of heat stress.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2010_R684_VERBATIM,
};

export const SPM_2010_2012_PAPERS: UniversityPyqPaper[] = [
  SPM_2012_P266_PAPER,
  SPM_2012_R681_PAPER,
  SPM_2011_R495_PAPER,
  SPM_2010_R378_PAPER,
  SPM_2010_R684_PAPER,
];

export const SPM_2010_2012_SOLUTIONS: Record<string, UniversityPyqSolutionRecord> = {
  [SPM_2012_P266_PAPER.id]: SPM_2012_P266_SOLUTION,
  [SPM_2012_R681_PAPER.id]: SPM_2012_R681_SOLUTION,
  [SPM_2011_R495_PAPER.id]: SPM_2011_R495_SOLUTION,
  [SPM_2010_R378_PAPER.id]: SPM_2010_R378_SOLUTION,
  [SPM_2010_R684_PAPER.id]: SPM_2010_R684_SOLUTION,
};
