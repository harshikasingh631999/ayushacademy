import type { FinalBhmsPyqQuestion } from './types';

export const PRACTICE_OF_MEDICINE_PYQS: FinalBhmsPyqQuestion[] = [
  {
    id: 'final-pm-2019-p2-q1',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is anemia? Describe Iron-deficiency anemia in detail with its general and homoeopathic management.',
    keywords: [
      'Iron-Deficiency Anaemia (IDA)',
      'Microcytic Hypochromic',
      'Koilonychia',
      'Plummer-Vinson Syndrome',
      'Serum Ferritin',
      'Ferrum met. & China',
    ],
    answer: {
      definition:
        'Anaemia is defined as a clinical condition characterized by a reduction in hemoglobin concentration, red blood cell count, or hematocrit below the normal reference range for age and sex (WHO criteria: Hb < 13 g/dL in adult males, < 12 g/dL in non-pregnant adult females, and < 11 g/dL in pregnant women). **Iron-deficiency anaemia (IDA)** is the most common nutritional anaemia worldwide, resulting from depleted body iron stores leading to **microcytic, hypochromic erythropoiesis**.',
      introduction:
        'Iron is an essential component of hemoglobin, myoglobin, and cytochrome enzymes. In India, IDA affects over 50% of women of reproductive age and children due to poor dietary bioavailability, menstrual blood loss, repeated pregnancies, and hookworm infestation. Early recognition of its underlying cause (especially occult GI bleeding in elderly patients) is vital.',
      classification: {
        summary: 'Morphological Classification of Anaemias (based on MCV & MCHC):',
        table: {
          headers: ['Morphological Type', 'MCV (fL)', 'Common Etiologies'],
          rows: [
            ['Microcytic Hypochromic', '< 80 fL', '**Iron-deficiency anaemia**, Thalassemia trait, Anaemia of chronic disease, Sideroblastic anaemia.'],
            ['Normocytic Normochromic', '80–100 fL', 'Acute blood loss, Haemolytic anaemia, Aplastic anaemia, Chronic kidney disease.'],
            ['Macrocytic', '> 100 fL', 'Megaloblastic (Vitamin B12 / Folate deficiency), Liver disease, Hypothyroidism, Alcoholism.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Etiology & Stages of Iron-Deficiency Anaemia',
          bullets: [
            '**Chronic Blood Loss (Most Common in Adults):** Menorrhagia, fibroids, peptic ulcer, haemorrhoids, hookworm (*Ancylostoma duodenale*), NSAID gastritis, GI malignancy (always rule out in males & postmenopausal women).',
            '**Increased Demand:** Infancy, adolescent growth spurt, pregnancy, and lactation.',
            '**Decreased Intake / Malabsorption:** Vegetarian diet low in heme iron, tea/phytates inhibiting absorption, celiac disease, gastrectomy, chronic diarrhoea.',
            '**Three Progressive Stages:** (1) **Iron Depletion** (↓ Serum ferritin; normal Hb), (2) **Iron-Deficient Erythropoiesis** (↓ Serum iron, ↑ TIBC, ↓ transferrin saturation; normal Hb), (3) **Frank IDA** (↓ Hb, microcytic hypochromic RBCs).',
          ],
        },
        {
          heading: '2. Clinical Features',
          bullets: [
            '**General Anaemia Symptoms:** Fatigue, exertional dyspnoea, palpitations, dizziness, headache, tinnitus, and **pallor** of lower palpebral conjunctiva, nail beds, palms, and oral mucosa.',
            '**Specific Epithelial Signs of IDA:** **Koilonychia** (brittle, spoon-shaped nails), **angular cheilitis (stomatitis)**, smooth red **atrophic glossitis**, hair thinning, **pica** (craving for clay, chalk, ice/pagophagia).',
            '**Plummer-Vinson (Paterson-Kelly) Syndrome:** Classic triad of **IDA + Post-cricoid oesophageal web (dysphagia) + Atrophic glossitis** (premalignant risk for post-cricoid carcinoma).',
            '**Cardiovascular Signs:** Tachycardia, bounding pulse, haemic systolic flow murmur; in severe anaemia (Hb < 5 g/dL), high-output congestive heart failure.',
          ],
        },
        {
          heading: '3. Laboratory Investigations',
          table: {
            headers: ['Test Parameter', 'Expected Finding in IDA', 'Diagnostic Note'],
            rows: [
              ['Hemoglobin & MCV / MCHC', '↓ Hb, ↓ MCV (< 80 fL), ↓ MCHC (< 32 g/dL)', 'Confirm microcytic hypochromic picture.'],
              ['Peripheral Blood Smear', 'Microcytic hypochromic RBCs, **pencil cells**, target cells, anisopoikilocytosis', '↑ RDW (> 15%) differentiates IDA from Thalassemia trait (normal RDW).'],
              ['Serum Ferritin', '**Markedly Decreased (< 15 ng/mL)**', '**Single most sensitive & specific test** for depleted iron stores.'],
              ['Serum Iron & TIBC', '↓ Serum Iron, **↑ TIBC**, ↓ Transferrin saturation (< 15%)', 'High TIBC distinguishes IDA from Anaemia of Chronic Disease (low TIBC).'],
              ['Etiological Workup', 'Stool for occult blood & hookworm ova, USG pelvis, Upper/Lower GI endoscopy', 'Mandatory to treat the root cause of blood loss.'],
            ],
          },
        },
        {
          heading: '4. General & Homoeopathic Management',
          bullets: [
            '**General & Nutritional Measures:** Treat underlying bleeding/hookworm; iron-rich diet (jaggery, green leafy vegetables, dates, legumes, beetroot, Vitamin C to enhance absorption; avoid tea/coffee with meals); oral elemental iron supplementation (100–200 mg/day) or parenteral iron in severe intolerance/malabsorption; packed RBC transfusion only in severe decompensated cardiac failure.',
            '**Ferrum metallicum:** True chlorotic anaemia with **false plethora** (pale waxy face that flushes bright red on slightest emotion or exertion); cold extremities, oedema of ankles, intolerance of eggs.',
            '**China officinalis (Cinchona):** Anaemia following **profuse blood loss or fluid depletion**; extreme debility, ringing in ears (tinnitus), pulsating headache, bloated abdomen with flatulence.',
            '**Calcarea phosphorica:** Anaemia in rapidly growing adolescents and schoolgirls; pale waxy complexion, craving for salted/smoked foods, chronic weakness and headaches.',
            '**Natrum muriaticum:** Pale, emaciated anaemic patients with **intense craving for salt**, throbbing sunrise-to-sunset headache, palpitations, and history of suppressed grief.',
            '**Ferrum phosphoricum 6X (Biochemic):** Improves hemoglobin assimilation and early febrile/anaemic debility alongside constitutional remedy.',
          ],
        },
      ],
      clinicalImportance: [
        'Never treat adult male or postmenopausal female IDA with iron alone—always investigate for occult gastrointestinal malignancy.',
        'Distinguishing IDA (↑ RDW, ↓ Ferritin, ↑ TIBC) from **Thalassemia trait** (normal RDW, normal/↑ Ferritin) prevents harmful iron overload.',
        'Combining nutritional/etiological correction with constitutional Homoeopathy restores digestive iron assimilation and prevents relapse.',
      ],
      conclusion:
        'Iron-deficiency anaemia is both a nutritional deficiency and a clinical marker of occult blood loss. Accurate confirmation via peripheral smear and serum ferritin, correction of the underlying cause, dietary iron optimization, and individualized homoeopathic therapeutics ensure lasting hematological recovery.',
    },
  },
  {
    id: 'final-pm-2019-p2-q2',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2019,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is diabetes mellitus? Describe its pathogenesis, clinical features, investigation and homoeopathic management.',
    keywords: [
      'Diabetes Mellitus',
      'Type 1 vs Type 2 DM',
      'ADA Diagnostic Criteria',
      'HbA1c',
      'Microvascular & Macrovascular Complications',
      'Syzygium & Uranium nitricum',
    ],
    answer: {
      definition:
        'Diabetes Mellitus (DM) is a chronic, heterogeneous group of metabolic disorders characterized by persistent **hyperglycaemia** resulting from absolute or relative deficiency of insulin secretion, impaired peripheral insulin action (insulin resistance), or both, leading to disturbances of carbohydrate, fat, and protein metabolism and long-term vascular complications.',
      introduction:
        'India carries one of the highest burdens of Type 2 Diabetes Mellitus globally due to genetic predisposition ("thin-fat Indian phenotype"), central obesity, sedentary lifestyle, and dietary transitions. Comprehensive management demands early diagnosis, glycemic monitoring, complication screening, lifestyle modification, and individualized supportive therapeutics.',
      classification: {
        summary: 'Etiological Classification of Diabetes Mellitus (WHO / ADA):',
        table: {
          headers: ['Type', 'Primary Pathogenesis', 'Typical Clinical Profile'],
          rows: [
            ['Type 1 DM (5–10%)', 'Autoimmune T-cell-mediated destruction of pancreatic **β-cells** (anti-GAD, ICA antibodies) → absolute insulin deficiency.', 'Children/young adults (< 30 yrs), lean, acute onset, prone to **Diabetic Ketoacidosis (DKA)**; lifelong insulin required.'],
            ['Type 2 DM (85–90%)', 'Peripheral **insulin resistance** (muscle, liver, adipose) + progressive β-cell exhaustion.', 'Adults (> 35 yrs), central obesity, strong family history, insidious onset; prone to HHS.'],
            ['Gestational DM (GDM)', 'Placental counter-regulatory hormones (hPL, cortisol) causing glucose intolerance first recognized in pregnancy.', 'Typically 24–28 weeks gestation; high risk of fetal macrosomia and later Type 2 DM.'],
            ['Other Specific Types', 'MODY (genetic β-cell defects), chronic pancreatitis, Cushing’s, acromegaly, steroid-induced DM.', 'Variable presentation based on primary endocrine or pancreatic pathology.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Pathogenesis of Hyperglycaemia & Complications',
          bullets: [
            '**Insulin Resistance & Hyperglycaemia:** Impaired GLUT-4 translocation reduces peripheral glucose uptake while uninhibited hepatic gluconeogenesis elevates fasting glucose. When plasma glucose exceeds the renal threshold (**180 mg/dL**), glycosuria causes osmotic diuresis (**polyuria**) and dehydration (**polydipsia**).',
            '**Mechanisms of Chronic Tissue Damage:** (a) Non-enzymatic formation of **Advanced Glycation End-products (AGEs)** thickening basement membranes, (b) **Polyol (Sorbitol) pathway** causing osmotic lens/nerve injury, (c) **Protein Kinase C activation** and oxidative stress.',
          ],
        },
        {
          heading: '2. Clinical Features & Complications',
          bullets: [
            '**Classic Triad:** **Polyuria** (including nocturia), **Polydipsia**, and **Polyphagia** with unexplained weight loss (Type 1) or fatigue.',
            '**Other Presenting Clues:** Recurrent boils/carbuncles, pruritus vulvae/balanitis (candidiasis), delayed wound healing, blurring of vision, tingling/numbness in feet.',
            '**Acute Metabolic Emergencies:** **Diabetic Ketoacidosis (DKA)** (Kussmaul breathing, fruity acetone breath, abdominal pain, pH < 7.3) and **Hyperosmolar Hyperglycaemic State (HHS)** (severe dehydration, glucose > 600 mg/dL, minimal ketosis).',
            '**Chronic Microvascular Complications:** **Diabetic Retinopathy** (microaneurysms → neovascularization), **Diabetic Nephropathy** (microalbuminuria → Kimmelstiel-Wilson glomerulosclerosis), **Diabetic Neuropathy** (glove-and-stocking sensory loss, autonomic gastroparesis).',
            '**Chronic Macrovascular Complications:** Accelerated coronary artery disease (silent MI), ischaemic stroke, and peripheral arterial disease (**diabetic foot ulcer/gangrene**).',
          ],
        },
        {
          heading: '3. Diagnostic Criteria & Investigations (ADA)',
          table: {
            headers: ['Test', 'Normal', 'Prediabetes', 'Diabetes Mellitus Cutoff'],
            rows: [
              ['Fasting Plasma Glucose (FPG ≥ 8 hr fast)', '< 100 mg/dL', '100–125 mg/dL', '**≥ 126 mg/dL** (on 2 occasions)'],
              ['2-hr Post-75g OGTT Plasma Glucose', '< 140 mg/dL', '140–199 mg/dL', '**≥ 200 mg/dL**'],
              ['HbA1c (Glycated Hemoglobin — 3-month avg)', '< 5.7%', '5.7–6.4%', '**≥ 6.5%**'],
              ['Random Plasma Glucose + Classic Symptoms', '—', '—', '**≥ 200 mg/dL**'],
            ],
          },
          bullets: [
            '**Complication Screening Panel:** Urine microalbumin-to-creatinine ratio, Serum creatinine/eGFR, Fasting lipid profile, Annual dilated fundoscopy, ECG, and 10g monofilament foot examination.',
          ],
        },
        {
          heading: '4. General & Homoeopathic Management',
          bullets: [
            '**Lifestyle Pillars:** Low-glycaemic high-fibre balanced diet, portion control, **150 min/week brisk aerobic exercise + resistance training**, strict smoking cessation, daily foot hygiene, and blood glucose self-monitoring (target HbA1c < 7%). Type 1 DM strictly requires physiological insulin therapy; acute DKA/HHS are medical emergencies requiring IV fluids, insulin, and potassium monitoring.',
            '**Phosphoricum acidum:** Diabetes following prolonged **grief, mental shock, or nervous exhaustion**; profuse milky/watery urine especially at night, extreme apathy and debility.',
            '**Uranium nitricum:** Great emaciation, **voracious appetite**, excessive thirst, profuse urination with heavy glycosuria, associated gastric/duodenal ulceration and oedema.',
            '**Phosphorus:** Tall, slender, haemorrhagic constitution with diabetic retinopathy, craving for cold drinks, burning palms/soles, and fatty liver degeneration.',
            '**Syzygium jambolanum (Q) & Cephalandra indica (Q):** Widely used clinical organopathic adjuncts for reducing glycosuria, prickly heat/ulcers, and excessive thirst alongside constitutional treatment.',
            '**Arsenicum album / Secale cornutum:** Indicated in diabetic neuropathy, burning pains, and threatening peripheral ischaemia/diabetic foot ulcers.',
          ],
        },
      ],
      clinicalImportance: [
        'Routine screening of HbA1c, urine microalbumin, and dilated fundus prevents blindness, end-stage renal disease, and lower-limb amputation.',
        'In Type 1 DM and DKA, exogenous insulin is lifesaving and must never be abruptly discontinued; Homoeopathy acts constitutionally to improve metabolic stability, neuropathy, and quality of life.',
        'Early lifestyle intervention in prediabetes reduces progression to overt Type 2 DM by nearly 58%.',
      ],
      conclusion:
        'Diabetes Mellitus is a multisystem vascular-metabolic disorder requiring proactive early diagnosis, strict glycemic and risk-factor control, vigilant complication screening, and individualized constitutional homoeopathic care.',
    },
  },
  {
    id: 'final-pm-2019-p2-q4',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2019,
    questionNumber: 'Q.4',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Discuss the etiology, pathogenesis, clinical features, diagnosis and homoeopathic management of nephrotic syndrome.',
    keywords: [
      'Nephrotic Syndrome',
      'Massive Proteinuria (> 3.5 g/day)',
      'Hypoalbuminaemia',
      'Anasarca',
      'Minimal Change Disease',
      'Apis mellifica & Apocynum',
    ],
    answer: {
      definition:
        'Nephrotic Syndrome is a clinical-pathological renal complex characterized by the classic tetrad of **heavy/nephrotic-range proteinuria (> 3.5 g/24 hr in adults or > 40 mg/m²/hr in children)**, **hypoalbuminaemia (< 3.0 g/dL)**, **generalized pitting oedema (anasarca)**, and **hyperlipidaemia with lipiduria**.',
      introduction:
        'Nephrotic syndrome results from increased permeability of the glomerular filtration barrier (podocyte foot process effacement or basement membrane injury) to plasma proteins. Recognizing whether the disease is primary (idiopathic) or secondary to systemic illness (diabetes, SLE, amyloidosis) is essential for accurate prognosis and treatment.',
      classification: {
        summary: 'Etiological Classification of Nephrotic Syndrome:',
        table: {
          headers: ['Category', 'Major Causes / Histological Types'],
          rows: [
            ['Primary (Idiopathic) Glomerular Diseases (~75%)', '**Minimal Change Disease** (most common in children > 80%), **Membranous Nephropathy** (commonest primary cause in adults), **Focal Segmental Glomerulosclerosis (FSGS)**, Membranoproliferative GN (MPGN).'],
            ['Secondary Systemic Causes (~25%)', '**Diabetes Mellitus** (commonest overall cause in adults), **Systemic Lupus Erythematosus (SLE)**, **Amyloidosis**, Infections (Hepatitis B/C, HIV, Syphilis, Malaria), Drugs (NSAIDs, gold, penicillamine), Malignancies (Hodgkin’s lymphoma, solid tumors).'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Pathogenesis Cascade',
          diagram: {
            title: 'Pathophysiological Cascade of Nephrotic Syndrome',
            ascii:
              '  Glomerular Capillary Wall Injury (Podocyte Effacement / Loss of Negative Charge)\n' +
              '                                     │\n' +
              '                     Massive Proteinuria (> 3.5 g/day)\n' +
              '                   ┌─────────────────┴──────────────────┐\n' +
              '          Hypoalbuminaemia                      Loss of Antithrombin III & IgG\n' +
              '         ┌─────────┴──────────┐                 ┌────────┴────────┐\n' +
              '  ↓ Plasma Oncotic     ↑ Hepatic Lipoprotein    Hypercoagulability  Recurrent\n' +
              '      Pressure             Synthesis            (Renal Vein / DVT)  Infections\n' +
              '         │                     │\n' +
              '  Fluid Shift → Oedema    Hyperlipidaemia\n' +
              '  + RAAS Activation       & Lipiduria (Oval Fat Bodies)',
            caption: 'Massive protein loss drives oedema, hyperlipidaemia, thrombosis, and infection susceptibility.',
          },
        },
        {
          heading: '2. Clinical Features & Major Complications',
          bullets: [
            '**Oedema (Hallmark Symptom):** Begins as **morning periorbital puffiness**, progressing to dependent pitting pedal oedema, scrotal/labial swelling, ascites, pleural effusion, and generalized **anasarca**.',
            '**Urinary & Systemic Features:** **Frothy (foamy) urine** due to high albumin content, lethargy, anorexia, pallor, and horizontal white nail bands (**Muehrcke’s lines** in severe hypoalbuminaemia).',
            '**Four Classic Complications:** (1) **Thromboembolism** (loss of Antithrombin III → renal vein thrombosis, DVT, pulmonary embolism), (2) **Severe Infections** (loss of IgG & complement → spontaneous bacterial peritonitis by *S. pneumoniae*, cellulitis), (3) **Accelerated Atherosclerosis** (hyperlipidaemia), (4) **Acute Kidney Injury** and protein-energy malnutrition.',
          ],
        },
        {
          heading: '3. Diagnostic Workup',
          bullets: [
            '**Urine Examination:** 24-hour urine protein **> 3.5 g/day** (or Urine Protein-to-Creatinine Ratio > 3.5 mg/mg); urine microscopy shows **oval fat bodies**, fatty casts, and Maltese-cross birefringence under polarized light; minimal or absent RBCs.',
            '**Blood Investigations:** Serum albumin **< 3.0 g/dL**, elevated total cholesterol/LDL/triglycerides, Serum creatinine/urea, electrolytes.',
            '**Secondary Cause Workup:** Fasting glucose/HbA1c, ANA/anti-dsDNA, Serum complement (C3/C4), HBsAg, Anti-HCV, HIV, Serum protein electrophoresis.',
            '**Renal Biopsy:** Gold standard in adults (and steroid-resistant children) to establish exact histopathology.',
          ],
        },
        {
          heading: '4. General & Homoeopathic Management',
          bullets: [
            '**General Measures:** Strict **salt restriction (< 2 g/day)**, modest fluid restriction during severe anasarca, adequate high-biological-value protein (0.8–1 g/kg/day), daily weight & urine output charting, blood pressure/lipid control, and prompt treatment of infections or thromboembolism.',
            '**Apis mellifica:** Classic **bag-like periorbital swelling under lower lids**, waxy translucent skin, **stinging burning pains**, **scanty albuminous urine**, **marked thirstlessness**, and aggravation from heat.',
            '**Arsenicum album:** Generalized anasarca with pale waxy skin, severe **restlessness, anxiety, and prostration**, burning relieved by warmth, **thirst for frequent small sips of water**, worse after midnight.',
            '**Terebinthina:** Heavily albuminous, **smoky or dark urine** with urinary burning, dull aching in renal region, and anasarca following acute infections.',
            '**Apocynum cannabinum:** Massive dropsy/ascites with **intense thirst (water disagrees/vomited)**, sinking feeling in epigastrium, and scanty urine.',
            '**Mercurius corrosivus / Phosphorus / Lycopodium:** Deep-acting remedies selected on constitutional totality and underlying chronic renal degeneration.',
          ],
        },
      ],
      clinicalImportance: [
        'Distinguishing **Nephrotic Syndrome** (massive proteinuria > 3.5g, oedema, hyperlipidaemia, minimal haematuria) from **Nephritic Syndrome** (RBC casts, hypertension, oliguria, modest proteinuria) is a core Final BHMS clinical and viva competency.',
        'Monitor daily body weight, BP, and sudden flank pain/haematuria (warning sign of **renal vein thrombosis**).',
        'Vaccination against *Streptococcus pneumoniae* and prompt hygiene prevent fatal spontaneous bacterial peritonitis in nephrotic children.',
      ],
      conclusion:
        'Nephrotic syndrome reflects a critical breach of glomerular permselectivity. Structured laboratory confirmation, identification of primary vs. secondary etiology, disciplined salt/fluid management, and individualized homoeopathic therapeutics protect long-term renal function and prevent thromboembolic and infectious crises.',
    },
  },
  {
    id: 'final-pm-2018-p2-q1',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2018,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is rheumatic fever? Describe its etiopathogenesis, clinical features, diagnosis, complication and management. Add a short note on Jones criteria.',
    keywords: [
      'Acute Rheumatic Fever (ARF)',
      'Group A Beta-Haemolytic Streptococcus',
      'Molecular Mimicry',
      'Modified Jones Criteria',
      'Aschoff Bodies',
      'Kalmia & Rhus tox.',
    ],
    answer: {
      definition:
        'Acute Rheumatic Fever (ARF) is an acute, systemic, immune-mediated, non-suppurative inflammatory disease occurring 2–4 weeks after an untreated pharyngeal infection with **Group A β-haemolytic *Streptococcus* (GAS, *Streptococcus pyogenes*)**, primarily affecting the heart, joints, central nervous system, skin, and subcutaneous tissues.',
      introduction:
        'Remembered by the classic aphorism **"Rheumatic fever licks the joints, pleura, and brain, but bites the heart,"** ARF remains the leading cause of acquired valvular heart disease (**Rheumatic Heart Disease — RHD**) among children and young adults (5–15 years) in developing countries.',
      classification: {
        summary: 'Revised Modified Jones Criteria (2015 AHA — High-Risk Populations like India):',
        table: {
          headers: ['Major Criteria (Mnemonic: J ♥ NES)', 'Minor Criteria', 'Essential Prerequisite'],
          rows: [
            [
              '1. **J**oints: Polyarthritis (or monoarthritis/polyarthralgia in high-risk pop.)\n2. **♥ (Carditis)**: Clinical or subclinical (Echo) pancarditis\n3. **N**odules: Subcutaneous nodules\n4. **E**rythema marginatum\n5. **S**ydenham’s Chorea',
              '1. Monoarthralgia\n2. Fever (≥ 38°C)\n3. Elevated **ESR (≥ 30 mm/hr)** or **CRP (≥ 3 mg/dL)**\n4. **Prolonged PR interval** on ECG (if carditis not counted as major)',
              '**Mandatory Evidence of Preceding GAS Infection:**\n• Elevated/rising **ASO** or Anti-DNase B titre, OR\n• Positive throat swab culture / Rapid streptococcal antigen test.',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Etiopathogenesis (Molecular Mimicry)',
          bullets: [
            '**Trigger:** Pharyngitis caused by rheumatogenic M-serotypes of Group A β-haemolytic *Streptococcus* (skin impetigo rarely causes ARF).',
            '**Immunological Cross-Reactivity:** Antibodies and CD4+ T-cells directed against streptococcal **M-protein** and cell-wall carbohydrates cross-react with structurally similar host antigens—**cardiac myosin, laminin, valvular endothelium, synovium, and basal ganglia neurons** (Type II & IV hypersensitivity).',
            '**Pathognomonic Histopathology:** **Aschoff bodies** (focal interstitial granulomas with fibrinoid necrosis, Anitschkow caterpillar cells, and multinucleated Aschoff giant cells) in the myocardium, and **MacCallum’s patch** in the left atrium.',
          ],
        },
        {
          heading: '2. Clinical Features (5 Major Manifestations)',
          bullets: [
            '**Migratory Polyarthritis (75%):** Asymmetric, flitting pain, swelling, redness, and heat affecting large joints (knees, ankles, elbows, wrists); dramatically responsive to salicylates and **heals without residual joint deformity**.',
            '**Pancarditis (50%):** Affects endocardium (mitral regurgitation murmur, transient Carey-Coombs mid-diastolic murmur), myocardium (tachycardia disproportionate to fever, cardiomegaly, CHF), and pericardium (pericardial friction rub).',
            '**Sydenham’s Chorea (St. Vitus’ Dance — 10–15%):** Late manifestation (1–6 months post-infection) showing involuntary jerky purposeless movements, emotional lability, milkmaid’s grip, and pronator sign; disappears during sleep.',
            '**Erythema Marginatum (< 5%):** Evanescent pink-red macules with central clearing and serpiginous advancing margins on trunk/proximal limbs (spares face).',
            '**Subcutaneous Nodules (< 5%):** Firm, painless, pea-sized nodules over bony prominences and extensor tendons (elbows, knees, occiput); strongly correlated with severe carditis.',
          ],
        },
        {
          heading: '3. Diagnosis (Applying Jones Criteria) & Investigations',
          bullets: [
            '**Diagnostic Rule for Initial Attack:** Evidence of preceding GAS infection **PLUS** either **2 Major Criteria** OR **1 Major + 2 Minor Criteria**. (Exception: Sydenham’s chorea or indolent carditis alone can establish diagnosis.)',
            '**Key Investigations:** Throat swab culture, **ASO titre (> 200 Todd units)**, ESR/CRP, CBC (leucocytosis), **ECG** (prolonged PR interval > 0.20s), Chest X-ray (cardiomegaly), and **2D Echocardiography + Doppler** (detects subclinical mitral/aortic valvulitis).',
          ],
        },
        {
          heading: '4. Complications',
          bullets: [
            '**Chronic Rheumatic Heart Disease (RHD):** Progressive leaflet fibrosis, commissural fusion, and chordal shortening leading to **Mitral Stenosis (most common)**, Mitral Regurgitation, Aortic Stenosis/Regurgitation.',
            '**Secondary Cardiac Sequelae:** Atrial fibrillation, systemic thromboembolism/stroke, congestive heart failure, and infective endocarditis.',
          ],
        },
        {
          heading: '5. General & Homoeopathic Management',
          bullets: [
            '**General & Preventive Protocol:** Strict bed rest during active carditis (2–6 weeks depending on severity), eradication of pharyngeal GAS, anti-inflammatory support during acute febrile arthritis/carditis, and **secondary prophylaxis** against recurrent streptococcal infections to prevent cumulative valvular damage.',
            '**Kalmia latifolia:** **Classic remedy for rheumatic heart disease**; shifting, shooting joint pains moving from above downward, accompanied by violent palpitations, slow/weak pulse, and dyspnoea.',
            '**Bryonia alba:** Swollen, hot, shiny joints with **stitching pains markedly worse from slightest motion**, better by absolute rest and firm pressure; dry mouth and great thirst.',
            '**Rhus toxicodendron:** Rheumatic pains following exposure to **damp cold/wetting**; intense stiffness **worse on first motion and rest, better by continued gentle motion** and warm applications.',
            '**Spigelia anthelmia:** Acute rheumatic pericarditis/endocarditis with **violent visible palpitations**, stabbing precordial pain radiating to left arm, worse lying on left side.',
            '**Pulsatilla / Colchicum / Lithium carb.:** Indicated for rapidly shifting/erratic joint pains (*Pulsatilla*) or chronic valvular/cardiac soreness (*Lithium carb.*, *Cactus grand.*).',
          ],
        },
      ],
      clinicalImportance: [
        'Early recognition and complete treatment of streptococcal sore throat (**Primary Prevention**) completely prevents Acute Rheumatic Fever.',
        '2D Echocardiography is mandatory in every suspected ARF case to detect **subclinical carditis** before permanent mitral stenosis develops.',
        'Monitoring PR interval and ASO titre helps differentiate true ARF from viral reactive arthritis and juvenile idiopathic arthritis.',
      ],
      conclusion:
        'Acute Rheumatic Fever is a preventable post-streptococcal autoimmune illness whose lifelong morbidity stems from cardiac valve scarring. Strict application of the Modified Jones Criteria, vigilant echocardiographic evaluation, prevention of recurrences, and precise homoeopathic prescribing protect the heart and restore lasting health.',
    },
  },
  {
    id: 'final-pm-2018-p2-q3',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2018,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is liver cirrhosis? What are its causes, clinical features, investigations, complications and management. Add a note on its prognosis.',
    keywords: [
      'Cirrhosis of Liver',
      'Portal Hypertension',
      'Child-Pugh Classification',
      'Oesophageal Varices',
      'Hepatic Encephalopathy',
      'Chelidonium & Lycopodium',
    ],
    answer: {
      definition:
        'Cirrhosis of the liver is a chronic, diffuse, irreversible histopathological process characterized by **hepatocellular necrosis, extensive bridging fibrosis, and nodular regeneration of hepatocytes**, resulting in distortion of normal hepatic lobular architecture, impaired hepatocellular function, and **portal hypertension**.',
      introduction:
        'Cirrhosis represents the final common pathological pathway of chronic liver injury from alcohol, viral hepatitis, metabolic dysfunction (MASLD/NAFLD), and biliary or genetic disorders. Patients may remain asymptomatic (**compensated cirrhosis**) for years before developing life-threatening decompensation (ascites, variceal bleeding, jaundice, or hepatic encephalopathy).',
      classification: {
        summary: 'Morphological & Etiological Classification of Cirrhosis:',
        items: [
          '**Morphological:** (a) **Micronodular** (nodules < 3 mm — Alcoholic, haemochromatosis), (b) **Macronodular** (nodules > 3 mm — Post-hepatitic HBV/HCV), (c) **Mixed**.',
          '**Functional Clinical Staging:** **Compensated Cirrhosis** (asymptomatic/mild fatigue) vs. **Decompensated Cirrhosis** (ascites, variceal haemorrhage, encephalopathy, or jaundice).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Major Causes of Liver Cirrhosis',
          bullets: [
            '**Chronic Alcohol Abuse:** Leading preventable cause (alcoholic steatohepatitis → micronodular cirrhosis).',
            '**Chronic Viral Hepatitis:** **Hepatitis B (HBV)** and **Hepatitis C (HCV)** (leading causes worldwide and in India).',
            '**Metabolic Dysfunction-Associated Steatohepatitis (MASH / NASH):** Linked to obesity, Type 2 DM, and dyslipidaemia.',
            '**Biliary & Autoimmune:** Primary Biliary Cholangitis (PBC), Primary Sclerosing Cholangitis (PSC), Autoimmune Hepatitis.',
            '**Inherited Metabolic Disorders:** **Wilson’s disease** (copper), **Haemochromatosis** (iron), α1-antitrypsin deficiency.',
            '**Vascular & Drugs:** Budd-Chiari syndrome, chronic right heart failure (cardiac cirrhosis), methotrexate, amiodarone.',
          ],
        },
        {
          heading: '2. Clinical Features (Hepatocellular Failure + Portal Hypertension)',
          table: {
            headers: ['Clinical Domain', 'Characteristic Signs & Symptoms'],
            rows: [
              ['Stigmata of Chronic Liver Disease', '**Spider naevi** (SVC territory), **palmar erythema**, **gynaecomastia**, testicular atrophy, loss of axillary/pubic hair, **Dupuytren’s contracture**, **parotid enlargement** (alcoholic), clubbing, Terry’s/Muehrcke’s white nails.'],
              ['Hepatocellular Failure', 'Jaundice, anorexia, fatigue, muscle wasting, easy bruising/bleeding (↓ clotting factors), **foetor hepaticus**, asterixis (flapping tremor).'],
              ['Portal Hypertension', '**Ascites** (shifting dullness/fluid thrill), **splenomegaly** (hypersplenism → thrombocytopenia), **caput medusae** (dilated periumbilical veins), oesophageal & anorectal varices.'],
            ],
          },
        },
        {
          heading: '3. Investigations',
          bullets: [
            '**Liver Function Tests (LFT):** Elevated bilirubin, modest AST/ALT rise (AST:ALT > 2:1 suggests alcoholic etiology), **markedly reduced serum albumin**, and **prolonged PT / INR** (best indicator of synthetic failure).',
            '**CBC & Ascitic Fluid:** Thrombocytopenia (earliest blood clue to portal hypertension); Ascitic fluid **SAAG ≥ 1.1 g/dL** confirms portal hypertension; neutrophil count > 250/mm³ diagnoses Spontaneous Bacterial Peritonitis (SBP).',
            '**Imaging & Endoscopy:** **Abdominal USG** (shrunken nodular liver, coarse echotexture, dilated portal vein > 13 mm, splenomegaly, ascites); **FibroScan (Transient Elastography)** for stiffness; **Upper GI Endoscopy** (mandatory to grade oesophageal varices); **Serum AFP + USG every 6 months** for HCC surveillance.',
            '**Etiological Tests:** HBsAg, Anti-HCV, ANA/ASMA, Serum ceruloplasmin (Wilson’s), Ferritin/transferrin saturation.',
          ],
        },
        {
          heading: '4. Major Life-Threatening Complications',
          bullets: [
            '**Portal Hypertension & Variceal Haemorrhage** (massive haematemesis/melaena).',
            '**Ascites & Spontaneous Bacterial Peritonitis (SBP)**.',
            '**Hepatic Encephalopathy** (ammonia neurotoxicity → confusion, asterixis, coma).',
            '**Hepatorenal Syndrome (HRS)** & **Hepatopulmonary Syndrome**.',
            '**Hepatocellular Carcinoma (HCC)** (3–5% annual risk in cirrhotic liver).',
          ],
        },
        {
          heading: '5. General & Homoeopathic Management + Prognosis',
          bullets: [
            '**General Management:** **Absolute abstinence from alcohol** and hepatotoxic drugs (NSAIDs, excess paracetamol); salt restriction (< 2 g/day) for ascites; adequate protein (1.2–1.5 g/kg/day) with branched-chain amino acids; lactulose for encephalopathy prevention; antiviral therapy for HBV/HCV; endoscopic variceal band ligation and liver transplantation evaluation in end-stage disease.',
            '**Lycopodium clavatum:** Classic right-sided liver remedy; cirrhotic liver with **marked bloating/flatulence worse 4–8 PM**, quick satiety after a few mouthfuls, craving for warm drinks and sweets, irritable/domineering temperament.',
            '**Chelidonium majus:** Deep jaundice, constant aching pain under **inferior angle of right scapula**, enlarged indurated liver, clay-colored stools, preference for hot milk/drinks.',
            '**Carduus marianus:** Cirrhosis with **ascites/dropsy**, portal congestion, varicose ulcers, nausea, bitter taste, soreness in left lobe of liver, worse lying on left side.',
            '**Phosphorus / Arsenicum album / Nux vomica:** *Nux vomica* for alcoholic fatty/early cirrhotic liver; *Phosphorus* for haemorrhagic diathesis and fatty degeneration; *Arsenicum album* for advanced ascites with prostration and burning.',
          ],
          table: {
            headers: ['Child-Pugh Prognostic Parameter', '1 Point', '2 Points', '3 Points'],
            rows: [
              ['Total Bilirubin (mg/dL)', '< 2.0', '2.0–3.0', '> 3.0'],
              ['Serum Albumin (g/dL)', '> 3.5', '2.8–3.5', '< 2.8'],
              ['INR (Prothrombin Time)', '< 1.7', '1.7–2.2', '> 2.2'],
              ['Ascites', 'None', 'Mild / Controlled', 'Moderate–Severe / Refractory'],
              ['Hepatic Encephalopathy', 'None', 'Grade 1–2', 'Grade 3–4'],
            ],
          },
          paragraphs: [
            '**Prognosis (Child-Pugh & MELD Score):** Class A (5–6 points): well-compensated (~95% 1-year survival); Class B (7–9 points): significant functional compromise (~80% 1-year survival); Class C (10–15 points): severely decompensated (~45% 1-year survival — requires transplant consideration).',
          ],
        },
      ],
      clinicalImportance: [
        'Early alcohol cessation or viral hepatitis eradication in **compensated cirrhosis** can stabilize fibrosis and dramatically extend survival.',
        'Upper GI endoscopy and 6-monthly USG + AFP screening save lives by catching varices and hepatocellular carcinoma early.',
        'Never ignore low-grade fever or mild confusion in a cirrhotic patient with ascites—perform diagnostic paracentesis immediately to rule out SBP.',
      ],
      conclusion:
        'Liver cirrhosis is a progressive multisystem disorder driven by hepatocellular failure and portal hypertension. Accurate Child-Pugh staging, vigilant complication prophylaxis, absolute withdrawal of hepatotoxins, and individualized hepatoprotective homoeopathic management form the pillars of comprehensive care.',
    },
  },
  {
    id: 'final-pm-2018-p2-q4',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2018,
    questionNumber: 'Q.4',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is Parkinson’s disease? Describe its etiopathogenesis, sign and symptom, investigation, prognosis and management.',
    keywords: [
      "Parkinson's Disease",
      'Substantia Nigra',
      'Dopamine Deficiency',
      'Lewy Bodies',
      'TRAP Cardinal Signs',
      'Mercurius & Gelsemium',
    ],
    answer: {
      definition:
        "Parkinson's disease (Paralysis Agitans) is a chronic, progressive, idiopathic neurodegenerative extrapyramidal movement disorder characterized by degeneration of dopaminergic neurons in the **substantia nigra pars compacta** and presence of intracytoplasmic **Lewy bodies (α-synuclein)**, presenting clinically with the cardinal triad of **resting tremor, bradykinesia, and cogwheel/lead-pipe rigidity**.",
      introduction:
        'First described by James Parkinson in 1817 (*An Essay on the Shaking Palsy*), Parkinson’s disease is the second most common neurodegenerative disorder after Alzheimer’s disease, predominantly affecting adults over 60 years of age. Clinical symptoms typically appear only after **60–80% of nigrostriatal dopaminergic neurons** have been lost.',
      classification: {
        summary: 'Classification of Parkinsonism (Idiopathic vs. Secondary):',
        items: [
          '**1. Primary (Idiopathic) Parkinson’s Disease (~80%):** Sporadic or familial (LRRK2, PARK2, SNCA mutations).',
          '**2. Secondary Parkinsonism:** Drug-induced (antipsychotics/haloperidol, metoclopramide, valproate), Vascular (multi-infarct), Post-encephalitic, Toxins (MPTP, carbon monoxide, manganese), Repeated head trauma (boxer’s encephalopathy).',
          '**3. Parkinson-Plus Syndromes:** Multiple System Atrophy (MSA), Progressive Supranuclear Palsy (PSP), Corticobasal Degeneration, Dementia with Lewy Bodies.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Etiopathogenesis',
          bullets: [
            '**Neurochemical Imbalance:** Loss of pigmented dopaminergic neurons in the **substantia nigra pars compacta (midbrain)** depletes striatal **dopamine**, creating a relative **cholinergic excess (↑ acetylcholine)** in the basal ganglia.',
            '**Basal Ganglia Circuitry:** Reduced direct-pathway stimulation and unopposed indirect-pathway activity over-inhibit thalamocortical motor output, resulting in **bradykinesia and rigidity**.',
            '**Histopathology:** Depigmentation of substantia nigra + eosinophilic cytoplasmic inclusions (**Lewy bodies** composed of misfolded **α-synuclein**).',
          ],
        },
        {
          heading: '2. Cardinal Signs & Symptoms (Mnemonic: TRAP)',
          table: {
            headers: ['Clinical Feature', 'Bedside Description & Characteristic Sign'],
            rows: [
              ['**T**remor (Resting)', 'Asymmetric 4–6 Hz **"pill-rolling" tremor** of thumb and index finger; **present at rest**, diminishes during purposeful movement, disappears during sleep, worsens with anxiety.'],
              ['**R**igidity', 'Increased tone throughout passive range of motion: **Lead-pipe rigidity** (uniform resistance) or **Cogwheel rigidity** (ratchet-like feel due to superimposed tremor).'],
              ['**A**kinesia / Bradykinesia', 'Slowness initiating and executing movement: **mask-like expressionless face (hypomimia)**, reduced blinking, **micrographia** (progressively tiny handwriting), soft monotonous speech (hypophonia).'],
              ['**P**ostural Instability & Gait', 'Stooped flexed posture, **shuffling festinating gait** (short accelerating steps as if chasing center of gravity), reduced arm swing, turning *en bloc*, positive pull test (falls).'],
              ['Non-Motor Symptoms', '**Anosmia** (often earliest prodrome), REM sleep behavior disorder, constipation, orthostatic hypotension, seborrhoea, depression, and late-stage dementia.'],
            ],
          },
          bullets: [
            '**Glabellar Tap Sign (Myerson’s Sign):** Persistent blinking on repeated tapping between the eyebrows (normal subjects stop blinking after 3–5 taps).',
          ],
        },
        {
          heading: '3. Diagnosis & Investigations',
          bullets: [
            '**Clinical Diagnosis (UK Parkinson’s Disease Society Brain Bank / MDS Criteria):** Bradykinesia PLUS at least one of resting tremor, rigidity, or postural instability, with asymmetric onset and good response to levodopa.',
            '**Role of Investigations:** Essentially a clinical diagnosis; investigations exclude secondary mimics: **MRI Brain** (rules out vascular parkinsonism, normal pressure hydrocephalus, tumors), **DaTscan (¹²³I-FP-CIT SPECT)** (confirms presynaptic striatal dopamine deficiency), **Serum ceruloplasmin & slit-lamp Kayser-Fleischer ring** (mandatory in patients **< 50 years** to exclude Wilson’s disease).',
          ],
        },
        {
          heading: '4. Prognosis & Multidisciplinary Management',
          bullets: [
            '**Prognosis (Hoehn & Yahr Stages 1–5):** Slowly progressive over 10–20 years. Tremor-dominant disease progresses more slowly than postural-instability/gait-difficulty (PIGD) variants. Mortality usually results from complications of immobility (aspiration pneumonia, falls/hip fractures, UTIs).',
            '**General & Rehabilitative Care:** Daily physiotherapy (gait/balance training, cueing exercises), speech therapy (LSVT), occupational fall-proofing at home, high-fibre hydration for constipation, and neurological coordination for dopaminergic therapy (Levodopa + Carbidopa / MAO-B inhibitors) as clinically required.',
            '**Mercurius solubilis:** Marked **trembling of hands and tongue**, profuse offensive salivation, oily sweat, nocturnal aggravation, and progressive weakness.',
            '**Gelsemium sempervirens:** Extreme **muscular weakness, heaviness, and trembling of limbs**, slow sluggish motor coordination, drooping eyelids, apathy.',
            '**Plumbum metallicum:** Progressive **rigidity, muscular atrophy, slowness of thought and speech**, severe obstinate constipation with hard sheep-dung stools, and neurological degeneration.',
            '**Zincum metallicum / Rhus tox. / Agaricus muscarius:** *Zincum* for incessant restlessness of feet with nervous exhaustion; *Rhus tox.* for marked stiffness better gentle movement; *Agaricus* for choreiform twitching and gait unsteadiness.',
          ],
        },
      ],
      clinicalImportance: [
        'Always review the patient’s medication list before diagnosing idiopathic Parkinson’s—stopping offending antiemetics or antipsychotics reverses drug-induced parkinsonism.',
        'In any patient under 50 presenting with tremor/rigidity, **rule out Wilson’s disease** immediately because it is treatable.',
        'Early physiotherapy and fall prevention preserve functional independence far longer than passive observation.',
      ],
      conclusion:
        "Parkinson's disease is a progressive nigrostriatal dopaminergic disorder diagnosed clinically by its asymmetric resting tremor, bradykinesia, and rigidity. Combining accurate exclusion of secondary causes, structured physiotherapy, neurological management, and individualized homoeopathic support maximizes long-term mobility and quality of life.",
    },
  },
  {
    id: 'final-pm-2017-p2-q1',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2017,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Discuss the rheumatoid arthritis (RA) under the following heads: (a) Criteria for diagnosis of rheumatoid arthritis, (b) Miasmatic diagnosis, (c) Complication, (d) Prognosis, (e) D/D from traumatic and gouty arthritis, (f) Investigations, (g) Four homoeopathic medicines with their keynote symptoms.',
    keywords: [
      'Rheumatoid Arthritis',
      'ACR/EULAR 2010 Criteria',
      'Anti-CCP & RF',
      'Swan-Neck & Boutonniere Deformity',
      'Psoro-Sycotic-Syphilitic Miasm',
      'Rhus tox., Bryonia, Causticum, Actaea spicata',
    ],
    answer: {
      definition:
        'Rheumatoid Arthritis (RA) is a chronic, systemic, autoimmune inflammatory disorder characterized primarily by **symmetric, erosive polyarthritis of peripheral synovial joints** (especially MCP, PIP, and wrists) accompanied by prolonged **morning stiffness (> 1 hour)** and potential extra-articular systemic manifestations.',
      introduction:
        'RA affects women three times more frequently than men (peak onset 30–50 years) and involves immune-mediated synovial proliferation (**pannus formation**) that progressively erodes articular cartilage and subchondral bone. Early diagnosis within the "window of opportunity" prevents irreversible joint deformities.',
      classification: {
        summary: '(a) 2010 ACR / EULAR Diagnostic Criteria for RA (Score ≥ 6 / 10 confirms Definite RA):',
        table: {
          headers: ['Diagnostic Domain', 'Scoring Breakdown (Max 10 Points)'],
          rows: [
            ['1. Joint Involvement (0–5 pts)', '1 large joint (0) · 2–10 large joints (1) · 1–3 small joints (2) · 4–10 small joints (3) · **> 10 joints including ≥ 1 small joint (5)**.'],
            ['2. Serology — RF & Anti-CCP (0–3 pts)', 'Negative RF & Anti-CCP (0) · Low-positive RF or Anti-CCP (2) · **High-positive RF or Anti-CCP (> 3× ULN) (3)**.'],
            ['3. Acute-Phase Reactants (0–1 pt)', 'Normal CRP & ESR (0) · **Abnormal elevated CRP or ESR (1)**.'],
            ['4. Duration of Symptoms (0–1 pt)', '< 6 weeks (0) · **≥ 6 weeks (1)**.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. (b) Miasmatic Diagnosis of Rheumatoid Arthritis',
          bullets: [
            '**Psoric Background:** Early functional joint aching, morning fatigue, hypersensitivity to weather changes.',
            '**Sycotic Dominance:** Synovial hypertrophy (**pannus**), joint swelling/effusion, rheumatoid nodules, fibrous ankylosis, aggravation in damp cold weather.',
            '**Syphilitic Progression:** Cartilage erosion, juxta-articular bone destruction, irreversible ulnar deviation, subluxation, and systemic vasculitis. Thus, advanced RA is a **Tri-miasmatic (predominantly Syco-Syphilitic)** constitutional disease.',
          ],
        },
        {
          heading: '2. (c) Articular & Extra-Articular Complications + (d) Prognosis',
          bullets: [
            '**Articular Deformities:** **Ulnar deviation** of MCP joints, **Swan-neck deformity** (PIP hyperextension + DIP flexion), **Boutonnière deformity** (PIP flexion + DIP hyperextension), Z-deformity of thumb, Baker’s cyst, and dangerous **atlanto-axial (C1–C2) subluxation** causing cervical cord compression.',
            '**Extra-Articular Complications:** Subcutaneous rheumatoid nodules, **interstitial lung disease (ILD)**, pleuritis, **Caplan’s syndrome** (RA + pneumoconiosis), pericarditis, **Felty’s syndrome** (RA + splenomegaly + neutropenia), secondary **Sjögren’s syndrome**, scleritis/episcleritis, systemic vasculitis, and **AA amyloidosis**.',
            '**Prognosis:** Variable—poor prognostic indicators include **high Anti-CCP / RF titres**, early bony erosions on X-ray, HLA-DR4 positivity, extra-articular nodules/vasculitis, and persistently elevated CRP/ESR. Early constitutional and comprehensive management achieves remission in a substantial subset.',
          ],
        },
        {
          heading: '3. (e) Differential Diagnosis: RA vs. Gouty Arthritis vs. Traumatic Arthritis',
          table: {
            headers: ['Feature', 'Rheumatoid Arthritis', 'Gouty Arthritis', 'Traumatic Arthritis'],
            rows: [
              ['Age & Sex', 'Females 3:1 (30–50 yrs)', 'Males > 40 yrs (or postmenopausal F)', 'Any age; history of clear injury'],
              ['Joint Pattern', '**Symmetric polyarthritis** (MCP, PIP, wrist; spares DIP)', '**Asymmetric monoarthritis** (1st MTP — **Podagra**)', 'Strictly **monoarticular** at injured joint'],
              ['Onset & Stiffness', 'Insidious; morning stiffness **> 1 hour**', 'Hyperacute explosive nocturnal pain; peaks in 12–24 hr', 'Immediate/subacute after mechanical trauma'],
              ['Pathognomonic Findings', 'Anti-CCP (+), RF (+), marginal erosions, pannus', '**Needle-shaped negatively birefringent MSU crystals**, ↑ Uric acid, tophi', 'Haemarthrosis, ligament/meniscal tear on MRI/X-ray'],
            ],
          },
        },
        {
          heading: '4. (f) Investigations',
          bullets: [
            '**Serology:** **Anti-CCP (Anti-Cyclic Citrullinated Peptide)** — **most specific (> 95%)** and predicts erosive disease; **Rheumatoid Factor (RF)** — sensitive (~70–80%) but less specific.',
            '**Inflammatory & Hematologic Markers:** Markedly elevated **ESR and CRP**; normocytic normochromic anaemia of chronic disease; thrombocytosis.',
            '**Imaging:** **X-ray Hands & Feet** (early: soft-tissue swelling & **juxta-articular osteopenia**; late: uniform joint-space narrowing, marginal bony erosions, subluxation); **Musculoskeletal Ultrasound (Power Doppler)** and MRI detect early synovitis.',
          ],
        },
        {
          heading: '5. (g) Four Key Homoeopathic Medicines with Keynote Indications',
          bullets: [
            '**1. Rhus toxicodendron:** Intense tearing/stiff joint pains **worse at rest, on first motion, and in damp rainy weather**; marked **amelioration from continued gentle motion** and warm applications; restlessness.',
            '**2. Bryonia alba:** Swollen, hot, red, exquisitely tender joints with **stitching pains aggravated by the slightest movement**; **ameliorated by complete rest, firm pressure**, and cold/immobility; dry mouth with large thirst.',
            '**3. Causticum:** Chronic progressive RA with **tendon contraction, stiffness, and deformities**; drawing pains **worse in dry cold winds** and **better in damp wet weather** and warmth of bed; sympathetic disposition.',
            '**4. Actaea spicata (or Caulophyllum):** Specific affinity for **small joints of hands, wrists, and ankles**; joints swell markedly after slight fatigue or walking, tearing pains worse from touch and motion.',
          ],
        },
      ],
      clinicalImportance: [
        'Always obtain a **flexion-extension cervical spine X-ray** before any general anaesthesia in longstanding RA to prevent catastrophic atlanto-axial spinal cord compression.',
        'Order **Anti-CCP** early in symmetric small-joint stiffness (> 6 weeks) because it turns positive years before X-ray erosions appear.',
        'Joint protection physiotherapy combined with antimiasmatic Homoeopathy reduces flare frequency and preserves hand dexterity.',
      ],
      conclusion:
        'Rheumatoid Arthritis is a systemic autoimmune synovitis requiring early ACR/EULAR diagnosis, vigilant surveillance for extra-articular and cervical complications, clear differentiation from gout and trauma, and individualized constitutional homoeopathic care.',
    },
  },
  {
    id: 'final-pm-2016-p1-q4',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper I',
    year: 2016,
    questionNumber: 'Q.4',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is Addison’s disease? Define its causes, c/f, diagnosis, complications, prognosis and management.',
    keywords: [
      "Addison's Disease",
      'Primary Adrenal Insufficiency',
      'Hyperpigmentation (ACTH / MSH)',
      'Hyponatraemia & Hyperkalaemia',
      'Cosyntropin Stimulation Test',
      'Adrenal Crisis',
    ],
    answer: {
      definition:
        "Addison's disease (Primary Chronic Adrenocortical Insufficiency) is a rare endocrine disorder caused by progressive bilateral destruction (> 90%) of the adrenal cortex, resulting in simultaneous deficiency of **glucocorticoids (cortisol)**, **mineralocorticoids (aldosterone)**, and **adrenal androgens**, accompanied by compensatory elevation of pituitary **ACTH**.",
      introduction:
        'First described by Thomas Addison in 1855, primary adrenal insufficiency presents insidiously with profound weakness, weight loss, orthostatic hypotension, and striking mucocutaneous hyperpigmentation—and can rapidly become fatal if precipitated into an **Addisonian (Adrenal) Crisis** during infection or surgery.',
      classification: {
        summary: 'Primary vs. Secondary Adrenal Insufficiency:',
        items: [
          '**Primary (Addison’s Disease):** Adrenal cortex pathology → ↓ Cortisol, **↓ Aldosterone**, **↑↑ ACTH** (causes **hyperpigmentation** and **hyperkalaemia**).',
          '**Secondary (Pituitary / Steroid Withdrawal):** Pituitary ACTH deficiency → ↓ Cortisol, **normal Aldosterone** (RAAS intact), **↓ ACTH** (NO hyperpigmentation, NO hyperkalaemia).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Etiology (Causes of Addison’s Disease)',
          bullets: [
            '**Autoimmune Adrenalitis (70–80% in developed world):** Anti-21-hydroxylase antibodies; may occur alone or as Autoimmune Polyendocrine Syndrome (APS-1 / APS-2 with Type 1 DM, Hashimoto’s thyroiditis, vitiligo).',
            '**Infectious Destruction (Leading cause in India/developing regions):** **Tuberculosis of the adrenals** (caseating destruction with adrenal calcifications), HIV/CMV, disseminated fungal infections (histoplasmosis).',
            '**Other Causes:** Bilateral adrenal haemorrhage (**Waterhouse-Friderichsen syndrome** in meningococcaemia), metastatic carcinoma (lung, breast), amyloidosis, bilateral adrenalectomy.',
          ],
        },
        {
          heading: '2. Clinical Features (C/F)',
          table: {
            headers: ['Hormonal Deficit / Excess', 'Classic Clinical Manifestations'],
            rows: [
              ['↑↑ ACTH & α-MSH (POMC cleavage)', '**Hyperpigmentation** (bronze/muddy brown) of sun-exposed skin, **palmar creases, knuckles, elbows, recent scars, and buccal mucosa/gums** (hallmark distinguishing primary from secondary).'],
              ['↓ Cortisol (Glucocorticoid)', 'Severe chronic **fatigue/asthenia**, anorexia, weight loss, nausea, vomiting, abdominal pain, **fasting hypoglycaemia**, poor stress tolerance.'],
              ['↓ Aldosterone (Mineralocorticoid)', '**Intense salt craving**, volume depletion, **orthostatic hypotension**, dizziness, dehydration, **hyponatraemia & hyperkalaemia**.'],
              ['↓ Adrenal Androgens', 'Loss of axillary and pubic hair and reduced libido in women.'],
            ],
          },
        },
        {
          heading: '3. Diagnosis & Investigations',
          bullets: [
            '**Biochemical Clues:** **Hyponatraemia (< 135 mEq/L)**, **Hyperkalaemia (> 5.0 mEq/L)**, metabolic acidosis, fasting hypoglycaemia, mild eosinophilia and lymphocytosis.',
            '**Hormonal Screening:** Low **8:00 AM serum cortisol (< 3–5 µg/dL)** with markedly **elevated plasma ACTH (> 100 pg/mL)**.',
            '**Gold Standard Confirmatory Test:** **Short Synacthen (Cosyntropin 250 µg IV/IM) Stimulation Test** — failure of serum cortisol to rise above **18–20 µg/dL** at 30–60 minutes confirms adrenal insufficiency.',
            '**Etiological Imaging & Antibodies:** Anti-21-hydroxylase antibodies; **CT Abdomen** (enlarged/calcified adrenals in TB vs. small atrophic glands in autoimmune disease).',
          ],
        },
        {
          heading: '4. Complications, Prognosis & Management',
          bullets: [
            '**Acute Complication — Addisonian (Adrenal) Crisis:** Medical emergency triggered by infection, trauma, surgery, or missed steroids → refractory hypotensive shock, severe vomiting, hypoglycaemia, hyponatraemia, hyperkalaemia, and coma. Requires **immediate IV Hydrocortisone (100 mg stat) + IV 0.9% Normal Saline + Dextrose** (never delay treatment for lab results!).',
            '**Prognosis:** Fatal if untreated; with lifelong physiological replacement therapy and crisis education, patients achieve a **near-normal life expectancy**.',
            '**General Maintenance:** Lifelong physiological glucocorticoid + mineralocorticoid replacement, liberal salt intake, **medical alert bracelet**, and **"Sick-Day Rules"** (doubling/tripling dose during fever/stress).',
            '**Homoeopathic Constitutional & Supportive Remedies:** *Natrum muriaticum* (intense salt craving, emaciation, brown pigmentation, hypotension, debility); *Arsenicum album* (profound prostration, bronze skin, GI distress, restlessness); *Phosphorus* (weakness, hypoglycaemic sinking, adrenal exhaustion); *Calcarea arsenica / Tuberculinum* (when post-tubercular diathesis predominates). *(Note: Physiological hormone replacement is lifesaving in complete cortical destruction and must never be abruptly withdrawn.)*',
          ],
        },
      ],
      clinicalImportance: [
        'Dark pigmentation of **palmar creases and buccal mucosa** coupled with unexplained hypotension and **hyponatraemia + hyperkalaemia** is an immediate bedside red flag for Addison’s disease.',
        'In suspected **Addisonian Crisis**, administer IV Hydrocortisone and Normal Saline immediately after drawing baseline blood—never wait for Synacthen results.',
        'Patient education on **Sick-Day steroid dose escalation** is the single most effective intervention to prevent fatal crises.',
      ],
      conclusion:
        "Addison's disease exemplifies the vital role of adrenocortical hormones in maintaining blood pressure, electrolytes, and stress homeostasis. Early confirmation via morning cortisol/ACTH and Synacthen stimulation, strict emergency readiness for adrenal crisis, and well-coordinated replacement and constitutional care ensure normal long-term survival.",
    },
  },
  {
    id: 'final-pm-2015-p2-q4',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2015,
    questionNumber: 'Q.4',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What do you mean by hyper and hypo functions of thyroid. Write in detail the cause, clinical features, diagnosis, management and complication of thyrotoxicosis.',
    keywords: [
      'Thyrotoxicosis',
      "Graves' Disease",
      'Exophthalmos',
      'Thyroid Storm',
      'TSH & Free T3/T4',
      'Iodum & Natrum mur.',
    ],
    answer: {
      definition:
        '**Thyrotoxicosis** is the clinical syndrome resulting from excessive circulating thyroid hormones (**T3 and T4**) acting on peripheral tissues (with **hyperthyroidism** referring specifically to overproduction of hormone by the thyroid gland itself). Conversely, **Hypothyroidism** is the clinical state resulting from deficient thyroid hormone secretion or tissue resistance, leading to generalized metabolic slowing.',
      introduction:
        'Thyroid hormones regulate basal metabolic rate, thermogenesis, cardiac contractility, and neuromuscular excitability across every organ system. Recognizing the classic hypermetabolic syndrome of thyrotoxicosis—most commonly **Graves’ disease**—is vital to prevent atrial fibrillation, osteoporosis, and life-threatening **thyroid storm**.',
      classification: {
        summary: 'Causes of Thyrotoxicosis (High vs. Low Radioiodine Uptake):',
        table: {
          headers: ['Category', 'Major Etiologies'],
          rows: [
            ['True Hyperthyroidism (High RAIU)', '1. **Graves’ Disease** (60–80% — autoimmune **TSH-receptor stimulating antibodies / TRAb**).\n2. **Toxic Multinodular Goitre (Plummer’s disease)** (common in elderly).\n3. **Toxic Solitary Thyroid Adenoma**.\n4. TSH-secreting pituitary adenoma, Hydatidiform mole (β-hCG).'],
            ['Non-Hyperthyroid Thyrotoxicosis (Low RAIU)', '1. **Subacute (de Quervain’s) Thyroiditis** (painful, post-viral hormone release).\n2. Silent / Postpartum thyroiditis.\n3. **Thyrotoxicosis factitia** (excess exogenous levothyroxine), Amiodarone-induced, Struma ovarii.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Clinical Features of Thyrotoxicosis',
          bullets: [
            '**General Metabolic:** **Weight loss despite increased/ravenous appetite**, **heat intolerance**, profuse warm sweating, fatigue, proximal muscle weakness (thyrotoxic myopathy).',
            '**Cardiovascular:** Sinus tachycardia (persisting during sleep), palpitations, wide pulse pressure, **atrial fibrillation** (especially in elderly — "apathetic hyperthyroidism"), high-output heart failure.',
            '**Neuropsychiatric & GI:** Nervousness, irritability, emotional lability, insomnia, **fine resting tremor of outstretched fingers**, hyperreflexia, frequent loose stools (hyperdefecation), oligomenorrhoea.',
            '**Specific Graves’ Disease Triad:** (1) Diffuse smooth vascular **goitre with audible bruit**, (2) **Graves’ Ophthalmopathy** (**exophthalmos/proptosis**, lid lag — *von Graefe’s sign*, lid retraction — *Dalrymple’s sign*, infrequent blinking — *Stellwag’s sign*, poor convergence — *Möbius sign*), (3) **Pretibial myxoedema** & thyroid acropachy.',
          ],
        },
        {
          heading: '2. Diagnostic Investigations',
          bullets: [
            '**Thyroid Function Tests (TFT):** **Markedly suppressed Serum TSH (< 0.05 mIU/L)** (most sensitive screening test) + **elevated Free T4 and Free T3**. (In T3-toxicosis, Free T3 is high with normal Free T4.)',
            '**Autoantibodies:** **TSH-Receptor Antibodies (TRAb / TSI)** confirm Graves’ disease; Anti-TPO antibodies often co-positive.',
            '**Imaging:** **Thyroid Ultrasound + Color Doppler** ("thyroid inferno" hypervascularity in Graves’); **Tc-99m / Radioiodine Uptake Scan** (diffuse high uptake in Graves’ vs. patchy hot nodules in toxic MNG vs. absent uptake in thyroiditis).',
          ],
        },
        {
          heading: '3. Major Complications',
          bullets: [
            '**Thyroid Storm (Thyrotoxic Crisis):** Life-threatening acute decompensation triggered by infection, surgery, or trauma → extreme hyperpyrexia (> 40°C), severe tachycardia/AF (> 140/min), delirium/coma, vomiting/jaundice, and cardiac collapse (high mortality without urgent ICU management).',
            '**Chronic Complications:** **Atrial fibrillation** & embolic stroke, **thyrotoxic cardiomyopathy**, **osteoporosis** (increased bone resorption), sight-threatening **exposure keratitis / optic neuropathy** in severe Graves’ ophthalmopathy.',
          ],
        },
        {
          heading: '4. General & Homoeopathic Management',
          bullets: [
            '**General & Conventional Options:** Avoid excess iodine and stimulants; eye lubrication/dark glasses for exophthalmos; conventional stabilization (β-blockers for adrenergic symptoms, antithyroid drugs like carbimazole/methimazole, radioiodine ablation, or thyroidectomy when compressive/refractory). Thyroid storm requires emergency ICU care.',
            '**Iodum:** Classic hyperthyroid picture—**marked emaciation despite ravenous hunger** (must eat every few hours), intense **heat intolerance**, restlessness, anxious hurry, goitre, and palpitations.',
            '**Natrum muriaticum:** Emaciation especially around the **neck**, fluttering palpitations, emotional sensitivity/grief, craving for salt, and aggravation from heat of sun.',
            '**Lycopus virginicus:** Prominent **exophthalmos with tumultuous rapid heart action** (tachycardia), precordial constriction, and dyspnoea.',
            '**Spongia tosta / Lachesis / Thyroidinum:** *Spongia* for hard suffocative goitre waking at night; *Lachesis* for extreme intolerance of tight collars, left-sided throat constriction, and loquacity.',
          ],
        },
      ],
      clinicalImportance: [
        'In elderly patients presenting with new-onset **atrial fibrillation** or unexplained weight loss without classic tremor ("apathetic hyperthyroidism"), always check Serum TSH.',
        'Differentiating **Graves’ disease** from **subacute thyroiditis** (painful gland + low RAIU) prevents unnecessary antithyroid drugs in self-limiting thyroiditis.',
        'Smoking strictly worsens Graves’ ophthalmopathy—mandatory smoking cessation counselling is essential.',
      ],
      conclusion:
        'Thyrotoxicosis accelerates systemic metabolism across cardiovascular, nervous, and musculoskeletal axes. Confirming suppressed TSH with elevated Free T3/T4, identifying the exact cause, preventing thyroid storm and atrial fibrillation, and combining safe clinical stabilization with individualized homoeopathic remedies yield optimal outcomes.',
    },
  },
  {
    id: 'final-pm-2014-p2-q3',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2014,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Describe myocardial infarction with etiology, clinical feature, investigation, treatment and management.',
    keywords: [
      'Acute Myocardial Infarction (AMI)',
      'STEMI vs NSTEMI',
      'Cardiac Troponin I/T',
      'Coronary Atherosclerosis',
      'Primary PCI & Thrombolysis',
      'Cactus grandiflorus & Latrodectus',
    ],
    answer: {
      definition:
        'Acute Myocardial Infarction (AMI) is acute **ischaemic necrosis of a localized region of myocardium** caused by sudden, severe, prolonged interruption of coronary blood flow—most commonly due to acute **rupture or erosion of an atherosclerotic plaque** with superimposed occlusive **coronary thrombosis**.',
      introduction:
        'Part of the Acute Coronary Syndrome (ACS) spectrum, AMI is the single leading cause of sudden adult mortality worldwide. Because **"Time is Muscle,"** rapid recognition within minutes via 12-lead ECG and immediate emergency reperfusion therapy are critical to salvaging viable myocardium and preventing fatal arrhythmias.',
      classification: {
        summary: 'Electrocardiographic & Universal Classification of MI:',
        items: [
          '**STEMI (ST-Elevation MI):** Complete transmural coronary occlusion → **ST-segment elevation** (or new LBBB) → requires **immediate emergency reperfusion (Primary PCI / Thrombolysis)**.',
          '**NSTEMI (Non-ST-Elevation MI):** Partial/transient occlusion causing subendocardial necrosis → ST depression / T-wave inversion + **elevated Cardiac Troponins**.',
          '**Anatomical Localization:** Anterior (LAD: V1–V4), Inferior (RCA: II, III, aVF), Lateral (LCx: I, aVL, V5–V6).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Etiology & Risk Factors',
          bullets: [
            '**Primary Mechanism (> 90%):** Atherosclerotic plaque rupture in epicardial coronary arteries → platelet adhesion/aggregation → fibrin thrombus occlusion.',
            '**Non-Atherosclerotic Causes:** Coronary vasospasm (Prinzmetal/cocaine), coronary embolism, spontaneous coronary artery dissection (SCAD), severe vasculitis (Kawasaki disease).',
            '**Modifiable Risk Factors:** **Smoking/tobacco**, **Hypertension**, **Diabetes Mellitus**, **Dyslipidaemia** (↑ LDL, ↓ HDL), central obesity, sedentary lifestyle, psychosocial stress.',
            '**Non-Modifiable Risk Factors:** Advancing age, male sex (postmenopausal women catch up), premature family history of CAD.',
          ],
        },
        {
          heading: '2. Clinical Features',
          bullets: [
            '**Classic Chest Pain:** Severe, crushing, squeezing, or viselike **retrosternal chest pain** lasting **> 20–30 minutes**, **NOT relieved by rest or sublingual nitroglycerin**.',
            '**Radiation:** Radiates to **left shoulder/arm/ulnar border, neck, lower jaw, interscapular back, or epigastrium**; patient clenches fist over sternum (**Levine’s sign**).',
            '**Associated Autonomic Symptoms:** Profuse **cold diaphoresis (sweating)**, nausea/vomiting, dyspnoea, dizziness, and intense **sense of impending doom (angor animi)**.',
            '**Silent / Atypical MI:** Common in **diabetics, elderly, and women**—presents with sudden unexplained dyspnoea, syncope, acute confusion, or epigastric discomfort without chest pain.',
            '**Physical Signs:** Pallor, cold clammy skin, tachycardia (or bradycardia in inferior MI), hypotension/cardiogenic shock, S4/S3 gallop, basal lung crackles (LV failure).',
          ],
        },
        {
          heading: '3. Diagnostic Investigations (Universal Definition of MI)',
          table: {
            headers: ['Investigation', 'Key Diagnostic Findings in AMI'],
            rows: [
              ['**12-Lead ECG** (within 10 mins)', 'Hyperacute peaked T waves → **Convex ST-segment elevation (≥ 1 mm limb / ≥ 2 mm precordial)** → **Pathological Q waves** → T-wave inversion (evolves over hours–days).'],
              ['**High-Sensitivity Cardiac Troponin I / T**', '**Gold-standard biomarker** (most sensitive & specific); rises at **3–4 hrs**, peaks 12–24 hrs, stays elevated **7–10 days**.'],
              ['**CK-MB**', 'Rises 4–6 hrs, peaks 24 hrs, normalizes in **48–72 hrs** — specifically useful to detect **early re-infarction**.'],
              ['**2D Echocardiography**', 'Regional wall motion abnormality (RWMA), Left Ventricular Ejection Fraction (LVEF), detects mechanical complications (VSD, MR).'],
              ['**Coronary Angiography**', 'Definitive localization of culprit coronary stenosis/occlusion for Primary PCI.'],
            ],
          },
        },
        {
          heading: '4. Complications & Emergency + Rehabilitative Management',
          bullets: [
            '**Major Complications:** **Ventricular fibrillation (leading cause of pre-hospital death)**, complete heart block, acute LV failure/pulmonary oedema, **cardiogenic shock**, free-wall rupture/tamponade, ventricular septal rupture, papillary muscle rupture (acute MR), LV aneurysm, and **Dressler’s syndrome** (late autoimmune pericarditis).',
            '**Immediate Emergency Protocol (Medical Emergency — Hospital ICU/Cath Lab):** Oxygen (if SpO2 < 90%), **Aspirin 300 mg chewed** + P2Y12 inhibitor, sublingual nitroglycerin (avoid in RV infarct/hypotension), morphine for severe pain, high-intensity statin, anticoagulation, and **immediate Reperfusion** (**Primary PCI within 90 mins** preferred, or **Thrombolysis within 30 mins** if PCI unavailable).',
            '**Post-MI Secondary Prevention & Cardiac Rehabilitation:** Absolute smoking cessation, BP/diabetes/lipid control, supervised graded exercise, Mediterranean/low-saturated-fat diet, stress reduction.',
            '**Homoeopathic Supportive Therapeutics (Strictly Adjunct / Post-MI Convalescence):** *Cactus grandiflorus* (classic sensation as if **heart is constricted by an iron band**, suffocation, left-arm numbness); *Latrodectus mactans* (violent precordial angina radiating to left arm/fingers with cold sweat and apnoea); *Arnica montana* (post-MI myocardial soreness and vascular recovery); *Crataegus oxyacantha (Q)* (cardiac tonic supporting weakened myocardium during rehabilitation); *Aconitum napellus* (intense fear of death with sudden anguish).',
          ],
        },
      ],
      clinicalImportance: [
        'Acute MI is an absolute **life-threatening emergency**—immediate hospital referral for ECG and Primary PCI/thrombolysis within the "golden hour" is mandatory.',
        'Always obtain right-sided ECG leads (V3R–V4R) in **inferior wall MI** before giving nitrates, as right ventricular infarction causes catastrophic hypotension with nitrates.',
        'Never dismiss unexplained epigastric pain or sudden breathlessness in a diabetic patient—rule out silent MI with an ECG immediately.',
      ],
      conclusion:
        'Acute Myocardial Infarction demands rapid clinical recognition, immediate 12-lead ECG and troponin confirmation, urgent coronary reperfusion, and lifelong secondary prevention. Integrating disciplined risk-factor modification with appropriate rehabilitative and supportive care preserves cardiac function and prevents recurrent events.',
    },
  },
  {
    id: 'final-pm-2013-p2-q1',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper II',
    year: 2013,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Define schizophrenia and explain in detail its etiology, miasmatic background, psychopathology and management of its different types.',
    keywords: [
      'Schizophrenia',
      "Schneider's First-Rank Symptoms",
      'Positive vs Negative Symptoms',
      'Dopamine Hypothesis',
      'Psoro-Syphilitic Miasm',
      'Stramonium, Hyoscyamus & Anacardium',
    ],
    answer: {
      definition:
        'Schizophrenia is a severe, chronic, multifactorial psychotic disorder characterized by fundamental disturbances in **thought form and content (delusions)**, **perception (hallucinations)**, **affect (blunted/inappropriate emotion)**, **behavior**, and **social/occupational functioning**, persisting for **at least 6 months** (with ≥ 1 month of active psychotic symptoms) in clear consciousness.',
      introduction:
        'Coined by Eugen Bleuler (1911) meaning "splitting of psychic functions" (not split/multiple personality), schizophrenia typically begins in late adolescence or early adulthood (15–30 years) with a lifetime prevalence of ~1% worldwide. Early diagnosis, family psychoeducation, and structured psychiatric + constitutional care markedly improve long-term functional outcomes.',
      classification: {
        summary: 'Classical Clinical Subtypes of Schizophrenia (ICD-10 / Traditional Exam Framework):',
        table: {
          headers: ['Clinical Type', 'Dominant Psychopathology', 'Prognosis'],
          rows: [
            ['1. Paranoid Schizophrenia (Most Common)', 'Systematized **persecutory or grandiose delusions** + auditory hallucinations; relatively preserved affect and intellect.', 'Best prognosis among subtypes; later onset.'],
            ['2. Hebephrenic (Disorganized)', 'Severe thought disorder (word salad), shallow giggling/silly inappropriate affect, regressive behavior.', 'Poor prognosis; early onset (15–25 yrs).'],
            ['3. Catatonic Schizophrenia', 'Psychomotor extremes: **stupor, mutism, waxy flexibility, negativism, echolalia/echopraxia**, or sudden catatonic excitement.', 'Good response to acute intervention.'],
            ['4. Residual / Simple Schizophrenia', 'Predominance of **negative symptoms** (apathy, social withdrawal, flat affect, avolition) with minimal florid delusions.', 'Chronic, insidious course; poor functional recovery.'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Etiology & Neurobiology',
          bullets: [
            '**Genetic Predisposition:** Strong heritability—concordance rate is **~45–50% in monozygotic twins**, ~10–15% in dizygotic twins/first-degree relatives, and ~40% if both parents are affected.',
            '**Neurochemical (Dopamine Hypothesis):** Hyperactivity of the **mesolimbic dopaminergic pathway** produces **Positive Symptoms** (delusions/hallucinations), while hypoactivity of the **mesocortical pathway** produces **Negative & Cognitive Symptoms**. Glutamate (NMDA hypofunction) and serotonin also play key roles.',
            '**Neurodevelopmental & Structural Factors:** Obstetric hypoxia, maternal viral infection, enlarged lateral ventricles, reduced prefrontal/hippocampal volume.',
            '**Psychosocial Stressors:** High "Expressed Emotion" (critical/hostile family environment), cannabis/substance abuse, severe trauma (stress-diathesis model).',
          ],
        },
        {
          heading: '2. Psychopathology (Bleuler’s 4 A’s & Schneider’s First-Rank Symptoms)',
          bullets: [
            '**Bleuler’s Fundamental 4 A’s:** **A**utism (withdrawal into fantasy), **A**mbivalence (co-existing opposite feelings), **A**ffective flattening/inappropriateness, and **A**ssociation loosening (derailment, tangentiality).',
            '**Schneider’s First-Rank Symptoms (FRS):** (1) Audible thoughts (*Gedankenlautwerden*), (2) Voices arguing/discussing patient in 3rd person, (3) Voices giving running commentary, (4) Thought withdrawal/insertion/broadcasting, (5) Somatic passivity (made feelings/impulses/acts), (6) Delusional perception.',
            '**Positive vs. Negative Symptom Clusters:** **Positive** = delusions, hallucinations (3rd-person auditory), disorganized speech/behavior; **Negative** = alogia (poverty of speech), avolition, anhedonia, affective blunting, social withdrawal.',
          ],
        },
        {
          heading: '3. Miasmatic Background',
          bullets: [
            '**Psoric Element:** Hypersensitivity, anxiety, overactive imagination, and early prodromal withdrawal.',
            '**Sycotic Element:** Fixed paranoid delusions, intense suspicion, secrecy, jealousy, obsessive rigidity (predominant in **Paranoid** type).',
            '**Syphilitic Element:** Destructive impulses, profound personality disintegration, severe apathy/stupor, suicidal or violent tendencies (predominant in **Hebephrenic, Catatonic, and Simple** types).',
          ],
        },
        {
          heading: '4. Management of Different Types (Integrated + Homoeopathic Approach)',
          bullets: [
            '**General Psychiatric & Psychosocial Care:** Ensure patient and family safety (hospitalize if acute suicidal/homicidal risk or catatonic refusal of food); coordinate antipsychotic stabilization where necessary; **Cognitive Behavioural Therapy (CBT)**, social skills training, vocational rehabilitation, and family therapy to reduce Expressed Emotion.',
            '**Paranoid Type — *Lachesis*, *Hyoscyamus*, *Anacardium*:** *Hyoscyamus* (intense suspicion of being poisoned, jealousy, lascivious/muttering delirium); *Anacardium* (dual-will delusion—feels angel on one shoulder and devil on the other, hears voices commanding, severe cruelty/swearing); *Lachesis* (extreme loquacity, suspicious persecution, religious delusions).',
            '**Catatonic / Violent Excitement — *Stramonium*, *Belladonna*, *Opium*:** *Stramonium* (terror of darkness/water/dogs, clings to attendants, violent manic outbursts alternating with praying); *Veratrum album* (religious mania, tearing clothes, icy coldness).',
            '**Hebephrenic / Disorganized — *Cannabis indica*, *Belladonna*, *Ignatia*:** *Cannabis indica* (exaggerated sense of time/space, uncontrollable silly giggling, racing disconnected thoughts).',
            '**Residual / Simple (Negative Symptoms) — *Phosphoricum acidum*, *Aurum met.*, *Natrum mur.*:** *Phosphoric acid* (profound emotional indifference, slow comprehension, apathy following grief); *Aurum met.* (deep despair, worthlessness, suicidal loathing of life).',
          ],
        },
      ],
      clinicalImportance: [
        'Always rule out organic psychosis (CNS infection, brain tumor, Wilson’s disease, thyroid storm, substance/steroid psychosis) before diagnosing primary schizophrenia.',
        'Following Hahnemann’s **Aphorisms 216–229**, retrieve antecedent physical history, practice non-violent compassionate demeanor, and address underlying deep miasms after acute agitation settles.',
        'Family psychoeducation is critical to prevent relapse and ensure safe supervision during acute psychotic episodes.',
      ],
      conclusion:
        'Schizophrenia is a complex neurodevelopmental and multi-miasmatic psychiatric disorder. Distinguishing its clinical subtypes, identifying Schneiderian and negative psychopathology, ensuring safe multidisciplinary stabilization, and selecting individualized constitutional homoeopathic remedies optimize long-term remission and social reintegration.',
    },
  },
  {
    id: 'final-pm-2012-p1-q2',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper I',
    year: 2012,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is a peptic ulcer? Give the sign, symptom and complication of a case of chronic duodenal ulcer.',
    keywords: [
      'Peptic Ulcer Disease (PUD)',
      'Chronic Duodenal Ulcer',
      'Helicobacter pylori',
      'Hunger Pain (> Eating)',
      'Perforation & Gastric Outlet Obstruction',
      'Kali bichromicum & Anacardium',
    ],
    answer: {
      definition:
        'A peptic ulcer is a sharply demarcated break or mucosal defect extending through the **muscularis mucosae** into the submucosa or deeper layers of any part of the gastrointestinal tract exposed to acid-pepsin secretions—most commonly the **first part of the duodenum (duodenal ulcer)** and the **lesser curvature/antrum of the stomach (gastric ulcer)**.',
      introduction:
        'Peptic Ulcer Disease (PUD) arises from an imbalance between **aggressive luminal factors** (gastric acid, pepsin, *Helicobacter pylori*, NSAIDs, smoking) and **mucosal defensive barriers** (mucus-bicarbonate layer, prostaglandins, mucosal blood flow). Chronic duodenal ulcers account for ~70–80% of all peptic ulcers and typically affect younger adults (25–50 years).',
      classification: {
        summary: 'Key Clinical Differentiation: Chronic Duodenal Ulcer vs. Gastric Ulcer:',
        table: {
          headers: ['Feature', 'Chronic Duodenal Ulcer', 'Chronic Gastric Ulcer'],
          rows: [
            ['Primary Etiology', '**H. pylori (> 90%)**, acid hypersecretion, NSAIDs, smoking.', '**H. pylori (~70%)**, NSAIDs (commonest drug cause), impaired mucosal defense.'],
            ['Pain Timing & Relation to Food', '**Hunger pain** 2–3 hours after meals and **at night (1–3 AM)**; **RELIEVED by food, milk, or antacids**.', 'Pain **30–60 mins AFTER meals**; **AGGRAVATED by food** (fear of eating).'],
            ['Appetite & Body Weight', 'Appetite preserved; **weight gain** common (eats frequently for relief).', 'Anorexia & fear of food; **weight loss** common.'],
            ['Malignant Potential', '**Virtually NEVER malignant (< 0.1%)**.', '**Risk of malignancy (~3–5%)** — biopsy mandatory!'],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Characteristic Symptoms of Chronic Duodenal Ulcer',
          bullets: [
            '**Site & Character of Pain:** Gnawing, burning, or aching **epigastric pain**, localized well enough for the patient to point with a single finger (**Pointing Sign**).',
            '**Classic Hunger-Relief Rhythm:** Pain builds 2–4 hours postprandially when the stomach empties acid into the duodenum, **wakes the patient from sleep around 1–3 AM**, and is **promptly relieved by eating, drinking milk, or taking antacids** ("Food → Comfort → Pain → Food" cycle).',
            '**Periodicity:** Classic remissions and relapses lasting weeks at a time, often flaring during **spring and autumn** or under emotional stress.',
            '**Associated Dyspepsia:** Heartburn, water brash, sour eructations, and occasional mild nausea (vomiting is uncommon unless gastric outlet obstruction develops).',
          ],
        },
        {
          heading: '2. Physical Signs & Investigations',
          bullets: [
            '**Bedside Signs:** Often minimal between attacks; deep **localized epigastric tenderness** slightly to the right of midline; in outlet obstruction: **visible gastric peristalsis** (left to right) and **succussion splash** heard > 4 hours after meals; in perforation: board-like abdominal rigidity and obliterated liver dullness.',
            '**Gold-Standard Investigation:** **Upper GI Endoscopy (OGD)** directly visualizes the ulcer crater in the duodenal bulb and allows rapid urease test (CLO test) for *H. pylori*. (Non-invasive *H. pylori* tests: Urea Breath Test, Stool Antigen Test.)',
          ],
        },
        {
          heading: '3. Major Complications of Chronic Duodenal Ulcer',
          table: {
            headers: ['Complication', 'Anatomical / Pathological Mechanism', 'Key Clinical Presentation'],
            rows: [
              ['1. **Haemorrhage** (Most Common)', 'Posterior duodenal ulcer erodes the **gastroduodenal artery**.', '**Melaena** (tarry foul stools), haematemesis, tachycardia, hypovolaemic shock, anaemia.'],
              ['2. **Perforation** (Most Lethal)', 'Anterior duodenal ulcer perforates freely into the peritoneal cavity.', 'Sudden agonizing epigastric pain, **board-like rigidity**, absent bowel sounds, **pneumoperitoneum** (free air under right diaphragm on erect CXR).'],
              ['3. **Gastric Outlet Obstruction (Pyloric Stenosis)**', 'Repeated ulceration & fibrotic scarring narrows the pyloroduodenal canal.', 'Large-volume **projectile non-bilious vomiting** of stale undigested food, **succussion splash**, **hypochloraemic hypokalaemic metabolic alkalosis**, weight loss.'],
              ['4. **Penetration**', 'Posterior ulcer penetrates deeply into adjacent **pancreas**.', 'Loss of food relief; severe constant pain radiating directly to the **mid-back**.'],
            ],
          },
        },
        {
          heading: '4. Management Overview & Homoeopathic Therapeutics',
          bullets: [
            '**General & Preventive Care:** Stop NSAIDs, smoking, and alcohol immediately; small frequent non-spicy meals; eradicate *H. pylori*; urgent surgical/endoscopic intervention for perforation, massive bleeding, or fibrotic pyloric obstruction.',
            '**Anacardium orientale:** Textbook duodenal ulcer remedy—empty gnawing **pain in stomach 2–3 hours after meals, completely relieved while eating**; irritability and lack of self-confidence.',
            '**Kali bichromicum:** Deep, **punched-out round ulcers** with localized spot pain ("covered by tip of finger"), stringy ropy mucus, nausea, and relief from warmth.',
            '**Argentum nitricum:** Intense burning/gnawing ulcer pain radiating across abdomen, **tremendous belching/flatulence**, irresistible craving for sweets (which aggravate), anxious hurried temperament.',
            '**Uranium nitricum / Graphites / Nux vomica:** *Graphites* for burning stomach pain better by warm milk/eating; *Nux vomica* for stressed, coffee/alcohol-indulging dyspeptic patients.',
          ],
        },
      ],
      clinicalImportance: [
        'Sudden change in pain character—loss of food relief with severe radiation to the back—warns of **posterior pancreatic penetration**.',
        'Always assess haemodynamics first in upper GI bleeding and order an **erect Chest X-ray** in suspected perforation to detect subdiaphragmatic free gas.',
        'Unlike duodenal ulcers, every **gastric ulcer** requires multiple endoscopic edge biopsies and repeat healing endoscopy to rule out gastric carcinoma.',
      ],
      conclusion:
        'Chronic duodenal ulcer presents with a signature food-relieved nocturnal epigastric pain cycle driven predominantly by *H. pylori* and NSAIDs. Early endoscopic confirmation, trigger elimination, vigilance for haemorrhage/perforation/obstruction, and individualized homoeopathic prescribing ensure complete mucosal healing.',
    },
  },
  {
    id: 'final-pm-2011-p1-q1',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper I',
    year: 2011,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'What is PUO? How will you investigate it?',
    keywords: [
      'Pyrexia of Unknown Origin (PUO / FUO)',
      'Petersdorf & Beeson Criteria',
      'Infectious, Neoplastic & Autoimmune Causes',
      'Stepwise Diagnostic Protocol',
      'Tuberculosis & Infective Endocarditis',
      'Pyrogenium & Arsenicum',
    ],
    answer: {
      definition:
        'Pyrexia of Unknown Origin (PUO / Fever of Unknown Origin — FUO) was classically defined by **Petersdorf and Beeson (1961)** (revised by Durack & Street, 1991) as a **documented fever > 38.3°C (101°F) on several occasions**, lasting **> 3 weeks**, whose cause remains undiagnosed despite **3 outpatient visits or 3 days of in-hospital investigation** (including 48 hours of blood cultures).',
      introduction:
        'Most cases of PUO are **not** rare exotic diseases—they are **atypical presentations of common diseases** (especially extrapulmonary tuberculosis, occult abscesses, infective endocarditis, lymphoma, and connective tissue disorders). A disciplined, stepwise clinical and laboratory protocol avoids blind empirical treatment and uncovers the hidden diagnosis.',
      classification: {
        summary: 'Durack & Street Clinical Classification + Major Etiological Categories of PUO:',
        table: {
          headers: ['Etiological Category (Classical PUO)', 'Share', 'High-Yield Causes (Indian Clinical Context)'],
          rows: [
            ['1. **Infections**', '30–40%', '**Extrapulmonary Tuberculosis (most common in India)**, Enteric fever, Infective Endocarditis, Intra-abdominal/hepatic abscess, Kala-azar, Brucellosis, Malaria, HIV/opportunistic infections.'],
            ['2. **Malignancies (Neoplasms)**', '20–30%', '**Lymphomas (Hodgkin’s & Non-Hodgkin’s)**, Leukaemias, **Renal Cell Carcinoma**, Hepatocellular carcinoma, Atrial myxoma.'],
            ['3. **Non-Infectious Inflammatory / Autoimmune**', '15–20%', '**Adult-Onset Still’s Disease**, **SLE**, Giant Cell Arteritis / Polymyalgia Rheumatica (elderly), Polyarteritis nodosa, Rheumatoid arthritis.'],
            ['4. **Miscellaneous & Drug Fever**', '10–15%', '**Drug-induced fever** (β-lactams, anti-TB drugs, phenytoin), Factitious fever, Subacute thyroiditis, Pulmonary embolism, Crohn’s disease.'],
          ],
        },
        items: [
          '**4 Clinical Subtypes (Durack & Street):** (1) **Classical PUO**, (2) **Nosocomial PUO** (hospitalized > 24 hr), (3) **Neutropenic PUO** (ANC < 500/µL), (4) **HIV-Associated PUO**.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Step 1 — Exhaustive Re-History & Repeated Bedside Examination',
          bullets: [
            '**Detailed History:** Fever chart & pattern (Pel-Ebstein in Hodgkin’s, quotidian in Still’s, evening rise in TB), **complete drug list** (rule out drug fever), travel/rural exposure, unpasteurized milk (Brucellosis), animal contact, TB exposure, weight loss/night sweats, sexual/IV drug history.',
            '**Repeated Head-to-Toe Examination:** Verify true fever (rule out factitious fever); inspect **optic fundi** (Roth spots, choroid tubercles), **temporal arteries** (tenderness in elderly), **oral cavity/sinuses**, **heart murmurs** (new/changing in endocarditis), **lymph nodes**, **hepatosplenomegaly**, **skin/nails** (splinter haemorrhages, Osler nodes, Janeway lesions), **rectal/pelvic exam**, and **spine/joints**.',
          ],
        },
        {
          heading: '2. Step 2 — Tiered Laboratory & Imaging Investigation Protocol',
          table: {
            headers: ['Diagnostic Tier', 'Specific Investigations Ordered'],
            rows: [
              ['**Tier 1: Baseline Screening**', 'CBC with peripheral smear (malaria, blasts, eosinophilia), **ESR & CRP**, LFT (↑ ALP in granulomatous liver/TB), RFT, Urinalysis & urine culture, **3 sets of Blood Cultures** (aerobic/anaerobic from separate sites before antibiotics), **Chest X-ray**, Mantoux / IGRA, HIV, HBsAg, Anti-HCV, Widal/Typhidot.'],
              ['**Tier 2: Targeted Imaging & Serology**', '**Abdominal/Pelvic Ultrasound**, **2D Echocardiography (TTE/TEE)** for vegetations, **ANA, Anti-dsDNA, RF, ANCA, Serum Ferritin** (very high in Still’s disease), Serum LDH & Uric acid, Brucella/Rickettsial/Kala-azar serology, Thyroid profile.'],
              ['**Tier 3: Advanced Cross-Sectional & Nuclear Imaging**', '**Contrast-Enhanced CT (CECT) Chest, Abdomen & Pelvis** (occult abscess, retroperitoneal lymphadenopathy, renal cell carcinoma); **¹⁸F-FDG PET-CT** (gold-standard modern tool to localize occult infection, vasculitis, or lymphoma).'],
              ['**Tier 4: Invasive Tissue Diagnosis**', '**Excisional Lymph Node Biopsy**, **Bone Marrow Aspiration & Biopsy** (with AFB/fungal culture), **Liver Biopsy** (granulomatous hepatitis), **Temporal Artery Biopsy** (age > 50 with headache/high ESR).'],
            ],
          },
        },
        {
          heading: '3. Management Principles & Homoeopathic Approach',
          bullets: [
            '**Golden Clinical Rule:** **Avoid blind empirical antibiotics or steroids** in stable PUO patients—they mask lymphomas, sterilize blood cultures, and worsen occult tuberculosis. Stop all non-essential drugs for 72 hours to exclude drug fever.',
            '**Homoeopathic Supportive Therapeutics (after diagnostic clarity):** *Pyrogenium* (septic/occult suppurative fever with pulse-temperature disparity and bruised aching); *Arsenicum album* (exhausting intermittent/remittent fever with midnight aggravation, restlessness, and emaciation); *Tuberculinum* (occult tubercular diathesis with night sweats and fluctuating symptoms); *Baptisia / Sulphur* as indicated by individual totality.',
          ],
        },
      ],
      clinicalImportance: [
        'Never initiate empirical corticosteroids in an undiagnosed PUO—steroids can trigger fatal dissemination of hidden miliary tuberculosis or obscure lymphoma biopsy.',
        'Repeated daily physical examination often reveals subtle new signs (a fresh murmur, lymph node, or rash) missed on Day 1.',
        'In 10–15% of classical PUO cases, no diagnosis is found despite full workup—most such patients recover spontaneously with a favorable prognosis.',
      ],
      conclusion:
        'Investigating PUO requires patience, meticulous repeated clinical examination, and a logical four-tier diagnostic ladder progressing from blood cultures and serology to CECT/PET-CT and targeted tissue biopsy, while resisting premature empirical therapy.',
    },
  },
  {
    id: 'final-pm-2011-p1-q2',
    subjectId: 'practice_of_medicine',
    subjectName: 'Practice of Medicine & Therapeutics',
    paper: 'Paper I',
    year: 2011,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Define asthma. Discuss the differential diagnosis of asthma and management of asthma.',
    keywords: [
      'Bronchial Asthma',
      'Reversible Airway Obstruction',
      'COPD vs Cardiac Asthma',
      'Spirometry (FEV1/FVC)',
      'Acute Severe Asthma',
      'Arsenicum, Natrum sulph. & Blatta orientalis',
    ],
    answer: {
      definition:
        'Bronchial Asthma is a chronic inflammatory disorder of the airways characterized by **bronchial hyperresponsiveness** and **variable, reversible airflow obstruction**, manifesting clinically with recurrent episodes of **wheezing, dyspnoea (breathlessness), chest tightness, and cough**, particularly at night or in the early morning.',
      introduction:
        'Driven by eosinophilic/mast-cell airway inflammation, smooth-muscle bronchospasm, and mucus hypersecretion, asthma affects over 300 million people globally. Because **"all that wheezes is not asthma,"** careful differential diagnosis from COPD, cardiac failure, and upper airway obstruction is essential prior to instituting long-term management.',
      classification: {
        summary: 'GINA Clinical Phenotypes & Severity Classification of Asthma:',
        items: [
          '**Phenotypes:** (1) **Allergic (Extrinsic / Atopic)** — early onset, IgE-mediated, family history of eczema/rhinitis; (2) **Non-Allergic (Intrinsic)** — adult onset, triggered by viral URIs, cold air, aspirin (Samter’s triad: Asthma + Nasal polyps + Aspirin sensitivity), or occupational exposures.',
          '**Severity Grades:** Intermittent · Mild Persistent · Moderate Persistent · Severe Persistent.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Differential Diagnosis of Bronchial Asthma',
          table: {
            headers: ['Condition', 'Key Clinical Clues & Differentiating Features'],
            rows: [
              ['**COPD (Chronic Bronchitis / Emphysema)**', 'Age > 45 yrs, heavy smoking/biomass exposure, progressive **non-reversible** dyspnoea, minimal bronchodilator reversibility (< 12% FEV1).'],
              ['**Cardiac Asthma (Acute LV Failure)**', 'Elderly with hypertension/IHD; **orthopnoea & paroxysmal nocturnal dyspnoea (PND)**, pink frothy sputum, **bilateral basal fine crepitations**, S3 gallop, raised JVP & BNP.'],
              ['**Tropical Pulmonary Eosinophilia (TPE)**', 'Nocturnal cough & wheeze, **marked peripheral eosinophilia (> 3000/mm³)**, high IgE, miliary mottling on CXR, dramatic response to DEC.'],
              ['**Vocal Cord Dysfunction / Upper Airway Obstruction**', '**Inspiratory stridor** (rather than expiratory polyphonic wheeze), fixed flattening on flow-volume loop, poor response to bronchodilators.'],
              ['**Bronchiectasis / ABPA**', 'Copious purulent foul-smelling sputum (postural), clubbing, coarse leathery crepitations; ABPA shows central bronchiectasis + *Aspergillus* IgE.'],
              ['**GERD / Foreign Body Aspiration**', 'Localized monophonic wheeze (foreign body/endobronchial tumor) or post-meal acid reflux cough.'],
            ],
          },
        },
        {
          heading: '2. Confirmatory Investigations',
          bullets: [
            '**Spirometry (Gold Standard):** Obstructive defect (**FEV1/FVC < 0.70**) with **significant bronchodilator reversibility** (increase in FEV1 by **≥ 12% AND ≥ 200 mL** 15 mins after inhaled salbutamol).',
            '**Peak Expiratory Flow Rate (PEFR):** Diurnal variability **> 20%** (classic "morning dip") confirms variable airway obstruction.',
            '**Supportive Tests:** Fractional exhaled nitric oxide (**FeNO** > 40 ppb), peripheral eosinophilia, elevated Serum IgE, and Chest X-ray (usually normal or hyperinflated; excludes pneumothorax/cardiac failure).',
          ],
        },
        {
          heading: '3. Comprehensive Management of Asthma',
          bullets: [
            '**Trigger Avoidance & Education:** Eliminate dust mites, tobacco smoke, incense/biomass fumes, pet dander, and NSAIDs/β-blockers; teach proper inhaler/spacer technique and provide a written **Asthma Action Plan**.',
            '**Acute Severe / Life-Threatening Asthma (Emergency):** Red flags—inability to speak full sentences, RR > 25/min, HR > 110/min, PEFR < 50%, **silent chest, cyanosis, exhaustion, SpO2 < 92%**. Requires immediate high-flow oxygen, nebulized SABA + ipratropium, systemic corticosteroids, and IV magnesium sulphate / ICU monitoring.',
            '**Long-Term Controller Strategy:** Stepwise anti-inflammatory management alongside constitutional Homoeopathy to reduce bronchial hyperresponsiveness and exacerbation frequency.',
          ],
        },
        {
          heading: '4. Key Homoeopathic Therapeutics in Bronchial Asthma',
          table: {
            headers: ['Remedy', 'Characteristic Clinical & Modality Profile'],
            rows: [
              ['**Arsenicum album**', 'Paroxysms strictly **worse after midnight (1–2 AM)**; **cannot lie down** (sits propped up bending forward), extreme **anxiety, fear of suffocation, restlessness**, thirst for small sips of warm water, > warmth.'],
              ['**Natrum sulphuricum**', 'Classic **sycotic humid asthma**; markedly **worse in damp rainy weather** and 4–5 AM; rattling green mucus, holds chest while coughing; common in childhood asthma.'],
              ['**Ipecacuanha**', 'Violent suffocative dyspnoea with **constant chest rattling yet little expectoration**, persistent **nausea with clean tongue**, cyanosis during spasms.'],
              ['**Antimonium tartaricum**', 'Lungs seem full of mucus with **coarse loud rattling**, **inability to expectorate**, extreme drowsiness, cold sweat, flapping alae nasi (elderly/children).'],
              ['**Blatta orientalis (Q / 6C)**', 'Acute suffocative asthma aggravated in **rainy weather** with pus-like mucus; valuable intercurrent/clinical remedy in stout patients.'],
              ['**Kali carbonicum / Spongia / Sambucus**', '*Kali carb.* (2–4 AM, > leaning forward with elbows on knees); *Spongia* (dry barking croupy wheeze); *Sambucus* (sudden midnight suffocation in children).'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'A **"silent chest"** in an exhausted asthmatic patient is NOT improvement—it indicates near-complete airway closure and imminent respiratory arrest.',
        'Differentiating **cardiac asthma** from **bronchial asthma** before treatment prevents dangerous fluid/bronchodilator mismanagement in acute pulmonary oedema.',
        'Constitutional anti-psoric/anti-sycotic Homoeopathy (*Natrum sulph., Arsenicum, Sulphur, Tuberculinum*) reduces baseline airway hyperreactivity during symptom-free intervals.',
      ],
      conclusion:
        'Bronchial asthma is a reversible chronic inflammatory airway disease confirmed by spirometric reversibility. Accurate differential diagnosis from COPD and cardiac failure, immediate emergency readiness for acute severe attacks, strict trigger avoidance, and individualized homoeopathic and controller care achieve lasting symptom-free control.',
    },
  },
];
