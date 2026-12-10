import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const SPM_UPLOADED_PDF_URL = '';
export const SPM_UPLOADED_PDF_FILENAME = '';
export const SPM_UPLOADED_PDF_BYTES = 0;

/* ============================================================================
 * 1. P-300 — B.H.M.S. (Fourth Prof.) Main Examination, Dec. 2020 (New Course)
 *    Source: Uploaded PDF Page 13 (Total Printed Page: 1)
 * ========================================================================== */

export const SPM_2020_P300_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2020-p300',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2020,
  examSession: 'December 2020',
  examType: 'Regular',
  paperNumber: 'P-300 (New Course)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Main Examination, Dec. 2020 (P-300, New Course)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 13 (Total Printed Page: 1) · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2020_P300_VERBATIM = `Total Printed Page : 1
P-300
B. H. M. S. (Fourth Prof.) Main Examination, Dec. 2020
COMMUNITY MEDICINE
(S. P. M)
(New Course)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. What is balanced diet ? Prepare a diet chart for pregnant women.
2. What are Vitamins ? Discuss about fat soluble Vitamins and their deficiency disorders.
3. What are the Non-communicable diseases ? Discuss about the National Program on prevention of NCD's.
4. Write short notes on :
   (a) ORT
   (b) DOTS
   (c) WHO
   (d) OCP
5. Write short notes on :
   (a) Epidemiological triad
   (b) Anaemia
   (c) Occupational Health
   (d) Covid-19`;

export const SPM_2020_P300_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2020_P300_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 13 (Total Printed Page : 1)',
    examLine: 'B. H. M. S. (Fourth Prof.) Main Examination, Dec. 2020',
    subjectCodeLine: 'Paper Code: P-300 · New Course',
    paperNameLine: 'COMMUNITY MEDICINE (S. P. M)',
    timeLine: 'Time : Three Hours ]',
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
        question: 'What is balanced diet ? Prepare a diet chart for pregnant women.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Principles of a Balanced Diet',
            paragraphs: [
              'A balanced diet is defined as a diet containing a variety of foods in such quantities and proportions that the daily needs for energy, amino acids, vitamins, minerals, fats, carbohydrates, dietary fibre, and water are adequately met to maintain health, vitality, and general well-being, with a small safety margin of extra nutrients to withstand short periods of leanness (ICMR–NIN / Park’s PSM).',
            ],
            bullets: [
              'Macronutrient Energy Distribution (ICMR–NIN): Proteins 10–15% of total daily energy, visible & invisible fats 20–30%, and complex carbohydrates 55–65%.',
              'Prudent Diet Principles: Include all five food groups daily (cereals/millets, pulses/legumes, milk/animal foods, vegetables & fruits, nuts/oils), restrict free sugar (<5–10% energy) and salt (<5 g/day), and ensure safe drinking water.',
            ],
          },
          {
            heading: '2. Additional Nutritional Requirements in Pregnancy (ICMR–NIN RDA)',
            paragraphs: [
              'Pregnancy imposes extra physiological demand for foetal growth, placental development, expansion of maternal blood volume (~40–50%), uterine/breast hypertrophy, and fat stores for subsequent lactation. Target gestational weight gain in a normal-BMI woman is ~10–12 kg.',
            ],
            table: {
              headers: ['Nutrient', 'Reference Adult Woman (Sedentary)', 'Additional Need in Pregnancy', 'Total Daily Requirement'],
              rows: [
                ['Energy (kcal/day)', '1,660 kcal (Mod: 2,130)', '+350 kcal/day (2nd & 3rd trimester)', '~2,010–2,480 kcal/day'],
                ['Protein (g/day)', '46 g/day', '+9.5 g (2nd tri) / +22 g (3rd tri)', '55.5–68 g/day'],
                ['Calcium (mg/day)', '1,000 mg/day', 'Maintained at high absorption', '1,000 mg/day'],
                ['Iron (mg/day)', '29 mg/day', 'Increased requirement (prophylactic IFA)', '27–40 mg/day (+100 mg elemental Fe tablet under AMB)'],
                ['Folic Acid (μg/day)', '220 μg/day', '+350 μg/day (prevents neural tube defects)', '570 μg/day'],
                ['Vitamin A (μg/day)', '840 μg/day', '+60 μg/day', '900 μg/day'],
                ['Iodine (μg/day)', '140 μg/day', '+80 μg/day (prevents cretinism)', '220 μg/day'],
              ],
            },
          },
          {
            heading: '3. Sample One-Day Balanced Diet Chart for a Pregnant Woman (Indian Context, ~2,200–2,300 kcal)',
            table: {
              headers: ['Meal Time', 'Recommended Food Items (Vegetarian / Mixed Options)', 'Key Nutrients Supplied'],
              rows: [
                [
                  'Early Morning (6:30–7:00 AM)',
                  '1 glass lukewarm milk (200 mL) + 4–5 soaked almonds & 2 walnuts (or 1 banana).',
                  'Calcium, protein, omega-3 fatty acids, early morning nausea relief.',
                ],
                [
                  'Breakfast (8:30 AM)',
                  '2 stuffed vegetable/paneer parathas (or 3 idlis with sambar / vegetable dalia upma) + 1 boiled egg (if non-veg) + 1 seasonal fruit (guava/orange).',
                  'Complex carbs, protein, Vitamin C (boosts iron absorption).',
                ],
                [
                  'Mid-Morning (11:00 AM)',
                  '1 bowl sprouted moong/chana chaat with lemon juice OR 1 glass buttermilk/coconut water + roasted chana.',
                  'Folate, iron, Vitamin C, hydration, fibre.',
                ],
                [
                  'Lunch (1:30 PM)',
                  '2–3 multigrain chapatis + 1 small bowl rice + 1 large bowl thick dal/rajma/chole (or fish/lean chicken curry) + 1 bowl green leafy vegetable (palak/methi/bathua) + 1 katori curd + fresh salad.',
                  'High-quality protein, iron, folate, calcium, probiotics, roughage.',
                ],
                [
                  'Evening Snack (4:30–5:00 PM)',
                  '1 bowl vegetable poha / besan chilla / roasted groundnuts with jaggery + 1 cup milk or light lemon tea (avoid tea/coffee with iron meals).',
                  'Energy, iron, protein, B-complex vitamins.',
                ],
                [
                  'Dinner (8:00 PM)',
                  '2–3 chapatis + 1 bowl dal/khichdi + seasonal cooked vegetable (lauki/beans/carrot) + small paneer/soya bhurji.',
                  'Balanced light protein, micronutrients, prevents nocturnal reflux.',
                ],
                [
                  'Bedtime (9:30–10:00 PM)',
                  '1 glass warm turmeric milk (200 mL).',
                  'Calcium, tryptophan for restful sleep.',
                ],
              ],
            },
          },
          {
            heading: '4. Essential Public Health Supplementation & Dietary Advice in India',
            bullets: [
              'Anaemia Mukt Bharat (AMB) / RMNCAH+N Guidelines: 180 tablets of Iron + Folic Acid (60 mg elemental iron + 500 μg folic acid) daily starting from 2nd trimester (14 weeks) plus 180 tablets post-partum; 500 μg folic acid alone in 1st trimester.',
              'Calcium & Deworming: Oral calcium (500 mg elemental Ca + 250 IU Vit D₃ twice daily, separated from IFA by ≥2 hours) from 14 weeks; single dose Albendazole 400 mg in 2nd trimester.',
              'Practical Advice: Small frequent meals (5–6/day), iodized salt, 2.5–3 L safe water, avoid alcohol/tobacco/raw unpasteurized milk/excess caffeine, and take supplementary nutrition via ICDS Anganwadi Centres.',
            ],
          },
        ],
      },
      {
        number: 2,
        question: 'What are Vitamins ? Discuss about fat soluble Vitamins and their deficiency disorders.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Classification of Vitamins',
            paragraphs: [
              'Vitamins are organic micronutrients required in minute quantities (milligrams or micrograms daily) to regulate essential metabolic reactions, growth, vision, immunity, and tissue integrity. They do not yield energy directly and cannot be synthesized in sufficient amounts by the human body, hence must be supplied through diet.',
            ],
            bullets: [
              'Fat-Soluble Vitamins: Vitamins A, D, E, and K — require dietary fat and bile salts for intestinal absorption, are stored in liver/adipose tissue, are not rapidly excreted in urine, and excess intake can produce hypervitaminosis (toxicity).',
              'Water-Soluble Vitamins: Vitamin B-complex (B₁, B₂, B₃, B₅, B₆, B₇, B₉, B₁₂) and Vitamin C — minimal body storage (except B₁₂), excreted in urine, require regular daily intake.',
            ],
          },
          {
            heading: '2. Fat-Soluble Vitamins — Sources, Functions, RDA & Deficiency Disorders',
            table: {
              headers: ['Vitamin', 'Dietary Sources', 'Key Physiological Functions', 'Deficiency Disorders'],
              rows: [
                [
                  'Vitamin A (Retinol / β-Carotene)',
                  'Animal (Retinol): Liver, cod-liver oil, egg yolk, butter, milk. Plant (β-carotene): Spinach, amaranth, carrot, mango, papaya, red palm oil.',
                  'Synthesis of rhodopsin (dim-light vision), differentiation & integrity of epithelial surfaces, mucosal immunity, skeletal growth.',
                  'Xerophthalmia (WHO classification: XN night blindness, X1A conjunctival xerosis, X1B Bitot’s spots, X2 corneal xerosis, X3A/B keratomalacia, XS corneal scar, XF fundus); follicular hyperkeratosis (phrynoderma); increased childhood infection mortality.',
                ],
                [
                  'Vitamin D (Cholecalciferol D₃ / Ergocalciferol D₂)',
                  'Endogenous cutaneous synthesis via UV-B sunlight (290–315 nm) acting on 7-dehydrocholesterol; fatty fish, fish-liver oil, egg yolk, fortified milk.',
                  'Active calcitriol (1,25-(OH)₂D₃) promotes intestinal Ca²⁺ & phosphate absorption, bone mineralization, and immune modulation.',
                  'Children: Rickets (craniotabes, rachitic rosary, Harrison’s sulcus, bow legs/knock knees, widened wrists, delayed fontanelle closure). Adults: Osteomalacia (bone pain, proximal myopathy, Looser’s zones/pseudofractures), osteoporosis.',
                ],
                [
                  'Vitamin E (α-Tocopherol)',
                  'Vegetable oils (wheat germ, sunflower, soybean), nuts, almonds, seeds, green leafy vegetables, whole grains.',
                  'Principal lipid-soluble biological antioxidant protecting cell membrane polyunsaturated fatty acids (PUFAs) from free-radical peroxidation.',
                  'Rare in humans; seen in fat malabsorption or premature infants → haemolytic anaemia (fragile RBCs), spinocerebellar ataxia, peripheral neuropathy, loss of proprioception.',
                ],
                [
                  'Vitamin K (K₁ Phylloquinone, K₂ Menaquinone)',
                  'K₁: Dark green leafy vegetables (spinach, cabbage, cauliflower), soybean oil. K₂: Synthesized by normal gut bacterial flora.',
                  'Essential cofactor for hepatic γ-carboxylation of clotting factors II (prothrombin), VII, IX, X and Proteins C & S.',
                  'Haemorrhagic Disease of the Newborn (HDN / VKDB — ecchymoses, GI/intracranial bleeding), prolonged PT/INR, bleeding tendencies in obstructive jaundice or prolonged broad-spectrum antibiotic therapy.',
                ],
              ],
            },
          },
          {
            heading: '3. Indian Public Health Programmes for Fat-Soluble Vitamin Deficiency',
            bullets: [
              'National Prophylaxis Programme Against Nutritional Blindness (Vitamin A): Oral Vitamin A oil administered under UIP — 1st dose 1,00,000 IU (1 mL) at 9 months with MR-1, followed by 2,00,000 IU (2 mL) every 6 months up to 5 years of age (total 9 doses = 17 lakh IU).',
              'Prevention of Vitamin K Deficiency Bleeding (VKDB): Universal prophylactic intramuscular Vitamin K₁ injection (1 mg for birth weight ≥1,000 g; 0.5 mg for <1,000 g) at birth in all institutional deliveries under NHM.',
              'Food Fortification (+F Logo, FSSAI): Staple edible oil and milk fortified with Vitamins A and D across India.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: "What are the Non-communicable diseases ? Discuss about the National Program on prevention of NCD's.",
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition, Characteristics & Burden of Non-Communicable Diseases (NCDs)',
            paragraphs: [
              'Non-Communicable Diseases (NCDs) are chronic, non-infectious, non-transmissible medical conditions of long duration and generally slow progression resulting from a combination of genetic, physiological, behavioural, and environmental factors. In India, NCDs now account for over 60–65% of all deaths (epidemiological transition).',
            ],
            bullets: [
              'Four Major NCD Groups: (1) Cardiovascular Diseases (hypertension, coronary heart disease, stroke), (2) Diabetes Mellitus, (3) Cancers (oral, breast, cervical, lung), and (4) Chronic Respiratory Diseases (COPD, asthma). Mental health disorders, CKD, NAFLD, and blindness/injuries are also major NCD priorities.',
              'Four Shared Modifiable Behavioural Risk Factors: Tobacco use, harmful alcohol use, unhealthy diet (high salt/sugar/trans-fats), and physical inactivity — leading to four metabolic risk factors (raised BP, hyperglycaemia, dyslipidaemia, overweight/obesity).',
              'Classical Characteristics: Multifactorial aetiology (“Web of Causation”), long latent period, absence of a single infectious agent, functional impairment/disability, and high economic burden.',
            ],
          },
          {
            heading: '2. National Programme for Prevention and Control of Non-Communicable Diseases (NP-NCD, formerly NPCDCS)',
            paragraphs: [
              'Launched in 2010 as NPCDCS (National Programme for Prevention and Control of Cancer, Diabetes, Cardiovascular Diseases and Stroke) under the National Health Mission (NHM), and expanded/renamed in 2023 as NP-NCD to also incorporate Chronic Kidney Disease (CKD), Non-Alcoholic Fatty Liver Disease (NAFLD), COPD/Asthma, and STEMI care.',
            ],
            bullets: [
              'Core Objectives: (1) Health promotion through behaviour change communication (BCC) for healthy lifestyles; (2) Population-based screening and early diagnosis of adults ≥30 years; (3) Strengthening infrastructure from Sub-Centres/Ayushman Arogya Mandirs (HWCs) up to District Hospitals & Tertiary Cancer Centres; (4) Capacity building and surveillance.',
            ],
          },
          {
            heading: '3. Three-Tier Service Delivery & Screening Package under NP-NCD',
            table: {
              headers: ['Health Care Tier', 'Key Services Delivered under NP-NCD'],
              rows: [
                [
                  'Community & Sub-Centre / Ayushman Arogya Mandir (HWC)',
                  'ASHA fills CBAC (Community-Based Assessment Checklist) for all individuals ≥30 years. ANM/CHO conducts opportunistic & population-based screening for Hypertension (BP), Diabetes (random blood glucose), Oral Cancer (visual exam), Breast Cancer (CBE), and Cervical Cancer (VIA); dispenses refill drugs & lifestyle counselling.',
                ],
                [
                  'Primary Health Centre (PHC) & Community Health Centre (CHC)',
                  'Medical Officer confirms diagnosis, initiates standard treatment protocol, runs CHC NCD Clinics, provides basic diagnostics (ECG, blood sugar, lipid profile), physiotherapy, and refers complicated cases.',
                ],
                [
                  'District Hospital (DH) & Tertiary Care',
                  'Dedicated District NCD Clinic, Cardiac Care Unit (CCU), Day-Care Chemotherapy Centre, Stroke Unit, National Programme for Palliative Care (NPPC), and State/Tertiary Cancer Care Centres.',
                ],
              ],
            },
          },
          {
            heading: '4. Integration with AYUSH & Preventive Targets',
            bullets: [
              'AYUSH Integration: Lifestyle clinics integrating Yoga, Homoeopathy, and Ayurveda for primordial/primary prevention and supportive management of pre-diabetes, stress-induced hypertension, and chronic respiratory illness.',
              'India’s National NCD Monitoring Targets (aligned with WHO & SDG 3.4): 25% relative reduction in premature mortality from major NCDs (30–70 years), 30% reduction in mean salt intake, 30% reduction in tobacco use, 25% reduction in raised BP, and halting the rise in diabetes & obesity.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Write short notes on :',
        subLines: ['(a) ORT', '(b) DOTS', '(c) WHO', '(d) OCP'],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(a) ORT — Oral Rehydration Therapy (5 Marks)',
            bullets: [
              'Definition: Oral administration of balanced electrolyte–glucose solution (ORS) along with continued feeding and zinc supplementation to prevent and correct dehydration caused by acute diarrhoeal diseases. Basis: Sodium–Glucose Co-Transport (SGLT-1) in small intestinal mucosa remains intact even in cholera/secretory diarrhoea.',
              'WHO Reduced-Osmolarity ORS Composition (per 1 Litre clean drinking water): Sodium chloride 2.6 g, Glucose anhydrous 13.5 g, Potassium chloride 1.5 g, Trisodium citrate dihydrate 2.9 g (Total = 20.5 g/L; Osmolarity = 245 mOsm/L; Na⁺ 75, K⁺ 20, Cl⁻ 65, Citrate 10, Glucose 75 mmol/L).',
              'Clinical Plans (IMNCI): Plan A (No dehydration — extra fluids/ORS at home + Zinc 20 mg/day for 14 days [10 mg if <6 months]); Plan B (Some dehydration — 75 mL/kg ORS over 4 hours); Plan C (Severe dehydration — IV Ringer’s Lactate immediately). Reconstituted ORS must be used within 24 hours.',
            ],
          },
          {
            heading: '(b) DOTS — Directly Observed Treatment, Short-Course (5 Marks)',
            bullets: [
              'Definition: Internationally recommended WHO strategy for Tuberculosis control adopted in India under RNTCP (1997) and evolved into NTEP (National Tuberculosis Elimination Programme, 2020 — target TB elimination). Under DOTS, a trained treatment supporter directly observes the patient swallowing every dose of anti-TB drugs to ensure adherence and prevent MDR-TB.',
              'Five Core Components of Classical DOTS: (1) Political & administrative commitment; (2) Quality-assured sputum microscopy/CBNAAT diagnosis; (3) Uninterrupted supply of quality-assured anti-TB drugs (patient-wise boxes); (4) Standardized short-course chemotherapy under direct observation (now Daily Fixed-Dose Combination regimen: 2HRZE + 4HRE); (5) Systematic monitoring, recording, and accountability (Ni-kshay portal & 99DOTS).',
            ],
          },
          {
            heading: '(c) WHO — World Health Organization (5 Marks)',
            bullets: [
              'Overview: Specialized, non-political health agency of the United Nations established on 7 April 1948 (celebrated annually as World Health Day). Headquarters: Geneva, Switzerland. India falls under the South-East Asia Regional Office (SEARO), headquartered in New Delhi.',
              'Objective: “Attainment by all peoples of the highest possible level of health.”',
              'Governance Structure: (1) World Health Assembly (WHA — supreme policy-making body of 194 member states), (2) Executive Board (34 technically qualified members), (3) Secretariat (headed by Director-General).',
              'Core Functions: Prevention & control of communicable/non-communicable diseases (eradicated smallpox, leads polio/TB/HIV campaigns), setting International Health Regulations (IHR) & ICD-11 standards, biological standardization, maternal/child health, health statistics, and biomedical research coordination.',
            ],
          },
          {
            heading: '(d) OCP — Oral Contraceptive Pills (5 Marks)',
            bullets: [
              'Definition & Types: Hormonal female spacing contraceptives taken orally. Major types: (1) Combined Oral Contraceptive Pills (COCs — low-dose oestrogen + progestin; e.g., Mala-N supplied free under National Family Welfare Programme: 21 hormonal + 7 ferrous fumarate brown pills); (2) Progestin-Only Pills (Mini-pill — safe during lactation); (3) Non-steroidal weekly pill (Centchroman / Ormeloxifene — “Chhaya”); (4) Emergency Contraceptive Pill (Levonorgestrel 1.5 mg — “EzyPill” within 72 hours).',
              'Mechanism of Action: Suppresses hypothalamic–pituitary GnRH/LH/FSH surge → inhibits ovulation; thickens cervical mucus (blocks sperm); renders endometrium unreceptive to implantation.',
              'Efficacy & Non-Contraceptive Benefits: Pearl Index ~0.1–0.5/100 HWY (nearly 100% effective with perfect use). Regulates cycles, reduces dysmenorrhoea, iron-deficiency anaemia, PID, ovarian and endometrial cancer.',
              'Contraindications: Thromboembolism, uncontrolled hypertension, migraine with aura, active liver disease, breast cancer, smoker >35 years, and first 6 months of exclusive breastfeeding (for COCs).',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write short notes on :',
        subLines: [
          '(a) Epidemiological triad',
          '(b) Anaemia',
          '(c) Occupational Health',
          '(d) Covid-19',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(a) Epidemiological Triad (5 Marks)',
            diagram: {
              title: 'Classical Epidemiological Triad',
              ascii: `                    [ AGENT ]
         (Biological, Physical, Chemical,
          Nutrient, Mechanical, Social)
                     /     \\
                    /       \\
                   / DISEASE \\
                  /  PROCESS  \\
        [ HOST ] ─────────────── [ ENVIRONMENT ]
   (Age, Sex, Genetics,         (Physical, Biological,
    Immunity, Lifestyle)         Psychosocial milieu)`,
              caption: 'Health persists when Agent, Host, and Environment are in equilibrium; disease occurs when equilibrium is disturbed.',
            },
            bullets: [
              'Agent Factors: Living (bacteria, viruses, parasites) or non-living (nutrients, chemicals, radiation, mechanical force) causal factors.',
              'Host Factors: Intrinsic determinants—age, sex, genetics, nutrition, immunity, occupation, habits.',
              'Environment Factors: Extrinsic physical (climate, water, housing), biological (vectors, reservoirs), and psychosocial factors. Breaking any arm prevents disease.',
            ],
          },
          {
            heading: '(b) Anaemia (5 Marks)',
            bullets: [
              'Definition (WHO): Reduction in haemoglobin (Hb) concentration below age/sex-specific cut-offs — Adult men <13 g/dL, non-pregnant women <12 g/dL, pregnant women <11 g/dL, children 6–59 months <11 g/dL. Classification: Mild (10–10.9), Moderate (7–9.9), Severe (<7 g/dL in pregnancy).',
              'Major Causes in India: Nutritional iron deficiency (most common — low dietary intake/bioavailability, phytates, repeated pregnancies), folate & Vitamin B₁₂ deficiency, hookworm infestation, chronic malaria, and haemoglobinopathies (thalassaemia, sickle cell).',
              'Prevention & National Control — Anaemia Mukt Bharat (AMB — 6×6×6 Strategy): Covers 6 beneficiaries (children, adolescents, WRA, pregnant, lactating women) through 6 interventions: (1) Prophylactic IFA supplementation, (2) Biannual Deworming (Albendazole), (3) BCC campaigns, (4) Digital Hb testing & point-of-care treatment, (5) Iron-folic fortified foods, and (6) Addressing non-nutritional causes (malaria, fluorosis).',
            ],
          },
          {
            heading: '(c) Occupational Health (5 Marks)',
            bullets: [
              'Definition (Joint ILO/WHO Committee): Promotion and maintenance of the highest degree of physical, mental, and social well-being of workers in all occupations; prevention of health departures caused by working conditions; placing and maintaining the worker in an environment adapted to their physiological and psychological capabilities (ergonomics).',
              'Occupational Hazards: Physical (heat, noise, vibration, radiation), Chemical (lead, mercury, benzene, silica/asbestos/cotton dusts → pneumoconioses), Biological (anthrax, brucellosis, needle-stick HBV/HIV), Mechanical (accidents), and Psychosocial (shift stress, burnout).',
              'Prevention & Legislation: Medical measures (pre-placement & periodical exams, notification), Engineering measures (substitution, enclosure, local exhaust ventilation, wet methods, PPE), and Legislative acts — Factories Act 1948 & ESI Act 1948.',
            ],
          },
          {
            heading: '(d) Covid-19 (5 Marks)',
            bullets: [
              'Aetiology & Epidemiology: Acute respiratory infectious disease caused by SARS-CoV-2 (single-stranded RNA betacoronavirus), first detected in Wuhan (Dec 2019) and declared a pandemic by WHO on 11 March 2020. Incubation period: 2–14 days (median 3–5 days). Transmission: Respiratory droplets, aerosols in poorly ventilated spaces, and fomites.',
              'Clinical Spectrum: Asymptomatic/mild (fever, dry cough, fatigue, sore throat, anosmia/ageusia) to severe viral pneumonia, ARDS, cytokine storm, hypoxia, and thromboembolism (high risk in elderly, diabetics, hypertensives, immunocompromised).',
              'Diagnosis & Prevention: Gold standard RT-PCR (nasopharyngeal/oropharyngeal swab) and Rapid Antigen Test (RAT). Control measures: Masking, hand hygiene, respiratory etiquette, ventilation, testing–tracing–isolation, and mass vaccination (India’s National COVID-19 Vaccination Drive via CoWIN — Covishield, Covaxin, Corbevax).',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2020_P300_VERBATIM,
};

/* ============================================================================
 * 2. P-214 — B.H.M.S. (Fourth Prof.) Main Examination, Dec. – 2019 (New Course)
 *    Source: Uploaded PDF Page 7 (Total Printed Page: 1)
 * ========================================================================== */

export const SPM_2019_P214_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2019-p214',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2019,
  examSession: 'December 2019',
  examType: 'Regular',
  paperNumber: 'P-214 (New Course)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Main Examination, Dec. – 2019 (P-214, New Course)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 7 (Total Printed Page: 1) · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2019_P214_VERBATIM = `Total Printed Page : 1
P-214
B. H. M. S. (Fourth Prof.) Main Examination, Dec. – 2019
COMMUNITY MEDICINE
(S.P.M.)
(New Course)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. Define the epidemiology ? How many types and aims ?                              20
2. What is family planning ? Write about different contraceptive methods ?          20
3. Write notes on the following :                                              10×2=20
   (a) Balanced diet
   (b) Vital statistics
4. Write short notes on any four :                                              4×5=20
   (a) Iceberg phenomenon
   (b) UNICEF
   (c) Level of Prevention
   (d) Purification of water
   (e) Sanitation of fair and festivals
5. What are different methods of excreta disposal ? Write about working of sewage treatment plant.  20`;

export const SPM_2019_P214_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2019_P214_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 7 (Total Printed Page : 1)',
    examLine: 'B. H. M. S. (Fourth Prof.) Main Examination, Dec. – 2019',
    subjectCodeLine: 'Paper Code: P-214 · New Course',
    paperNameLine: 'COMMUNITY MEDICINE (S.P.M.)',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Maximum Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks.',
  },
  originalPageImages: [],
  sectionA: { heading: 'Objective / MCQ Section', subheading: 'No MCQs', instruction: '', questions: [] },
  sectionB: { heading: 'Section B', subheading: '', instruction: '', questions: [] },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks.',
    questions: [
      {
        number: 1,
        question: 'Define the epidemiology ? How many types and aims ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Epidemiology (John M. Last, 1988)',
            paragraphs: [
              'Epidemiology is defined as “the study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to the control of health problems.”',
            ],
            bullets: [
              'Three Core Components: (1) Disease Frequency (rates, ratios, proportions), (2) Distribution (Time, Place, Person), and (3) Determinants (aetiological & risk factors).',
            ],
          },
          {
            heading: '2. Three Principal Aims of Epidemiology (IEA)',
            bullets: [
              '1. To describe the distribution and magnitude of health and disease problems in human populations.',
              '2. To identify aetiological / risk factors in the pathogenesis of disease.',
              '3. To provide the data essential for planning, implementation, and evaluation of health services for prevention, control, and treatment of disease, and setting priorities.',
            ],
          },
          {
            heading: '3. Classification / Types of Epidemiological Studies',
            diagram: {
              title: 'Classification Tree of Epidemiological Methods',
              ascii: `                        EPIDEMIOLOGICAL STUDIES
                        /                     \\
           1. OBSERVATIONAL                2. EXPERIMENTAL / INTERVENTIONAL
            /            \\                   ├─ Randomized Controlled Trial (RCT)
   (A) DESCRIPTIVE   (B) ANALYTICAL          ├─ Field Trial (Healthy individuals)
   • Time-Place-     • Ecological Study      └─ Community Trial (Populations)
     Person          • Cross-Sectional Study
   • Generates       • Case-Control Study (Effect → Cause; Odds Ratio)
     Hypothesis      • Cohort Study (Cause → Effect; Relative Risk)`,
              caption: 'Observational studies observe naturally occurring exposures; Experimental studies actively intervene via randomization.',
            },
            table: {
              headers: ['Study Type', 'Direction & Unit', 'Measure of Association', 'Key Strength'],
              rows: [
                ['Descriptive', 'Population / Cases (Time, Place, Person)', 'Incidence & Prevalence rates', 'Formulates aetiological hypotheses; guides health planning.'],
                ['Case-Control', 'Retrospective (Disease → Exposure)', 'Odds Ratio (OR)', 'Fast, inexpensive, ideal for rare diseases with long latency.'],
                ['Cohort', 'Prospective / Retrospective (Exposure → Disease)', 'Relative Risk (RR), Attributable Risk', 'Directly measures incidence; establishes temporal causality.'],
                ['RCT (Experimental)', 'Prospective with Randomization & Blinding', 'Absolute/Relative Risk Reduction, NNT', 'Gold standard for proving efficacy of vaccines and treatments; minimizes bias/confounding.'],
              ],
            },
          },
        ],
      },
      {
        number: 2,
        question: 'What is family planning ? Write about different contraceptive methods ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Scope of Family Planning (WHO Expert Committee)',
            paragraphs: [
              'Family planning is a way of thinking and living that is adopted voluntarily, upon the basis of knowledge, attitudes, and responsible decisions by individuals and couples, in order to promote the health and welfare of the family group and thus contribute effectively to the social development of a country.',
            ],
            bullets: [
              'Core Objectives: Avoid unwanted births, bring about wanted births, regulate intervals between pregnancies (spacing ≥3 years), control time of births relative to parental age, and determine number of children in the family.',
            ],
          },
          {
            heading: '2. Classification of Contraceptive Methods (Basket of Choice — India NFWP)',
            table: {
              headers: ['Category', 'Methods & Examples', 'Mechanism & Key Features'],
              rows: [
                [
                  'I. Spacing — Barrier Methods',
                  'Physical: Male condom (Nirodh), Female condom, Diaphragm, Cervical cap. Chemical: Spermicides (Nonoxynol-9).',
                  'Prevents sperm entry into uterus. Condoms uniquely provide dual protection against both pregnancy and STIs/HIV.',
                ],
                [
                  'II. Spacing — Intra-Uterine Devices (IUCDs)',
                  '2nd Gen Copper: CuT-380A (effective 10 yrs), CuT-375 (5 yrs). 3rd Gen Hormonal: LNG-IUS (Mirena, 5–8 yrs).',
                  'Copper ions induce sterile foreign-body reaction & spermicidal effect; LNG-IUS thickens cervical mucus & thins endometrium. Reversible long-acting (LARC).',
                ],
                [
                  'III. Spacing — Hormonal Methods',
                  'Oral: COCs (Mala-N), POPs, Weekly non-steroidal Centchroman (Chhaya). Injectable: DMPA (Antara — 150 mg IM every 3 months). Implants (Subdermal), Vaginal rings, Patches.',
                  'Inhibits ovulation via HPO-axis suppression & thickens cervical mucus. Highly effective spacing.',
                ],
                [
                  'IV. Spacing — Natural / Behavioural',
                  'Lactational Amenorrhoea Method (LAM — first 6 months exclusive breastfeeding), Safe Period (Rhythm), Basal Body Temperature, Cervical Mucus (Billings), Coitus Interruptus.',
                  'No hormones or devices, zero cost, but higher typical-use failure rate.',
                ],
                [
                  'V. Emergency Contraception',
                  'Levonorgestrel 1.5 mg single oral dose (within 72 hrs), Ulipristal acetate (120 hrs), Cu-IUCD insertion within 5 days.',
                  'Prevents/delays ovulation or implantation after unprotected intercourse.',
                ],
                [
                  'VI. Terminal (Permanent) Methods',
                  'Male: No-Scalpel Vasectomy (NSV — occlusion of vas deferens; backup needed for 3 months/20 ejaculations). Female: Tubectomy (Minilap / Laparoscopic sterilization).',
                  'Permanent contraception for couples with completed family; failure rate <0.5%.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'Write notes on the following :',
        subLines: ['(a) Balanced diet', '(b) Vital statistics'],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(a) Balanced Diet (10 Marks)',
            bullets: [
              'Definition: A diet containing all essential nutrients (carbohydrates, proteins, fats, vitamins, minerals, fibre, water) in adequate quantities and right proportions to meet daily physiological needs and maintain a safety reserve.',
              'ICMR–NIN My Plate for the Day Principles: Half the plate filled with vegetables & fruits (~400–500 g/day), ~25% whole cereals/millets, ~25% pulses/legumes/egg/fish/milk, moderate healthy visible fats (~25–30 g/day), minimal added sugar & salt (<5 g/day).',
              'Factors Determining Individual Requirement: Age, sex, body weight, physical activity (sedentary/moderate/heavy), physiological state (pregnancy, lactation, growth, convalescence), and climate.',
              'Consequences of Imbalanced Diet: Undernutrition (PEM, stunting, anaemia, xerophthalmia) OR Overnutrition (obesity, Type 2 diabetes, hypertension, dyslipidaemia).',
            ],
          },
          {
            heading: '(b) Vital Statistics (10 Marks)',
            bullets: [
              'Definition: Systematic collection, compilation, analysis, and interpretation of numerical data concerning vital life events—births, deaths, foetal deaths, marriages, divorces, and migrations—within a defined population.',
              'Major Sources in India: (1) Decennial Census (every 10 years, Registrar General of India), (2) Civil Registration System (CRS — Registration of Births & Deaths Act 1969, mandatory within 21 days), (3) Sample Registration System (SRS — dual-record system providing most reliable annual national/state birth, death & IMR estimates), (4) NFHS (National Family Health Survey), and (5) Hospital/HMIS records.',
              'Key Vital Rates & Formulae: Crude Birth Rate (CBR = Live births / Mid-year pop × 1000), Crude Death Rate (CDR = Deaths / Mid-year pop × 1000), Infant Mortality Rate (IMR = Infant deaths <1 yr / Live births × 1000), Maternal Mortality Ratio (MMR = Maternal deaths / Live births × 1,00,000), and General Fertility Rate (GFR).',
              'Public Health Uses: Measures community health status, tracks demographic transition, evaluates effectiveness of national health programmes, and guides resource allocation.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Write short notes on any four :',
        subLines: [
          '(a) Iceberg phenomenon',
          '(b) UNICEF',
          '(c) Level of Prevention',
          '(d) Purification of water',
          '(e) Sanitation of fair and festivals',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(a) Iceberg Phenomenon of Disease (5 Marks)',
            diagram: {
              title: 'Iceberg of Disease in a Community',
              ascii: `             /\\        <-- TIP (Visible to Clinician)
            /  \\           Clinical, diagnosed, symptomatic cases
  ~~~~~~~~~/~~~~\\~~~~~~~~~ WATERLINE (Demarcation: Apparent vs Unapparent)
          /      \\
         /        \\    <-- SUBMERGED PORTION (Hidden Reservoir — Epidemiologist’s Focus)
        /          \\       Subclinical, mild, undiagnosed cases, carriers,
       /____________\\      latent infections, pre-hypertensives / pre-diabetics`,
              caption: 'Exceptions lacking a submerged portion: Rabies, Tetanus, and Measles (nearly all infected cases manifest clinically).',
            },
            bullets: [
              'Public Health Significance: Treating only clinically visible cases fails to halt transmission; active screening, surveillance, and carrier detection are needed to uncover the submerged portion (seen prominently in Diabetes, Hypertension, Polio, Typhoid, HIV, COVID-19).',
            ],
          },
          {
            heading: '(b) UNICEF (5 Marks)',
            bullets: [
              'Overview: United Nations International Children’s Emergency Fund (now United Nations Children’s Fund), established in 1946; Headquarters in New York; Regional Office for South Asia in Kathmandu (India country office in New Delhi).',
              'GOBI-FFF Strategy: Growth monitoring, Oral rehydration (ORT), Breastfeeding, Immunization — plus Female education, Family spacing, and Food supplementation.',
              'Role in India: Supported BCG/immunization cold chain, ICDS, Universal Salt Iodization, WASH (safe water & Swachh Bharat sanitation), Polio eradication, and maternal–newborn care (SNCUs).',
            ],
          },
          {
            heading: '(c) Levels of Prevention (5 Marks)',
            table: {
              headers: ['Level', 'Target Phase', 'Modes of Intervention & Examples'],
              rows: [
                ['Primordial', 'Before risk factors emerge', 'Preventing emergence of risky lifestyles (school anti-tobacco/healthy diet education).'],
                ['Primary', 'Pre-pathogenesis (risk present)', 'Health promotion (sanitation, nutrition) & Specific protection (immunization, chemoprophylaxis, helmets).'],
                ['Secondary', 'Early pathogenesis', 'Early diagnosis (screening — Pap smear, BP/sugar check, sputum AFB) & Prompt treatment (DOTS, MDT).'],
                ['Tertiary', 'Late pathogenesis / sequelae', 'Disability limitation (cataract surgery, foot care in leprosy/diabetes) & Rehabilitation (physiotherapy, vocational training).'],
              ],
            },
          },
          {
            heading: '(d) Purification of Water (5 Marks)',
            bullets: [
              'Large-Scale (Municipal) Purification: (1) Storage (natural sedimentation, 90% bacterial die-off in 5–7 days), (2) Filtration — Slow Sand Filter (biological “Schmutzdecke” vital layer; 99.9% bacteria removed) OR Rapid Sand Filter (alum coagulation → rapid mixing → flocculation → sedimentation → sand filtration → backwashing), and (3) Disinfection (Chlorination leaving free residual chlorine ≥0.5 mg/L after 1 hour contact time).',
              'Small-Scale (Household) Purification: Boiling (rolling boil 10–20 min), Chemical disinfection (bleaching powder, chlorine tablets — 0.5 g per 20 L, iodine), Ceramic/Berkefeld filters, UV/RO purifiers, and SODIS (solar disinfection).',
            ],
          },
          {
            heading: '(e) Sanitation of Fairs and Festivals (5 Marks)',
            bullets: [
              'Mass gatherings (e.g., Kumbh Mela, temple fairs) carry acute epidemic risk (cholera, gastroenteritis, typhoid, respiratory outbreaks).',
              'Key Public Health Measures: (1) Safe site selection (high dry ground away from swamps); (2) Safe chlorinated water supply (≥15–20 L/person/day, protected standposts, zero open wells); (3) Sanitary excreta disposal (trench/bore-hole/bio-toilets located downwind & >15 m from water sources, 1 seat per 50–100 persons); (4) Solid waste collection & daily incineration/burial; (5) Food hygiene inspection of stalls & community kitchens (covering food from flies, medical check of food handlers); (6) Vector control (anti-larval & fogging); (7) Temporary medical posts, isolation tents, ambulance, and epidemic surveillance.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'What are different methods of excreta disposal ? Write about working of sewage treatment plant.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Public Health Importance & Methods of Excreta Disposal',
            paragraphs: [
              'Improper disposal of human excreta breaks the sanitation barrier and transmits faecal–oral diseases via the 5 Fs (Fluids, Fingers, Flies, Fields, Food) — causing cholera, typhoid, dysentery, hepatitis A/E, polio, and helminthiasis.',
            ],
            table: {
              headers: ['Setting', 'Methods of Excreta Disposal'],
              rows: [
                [
                  'Unsewered Areas (Rural / Semi-Urban)',
                  '(1) Service type (conservancy — obsolete/banned). (2) Non-service (Sanitary Latrines): Bore-hole latrine, Dug-well/Pit latrine, Water-seal latrines (PRAI, RCA, Sulabh Shauchalaya twin-pit pour-flush latrine — best for rural India), Septic Tank, Aqua Privy. (3) Camps/Fairs: Shallow trench, Deep trench, Pit latrine.',
                ],
                [
                  'Sewered Areas (Urban Water-Carriage System)',
                  'Household water-closet → underground sewerage network → Modern Sewage Treatment Plant (Primary + Secondary biological treatment) → safe effluent disposal (river dilution, land irrigation/sewage farming) & sludge digestion.',
                ],
              ],
            },
          },
          {
            heading: '2. Working of a Modern Sewage Treatment Plant (STP)',
            diagram: {
              title: 'Flowchart of Modern Sewage Treatment Plant (Activated Sludge / Trickling Filter)',
              ascii: `  RAW SEWAGE ──► [1. SCREENING] (Metal bars remove rags/sticks)
                        │
                        ▼
                 [2. GRIT CHAMBER] (Detritus tank settles sand/gravel)
                        │
                        ▼
                 [3. PRIMARY SEDIMENTATION TANK] (6–8 hrs; removes 50–70% solids as Primary Sludge)
                        │
         ┌──────────────┴──────────────┐
         ▼ (Liquid Effluent)           ▼ (Primary Sludge)
  [4. BIOLOGICAL / SECONDARY]     [SLUDGE DIGESTER]
   • Trickling Filter (Zoogleal    (Anaerobic digestion →
     layer aerobic oxidation) OR    Methane biogas + safe
   • Activated Sludge Process       manure/sludge drying beds)
     (Aeration tank 6–8 hrs)
         │
         ▼
  [5. SECONDARY SEDIMENTATION TANK] (Humus / Activated sludge settled)
         │
         ▼
  [6. CHLORINATION / EFFLUENT DISPOSAL] (Safe discharge to river or land irrigation)`,
              caption: 'Primary treatment is physical (removes suspended solids); Secondary treatment is biological aerobic oxidation (reduces BOD by 85–95%).',
            },
            bullets: [
              'Primary Treatment: Screening removes floating debris → Grit chamber settles heavy mineral grit → Primary sedimentation tank (retention 6–8 hrs) settles 50–70% suspended organic solids and reduces BOD by ~30–40%.',
              'Secondary (Biological) Treatment: Aerobic bacteria oxidize dissolved organic matter into stable nitrates, sulphates, CO₂, and water either via Trickling Filter (percolating stone bed coated with zoogleal film) or Activated Sludge Process (aeration tank mixed with recycled activated sludge — compact and higher efficiency, 90–95% BOD reduction).',
              'Sludge Disposal & Final Effluent Check: Anaerobic sludge digestion generates methane gas (fuel) and odourless manure; treated effluent must meet BOD <20–30 mg/L and suspended solids <30 mg/L before river/agricultural discharge.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2019_P214_VERBATIM,
};

/* ============================================================================
 * 3. P-390 — B.H.M.S. (Fourth Prof.) Main Examination, Dec. – 2018 (Old Course)
 *    Source: Uploaded PDF Page 9 — INCOMPLETE (Page 1 of 2 Only; Q.5 missing)
 * ========================================================================== */

export const SPM_2018_P390_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2018-p390',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2018,
  examSession: 'December 2018',
  examType: 'Regular',
  paperNumber: 'P-390 (Old Course — Page 1 of 2 Only)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title:
    'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Main Examination, Dec. – 2018 (P-390, Old Course · Page 1 of 2)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 9 (Header reads Total Printed Pages : 2) · Time: Three Hours · Maximum Marks: 100 · Questions 1–4 extracted verbatim; Page 2 (Question 5) is absent from uploaded PDF.',
  incompleteNotice:
    'Page 2 Missing (Needs Verification) — The header states “Total Printed Pages : 2”, but only Page 1 (Questions 1 to 4) is included in the uploaded PDF. Question 5 (20 Marks) is not invented and remains unavailable until Page 2 is uploaded.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2018_P390_VERBATIM = `Total Printed Pages : 2
P-390
B. H. M. S. (Fourth Prof.) Main Examination, Dec. – 2018
COMMUNITY MEDICINE
(S. P. M.)
(Old Course)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. What is Epidemiology and its aims ? Describe in detail malaria Fever.            20
2. What is Family Planning ? Describe in detail.                                    20
3. What is Health ? Discuss in detail indicator of health.                          20
4. Write short notes on :                                                      4×5=20
   (i) Ideal well.
   (ii) Cohort Study.
   (iii) National Immunization schedule.
   (iv) ASHA.
   (v) Twenty(20) points programme.

[PAGE 2 MISSING IN UPLOADED PDF — QUESTION 5 NEEDS VERIFICATION]`;

export const SPM_2018_P390_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2018_P390_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 9 (Page 1 of 2 Only)',
    examLine: 'B. H. M. S. (Fourth Prof.) Main Examination, Dec. – 2018',
    subjectCodeLine: 'Paper Code: P-390 · Old Course',
    paperNameLine: 'COMMUNITY MEDICINE (S. P. M.)',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Maximum Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks. (Page 2 containing Q.5 missing from upload.)',
  },
  originalPageImages: [],
  sectionA: { heading: 'Objective / MCQ Section', subheading: 'No MCQs', instruction: '', questions: [] },
  sectionB: { heading: 'Section B', subheading: '', instruction: '', questions: [] },
  sectionC: {
    heading: 'Complete Extracted Paper (Original Sequence — Page 1 of 2)',
    subheading: 'Subjective Questions Q.1–Q.4 (Page 2 / Q.5 Missing in Upload)',
    instruction: 'Attempt all questions. All questions carry equal marks.',
    questions: [
      {
        number: 1,
        question: 'What is Epidemiology and its aims ? Describe in detail malaria Fever.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Epidemiology & Its Aims',
            paragraphs: [
              'Epidemiology is the study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to control health problems (John M. Last). Its three aims are: (1) describe distribution & magnitude of disease, (2) identify aetiological/risk factors, and (3) provide data for planning, implementing, and evaluating health services.',
            ],
          },
          {
            heading: '2. Epidemiology of Malaria',
            bullets: [
              'Causative Agent: Protozoan parasites of genus Plasmodium — P. vivax (most common in India, causes relapses via hepatic hypnozoites), P. falciparum (causes malignant/cerebral malaria & highest mortality), P. malariae, P. ovale, and P. knowlesi.',
              'Vector & Transmission: Bite of infective female Anopheles mosquito (A. culicifacies — rural India; A. stephensi — urban India; A. fluviatilis — foothills; A. minimus — NE India). Also transplacental and blood transfusion transmission.',
              'Incubation Period: P. falciparum 9–14 days (avg 12), P. vivax 8–17 days (avg 14), P. malariae 18–40 days.',
              'Environmental Determinants: Temperature 20–30°C, relative humidity ≥60%, monsoon/post-monsoon clean stagnant water breeding sites.',
            ],
          },
          {
            heading: '3. Clinical Features, Diagnosis & National Control (NCVBDC / National Framework for Malaria Elimination 2016–2030)',
            bullets: [
              'Classical Paroxysm (3 Stages): (1) Cold stage (15–60 min — intense rigors, chills), (2) Hot stage (2–6 hrs — high fever 40–41°C, flushed dry skin, headache), (3) Sweating stage (2–4 hrs — profuse drenching sweat, fever drops). Complications of P. falciparum: cerebral malaria, severe anaemia, hypoglycaemia, ARDS, renal failure, blackwater fever.',
              'Diagnosis: Gold standard — Thick & Thin peripheral blood smear (JSB/Giemsa stain) and bivalent Rapid Diagnostic Test (RDT — HRP-2 / pLDH).',
              'Treatment (National Drug Policy): P. vivax — Chloroquine (3 days) + Primaquine 0.25 mg/kg × 14 days (anti-relapse, contraindicated in G6PD deficiency/pregnancy/infants). Uncomplicated P. falciparum — Artemisinin-based Combination Therapy (ACT-SP across India; ACT-AL in North-East) + single-dose Primaquine (0.75 mg/kg on Day 2, gametocytocidal). Severe malaria — IV Artesunate.',
              'Prevention & Surveillance: Integrated Vector Management — IRS (synthetic pyrethroids/DDT), Long-Lasting Insecticidal Nets (LLINs), larvivorous fish (Gambusia/Guppy), source reduction; Surveillance indices: API (Annual Parasite Incidence), ABER (>10% target), SPR, and Pf%.',
            ],
          },
        ],
      },
      {
        number: 2,
        question: 'What is Family Planning ? Describe in detail.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition, Health Benefits & National Programme Evolution',
            paragraphs: [
              'Family planning enables couples and individuals to decide freely and responsibly the number and spacing of their children and to have the information, education, and means to do so (WHO). India launched the world’s first official National Family Planning Programme in 1952 (renamed Family Welfare Programme in 1977; integrated under RMNCAH+N / NHM, targeting Total Fertility Rate replacement level of 2.1).',
            ],
            bullets: [
              'Health Impact: Prevents high-risk pregnancies (“Too early <20 yrs, Too late >35 yrs, Too many >3, Too close <3 yrs”), directly lowering MMR, IMR, unsafe abortions, and maternal anaemia.',
              'India’s Expanded Contraceptive Basket (Mission Parivar Vikas): Condoms (Nirodh), Oral Pills (Mala-N, Chhaya), Injectable DMPA (Antara), IUCDs (CuT-380A, CuT-375, PPIUCD), Emergency Contraception (EzyPill), Male Sterilization (NSV), and Female Sterilization (Minilap/Laparoscopic).',
            ],
          },
          {
            heading: '2. Key Family Planning Evaluation Indicators',
            bullets: [
              'Couple Protection Rate (CPR): Percentage of eligible couples effectively protected against childbirth by any approved contraceptive method (Target >60% for NRR = 1).',
              'Pearl Index (Contraceptive Failure Rate): (Total accidental pregnancies / Total months of exposure) × 1,200 (expressed per 100 Woman-Years).',
              'Unmet Need for Family Planning: Married reproductive-age women wanting to space or limit births but not currently using any contraception.',
              'Cafeteria Approach: Offering full scientific information on every available method so couples voluntarily select the method best suited to their stage of life.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'What is Health ? Discuss in detail indicator of health.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Dimensions of Health (WHO, 1948)',
            paragraphs: [
              'WHO defines Health as “a state of complete physical, mental and social well-being and not merely an absence of disease or infirmity,” later expanded to include the ability to lead a “socially and economically productive life.” Key dimensions include Physical, Mental, Social, Spiritual, Emotional, and Vocational health.',
            ],
          },
          {
            heading: '2. Characteristics of an Ideal Health Indicator',
            bullets: [
              'Valid (measures what it is intended to measure), Reliable/Objective (consistent across observers), Sensitive (detects changes), Specific (reflects only the situation concerned), Feasible (obtainable), and Relevant (contributes to policy).',
            ],
          },
          {
            heading: '3. Classification of Health Indicators (Park’s PSM)',
            table: {
              headers: ['Category', 'Key Indicators & Public Health Significance'],
              rows: [
                ['1. Mortality Indicators', 'Crude Death Rate (CDR), Expectation of Life at Birth (positive summary indicator), Infant Mortality Rate (IMR — most sensitive index of socio-economic & health progress), Under-5 MR, Maternal Mortality Ratio (MMR), Case Fatality Rate, Proportional Mortality Rate.'],
                ['2. Morbidity Indicators', 'Incidence rate, Prevalence rate, Notification rates, OPD/Hospital admission rates, Spell of sickness / absenteeism.'],
                ['3. Disability Indicators', 'Sullivan’s Index (Life expectancy free of disability), HALE (Health-Adjusted Life Expectancy), DALY (Disability-Adjusted Life Years = YLL + YLD).'],
                ['4. Nutritional Status Indicators', 'Anthropometry of under-5 children (weight-for-age, height-for-age, MUAC), Low Birth Weight (<2.5 kg) proportion, prevalence of anaemia.'],
                ['5. Health Care Delivery Indicators', 'Doctor–Population ratio, Nurse–Population ratio, Population–Bed ratio, Population per PHC/Sub-Centre.'],
                ['6. Utilization Rates', 'Proportion of infants fully immunized, institutional delivery %, contraceptive prevalence rate, bed occupancy rate.'],
                ['7. Socio-Economic & Environmental', 'Per capita GNP, literacy rate, housing density, safe water & sanitation coverage, Air Quality Index (AQI).'],
                ['8. Composite Quality-of-Life Indices', 'PQLI (Physical Quality of Life Index) and HDI (Human Development Index — Life expectancy, Education, GNI per capita).'],
              ],
            },
          },
        ],
      },
      {
        number: 4,
        question: 'Write short notes on :',
        subLines: [
          '(i) Ideal well.',
          '(ii) Cohort Study.',
          '(iii) National Immunization schedule.',
          '(iv) ASHA.',
          '(v) Twenty(20) points programme.',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'Printed as “4×5=20” alongside 5 sub-items (i)–(v) on the original sheet; complete exam-oriented answers are provided for all 5 sub-items.',
        answerSections: [
          {
            heading: '(i) Ideal (Sanitary) Well (5 Marks)',
            bullets: [
              'Definition: A properly located, well-constructed, and protected well that yields safe, potable groundwater free from surface/subsoil contamination.',
              'Essential Features (Park’s PSM): (1) Location — ≥15 m (50 ft) away from any latrine, soakage pit, or manure heap and at higher elevation; (2) Lining — impervious brick/cement lining up to ≥6 m (20 ft) depth; (3) Parapet wall — raised ≥70–75 cm above ground; (4) Concrete platform — extending ≥1 m around well with gentle outward slope and pucca drain; (5) Complete concrete cover on top; (6) Hand-pump installed (no buckets/ropes); (7) Regular chlorination (double-pot method / Horrock’s apparatus).',
            ],
          },
          {
            heading: '(ii) Cohort Study (5 Marks)',
            bullets: [
              'Definition: Analytical observational study that starts with a disease-free group sharing a common characteristic (cohort), divides them into Exposed and Non-Exposed groups, and follows them forward over time to compare disease incidence (Cause → Effect).',
              'Types: Prospective (concurrent), Retrospective (historical), and Combined prospective–retrospective.',
              'Key Measures: Incidence in exposed (Ie), Incidence in non-exposed (Io), Relative Risk (RR = Ie / Io — strength of association), Attributable Risk (AR = [Ie − Io]/Ie × 100), Population Attributable Risk (PAR). Classic example: Framingham Heart Study; Doll & Hill smoking–lung cancer study.',
            ],
          },
          {
            heading: '(iii) National Immunization Schedule (NIS — India, UIP) (5 Marks)',
            table: {
              headers: ['Age / Target', 'Vaccines Administered (UIP India)'],
              rows: [
                ['Pregnant Women', 'Td-1 (early pregnancy), Td-2 (4 wks later), or Td-Booster (if 2 doses received within last 3 yrs).'],
                ['At Birth', 'BCG (0.1 mL ID left upper arm), OPV-0 (2 drops oral), Hepatitis B Birth Dose (0.5 mL IM within 24 hrs).'],
                ['6, 10 & 14 Weeks', 'OPV-1,2,3; Pentavalent-1,2,3 (DPT+HepB+Hib); Rotavirus-1,2,3; fIPV (6 & 14 wks + 9 mo); PCV (6 & 14 wks + 9 mo booster).'],
                ['9–12 Months', 'MR-1 (0.5 mL SC), JE-1 (endemic districts), PCV-Booster, fIPV-3, Vitamin A 1st dose (1 lakh IU).'],
                ['16–24 Months', 'MR-2, JE-2, DPT Booster-1, OPV Booster, Vitamin A 2nd dose (2 lakh IU, then every 6 months up to 5 yrs).'],
                ['5–6 Years & 10 / 16 Years', 'DPT Booster-2 (5–6 yrs); Td at 10 years and Td at 16 years.'],
              ],
            },
          },
          {
            heading: '(iv) ASHA — Accredited Social Health Activist (5 Marks)',
            bullets: [
              'Overview: Trained female community health volunteer instituted under NRHM (2005) — 1 ASHA per 1,000 rural population (relaxed in tribal/hilly areas). Selected from the village itself, preferably married/widowed/divorced woman aged 25–45 years with minimum 8th/10th standard education.',
              'Key Roles & Responsibilities: Acts as bridge between community and public health system; promotes institutional deliveries (JSY), antenatal/postnatal home visits (HBNC), immunization mobilization, distributes ORS/IFA/condoms/OCPs/malaria RDTs, DOTS provider, fills NCD CBAC forms, and receives performance-based incentives.',
            ],
          },
          {
            heading: '(v) Twenty (20) Point Programme (5 Marks)',
            bullets: [
              'Overview: Socio-economic poverty-alleviation and welfare initiative first launched by Government of India in 1975 and restructured in 1982, 1986, and 2006 (TPP-2006) to improve quality of life of rural poor and vulnerable sections.',
              'Health-Relevant Points: Poverty eradication (Garibi Hatao), food security (PDS), clean drinking water (Peya Jal), Health for All (controlling communicable/NCDs, strengthening PHCs/CHCs), Maternal & Child welfare, Housing for all, Slum improvement, Environmental protection, and Welfare of SC/ST/women/youth.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2018_P390_VERBATIM,
};

/* ============================================================================
 * 4. P-110 — B.H.M.S. (Fourth Prof.) Examination – December, 2017 (Old Course)
 *    Source: Uploaded PDF Page 14 (Total Printed Page: 1)
 * ========================================================================== */

export const SPM_2017_P110_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2017-p110',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2017,
  examSession: 'December 2017',
  examType: 'Not Specified',
  paperNumber: 'P-110 (Old Course)',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Examination – December, 2017 (P-110, Old Course)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 14 (Total Printed Page: 1) · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2017_P110_VERBATIM = `Total Printed Page : 1
P-110
B. H. M. S. (Fourth Prof.) Examination – December, 2017
COMMUNITY MEDICINE
(S. P. M.)
(Old Course)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. Describe in details 'Balance Diet' Deficiency disease and describe the substance with refrence to sources, type, daily requirement and role in Metabolic activities responsible for producing corneal opacity ?  20
2. Define Epidemiology and describe your approach to prevent, treat and management communicable disease immediately after a natural disaster ?  20
3. Differentiate between (any four) :                                          4×5=20
   (a) Air borne Disease & Water borne Disease
   (b) Primary Health Centere & Community Health Center.
   (c) Antiseptics and Germicides
   (d) Mantoux Test & Schick Test
   (e) Rash Between Chicken Pox & Small Pox
4. Describe the concept of 'Personal Hygiene' in detail and establish the role of socio-economic factors & environment in respect of Health and Disease ?  20
5. Write short notes on (any four) :                                           4×5=20
   (a) W. H. O.
   (b) Level of Prevention
   (c) Methods of Centracaptive
   (d) Iceberg Phenomenon
   (e) Immunization Schedule`;

export const SPM_2017_P110_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2017_P110_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 14 (Total Printed Page : 1)',
    examLine: 'B. H. M. S. (Fourth Prof.) Examination – December, 2017',
    subjectCodeLine: 'Paper Code: P-110 · Old Course',
    paperNameLine: 'COMMUNITY MEDICINE (S. P. M.)',
    timeLine: 'Time : Three Hours ]',
    marksLine: '[ Maximum Marks : 100',
    generalNote: 'Note : Attempt all questions. All questions carry equal marks.',
  },
  originalPageImages: [],
  sectionA: { heading: 'Objective / MCQ Section', subheading: 'No MCQs', instruction: '', questions: [] },
  sectionB: { heading: 'Section B', subheading: '', instruction: '', questions: [] },
  sectionC: {
    heading: 'Complete Question Paper (Original Sequence)',
    subheading: 'Subjective Questions — All 5 Questions Compulsory (5 × 20 = 100 Marks)',
    instruction: 'Attempt all questions. All questions carry equal marks.',
    questions: [
      {
        number: 1,
        question:
          "Describe in details 'Balance Diet' Deficiency disease and describe the substance with refrence to sources, type, daily requirement and role in Metabolic activities responsible for producing corneal opacity ?",
        marks: 20,
        questionType: 'long_answer',
        editorialNote: 'Printed verbatim as “Balance Diet” and “refrence” on the original paper. The nutrient responsible for corneal opacity (xerophthalmia/keratomalacia → corneal scar) is Vitamin A.',
        answerSections: [
          {
            heading: '1. Balanced Diet & Major Nutritional Deficiency Diseases in India',
            bullets: [
              'Balanced Diet: Supplies all macronutrients (carbohydrates 55–65%, fats 20–30%, proteins 10–15%) and micronutrients in proper proportion for health and growth.',
              'Major Deficiency Diseases: Protein-Energy Malnutrition (Kwashiorkor & Marasmus), Nutritional Anaemia (Iron/Folate/B₁₂), Vitamin A Deficiency (Xerophthalmia/corneal blindness), Iodine Deficiency Disorders (Goitre, cretinism), Vitamin D Deficiency (Rickets/Osteomalacia), Vitamin B₁ (Beriberi), Niacin (Pellagra), Vitamin C (Scurvy), and Endemic Fluorosis.',
            ],
          },
          {
            heading: '2. Substance Responsible for Corneal Opacity — Vitamin A',
            bullets: [
              'Types / Forms: (1) Preformed Vitamin A (Retinoids — Retinol, Retinal, Retinoic acid) from animal foods; (2) Provitamin A (Carotenoids — chiefly β-carotene) from plant foods (conversion efficiency ~8:1 in Indian diets).',
              'Dietary Sources: Richest — Halibut/cod liver oil, animal liver, egg yolk, butter, whole milk, ghee; Plant — dark green leafy vegetables (spinach, amaranth, drumstick leaves), carrot, ripe mango, papaya, yellow pumpkin, red palm oil.',
              'Daily Requirement (ICMR–NIN RDA, μg Retinol/day): Infants 350 μg; Children (1–6 yrs) 390–510 μg; Adult Male 1,000 μg; Adult Female 840 μg; Pregnancy 900 μg; Lactation 950 μg.',
              'Metabolic & Physiological Roles: (1) Wald’s Visual Cycle — 11-cis-retinal combines with opsin in retinal rods to form Rhodopsin needed for dim-light vision; (2) Epithelial Differentiation — retinoic acid regulates gene expression maintaining moist mucus-secreting corneal & conjunctival epithelium (deficiency causes squamous metaplasia, keratinization, corneal ulceration/keratomalacia → irreversible corneal opacity/scar); (3) Anti-infective mucosal immunity and bone remodelling.',
              'WHO Xerophthalmia Progression & Treatment: XN (Night blindness) → X1A (Conjunctival xerosis) → X1B (Bitot’s spots) → X2 (Corneal xerosis) → X3A/X3B (Corneal ulceration/keratomalacia) → XS (Corneal scar/opacity). Treatment: Oral Vitamin A 2,00,000 IU on Day 0, Day 1, and Day 14 (half dose for 6–11 months).',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          'Define Epidemiology and describe your approach to prevent, treat and management communicable disease immediately after a natural disaster ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Epidemiology',
            paragraphs: [
              'Epidemiology is the study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to the control of health problems (John M. Last).',
            ],
          },
          {
            heading: '2. Epidemic Risks Immediately After Natural Disasters (Floods, Earthquakes, Cyclones)',
            bullets: [
              'Water- & Food-Borne Outbreaks: Cholera, acute watery diarrhoea, typhoid, Hepatitis A & E, leptospirosis (contaminated water & disrupted sanitation).',
              'Crowding-Related Air/Droplet Infections: Measles, acute respiratory infections (ARI), meningitis, scabies, conjunctivitis in relief camps.',
              'Vector-Borne & Wound Infections: Malaria, dengue, Japanese encephalitis (stagnant water) and tetanus/wound sepsis (earthquake/cyclone injuries).',
            ],
          },
          {
            heading: '3. Comprehensive Public Health Approach to Prevention, Treatment & Management',
            table: {
              headers: ['Intervention Pillar', 'Immediate Post-Disaster Actions'],
              rows: [
                ['1. Rapid Health Assessment & Surveillance', 'Establish daily syndromic disease surveillance (IDSP) in all relief camps for fever, watery diarrhoea, jaundice, rash, and ARI to detect outbreaks on Day 1.'],
                ['2. Safe Water & Sanitation (Top Priority)', 'Ensure ≥15–20 L/person/day chlorinated water (free residual chlorine ≥0.5–0.7 mg/L); construct temporary trench/portable sanitary latrines (1 per 20–50 people) away from water sources; safe solid-waste disposal.'],
                ['3. Shelter, Nutrition & Food Safety', 'Avoid overcrowding (≥3.5 m² floor space/person); provide safe cooked hot meals, infant feeding support, and Vitamin A supplementation.'],
                ['4. Targeted Immunization & Prophylaxis', 'Emergency Measles vaccination for children 6 months–15 years in crowded camps; Tetanus toxoid (Td) for trauma victims. Mass typhoid/cholera vaccination is generally NOT recommended over water/sanitation restoration.'],
                ['5. Vector Control', 'Residual insecticide spraying, larviciding stagnant pools, LLIN distribution, and prompt carcass disposal.'],
                ['6. Case Management & Triage', 'Set up camp medical clinics, oral rehydration corners (ORS + Zinc), isolation wards for suspected cholera/measles, essential drug kits, and ambulance referral to District Hospital.'],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'Differentiate between (any four) :',
        subLines: [
          '(a) Air borne Disease & Water borne Disease',
          '(b) Primary Health Centere & Community Health Center.',
          '(c) Antiseptics and Germicides',
          '(d) Mantoux Test & Schick Test',
          '(e) Rash Between Chicken Pox & Small Pox',
        ],
        marks: 20,
        questionType: 'differentiate',
        editorialNote: 'Printed verbatim as “Primary Health Centere” on the original paper. All five differentiations are provided in full.',
        answerSections: [
          {
            heading: '(a) Air-Borne Disease vs. Water-Borne Disease (5 Marks)',
            table: {
              headers: ['Feature', 'Air-Borne Disease', 'Water-Borne Disease'],
              rows: [
                ['Mode of Spread', 'Respiratory droplets, droplet nuclei (<5 μm), or infected dust.', 'Ingestion of water contaminated with human/animal excreta (faecal–oral).'],
                ['Portal of Entry', 'Respiratory tract (nose, throat, lungs).', 'Gastrointestinal tract (mouth).'],
                ['Epidemic Pattern', 'Rapid spread in overcrowded, poorly ventilated indoor spaces; winter peaks.', 'Explosive common-source outbreaks linked to shared water supply; monsoon peaks.'],
                ['Examples', 'Tuberculosis, Measles, Influenza, COVID-19, Chickenpox, Diphtheria, Pertussis.', 'Cholera, Typhoid, Bacillary/Amoebic Dysentery, Hepatitis A & E, Polio, Giardiasis.'],
                ['Key Control', 'Vaccination, masking, ventilation, early isolation, droplet precautions.', 'Safe chlorinated water, sanitary excreta disposal, handwashing, ORT.'],
              ],
            },
          },
          {
            heading: '(b) Primary Health Centre (PHC) vs. Community Health Centre (CHC) (5 Marks)',
            table: {
              headers: ['Feature', 'Primary Health Centre (PHC)', 'Community Health Centre (CHC)'],
              rows: [
                ['Population Norm (IPHS)', '30,000 (plains) / 20,000 (hilly/tribal).', '1,20,000 (plains) / 80,000 (hilly/tribal) — serves 4 PHCs.'],
                ['Level of Care', 'Primary care (first contact with Medical Officer).', 'Secondary care (First Referral Unit — FRU).'],
                ['Bed Strength', '4–6 inpatient observation beds.', '30 inpatient beds + Operation Theatre, Labour Room, X-ray & Lab.'],
                ['Medical Staffing', '1–2 Medical Officers (MBBS + AYUSH MO) + ~15 support staff.', '4 Specialists (Physician, Surgeon, ObGyn, Paediatrician) + ~25–30 staff.'],
              ],
            },
          },
          {
            heading: '(c) Antiseptics vs. Germicides (Disinfectants) (5 Marks)',
            table: {
              headers: ['Feature', 'Antiseptics', 'Germicides / Disinfectants'],
              rows: [
                ['Site of Application', 'Applied safely on LIVING tissues (skin, wounds, mucosa).', 'Applied on INANIMATE objects, surfaces, floors, instruments, excreta.'],
                ['Action', 'Destroys or inhibits growth of microorganisms without damaging host tissue.', 'Kills pathogenic vegetative microbes (and sometimes spores); too harsh/toxic for living tissues.'],
                ['Examples', 'Povidone-iodine (Betadine), Chlorhexidine, Savlon, 70% Alcohol, Dettol (dilute).', 'Sodium hypochlorite (bleach), Lysol, Phenol, Glutaraldehyde (2%), Formaldehyde.'],
              ],
            },
          },
          {
            heading: '(d) Mantoux Test vs. Schick Test (5 Marks)',
            table: {
              headers: ['Feature', 'Mantoux (Tuberculin) Test', 'Schick Test'],
              rows: [
                ['Disease Tested', 'Tuberculosis infection (cell-mediated hypersensitivity).', 'Diphtheria susceptibility / antitoxin immunity status.'],
                ['Antigen & Dose', '0.1 mL PPD-RT23 with Tween 80 (1 TU or 2 TU) intradermally on left forearm.', '0.2 mL diluted Diphtheria toxin (1/50 MLD) ID in test arm; heat-inactivated toxin in control arm.'],
                ['Reading Time', 'After 48–72 hours (measure transverse INDURATION, not erythema).', 'After 24–48 hrs and Day 4–7 (red flush/induration).'],
                ['Positive Result', 'Induration ≥10 mm (≥5 mm in HIV/immunocompromised) → M. tuberculosis infection.', 'Erythema on test arm only → Susceptible to diphtheria (lacks antitoxin).'],
              ],
            },
          },
          {
            heading: '(e) Rash of Chickenpox (Varicella) vs. Smallpox (Variola) (5 Marks)',
            table: {
              headers: ['Feature', 'Chickenpox (Varicella)', 'Smallpox (Variola — Eradicated 1980)'],
              rows: [
                ['Distribution', 'Centripetal (dense on trunk, spares palms & soles; axilla affected).', 'Centrifugal (dense on face, forearms, legs, palms & soles; axilla spared).'],
                ['Evolution / Crops', 'Pleomorphic — macules, papules, vesicles, crusts seen simultaneously in crops.', 'Monomorphic — all lesions at the SAME stage in a given area; single crop.'],
                ['Vesicle Nature', 'Superficial, unilocular, oval “dewdrop on a rose petal”, no umbilication.', 'Deep-seated, multilocular, hard “shotty”, characteristically umbilicated.'],
                ['Fever Pattern', 'Mild fever; persists briefly as rash appears.', 'Severe prodromal fever drops when rash erupts, rises again during pustulation.'],
              ],
            },
          },
        ],
      },
      {
        number: 4,
        question:
          "Describe the concept of 'Personal Hygiene' in detail and establish the role of socio-economic factors & environment in respect of Health and Disease ?",
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Concept & Pillars of Personal Hygiene',
            paragraphs: [
              'Personal hygiene encompasses daily self-care practices that preserve bodily cleanliness, prevent entry/transmission of pathogens, and promote physical, mental, and social dignity.',
            ],
            bullets: [
              'Hand Hygiene: Washing hands with soap and water at 5 critical times (before eating/cooking, after defaecation, after cleaning a child, after touching waste) reduces diarrhoeal deaths by ~40–50% and ARI by ~25%.',
              'Bathing, Skin, Hair & Nail Care: Daily bathing prevents pyoderma, scabies, ringworm, and pediculosis; trimming nails prevents faecal–oral ova carriage.',
              'Oral & Dental Hygiene: Twice-daily fluoridated brushing prevents dental caries, gingivitis, and halitosis.',
              'Menstrual Hygiene: Clean sanitary pads/cloth changed every 4–6 hours prevents reproductive tract infections (RTIs).',
              'Respiratory Etiquette, Sleep, Exercise & Clean Clothing: Covering coughs/sneezes, 7–8 hours restful sleep, daily physical activity, and avoiding tobacco/alcohol.',
            ],
          },
          {
            heading: '2. Role of Socio-Economic Factors in Health & Disease',
            bullets: [
              'Income & Poverty: Directly governs nutrition, safe housing, sanitation, and access to medical care (poverty is the single largest determinant of TB, PEM, and high IMR/MMR).',
              'Education (Especially Female Literacy): Educated mothers have markedly lower infant mortality, higher immunization uptake, better family planning, and healthier diets (e.g., Kerala model).',
              'Occupation & Employment: Determines income security and exposure to occupational hazards (silicosis, lead poisoning, industrial injuries, work stress).',
              'Cultural Beliefs & Family Structure: Dictates dietary taboos, breastfeeding practices, age at marriage, gender equity, and health-seeking behaviour.',
            ],
          },
          {
            heading: '3. Role of Environment in Health & Disease',
            bullets: [
              'Physical Environment: Safe water, sanitation, air quality, ventilation, housing (overcrowding spreads TB/ARI), noise, radiation, and climate (heatwaves, vector breeding).',
              'Biological Environment: Pathogens, arthropod vectors (mosquitoes, flies, fleas), animal reservoirs, and gut microbiome.',
              'Psychosocial Environment: Social support, community cohesion, workplace stress, urbanization, and migration — key drivers of depression, hypertension, and substance abuse.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write short notes on (any four) :',
        subLines: [
          '(a) W. H. O.',
          '(b) Level of Prevention',
          '(c) Methods of Centracaptive',
          '(d) Iceberg Phenomenon',
          '(e) Immunization Schedule',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'Printed verbatim as “Methods of Centracaptive” (standard spelling: Contraception) on the original paper. All 5 short notes are answered.',
        answerSections: [
          {
            heading: '(a) W.H.O. — World Health Organization (5 Marks)',
            bullets: [
              'Established 7 April 1948; HQ Geneva, Switzerland; India belongs to SEARO (New Delhi). Organs: World Health Assembly, Executive Board, Secretariat.',
              'Key Work: Global disease eradication/control (Smallpox eradicated 1980, Polio, TB, HIV), ICD-11 & International Health Regulations, essential medicines list, maternal–child health, and global health emergency coordination.',
            ],
          },
          {
            heading: '(b) Levels of Prevention (5 Marks)',
            bullets: [
              '1. Primordial: Prevents emergence of risk factors in healthy populations (healthy school lifestyles).',
              '2. Primary: Health promotion + specific protection (vaccination, safe water, iodized salt) before disease onset.',
              '3. Secondary: Early diagnosis (screening) & prompt treatment (halting disease progression & transmission).',
              '4. Tertiary: Disability limitation & medical/vocational/social rehabilitation.',
            ],
          },
          {
            heading: '(c) Methods of Contraception (5 Marks)',
            bullets: [
              'Spacing (Temporary): Barrier (condoms, diaphragm), IUCDs (CuT-380A, CuT-375, LNG-IUS), Hormonal (COCs Mala-N, POPs, weekly Chhaya, injectable DMPA Antara), Natural (LAM, rhythm), Emergency (LNG 1.5 mg).',
              'Terminal (Permanent): Male No-Scalpel Vasectomy (NSV) and Female Tubectomy (Minilap/Laparoscopy).',
            ],
          },
          {
            heading: '(d) Iceberg Phenomenon (5 Marks)',
            bullets: [
              'Visual metaphor comparing community disease burden to a floating iceberg: the small visible tip represents symptomatic, physician-diagnosed cases, while the vast submerged mass represents asymptomatic, subclinical, mild, undiagnosed cases and carriers.',
              'Prominent in Hypertension, Diabetes, Polio, Typhoid, HIV; absent in Rabies, Tetanus, and Measles. Highlights the essential role of community screening.',
            ],
          },
          {
            heading: '(e) National Immunization Schedule — UIP India (5 Marks)',
            bullets: [
              'Pregnancy: Td-1, Td-2 (or Td-Booster). At Birth: BCG, OPV-0, Hep-B birth dose.',
              '6, 10, 14 Weeks: OPV 1–3, Pentavalent 1–3, Rotavirus 1–3, fIPV (6 & 14 wks), PCV (6 & 14 wks).',
              '9–12 Months: MR-1, JE-1 (endemic), fIPV-3, PCV-Booster, Vit A 1st dose. 16–24 Months: MR-2, JE-2, DPT Booster-1, OPV Booster, Vit A 2nd dose. 5–6 Years: DPT Booster-2. 10 & 16 Years: Td.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2017_P110_VERBATIM,
};

export const SPM_2017_2020_PAPERS: UniversityPyqPaper[] = [
  SPM_2020_P300_PAPER,
  SPM_2019_P214_PAPER,
  SPM_2018_P390_PAPER,
  SPM_2017_P110_PAPER,
];

export const SPM_2017_2020_SOLUTIONS: Record<string, UniversityPyqSolutionRecord> = {
  [SPM_2020_P300_PAPER.id]: SPM_2020_P300_SOLUTION,
  [SPM_2019_P214_PAPER.id]: SPM_2019_P214_SOLUTION,
  [SPM_2018_P390_PAPER.id]: SPM_2018_P390_SOLUTION,
  [SPM_2017_P110_PAPER.id]: SPM_2017_P110_SOLUTION,
};
