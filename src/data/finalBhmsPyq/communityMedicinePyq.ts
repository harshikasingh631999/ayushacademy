import type { FinalBhmsPyqQuestion } from './types';

const UNI = 'Dr. Bhimrao Ambedkar University, Agra';

export const COMMUNITY_MEDICINE_PYQS: FinalBhmsPyqQuestion[] = [
  {
    id: 'fb-cm-2019-q1',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Define epidemiology? How many types and aims?',
    keywords: [
      'John M. Last Definition',
      'Distribution & Determinants',
      'Descriptive vs Analytical',
      'Cohort & Case-Control',
      'RCT',
      'Disease Control',
    ],
    answer: {
      definition:
        'Epidemiology is defined by John M. Last (1988) as "the study of the distribution and determinants of health-related states or events in specified populations, and the application of this study to the control of health problems."',
      introduction:
        'Epidemiology is the foundational diagnostic discipline of Community Medicine. While clinical medicine focuses on an individual patient, epidemiology treats the entire community as its patient—examining disease frequency, patterns across time, place, and person, and the causal pathways that enable rational public health action.',
      classification: {
        summary: 'Epidemiological studies are broadly divided into Observational and Experimental designs:',
        table: {
          headers: ['Major Branch', 'Sub-Types', 'Primary Purpose & Unit of Study'],
          rows: [
            [
              '1. Descriptive Epidemiology',
              'Case reports, Case series, Cross-sectional (prevalence) surveys',
              'Describes disease distribution by Time, Place, and Person; formulates etiological hypotheses.',
            ],
            [
              '2. Analytical Epidemiology (Observational)',
              'Ecological (correlational), Cross-sectional analytical, Case-Control (retrospective), Cohort (prospective/retrospective)',
              'Tests hypotheses and quantifies strength of association using Odds Ratio (OR) or Relative Risk (RR).',
            ],
            [
              '3. Experimental / Interventional Epidemiology',
              'Randomized Controlled Trials (RCTs), Field Trials (vaccines), Community Trials (fluoridation)',
              'Confirms causal efficacy and safety of preventive or therapeutic interventions with investigator manipulation.',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Three Principal Aims of Epidemiology (IEA)',
          bullets: [
            'Describe Distribution & Magnitude: Measure disease burden (incidence, prevalence, mortality) in human populations across demographic, geographic, and temporal gradients.',
            'Identify Etiological Factors (Determinants): Uncover biological, environmental, behavioural, and social risk factors responsible for disease pathogenesis.',
            'Provide Data for Planning & Evaluation: Guide priority setting, resource allocation, implementation, and impact evaluation of preventive, curative, and rehabilitative health services.',
          ],
        },
        {
          heading: 'Epidemiological Approach (Asking Questions & Making Comparisons)',
          bullets: [
            'Asking Systematic Questions: Related to health events (What is the event? How big? Where? When? Who is affected? Why?) and health action (What can be done? At what cost?).',
            'Making Valid Comparisons: Comparing disease rates between exposed and unexposed groups (or cases vs. controls) using standardized criteria and unbiased sampling.',
          ],
          diagram: {
            title: 'Epidemiological Study Design Hierarchy',
            ascii: `               [ EPIDEMIOLOGICAL STUDIES ]
                           |
        +------------------+------------------+
        |                                     |
  OBSERVATIONAL                         EXPERIMENTAL
        |                                     |
  +-----+------+                     +--------+--------+
  |            |                     |                 |
Descriptive  Analytical          Clinical (RCT)   Field / Community
(Time/Place/ |                                    Trials
 Person)     +-- Case-Control (Odds Ratio)
             +-- Cohort Study (Relative Risk)
             +-- Cross-Sectional / Ecological`,
            caption: 'Progression from hypothesis generation (Descriptive) to hypothesis confirmation (Analytical & Experimental).',
          },
        },
      ],
      clinicalImportance: [
        'Guides outbreak investigation (e.g., cholera, dengue, COVID-19) by identifying index cases, spot maps, and common-source exposures.',
        'Establishes diagnostic test validity (Sensitivity, Specificity, Predictive Values) used daily in clinical screening.',
        'Provides the evidence base for National Health Programmes (NTEP, NVBDCP, UIP, NP-NCD) and homoeopathic Genus Epidemicus surveillance.',
      ],
      conclusion:
        'Epidemiology bridges bedside clinical medicine and population health; its ultimate goal is to eliminate or reduce health problems and promote the well-being of society as a whole.',
    },
  },
  {
    id: 'fb-cm-2019-q5',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.5',
    marks: 20,
    university: UNI,
    question:
      'What are different methods of excreta disposal? Write about the working of a sewage treatment plant.',
    keywords: [
      'Sanitation Barrier',
      'RCA Latrine',
      'Septic Tank',
      'Water-Carriage System',
      'Activated Sludge Process',
      'BOD ≤ 30 mg/L',
    ],
    answer: {
      definition:
        'Safe excreta disposal is the hygienic isolation and scientific treatment of human faeces and urine so that pathogenic organisms cannot reach water, soil, food, flies, or fingers—forming an impermeable Sanitation Barrier.',
      introduction:
        'Improper excreta disposal drives faeco-oral transmission ("5 Fs": Faeces → Fluids, Fingers, Flies, Fields, Food) causing cholera, typhoid, viral hepatitis A/E, polio, and helminthiasis. India addresses this through rural water-seal latrines and urban sewage treatment plants (STPs).',
      classification: {
        summary: 'Methods of excreta disposal are classified into Unsewered (rural/semi-urban) and Sewered (urban) systems:',
        items: [
          'Unsewered Areas — Service Type (Conservancy): Outdated bucket/manual scavenging (banned by law in India).',
          'Unsewered Areas — Non-Service (Sanitary) Latrines: Bore-hole latrine, Dug-well (pit) latrine, Water-seal pour-flush latrines (RCA, PRAI, Sulabh Shauchalaya), Septic tank, Aqua privy.',
          'Unsewered Areas — Temporary / Camp Latrines: Shallow trench latrine, Deep trench latrine, Pit latrine.',
          'Sewered Areas (Water-Carriage System): Underground sewers transporting sewage to a modern Sewage Treatment Plant (STP), Oxidation Pond, or Sea/Land outfall.',
        ],
      },
      mainExplanation: [
        {
          heading: 'Key Rural Sanitary Solution — RCA Water-Seal Latrine',
          bullets: [
            'Core Design: Impervious squatting plate + trap maintaining a 2 cm water seal (blocks flies and odour) + connecting pipe leading to an indirect leaching pit (or twin alternating pits in Sulabh Shauchalaya).',
            'Location Rule: Must be sited ≥15 metres (50 ft) away from and at a lower elevation than any drinking-water well.',
          ],
        },
        {
          heading: 'Working of a Modern Sewage Treatment Plant (STP)',
          diagram: {
            title: 'Primary & Secondary Sewage Treatment Flow',
            ascii: `Raw Sewage -> [1. Screening] -> [2. Grit Chamber] -> [3. Primary Sedimentation]
                                                           |                |
                                                  (Primary Effluent)  (Primary Sludge)
                                                           |                |
                                                           v                v
                                           [4. Aerobic Bio-Treatment] [Sludge Digester]
                                            (Trickling Filter OR       (Anaerobic ->
                                             Activated Sludge Tank)     Methane + Manure)
                                                           |
                                                           v
                                           [5. Secondary Sedimentation]
                                                           |
                                                           v
                                           [6. Chlorination] -> River (BOD <= 30 mg/L)`,
            caption: 'Two-stage purification combining physical settling with aerobic microbial oxidation.',
          },
          bullets: [
            'Primary Treatment (Physical): (1) Screening traps rags/plastics; (2) Grit Chamber settles heavy sand/gravel in 30–60 sec; (3) Primary Sedimentation Tank (6–8 hrs retention) settles 50–70% suspended solids as sludge and reduces BOD by ~30–40%.',
            'Secondary Treatment (Aerobic Biological Oxidation): Effluent is oxidized either via a Trickling Filter (crushed-stone bed coated with microbial Zoogleal slime) OR the Activated Sludge Process (aeration tank mixing sewage with bacteria-rich activated sludge for 6–8 hrs under forced air).',
            'Secondary Clarification & Sludge Digestion: Humus/activated sludge settles out; raw sludge undergoes anaerobic digestion (3–4 weeks) yielding odourless manure and biogas (methane).',
            'Final Effluent Standard: Chlorinated effluent meeting BOD ≤ 30 mg/L and suspended solids ≤ 100 mg/L is safely discharged into rivers or reused for irrigation.',
          ],
        },
      ],
      clinicalImportance: [
        'Breaks the faeco-oral transmission chain of enteric fever, cholera, poliomyelitis, hookworm anaemia, and childhood stunting.',
        'Directly underpins Swachh Bharat Mission (ODF-Plus) and urban river rejuvenation programmes across India.',
      ],
      conclusion:
        'Combining rural twin-pit pour-flush latrines with scientifically operated municipal Sewage Treatment Plants is one of the highest-impact preventive measures in public health.',
    },
  },
  {
    id: 'fb-cm-2018-q3',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2018,
    questionNumber: 'Q.3',
    marks: 20,
    university: UNI,
    question: 'What is health? Discuss in detail indicators of health.',
    keywords: [
      'WHO Definition 1948',
      'Mortality Indicators',
      'Morbidity & DALY',
      'PQLI & HDI',
      'IMR & Life Expectancy',
      'Health Care Delivery',
    ],
    answer: {
      definition:
        'WHO (1948) defines Health as "a state of complete physical, mental and social well-being and not merely an absence of disease or infirmity," later broadened to include the ability to lead a socially and economically productive life.',
      introduction:
        'Because health is multidimensional and cannot be measured by a single metric, public health uses standardized "Indicators of Health"—variables that measure changes in community health status, track National Health Programme progress, and enable international comparison.',
      classification: {
        summary: 'Major groups of Health Indicators (Park’s PSM):',
        table: {
          headers: ['Category', 'Key Indicators', 'Public Health Significance'],
          rows: [
            [
              '1. Mortality Indicators',
              'Crude Death Rate (CDR), Life Expectancy at Birth, Infant Mortality Rate (IMR), Child Mortality Rate, Under-5 Mortality Rate (U5MR), Maternal Mortality Ratio (MMR), Proportional Mortality Rate',
              'IMR is the most sensitive indicator of overall socio-economic development and MCH care; Life Expectancy reflects long-term positive health.',
            ],
            [
              '2. Morbidity Indicators',
              'Incidence rate, Point & Period Prevalence, Notification rates, OPD/hospital admission rates, Spell of sickness',
              'Captures non-fatal chronic illness burden (diabetes, mental illness, arthritis) missed by mortality statistics.',
            ],
            [
              '3. Disability Indicators',
              'Sullivan’s Index (disability-free life expectancy), HALE, DALY (Disability-Adjusted Life Year = YLL + YLD)',
              'DALY quantifies total burden of premature death plus years lived with disability (1 DALY = 1 lost year of healthy life).',
            ],
            [
              '4. Nutritional Status Indicators',
              'Anthropometry of under-5s (weight-for-age, height-for-age, MUAC), Low Birth Weight (<2.5 kg) prevalence',
              'Early sensitive markers of childhood nutrition and maternal health.',
            ],
            [
              '5. Health Care Delivery & Utilization',
              'Doctor–population ratio, Bed–population ratio, Immunization coverage %, ANC coverage %, Bed occupancy rate',
              'Reflects equity, availability, and community acceptance of health services.',
            ],
            [
              '6. Socio-Economic & Composite Indices',
              'Literacy rate, Per capita GNP, Housing/sanitation, PQLI (0–100), HDI (0–1)',
              'HDI integrates life expectancy at birth, mean/expected schooling, and GNI per capita (PPP).',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Characteristics of an Ideal Health Indicator (WHO Criteria)',
          bullets: [
            'Valid: Must accurately measure what it is intended to measure.',
            'Reliable & Objective: Consistent results when measured by different observers under similar conditions.',
            'Sensitive & Specific: Responsive to genuine changes in the health situation and specific to that situation alone.',
            'Feasible & Relevant: Economically collectible within routine health systems and directly useful for policy decisions.',
          ],
        },
        {
          heading: 'Key Composite Indices — PQLI vs. HDI',
          bullets: [
            'PQLI (Physical Quality of Life Index): Average of IMR, Life Expectancy at age 1, and Adult Literacy (0–100 scale; excludes income).',
            'HDI (Human Development Index — UNDP): Geometric mean of Life Expectancy at birth, Education (mean & expected years), and GNI per capita PPP (0–1 scale).',
          ],
        },
      ],
      clinicalImportance: [
        'Allows health officers to detect rising MMR, IMR, or NCD trends early and redirect district resources.',
        'Forms the basis of SDG-3 health targets (MMR <70, NMR ≤12, U5MR ≤25 by 2030) and India’s NITI Aayog State Health Index.',
      ],
      conclusion:
        'No single metric captures complete human well-being; combining mortality, morbidity, DALY, nutritional, and socio-economic indicators gives a holistic diagnosis of community health.',
    },
  },
  {
    id: 'fb-cm-2017-q1',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2017,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question:
      'What is dengue syndrome and dengue haemorrhagic fever, clinical, laboratory diagnosis and control measures?',
    keywords: [
      'Aedes aegypti',
      'Breakbone Fever',
      'DHF Grades I–IV',
      'NS1 Antigen ELISA',
      'Plasma Leakage',
      'Source Reduction & Dry Day',
    ],
    answer: {
      definition:
        'Dengue Syndrome is an acute arboviral febrile illness caused by four distinct serotypes of Dengue virus (DENV 1–4, Flavivirus) transmitted by Aedes mosquitoes, ranging from classical Dengue Fever ("Breakbone Fever") to life-threatening Dengue Haemorrhagic Fever (DHF) and Dengue Shock Syndrome (DSS).',
      introduction:
        'Dengue is the fastest-spreading mosquito-borne viral disease in urban and peri-urban India, peaking during monsoon and post-monsoon months due to domestic water storage.',
      classification: {
        summary: 'WHO Classification of Dengue (Traditional DHF Grades I–IV & Revised 2009 System):',
        table: {
          headers: ['Grade / Category', 'Key Clinical & Laboratory Criteria'],
          rows: [
            ['Classical Dengue Fever', 'Sudden high fever (saddle-back), severe retro-orbital pain, intense myalgia/arthralgia, maculopapular rash, leukopenia.'],
            ['DHF Grade I', 'Fever + non-specific symptoms + Positive Tourniquet Test (≥20 petechiae/2.5 cm²) + Thrombocytopenia (<1,00,000/mm³) + Haemoconcentration (Hct rise ≥20%).'],
            ['DHF Grade II', 'Grade I PLUS spontaneous bleeding (petechiae, epistaxis, gum bleed, haematemesis, melaena).'],
            ['DHF Grade III (DSS)', 'Circulatory failure: rapid weak pulse, narrow pulse pressure (≤20 mmHg) or hypotension, cold clammy skin, restlessness.'],
            ['DHF Grade IV (DSS)', 'Profound shock with unrecordable blood pressure and pulse.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Epidemiology & Pathogenesis',
          bullets: [
            'Vector: Female Aedes aegypti (daytime biter; breeds in clean artificial water containers—coolers, tanks, tyres, flower pots).',
            'Antibody-Dependent Enhancement (ADE): Heterotypic secondary infection triggers non-neutralizing cross-reactive antibodies, amplifying viral load and cytokine storm → capillary plasma leakage → haemoconcentration and shock.',
          ],
        },
        {
          heading: 'Laboratory Diagnosis',
          bullets: [
            'Days 1–5 (Acute Viraemic Phase): NS1 Antigen ELISA (gold standard early screening) and RT-PCR (serotype identification).',
            'After Day 5: IgM MAC-ELISA (recent primary infection) and paired IgG rise (secondary infection).',
            'Haematological Monitoring: Serial Platelet count and Haematocrit (PCV — rising Hct ≥20% signals critical plasma leakage).',
          ],
        },
        {
          heading: 'Clinical Management & Community Control (NVBDCP)',
          bullets: [
            'Clinical Care: Oral/IV isotonic crystalloid fluid replacement (Ringer’s Lactate / Normal Saline) titrated to Hct and urine output; Paracetamol for fever. Strictly AVOID Aspirin/NSAIDs (bleeding risk). Platelet transfusion only for active bleeding or count <10,000/mm³.',
            'Anti-Larval Control (Cornerstone): Weekly "Dry Day" emptying coolers/pots, tight lids on overhead tanks, Temephos (1 ppm) larvicide, Gambusia fish.',
            'Anti-Adult Control & Personal Protection: Thermal fogging / ULV Malathion spraying during outbreaks, mosquito nets for febrile patients (first 5 days), DEET repellents, full-sleeve clothing.',
          ],
        },
      ],
      clinicalImportance: [
        'Recognizing Warning Signs (persistent vomiting, severe abdominal pain, mucosal bleed, lethargy, rising Hct with falling platelets) prevents DSS mortality.',
        'Early fluid management reduces case fatality from >20% in untreated DSS to <1%.',
      ],
      conclusion:
        'Because no universal vaccine is in routine UIP yet, integrated vector source reduction paired with early warning-sign triage and fluid therapy remains the cornerstone of dengue control.',
    },
  },
  {
    id: 'fb-cm-2016-q2',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2016,
    questionNumber: 'Q.2',
    marks: 20,
    university: UNI,
    question:
      'As a physician what steps would you like to take to reduce IMR & MMR (Mother Mortality Rate) in India?',
    keywords: [
      'IMR & NMR',
      'MMR & Direct Causes',
      'AMTSL & PPH',
      'JSY, JSSK & PMSMA',
      'SNCU & HBNC',
      'UIP & IMNCI',
    ],
    answer: {
      definition:
        'Infant Mortality Rate (IMR) is the number of deaths of infants (<1 year) per 1,000 live births in a year. Maternal Mortality Ratio (MMR) is the number of maternal deaths (during pregnancy or within 42 days of termination from pregnancy-related causes) per 1,00,000 live births.',
      introduction:
        'IMR (~28/1,000 live births in India) and MMR (~97/1,00,000 live births) are the most sensitive barometers of maternal-child health services. Over two-thirds of infant deaths occur in the neonatal period, and the majority of maternal deaths stem from preventable direct obstetric complications.',
      mainExplanation: [
        {
          heading: 'Part I: Concrete Steps to Reduce IMR in India',
          bullets: [
            'Prevent Prematurity & Low Birth Weight: Early ANC registration (<12 weeks), minimum 4 ANC visits, maternal nutrition (+350 kcal/day), IFA + Calcium supplementation (Anaemia Mukt Bharat), and 2 doses of Td vaccine.',
            'Skilled Delivery & Essential Newborn Care: 100% institutional deliveries ("5 Cleans"), immediate thermal care, delayed cord clamping, neonatal resuscitation (NSSK), and breastfeeding initiation within 1 hour.',
            'Facility & Home Newborn Care: Kangaroo Mother Care (KMC) for LBW babies, Special Newborn Care Units (SNCUs) at district hospitals, and 6–7 Home-Based Newborn Care (HBNC) visits by ASHA.',
            'Universal Immunization & IMNCI: Complete UIP / Mission Indradhanush vaccination, exclusive breastfeeding for 6 months, ORS + Zinc (14 days) for diarrhoea, prompt ARI antibiotics (SAANS), and RBSK screening.',
          ],
        },
        {
          heading: 'Part II: Concrete Steps to Reduce MMR in India',
          table: {
            headers: ['Major Cause of MMR', 'Targeted Clinical Intervention', 'National Programme'],
            rows: [
              ['Postpartum Haemorrhage (PPH — #1)', 'Active Management of Third Stage of Labour (AMTSL — Oxytocin 10 IU IM), 24×7 blood storage/transfusion', 'LaQshya, FRUs, SUMAN'],
              ['Hypertensive Disorders (Eclampsia)', 'Monthly BP & urine albumin screening, Magnesium sulphate (Pritchard regimen) for eclampsia', 'PMSMA (9th of every month)'],
              ['Sepsis & Obstructed Labour', 'Aseptic delivery, Partograph monitoring, timely C-section at Comprehensive EmOC centres', 'JSY, JSSK (zero-expense care)'],
              ['Unsafe Abortion & Anaemia', 'Safe MTP services, universal contraception (PPIUCD, Antara, Chhaya), IV Iron Sucrose for severe anaemia', 'RMNCAH+N, Anaemia Mukt Bharat'],
            ],
          },
          bullets: [
            'Eliminate the "Three Delays": Free 108/102 ambulance transport (JSSK), mandatory 48-hour institutional postnatal stay, and Maternal Death Surveillance & Response (MDSR) audits.',
          ],
        },
      ],
      clinicalImportance: [
        'Integrating antenatal risk screening, skilled birth attendance, EmOC, SNCU referral, and ASHA home follow-up creates a continuous Continuum of Care from pre-conception through age five.',
      ],
      conclusion:
        'Achieving India’s SDG-3 targets (MMR <70 and NMR ≤12) demands clinical vigilance at delivery rooms combined with social empowerment, female literacy, birth spacing, and nutrition.',
    },
  },
  {
    id: 'fb-cm-2015-q1',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2015,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Describe natural history of disease in detail.',
    keywords: [
      'Pre-Pathogenesis Phase',
      'Pathogenesis Phase',
      'Epidemiological Triad',
      'Clinical Horizon',
      'Iceberg Phenomenon',
      'Levels of Prevention',
    ],
    answer: {
      definition:
        'Natural History of Disease is the uninterrupted progression of a disease process in an individual over time—from initial exposure to causative agents/risk factors in the environment to its final outcome (recovery, chronicity, disability, or death)—in the absence of medical intervention.',
      introduction:
        'Originally articulated by Leavell and Clark, the Natural History of Disease is the backbone of Preventive Medicine because it maps the exact stage at which Primordial, Primary, Secondary, and Tertiary prevention can intercept a disease.',
      classification: {
        summary: 'The Natural History unfolds in two continuous phases:',
        items: [
          'Phase I — Pre-Pathogenesis Phase (Period before man is involved): Dynamic interaction of Agent, Host, and Environment (Epidemiological Triad) prior to entry of the agent into the host.',
          'Phase II — Pathogenesis Phase (Course of disease in man): Entry of agent → Incubation / Latent period → Subclinical tissue changes → Clinical Horizon → Signs & Symptoms → Recovery / Carrier / Disability / Death.',
        ],
      },
      mainExplanation: [
        {
          heading: 'Schematic Diagram — Natural History & Levels of Prevention',
          diagram: {
            title: 'Leavell & Clark Model of Natural History of Disease',
            ascii: `PRE-PATHOGENESIS PHASE            |            PATHOGENESIS PHASE
(Before man is affected)          |      (Disease process inside human host)
----------------------------------+---------------------------------------------
[Agent] <-> [Host] <-> [Env.]     | Entry -> Incubation -> Early Tissue Change
  Equilibrium disturbed           | ---------------- CLINICAL HORIZON ----------
  (Disease Stimulus)              | Clinical Illness -> Convalescence -> Outcome
                                  | (Recovery / Chronicity / Disability / Death)
----------------------------------+---------------------------------------------
PRIMORDIAL & PRIMARY PREVENTION   | SECONDARY PREVENTION  | TERTIARY PREVENTION
- Lifestyle / Health Promotion    | - Early Diagnosis     | - Disability Limit.
- Specific Protection (Vaccines)  | - Prompt Treatment    | - Rehabilitation`,
            caption: 'Intervention earlier in the timeline yields greater public health impact at lower cost.',
          },
        },
        {
          heading: 'Spectrum of Disease & Iceberg Phenomenon',
          bullets: [
            'Spectrum of Disease: Variation in clinical severity from silent subclinical infection to fatal illness (e.g., >90% polio infections are subclinical, whereas rabies is nearly 100% fatal).',
            'Iceberg Phenomenon: Visible tip above waterline = diagnosed clinical cases; huge submerged portion = subclinical cases, latent infections, and carriers (e.g., Hypertension, Diabetes, TB, HIV).',
          ],
        },
      ],
      clinicalImportance: [
        'Screening tests (Pap smear, BP, fasting glucose) are specifically designed to catch disease in the detectable pre-clinical phase before irreversible organ damage occurs.',
        'Guides clinicians to combine curative care with rehabilitation and primary prevention for family contacts.',
      ],
      conclusion:
        'Understanding the natural history of disease transforms medical practice from late reactive treatment into proactive, stage-targeted disease prevention.',
    },
  },
  {
    id: 'fb-cm-2014-q1',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2014,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question:
      'Define family planning and discuss various methods of contraception for male & female.',
    keywords: [
      'WHO 1971 Definition',
      'Cafeteria Approach',
      'Spacing vs Terminal',
      'CuT-380A & PPIUCD',
      'Antara & Chhaya',
      'No-Scalpel Vasectomy (NSV)',
    ],
    answer: {
      definition:
        'WHO (1971) defines Family Planning as "a way of thinking and living that is adopted voluntarily, upon the basis of knowledge, attitudes and responsible decisions by individuals and couples, in order to promote the health and welfare of the family group and thus contribute effectively to the social development of a country."',
      introduction:
        'India launched the world’s first official National Family Planning Programme in 1952. Modern family planning emphasizes voluntary informed choice ("Cafeteria Approach"), maternal-child health protection, and achieving replacement-level fertility (TFR 2.1).',
      classification: {
        summary: 'Contraceptive methods are classified into Spacing (Temporary) and Terminal (Permanent) methods:',
        table: {
          headers: ['Method Group', 'Male Methods', 'Female Methods'],
          rows: [
            [
              '1. Barrier Methods',
              'Male Condom (Nirodh — dual protection against pregnancy & STIs/HIV)',
              'Female Condom, Diaphragm (Dutch cap), Vaginal sponge, Spermicides (Nonoxynol-9)',
            ],
            [
              '2. Intra-Uterine Devices (IUCDs)',
              'Not applicable',
              'Copper IUCDs: CuT-380A (10 yrs), CuT-375 (5 yrs); Hormonal: LNG-IUS / Mirena (5–8 yrs); Postpartum PPIUCD',
            ],
            [
              '3. Hormonal & Non-Steroidal',
              'Investigational (RISUG)',
              'Combined OCP (Mala-N), Progestogen-Only Pill (POP), Injectable DMPA (Antara — q3mo), Non-steroidal weekly pill Centchroman (Chhaya), Implants, Emergency Pill (LNG 1.5 mg within 72 hrs)',
            ],
            [
              '4. Natural / Behavioural',
              'Coitus interruptus, Abstinence',
              'Calendar/Rhythm, Basal Body Temp, Cervical Mucus (Billings), Lactational Amenorrhoea Method (LAM — first 6 mo)',
            ],
            [
              '5. Terminal (Permanent)',
              'No-Scalpel Vasectomy (NSV — outpatient; needs 3-month backup until azoospermia)',
              'Minilaparotomy Tubectomy (Pomeroy’s) & Laparoscopic Tubal Occlusion',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Key Features of Ideal Contraceptive & Pearl Index',
          bullets: [
            'Ideal Contraceptive Criteria: Safe, effective (low failure rate), acceptable, inexpensive, reversible (for spacing), simple to use, and coitus-independent.',
            'Pearl Index: Number of accidental pregnancies per 100 woman-years of exposure (HWY). Lower Pearl Index = higher efficacy (IUCD & Sterilization <1; Combined OCP ~0.3–3; Condoms ~2–14).',
            'National Programme Innovations: Mission Parivar Vikas (high-fertility districts), free supply of Mala-N, Chhaya, Antara, CuT-380A, Nirodh, and ASHA doorstep delivery.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents high-risk pregnancies (<18 yrs, >35 yrs, parity >3, spacing <2 yrs), cutting MMR, unsafe abortions, and neonatal mortality dramatically.',
        'Clinicians must screen for contraindications before prescribing combined OCPs (thromboembolism, uncontrolled hypertension, active liver disease, migraine with aura, smokers >35 yrs).',
      ],
      conclusion:
        'Voluntary, couple-centered contraception backed by the Cafeteria Approach safeguards maternal health while stabilizing India’s demographic growth.',
    },
  },
  {
    id: 'fb-cm-2013-q1',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2013,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question:
      'What is the demographic cycle? Describe different stages of the demographic cycle; what suggestions would you like to give to stabilize the population of our country?',
    keywords: [
      'Demographic Transition',
      '5 Stages',
      'Demographic Gap',
      'Late Expanding Stage',
      'TFR 2.1 & NRR = 1',
      'Female Literacy',
    ],
    answer: {
      definition:
        'The Demographic Cycle (Demographic Transition) is the historical sequence of five stages through which every nation’s population passes from high birth and death rates to low birth and death rates as socio-economic development and healthcare advance.',
      introduction:
        'Population dynamics profoundly govern food security, housing, healthcare infrastructure, and disease transmission. India passed the "Year of Great Divide" in 1921 and is currently completing Stage 3 (Late Expanding) toward Stage 4 (Low Stationary).',
      classification: {
        summary: 'The Five Stages of the Demographic Cycle:',
        table: {
          headers: ['Stage', 'Birth Rate', 'Death Rate', 'Population Trend & Example'],
          rows: [
            ['Stage 1: High Stationary', 'High', 'High', 'Stationary (BR ≈ DR). Pre-1920 India.'],
            ['Stage 2: Early Expanding', 'High', 'Begins to fall', 'Rapid growth (widening demographic gap). Sub-Saharan Africa; India 1921–1971.'],
            ['Stage 3: Late Expanding', 'Begins to fall', 'Falls further (low)', 'Growth continues as BR > DR, then slows. India (overall).'],
            ['Stage 4: Low Stationary', 'Low', 'Low', 'Zero growth (TFR ≈ 2.1). UK, USA, Kerala, Tamil Nadu.'],
            ['Stage 5: Declining', 'Lower than DR', 'Low', 'Population shrinks (ageing society). Japan, Germany, Italy.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Demographic Transition Curve',
          diagram: {
            title: 'Birth Rate vs. Death Rate Across Five Stages',
            ascii: `Rate |  Stage 1  |  Stage 2  |  Stage 3  |  Stage 4  |  Stage 5
High |----BR-----|----BR-----|\\          |           |
     |----DR-----|\\          | \\  BR     |           |
Low  |           | \\__DR_____|__\\___BR___|____BR_____|\\___DR___
     |           |           |   \\__DR___|____DR_____| \\__BR___
     +-----------+-----------+-----------+-----------+---------> Time`,
            caption: 'The vertical gap between BR and DR in Stages 2–3 is the Demographic Gap.',
          },
        },
        {
          heading: 'Actionable Suggestions to Stabilize India’s Population',
          bullets: [
            'Universal Contraceptive Access: Eliminate unmet need via PPIUCD, Antara, Chhaya, Condoms, and boost male participation through No-Scalpel Vasectomy (NSV).',
            'Female Secondary & Higher Education: The strongest single determinant delaying marriage and lowering Total Fertility Rate (TFR).',
            'Raise Age at Marriage & Birth Spacing: Enforce legal age at marriage and promote ≥3-year birth spacing.',
            'Reduce IMR & Child Mortality: High child survival removes the parental compulsion to have extra children as "insurance".',
            'Target High-Fertility Districts (Mission Parivar Vikas): Intensive ASHA counselling, old-age social security (curbing son preference), and strict PCPNDT Act enforcement.',
          ],
        },
      ],
      clinicalImportance: [
        'As India moves into Stage 4, the epidemiological transition shifts disease burden from acute infections toward geriatric and non-communicable diseases (hypertension, diabetes, cancers, dementia).',
      ],
      conclusion:
        'Sustainable population stabilization (NRR = 1, TFR = 2.1) is best achieved not by coercion, but by women’s education, child survival, and universal voluntary family planning.',
    },
  },
  {
    id: 'fb-cm-2012-q3',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2012,
    questionNumber: 'Q.3',
    marks: 20,
    university: UNI,
    question:
      'What is a BMW? Explain different categories of BMW with their container code.',
    keywords: [
      'BMW Rules 2016',
      '4 Colour Codes',
      'Yellow Red White Blue',
      'Source Segregation',
      '48-Hour Storage Limit',
      'CBWTF & Autoclaving',
    ],
    answer: {
      definition:
        'Biomedical Waste (BMW) is any solid, liquid, or sharps waste generated during the diagnosis, treatment, or immunization of human beings or animals, research activities pertaining thereto, or production/testing of biologicals or health camps (BMW Management Rules, 2016, Govt. of India).',
      introduction:
        'While 75–85% of hospital waste is general non-hazardous waste, the remaining 15–25% infectious/hazardous BMW carries serious risks of Hepatitis B, Hepatitis C, HIV, needle-stick injuries, and toxic dioxin emissions unless segregated at source.',
      classification: {
        summary: 'Streamlined 4-Category Colour-Coded System (BMW Management Rules, 2016, amended 2018–19):',
        table: {
          headers: ['Container Colour & Type', 'Waste Included', 'Treatment & Disposal'],
          rows: [
            [
              'YELLOW (Non-chlorinated plastic bag / container)',
              'Human & animal anatomical waste; blood-soaked dressings/cotton/POP; expired & cytotoxic drugs; chemical solid/liquid waste; soiled linen; microbiology/lab waste & blood bags.',
              'Incineration / Plasma Pyrolysis / Deep Burial (remote); autoclave pre-treatment for lab waste & blood bags; ETP for chemical liquid.',
            ],
            [
              'RED (Non-chlorinated plastic bag / container)',
              'Contaminated recyclable plastics: IV tubing/sets, catheters, urine bags, syringes WITHOUT needles, vacutainers, plastic bottles, gloves.',
              'Autoclaving / Microwaving / Hydroclaving + shredding → authorized recyclers (NEVER incinerated).',
            ],
            [
              'WHITE (Translucent puncture-proof, leak-proof container)',
              'Metal sharps: needles, syringes with fixed needles, scalpels, blades, lancets.',
              'Autoclaving / Dry heat sterilization + shredding/encapsulation → foundry or concrete sharps pit.',
            ],
            [
              'BLUE (Cardboard box with blue marking / puncture-proof)',
              'Broken/discarded glassware, medicine vials & ampoules (non-cytotoxic), metallic body implants.',
              'Disinfection (sodium hypochlorite / autoclaving) → authorized recycling.',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: 'Mandatory Operational Safeguards in Hospitals',
          bullets: [
            'Segregation at Point of Generation: Never mix BMW with general municipal waste; seal bags at 3/4th capacity.',
            '48-Hour Rule & Bar-Coding: Untreated BMW must NOT be stored >48 hours; bags must carry bar-codes for CBWTF tracking.',
            'Staff Protection: Mandatory Hepatitis B & Tetanus immunization, heavy-duty PPE, needle-stick injury register, and annual training.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents healthcare-associated infections (HAIs), occupational HBV/HIV transmission among doctors/nurses/sanitation staff, and reuse of contaminated syringes.',
      ],
      conclusion:
        'Strict bedside segregation into Yellow, Red, White, and Blue containers is the single most decisive step in safe biomedical waste management.',
    },
  },
  {
    id: 'fb-cm-2011-q2',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2011,
    questionNumber: 'Q.2',
    marks: 20,
    university: UNI,
    question:
      'Describe immunization, host defenses, immunizing agent and write about the national immunization schedule.',
    keywords: [
      'Active vs Passive Immunity',
      'Live Attenuated vs Killed',
      'Herd Immunity',
      'UIP & Mission Indradhanush',
      'Pentavalent & fIPV',
      'Cold Chain (2–8°C)',
    ],
    answer: {
      definition:
        'Immunization is the process whereby a person is rendered immune or resistant to an infectious disease—typically by administration of a vaccine or immunoglobulin—stimulating specific protective defences against subsequent infection.',
      introduction:
        'Immunization is among the most cost-effective public health interventions in history, responsible for the global eradication of Smallpox and the elimination of Wild Poliovirus in India (certified 2014).',
      classification: {
        summary: 'Host Defences & Immunizing Agents:',
        items: [
          'Innate (Non-Specific) Host Defences: Intact skin/mucosa, gastric HCl, lysozyme, neutrophils, macrophages, NK cells, complement, interferons.',
          'Adaptive (Specific) Defences: Active Immunity (host makes own antibodies + memory — slow onset, durable) vs. Passive Immunity (preformed antibodies — instant, short-lived); Humoral (B-cells) vs. Cell-Mediated (T-cells); Herd Immunity.',
          'Immunizing Agents: (1) Live Attenuated Vaccines (BCG, OPV, MR, Rotavirus, JE SA 14-14-2), (2) Killed/Inactivated Vaccines (IPV, Rabies, Hep A), (3) Subunit/Recombinant (Hep B, PCV, Hib, HPV), (4) Toxoids (Diphtheria, Tetanus), (5) Immunoglobulins/Antisera (HRIG, TIG, HBIG).',
        ],
      },
      mainExplanation: [
        {
          heading: 'National Immunization Schedule (NIS — India, UIP)',
          table: {
            headers: ['Target Age / Group', 'Vaccines Given', 'Route & Site'],
            rows: [
              ['Pregnant Women', 'Td-1, Td-2 (4 wks later), or Td-Booster', 'IM — Upper arm'],
              ['At Birth', 'BCG, OPV-0, Hepatitis B Birth Dose (within 24 hrs)', 'BCG: ID left upper arm; OPV: Oral; Hep-B: IM anterolateral thigh'],
              ['6, 10 & 14 Weeks', 'OPV-1,2,3; Pentavalent-1,2,3 (DPT+HepB+Hib); Rotavirus-1,2,3; fIPV (6 & 14 wks); PCV (6 & 14 wks)', 'Penta/PCV: IM thigh; fIPV: ID right upper arm; OPV/RVV: Oral'],
              ['9–12 Months', 'MR-1, JE-1 (endemic districts), PCV-Booster, Vitamin A (1st dose — 1 lakh IU)', 'MR/JE: SC upper arm; Vit A: Oral'],
              ['16–24 Months', 'DPT Booster-1, OPV Booster, MR-2, JE-2, Vitamin A (2 lakh IU q6mo till 5 yrs)', 'DPT: IM thigh; MR/JE: SC upper arm'],
              ['5–6, 10 & 16 Years', 'DPT Booster-2 (5–6 yrs); Td at 10 yrs & Td at 16 yrs', 'IM — Upper arm'],
            ],
          },
        },
        {
          heading: 'Cold Chain & Vaccine Safety',
          bullets: [
            'Cold Chain: System of storing and transporting vaccines at recommended temperatures (+2°C to +8°C at PHC ILR/vaccine carriers; OPV at −15°C to −25°C in deep freezers) monitored via Vaccine Vial Monitors (VVMs).',
            'AEFI Surveillance: Mandatory 30-minute post-vaccination observation with anaphylaxis kit (Adrenaline 1:1000) ready at every session site.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents 12 major vaccine-preventable diseases free of cost under UIP, drastically lowering U5MR and lifelong disabilities (polio paralysis, congenital rubella, liver cirrhosis).',
      ],
      conclusion:
        'Maintaining high immunization coverage, strict cold-chain integrity, and active AEFI surveillance protects both individual children and entire communities via herd immunity.',
    },
  },
  {
    id: 'fb-cm-2010-q2',
    subjectId: 'community_medicine',
    subjectName: 'Community Medicine (SPM)',
    paper: 'Paper I',
    year: 2010,
    questionNumber: 'Q.2',
    marks: 20,
    university: UNI,
    question:
      'What is primary health care? Discuss health care delivery systems in rural areas.',
    keywords: [
      'Alma-Ata 1978',
      '4 Pillars of PHC',
      '8 Elements',
      '3-Tier Rural System',
      'Sub-Centre / PHC / CHC',
      'Ayushman Arogya Mandir',
    ],
    answer: {
      definition:
        'The Alma-Ata International Conference (1978) defined Primary Health Care as "essential health care based on practical, scientifically sound and socially acceptable methods and technology made universally accessible to individuals and families in the community through their full participation and at a cost that the community and country can afford."',
      introduction:
        'Primary Health Care is the first level of contact between individuals/families and the national health system, bringing healthcare as close as possible to where people live and work.',
      classification: {
        summary: 'Four Principles (Pillars) & Eight Essential Elements of Primary Health Care:',
        items: [
          '4 Principles: (1) Equitable distribution, (2) Community participation, (3) Intersectoral coordination (water, agriculture, education), (4) Appropriate technology.',
          '8 Essential Elements (ELEMENTS mnemonic): Education concerning prevailing health problems; Locally endemic disease control; Expanded immunization; Maternal & child health + family planning; Essential drugs; Nutrition promotion; Treatment of common diseases & injuries; Safe water & basic sanitation.',
        ],
      },
      mainExplanation: [
        {
          heading: 'Three-Tier Rural Health Care Delivery System in India (IPHS Norms)',
          table: {
            headers: ['Tier / Facility', 'Population Norm (Plains / Tribal-Hilly)', 'Key Staffing & Services'],
            rows: [
              [
                'Village Level',
                '1,000 population',
                'ASHA (NHM), Anganwadi Worker (ICDS), Village Health Sanitation & Nutrition Committee (VHSNC).',
              ],
              [
                '1st Tier: Sub-Centre (SC) / Ayushman Arogya Mandir',
                '5,000 / 3,000',
                'Community Health Officer (CHO), 1–2 ANMs, 1 MPW (Male). MCH, ANC, UIP, family planning, NCD screening (12 CPHC packages).',
              ],
              [
                '2nd Tier: Primary Health Centre (PHC)',
                '30,000 / 20,000 (covers ~6 SCs)',
                'Medical Officer (MBBS) + AYUSH MO, Staff Nurses, Pharmacist, Lab Tech. 4–6 beds, OPD, 24×7 normal delivery (BEmOC), basic lab, national programmes.',
              ],
              [
                '3rd Tier: Community Health Centre (CHC / FRU)',
                '1,20,000 / 80,000 (covers ~4 PHCs)',
                '30 beds, 4 Specialists (Physician, Surgeon, OBGYN, Paediatrician) + Anaesthetist. CEmOC (C-section, blood bank), X-ray, NBSU, referral care.',
              ],
            ],
          },
        },
      ],
      clinicalImportance: [
        'Knowing the exact referral ladder (Village → Sub-Centre → PHC → CHC/FRU → District Hospital) prevents tertiary hospital overcrowding and ensures timely obstetric/neonatal emergency transfers.',
      ],
      conclusion:
        'India’s 3-tier rural health architecture—now strengthened via Ayushman Arogya Mandirs and AYUSH co-location—operationalizes the Alma-Ata vision of universal health coverage.',
    },
  },
];
