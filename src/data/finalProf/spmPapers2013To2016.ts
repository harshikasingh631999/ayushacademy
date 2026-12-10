import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';
import {
  SPM_UPLOADED_PDF_BYTES,
  SPM_UPLOADED_PDF_FILENAME,
  SPM_UPLOADED_PDF_URL,
} from './spmPapers2017To2020';

/* ============================================================================
 * 5. P-184 — B.H.M.S. (Fourth Prof.) Supple./Main Examination, December – 2016
 *    Source: Uploaded PDF Page 1 (Total Printed Pages: 1)
 * ========================================================================== */

export const SPM_2016_P184_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2016-p184',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2016,
  examSession: 'December 2016',
  examType: 'Supplementary',
  paperNumber: 'P-184',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title:
    'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Supple./Main Examination, December 2016 (P-184)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 1 · Supple./Main Examination · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2016_P184_VERBATIM = `P-184
B.H.M.S. (Fourth Prof.) Supple./Main Examination, December – 2016
COMMUNITY MEDICINE (S. P. M.)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. How Homoeopathy System of Treatment Play a role to promotion of Health and Prevention of diseases in India ? Give some examples for describing ?                    (20)

2. As a physician what steps would you like to take to reduce I. M. R. & MMR (Mother Mortality Rate) in India ?                                                        (10 + 10 = 20)

3. Write short note on any four :                                              (4 × 5 = 20)
   (a) Problem village
   (b) Pasteurization
   (c) Water borne diseases
   (d) E. S. I.
   (e) National Immunization schedule

4. Write short notes on any four :                                             (4 × 5 = 20)
   (a) J. E.
   (b) P. F. A. Act
   (c) Chikungunya Fever
   (d) C. A. R. E.
   (e) Rubeola

5. Describe the Hospital Waste Management. Classify the Hospital waste in defferent colour code dustbins.                                                              (20)`;

export const SPM_2016_P184_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2016_P184_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 1',
    examLine: 'B.H.M.S. (Fourth Prof.) Supple./Main Examination, December – 2016',
    subjectCodeLine: 'Paper Code: P-184 · Supple./Main Examination',
    paperNameLine: 'COMMUNITY MEDICINE (S. P. M.)',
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
        question:
          'How Homoeopathy System of Treatment Play a role to promotion of Health and Prevention of diseases in India ? Give some examples for describing ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Conceptual Foundation — Hahnemann as a Pioneer of Preventive Medicine',
            paragraphs: [
              'Dr. Samuel Hahnemann laid the philosophical and practical foundations of preventive and social medicine in his Organon of Medicine (Aphorisms 4, 73, 77, 260–263) and Lesser Writings ("Friend of Health"). Aphorism 4 explicitly defines the physician as a "preserver of health" who knows the things that derange health and cause disease and how to remove them from healthy persons.',
              'Within India’s pluralistic healthcare system (Ministry of AYUSH, National Health Policy 2017, NHM co-location of AYUSH units at PHCs/CHCs/DHs, and Ayushman Arogya Mandirs), Homoeopathy contributes to affordable, safe, people-centered primary healthcare across urban and rural populations.',
            ],
          },
          {
            heading: '2. Role of Homoeopathy Across Levels of Prevention',
            table: {
              headers: ['Level of Prevention', 'Public Health Intervention Mode', 'Homoeopathic Role & Examples'],
              rows: [
                [
                  'Primordial & Primary (Health Promotion)',
                  'Lifestyle modification, hygiene, removing maintaining causes (Aph. 4, 77, 260–263)',
                  'Individualized diet/regimen counselling, stress reduction, anti-addiction support (Nux vomica, Tabacum, Avena sativa), constitutional care improving vitality and immunity in mothers and children.',
                ],
                [
                  'Primary (Specific Prophylaxis — Homoeoprophylaxis)',
                  'Genus Epidemicus & epidemic prophylaxis (Aph. 73, 100–102, 241)',
                  'Hahnemann used Belladonna in scarlet fever (1799) and Camphora/Cuprum/Veratrum in Asiatic cholera (1831). In India, CCRH/AYUSH issued Genus Epidemicus advisories (e.g., Belladonna–Calcarea carb–Tuberculinum [BCT] in Japanese Encephalitis in Andhra Pradesh/Telangana; Eupatorium perf. in Dengue/Chikungunya; Arsenicum album 30C during COVID-19 as immune-supportive advisory alongside standard precautions).',
                ],
                [
                  'Secondary Prevention (Early Diagnosis & Prompt Treatment)',
                  'Acute & chronic morbidity control in primary care',
                  'Safe, non-toxic, low-cost management of recurrent respiratory infections, allergic rhinitis, bronchial asthma, atopic dermatitis, IBS, migraine, osteoarthritis, hypothyroidism adjunct care, and childhood diarrhoea (with mandatory ORS).',
                ],
                [
                  'Tertiary Prevention (Disability Limitation & Rehabilitation)',
                  'Palliative & constitutional care in chronic/degenerative disorders',
                  'Constitutional and anti-miasmatic prescribing to prevent relapses, reduce steroid/analgesic dependence, improve quality of life in rheumatoid arthritis, post-stroke/neurological sequelae, and palliative oncology care.',
                ],
              ],
            },
          },
          {
            heading: '3. Integration of Homoeopathy in Indian Public Health Programmes',
            bullets: [
              'National AYUSH Mission (NAM) & NHM Mainstreaming: Co-location of Homoeopathic dispensaries in PHCs/CHCs/District Hospitals and upgradation of AYUSH Health & Wellness Centres (Ayushman Arogya Mandirs).',
              'NP-NCD (formerly NPCDCS) Integration: CCRH–Ministry of AYUSH collaborative pilot projects integrating Homoeopathy in management of lifestyle NCDs (hypertension, diabetes mellitus, dyslipidaemia) alongside lifestyle education.',
              'Swasthya Rakshan Programme (CCRH): Community outreach camps in adopted villages promoting sanitation, hygiene, preventive health education, and primary homoeopathic clinical services.',
              'MCH & School Health (RBSK): Homoeopathic Medical Officers serve in Mobile Health Teams under Rashtriya Bal Swasthya Karyakram (RBSK) screening the 4 Ds (Defects, Deficiencies, Diseases, Developmental delays) and managing common paediatric ailments.',
              'Anti-Miasmatic & Constitutional Prevention: Addressing inherited/acquired chronic predispositions (Psora, Sycosis, Syphilis) in childhood (e.g., Calcarea carb., Tuberculinum, Sulphur, Silicea) reduces recurrent infections and chronic disease progression.',
            ],
          },
          {
            heading: '4. Public Health Boundaries & Responsible Practice',
            bullets: [
              'Homoeopathic prophylaxis must complement—never replace—mandatory National Immunization Schedule vaccines, safe drinking water, vector control, ORS, or emergency allopathic/surgical care.',
              'Early referral of red-flag cases (severe dehydration, sepsis, obstructed labour, active smear-positive TB under NTEP, malignant emergencies) is an ethical duty of every AYUSH physician.',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          'As a physician what steps would you like to take to reduce I. M. R. & MMR (Mother Mortality Rate) in India ?',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: 'Part A: Steps to Reduce Infant Mortality Rate (IMR) in India (10 Marks)',
            paragraphs: [
              'Infant Mortality Rate (IMR) is the number of infant deaths (<1 year of age) per 1,000 live births in a given year. In India (SRS 2020), IMR is ~28 per 1,000 live births, with nearly two-thirds occurring in the neonatal period (NMR ~20/1,000). Leading causes: prematurity & low birth weight (LBW), birth asphyxia, neonatal sepsis/pneumonia, diarrhoea, and congenital anomalies.',
            ],
            bullets: [
              '1. Antenatal Prevention of LBW & Prematurity: Early ANC registration (<12 weeks), minimum 4 ANC visits, maternal nutrition (+350 kcal/day), IFA & calcium supplementation (Anaemia Mukt Bharat), 2 doses of Td vaccine, and screening for GDM/PIH/syphilis/HIV.',
              '2. Skilled Birth Attendance & Essential Newborn Care: Institutional delivery with skilled birth attendant (SBA), clean delivery ("5 Cleans"), immediate drying/warming, delayed cord clamping, neonatal resuscitation (Navjaat Shishu Suraksha Karyakram — NSSK), and early initiation of breastfeeding within 1 hour of birth.',
              '3. Facility-Based & Home-Based Newborn Care: Establish/refer high-risk neonates to NBCCs (Newborn Care Corners), NBSUs (Newborn Stabilization Units), and SNCUs (Special Newborn Care Units); Kangaroo Mother Care (KMC) for LBW babies; Home-Based Newborn Care (HBNC) visits by ASHA (6 visits in institutional, 7 in home deliveries).',
              '4. Universal Immunization & Growth Monitoring: Complete Universal Immunization Programme (UIP / Mission Indradhanush) coverage against BCG, OPV/IPV, Pentavalent, Rotavirus, PCV, MR; exclusive breastfeeding for 6 months + timely complementary feeding.',
              '5. Management of Childhood Infections (IMNCI): Integrated Management of Neonatal and Childhood Illness (IMNCI), ORS + Zinc (14 days) for diarrhoea (IDCF), prompt antibiotics for ARI/pneumonia (SAANS initiative), Vitamin A prophylaxis, and Rashtriya Bal Swasthya Karyakram (RBSK).',
              '6. Socio-Economic & Birth Spacing Measures: Delay marriage (>18–20 years), spacing ≥3 years between births, maternal literacy, safe water & sanitation (Swachh Bharat Mission).',
            ],
          },
          {
            heading: 'Part B: Steps to Reduce Maternal Mortality Ratio (MMR) in India (10 Marks)',
            paragraphs: [
              'Maternal Mortality Ratio (MMR) is the number of maternal deaths (during pregnancy or within 42 days of termination of pregnancy from causes related to/aggravated by pregnancy) per 100,000 live births. India’s MMR has declined to ~97 per 100,000 live births (SRS 2018–20), progressing toward the SDG target (<70 by 2030). Direct causes: Postpartum Haemorrhage (PPH — #1, ~38%), Sepsis, Hypertensive disorders (Pre-eclampsia/Eclampsia), Obstructed labour, and Unsafe abortion. Indirect causes: Severe anaemia, heart disease, hepatitis, malaria.',
            ],
            table: {
              headers: ['Intervention Pillar', 'Clinical & Public Health Steps', 'National Programme Linkage'],
              rows: [
                [
                  'Quality Antenatal Care (ANC)',
                  'Minimum 4 ANC check-ups, BP/urine albumin/Hb testing, high-risk pregnancy (HRP) identification on 9th of every month, IFA + Calcium + Albendazole.',
                  'Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA), Anaemia Mukt Bharat (AMB).',
                ],
                [
                  'Safe Institutional Delivery & EmOC',
                  '100% skilled attendance, Partograph monitoring, Active Management of Third Stage of Labour (AMTSL — oxytocin 10 IU IM) to prevent PPH, 24×7 Basic & Comprehensive Emergency Obstetric Care (BEmOC/CEmOC) with blood bank & C-section readiness.',
                  'Janani Suraksha Yojana (JSY), LaQshya (Labour Room Quality), FRUs.',
                ],
                [
                  'Zero-Expense Transport & Referral',
                  'Eliminate the "Three Delays" (delay in deciding, reaching facility, receiving care) via free ambulance (108/102), free drugs, diagnostics, blood, and diet.',
                  'Janani Shishu Suraksha Karyakram (JSSK), SUMAN (Surakshit Matritva Aashwasan).',
                ],
                [
                  'Safe Abortion & Family Planning',
                  'Eliminate unsafe abortion via MTP Act services (MVA/medical abortion) and universal access to spacing/limiting contraception (PPIUCD, Antara, Chhaya).',
                  'RMNCAH+N, Mission Parivar Vikas.',
                ],
                [
                  'Postnatal Care & Death Audit',
                  '48-hour mandatory institutional stay post-delivery (detects PPH/eclampsia/sepsis), postnatal home visits, and Maternal Death Surveillance & Response (MDSR) audit.',
                  'MDSR Guidelines, HBNC/HBYC.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'Write short note on any four :',
        subLines: [
          '(a) Problem village',
          '(b) Pasteurization',
          '(c) Water borne diseases',
          '(d) E. S. I.',
          '(e) National Immunization schedule',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'All five sub-parts (a)–(e) are answered below for complete exam readiness (attempt any four in exam: 4 × 5 = 20 marks).',
        answerSections: [
          {
            heading: '(a) Problem Village (5 Marks)',
            paragraphs: [
              'Under India’s Rural Water Supply Programme (National Water Supply and Sanitation Programme / Accelerated Rural Water Supply Programme — now Jal Jeevan Mission), a "Problem Village" is defined as a rural habitation meeting any one of the following four official criteria (Park’s PSM):',
            ],
            bullets: [
              '1. Distance / Depth Criterion: No source of safe drinking water is available within a walking distance of 1.6 km (1 mile), OR water is available only at a depth of more than 15 metres (50 feet), OR in hilly areas at an elevation difference exceeding 100 metres.',
              '2. Biological / Endemic Disease Criterion: Available water sources are endemic to water-borne diseases such as cholera, guinea worm (dracunculiasis — now eradicated in India), or typhoid.',
              '3. Chemical Toxicity Criterion: Water sources contain excessive toxic chemicals — excess fluoride (>1.5 mg/L causing fluorosis), excess iron, arsenic (>0.01–0.05 mg/L), nitrates, or high salinity/brackishness.',
              '4. Social Inaccessibility: Safe water exists geographically but is socially inaccessible to marginalized sections (SC/ST habitations).',
              'Public Health Action: Prioritized under National Rural Drinking Water Programme (NRDWP) and Jal Jeevan Mission (Har Ghar Jal) for piped tap water (55 LPCD), defluoridation (Nalgonda technique), and community sanitation.',
            ],
          },
          {
            heading: '(b) Pasteurization (5 Marks)',
            paragraphs: [
              'Pasteurization is the heating of milk to such temperatures and for such periods of time as are required to destroy any pathogens (including Coxiella burnetii, Mycobacterium tuberculosis, Brucella, Salmonella) that may be present, while causing minimal changes in composition, flavour, and nutritive value (WHO / Park’s PSM).',
            ],
            table: {
              headers: ['Method', 'Temperature & Duration', 'Application'],
              rows: [
                ['Holder (Vat) Method', '63–66°C for at least 30 minutes, then rapidly cooled to <5°C', 'Small & rural dairies'],
                ['HTST (High Temperature Short Time)', '72°C for at least 15 seconds, then rapidly cooled to <4°C', 'Most widely used in large commercial dairies'],
                ['UHT (Ultra-High Temperature)', '125–138°C for a few seconds (1–2 sec), rapid cooling & aseptic packing', 'Long shelf-life tetra-pack milk (no refrigeration needed until opened)'],
              ],
            },
            bullets: [
              'Verification Tests of Pasteurization: (1) Phosphatase Test (most important — alkaline phosphatase is destroyed at pasteurization temp; negative test confirms proper pasteurization), (2) Standard Plate Count (<30,000 bacteria/mL), (3) Coliform Count (must be 0 in 1 mL — detects post-pasteurization contamination).',
            ],
          },
          {
            heading: '(c) Water Borne Diseases (5 Marks)',
            paragraphs: [
              'Water-borne diseases are illnesses caused by ingestion of water contaminated with pathogenic microorganisms (faeco-oral route) or harmful chemical substances. They account for a major share of preventable morbidity and child mortality in India.',
            ],
            bullets: [
              'Bacterial: Cholera (Vibrio cholerae), Typhoid & Paratyphoid fever (Salmonella Typhi/Paratyphi), Bacillary dysentery (Shigella), E. coli diarrhoea (ETEC/EPEC).',
              'Viral: Viral Hepatitis A and E, Poliomyelitis, Rotavirus gastroenteritis.',
              'Protozoal: Amoebiasis (Entamoeba histolytica), Giardiasis (Giardia lamblia), Cryptosporidiosis.',
              'Helminthic: Roundworm (Ascaris), Whipworm (Trichuris), Hydatid disease (Echinococcus), Guinea worm (water-based, eradicated in India).',
              'Chemical Hazards: Dental & skeletal fluorosis (excess fluoride), arsenicosis (arsenic), methaemoglobinaemia / blue baby syndrome (nitrates >45 mg/L), lead poisoning.',
              'Prevention & Control: Safe protected water supply (filtration + chlorination with free residual chlorine ≥0.5 mg/L after 1 hour), sanitary excreta disposal, hand hygiene, safe food handling, and vaccination (Rotavirus, Typhoid, Hep A).',
            ],
          },
          {
            heading: '(d) E. S. I. — Employees’ State Insurance Act, 1948 (5 Marks)',
            paragraphs: [
              'The Employees’ State Insurance (ESI) Act, 1948 is a landmark social security legislation in India providing comprehensive health and cash protection to industrial/organized-sector workers and their dependents during sickness, maternity, disablement, and employment injury.',
            ],
            bullets: [
              'Scope & Coverage: Applies to non-seasonal factories employing ≥10 persons (extended to shops, hotels, cinemas, road transport, educational/medical institutions) covering employees earning up to ₹21,000/month (₹25,000 for persons with disabilities).',
              'Financing (Tripartite Contribution): Employer contributes 3.25% of wages; Employee contributes 0.75% of wages (exempt if daily wage ≤₹176); State Governments share 1/8th of medical care expenditure. Administered by ESI Corporation (ESIC).',
              'Benefits to Insured Persons (6 Major Benefits): (1) Medical Benefit — full outpatient, specialist, inpatient, drugs, and family care via ESI dispensaries/hospitals; (2) Sickness Benefit — 70% of wages up to 91 days/year (Extended Sickness Benefit up to 2 years for 34 long-term diseases like TB/cancer at 80% wages); (3) Maternity Benefit — 100% wages for 26 weeks; (4) Disablement Benefit — temporary (90% wages) & permanent (lifelong pension); (5) Dependants’ Benefit — 90% wages pension to family on fatal employment injury; (6) Funeral Expenses (₹15,000) & Rehabilitation.',
            ],
          },
          {
            heading: '(e) National Immunization Schedule (NIS — India, UIP) (5 Marks)',
            table: {
              headers: ['Age / Group', 'Vaccines Given', 'Route & Site'],
              rows: [
                ['Pregnant Women', 'Td-1 (early pregnancy), Td-2 (4 weeks later), or Td-Booster (if 2 doses within last 3 years)', 'IM — Upper arm'],
                ['At Birth', 'BCG, OPV-0 (within 15 days), Hepatitis B Birth dose (within 24 hrs)', 'BCG: ID left upper arm; OPV: Oral; Hep-B: IM anterolateral thigh'],
                ['6, 10 & 14 Weeks', 'OPV-1,2,3; Pentavalent-1,2,3 (DPT+HepB+Hib); Rotavirus-1,2,3; fIPV (6 & 14 wks); PCV (6 & 14 wks + 9 mo booster)', 'Penta/PCV: IM thigh; fIPV: ID right upper arm; OPV/RVV: Oral'],
                ['9–12 Months', 'MR-1 (Measles–Rubella), JE-1 (endemic districts), PCV-Booster, Vitamin A 1st dose (1 lakh IU)', 'MR: SC right upper arm; JE: SC left upper arm; Vit A: Oral'],
                ['16–24 Months', 'DPT Booster-1, OPV Booster, MR-2, JE-2, Vitamin A 2nd dose (2 lakh IU; then every 6 mo till 5 yrs)', 'DPT: IM thigh; MR/JE: SC upper arm'],
                ['5–6 Years & 10 / 16 Years', 'DPT Booster-2 (5–6 yrs); Td at 10 years and Td at 16 years', 'IM — Upper arm'],
              ],
            },
          },
        ],
      },
      {
        number: 4,
        question: 'Write short notes on any four :',
        subLines: [
          '(a) J. E.',
          '(b) P. F. A. Act',
          '(c) Chikungunya Fever',
          '(d) C. A. R. E.',
          '(e) Rubeola',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'All five sub-parts (a)–(e) are answered below for complete exam readiness (attempt any four in exam: 4 × 5 = 20 marks).',
        answerSections: [
          {
            heading: '(a) J. E. — Japanese Encephalitis (5 Marks)',
            bullets: [
              'Causative Agent: Japanese Encephalitis Virus (Flavivirus — Group B Arbovirus).',
              'Vector & Transmission Cycle: Transmitted by Culex tritaeniorhynchus (and C. vishnui group) breeding in paddy fields. Natural maintenance hosts: Ardeid water birds (herons, egrets). Amplifier host: Pigs (develop high viraemia without illness). Humans and horses are dead-end hosts.',
              'Epidemiology in India: Endemic in Gorakhpur/Eastern UP, Bihar, Assam, West Bengal, Andhra Pradesh, Telangana, Tamil Nadu, Karnataka (monsoon/post-monsoon peaks, mainly children <15 yrs).',
              'Clinical Features: Incubation period 5–15 days. Majority subclinical (1:300–1:1,000). Acute Encephalitis Syndrome (AES): sudden high fever, headache, vomiting, altered sensorium, convulsions, neck stiffness, coma. High case fatality (20–30%) and neurological sequelae in 30–50% survivors.',
              'Prevention & Control: Live attenuated SA 14-14-2 vaccine (2 doses under UIP at 9 months & 16–24 months in endemic districts), piggery segregation (>3 km from human dwellings), mosquito control (fogging, ITNs/LLINs), and early supportive ICU management (NVBDCP).',
            ],
          },
          {
            heading: '(b) P. F. A. Act — Prevention of Food Adulteration Act, 1954 (5 Marks)',
            bullets: [
              'Enactment & Objective: Enacted by the Parliament of India in 1954 (amended 1964, 1976, 1986) to protect consumers against impure, substandard, misbranded, and toxic adulterated foods, and to ensure uniform national food quality standards.',
              'Definition of Adulteration: Includes mixing inferior/injurious substances, abstracting essential constituents (e.g., removing milk fat), substituting cheaper materials (e.g., Argemone oil in mustard oil causing epidemic dropsy, Kesari dal/Lathyrus sativus in pulses causing neurolathyrism, Metanil yellow in turmeric), or selling decomposed/unhygienic food.',
              'Machinery & Penalties: Central Committee for Food Standards (CCFS), Central Food Laboratories (Kolkata, Mysuru, Ghaziabad, Pune), and Food Inspectors authorized to collect samples. Minimum imprisonment of 6 months and fine ₹1,000, escalating up to life imprisonment for adulteration causing grievous hurt or death.',
              'Current Legislative Update: The PFA Act, 1954 (along with 7 other food orders) was repealed and consolidated into the Food Safety and Standards Act (FSSA), 2006, implemented through FSSAI (Food Safety and Standards Authority of India).',
            ],
          },
          {
            heading: '(c) Chikungunya Fever (5 Marks)',
            bullets: [
              'Causative Agent & Vector: Chikungunya virus (Alphavirus, Togaviridae). Transmitted by daytime-biting Aedes aegypti (urban) and Aedes albopictus (peri-urban/rural) mosquitoes breeding in clean stagnant domestic water containers.',
              'Clinical Features: Incubation period 2–12 days (typically 3–7 days). Abrupt onset of high-grade fever with severe, crippling polyarthralgia/arthritis ("Chikungunya" = "that which bends up" in Makonde language) affecting small joints of hands, wrists, ankles, and knees; maculopapular rash, myalgia, headache, conjunctivitis. Rarely fatal, unlike Dengue, though chronic joint pain may persist for months.',
              'Diagnosis: RT-PCR (first 5 days) and IgM ELISA (after day 5). Rule out Dengue co-infection (check platelet count & haematocrit).',
              'Management & Control: No specific antiviral or commercial vaccine in routine UIP; supportive care (rest, hydration, paracetamol; avoid aspirin/NSAIDs until Dengue is excluded). Vector control via source reduction ("Dry Day" weekly), larviciding (Temephos), personal protection, and NVBDCP surveillance.',
            ],
          },
          {
            heading: '(d) C. A. R. E. — Cooperative for Assistance and Relief Everywhere (5 Marks)',
            bullets: [
              'Origin: Founded in 1945 in the USA as a non-governmental, non-sectarian international humanitarian relief organization originally sending "CARE Packages" to war-torn Europe.',
              'Operations in India: Began operations in India in 1950 (CARE-India), initially focused on supplementary food distribution and later shifting toward long-term health, nutrition, education, and livelihood development.',
              'Key Public Health Contributions in India: (1) Supported India’s Mid-Day Meal Programme and Integrated Child Development Services (ICDS) with food commodities (CSB — Corn Soya Blend, vegetable oil); (2) Maternal, Newborn & Child Health (MNCH) technical support (e.g., Bihar Technical Support Programme); (3) Nutrition & Anaemia control, HIV/AIDS prevention, disaster relief, and women’s empowerment.',
            ],
          },
          {
            heading: '(e) Rubeola (Measles) (5 Marks)',
            bullets: [
              'Agent & Epidemiology: Caused by RNA Paramyxovirus (Morbillivirus). Highly contagious (secondary attack rate >80%), transmitted by respiratory droplets from 4 days before to 4 days after rash onset. Incubation period: 10 days (to fever) and 14 days (to rash).',
              'Clinical Stages: (1) Prodromal Stage (3–4 days): Fever + "3 Cs" (Coryza, Cough, Conjunctivitis) + pathognomonic Koplik’s spots (bluish-white pinhead spots on red base on buccal mucosa opposite lower 2nd molars); (2) Eruptive Stage: Dusky red maculopapular rash starting behind ears → hairline → face → trunk → extremities (cephalocaudal spread), fading with brownish staining and branny desquamation; (3) Post-measles Stage: Weight loss, immunosuppression.',
              'Complications: Bronchopneumonia (commonest cause of death), otitis media, diarrhoea, Vitamin A deficiency/keratomalacia (blindness), acute encephalitis, and late Subacute Sclerosing Panencephalitis (SSPE).',
              'Prevention & Management: Live attenuated Measles–Rubella (MR) vaccine at 9–12 months and 16–24 months under UIP; therapeutic Vitamin A supplementation (2 doses on Day 1 & Day 2: 50,000 IU <6 mo; 100,000 IU 6–11 mo; 200,000 IU ≥1 yr) significantly reduces mortality and blindness.',
            ],
          },
        ],
      },
      {
        number: 5,
        question:
          'Describe the Hospital Waste Management. Classify the Hospital waste in defferent colour code dustbins.',
        marks: 20,
        questionType: 'long_answer',
        editorialNote: 'Printed verbatim as "defferent" on the original paper (standard spelling: "different").',
        answerSections: [
          {
            heading: '1. Definition & Composition of Hospital / Biomedical Waste (BMW)',
            paragraphs: [
              'Biomedical Waste (BMW) is any waste generated during diagnosis, treatment, or immunization of human beings or animals, or in research activities pertaining thereto, or in the production/testing of biologicals or health camps (Biomedical Waste Management Rules, 2016, amended 2018 & 2019 — Ministry of Environment, Forest and Climate Change, Govt. of India).',
            ],
            bullets: [
              'Non-Hazardous General Waste (75–85%): Comparable to domestic waste (paper, packaging, kitchen waste) — disposed via municipal solid waste system.',
              'Hazardous Biomedical Waste (15–25%): Infectious waste (~10–15%), sharps, pathological, pharmaceutical, cytotoxic, chemical, and radioactive waste — requires strict segregation and scientific treatment to prevent nosocomial infections (HBV, HCV, HIV), needle-stick injuries, and environmental pollution.',
            ],
          },
          {
            heading: '2. Steps of Hospital Waste Management',
            bullets: [
              '1. Segregation at Point of Generation (Most Crucial Step): Placing waste immediately into designated colour-coded, non-chlorinated bins/bags with biohazard symbol.',
              '2. Collection & On-Site Storage: Filled bags sealed at 3/4th capacity, bar-coded, transported via dedicated covered trolleys to a secure central BMW storage room. Maximum storage duration must NOT exceed 48 hours.',
              '3. Pre-Treatment at Source: Microbiology/biotechnology lab waste, blood bags, and live vaccines must be pre-treated (autoclaving/chemical disinfection using 1–2% sodium hypochlorite) before handing over to Common Bio-Medical Waste Treatment Facility (CBWTF).',
              '4. Final Treatment & Disposal: Incineration (850–1,050°C), autoclaving/microwaving + shredding, deep burial (only in rural/remote areas without CBWTF), encapsulation/sharps pit, or authorized recycling.',
              '5. Occupational Safety: Mandatory Hepatitis B & Tetanus vaccination for all healthcare & waste handlers, PPE (heavy-duty gloves, aprons, boots, masks), annual training, and accident/needle-stick injury register.',
            ],
          },
          {
            heading: '3. Colour-Coded Classification of Biomedical Waste (BMW Rules, 2016 — 4 Categories)',
            table: {
              headers: ['Colour Code & Container', 'Types of Waste Included', 'Treatment & Disposal Method'],
              rows: [
                [
                  'YELLOW (Non-chlorinated plastic bag / container)',
                  '(a) Human & animal anatomical waste (tissues, organs, placenta); (b) Soiled waste (cotton, dressings, blood-soaked plaster casts); (c) Expired/discarded medicines & cytotoxic drugs; (d) Chemical solid & liquid waste; (e) Discarded linen/mattresses contaminated with blood; (f) Microbiology/biotechnology lab waste & blood bags.',
                  'Incineration or Plasma Pyrolysis or Deep Burial (remote areas); pre-treatment (autoclaving) for lab waste & blood bags; cytotoxic drugs sent back to manufacturer or incinerated >1,200°C.',
                ],
                [
                  'RED (Non-chlorinated plastic bag / container)',
                  'Contaminated recyclable plastic waste: IV tubing, catheters, urine bags, syringes WITHOUT needles, vacutainers (cut), gloves, plastic bottles.',
                  'Autoclaving / Microwaving / Hydroclaving followed by shredding/mutilation → sent to authorized recyclers (NEVER incinerated to avoid dioxins/furans).',
                ],
                [
                  'WHITE (Translucent, puncture-proof, leak-proof, tamper-proof container)',
                  'Waste sharps including metals: Needles, syringes with fixed needles, scalpels, blades, lancets, broken/contaminated metal sharps.',
                  'Autoclaving / Dry heat sterilization followed by shredding or mutilation or encapsulation in metal container/cement concrete → iron foundry or designated concrete sharps pit.',
                ],
                [
                  'BLUE (Cardboard box with blue coloured marking / puncture-proof container)',
                  'Glassware (broken/discarded glass, medicine vials, ampoules — except cytotoxic vials which go to Yellow) and metallic body implants.',
                  'Disinfection (sodium hypochlorite or autoclaving/microwaving) → sent for authorized recycling.',
                ],
              ],
            },
            bullets: [
              'Note on General Non-Infectious Waste: Collected separately in Black/Green municipal bins (not part of hazardous BMW categories) for standard municipal disposal/composting.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2016_P184_VERBATIM,
};

/* ============================================================================
 * 6. P-202 — B.H.M.S. (Fourth Prof.) Examination, Dec. 2015
 *    Source: Uploaded PDF Page 16
 * ========================================================================== */

export const SPM_2015_P202_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2015-p202',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2015,
  examSession: 'December 2015',
  examType: 'Not Specified',
  paperNumber: 'P-202',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Examination, Dec. 2015 (P-202)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 16 · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2015_P202_VERBATIM = `P-202
B.H.M.S. (Fourth Prof.) Examination, Dec. 2015
COMMUNITY MEDICINE (S.P.M.)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. Describe natural history of disease in detail.                              (20)

2. What are surface infections. Describe any one in detail.                    (20)

3. What is BMW. Describe different category of it with its disposal & containers code.   (20)

4. Short notes :                                                               (5×4=20)
   (i) CET
   (ii) Hazards of noise pollution
   (iii) Refuse
   (iv) Temp. Inversion
   (v) Window Period

5. Short Answer :                                                              (5×4=20)
   (i) Social Physiology
   (ii) HDI
   (iii) IMR
   (iv) Anti Oxidant
   (v) 7th April`;

export const SPM_2015_P202_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2015_P202_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 16',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, Dec. 2015',
    subjectCodeLine: 'Paper Code: P-202',
    paperNameLine: 'COMMUNITY MEDICINE (S.P.M.)',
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
        question: 'Describe natural history of disease in detail.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition',
            paragraphs: [
              'Natural History of Disease refers to the uninterrupted progression of a disease process in an individual over time, from its earliest interaction with causative agents/risk factors in the environment to its final outcome (complete recovery, chronicity, disability, or death), in the absence of any medical intervention (Leavell & Clark / Park’s PSM).',
            ],
          },
          {
            heading: '2. Schematic Flowchart of Natural History of Disease & Levels of Prevention',
            diagram: {
              title: 'Natural History of Disease (Pre-Pathogenesis → Pathogenesis)',
              ascii: `=============================================================================
        PRE-PATHOGENESIS PHASE         |           PATHOGENESIS PHASE
     (Before man is involved)          |    (Disease process in human host)
---------------------------------------+-------------------------------------
  [Agent] <---> [Host] <---> [Env]     |  Entry of Agent -> Incubation Period
  Epidemiological Triad in Equilibrium |        |
        |                              |  Subclinical / Early Pathogenesis
  Disturbance of Equilibrium           |  ---- HORIZON OF CLINICAL DISEASE --
  (Disease Stimulus)                   |        |
                                       |  Clinical Illness -> Convalescence
                                       |        |
                                       |  Outcome: Recovery / Chronicity /
                                       |           Disability / Death
---------------------------------------+-------------------------------------
  PRIMARY PREVENTION                   |  SECONDARY         | TERTIARY
  - Health Promotion                   |  - Early Diagnosis | - Disability Limit.
  - Specific Protection                |  - Prompt Treatment| - Rehabilitation
=============================================================================`,
              caption: 'Adapted from Leavell & Clark model as presented in Park’s Textbook of Preventive and Social Medicine.',
            },
          },
          {
            heading: '3. Phase I — Pre-Pathogenesis Phase',
            bullets: [
              'Occurs before the disease agent enters or affects the human host ("man is in the midst of disease, not yet in the disease").',
              'Involves dynamic interaction of the Epidemiological Triad: Agent (biological, nutritional, physical, chemical, social), Host (age, sex, genetics, immunity, lifestyle), and Environment (physical, biological, psychosocial).',
              'As long as equilibrium exists, the individual remains healthy. Interaction of adverse agent-host-environment factors creates the disease stimulus.',
              'Intervention Possible: Primordial prevention (preventing emergence of risk factors) and Primary prevention (health promotion + specific protection like immunization, sanitation).',
            ],
          },
          {
            heading: '4. Phase II — Pathogenesis Phase',
            bullets: [
              'Begins with entry of the disease agent into a susceptible human host (or initiation of pathological cellular change in NCDs).',
              'Incubation / Latent Period: Multiplication of pathogen and tissue/physiological changes occur without overt symptoms (subclinical stage).',
              'Clinical Horizon: Point where signs and symptoms become clinically apparent (early illness → advanced disease). Note: Subclinical cases and carriers remain below the clinical horizon (Iceberg Phenomenon of Disease).',
              'Possible Outcomes: (1) Complete recovery, (2) Carrier state / chronicity, (3) Permanent disability/defect, or (4) Death.',
              'Intervention Possible: Secondary prevention (screening, early diagnosis, prompt treatment to halt progression and break transmission) and Tertiary prevention (disability limitation and physical/vocational/social/psychological rehabilitation).',
            ],
          },
          {
            heading: '5. Public Health Significance',
            bullets: [
              'Clarifies the exact "window of opportunity" for each preventive intervention (e.g., screening works best during the detectable pre-clinical phase).',
              'Explains the Iceberg Phenomenon (e.g., hypertension, diabetes, polio, tuberculosis) where clinical cases represent only the visible tip above the waterline.',
            ],
          },
        ],
      },
      {
        number: 2,
        question: 'What are surface infections. Describe any one in detail.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Classification of Surface Infections',
            paragraphs: [
              'Surface infections are communicable diseases transmitted primarily through direct or indirect contact with infected skin, mucous membranes, conjunctiva, or open wounds/abrasions (Park’s PSM).',
            ],
            bullets: [
              'Major Surface Infections in India: (1) Trachoma (Chlamydia trachomatis), (2) Tetanus (Clostridium tetani — wound surface infection), (3) Leprosy (Mycobacterium leprae), (4) Sexually Transmitted Diseases (Syphilis, Gonorrhoea, Chlamydia, Chancroid, Genital Herpes, Trichomoniasis), (5) HIV/AIDS, (6) Yaws (now eradicated in India), (7) Scabies & Fungal skin infections.',
            ],
          },
          {
            heading: '2. Detailed Description of One Surface Infection: LEPROSY (Hansen’s Disease)',
            bullets: [
              'Causative Agent: Mycobacterium leprae — acid-fast, weakly Gram-positive, obligate intracellular bacillus (rod-shaped, arranged in cigar-like bundles/globi); generation time 12–14 days; cannot be cultured on artificial media (grown in nine-banded armadillo & mouse footpad).',
              'Epidemiology & Transmission: Source is multibacillary (MB) untreated human cases. Portal of exit: chiefly nasal mucosa (droplets) and ulcerated skin lesions. Portal of entry: respiratory tract and abraded skin. Incubation period: 3–5 years (range 1–20 years). India achieved elimination as a public health problem (<1 case/10,000 population) nationally in Dec 2005 under NLEP, though pockets remain.',
              'Cardinal Signs of Leprosy (WHO — any ONE is diagnostic): (1) Hypopigmented or reddish skin patch(es) with definite loss of sensation (temperature, light touch, pain); (2) Thickened/enlarged peripheral nerve trunk (ulnar, common peroneal, greater auricular, radial cutaneous, posterior tibial) with sensory/motor loss; (3) Presence of acid-fast bacilli (AFB) in slit-skin smear.',
              'WHO Operational Classification (for Treatment): (a) Paucibacillary (PB): 1–5 skin lesions, ≤1 nerve trunk, smear negative; (b) Multibacillary (MB): ≥6 skin lesions, OR >1 nerve trunk involved, OR slit-skin smear positive (any number of lesions).',
              'Deformities & Reactions: Claw hand (ulnar/median nerve), foot drop (common peroneal), lagophthalmos/corneal ulcer (facial nerve), trophic plantar ulcers (posterior tibial). Lepra Reactions: Type 1 (Reversal — cell-mediated, in borderline) and Type 2 (Erythema Nodosum Leprosum / ENL — immune complex vasculitis, in LL/BL).',
            ],
          },
          {
            heading: '3. Multi-Drug Therapy (MDT — WHO / NLEP Regimen) & Control',
            table: {
              headers: ['Type', 'Adult Regimen (Monthly Supervised + Daily Self-Administered)', 'Duration'],
              rows: [
                ['Paucibacillary (PB)', 'Rifampicin 600 mg once/month + Dapsone 100 mg daily + Clofazimine 300 mg once/month & 50 mg daily (updated WHO 3-drug uniform MDT)', '6 months (6 blister packs within 9 months)'],
                ['Multibacillary (MB)', 'Rifampicin 600 mg once/month + Clofazimine 300 mg once/month & 50 mg daily + Dapsone 100 mg daily', '12 months (12 blister packs within 18 months)'],
              ],
            },
            bullets: [
              'National Leprosy Eradication Programme (NLEP): Free MDT at all PHCs/ASHA doorstep, Leprosy Case Detection Campaigns (LCDC), Post-Exposure Prophylaxis (PEP) with Single-Dose Rifampicin (SDR) for eligible contacts, Disability Prevention & Medical Rehabilitation (DPMR — MCR footwear, reconstructive surgery), and stigma reduction.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'What is BMW. Describe different category of it with its disposal & containers code.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Biomedical Waste (BMW)',
            paragraphs: [
              'Biomedical Waste (BMW) is any solid, liquid, or sharps waste generated during the diagnosis, treatment, or immunization of human beings or animals, or in research activities pertaining thereto, or in the production or testing of biologicals or health camps (Biomedical Waste Management Rules, 2016, MoEFCC, Govt. of India).',
            ],
          },
          {
            heading: '2. BMW Categories, Container Colour Codes & Treatment/Disposal (BMW Rules, 2016)',
            table: {
              headers: ['Category & Container Code', 'Type of Waste', 'Treatment & Disposal Method'],
              rows: [
                [
                  'YELLOW — Yellow-coloured non-chlorinated plastic bags / containers',
                  'Human anatomical waste, animal anatomical waste, soiled blood-contaminated waste (cotton, dressings, plaster), expired/discarded medicines & cytotoxic drugs, chemical waste, chemical liquid waste, discarded blood-stained linen, microbiology/biotechnology lab waste & blood bags.',
                  'Incineration / Plasma Pyrolysis / Deep Burial (rural); autoclaving pre-treatment for lab waste & blood bags; effluent treatment plant (ETP) for chemical liquid waste.',
                ],
                [
                  'RED — Red-coloured non-chlorinated plastic bags / containers',
                  'Contaminated recyclable plastic waste: IV tubes/sets, catheters, urine bags, syringes without needles, vacutainers, plastic bottles, gloves.',
                  'Autoclaving / Microwaving / Hydroclaving + shredding/mutilation → sent to authorized recyclers (never incinerated).',
                ],
                [
                  'WHITE (Translucent) — Puncture-proof, leak-proof, tamper-proof containers',
                  'Waste metal sharps: Needles, syringes with fixed needles, needles from needle-tip cutter, scalpels, blades, lancets.',
                  'Autoclaving / Dry heat sterilization + shredding/mutilation/encapsulation → iron foundry or concrete sharps pit.',
                ],
                [
                  'BLUE — Cardboard boxes with blue marking / puncture-proof containers',
                  'Broken/discarded glassware, medicine vials & ampoules (non-cytotoxic), metallic body implants.',
                  'Chemical disinfection (sodium hypochlorite) or autoclaving/microwaving → sent for authorized recycling.',
                ],
              ],
            },
          },
          {
            heading: '3. Key Operational Rules & Safety Requirements',
            bullets: [
              'Strict segregation at point of generation; bags sealed when 3/4th full; never mix BMW with general municipal waste.',
              'No untreated BMW shall be stored beyond 48 hours on hospital premises.',
              'Barcode tracking system for bags handed over to Common Bio-Medical Waste Treatment Facilities (CBWTFs).',
              'Mandatory immunization (Hepatitis B, Tetanus) and PPE for all hospital waste handlers.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Short notes :',
        subLines: [
          '(i) CET',
          '(ii) Hazards of noise pollution',
          '(iii) Refuse',
          '(iv) Temp. Inversion',
          '(v) Window Period',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(i) CET — Corrected Effective Temperature (4 Marks)',
            bullets: [
              'Definition: Corrected Effective Temperature (CET) is a comprehensive index of thermal comfort that integrates FOUR environmental factors — air temperature, relative humidity, air velocity, AND mean radiant heat (measured using a Vernon’s Globe Thermometer instead of an ordinary dry-bulb thermometer).',
              'Difference from Effective Temperature (ET): Ordinary ET combines only 3 factors (air temperature, humidity, air movement) and ignores radiant heat; CET improves upon ET by incorporating radiant heat, making it ideal for hot industries (furnaces, foundries, mines).',
              'Comfort Zone in India (CET): Pleasant & cool: 20°C; Comfortable & cool: 20–25°C; Comfortable: 25–27°C (77–80°F); Hot & uncomfortable: 27–28°C; Extremely hot: >28°C; Intolerable: >30°C.',
            ],
          },
          {
            heading: '(ii) Hazards of Noise Pollution (4 Marks)',
            bullets: [
              'Acceptable Noise Limit: Recommended maximum continuous occupational exposure is 85 dB for an 8-hour workday; exposure >160 dB can rupture the tympanic membrane immediately.',
              'Auditory Effects: (1) Auditory fatigue (at ~90 dB, 4,000 Hz dip with whistling/buzzing); (2) Temporary Threshold Shift (TTS); (3) Permanent Noise-Induced Hearing Loss (NIHL — irreversible damage to Organ of Corti hair cells, classical audiometric notch at 4,000 Hz).',
              'Non-Auditory Effects: Speech interference (300–500 Hz), annoyance/irritability, sleep disturbance, reduced work efficiency, and physiological stress (hypertension, tachycardia, peripheral vasoconstriction, elevated cortisol, pupil dilation, peptic ulcer exacerbation).',
              'Control: Engineering control at source, acoustic enclosures, zoning (green belts around hospitals/schools — silence zone ≤50 dB day / 40 dB night), ear plugs/ear muffs, periodic audiometry, and Noise Pollution Rules.',
            ],
          },
          {
            heading: '(iii) Refuse (4 Marks)',
            bullets: [
              'Definition: Refuse (solid waste) refers to unwanted or discarded dry solid waste material arising from domestic, street, commercial, industrial, and agricultural activities (excluding human excreta/nightsoil).',
              'Types: Garbage (putrescible kitchen/food waste), Rubbish (non-putrescible paper, plastic, glass, wood), Ashes, Street sweepings, Market/stable/industrial refuse.',
              'Health Hazards: Breeds flies, mosquitoes, and rodents; contaminates soil and groundwater via leachate; spreads typhoid, cholera, dysentery, plague; fire and odour nuisance.',
              'Methods of Disposal: Sanitary landfill / Controlled tipping (most satisfactory where land is available), Composting (Bangalore anaerobic method / Mechanical aerobic method), Incineration (best for hospital/combustible refuse), Manure pits (rural households), Burial (small camps), and Recycling/3Rs (Reduce, Reuse, Recycle).',
            ],
          },
          {
            heading: '(iv) Temp. Inversion — Temperature Inversion (4 Marks)',
            bullets: [
              'Definition: Normally, atmospheric air temperature decreases with increasing altitude (lapse rate ~6.5°C per km), allowing warm polluted surface air to rise and disperse. Temperature Inversion is a meteorological reversal in which a layer of warm air sits above cooler surface air, trapping pollutants close to the ground.',
              'Mechanism & Occurrence: Common on clear, calm winter nights (radiational cooling of ground) or in valleys surrounded by hills.',
              'Public Health Significance: Prevents vertical dispersion of smoke, SO₂, NOx, and PM2.5, creating dense toxic smog episodes. Historic disasters caused by temperature inversion: London Smog (1952 — ~4,000 excess deaths), Donora Pennsylvania (1948), Meuse Valley Belgium (1930), and severe winter smog in Delhi–NCR causing acute exacerbations of asthma, COPD, bronchitis, and cardiovascular mortality.',
            ],
          },
          {
            heading: '(v) Window Period (4 Marks)',
            bullets: [
              'Definition: The Window Period is the time interval between initial infection with a pathogen (classically HIV, HBV, or HCV) and the first appearance of detectable specific antibodies (seroconversion) or antigens in the blood using standard diagnostic tests.',
              'Duration in HIV: Typically 3–12 weeks for 3rd-generation antibody ELISA/rapid tests; reduced to ~2–4 weeks with 4th-generation Antigen–Antibody (p24 Ag + Ab) combo assays, and ~10–14 days with HIV RNA PCR (NAT).',
              'Public Health & Clinical Importance: During the window period, standard antibody tests give a FALSE-NEGATIVE result even though the infected individual has very high viral load and is highly infectious (capable of transmitting HIV via unsafe sex or blood transfusion). Hence blood banks use voluntary non-remunerated donors, 4th-gen ELISA/NAT screening, and repeat testing after 3 months following risky exposure.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Short Answer :',
        subLines: [
          '(i) Social Physiology',
          '(ii) HDI',
          '(iii) IMR',
          '(iv) Anti Oxidant',
          '(v) 7th April',
        ],
        marks: 20,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '(i) Social Physiology (4 Marks)',
            bullets: [
              'Definition: Social Physiology is the branch of social medicine/sociology that studies the normal structure, organization, functions, and dynamic processes of human society and social institutions (family, community, caste/class, economy, education, healthcare system) that maintain social harmony and collective health.',
              'Relation to Social Pathology & Social Therapy: Just as biological physiology studies normal body function before pathology, Social Physiology examines normal social functioning — enabling community physicians to recognize Social Pathology (poverty, illiteracy, crime, alcoholism, child labour, broken homes, gender discrimination) and apply Social Therapy (social security, health education, welfare legislation).',
            ],
          },
          {
            heading: '(ii) HDI — Human Development Index (4 Marks)',
            bullets: [
              'Definition: A composite socio-economic indicator developed by UNDP (introduced 1990 by Mahbub ul Haq & Amartya Sen) measuring average achievement in three basic dimensions of human development.',
              'Three Dimensions & Four Indicators: (1) Long and Healthy Life — Life expectancy at birth; (2) Knowledge / Education — Mean years of schooling (adults ≥25 yrs) and Expected years of schooling (children entering school); (3) Decent Standard of Living — Gross National Income (GNI) per capita (PPP US$).',
              'Scale & Formula: Calculated as the geometric mean of the three normalized dimension indices, ranging from 0 to 1 (Very High ≥0.800; High 0.700–0.799; Medium 0.550–0.699; Low <0.550). India lies in the Medium Human Development category (~0.644–0.685 in recent UNDP reports).',
            ],
          },
          {
            heading: '(iii) IMR — Infant Mortality Rate (4 Marks)',
            bullets: [
              'Definition: Number of deaths of infants under 1 year of age per 1,000 live births in a given area during a given calendar year.',
              'Formula: IMR = (Number of deaths of children <1 year in a year ÷ Total live births in the same year) × 1,000.',
              'Components: Neonatal Mortality Rate (NMR: 0–28 days; accounts for ~65–70% of IMR) + Post-Neonatal Mortality Rate (PNMR: 29 days–1 year).',
              'Public Health Significance: Considered the single most sensitive indicator of a nation’s socio-economic development, maternal-child healthcare quality, sanitation, and living standards. India’s IMR declined to ~28/1,000 live births (SRS 2020; Kerala ~6, MP ~43).',
            ],
          },
          {
            heading: '(iv) Anti Oxidant (4 Marks)',
            bullets: [
              'Definition: Antioxidants are protective substances (enzymatic and dietary/non-enzymatic) that neutralize Reactive Oxygen Species (ROS) / free radicals, preventing oxidative stress and cellular damage to lipids, proteins, and DNA.',
              'Classification: (1) Dietary Vitamins: Vitamin C (ascorbic acid — water-soluble), Vitamin E (α-tocopherol — lipid-soluble membrane protector), β-carotene / Vitamin A; (2) Minerals/Trace Elements (co-factors): Selenium (glutathione peroxidase), Zinc, Copper, Manganese (superoxide dismutase); (3) Phytochemicals: Polyphenols, flavonoids, lycopene (tomatoes), resveratrol, catechins (green tea), curcumin; (4) Endogenous Enzymes: Superoxide dismutase (SOD), Catalase, Glutathione peroxidase.',
              'Preventive Role: Protects against atherosclerosis/CHD, carcinogenesis, cataract/macular degeneration, accelerated ageing, and diabetic vascular complications. Best obtained from daily intake of ≥400 g colourful fruits and vegetables.',
            ],
          },
          {
            heading: '(v) 7th April — World Health Day (4 Marks)',
            bullets: [
              'Historical Significance: On 7th April 1948, the Constitution of the World Health Organization (WHO) formally came into force. Since 1950, 7th April is observed globally every year as World Health Day.',
              'Purpose & Observance: Each year WHO selects a priority global public health theme to mobilize political commitment, awareness campaigns, health rallies, free screening camps, and policy action worldwide (e.g., "Health for All", "Universal Health Coverage", "Our Planet, Our Health", "My Health, My Right").',
              'WHO Headquarters: Geneva, Switzerland; South-East Asia Regional Office (SEARO): New Delhi, India.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2015_P202_VERBATIM,
};

/* ============================================================================
 * 7. P-556 — B.H.M.S. (Fourth Prof.) Examination, December 2014
 *    Source: Uploaded PDF Page 8
 * ========================================================================== */

export const SPM_2014_P556_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2014-p556',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2014,
  examSession: 'December 2014',
  examType: 'Not Specified',
  paperNumber: 'P-556',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title: 'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Examination, December 2014 (P-556)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Page 8 · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2014_P556_VERBATIM = `P-556
B.H.M.S. (Fourth Prof.) Examination, December 2014
COMMUNITY MEDICINE (S.P.M.)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. Define Family Planning and discuss various methods of contraception for male & Female.   (20)

2. (A) What is STD's? Discuss their Sign & Symptoms along with Homoeopathic view.           (10×2=20)
   (B) Discuss about HIV/AIDS and the National AIDS Control Programme.

3. Discuss in brief-                                                           (4×5=20)
   (i) Genus Epidemicus
   (ii) Epidemiological Triad
   (iii) Levels of Prevention
   (iv) Homoeopathic Prophylaxis

4. Write about Prevalance, Prevention and control of :                         (4×5=20)
   (i) Diabetes
   (ii) Cancer
   (iii) Tuberculosis
   (iv) Hepatitis

5. Write Short Notes on :                                                      (5×4=20)
   (i) WHO
   (ii) UNICEF
   (iii) ASHA
   (iv) ICDS
   (v) NRHM`;

export const SPM_2014_P556_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2014_P556_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Page 8',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, December 2014',
    subjectCodeLine: 'Paper Code: P-556',
    paperNameLine: 'COMMUNITY MEDICINE (S.P.M.)',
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
        question:
          'Define Family Planning and discuss various methods of contraception for male & Female.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. WHO Definition & Objectives of Family Planning',
            paragraphs: [
              'WHO Expert Committee (1971) defined Family Planning as "a way of thinking and living that is adopted voluntarily, upon the basis of knowledge, attitudes and responsible decisions by individuals and couples, in order to promote the health and welfare of the family group and thus contribute effectively to the social development of a country."',
            ],
            bullets: [
              'Core Objectives: (1) Avoid unwanted births, (2) Bring about wanted births, (3) Regulate intervals between pregnancies (spacing ≥3 years), (4) Control timing of births relative to parental age, (5) Determine family size. Scope also includes infertility counselling, genetic counselling, and sex education.',
              'India was the first country in the world to launch an official National Family Planning Programme (1952), now integrated into RMNCAH+N and Mission Parivar Vikas.',
            ],
          },
          {
            heading: '2. Classification of Contraceptive Methods (Male & Female)',
            table: {
              headers: ['Category', 'Male Methods', 'Female Methods'],
              rows: [
                [
                  'I. Spacing — Barrier Methods',
                  'Male Condom (Nirodh — latex/polyurethane; dual protection against pregnancy & STIs/HIV; Pearl Index 2–14).',
                  'Female Condom, Diaphragm (Dutch cap), Cervical cap, Vaginal sponge (Today), Spermicides (Nonoxynol-9).',
                ],
                [
                  'II. Spacing — Intra-Uterine Devices (IUCDs)',
                  'Not applicable.',
                  '2nd Gen Copper: CuT-380A (10 yrs, free in India), CuT-375 (5 yrs); 3rd Gen Hormonal: LNG-IUS / Mirena (5–8 yrs, releases levonorgestrel 20 μg/day). Can be inserted postpartum (PPIUCD).',
                ],
                [
                  'III. Spacing — Hormonal Methods',
                  'Investigational (RISUG / hormonal male contraception — not yet routine).',
                  'Combined OCPs (Mala-N — LNG + Ethinyl estradiol), Progestogen-Only Pill (POP / Mini-pill for lactating women), Injectable DMPA (Antara — 150 mg IM q3mo), Non-steroidal weekly pill Centchroman / Ormeloxifene (Chhaya), Subdermal implants (Implanon/Nexplanon), Emergency contraception (LNG 1.5 mg within 72 hrs).',
                ],
                [
                  'IV. Natural / Behavioural Methods',
                  'Coitus interruptus (withdrawal), Abstinence.',
                  'Rhythm / Calendar method, Basal Body Temperature (BBT), Cervical Mucus (Billings) method, Lactational Amenorrhoea Method (LAM — effective up to 6 mo if exclusively breastfeeding & amenorrhoeic).',
                ],
                [
                  'V. Terminal / Permanent Sterilization',
                  'Vasectomy — No-Scalpel Vasectomy (NSV): quick, safe, outpatient; requires backup contraception for 3 months / 20 ejaculations until semen analysis confirms azoospermia.',
                  'Tubectomy — Minilaparotomy (Pomeroy’s technique; postpartum/interval) and Laparoscopic tubal occlusion (Falope ring/clips).',
                ],
              ],
            },
          },
          {
            heading: '3. Ideal Contraceptive & Cafeteria Approach',
            bullets: [
              'Ideal Contraceptive Criteria: Safe, effective (low Pearl Index), acceptable, inexpensive, reversible (for spacing), simple to administer, independent of coitus, and minimal side effects.',
              'Cafeteria Approach (India’s National Programme): Providing informed choice ("basket of choices") so couples select the method best suited to their reproductive stage — Condoms/OCPs/Chhaya for newlyweds, IUCD/Antara for spacing after 1st child, and NSV/Tubectomy after completing family size.',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          "(A) What is STD's? Discuss their Sign & Symptoms along with Homoeopathic view.\n(B) Discuss about HIV/AIDS and the National AIDS Control Programme.",
        subLines: [
          "(A) What is STD's? Discuss their Sign & Symptoms along with Homoeopathic view. (10)",
          '(B) Discuss about HIV/AIDS and the National AIDS Control Programme. (10)',
        ],
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: 'Part A: Sexually Transmitted Diseases (STDs / STIs) & Homoeopathic View (10 Marks)',
            paragraphs: [
              'Sexually Transmitted Diseases (STDs) / Sexually Transmitted Infections (STIs) are a group of communicable diseases transmitted predominantly through unprotected sexual contact (vaginal, anal, or oral), as well as vertically from mother to foetus or via infected blood.',
            ],
            table: {
              headers: ['STD / STI', 'Causative Organism', 'Key Signs & Symptoms'],
              rows: [
                ['Syphilis', 'Treponema pallidum', 'Primary: single painless indurated hard chancre + painless rubbery lymphadenopathy. Secondary: non-itchy copper rash on palms/soles, condyloma lata, mucous patches. Tertiary: gummata, neurosyphilis, aortitis.'],
                ['Gonorrhoea', 'Neisseria gonorrhoeae', 'Males: acute dysuria with thick purulent yellow-green urethral discharge (2–5 days). Females: often asymptomatic or cervicitis, mucopurulent discharge, PID, ectopic pregnancy, infertility; Ophthalmia neonatorum in newborns.'],
                ['Chancroid', 'Haemophilus ducreyi', 'Painful, soft, non-indurated, ragged, bleeding genital ulcers with painful suppurative inguinal buboes.'],
                ['Genital Herpes', 'HSV-2 (sometimes HSV-1)', 'Painful grouped vesicles rupturing into shallow erosions/ulcers; recurrent episodes; fever & tender lymphadenopathy.'],
                ['Trichomoniasis / Candidiasis / Chlamydia', 'T. vaginalis / Candida / C. trachomatis', 'Trichomonas: frothy, greenish-yellow foul discharge + strawberry cervix. Chlamydia: mucopurulent urethritis/cervicitis, PID, LGV (painless ulcer + groove sign).'],
              ],
            },
            bullets: [
              'Syndromic Management (NACO Color-Coded Kits): Kit 1 (Grey — Urethral/cervical discharge), Kit 2 (Green — Vaginitis), Kit 3 (White — Non-herpetic GUD), Kit 4 (Blue — Non-herpetic GUD allergic to penicillin), Kit 5 (Red — Herpetic GUD), Kit 6 (Yellow — Lower abdominal pain/PID), Kit 7 (Black — Inguinal bubo). Always treat sexual partner(s) + promote condoms.',
              'Homoeopathic View (Hahnemann’s Chronic Miasms): Hahnemann identified two venereal fundamental miasms in Organon (Aph. 78–80) & The Chronic Diseases: (1) Sycosis (gonorrhoeal miasm — fig-warts, catarrhal discharges, proliferative/infiltrative pathology; classical remedies: Thuja occidentalis, Medorrhinum, Nitric acid, Cannabis sativa, Cantharis, Pulsatilla); (2) Syphilis (chancre miasm — ulcerative, destructive, osseous/neurological pathology; classical remedies: Mercurius solubilis, Syphilinum, Aurum metallicum, Kali iodatum, Nitric acid). Hahnemann emphasized treating the internal dynamic miasm rather than suppressing local chancres/warts with cautery. In modern public health, infectious STDs require confirmed lab screening, partner notification, safe-sex counselling, and compliance with NACO protocols to halt transmission and prevent HIV facilitation.',
            ],
          },
          {
            heading: 'Part B: HIV/AIDS & National AIDS Control Programme (NACP) (10 Marks)',
            bullets: [
              'Agent & Pathogenesis: Human Immunodeficiency Virus (HIV-1 & HIV-2 — RNA Lentivirus, Retroviridae). Targets CD4+ T-helper lymphocytes, macrophages, and dendritic cells via gp120–CD4/CCR5/CXCR4 binding → progressive cell-mediated immunodeficiency → AIDS (CD4 <200 cells/mm³ or AIDS-defining opportunistic infections like TB, Pneumocystis jirovecii pneumonia, cryptococcal meningitis, Kaposi sarcoma).',
              'Modes of Transmission: Unprotected sexual intercourse (most common in India, ~85%), contaminated blood/blood products, sharing infected needles/syringes (IDUs), and vertical mother-to-child transmission (in utero, during delivery, breastfeeding). NOT transmitted by casual contact, mosquito bites, hugging, or sharing utensils.',
              'Diagnosis & Treatment: Screening via 3-test strategy at ICTCs (ELISA/Rapid tests); Viral load & CD4 count for monitoring. Universal lifelong Antiretroviral Therapy ("Test and Treat" policy — TLD regimen: Tenofovir + Lamivudine + Dolutegravir).',
              'National AIDS Control Programme (NACP — launched 1992, NACO; currently NACP Phase V, 2021–2026): (1) Targeted Interventions (TI) for High-Risk Groups (FSWs, MSM, IDUs, Truckers, Migrants) — condoms, needle-syringe exchange, OST; (2) ICTCs (Integrated Counselling & Testing Centres) & PPTCT (Prevention of Parent-to-Child Transmission); (3) Blood Safety (100% voluntary donation & mandatory screening for HIV, HBV, HCV, Syphilis, Malaria); (4) Free ART Centres & Link ART Centres; (5) Suraksha Clinics for STI/RTI management; (6) IEC/Youth outreach (Red Ribbon Express, Helpline 1097) and HIV/AIDS Prevention & Control Act, 2017 (anti-discrimination). Global UNAIDS target: 95–95–95 by 2030.',
            ],
          },
        ],
      },
      {
        number: 3,
        question: 'Discuss in brief-',
        subLines: [
          '(i) Genus Epidemicus',
          '(ii) Epidemiological Triad',
          '(iii) Levels of Prevention',
          '(iv) Homoeopathic Prophylaxis',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(i) Genus Epidemicus (5 Marks)',
            bullets: [
              'Definition: Genus Epidemicus is the specific homoeopathic remedy selected by studying the totality of characteristic symptoms collected from a group of several patients suffering from the same acute epidemic disease (Hahnemann, Organon of Medicine, Aphorisms 100–102 & 241).',
              'Method of Determination: Because a single patient rarely exhibits the complete symptom picture of an epidemic, the physician carefully records symptoms across multiple affected cases in the locality, synthesizes the collective totality, and identifies the simillimum that covers the characteristic features of the outbreak.',
              'Dual Utility: Acts both as a curative remedy for affected patients (unless individual peculiarities require a different remedy) and as a prophylactic agent for exposed healthy individuals during that epidemic. Classical examples: Belladonna in Scarlet fever (1799); Camphora, Cuprum metallicum, and Veratrum album in Asiatic Cholera (1831).',
            ],
          },
          {
            heading: '(ii) Epidemiological Triad (5 Marks)',
            paragraphs: [
              'The Epidemiological Triad is the classical ecological model of disease causation proposing that disease occurs from an imbalance in the dynamic interaction among three components: Agent, Host, and Environment (with Time/Vector often depicted as a central/fourth dimension).',
            ],
            bullets: [
              '1. Agent Factors: Biological (bacteria, viruses, parasites), Nutritional (protein/vitamin deficiency or excess), Physical (heat, radiation, noise), Chemical (lead, pesticides, tobacco), Mechanical (trauma), and Social agents.',
              '2. Host Factors: Demographic (age, sex), Genetic/biological (blood group, immunity, nutritional status), and Behavioural/lifestyle (diet, smoking, occupation, hygiene).',
              '3. Environmental Factors: Physical (water, air, climate, housing), Biological (vectors, reservoirs, flora/fauna), and Psychosocial (poverty, overcrowding, cultural beliefs, healthcare access).',
              'Application: Public health control breaks the disease chain by targeting the weakest link (e.g., killing vector in environment, immunizing host, or treating agent).',
            ],
          },
          {
            heading: '(iii) Levels of Prevention (5 Marks)',
            table: {
              headers: ['Level', 'Target Phase', 'Modes of Intervention & Examples'],
              rows: [
                ['1. Primordial', 'Before risk factors emerge', 'Health education & policies preventing smoking/obesity in children, promoting healthy diet & active lifestyle.'],
                ['2. Primary', 'Pre-pathogenesis (risk factors present)', 'Health promotion (safe water, sanitation, nutrition) + Specific protection (immunization, chemoprophylaxis, seatbelts, condoms).'],
                ['3. Secondary', 'Early pathogenesis', 'Early diagnosis (screening — Pap smear, BP, sputum AFB) + Prompt treatment (MDT, DOTS, ORS) to arrest disease & transmission.'],
                ['4. Tertiary', 'Late pathogenesis / sequelae', 'Disability limitation (preventing complications) + Rehabilitation (physical, vocational, social, psychological — e.g., physiotherapy, prosthetics).'],
              ],
            },
          },
          {
            heading: '(iv) Homoeopathic Prophylaxis (5 Marks)',
            bullets: [
              'Definition: The use of homoeopathic medicines to prevent or reduce susceptibility to specific infectious epidemics or constitutional/miasmatic diseases, grounded in Organon Aphorisms 33, 73, 100–102, and Hahnemann’s 1801 essay "Cure and Prevention of Scarlet Fever".',
              'Approaches: (1) Genus Epidemicus Prophylaxis (e.g., Belladonna in scarlet fever, Lathyrus sativus in poliomyelitis historically, Eupatorium perf. in dengue/chikungunya advisories); (2) Nosode Prophylaxis (e.g., Influenzinum, Variolinum, Pertussin — proposed by Boenninghausen, Kent, Allen); (3) Constitutional / Anti-Miasmatic Prophylaxis (strengthening baseline vitality to prevent recurrent infections and chronic progression).',
              'Public Health Integration: In India, CCRH/Ministry of AYUSH conducts structured observational and field studies (e.g., BCT regimen in JE in Andhra Pradesh/Telangana). Homoeoprophylaxis is positioned as an adjunct/public health research domain and must NEVER replace mandatory National Immunization Programme vaccines or standard hygiene/vector control.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Write about Prevalance, Prevention and control of :',
        subLines: [
          '(i) Diabetes',
          '(ii) Cancer',
          '(iii) Tuberculosis',
          '(iv) Hepatitis',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'Printed verbatim as "Prevalance" on the original paper (standard spelling: "Prevalence").',
        answerSections: [
          {
            heading: '(i) Diabetes Mellitus (5 Marks)',
            bullets: [
              'Prevalence: India is among the top countries globally in diabetes burden — ICMR-INDIAB (2023) estimated ~101 million adults with diabetes (~11.4% prevalence) and ~136 million with pre-diabetes (~15.3%), with higher urban prevalence (~16.4%) and rising rural incidence (often termed "Asian Indian Phenotype" with central obesity & insulin resistance).',
              'Primordial & Primary Prevention: Maintain BMI <23 kg/m² (Asian cut-off) and waist circumference <90 cm (men) / <80 cm (women); 150 min/week brisk physical activity; high-fibre low-glycaemic diet; restrict sugar/refined carbs; tobacco cessation.',
              'Secondary & Tertiary Prevention: Population-based screening for all adults ≥30 years (CBAC + glucometer FBS/RBS) at Ayushman Arogya Mandirs under NP-NCD; HbA1c monitoring (<7%), BP & lipid control, annual eye (retinopathy), kidney (microalbuminuria), and foot screening to prevent gangrene/blindness/CKD.',
            ],
          },
          {
            heading: '(ii) Cancer (5 Marks)',
            bullets: [
              'Prevalence in India (ICMR-NCRP / GLOBOCAN): ~14–15 lakh new cases annually; 1 in 9 Indians likely to develop cancer in lifetime. Leading sites in Indian Men: Oral cavity, Lung, Oesophagus, Stomach, Prostate. Leading sites in Indian Women: Breast (#1), Cervix uteri (#2), Ovary, Oral cavity. ~40% of Indian cancers are tobacco-related.',
              'Primary Prevention: Strict tobacco control (NTCP, COTPA Act), alcohol reduction, Hepatitis B vaccination (prevents hepatocellular carcinoma), HPV vaccination (prevents cervical cancer), occupational carcinogen protection (asbestos, benzene), healthy diet & exercise.',
              'Secondary & Tertiary Prevention: Population screening under NP-NCD for all ≥30 years — Oral visual examination (OVE), Clinical Breast Examination (CBE), and Visual Inspection with Acetic Acid (VIA) for cervical cancer every 5 years; early biopsy, multimodal therapy (surgery/chemo/radiotherapy), and palliative care/morphine availability.',
            ],
          },
          {
            heading: '(iii) Tuberculosis (5 Marks)',
            bullets: [
              'Prevalence in India: India accounts for ~26–27% of the global TB burden (WHO Global TB Report); incidence ~195–199 per 100,000 population (~27–28 lakh cases/year), with growing challenge of MDR/XDR-TB and TB–HIV / TB–Diabetes co-morbidity.',
              'Prevention: BCG vaccination at birth (prevents severe childhood miliary TB & TB meningitis); TB Preventive Therapy (TPT — e.g., 3HP or 6H) for household contacts & PLHIV; cough etiquette, ventilation, and improving nutrition/housing.',
              'Control (National TB Elimination Programme — NTEP, formerly RNTCP): Early diagnosis via Sputum Microscopy + rapid molecular CBNAAT/TrueNat (detects Rifampicin resistance); Daily Fixed-Dose Combination (FDC) regimen (2HRZE + 4HRE for drug-sensitive TB); Universal Drug Susceptibility Testing (UDST); Nikshay portal digital tracking; Nikshay Poshan Yojana (₹1,000/month DBT nutritional support); target: TB Elimination.',
            ],
          },
          {
            heading: '(iv) Viral Hepatitis (5 Marks)',
            bullets: [
              'Prevalence in India: Hepatitis A & E (faeco-oral) cause periodic water-borne epidemics (Hep E causes severe fulminant hepatitis in pregnant women with ~20% mortality). Hepatitis B (HBsAg prevalence ~2–4%, ~4 crore carriers) and Hepatitis C (~0.5–1% prevalence, higher in Punjab/North-East IDUs) are major causes of cirrhosis and hepatocellular carcinoma.',
              'Prevention: For Hep A & E — safe chlorinated drinking water, sanitary excreta disposal, food/hand hygiene, Hep A vaccine. For Hep B & C — Universal Hepatitis B vaccination (Birth dose + Pentavalent at 6, 10, 14 weeks), 100% screening of donated blood, auto-disable syringes, safe injection & biomedical waste practices, safe sex, and HBIG + vaccine for infants of HBsAg+ mothers.',
              'Control (National Viral Hepatitis Control Programme — NVHCP, launched 2018): Free screening, diagnosis, and antiviral treatment (Tenofovir/Entecavir for HBV; oral Direct-Acting Antivirals — Sofosbuvir + Daclatasvir/Velpatasvir curing >95% HCV) at district hospitals.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write Short Notes on :',
        subLines: [
          '(i) WHO',
          '(ii) UNICEF',
          '(iii) ASHA',
          '(iv) ICDS',
          '(v) NRHM',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(i) WHO — World Health Organization (4 Marks)',
            bullets: [
              'Established: 7th April 1948 (World Health Day); specialized non-political health agency of the United Nations. Headquarters: Geneva, Switzerland. 6 Regional Offices (SEARO at New Delhi).',
              'Structure: World Health Assembly (supreme decision-making body), Executive Board (34 technical experts), and Secretariat headed by the Director-General.',
              'Major Functions: Prevention & control of specific diseases (Smallpox eradication 1980, Global Polio Eradication, End TB, Malaria); development of comprehensive health services (Primary Health Care / Alma-Ata 1978); family health; environmental health; International Classification of Diseases (ICD-11) & health statistics; biomedical research; International Health Regulations (IHR) & emergency outbreak response.',
            ],
          },
          {
            heading: '(ii) UNICEF — United Nations Children’s Fund (4 Marks)',
            bullets: [
              'Established: 1946 (originally UN International Children’s Emergency Fund) to help children after WWII; Headquarters: New York. Regional Office for South Asia (ROSA): Kathmandu; active in India since 1949.',
              'Core Focus Areas (GOBI-FFF Strategy): Growth monitoring, Oral Rehydration Therapy (ORT), Breastfeeding, Immunization (cold-chain & vaccines), plus Female education, Family spacing, and Food supplementation.',
              'Key Work in India: Partnered in Universal Immunization Programme, Polio eradication, ICDS nutrition, WASH (rural handpumps & Swachh Bharat sanitation), child education, and child protection against trafficking/labour.',
            ],
          },
          {
            heading: '(iii) ASHA — Accredited Social Health Activist (4 Marks)',
            bullets: [
              'Role: Community-based female health activist introduced under NRHM (2005), acting as a bridge between the rural/urban community and the public health system.',
              'Norms & Selection: 1 ASHA per 1,000 population (relaxed in tribal/hilly areas). Must be a local resident woman (married/widowed/divorced), preferably aged 25–45 years, literate (minimum 8th–10th pass), selected by Gram Sabha.',
              'Key Responsibilities: Mobilize pregnant women for ANC & institutional delivery (JSY), conduct Home-Based Newborn Care (HBNC) visits, promote immunization & family planning, distribute ORS/IFA/condoms/Chloroquine, act as DOTS provider for TB, maintain village health register, and organize VHSND (Village Health, Sanitation & Nutrition Day) with ANM & AWW. Receives performance-based incentives.',
            ],
          },
          {
            heading: '(iv) ICDS — Integrated Child Development Services (4 Marks)',
            bullets: [
              'Launched: 2nd October 1975 (Ministry of Women & Child Development) — world’s largest community-based programme for early childhood care and nutrition. Focal delivery unit: Anganwadi Centre (AWC — 1 per 400–800 population; 300–800 in tribal areas) run by Anganwadi Worker (AWW) & Helper.',
              'Beneficiaries: Children 0–6 years, Pregnant & Lactating Mothers, and Adolescent Girls (11–18 yrs).',
              'Package of 6 Services: (1) Supplementary Nutrition (500 kcal + 12–15 g protein for children 6 mo–6 yrs; 800 kcal + 20–25 g protein for SAM children; 600 kcal + 18–20 g protein for pregnant/lactating mothers for 300 days/yr); (2) Immunization; (3) Health Check-ups; (4) Referral Services; (5) Non-formal Pre-school Education (3–6 yrs); (6) Nutrition & Health Education (NHED). Now converged under Mission Saksham Anganwadi & Poshan 2.0.',
            ],
          },
          {
            heading: '(v) NRHM — National Rural Health Mission (4 Marks)',
            bullets: [
              'Launched: 12th April 2005 by Ministry of Health & Family Welfare (subsumed under National Health Mission — NHM in 2013 along with NUHM) to provide accessible, affordable, and quality healthcare to rural populations, especially in 18 High-Focus States.',
              'Key Pillars & Innovations: (1) Deployment of ASHA workers; (2) Strengthening Sub-Centres, PHCs, CHCs & FRUs to Indian Public Health Standards (IPHS); (3) Untied Funds & Rogi Kalyan Samitis (RKS) for local hospital management; (4) Village Health, Sanitation & Nutrition Committees (VHSNCs); (5) Janani Suraksha Yojana (JSY), JSSK & 108/102 ambulance networks; (6) Mainstreaming of AYUSH & revitalization of local health traditions.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2014_P556_VERBATIM,
};

/* ============================================================================
 * 8. P-189 — B.H.M.S. (Fourth Prof.) Examination, December 2013 / 2013–14
 *    Source: Uploaded PDF Pages 11 & 15 (Exact Duplicate Sheets Deduplicated)
 * ========================================================================== */

export const SPM_2013_P189_PAPER: UniversityPyqPaper = {
  id: 'bhms-4th-prof-spm-2013-p189',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'final_prof',
  universityName: 'University Name Not Printed on Paper (Needs Verification)',
  examYear: 2013,
  examSession: 'December 2013 (2013–14)',
  examType: 'Not Specified',
  paperNumber: 'P-189',
  subjectCode: 'HomUG-SPM',
  subjectName: 'Social and Preventive Medicine (SPM / Community Medicine)',
  title:
    'Community Medicine (S.P.M.) — B.H.M.S. (Fourth Prof.) Examination, December 2013 / 2013–14 (P-189)',
  pdfUrl: SPM_UPLOADED_PDF_URL,
  pdfFileName: SPM_UPLOADED_PDF_FILENAME,
  fileSizeBytes: SPM_UPLOADED_PDF_BYTES,
  notes:
    'Uploaded PDF Pages 11 & 15 (identical P-189 paper scanned twice; deduplicated cleanly into one entry) · Time: Three Hours · Maximum Marks: 100 · Attempt all questions. All questions carry equal marks (5 × 20 = 100). University name not printed on question paper.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const SPM_2013_P189_VERBATIM = `P-189
B.H.M.S. (Fourth Prof.) Examination, December 2013 [Page 15 header: December 2013-14]
COMMUNITY MEDICINE (S.P.M.)
Time : Three Hours ]                                           [ Maximum Marks : 100

Note : Attempt all questions. All questions carry equal marks.

1. What is demographic cycle? Describe different stages of demographic cycle; what suggestions you would like to give to stabilize the population of our country.          (20)

2. Describe family cycle, different types of family & differentiate between joint family system & nuclear family system.                                                        (20)

3. Describe natural history of disease in detail.                              (20)

4. Describe in brief                                                           (4×5=20)
   (i) Antioxidant                                                             (4)
   (ii) Comfort zone                                                           (4)
   (iii) Anti Ketogenic food                                                   (4)
   (iv) SARS                                                                   (4)
   (v) C D4 cells                                                              (4)

5. Write short notes. Attempt any four:                                        (4×5=20)
   (i) P4 SR                                                                   (5)
   (ii) B O D                                                                  (5)
   (iii) P Q L I                                                               (5)
   (iv) Social - pathology                                                     (5)
   (v) H D I                                                                   (5)
   (vi) Epidemiological triad                                                  (5)`;

export const SPM_2013_P189_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: SPM_2013_P189_PAPER.id,
  header: {
    universityLine: 'University Name Not Printed on Paper (Needs Verification)',
    locationLine: 'Uploaded Original PDF — Pages 11 & 15 (Duplicate Scan Deduplicated)',
    examLine: 'B.H.M.S. (Fourth Prof.) Examination, December 2013 (2013–14)',
    subjectCodeLine: 'Paper Code: P-189',
    paperNameLine: 'COMMUNITY MEDICINE (S.P.M.)',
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
        question:
          'What is demographic cycle? Describe different stages of demographic cycle; what suggestions you would like to give to stabilize the population of our country.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Demographic Cycle',
            paragraphs: [
              'The Demographic Cycle (Demographic Transition) is the historical sequence of five predictable stages through which a nation’s population passes as it progresses from high birth and death rates (pre-industrial stage) to low birth and death rates (developed stage) in response to socio-economic development, sanitation, and healthcare advances (Park’s PSM).',
            ],
          },
          {
            heading: '2. Five Stages of the Demographic Cycle',
            table: {
              headers: ['Stage', 'Birth Rate (BR)', 'Death Rate (DR)', 'Population Growth & Example'],
              rows: [
                ['Stage 1: High Stationary', 'High', 'High', 'Stationary (BR ≈ DR). India until 1920 (before "Year of Great Divide" 1921).'],
                ['Stage 2: Early Expanding', 'High (unchanged)', 'Begins to decline', 'Rapid population expansion due to improved healthcare/sanitation. Parts of Sub-Saharan Africa; India ~1921–1971.'],
                ['Stage 3: Late Expanding', 'Begins to decline', 'Declines further (low)', 'Population continues growing rapidly as BR > DR, though growth rate slows. India (classic Late Expanding, transitioning toward Stage 4).'],
                ['Stage 4: Low Stationary', 'Low', 'Low', 'Zero/near-zero population growth (replacement fertility TFR ≈ 2.1). USA, UK, Denmark, Sweden, Southern Indian states (Kerala, TN).'],
                ['Stage 5: Declining', 'Lower than DR', 'Low', 'Population shrinks (negative growth, ageing crisis). Japan, Germany, Italy, Hungary.'],
              ],
            },
            diagram: {
              title: 'Demographic Transition Curve (Birth Rate vs Death Rate)',
              ascii: `Rate |  Stage 1   |  Stage 2   |  Stage 3   |  Stage 4   |  Stage 5
High |----BR------|----BR------|\\           |            |
     |----DR------|\\           | \\  BR      |            |
     |            | \\  DR      |  \\         |            |
Low  |            |  \\_________|___\\__BR____|____BR______|\\____DR___
     |            |            |     \\DR____|____DR______|  \\__BR___
     +------------+------------+------------+------------+-----------> Time
       Stationary  Early Expand Late Expand  Low Station.  Declining`,
              caption: 'Widening gap between BR and DR in Stages 2–3 is the "Demographic Gap" driving population explosion.',
            },
          },
          {
            heading: '3. Suggestions to Stabilize India’s Population (National Population Policy 2000 & Beyond)',
            bullets: [
              '1. Universal Access to Quality Contraception (Unmet Need): Expand "Cafeteria Approach" — PPIUCD, Injectable Antara, Chhaya, Condoms, and promote Male Participation (No-Scalpel Vasectomy — currently <1% share).',
              '2. Female Education & Empowerment: Educate girls at least up to secondary/higher level (strongest demographic determinant lowering Total Fertility Rate — TFR).',
              '3. Raise Age at Marriage & First Birth: Strictly enforce legal marriage age (≥18–21 yrs), delay first child, and promote ≥3-year spacing between births.',
              '4. Reduce Infant & Child Mortality (IMR/U5MR): High child survival eliminates the "insurance desire" for large families; strengthen UIP, SNCUs, and nutrition.',
              '5. Focused Intervention in High-Fertility Districts (Mission Parivar Vikas): Target states/districts with TFR >3.0 (UP, Bihar, MP, Rajasthan, Jharkhand, Chhattisgarh, Assam) with ASHA-led counselling ("Saas Bahu Sammelan", Nayi Pahal kits).',
              '6. Socio-Economic Security & IEC: Old-age social security (reduces son preference), enforce PCPNDT Act, and engage community/religious leaders for voluntary two-child small-family norm (Net Reproduction Rate NRR = 1, TFR = 2.1).',
            ],
          },
        ],
      },
      {
        number: 2,
        question:
          'Describe family cycle, different types of family & differentiate between joint family system & nuclear family system.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Family & Stages of the Family Life Cycle',
            paragraphs: [
              'A family is the primary biological, social, and epidemiological unit of society consisting of individuals related by blood, marriage, or adoption living together and sharing a common kitchen and resources. Like an individual, a family passes through six sequential stages known as the Family Life Cycle (WHO / Park’s PSM):',
            ],
            table: {
              headers: ['Stage', 'Beginning Event', 'Ending Event & Health Significance'],
              rows: [
                ['1. Formation', 'Marriage', 'Birth of first child (pre-conception counselling, rubella/folate, contraception).'],
                ['2. Extension', 'Birth of first child', 'Birth of last child (ANC, immunization, child nutrition, spacing).'],
                ['3. Complete Extension', 'Birth of last child', 'First child leaves home (school health, adolescent mental/reproductive health, terminal contraception).'],
                ['4. Contraction', 'First child leaves home', 'Last child leaves home ("empty nest" stress, middle-age NCD screening — HTN, DM, cancer).'],
                ['5. Completed Contraction', 'Last child leaves home', 'Death of first spouse (geriatric care, menopause, osteoarthritis, retirement adjustment).'],
                ['6. Dissolution', 'Death of first spouse', 'Death of surviving spouse (widowhood depression, loneliness, social security & palliative support).'],
              ],
            },
          },
          {
            heading: '2. Types of Family',
            bullets: [
              '1. Nuclear (Elementary) Family: Married couple and their dependent unmarried children living independently.',
              '2. Joint (Extended) Family: Two or more generations of related nuclear units (grandparents, married sons, their wives & children) living under one roof, sharing a common kitchen, common property, and collective authority under the senior-most male/head (Karta).',
              '3. Three-Generation Family: Household with representatives of three generations (parents, married child, grandchildren) commonly seen in urbanizing India when young couples live with parents due to housing/childcare needs.',
              '4. Problem / Broken Family: Family disrupted by death, divorce, desertion, alcoholism, or chronic mental illness — major risk factor for juvenile delinquency, malnutrition, and psychiatric morbidity.',
              '5. New / Emerging Forms: Single-parent families, dual-career nuclear families, live-in/blended families.',
            ],
          },
          {
            heading: '3. Differentiation Between Joint Family System & Nuclear Family System',
            table: {
              headers: ['Feature', 'Joint Family System', 'Nuclear Family System'],
              rows: [
                ['Composition', 'Multiple related generations (grandparents, uncles, parents, children) under one roof.', 'Husband, wife, and their unmarried dependent children only.'],
                ['Decision Making & Authority', 'Centralized in the eldest head (Karta); collective consensus dominates.', 'Decentralized, democratic; shared by husband and wife with high individual autonomy.'],
                ['Economic Structure', 'Pooled income, shared expenses, common property & common hearth.', 'Independent earning, budgeting, and personal savings.'],
                ['Social Security & Childcare', 'Built-in support for elderly, widows, disabled, sick, and young children.', 'Limited in-house support; relies on crèches, domestic help, insurance, and old-age homes.'],
                ['Privacy & Women’s Status', 'Limited personal privacy; younger women may have lower autonomy in decision-making.', 'Greater privacy, gender equity, and faster health-seeking decisions (e.g., family planning, ANC).'],
                ['Epidemiological / Health Impact', 'Higher overcrowding → spread of droplet/skin infections (TB, scabies, measles); lower loneliness/depression.', 'Better ventilation & lower household crowding; higher parental stress, nuclear loneliness, and geriatric isolation.'],
              ],
            },
          },
        ],
      },
      {
        number: 3,
        question: 'Describe natural history of disease in detail.',
        marks: 20,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Concept & Definition',
            paragraphs: [
              'Natural History of Disease is the course a disease takes in individual people from its pathological onset (and pre-pathogenic risk interaction) until its eventual resolution through recovery, chronic disability, or death, without medical interference (Park’s PSM).',
            ],
          },
          {
            heading: '2. Two Phases of Natural History of Disease',
            bullets: [
              'Phase 1 — Pre-Pathogenesis Phase: Period preliminary to the onset of disease in man. Agent, Host, and Environment (Epidemiological Triad) interact in the ecosystem. Disease agent has not yet entered the host, though risk factors exist. Preventive action here: Primordial & Primary Prevention (health promotion + specific protection).',
              'Phase 2 — Pathogenesis Phase: Starts with entry of the disease agent into a susceptible host. Progresses sequentially through: (a) Entry & multiplication (Incubation period / subclinical phase — below the clinical horizon), (b) Tissue & physiological derangement, (c) Clinical disease (prodromal → fastigium → defervescence), and (d) Final outcomes (recovery, carrier state, chronicity/disability, or death). Preventive action here: Secondary Prevention (early diagnosis & prompt treatment) and Tertiary Prevention (disability limitation & rehabilitation).',
            ],
          },
          {
            heading: '3. Spectrum of Disease & Iceberg Phenomenon',
            bullets: [
              'Spectrum of Disease: Graphical representation of variations in severity of a disease — ranging from inapparent/subclinical infections and mild cases to severe clinical illness and fatal outcomes (e.g., Polio >90% subclinical; Rabies nearly 100% fatal).',
              'Iceberg Phenomenon: Floating tip above water represents physician-diagnosed clinical cases; vast submerged mass represents subclinical, undiagnosed, latent cases, and carriers (classic examples: Hypertension, Diabetes, Tuberculosis, Polio, HIV).',
            ],
          },
          {
            heading: '4. Application in Community Medicine',
            bullets: [
              'Enables public health planners to choose the most cost-effective level of intervention — preventing disease altogether in pre-pathogenesis (immunization, sanitation) or intercepting early in pathogenesis (cancer/BP/diabetes screening) before irreversible complications occur.',
            ],
          },
        ],
      },
      {
        number: 4,
        question: 'Describe in brief',
        subLines: [
          '(i) Antioxidant (4)',
          '(ii) Comfort zone (4)',
          '(iii) Anti Ketogenic food (4)',
          '(iv) SARS (4)',
          '(v) C D4 cells (4)',
        ],
        marks: 20,
        questionType: 'short_note',
        answerSections: [
          {
            heading: '(i) Antioxidant (4 Marks)',
            bullets: [
              'Definition: Chemical/biological compounds that scavenge free radicals (Reactive Oxygen Species — ROS) and inhibit lipid peroxidation and oxidative DNA damage.',
              'Types & Sources: Vitamins — Vitamin C (amla, citrus, guava), Vitamin E (nuts, vegetable oils, wheat germ), β-carotene (carrots, green leafy vegetables, mango); Trace minerals — Selenium, Zinc, Copper; Phytochemicals — flavonoids, lycopene, polyphenols; Enzymes — SOD, catalase, glutathione peroxidase.',
              'Health Importance: Reduces risk of coronary heart disease, cancer, cataract, neurodegenerative ageing, and inflammatory injury.',
            ],
          },
          {
            heading: '(ii) Comfort Zone (4 Marks)',
            bullets: [
              'Definition: The range of indoor thermal conditions (air temperature, humidity, air velocity, and radiant heat) under which the majority of healthy, lightly clothed resting individuals feel thermally comfortable without shivering or visible sweating.',
              'Indian Comfort Zone Standards (Park’s PSM): Dry-bulb temperature: 25–27°C; Relative humidity: 30–65%; Air velocity: 0.1–0.25 m/s; Corrected Effective Temperature (CET): 25–27°C (77–80°F).',
              'Public Health Relevance: Maintaining thermal comfort in homes, schools, hospitals, and factories prevents heat exhaustion/heat stroke, improves cognitive/work productivity, and reduces respiratory stress.',
            ],
          },
          {
            heading: '(iii) Anti Ketogenic Food (4 Marks)',
            bullets: [
              'Definition: Foods that supply glucose or glucogenic precursors (chiefly carbohydrates and ~58% of dietary proteins/glucogenic amino acids, plus the glycerol backbone of fats) which sustain oxaloacetate levels in the Krebs (TCA) cycle, allowing complete oxidation of acetyl-CoA and thereby preventing excessive accumulation of ketone bodies (acetone, acetoacetate, β-hydroxybutyrate).',
              'Examples: Cereals (rice, wheat, oats), millets, tubers (potatoes), fruits, legumes, milk (lactose), and balanced sugars.',
              'Clinical & Nutritional Significance: Minimum ~50–100 g/day of dietary carbohydrate is required to prevent starvation ketosis. Essential in preventing diabetic ketoacidosis (DKA) triggers, pregnancy starvation ketosis, and preserving lean tissue protein (protein-sparing effect of carbohydrates).',
            ],
          },
          {
            heading: '(iv) SARS — Severe Acute Respiratory Syndrome (4 Marks)',
            bullets: [
              'Causative Agent: SARS-associated Coronavirus (SARS-CoV-1), an enveloped positive-sense RNA coronavirus that emerged in Guangdong Province, China (Nov 2002) and spread globally in 2003 (8,096 cases, 774 deaths; CFR ~9.6%). Natural reservoir: Horseshoe bats (intermediate host: palm civets).',
              'Transmission & Clinical Features: Spread via respiratory droplets, aerosols, and fomites (high nosocomial transmission). Incubation period: 2–10 days. High fever (>38°C), chills, myalgia, dry cough progressing to severe atypical pneumonia, hypoxia, and ARDS.',
              'Diagnosis & Control: RT-PCR / ELISA; no specific antiviral — supportive oxygen/ICU care. Contained globally by strict case isolation, contact tracing, quarantine, N95/PPE infection control, airport screening, and WHO International Health Regulations (IHR 2005). (Note: SARS-CoV-2 later caused COVID-19 pandemic in 2019–20.)',
            ],
          },
          {
            heading: '(v) CD4 Cells (4 Marks)',
            bullets: [
              'Definition: CD4+ T-lymphocytes (Helper T-cells) are white blood cells expressing the CD4 surface glycoprotein receptor, acting as the "master orchestrators" of adaptive immunity (activating B-cells for antibody production, CD8+ cytotoxic T-cells, and macrophages).',
              'Normal Count: 500–1,500 cells/mm³ of peripheral blood in healthy adults.',
              'Role in HIV/AIDS: HIV selectively binds to CD4 receptors (with CCR5/CXCR4 co-receptors), infecting and progressively destroying CD4 cells. CD4 count measures degree of immunosuppression and guides opportunistic infection prophylaxis (e.g., Cotrimoxazole when CD4 <350 or <200; AIDS-defining threshold <200 cells/mm³). Under current NACO "Test and Treat" policy, ART is started immediately regardless of CD4 count.',
            ],
          },
        ],
      },
      {
        number: 5,
        question: 'Write short notes. Attempt any four:',
        subLines: [
          '(i) P4 SR (5)',
          '(ii) B O D (5)',
          '(iii) P Q L I (5)',
          '(iv) Social - pathology (5)',
          '(v) H D I (5)',
          '(vi) Epidemiological triad (5)',
        ],
        marks: 20,
        questionType: 'short_note',
        editorialNote: 'All six sub-parts (i)–(vi) are answered below for complete exam readiness (attempt any four in exam: 4 × 5 = 20 marks).',
        answerSections: [
          {
            heading: '(i) P4SR — Predicted Four-Hour Sweat Rate (5 Marks)',
            bullets: [
              'Definition: Developed by McArdle (1947), P4SR is a physiological index of heat stress that predicts the volume of sweat (in litres) secreted by a fit, acclimatized young man over a 4-hour exposure to a hot environment.',
              'Factors Incorporated: Integrates ALL 6 heat stress variables — air temperature, humidity, air velocity, radiant heat, metabolic rate (work intensity), and clothing worn.',
              'Reference Values (Park’s PSM): Comfort zone: 1–3 litres; Upper limit of safe tolerance for continuous industrial work: 4.5 litres in 4 hours (above this, risk of dehydration, heat exhaustion, and heat stroke rises sharply). Applicable only when sweat secretion actually occurs (hot environments).',
            ],
          },
          {
            heading: '(ii) BOD — Biochemical Oxygen Demand (5 Marks)',
            bullets: [
              'Definition: BOD is the amount of dissolved oxygen (in mg/L) absorbed by aerobic microorganisms to biologically oxidize organic matter present in a sample of sewage/water during a standard 5-day incubation period at 20°C (expressed as BOD₅).',
              'Significance: It is the single most important indicator of the organic strength / degree of organic pollution of sewage and natural water bodies. High BOD depletes dissolved oxygen in rivers, killing aquatic life and causing foul anaerobic putrefaction.',
              'Standard Values (Park’s PSM): Domestic raw sewage: ~100–300 mg/L (Weak <100 mg/L; Strong ≥300 mg/L); Treated sewage effluent safe for discharge into inland surface water: BOD ≤30 mg/L (and suspended solids ≤100 mg/L); Clean drinking water: BOD ≈ 0–1 mg/L.',
            ],
          },
          {
            heading: '(iii) PQLI — Physical Quality of Life Index (5 Marks)',
            bullets: [
              'Concept: Developed by Morris D. Morris (1979) to measure non-economic social and health well-being of a population (unlike GNP per capita).',
              'Three Indicators: (1) Infant Mortality Rate (IMR), (2) Life Expectancy at Age One (LE₁), and (3) Adult Literacy Rate (≥15 years).',
              'Scoring: Each component is scaled from 0 (worst performance) to 100 (best performance), and PQLI is the unweighted simple arithmetic average of the three indices (range 0–100). Notably excludes per capita income, demonstrating that low-income regions (e.g., Kerala, Sri Lanka) can achieve high PQLI through health and education investments.',
            ],
          },
          {
            heading: '(iv) Social Pathology (5 Marks)',
            bullets: [
              'Definition: Social Pathology refers to abnormal social conditions, disorganization, and maladjustments in a community that directly or indirectly impair physical, mental, and social health (analogue of clinical pathology in society).',
              'Major Examples in India: Poverty, illiteracy, unemployment, overcrowding and urban slums, alcoholism and drug abuse, juvenile delinquency, child labour, domestic violence, gender discrimination/female foeticide, prostitution (STIs/HIV), and caste/social stigma (e.g., against leprosy/TB/mental illness).',
              'Diagnosis & Remedy: Diagnosed by Social Surveys & Epidemiological studies; managed via Social Therapy — poverty alleviation, compulsory education, social security laws (ESI, Factory Act), de-addiction programmes, and women’s empowerment.',
            ],
          },
          {
            heading: '(v) HDI — Human Development Index (5 Marks)',
            bullets: [
              'Definition: Composite index published annually by UNDP measuring national human development on a 0–1 scale across three core dimensions.',
              'Components: (1) Health — Life expectancy at birth; (2) Education — Mean years of schooling & Expected years of schooling; (3) Income — Gross National Income (GNI) per capita (PPP US$).',
              'Comparison with PQLI: HDI uses Life Expectancy at Birth (not age 1), replaces IMR with GNI per capita (incorporating economic dimension), uses geometric mean (0–1 scale), and is the modern global benchmark replacing PQLI.',
            ],
          },
          {
            heading: '(vi) Epidemiological Triad (5 Marks)',
            bullets: [
              'Definition: Classical model explaining communicable and environmental disease causation through the interplay of three elements — Agent, Host, and Environment.',
              'Components: Agent (causative pathogen/toxin/deficiency), Host (susceptible individual — age, genetics, immunity, habits), and Environment (physical, biological, social setting facilitating exposure/vector survival).',
              'Limitation & Modern Expansion: While ideal for infectious diseases, chronic NCDs (CHD, diabetes, cancer) have multiple interacting risk factors without a single microbial agent, leading to the modern "Web of Causation" (MacMahon & Pugh) and "Wheel Model".',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: SPM_2013_P189_VERBATIM,
};

export const SPM_2013_2016_PAPERS: UniversityPyqPaper[] = [
  SPM_2016_P184_PAPER,
  SPM_2015_P202_PAPER,
  SPM_2014_P556_PAPER,
  SPM_2013_P189_PAPER,
];

export const SPM_2013_2016_SOLUTIONS: Record<string, UniversityPyqSolutionRecord> = {
  [SPM_2016_P184_PAPER.id]: SPM_2016_P184_SOLUTION,
  [SPM_2015_P202_PAPER.id]: SPM_2015_P202_SOLUTION,
  [SPM_2014_P556_PAPER.id]: SPM_2014_P556_SOLUTION,
  [SPM_2013_P189_PAPER.id]: SPM_2013_P189_SOLUTION,
};
