import type { AnswerRegistry } from '../paperTypes';

export const PRACTICE_OF_MEDICINE_ANSWERS_B1: AnswerRegistry = {
  pm_case_55m_chest_pain_mi: {
    title: 'Clinical Case: 55-Year-Old Male with Acute Chest Pain, Restlessness, Nausea & Perspiration (Acute Myocardial Infarction)',
    definition:
      'Provisional Diagnosis: Acute Coronary Syndrome — Acute Myocardial Infarction (STEMI / NSTEMI). A 55-year-old male presenting with retrosternal chest pain/discomfort, autonomic symptoms (diaphoresis, nausea), and restlessness represents a classic medical emergency until ruled out.',
    sections: [
      {
        heading: 'Differential Diagnosis of Acute Chest Pain',
        table: {
          headers: ['Condition', 'Distinguishing Features'],
          rows: [
            ['Acute Myocardial Infarction', 'Crushing retrosternal pain >20–30 min, radiates to left arm/jaw, not relieved by rest/nitrates, diaphoresis, nausea, restlessness.'],
            ['Unstable / Stable Angina', 'Exertional pain lasting <15 min, relieved by rest or sublingual nitroglycerin; negative troponins.'],
            ['Aortic Dissection', 'Sudden tearing pain radiating to interscapular back; asymmetric BP/pulses, widened mediastinum.'],
            ['Pulmonary Embolism', 'Pleuritic chest pain, sudden dyspnea, tachycardia, hypoxia, DVT risk factors.'],
            ['Acute Pericarditis', 'Sharp pleuritic pain worse lying flat, relieved leaning forward; pericardial friction rub; diffuse concave ST elevation.'],
            ['GERD / Peptic Ulcer / Esophageal Spasm', 'Burning epigastric/retrosternal pain related to meals/posture; relieved by antacids.'],
          ],
        },
      },
      {
        heading: 'Investigations',
        bullets: [
          '12-Lead ECG (stat, repeated every 15–30 min): ST elevation (STEMI), ST depression/T-inversion (NSTEMI), pathological Q waves.',
          'Cardiac Biomarkers: High-sensitivity Troponin I/T (most sensitive & specific, rises 3–4 hrs), CK-MB.',
          'Blood tests: CBC, fasting lipid profile, blood glucose/HbA1c, RFT, serum electrolytes, coagulation profile.',
          'Imaging: Portable Chest X-ray (cardiomegaly, pulmonary edema, mediastinal width), 2D Echocardiography (regional wall motion abnormality, LVEF), Coronary Angiography (definitive).',
        ],
      },
      {
        heading: 'Emergency & General Management',
        bullets: [
          'Immediate ICU/CCU admission, continuous ECG & SpO2 monitoring, IV access.',
          'MONA-B protocol: Oxygen (if SpO2 <90%), Sublingual Nitroglycerin (if SBP >90 mmHg & no RV infarct), Aspirin 325 mg chewed + P2Y12 inhibitor (Clopidogrel/Ticagrelor), Morphine IV for severe refractory pain, Beta-blockers (if no heart failure/bradycardia), High-intensity Statin, Anticoagulation (Heparin/LMWH).',
          'Reperfusion (for STEMI): Primary PCI within 90 min (preferred) or thrombolysis (Tenecteplase/Streptokinase) within 30 min if PCI unavailable.',
          'Secondary prevention: Smoking cessation, low-fat low-salt DASH diet, cardiac rehabilitation, control of HTN/DM/dyslipidemia.',
        ],
      },
      {
        heading: 'Homoeopathic Therapeutics (Supportive & Post-MI Care)',
        bullets: [
          'Cactus grandiflorus: Sensation of iron band constricting heart; pain radiating to left arm with numbness.',
          'Latrodectus mactans: Violent precordial pain extending to axilla and left fingers with cold sweat and gasping.',
          'Arnica montana: Sore, bruised cardiac pain; post-infarction recovery and shock.',
          'Aconitum napellus: Intense fear of death, restlessness, sudden onset with numbness in left arm.',
          'Crataegus oxyacantha (Q): Heart tonic for weak myocardium and post-MI rehabilitation.',
        ],
      },
    ],
    clinicalNote: 'Acute MI is a life-threatening emergency; immediate hospital transfer and reperfusion therapy must never be delayed.',
  },

  pm_case_45f_polyarthritis_ra: {
    title: 'Clinical Case: 45-Year-Old Female with Joint Pain, Swelling & Restricted Movement (Rheumatoid Arthritis)',
    definition:
      'Provisional Diagnosis: Rheumatoid Arthritis (RA) — a chronic, systemic, symmetrical inflammatory polyarthritis predominantly affecting middle-aged women (female:male = 3:1), primarily targeting small joints of hands and feet.',
    sections: [
      {
        heading: 'Differential Diagnosis',
        table: {
          headers: ['Condition', 'Key Differentiating Features'],
          rows: [
            ['Rheumatoid Arthritis', 'Symmetrical small joint polyarthritis (MCP, PIP, wrists; spares DIP), morning stiffness >1 hour, RF/anti-CCP positive.'],
            ['Osteoarthritis', 'Asymmetrical weight-bearing joints (knees, hips, DIP/PIP), brief morning stiffness <30 min, bony crepitus, no systemic features.'],
            ['Systemic Lupus Erythematosus', 'Non-erosive polyarthritis, malar rash, photosensitivity, oral ulcers, ANA/anti-dsDNA positive.'],
            ['Gouty Arthritis', 'Acute monoarticular 1st MTP (podagra), hyperuricemia, negatively birefringent MSU crystals.'],
            ['Psoriatic Arthritis', 'Asymmetrical oligoarthritis/DIP involvement, dactylitis ("sausage digits"), psoriatic plaques, nail pitting, RF negative.'],
          ],
        },
      },
      {
        heading: 'Investigations',
        bullets: [
          'Serology: Rheumatoid Factor (RF), Anti-CCP antibody (highly specific >95%), ANA (to rule out SLE).',
          'Inflammatory markers: Elevated ESR and CRP; CBC shows normocytic normochromic anemia of chronic disease.',
          'Imaging: X-ray hands/wrists (periarticular osteopenia, uniform joint space narrowing, marginal erosions, ulnar deviation); Musculoskeletal USG / MRI for early synovitis.',
          'Synovial fluid analysis: Turbid inflammatory fluid (WBC 5,000–50,000/mm³, neutrophil predominance).',
        ],
      },
      {
        heading: 'General & Homoeopathic Management',
        bullets: [
          'General: Rest during acute flares, gentle range-of-motion physiotherapy, warm compresses, joint protection splints, anti-inflammatory omega-3 rich diet, weight control.',
          'Conventional overview: NSAIDs/short-course steroids for flare control; DMARDs (Methotrexate) to halt joint destruction.',
          'Homoeopathic Remedies: Rhus tox (pain & stiffness worse first motion & damp cold, better continued motion & warmth), Bryonia (hot swollen joints worse slightest motion, better rest & pressure), Caulophyllum (small joints of hands/feet, flying erratic pains in women), Pulsatilla (wandering pains worse warmth, better cold air), Kalmia/Ledum/Actaea spicata (small wrist/finger joints).',
        ],
      },
    ],
  },

  pm_case_25f_migraine: {
    title: 'Clinical Case: 25-Year-Old Female with Headache, Nausea, Vomiting, Photophobia & Phonophobia (Migraine)',
    definition:
      'Provisional Diagnosis: Migraine (Classic Migraine with aura / Common Migraine without aura) — an episodic neurovascular headache disorder characterized by unilateral pulsating headache lasting 4–72 hours, accompanied by nausea, vomiting, photophobia, and phonophobia.',
    sections: [
      {
        heading: 'Differential Diagnosis',
        table: {
          headers: ['Headache Type', 'Key Distinguishing Features'],
          rows: [
            ['Migraine', 'Unilateral throbbing/pulsating pain, moderate-severe, nausea/vomiting, photophobia & phonophobia, aggravated by routine physical activity.'],
            ['Tension-Type Headache', 'Bilateral band-like pressing tightness, mild-moderate, no vomiting or severe photophobia.'],
            ['Cluster Headache', 'Excruciating unilateral periorbital pain lasting 15–180 min with ipsilateral lacrimation, rhinorrhea, Horner syndrome; predominantly males.'],
            ['Subarachnoid Hemorrhage', 'Sudden "thunderclap" worst headache of life, neck stiffness, altered consciousness.'],
            ['Raised ICP / Brain Tumor', 'Progressive early morning headache worse coughing/straining, papilledema, focal neurological deficits.'],
            ['Sinusitis / Refractive Error', 'Frontal/maxillary heaviness worse bending forward; nasal discharge or eye strain.'],
          ],
        },
      },
      {
        heading: 'Investigations (To Exclude Secondary Causes)',
        bullets: [
          'Primarily a clinical diagnosis (ICHD-3 criteria).',
          'Fundoscopy (exclude papilledema), BP measurement, complete neurological & ophthalmic exam.',
          'CT/MRI Brain only if "red flag" features exist (sudden onset, fever, focal deficit, onset >50 yrs, progressive worsening).',
        ],
      },
      {
        heading: 'Management & Homoeopathic Therapeutics',
        bullets: [
          'General: Identify and avoid triggers (fasting, sleep deprivation, stress, bright glare, aged cheese, chocolate, caffeine withdrawal); rest in a dark, quiet room with cold forehead compress.',
          'Homoeopathic Remedies: Sanguinaria canadensis (right-sided periodic sun headache from occiput to right eye, better sleep & vomiting), Spigelia (left-sided neuralgic pain over left eye, follows sun), Iris versicolor (Sunday/weekly migraine with visual blur & sour bilious vomiting), Natrum muriaticum (hammering headache in schoolgirls/women from sun/grief, better dark room), Belladonna (throbbing congestive headache worse light, noise, jar), Glonoine (bursting sun-stroke headache).',
        ],
      },
    ],
  },

  pm_case_50m_crf: {
    title: 'Clinical Case: 50-Year-Old Male with Weakness, Weight Loss, Anemia, Oliguria & Edema (Chronic Renal Failure / CKD)',
    definition:
      'Provisional Diagnosis: Chronic Kidney Disease (CKD) / Chronic Renal Failure (CRF) — irreversible, progressive decline in glomerular filtration rate (eGFR <60 mL/min/1.73m² for ≥3 months) leading to azotemia, fluid retention (edema, oliguria), renal anemia (decreased erythropoietin), and uremic syndrome.',
    sections: [
      {
        heading: 'Differential Diagnosis',
        bullets: [
          'Chronic Kidney Disease (Diabetic nephropathy, Hypertensive nephrosclerosis, Chronic glomerulonephritis).',
          'Acute Kidney Injury (AKI) — acute onset, normal-sized kidneys on USG, absence of renal osteodystrophy.',
          'Nephrotic Syndrome — massive proteinuria (>3.5 g/day), hypoalbuminemia, hyperlipidemia, anasarca.',
          'Congestive Heart Failure — orthopnea, raised JVP, basal crepitations, hepatomegaly.',
          'Cirrhosis of Liver — ascites, jaundice, spider nevi, splenomegaly.',
        ],
      },
      {
        heading: 'Investigations',
        bullets: [
          'Renal Function Tests: Markedly elevated serum urea, serum creatinine, uric acid; reduced eGFR.',
          'Urine Routine & Microscopy: Proteinuria, broad waxy casts (diagnostic of CRF), fixed low specific gravity (isosthenuria ~1.010).',
          'Hematology & Biochemistry: Normocytic normochromic anemia, hyperkalemia, metabolic acidosis (low HCO3-), hypocalcemia, hyperphosphatemia, elevated PTH.',
          'USG KUB: Bilaterally small, contracted, echogenic kidneys with loss of corticomedullary differentiation (confirms chronicity; normal/enlarged in diabetic nephropathy, amyloidosis, ADPKD).',
        ],
      },
      {
        heading: 'General & Homoeopathic Management',
        bullets: [
          'General: Strict BP control (<130/80 mmHg) & glycemic control; restricted protein (0.6–0.8 g/kg/day), low sodium, low potassium, low phosphate diet; fluid intake = previous day urine output + 500 mL; avoid nephrotoxic NSAIDs/aminoglycosides; erythropoietin/iron for anemia; renal replacement therapy (hemodialysis / transplant) in ESRD (Stage 5).',
          'Homoeopathic Therapeutics: Apis mellifica (puffy waxy edema, oliguria, thirstless, stinging pains), Arsenicum album (anasarca, extreme restlessness, pale waxy skin, dyspnea worse midnight), Serum anguillae (eel serum — acute/chronic renal failure with oliguria & albuminuria), Terebinthina (smoky hematuria, burning urine), Solidago virgaurea / Lycopodium / Phosphorus / Plumbum met (chronic interstitial nephritis & contracted kidney).',
        ],
      },
    ],
  },

  pm_case_50m_osteoarthritis: {
    title: 'Clinical Case: 50-Year-Old Male with Progressive Joint Pain, Stiffness, Audible Grating & No Constitutional Symptoms (Osteoarthritis)',
    definition:
      'Provisional Diagnosis: Osteoarthritis (OA / Degenerative Joint Disease) — a chronic, non-inflammatory degenerative disorder of articular cartilage with subchondral bone sclerosis, osteophyte formation, and coarse crepitus ("scrunching and grating"), characteristically lacking systemic or constitutional symptoms.',
    sections: [
      {
        heading: 'Differential Diagnosis',
        table: {
          headers: ['Feature', 'Osteoarthritis', 'Rheumatoid Arthritis', 'Gout'],
          rows: [
            ['Constitutional symptoms', 'Absent', 'Present (fever, fatigue, weight loss)', 'Mild fever in acute flare'],
            ['Morning stiffness', 'Brief (<30 minutes)', 'Prolonged (>1 hour)', 'Variable'],
            ['Joints affected', 'Knees, hips, spine, DIP (Heberden), PIP (Bouchard)', 'Symmetrical MCP, PIP, wrists (spares DIP)', '1st MTP (podagra), ankle, knee'],
            ['Crepitus', 'Coarse bony grating/scrunching', 'Fine/absent', 'Absent'],
            ['ESR / RF', 'Normal / Negative', 'Markedly elevated / Positive', 'Elevated uric acid'],
          ],
        },
      },
      {
        heading: 'Investigations',
        bullets: [
          'Plain X-ray of affected joints (Diagnostic): Asymmetric joint space narrowing, subchondral sclerosis, subchondral cysts, and marginal osteophytes.',
          'Blood tests: CBC, ESR, CRP, RF, Anti-CCP, and Serum Uric Acid (all normal — done to exclude inflammatory/crystal arthropathies).',
        ],
      },
      {
        heading: 'Management & Homoeopathic Treatment',
        bullets: [
          'General: Weight reduction (crucial for knee/hip OA), quadriceps strengthening & low-impact physiotherapy, heat/cold packs, walking aids/knee braces, avoid squatting/prolonged stair climbing.',
          'Homoeopathic Remedies: Rhus tox (stiffness & pain worse first movement & damp weather, better warmth & continued motion), Bryonia (stitching pain worse slightest motion, better rest & pressure), Calcarea fluorica (bony osteophytes, nodosities, joint cracking), Ruta graveolens (periosteal & cartilage soreness), Causticum (deformity, contractures, stiffness better warmth), Kali carb / Natrum sulph.',
        ],
      },
    ],
  },

  pm_case_45m_renal_colic: {
    title: 'Clinical Case: 45-Year-Old Male with Loin-to-Groin Lancinating Pain, Retracted Testis, Frequency, Vomiting & Sweating (Renal / Ureteric Colic)',
    definition:
      'Provisional Diagnosis: Acute Renal / Ureteric Colic due to Nephrolithiasis / Urolithiasis — classic "loin-to-groin" colicky pain radiating to the ipsilateral testis with cremasteric reflex (retracted testis), lower urinary tract irritation, and autonomic vomiting/diaphoresis.',
    sections: [
      {
        heading: 'Differential Diagnosis',
        bullets: [
          'Ureteric / Renal Calculus (most likely — classic loin-to-testis radiation).',
          'Acute Pyelonephritis (high fever with chills, loin tenderness, pyuria).',
          'Testicular Torsion (acute severe scrotal pain, high-riding testis, absent cremasteric reflex — surgical emergency).',
          'Acute Appendicitis (retrocecal right-sided pain, fever, RIF guarding).',
          'Ruptured Abdominal Aortic Aneurysm (older male, hypotension, pulsatile mass).',
          'Biliary Colic / Intestinal Obstruction.',
        ],
      },
      {
        heading: 'Investigations',
        bullets: [
          'Urine Routine & Microscopy: Microscopic/gross hematuria (90%), crystals (calcium oxalate, uric acid, triple phosphate), pus cells if infected.',
          'USG KUB: First-line non-invasive test for hydronephrosis and renal/proximal/vesicoureteric stones.',
          'Non-Contrast CT KUB (NCCT): Gold standard (>98% sensitivity) — detects even radiolucent uric acid stones, exact size & site.',
          'X-ray KUB: Detects radiopaque calcium oxalate/phosphate stones (80–90%).',
          'Blood tests: RFT (urea/creatinine), serum calcium, uric acid, electrolytes, CBC.',
        ],
      },
      {
        heading: 'Management & Homoeopathic Therapeutics',
        bullets: [
          'General: Liberal oral/IV hydration (3–4 L/day), warm local fomentation, dietary modification (low oxalate/salt, adequate citrate, limit purines); stones >6–8 mm or obstructive urosepsis require urological intervention (ESWL, URS, PCNL).',
          'Homoeopathic Remedies: Berberis vulgaris (radiating stitching pains from left kidney along ureter to bladder/testis, bubbling sensation), Lycopodium (right-sided renal colic, red sandy sediment, worse 4–8 PM), Sarsaparilla (severe pain at conclusion of urination, white sand), Ocimum canum (right-sided colic with violent vomiting, brick-dust sediment), Cantharis (intense burning/cutting before, during, after urination), Pareira brava (pain shooting down thighs, must get on knees to urinate).',
        ],
      },
    ],
  },

  pm_rheumatic_fever: {
    title: 'Acute Rheumatic Fever & Modified Jones Criteria',
    definition:
      'Acute Rheumatic Fever (ARF) is a multisystem, non-suppurative, autoimmune inflammatory sequela occurring 2–4 weeks after Group A Beta-Hemolytic Streptococcal (GABHS / Streptococcus pyogenes) pharyngitis, primarily affecting children aged 5–15 years.',
    sections: [
      {
        heading: 'Etiopathogenesis',
        bullets: [
          'Molecular Mimicry: Antibodies generated against Streptococcal M-protein cross-react with host cardiac myosin, valvular endothelium, synovial tissue, basal ganglia, and skin.',
          'Pathognomonic cardiac lesion: Aschoff bodies (granulomatous nodules with Anitschkow caterpillar cells in myocardium) and verrucous endocarditis on mitral/aortic valves.',
        ],
      },
      {
        heading: 'Clinical Features & Revised Jones Criteria (Diagnosis)',
        table: {
          headers: ['Major Criteria ("JONES")', 'Minor Criteria', 'Essential Evidence of Preceding GABHS'],
          rows: [
            ['J — Joints: Migratory polyarthritis (fleeting, large joints, non-deforming)', 'Arthralgia (polyarthralgia in high-risk populations)', 'Elevated ASO titer (>200 Todd units) or Anti-DNase B'],
            ['O — Carditis (pancarditis: pericardial rub, mitral/aortic murmur, cardiomegaly, CHF)', 'Fever (≥38.5°C / ≥38°C in high-risk)', 'Positive throat swab culture for GABHS'],
            ['N — Subcutaneous Nodules (painless, over bony prominences/extensor tendons)', 'Elevated acute-phase reactants (ESR ≥60 mm/hr, CRP ≥3 mg/dL)', 'Positive Rapid Streptococcal Antigen Test'],
            ['E — Erythema Marginatum (pink serpiginous rings with central clearing on trunk)', 'Prolonged PR interval on ECG', 'Diagnosis: 2 Major OR 1 Major + 2 Minor + Evidence of GABHS'],
            ['S — Sydenham Chorea (St. Vitus dance: involuntary purposeless movements, emotional lability)', '—', '—'],
          ],
        },
      },
      {
        heading: 'Investigations & Complications',
        bullets: [
          'Investigations: Throat swab, ASO titer, CBC (leukocytosis), ESR, CRP, ECG (prolonged PR interval), Chest X-ray (cardiomegaly), 2D Echocardiography (valvular regurgitation/subclinical carditis).',
          'Complications: Chronic Rheumatic Heart Disease (Mitral Stenosis — commonest, Mitral Regurgitation, Aortic valve disease), Congestive Heart Failure, Infective Endocarditis, Atrial Fibrillation & thromboembolism.',
        ],
      },
      {
        heading: 'Management & Homoeopathic Treatment',
        bullets: [
          'General: Bed rest (strict if carditis present), eradicate GABHS (Benzathine Penicillin G IM or oral Penicillin V/Azithromycin), Aspirin/NSAIDs for arthritis, Corticosteroids for severe carditis, long-term secondary prophylaxis (IM Benzathine Penicillin every 3–4 weeks).',
          'Homoeopathic Remedies: Kalmia latifolia (wandering joint pains shifting to heart, slow pulse), Spigelia (violent palpitations & stabbing precordial pain in rheumatic carditis), Bryonia / Rhus tox / Pulsatilla (migratory polyarthritis), Agaricus / Mygale (Sydenham chorea), Cactus grandiflorus.',
        ],
      },
    ],
  },

  pm_psoriasis: {
    title: 'Psoriasis — Pathogenesis, Miasmatic Diagnosis, Clinical Features & Homoeopathic Treatment',
    definition:
      'Psoriasis is a chronic, non-contagious, immune-mediated papulosquamous skin disorder characterized by sharply demarcated erythematous plaques covered with silvery-white micaceous scales, due to accelerated epidermal cell turnover (3–4 days instead of 28 days).',
    sections: [
      {
        heading: 'Etiology & Pathogenesis',
        bullets: [
          'Genetic predisposition (HLA-Cw6) + T-cell (Th1/Th17, IL-17, IL-23, TNF-α) mediated keratinocyte hyperproliferation.',
          'Triggers: Trauma (Koebner isomorphic phenomenon), streptococcal throat infection (guttate psoriasis), mental stress, winter climate, drugs (beta-blockers, lithium, antimalarials, steroid withdrawal).',
          'Histopathology: Parakeratosis, acanthosis, elongated club-shaped rete ridges, thinning of suprapapillary plates, and Munro microabscesses (neutrophil collections in stratum corneum).',
        ],
      },
      {
        heading: 'Clinical Features & Characteristic Signs',
        bullets: [
          'Distribution: Symmetrical over extensor surfaces (elbows, knees), scalp, lumbosacral region; inverse/flexural psoriasis presents as smooth, glistening, erythematous plaques in inframammary, axillary, and groin folds (classic 46F case!).',
          'Auspitz Sign: Pinpoint bleeding upon scraping off the silvery scales.',
          'Candle-grease Sign: Wax-like scaling on gentle grattage.',
          'Nail Changes: Thimble-like nail pitting, onycholysis (separation of nail plate), subungual hyperkeratosis, oil-drop sign.',
          'Clinical Variants: Plaque psoriasis (vulgaris — 85%), Guttate, Flexural/Inverse, Pustular, Erythrodermic, Psoriatic Arthritis.',
        ],
      },
      {
        heading: 'Miasmatic Diagnosis & Differential Diagnosis',
        bullets: [
          'Miasmatic Background: Predominantly Psoric-Sycotic (trimiasmatic in chronic/arthropathic/pustular forms). Dry scaling and itching = Psora; epidermal hyperplasia/infiltration/thickening/arthritis = Sycosis; deep fissuring, bleeding, ulceration & nail destruction = Syphilis.',
          'Differential Diagnosis: Seborrheic dermatitis, Tinea corporis/cruris, Candidal intertrigo (for flexural plaques), Lichen planus, Secondary syphilis, Eczema.',
        ],
      },
      {
        heading: 'Prognosis, General Management & Homoeopathic Therapeutics',
        bullets: [
          'Prognosis: Chronic with remissions and relapses; non-fatal except erythrodermic/generalized pustular forms.',
          'General: Emollients (coconut oil/petrolatum), avoid scratching (Koebner), stress management, sunlight exposure, avoid alcohol/smoking & steroid abuse.',
          'Homoeopathic Remedies: Arsenicum album (dry, rough, papery bran-like scales, intense burning worse cold, better warmth), Arsenicum iodatum (large scales leaving raw exudating base), Graphites (thick cracks, sticky honey-like oozing in flexural folds), Petroleum (deep bleeding cracks worse winter), Kali arsenicosum (intolerable itching worse warmth/undressing), Sulphur / Psorinum (intercurrent/anti-psoric), Sepia / Thuja (nail pitting & sycotic background).',
        ],
      },
    ],
  },

  pm_schizophrenia: {
    title: 'Schizophrenia — Etiology, Miasmatic Background, Psychopathology & Management',
    definition:
      'Schizophrenia is a severe, chronic psychotic disorder characterized by fundamental distortions of thinking, perception (hallucinations, delusions), disorganized speech/behavior, and blunted or inappropriate affect, lasting ≥6 months (at least 1 month of active-phase symptoms) in clear consciousness.',
    sections: [
      {
        heading: 'Etiology & Miasmatic Background',
        bullets: [
          'Etiology: Multifactorial — genetic predisposition (45–50% in monozygotic twins), Dopamine hypothesis (mesolimbic hyperactivity → positive symptoms; mesocortical hypoactivity → negative symptoms), glutamate/serotonin dysregulation, prenatal viral/obstetric insult, psychosocial stressors & cannabis abuse.',
          'Miasmatic Background: Complex Trimiasmatic disorder — functional anxiety/suspicion (Psora), fixed delusions/obsessive suspicion/paranoia (Sycosis), and progressive cognitive deterioration, self-harm, catatonia & personality disintegration (Syphilis).',
        ],
      },
      {
        heading: 'Psychopathology (Positive, Negative & Schneider First-Rank Symptoms)',
        table: {
          headers: ['Symptom Domain', 'Clinical Manifestations'],
          rows: [
            ['Positive Symptoms', 'Delusions (persecutory, grandiose, reference), Hallucinations (auditory — running commentary, 3rd person voices), formal thought disorder, bizarre behavior.'],
            ['Negative Symptoms (4 As of Bleuler)', 'Affective flattening, Alogia (poverty of speech), Avolition (apathy), Anhedonia, Autism/social withdrawal, Ambivalence.'],
            ['Schneider First-Rank Symptoms', 'Audible thoughts, voices arguing/commenting, thought withdrawal/insertion/broadcasting, made feelings/impulses/acts, delusional perception.'],
            ['Clinical Subtypes', 'Paranoid (commonest, best prognosis), Hebephrenic/Disorganized (silly affect, early onset), Catatonic (stupor, waxy flexibility, echolalia/echopraxia), Residual, Simple.'],
          ],
        },
      },
      {
        heading: 'Management & Homoeopathic Therapeutics',
        bullets: [
          'General: Empathetic psychiatric evaluation, ensure safety (suicide/violence risk), family psychoeducation, cognitive-behavioral & occupational rehabilitation; antipsychotic medication oversight in acute psychotic episodes.',
          'Homoeopathic Remedies: Hyoscyamus (suspicious, jealous, lascivious mania, muttering, talks to imaginary persons), Stramonium (intense terror, violent delirium, hallucinations of ghosts/animals, worse dark), Anacardium orientale (dual will — angel on one shoulder, devil on other; auditory hallucinations, cursing), Lachesis (paranoid jealousy, extreme loquacity), Aurum met / Syphilinum (suicidal melancholia), Natrum mur / Ignatia / Kali phos / Thuja (fixed delusions).',
        ],
      },
    ],
  },

  pm_infantile_convulsions: {
    title: 'Infantile / Neonatal Convulsions — Definition, Causes, Clinical Features & Management',
    definition:
      'Infantile convulsions are sudden, paroxysmal, involuntary episodes of abnormal motor activity (tonic, clonic, myoclonic, or subtle twitching) with or without loss of consciousness, resulting from excessive synchronous electrical discharge of cortical neurons in infants and young children.',
    sections: [
      {
        heading: 'Causes of Infantile & Neonatal Convulsions',
        table: {
          headers: ['Category', 'Common Causes'],
          rows: [
            ['Febrile (Commonest 6m–5y)', 'Simple or complex febrile seizures triggered by rapid rise in temperature (URTI, otitis media, gastroenteritis).'],
            ['Metabolic / Electrolyte', 'Hypoglycemia, Hypocalcemia (tetany/rickets), Hypomagnesemia, Hyponatremia/Hypernatremia, Pyridoxine (B6) deficiency.'],
            ['Perinatal / Structural', 'Hypoxic-ischemic encephalopathy (birth asphyxia), intracranial hemorrhage, congenital brain malformations.'],
            ['CNS Infections', 'Bacterial/Tubercular meningitis, Viral encephalitis, Cerebral malaria, Brain abscess, Tetanus neonatorum.'],
            ['Others', 'Idiopathic epilepsy (West syndrome / infantile spasms), Inborn errors of metabolism, Toxin/drug withdrawal.'],
          ],
        },
      },
      {
        heading: 'Clinical Features',
        bullets: [
          'Neonatal seizures are often subtle: lip smacking, eye blinking/staring, cycling/pedaling movements, apneic spells.',
          'Generalized tonic-clonic: Sudden cry, rolling up of eyeballs, tonic stiffening followed by rhythmic clonic jerking, frothing, cyanosis, urinary incontinence, post-ictal drowsiness.',
          'Infantile spasms (West syndrome): Sudden flexor "salaam" attacks with hypsarrhythmia on EEG.',
        ],
      },
      {
        heading: 'Emergency & General Management',
        bullets: [
          'Airway, Breathing, Circulation (ABC): Place infant in left lateral recovery position, loosen clothing, clear secretions, give O2, never force objects into mouth.',
          'Check bedside blood glucose immediately; treat hypoglycemia/hypocalcemia; tepid sponging for fever; IV/rectal Diazepam or Midazolam/Lorazepam if seizure persists >5 min.',
          'Investigations: Blood glucose, serum Ca2+/Mg2+/Na+, CBC, CRP, Lumbar Puncture (if meningitis suspected), EEG, Cranial USG/MRI.',
        ],
      },
      {
        heading: 'Five Homoeopathic Medicines with Keynote Indications',
        bullets: [
          'Belladonna: Sudden violent febrile convulsions with flushed red hot face, dilated pupils, throbbing carotids, starting in sleep, hot head with cold extremities.',
          'Cicuta virosa: Violent opisthotonos (head bent backward), frightful facial contortions, staring eyes, convulsions after head injury or worms.',
          'Cuprum metallicum: Clonic spasms beginning in fingers and toes with tightly clenched thumbs inside palms, cyanotic face, shrill cry.',
          'Chamomilla: Convulsions during dentition or after anger/fright in mother; one cheek red and hot, the other pale and cold; extreme irritability.',
          'Aethusa cynapium: Convulsions in infants with milk intolerance (forceful vomiting of curds), eyeballs turned downward, clenched thumbs, locked jaw, great prostration.',
        ],
      },
    ],
  },

  pm_psgn_glomerulonephritis: {
    title: 'Acute Post-Streptococcal Glomerulonephritis (PSGN)',
    definition:
      'Acute Post-Streptococcal Glomerulonephritis (PSGN) is an immune-complex-mediated acute nephritic syndrome occurring 1–3 weeks after Group A Beta-Hemolytic Streptococcal (GABHS) pharyngitis or 3–6 weeks after streptococcal skin infection (impetigo), predominantly affecting children aged 5–12 years.',
    sections: [
      {
        heading: 'Etiopathogenesis',
        bullets: [
          'Nephritogenic strains of GABHS (types 12, 4, 1, 49) trigger circulating immune complex (IgG + C3) deposition along the subepithelial surface of glomerular basement membrane ("subepithelial humps" on EM).',
          'Complement activation causes diffuse proliferative endocapillary glomerulonephritis → reduced GFR → salt & water retention, oliguria, hypertension, and hematuria.',
        ],
      },
      {
        heading: 'Clinical Features (Acute Nephritic Triad)',
        bullets: [
          'Hematuria: Gross smoky, cola-colored, or tea-colored urine (painless).',
          'Edema: Periorbital puffiness (worse in morning) progressing to mild pedal edema.',
          'Hypertension: Mild to moderate (can rarely cause hypertensive encephalopathy with headache/seizures).',
          'Oliguria, mild flank discomfort, anorexia, low-grade fever.',
        ],
      },
      {
        heading: 'Investigations',
        bullets: [
          'Urine R/M: Dysmorphic RBCs, RBC casts (pathognomonic of glomerular bleeding), mild-to-moderate proteinuria (<2 g/day).',
          'Serology: Elevated ASO titer (after pharyngitis) or Anti-DNase B (after pyoderma); transiently LOW serum C3 complement (normalizes within 6–8 weeks).',
          'Blood: Mildly elevated urea/creatinine, mild dilutional anemia, hyperkalemia if oliguric.',
        ],
      },
      {
        heading: 'Management & Homoeopathic Treatment',
        bullets: [
          'General: Bed rest during acute hypertensive/edematous phase, strict salt & fluid restriction, daily weight & BP chart, loop diuretics/antihypertensives if severe; 95% children recover completely.',
          'Homoeopathic Remedies: Apis mellifica (puffy bags under eyes, oliguria, stinging pain, thirstless, worse heat), Terebinthina (smoky, dark, coffee-ground hematuria, dull kidney ache), Cantharis (violent burning & strangury with bloody urine), Arsenicum album (anasarca, restlessness, dyspnea, thirst for sips), Mercurius corrosivus / Phosphorus.',
        ],
      },
    ],
  },

  pm_trigeminal_neuralgia: {
    title: 'Trigeminal Neuralgia (Tic Douloureux)',
    definition:
      'Trigeminal Neuralgia (Tic Douloureux) is a chronic neuropathic facial pain disorder characterized by recurrent, brief (seconds to 2 minutes), unilateral, excruciating electric-shock-like paroxysms of pain strictly confined to one or more divisions of the 5th Cranial (Trigeminal) nerve — most commonly Maxillary (V2) and Mandibular (V3).',
    sections: [
      {
        heading: 'Etiology & Miasmatic Approach',
        bullets: [
          'Classical (80–90%): Neurovascular compression of trigeminal nerve root entry zone (usually by superior cerebellar artery) causing focal demyelination.',
          'Secondary: Multiple sclerosis (suspect in young adults or bilateral TN), cerebellopontine angle tumor (acoustic neuroma, meningioma), aneurysm.',
          'Miasmatic Approach: Psoric hypersensitivity of nerve endings + Sycotic focal compression/inflammation + Syphilitic demyelination and destructive lancinating neuralgic agony.',
        ],
      },
      {
        heading: 'Clinical Features, Trigger Zones & Complications',
        bullets: [
          'Sudden, lancinating, stabbing, electric-shock pain lasting seconds, causing facial grimacing ("tic").',
          'Trigger Zones: Light touch around nasolabial fold, lip, gum, or cheek; triggered by chewing, shaving, brushing teeth, talking, or cold breeze.',
          'Pain-free refractory intervals between paroxysms; no objective sensory deficit in classical TN.',
          'Complications: Weight loss/dehydration (fear of eating), severe depression/suicidal ideation, poor oral hygiene.',
          'Prognosis: Chronic with remissions and relapses; responds well to individualized therapy or microvascular decompression.',
        ],
      },
      {
        heading: 'Differential Diagnosis: Trigeminal Neuralgia vs Migraine',
        table: {
          headers: ['Feature', 'Trigeminal Neuralgia', 'Migraine'],
          rows: [
            ['Age & Onset', 'Usually >50 years', 'Young adults (15–40 years), F>M'],
            ['Pain Character', 'Electric-shock, sharp stabbing, lancinating', 'Throbbing, pulsating, dull-to-severe'],
            ['Duration', 'Seconds to <2 minutes per paroxysm', '4 to 72 hours continuously'],
            ['Distribution', 'Strictly V2/V3 facial dermatome', 'Hemicranial (frontal/temporal/orbital)'],
            ['Trigger Zones', 'Cutaneous touch, chewing, talking, breeze', 'Stress, fasting, glare, sleep loss (no touch trigger)'],
            ['Associated Symptoms', 'Facial wincing; no nausea/photophobia', 'Nausea, vomiting, photophobia, phonophobia, aura'],
          ],
        },
      },
      {
        heading: 'Homoeopathic Management',
        bullets: [
          'Spigelia: Left-sided violent tearing/burning neuralgia, worse touch, motion, noise, and cold damp.',
          'Magnesia phosphorica: Right-sided lightning-like shooting pains, markedly relieved by warmth and firm pressure.',
          'Verbascum: Left-sided crushing pain as if squeezed in tongs, worse draft of air and talking.',
          'Mezereum / Plantago / Kalmia / Belladonna / Arsenicum album (hot needles, better heat).',
        ],
      },
    ],
  },

  pm_role_in_homoeopathy: {
    title: 'Practice of Medicine — Meaning & Role in the Holistic Concept of Disease and Cure in Homoeopathy',
    definition:
      'Practice of Medicine is the clinical science and art of diagnosing, understanding the natural history, investigating, prognosticating, and managing human diseases. In Homoeopathy, it provides the indispensable clinical foundation upon which individualized holistic prescribing is built (Organon §3–§5).',
    sections: [
      {
        heading: 'Role in Holistic Concept of Disease',
        bullets: [
          'Knowledge of Disease (§3): Enables the physician to recognize what is truly "to be cured in diseases" by distinguishing common diagnostic symptoms (pathognomonic) from uncommon, peculiar, characteristic symptoms (§153) needed for remedy selection.',
          'Clinical & Miasmatic Correlation: Links objective pathology (inflammation, fibrosis, ulceration, degeneration) with dynamic miasmatic understanding (Psora, Sycosis, Syphilis) and constitutional susceptibility.',
          'Identification of Maintaining Causes (§5, §7): Detects lifestyle, dietary, occupational, or organic obstacles to cure (causa occasionalis) that must be removed alongside remedy administration.',
        ],
      },
      {
        heading: 'Role in Prognosis, Scope & Safe Clinical Management',
        bullets: [
          'Curable vs Incurable Assessment: Distinguishes reversible functional/early structural states from advanced irreversible pathology, guiding whether to aim for complete cure or gentle homoeopathic palliation.',
          'Scope & Limitations: Identifies medical and surgical emergencies (acute MI, diabetic ketoacidosis, obstructed hernia, tension pneumothorax) requiring urgent hospital/surgical intervention.',
          'Auxiliary & Hygienic Management (§259–§263): Guides evidence-based dietetics, hydration, physiotherapy, isolation in infectious diseases, and preventive counseling.',
          'Objective Follow-up & Potency Selection: Laboratory/imaging markers and physical examination validate true cure (Hering’s Law) versus mere symptom suppression, and guide safe potency selection in high-pathology cases.',
        ],
      },
    ],
    conclusion:
      'A master homoeopath must first be a sound clinician: Practice of Medicine sharpens diagnostic accuracy and patient safety, while Homoeopathic Philosophy individualizes the sick person for true holistic cure.',
  },

  pm_tubercular_meningitis: {
    title: 'Tubercular Meningitis (TBM) & Meningitis Overview',
    definition:
      'Tubercular Meningitis is a subacute-to-chronic granulomatous infection of the meninges (pia and arachnoid) caused by Mycobacterium tuberculosis, characterized by thick gelatinous exudates at the base of the brain.',
    sections: [
      {
        heading: 'Etiology & Pathology',
        bullets: [
          'Hematogenous spread from a primary pulmonary or extrapulmonary focus forms a subpial/subependymal tubercle ("Rich focus"), which ruptures into the subarachnoid space.',
          'Pathology: Thick basal meningeal exudate entrapping cranial nerves (CN III, IV, VI, VII), obliterative endarteritis (leading to basal ganglia/internal capsule strokes), and obstruction of CSF flow causing communicating/non-communicating hydrocephalus.',
        ],
      },
      {
        heading: 'Clinical Features (3 Stages — MRC Staging)',
        bullets: [
          'Stage I (Prodromal — 1–2 weeks): Low-grade evening fever, malaise, irritability, apathy, headache, vomiting, weight loss; conscious without focal deficit.',
          'Stage II (Meningitic): Severe headache, projectile vomiting, neck rigidity, positive Kernig’s & Brudzinski’s signs, cranial nerve palsies (diplopia, ptosis, squint, facial palsy), drowsiness/confusion.',
          'Stage III (Paralytic/Coma): Deep stupor/coma, decerebrate rigidity, hemiplegia, seizures, irregular respiration, papilledema, fatal brainstem herniation if untreated.',
        ],
      },
      {
        heading: 'Investigations (CSF & Neuroimaging)',
        table: {
          headers: ['CSF Parameter', 'Tubercular Meningitis', 'Bacterial (Pyogenic) Meningitis', 'Viral Meningitis'],
          rows: [
            ['Appearance', 'Clear / opalescent; cobweb coagulum on standing', 'Turbid / purulent', 'Clear'],
            ['Cells', '50–500/µL (Lymphocytes predominate)', '>1,000/µL (Neutrophils predominate)', '10–300/µL (Lymphocytes)'],
            ['Protein', 'Markedly elevated (100–500 mg/dL)', 'Markedly elevated (>100 mg/dL)', 'Normal or mildly raised'],
            ['Glucose', 'Markedly reduced (<40% of blood glucose)', 'Very low (<40 mg/dL)', 'Normal'],
            ['Specific Test', 'AFB smear, CBNAAT/GeneXpert, ADA (>10 U/L)', 'Gram stain, bacterial culture', 'Viral PCR'],
          ],
        },
      },
      {
        heading: 'Treatment & Homoeopathic Support',
        bullets: [
          'Standard Urgent Treatment: Prompt Anti-Tubercular Therapy (ATT — 2HRZE + 7–10HR) + Adjunctive Corticosteroids (Dexamethasone/Prednisolone) to reduce basal exudates and mortality; Mannitol/VP shunt for hydrocephalus.',
          'Homoeopathic Therapeutics (Adjuvant/Constitutional): Apis mellifica (shrill cri encephalique, boring head into pillow, stupor, scant urine), Helleborus niger (sensorial depression, rolling head, chewing motion of jaw, dilated insensitive pupils), Bryonia / Belladonna / Zincum met / Tuberculinum / Bacillinum (constitutional follow-up).',
        ],
      },
    ],
  },

  pm_myocardial_infarction: {
    title: 'Myocardial Infarction (MI) — Etiology, Clinical Features, Investigations & Management',
    definition:
      'Myocardial Infarction is irreversible ischemic necrosis of a region of myocardium resulting from sudden occlusion of a coronary artery, usually due to rupture of an atherosclerotic plaque with superimposed thrombosis.',
    sections: [
      {
        heading: 'Etiology & Risk Factors',
        bullets: [
          'Modifiable: Smoking, Hypertension, Diabetes mellitus, Dyslipidemia (high LDL, low HDL), central obesity, sedentary lifestyle, psychosocial stress.',
          'Non-modifiable: Age (>45M, >55F), male sex, family history of premature CAD.',
          'Non-atherosclerotic causes: Coronary vasospasm (Prinzmetal), coronary embolism, vasculitis, cocaine abuse.',
        ],
      },
      {
        heading: 'Clinical Features',
        bullets: [
          'Severe, crushing, squeezing retrosternal chest pain lasting >30 minutes, unrelieved by rest or nitroglycerin; radiates to left shoulder, medial aspect of left arm, neck, jaw, or epigastrium.',
          'Associated autonomic symptoms: Profuse cold sweating (diaphoresis), nausea, vomiting, breathlessness, sense of impending doom (angor animi).',
          'Silent MI: Painless presentation common in diabetics and elderly (presents as sudden dyspnea, syncope, or confusion).',
          'Examination: Pallor, cold clammy skin, tachycardia/bradycardia, hypotension, S4 gallop, basal crepitations (LVF).',
        ],
      },
      {
        heading: 'Investigations & Complications',
        bullets: [
          'ECG Evolution: Hyperacute tall T waves → Convex ST-segment elevation (STEMI) → Pathological Q waves + T-wave inversion.',
          'Biomarkers: Troponin I/T (rises 3–4 hrs, peaks 24 hrs, persists 7–14 days — gold standard), CK-MB (useful for re-infarction).',
          '2D Echocardiography (regional wall motion abnormality, ejection fraction), Chest X-ray, Coronary Angiography.',
          'Complications: Arrhythmias (VF — commonest cause of sudden death, VT, AV block), Cardiogenic shock, Acute LVF/pulmonary edema, Ventricular septal/free wall rupture, Papillary muscle rupture, Dressler’s syndrome, LV aneurysm & mural thrombus.',
        ],
      },
      {
        heading: 'Management & Homoeopathic Role',
        bullets: [
          'Emergency CCU care: Aspirin 325 mg + P2Y12 inhibitor, O2 (if hypoxic), Nitrates, IV analgesics, Anticoagulation, Beta-blocker, High-dose Statin; immediate reperfusion via Primary PCI or Fibrinolysis.',
          'Homoeopathic Supportive Remedies (Post-acute & adjunctive): Cactus grandiflorus, Latrodectus mactans, Arnica montana, Digitalis, Crataegus oxyacantha (Q), Naja tripudians, Glonoine.',
        ],
      },
    ],
  },

  pm_nephrotic_syndrome: {
    title: 'Nephrotic Syndrome — Etiology, Pathogenesis, Clinical Features, Complications & Homoeopathic Management',
    definition:
      'Nephrotic Syndrome is a clinical complex defined by four hallmark features: (1) Heavy proteinuria (>3.5 g/24 hrs in adults or >40 mg/m²/hr in children), (2) Hypoalbuminemia (<2.5–3.0 g/dL), (3) Generalized edema (anasarca), and (4) Hyperlipidemia & lipiduria.',
    sections: [
      {
        heading: 'Etiology & Pathogenesis',
        bullets: [
          'Primary Glomerular Diseases: Minimal Change Disease (commonest in children — 85%), Focal Segmental Glomerulosclerosis (FSGS), Membranous Nephropathy (commonest primary in adults), Membranoproliferative GN.',
          'Secondary Causes: Diabetes mellitus (commonest overall in adults), SLE, Amyloidosis, Hepatitis B/C, HIV, Malaria (P. malariae), Drugs (NSAIDs, gold, penicillamine).',
          'Pathogenesis: Injury to glomerular filtration barrier (podocyte foot process effacement & loss of negative charge) → massive albuminuria → fall in plasma oncotic pressure → fluid transudation into interstitium → RAAS activation & sodium/water retention → anasarca.',
        ],
      },
      {
        heading: 'Clinical Features & Investigations',
        bullets: [
          'Insidious onset of periorbital puffiness (worse morning) progressing to pitting pedal edema, ascites, pleural effusion, and scrotal/labial edema; frothy urine; anorexia & fatigue.',
          'Investigations: 24-hour urine protein (>3.5 g) or Urine Protein:Creatinine Ratio (>3.5), Urine microscopy (oval fat bodies, fatty casts), Serum albumin (<2.5 g/dL), Lipid profile (high cholesterol/LDL/TG), RFT, Serum C3/C4, ANA, HBsAg, Renal Biopsy (in adults or steroid-resistant children).',
        ],
      },
      {
        heading: 'Complications & Prognosis',
        bullets: [
          'Complications: Infections (Spontaneous bacterial peritonitis by S. pneumoniae, cellulitis — due to urinary loss of IgG & complement), Hypercoagulability & Thromboembolism (renal vein thrombosis, DVT, PE — loss of Antithrombin III), Acute kidney injury, Accelerated atherosclerosis, Protein malnutrition.',
          'Prognosis: Excellent in pediatric Minimal Change Disease (>90% steroid-responsive); guarded in FSGS, diabetic nephropathy, and amyloidosis.',
        ],
      },
      {
        heading: 'Management & Homoeopathic Therapeutics',
        bullets: [
          'General: Low-salt diet (<2 g/day), normal-to-moderate high-biological-value protein (0.8–1 g/kg/day), fluid restriction during severe edema, daily weight monitoring, diuretics/ACE-inhibitors/steroids as indicated clinically.',
          'Homoeopathic Remedies: Apis mellifica (waxy translucent periorbital edema, thirstless, scant urine, worse heat), Arsenicum album (generalized anasarca, pale waxy skin, nocturnal restlessness, thirst for sips), Apocynum cannabinum (marked dropsy with intense thirst & sinking at stomach), Acetic acid (massive anasarca with intense burning thirst & waxy pallor), Helonias / Mercurius corrosivus / Phosphorus / Serum anguillae.',
        ],
      },
    ],
  },

  pm_herpes_zoster: {
    title: 'Herpes Zoster (Shingles) — Clinical Features & Five Homoeopathic Therapeutic Indications',
    definition:
      'Herpes Zoster (Shingles) is an acute, unilateral, dermatomal vesiculobullous viral eruption caused by reactivation of latent Varicella-Zoster Virus (VZV / HHV-3) dormant in the dorsal root or cranial nerve sensory ganglia.',
    sections: [
      {
        heading: 'Etiology & Clinical Features',
        bullets: [
          'Triggers: Advancing age (>50 yrs), waning cell-mediated immunity, stress, malignancy, HIV, immunosuppressive therapy.',
          'Prodromal phase (2–4 days): Burning, tingling, hyperesthesia, or lancinating neuralgic pain strictly along one unilateral dermatome (thoracic T3–L2 commonest, followed by trigeminal ophthalmic V1).',
          'Eruptive phase: Crops of grouped clear vesicles on an erythematous base stopping sharply at the midline; vesicles become pustular and crust over in 7–10 days, healing in 2–4 weeks.',
          'Complications: Post-herpetic neuralgia (persistent pain >3 months), Herpes zoster ophthalmicus (Hutchinson sign — vesicles on tip of nose indicate nasociliary nerve involvement & corneal risk), Ramsay Hunt syndrome (geniculate ganglion — facial palsy + ear vesicles).',
        ],
      },
      {
        heading: 'Five Homoeopathic Remedies with Keynote Indications',
        bullets: [
          'Ranunculus bulbosus: Sheet-anchor remedy for thoracic shingles — bluish-black vesicles along intercostal nerves with intense burning, stitching, shooting pains worse touch, motion, and change of weather.',
          'Rhus toxicodendron: Grouped red itching vesicles with intense burning & restlessness, worse cold damp air and night, relieved by warm applications.',
          'Mezereum: Thick, whitish-yellow scabs with acrid pus oozing beneath; severe post-herpetic neuralgic burning pain worse warmth of bed and night.',
          'Arsenicum album: Confluent dark vesicles with excruciating "burning like fire", markedly relieved by warm compresses; midnight aggravation and anxiety.',
          'Iris versicolor / Variolinum / Hypericum: Iris versicolor for right-sided shingles with gastric acidity; Hypericum for intense shooting nerve pains along the affected dermatome.',
        ],
      },
    ],
  },

  pm_bph: {
    title: 'Benign Prostatic Hyperplasia (BPH)',
    definition:
      'Benign Prostatic Hyperplasia (BPH) is a non-malignant, age-related nodular hyperplasia of the stromal and glandular epithelial cells in the periurethral transition zone of the prostate gland, leading to bladder outlet obstruction in men over 50 years.',
    sections: [
      {
        heading: 'Etiology & Pathophysiology',
        bullets: [
          'Hormonal: Conversion of testosterone to Dihydrotestosterone (DHT) by 5-alpha-reductase stimulates prostatic stromal & epithelial proliferation; estrogen-androgen imbalance with aging.',
          'Static component (enlarged gland compressing prostatic urethra) + Dynamic component (increased alpha-1 adrenergic smooth muscle tone in bladder neck & prostate).',
        ],
      },
      {
        heading: 'Clinical Features (LUTS — Lower Urinary Tract Symptoms)',
        bullets: [
          'Voiding (Obstructive) Symptoms: Hesitancy, weak/thin urinary stream, intermittency, straining to void, terminal dribbling, sense of incomplete emptying.',
          'Storage (Irritative) Symptoms: Nocturia (often earliest symptom), frequency, urgency, urge incontinence.',
          'Digital Rectal Examination (DRE): Smooth, firm, symmetrically enlarged, non-tender, rubbery prostate with obliterated median sulcus and mobile rectal mucosa (unlike hard, nodular, fixed Carcinoma Prostate).',
          'Complications: Acute/chronic urinary retention, recurrent UTI, bladder stones, overflow incontinence, bilateral hydronephrosis & post-renal azotemia.',
        ],
      },
      {
        heading: 'Investigations & Treatment',
        bullets: [
          'Investigations: Urine R/M & culture, Serum PSA (to screen for carcinoma prostate), RFT, USG KUB with Prostate Volume & Post-Void Residual Urine (PVR >50–100 mL significant), Uroflowmetry (Qmax <10–15 mL/s).',
          'General & Conventional: Double voiding, limit evening fluids/caffeine/alcohol, avoid decongestants/anticholinergics; Alpha-1 blockers (Tamsulosin) + 5-alpha-reductase inhibitors (Finasteride); TURP for refractory retention/hydronephrosis.',
          'Homoeopathic Therapeutics: Sabal serrulata (Q or low potency — enlarged prostate with constant urging at night, difficult start, dribbling), Conium maculatum (interrupted flow — stops and starts repeatedly), Chimaphila umbellata (must strain with feet wide apart and body leaning forward, sensation of sitting on a ball), Baryta carb (elderly senile hypertrophy), Thuja / Staphysagria / Digitalis.',
        ],
      },
    ],
  },

  pm_thyrotoxicosis: {
    title: 'Hyper & Hypo Functions of Thyroid — Thyrotoxicosis (Hyperthyroidism) in Detail',
    definition:
      'Thyroid dysfunction manifests either as Hypothyroidism (deficient thyroid hormone synthesis causing metabolic slowing, e.g., Myxedema) or Thyrotoxicosis (clinical syndrome resulting from excess circulating free T3 and T4 acting on peripheral tissues).',
    sections: [
      {
        heading: 'Causes of Thyrotoxicosis',
        bullets: [
          'Graves’ Disease (commonest — 70–80%): Autoimmune TSH-receptor stimulating antibodies (TRAb) causing diffuse toxic goiter + ophthalmopathy.',
          'Toxic Multinodular Goiter (Plummer’s disease) & Toxic Solitary Adenoma.',
          'Thyroiditis (Subacute De Quervain’s, Silent/Postpartum thyroiditis — transient hormone release).',
          'Iatrogenic/Factitious (excess levothyroxine), Amiodarone/Iodine-induced (Jod-Basedow), TSH-secreting pituitary adenoma.',
        ],
      },
      {
        heading: 'Clinical Features',
        bullets: [
          'General/Metabolic: Weight loss despite voracious/increased appetite, heat intolerance, profuse sweating, warm moist palms.',
          'Cardiovascular: Resting sinus tachycardia, palpitations, wide pulse pressure, atrial fibrillation (in elderly), high-output CHF.',
          'Neuromuscular/CNS: Fine resting tremor of outstretched hands, nervousness, irritability, insomnia, proximal myopathy, brisk reflexes.',
          'GIT & Reproductive: Frequent loose stools/diarrhea, oligomenorrhea/amenorrhea, infertility.',
          'Graves’ Specific Signs: Diffuse vascular goiter with bruit, Exophthalmos/Proptosis, Lid lag (von Graefe sign), Lid retraction (Dalrymple sign), Infrequent blinking (Stellwag sign), Pretibial myxedema, Thyroid acropachy.',
        ],
      },
      {
        heading: 'Diagnosis & Complications',
        bullets: [
          'Diagnosis: Suppressed Serum TSH (<0.1 mIU/L) with elevated Free T4 & Free T3; positive TRAb/Anti-TPO; Radioiodine uptake (RAIU) scan (diffusely increased in Graves’, focal hot nodule in adenoma, low in thyroiditis); USG neck.',
          'Complications: Thyroid Storm (life-threatening crisis — hyperpyrexia, extreme tachycardia, delirium, shock), Atrial fibrillation & embolism, High-output heart failure, Osteoporosis, Exposure keratitis/optic neuropathy (Graves’ ophthalmopathy).',
        ],
      },
      {
        heading: 'Management & Homoeopathic Treatment',
        bullets: [
          'General: High-calorie, high-protein diet, avoid excess iodine/caffeine/smoking, eye lubrication for exophthalmos; conventional options include antithyroid drugs (Methimazole/Carbimazole/PTU), Propranolol (symptom control), Radioiodine (I-131), or Subtotal Thyroidectomy.',
          'Homoeopathic Remedies: Iodum (ravenous hunger yet rapid emaciation, intense heat intolerance, restless, worse warm room), Natrum muriaticum (emaciation especially of neck, tachycardia, grief etiology, salt craving), Lycopus virginicus (exophthalmic goiter with tumultuous heart action), Spongia tosta (hard goiter, suffocative palpitations), Lachesis / Thyroidinum / Arsenicum iodatum.',
        ],
      },
    ],
  },

  pm_rheumatoid_arthritis_full: {
    title: 'Rheumatoid Arthritis (RA) — Diagnostic Criteria, Miasm, Complications, D/D & Homoeopathic Management',
    definition:
      'Rheumatoid Arthritis is a chronic, progressive, systemic autoimmune inflammatory disorder characterized by symmetrical erosive polyarthritis of small and large synovial joints along with extra-articular systemic manifestations.',
    sections: [
      {
        heading: 'Diagnostic Criteria (ACR/EULAR 2010 — Score ≥6/10 = Definite RA)',
        table: {
          headers: ['Domain', 'Scoring Criteria (Max 10 Points)'],
          rows: [
            ['Joint Involvement (0–5)', '1 large joint = 0; 2–10 large = 1; 1–3 small = 2; 4–10 small = 3; >10 joints (≥1 small) = 5.'],
            ['Serology (0–3)', 'Negative RF & Anti-CCP = 0; Low-positive = 2; High-positive (>3× ULN) = 3.'],
            ['Acute Phase Reactants (0–1)', 'Normal CRP & ESR = 0; Abnormal CRP or ESR = 1.'],
            ['Duration of Symptoms (0–1)', '<6 weeks = 0; ≥6 weeks = 1.'],
          ],
        },
      },
      {
        heading: 'Miasmatic Diagnosis',
        bullets: [
          'Trimiasmatic condition with Sycosis & Syphilis predominating over a Psoric base:',
          'Psora: Early functional stiffness, aching, hypersensitive joints, morning fatigue.',
          'Sycosis: Synovial proliferation (pannus formation), joint effusion, periarticular thickening, subcutaneous rheumatoid nodules, worse damp weather.',
          'Syphilis: Cartilage destruction, marginal bone erosions, ankylosis, swan-neck/boutonniere deformities, vasculitis.',
        ],
      },
      {
        heading: 'Complications, Prognosis & Investigations',
        bullets: [
          'Articular Deformities: Ulnar deviation of MCPs, Swan-neck deformity, Boutonniere deformity, Z-thumb, Atlantoaxial subluxation (cervical myelopathy risk).',
          'Extra-articular Complications: Rheumatoid nodules, Interstitial lung disease (Caplan syndrome), Pleural effusion, Pericarditis, Vasculitis, Episcleritis/Scleritis, Felty’s syndrome (RA + splenomegaly + neutropenia), Secondary amyloidosis.',
          'Prognosis: Chronic remitting-relapsing; poor prognostic indicators include high RF/anti-CCP titers, early radiographic erosions, rheumatoid nodules, and persistent high CRP.',
          'Investigations: RF, Anti-CCP, ESR, CRP, CBC, X-ray hands/feet, Joint USG/MRI, Synovial fluid analysis.',
        ],
      },
      {
        heading: 'D/D from Traumatic & Gouty Arthritis',
        table: {
          headers: ['Feature', 'Rheumatoid Arthritis', 'Traumatic Arthritis', 'Gouty Arthritis'],
          rows: [
            ['Onset & Pattern', 'Insidious, symmetrical polyarticular', 'Acute/chronic monoarticular after injury', 'Sudden nocturnal monoarticular (1st MTP)'],
            ['Systemic Signs', 'Morning stiffness >1 hr, fatigue, nodules', 'Absent (purely local)', 'Mild fever; chronic tophi'],
            ['Key Lab Finding', 'RF & Anti-CCP positive', 'Normal labs; history of trauma', 'Hyperuricemia; needle-shaped MSU crystals'],
          ],
        },
      },
      {
        heading: 'Four Homoeopathic Medicines with Keynote Indications',
        bullets: [
          'Rhus toxicodendron: Pain and stiffness markedly worse on first motion, rest, and cold damp weather; better continued motion and warm applications.',
          'Bryonia alba: Hot, red, swollen joints with stitching pains worse slightest motion; better absolute rest and firm pressure.',
          'Caulophyllum: Erratic, shifting, drawing pains in small joints of fingers, wrists, and ankles — especially in women with uterine complaints.',
          'Actaea spicata / Kalmia / Causticum: Actaea spicata for violent wrist & small finger joint swelling worse slightest fatigue/touch; Causticum for chronic stiffness, tendon contractures, and joint deformities.',
        ],
      },
    ],
  },

  pm_angina_of_effort: {
    title: 'Angina of Effort (Stable Angina Pectoris)',
    definition:
      'Angina of Effort (Classical Stable Angina Pectoris) is a clinical syndrome of transient, reversible myocardial ischemia occurring predictably when myocardial oxygen demand exceeds supply (typically during physical exertion or emotional stress) due to fixed atherosclerotic narrowing (>70%) of one or more epicardial coronary arteries.',
    sections: [
      {
        heading: 'Etiology & Precipitating Factors',
        bullets: [
          'Primary Cause: Coronary atherosclerosis (>90%). Other causes: Aortic stenosis, hypertrophic cardiomyopathy, severe anemia, thyrotoxicosis.',
          'Precipitants ("4 Es"): Exertion (walking uphill/against wind), Emotion (anger/excitement), Eating a heavy meal, Exposure to cold.',
        ],
      },
      {
        heading: 'Clinical Features & CCS Grading',
        bullets: [
          'Site & Character: Retrosternal constricting, heavy, squeezing, or choking discomfort (Levine’s sign — clenched fist over sternum).',
          'Radiation: Left shoulder, ulnar border of left arm, neck, jaw, teeth, or epigastrium.',
          'Duration & Relief: Lasts 2–10 minutes (never >15–20 min); promptly relieved by rest or sublingual Nitroglycerin within 1–3 minutes.',
          'CCS Classification: Class I (only strenuous exertion), Class II (slight limitation — >2 blocks), Class III (marked limitation — <1–2 blocks), Class IV (angina at rest).',
        ],
      },
      {
        heading: 'Investigations, Management & Homoeopathic Remedies',
        bullets: [
          'Investigations: Resting ECG (often normal between attacks; horizontal/downsloping ST depression during pain), Exercise Treadmill Stress Test (TMT — diagnostic), Stress Echo, CT Coronary Angiography / Invasive Coronary Angiography, Lipid profile, Fasting glucose/HbA1c.',
          'General Management: Risk factor control (stop smoking, control BP/DM/lipids, weight loss, low-saturated-fat diet); sublingual nitrates for acute attack, Aspirin, Statin, Beta-blockers/CCBs; PCI/CABG for refractory/left-main disease.',
          'Homoeopathic Therapeutics: Cactus grandiflorus (iron band squeezing heart, left arm numbness), Spigelia (violent stabbing pain worse slightest motion, visible palpitation), Glonoine (throbbing fullness in chest & head), Crataegus Q (coronary tonic), Latrodectus mactans / Amyl nitrosum / Aurum met.',
        ],
      },
    ],
  },

  pm_leukemia: {
    title: 'Leukemia — Definition, Causes, Classification, Clinical Features, Investigations & Management',
    definition:
      'Leukemia is a malignant clonal hematopoietic neoplasm arising in the bone marrow characterized by uncontrolled proliferation of immature (blasts) or mature leukocytes, replacing normal marrow elements and spilling into peripheral blood and extramedullary organs.',
    sections: [
      {
        heading: 'Etiology & Classification',
        table: {
          headers: ['Type', 'Cell Lineage & Key Features'],
          rows: [
            ['Acute Lymphoblastic Leukemia (ALL)', 'Commonest childhood cancer (2–5 yrs); lymphoblasts ≥20%, TdT+, PAS+, good pediatric cure rate.'],
            ['Acute Myeloid Leukemia (AML)', 'Adults >50 yrs; myeloblasts ≥20% with Auer rods, MPO+, gum hypertrophy (M4/M5), DIC (M3-APML).'],
            ['Chronic Myeloid Leukemia (CML)', 'Middle-aged adults; Philadelphia chromosome t(9;22) BCR-ABL, massive splenomegaly, leukocytosis with full myeloid maturation.'],
            ['Chronic Lymphocytic Leukemia (CLL)', 'Elderly >60 yrs; mature B-lymphocytes + smudge cells, generalized lymphadenopathy, autoimmune hemolytic anemia.'],
          ],
        },
        bullets: [
          'Etiological Factors: Ionizing radiation, benzene/alkylating chemotherapy, genetic syndromes (Down syndrome, Fanconi anemia), retroviruses (HTLV-1), chromosomal translocations.',
        ],
      },
      {
        heading: 'Clinical Features',
        bullets: [
          'Bone Marrow Failure: Progressive anemia (pallor, fatigue, dyspnea), thrombocytopenia (petechiae, ecchymoses, epistaxis, bleeding gums), neutropenia (recurrent severe infections, fever, oral ulcers).',
          'Organ Infiltration: Hepatosplenomegaly (massive spleen in CML), painless generalized lymphadenopathy (ALL, CLL), sternal/bone tenderness, gingival hyperplasia (AML), CNS/testicular infiltration (ALL).',
          'Hypermetabolic symptoms: Fever, drenching night sweats, weight loss, hyperuricemia/gout.',
        ],
      },
      {
        heading: 'Investigations & Management',
        bullets: [
          'Investigations: CBC & Peripheral Blood Smear (marked leukocytosis or aleukemic picture, blasts/Auer rods/smudge cells, anemia, thrombocytopenia), Bone Marrow Aspiration & Biopsy (≥20% blasts confirms acute leukemia), Immunophenotyping (Flow cytometry), Cytogenetics/FISH (Ph chromosome t(9;22)), Serum LDH & Uric acid.',
          'Management: Immediate hemato-oncology referral — multi-agent chemotherapy (ALL/AML), Tyrosine Kinase Inhibitors (Imatinib for CML), Bone Marrow Transplant; supportive blood/platelet transfusions, infection prophylaxis, hydration & Allopurinol (prevent tumor lysis).',
          'Homoeopathic Adjuvant/Palliative Support: Arsenicum album (prostration, restlessness, anemia), Ceanothus americanus (massive splenic enlargement & pain in CML), Natrum muriaticum / Phosphorus (hemorrhagic diathesis), China (debility after blood loss), Carcinosin / Thuja.',
        ],
      },
    ],
  },

  pm_liver_cirrhosis: {
    title: 'Cirrhosis of Liver — Causes, Clinical Features, Investigations, Complications, Prognosis & Management',
    definition:
      'Cirrhosis is an irreversible, diffuse chronic liver disease characterized by hepatocyte necrosis, extensive bridging fibrosis, and nodular regeneration of liver parenchyma, resulting in distortion of hepatic vascular architecture, portal hypertension, and hepatocellular failure.',
    sections: [
      {
        heading: 'Etiology',
        bullets: [
          'Chronic Alcoholism (commonest in adults), Chronic Viral Hepatitis (Hepatitis B, Hepatitis C), Non-Alcoholic Steatohepatitis (NASH/MASLD).',
          'Biliary causes (Primary Biliary Cholangitis, Primary Sclerosing Cholangitis), Autoimmune hepatitis.',
          'Metabolic/Genetic: Hemochromatosis, Wilson’s disease, Alpha-1 antitrypsin deficiency; Cardiac cirrhosis (chronic right heart failure/Budd-Chiari); Cryptogenic.',
        ],
      },
      {
        heading: 'Clinical Features',
        bullets: [
          'Signs of Hepatocellular Failure: Jaundice, spider angiomata (SVC territory), palmar erythema, gynecomastia, testicular atrophy, loss of axillary/pubic hair, leuconychia (white nails), clubbing, parotid enlargement, Dupuytren’s contracture, fetor hepaticus, bleeding tendency.',
          'Signs of Portal Hypertension: Ascites (shifting dullness/fluid thrill), splenomegaly, caput medusae (dilated periumbilical veins), esophageal/gastric varices (hematemesis/melena), hemorrhoids.',
        ],
      },
      {
        heading: 'Investigations, Complications & Prognosis',
        bullets: [
          'Investigations: LFT (elevated bilirubin, AST>ALT in alcohol, low serum albumin, prolonged PT/INR), CBC (pancytopenia from hypersplenism), Viral markers (HBsAg, Anti-HCV), USG Abdomen (shrunken nodular liver, dilated portal vein >13 mm, splenomegaly, ascites), Upper GI Endoscopy (esophageal varices), Ascitic fluid SAAG (≥1.1 g/dL = portal hypertension), FibroScan/Liver biopsy.',
          'Complications: Variceal hemorrhage, Hepatic encephalopathy, Spontaneous Bacterial Peritonitis (SBP), Hepatorenal syndrome, Hepatocellular carcinoma (HCC), Coagulopathy.',
          'Prognosis: Assessed by Child-Pugh Score (Bilirubin, Albumin, INR, Ascites, Encephalopathy — Class A/B/C) and MELD score; guarded once decompensated (ascites, variceal bleed, encephalopathy).',
        ],
      },
      {
        heading: 'General & Homoeopathic Management',
        bullets: [
          'General: Complete abstinence from alcohol & hepatotoxins, low-salt diet (<2 g/day) + Spironolactone/Furosemide for ascites, adequate protein (except deep encephalopathy), Lactulose for encephalopathy, Propranolol/band ligation for varices, Liver transplantation in ESLD.',
          'Homoeopathic Therapeutics: Chelidonium majus (right hypochondriac pain radiating to inferior angle of right scapula, jaundice, clay stools), Carduus marianus (alcoholic cirrhosis, left lobe tenderness, ascites, varices), Lycopodium (bloating, atrophic cirrhosis, worse 4–8 PM), Phosphorus (fatty degeneration, hemorrhagic tendency), China / Nux vomica / Natrum sulph / Acetic acid (ascites).',
        ],
      },
    ],
  },

  pm_parkinsons: {
    title: 'Parkinson’s Disease (Paralysis Agitans)',
    definition:
      'Parkinson’s Disease (Paralysis Agitans) is a chronic, progressive neurodegenerative movement disorder caused by degeneration of dopaminergic neurons in the substantia nigra pars compacta (basal ganglia) with intraneuronal alpha-synuclein inclusions (Lewy bodies).',
    sections: [
      {
        heading: 'Etiopathogenesis',
        bullets: [
          'Idiopathic (>85%): Progressive loss of >70–80% nigrostriatal dopaminergic neurons causing dopamine-acetylcholine imbalance in the striatum.',
          'Secondary Parkinsonism: Drugs (antipsychotics, metoclopramide, reserpine), MPTP toxin, carbon monoxide/manganese poisoning, post-encephalitic, repeated head trauma (boxers), vascular.',
        ],
      },
      {
        heading: 'Cardinal Clinical Features ("TRAP")',
        bullets: [
          'T — Tremor (Resting): Coarse (4–6 Hz), asymmetrical "pill-rolling" tremor of thumb and index finger; present at rest, diminishes on purposeful movement, disappears in sleep.',
          'R — Rigidity: "Lead-pipe" (uniform) and "Cogwheel" (ratchet-like when combined with tremor) extrapyramidal hypertonia.',
          'A — Akinesia / Bradykinesia: Slowness initiating movement, expressionless mask-like face (hypomimia), reduced blinking, monotone soft speech (hypophonia), micrographia (progressively smaller handwriting).',
          'P — Postural Instability & Gait: Stooped flexed posture, short shuffling steps (marche à petits pas), reduced arm swing, festinating gait (hurrying forward to catch center of gravity), positive Glabellar tap (Myerson’s sign).',
          'Non-motor features: Anosmia, constipation, REM sleep behavior disorder, depression, late dementia.',
        ],
      },
      {
        heading: 'Investigations, Prognosis & Management',
        bullets: [
          'Investigations: Primarily clinical diagnosis (UK Brain Bank Criteria); MRI Brain (normal in idiopathic PD — rules out vascular/hydrocephalus/tumor); DaTscan (reduced striatal dopamine uptake); Serum ceruloplasmin & Kayser-Fleischer ring in patients <40 yrs (rule out Wilson’s disease).',
          'Prognosis: Slowly progressive over 10–20 years; quality of life maintained well with physiotherapy & therapy; late complications include falls, aspiration pneumonia, and dementia.',
          'General Management: Daily gait/balance physiotherapy, speech therapy, high-fiber diet, fall-proof home; conventional Levodopa-Carbidopa / Dopamine agonists as needed.',
          'Homoeopathic Therapeutics: Mercurius solubilis (marked tremors of hands/tongue, profuse offensive salivation, worse night), Plumbum metallicum (progressive rigidity, paralysis, emaciation, constipation), Zincum metallicum (incessant restless feet & tremors), Agaricus muscarius (jerking, twitching, chorea-like tremors ceasing during sleep), Gelsemium / Rhus tox / Causticum / Lathyrus.',
        ],
      },
    ],
  },

  pm_indian_childhood_cirrhosis: {
    title: 'Indian Childhood Cirrhosis (ICC)',
    definition:
      'Indian Childhood Cirrhosis (ICC) is a distinct, rapidly progressive, non-alcoholic chronic liver disease classically seen in Indian infants and young children aged 6 months to 5 years, characterized by severe hepatocyte degeneration, massive hepatic copper overload, pericellular fibrosis, and Mallory hyaline bodies.',
    sections: [
      {
        heading: 'Etiology & Pathology',
        bullets: [
          'Excessive dietary copper ingestion from boiling and storing animal milk/water in untinned brass or copper vessels combined with genetic susceptibility.',
          'Pathology: Markedly elevated hepatic copper (>800–1,000 µg/g dry weight), widespread hepatocyte ballooning, Mallory hyaline bodies, intense pericellular ("creeping") fibrosis isolating single hepatocytes, absence of regenerative nodules in early stages.',
        ],
      },
      {
        heading: 'Clinical Features (3 Classical Stages)',
        bullets: [
          'Stage I (Early/Insidious): Irritability, anorexia, low-grade fever, clay-colored/pasty stools, abdominal distension, firm smooth hepatomegaly with sharp "leafy" border.',
          'Stage II (Intermediate): Progressive jaundice, firm-to-hard liver enlargement, splenomegaly, prominent abdominal veins, mild ascites, failure to thrive.',
          'Stage III (Terminal): Deep jaundice, shrinking hard liver, tense ascites, GI bleeding (hematemesis/melena), hepatic coma/encephalopathy, intercurrent infections.',
        ],
      },
      {
        heading: 'General Management & Homoeopathic Treatment',
        bullets: [
          'Prevention & General: Strictly stop using copper/brass utensils for boiling or storing milk/water (switch to stainless steel/glass); exclusive breastfeeding; high-calorie, low-copper diet; D-penicillamine chelation in early stages.',
          'Homoeopathic Remedies: Chelidonium majus (firm enlarged liver, jaundice, pasty stools, craving warm milk/drinks), Carduus marianus (liver enlargement with ascites & constipation), Lycopodium (flatulent abdominal distension, irritable emaciated child), Calcarea carb / Phosphorus / Natrum sulph / Mercurius sol.',
        ],
      },
    ],
  },

  pm_stomatitis_aphthous_leukoplakia: {
    title: 'Conversion of Stomatitis into Aphthous Ulcers & Leukoplakia — Mechanism & Clinical Explanation',
    definition:
      'Stomatitis refers to generalized inflammation of the oral mucosa. While simple catarrhal stomatitis is typically self-limiting, chronic persistent mucosal irritation, immune dysregulation, nutritional deficiency, or carcinogenic exposure can lead to recurrent aphthous ulceration or premalignant leukoplakia.',
    sections: [
      {
        heading: '1. Progression / Relation to Aphthous Ulcers (Canker Sores)',
        bullets: [
          'Mechanism (How & Why): Persistent mucosal inflammation damages the superficial epithelial barrier. In genetically predisposed individuals, T-cell mediated local immune response (TNF-α) against oral epithelial antigens causes focal mucosal necrosis.',
          'Precipitating Factors: Local trauma (sharp tooth/denture), nutritional deficiencies (Iron, Vitamin B12, Folate, Zinc), stress, GI disorders (celiac disease, Crohn’s, ulcerative colitis), and sodium lauryl sulfate.',
          'Result: Shallow, round-to-oval painful ulcers with a yellowish-grey fibrinous slough and bright red erythematous halo.',
        ],
      },
      {
        heading: '2. Progression of Chronic Irritative Stomatitis into Leukoplakia',
        bullets: [
          'Mechanism (How & Why): Chronic chemical, thermal, or mechanical irritation (tobacco chewing, gutkha, betel quid, smoking, alcohol, jagged teeth, ill-fitting dentures) triggers protective epithelial hyperkeratosis and acanthosis.',
          'Cellular Change: Persistent inflammation induces oxidative DNA damage and epithelial dysplasia (cellular atypia, loss of polarity), transforming inflamed mucosa into an adherent white patch/plaque that cannot be rubbed off ("Leukoplakia" — a WHO premalignant lesion with 3–15% risk of malignant transformation into Squamous Cell Carcinoma).',
        ],
      },
      {
        heading: 'Clinical Management & Homoeopathic Therapeutics',
        bullets: [
          'General: Immediate cessation of tobacco/betel nut/alcohol, dental smoothing of sharp teeth, B-complex/iron/folate supplementation, biopsy of any non-healing white patch >2 weeks.',
          'Homoeopathic Remedies: Borax (hot tender aphthae bleeding easily on touch, fear of downward motion), Mercurius solubilis (fetid breath, profuse salivation, dirty spongy gums, ragged ulcers), Nitric acid (splinter-like pains in chronic fissured ulcers/leukoplakia), Kali bichromicum (punched-out ulcers), Thuja / Sempervivum tectorum (leukoplakia & precancerous oral induration).',
        ],
      },
    ],
  },

  // --- DIFFERENTIAL DIAGNOSIS TABLES (pm_diff_*) ---
  pm_diff_angina_mi: {
    title: 'Differentiate Between Angina Pectoris and Myocardial Infarction',
    sections: [
      {
        heading: 'Comparative Table: Angina Pectoris vs Acute Myocardial Infarction',
        table: {
          headers: ['Feature', 'Stable Angina Pectoris', 'Acute Myocardial Infarction (MI)'],
          rows: [
            ['Pathology', 'Transient, reversible myocardial ischemia (no necrosis)', 'Irreversible myocardial necrosis due to complete thrombosis'],
            ['Precipitating Factor', 'Exertion, emotion, cold, heavy meal', 'Often occurs at rest or sleep without provocation'],
            ['Severity & Duration', 'Moderate squeezing pain; lasts 2–10 min (<15 min)', 'Severe crushing agony; persists >30 min to hours'],
            ['Response to Rest / NTG', 'Promptly relieved within 1–3 min', 'NOT relieved by rest or sublingual Nitroglycerin'],
            ['Autonomic / Shock Signs', 'Usually absent; BP normal or slightly high', 'Marked diaphoresis, nausea, vomiting, hypotension/shock, fear of death'],
            ['ECG Findings', 'Normal at rest; transient ST depression during pain', 'Convex ST elevation (STEMI), pathological Q waves, T inversion'],
            ['Cardiac Biomarkers', 'Troponin I/T & CK-MB NORMAL', 'Troponin I/T & CK-MB markedly ELEVATED'],
          ],
        },
      },
    ],
  },

  pm_diff_hemoptysis_hematemesis: {
    title: 'Differentiate Between Hemoptysis and Hematemesis',
    sections: [
      {
        heading: 'Comparative Table: Hemoptysis vs Hematemesis',
        table: {
          headers: ['Feature', 'Hemoptysis (Respiratory Tract)', 'Hematemesis (Upper GI Tract)'],
          rows: [
            ['Mode of Expulsion', 'Coughed up', 'Vomited out'],
            ['Prodrome', 'Tickling in throat, urge to cough, gurgling in chest', 'Nausea, epigastric discomfort, retching'],
            ['Color & Appearance', 'Bright red, frothy (mixed with air & sputum)', 'Dark red or "coffee-ground" (altered by gastric HCl), mixed with food'],
            ['pH Reaction', 'Alkaline', 'Acidic'],
            ['Subsequent Stool', 'Normal color (unless blood swallowed)', 'Melena (black tarry foul-smelling stools)'],
            ['Past History', 'Pulmonary TB, bronchiectasis, lung Ca, mitral stenosis', 'Peptic ulcer, liver cirrhosis/varices, NSAID abuse, alcoholism'],
          ],
        },
      },
    ],
  },

  pm_diff_ibs_uc: {
    title: 'Differentiate Between Irritable Bowel Syndrome (IBS) and Ulcerative Colitis',
    sections: [
      {
        heading: 'Comparative Table: IBS vs Ulcerative Colitis',
        table: {
          headers: ['Feature', 'Irritable Bowel Syndrome (IBS)', 'Ulcerative Colitis (IBD)'],
          rows: [
            ['Nature', 'Functional bowel disorder (no organic inflammation)', 'Chronic autoimmune inflammatory mucosal disease'],
            ['Blood & Pus in Stool', 'Absent (mucus without blood)', 'Present — frequent bloody mucopurulent diarrhea'],
            ['Nocturnal Diarrhea', 'Rare / Absent (never wakes patient from sleep)', 'Common — awakens patient at night'],
            ['Systemic Signs', 'No fever, no weight loss, no anemia', 'Fever, weight loss, iron-deficiency anemia, hypoalbuminemia'],
            ['Inflammatory Markers', 'ESR, CRP, Fecal Calprotectin NORMAL', 'ESR, CRP, Fecal Calprotectin ELEVATED'],
            ['Colonoscopy', 'Completely normal mucosa', 'Continuous mucosal friability, ulcers, pseudopolyps from rectum proximally'],
          ],
        },
      },
    ],
  },

  pm_diff_nhl_hl: {
    title: 'Differentiate Between Non-Hodgkin Lymphoma (NHL) and Hodgkin Lymphoma (HL)',
    sections: [
      {
        heading: 'Comparative Table: Non-Hodgkin Lymphoma vs Hodgkin Lymphoma',
        table: {
          headers: ['Feature', 'Hodgkin Lymphoma (HL)', 'Non-Hodgkin Lymphoma (NHL)'],
          rows: [
            ['Diagnostic Cell', 'Reed-Sternberg (RS) giant cells ("owl-eye" nuclei)', 'Absent (clonal B-cell or T-cell lymphoid proliferation)'],
            ['Age Distribution', 'Bimodal peak (15–35 yrs and >55 yrs)', 'Increases steadily with age (>50 yrs)'],
            ['Spread Pattern', 'Orderly, contiguous along adjacent nodal groups', 'Non-contiguous, hematogenous & unpredictable spread'],
            ['Extranodal Involvement', 'Rare (primarily cervical/mediastinal nodes)', 'Common (GIT, Waldeyer ring, CNS, skin, bone marrow)'],
            ['Alcohol-Induced Pain & Pel-Ebstein Fever', 'Characteristic in HL', 'Absent in NHL'],
            ['Prognosis', 'Highly curable (>80–90% cure rate)', 'Variable (indolent incurable vs aggressive curable subtypes)'],
          ],
        },
      },
    ],
  },

  pm_diff_mumps_lymphadenitis: {
    title: 'Differentiate Between Mumps and Cervical Lymphadenitis',
    sections: [
      {
        heading: 'Comparative Table: Mumps (Epidemic Parotitis) vs Cervical Lymphadenitis',
        table: {
          headers: ['Feature', 'Mumps (Parotid Gland Swelling)', 'Cervical Lymphadenitis'],
          rows: [
            ['Etiology', 'Paramyxovirus (RNA virus)', 'Bacterial (Streptococcus/Staph), Tubercular, Viral, or Lymphoma'],
            ['Location', 'Pre-auricular & retromandibular; lifts ear lobule upward & outward', 'Below angle of mandible/along SCM; ear lobule NOT lifted'],
            ['Angle of Mandible', 'Obliterated (cannot be felt distinctly)', 'Remains palpable and distinct'],
            ['Margins & Consistency', 'Diffuse, brawny/elastic, indistinct borders, tender on chewing sour food', 'Discrete, firm/matted mobile or fixed nodes'],
            ['Oral Finding', 'Redness & swelling around Stensen’s duct orifice opposite upper 2nd molar', 'Stensen’s duct normal; primary focus in tonsils/teeth/scalp'],
            ['Complications', 'Orchitis, pancreatitis, aseptic meningitis, oophoritis', 'Suppuration, cold abscess/collar-stud sinus (TB)'],
          ],
        },
      },
    ],
  },

  pm_diff_dysentery_diarrhea: {
    title: 'Differentiate Between Dysentery and Diarrhea',
    sections: [
      {
        heading: 'Comparative Table: Dysentery vs Diarrhea',
        table: {
          headers: ['Feature', 'Diarrhea', 'Dysentery'],
          rows: [
            ['Definition', 'Passage of ≥3 loose/watery stools per day', 'Inflammation of colon causing scanty stools with blood, mucus & tenesmus'],
            ['Site of Lesion', 'Predominantly small intestine', 'Large intestine (colon & rectum)'],
            ['Stool Volume & Character', 'Large volume, watery, offensive/rice-water', 'Small volume, frequent, mixed with visible blood & mucus'],
            ['Tenesmus & Griping', 'Usually absent or mild periumbilical cramp', 'Severe painful straining (tenesmus) & lower abdominal griping'],
            ['Dehydration', 'Rapid and severe (major risk)', 'Less prominent compared to secretory diarrhea'],
            ['Common Causes', 'Rotavirus, ETEC, V. cholerae, Giardia', 'Shigella (bacillary), Entamoeba histolytica (amoebic), Campylobacter'],
          ],
        },
      },
    ],
  },

  pm_diff_broncho_lobar_pneumonia: {
    title: 'Differentiate Between Bronchopneumonia and Lobar Pneumonia',
    sections: [
      {
        heading: 'Comparative Table: Bronchopneumonia vs Lobar Pneumonia',
        table: {
          headers: ['Feature', 'Lobar Pneumonia', 'Bronchopneumonia'],
          rows: [
            ['Age Group', 'Healthy young and middle-aged adults', 'Extremes of age (infants, elderly, debilitated/post-op)'],
            ['Common Pathogen', 'Streptococcus pneumoniae (90%), Klebsiella', 'Staphylococcus aureus, H. influenzae, Pseudomonas, S. pneumoniae'],
            ['Anatomical Distribution', 'Uniform consolidation of an entire lobe or segment', 'Patchy, multifocal, bilateral peribronchial consolidation (usually lower lobes)'],
            ['Onset & Fever', 'Sudden high fever with rigor, pleuritic pain, rusty sputum', 'Insidious onset, irregular remittent fever, mucopurulent sputum'],
            ['Physical Signs', 'Localized woody dullness, bronchial breath sounds, whispering pectoriloquy', 'Scattered bilateral coarse crepitations & rhonchi; dullness less uniform'],
            ['Chest X-ray', 'Homogeneous lobar opacity with air bronchogram', 'Bilateral patchy, fluffy peribronchial infiltrates'],
          ],
        },
      },
    ],
  },

  pm_diff_cml_cll: {
    title: 'Differentiate Between Chronic Myeloid Leukemia (CML) and Chronic Lymphocytic Leukemia (CLL)',
    sections: [
      {
        heading: 'Comparative Table: CML vs CLL',
        table: {
          headers: ['Feature', 'Chronic Myeloid Leukemia (CML)', 'Chronic Lymphocytic Leukemia (CLL)'],
          rows: [
            ['Age Group', 'Middle-aged adults (30–50 years)', 'Elderly (>60 years; commonest adult leukemia in West)'],
            ['Cell Lineage', 'Myeloid series (granulocytes at all maturation stages)', 'Mature clonal B-lymphocytes (CD5+, CD19+, CD23+)'],
            ['Cytogenetics', 'Philadelphia chromosome t(9;22) BCR-ABL (>95%)', 'Del(13q), Trisomy 12, Del(17p) — Ph negative'],
            ['Dominant Physical Sign', 'MASSIVE splenomegaly; lymphadenopathy rare', 'Generalized painless lymphadenopathy; mild-moderate splenomegaly'],
            ['Peripheral Smear', 'Extreme leukocytosis ("garden party" myeloid cells), basophilia', 'Lymphocytosis (>5,000/µL) with characteristic "Smudge / Basket cells"'],
            ['LAP Score & Course', 'Very low LAP score; progresses to Blast Crisis', 'Autoimmune hemolytic anemia/ITP; Richter transformation rare'],
          ],
        },
      },
    ],
  },

  pm_diff_bronchial_cardiac_asthma: {
    title: 'Differentiate Between Bronchial Asthma and Cardiac Asthma',
    sections: [
      {
        heading: 'Comparative Table: Bronchial Asthma vs Cardiac Asthma (Acute LVF)',
        table: {
          headers: ['Feature', 'Bronchial Asthma', 'Cardiac Asthma (Paroxysmal Nocturnal Dyspnea)'],
          rows: [
            ['Underlying Cause', 'Chronic airway hyperresponsiveness & bronchospasm', 'Left ventricular failure → pulmonary venous congestion & edema'],
            ['Age & History', 'Childhood/young adults; personal/family history of atopy', 'Middle-aged/elderly; history of HTN, IHD, MI, valvular heart disease'],
            ['Sputum', 'Scanty, tenacious, viscid mucoid (Curschmann spirals)', 'Profuse, frothy, pink blood-tinged sputum'],
            ['Auscultation (Chest)', 'Diffuse bilateral expiratory polyphonic rhonchi/wheezes', 'Bilateral basal fine crepitations + S3 gallop rhythm + some wheeze'],
            ['Cardiovascular Signs', 'Normal heart size & JVP (pulsus paradoxus in severe attack)', 'Cardiomegaly, displaced apex beat, cardiac murmurs, raised JVP'],
            ['Therapeutic Response', 'Rapid relief with bronchodilators (Salbutamol)', 'Relieved by diuretics (Furosemide), nitrates, sitting upright, O2'],
          ],
        },
      },
    ],
  },

  pm_diff_inf_diarrhea_lactose: {
    title: 'Differentiate Between Infantile Diarrhea (Infective) and Lactose Intolerance',
    sections: [
      {
        heading: 'Comparative Table: Infective Infantile Diarrhea vs Lactose Intolerance',
        table: {
          headers: ['Feature', 'Infective Infantile Diarrhea', 'Lactose Intolerance'],
          rows: [
            ['Etiology', 'Viral (Rotavirus), Bacterial (E. coli, Shigella), Protozoal', 'Deficiency of intestinal brush-border lactase enzyme (congenital or post-enteritis)'],
            ['Relation to Milk', 'Occurs regardless of milk intake', 'Strictly precipitated after ingesting milk/dairy products; resolves on lactose withdrawal'],
            ['Stool Characteristics', 'Watery, green, or mucoid ± blood', 'Explosive, frothy, watery, sour-smelling acidic stools causing severe perianal excoriation'],
            ['Fever & Toxemia', 'Commonly present', 'Absent'],
            ['Diagnostic Test', 'Stool microscopy/culture, Rota antigen', 'Acidic stool pH (<5.5), positive stool reducing substances, Hydrogen breath test'],
          ],
        },
      },
    ],
  },

  pm_diff_freckles_melasma: {
    title: 'Differentiate Between Freckles (Ephelides) and Melasma (Chloasma)',
    sections: [
      {
        heading: 'Comparative Table: Freckles vs Melasma',
        table: {
          headers: ['Feature', 'Freckles (Ephelides)', 'Melasma (Chloasma)'],
          rows: [
            ['Age & Etiology', 'Childhood onset; genetic (fair skin) + UV sun exposure', 'Reproductive-age women; hormonal (pregnancy, OCPs) + UV light'],
            ['Morphology', 'Multiple tiny (1–3 mm), discrete, light-to-dark brown macules', 'Large, symmetrical, confluent, irregular brown-grey patches'],
            ['Distribution', 'Sun-exposed areas (nose, cheeks, forearms, shoulders)', 'Centrofacial (cheeks, forehead, upper lip, chin — "mask of pregnancy")'],
            ['Seasonal Variation', 'Darken markedly in summer, fade significantly in winter', 'Persistent year-round, worsens with sun/hormones'],
            ['Homoeopathic Remedies', 'Pulsatilla, Sulphur, Lycopodium, Phosphorus, Kali carb', 'Sepia (yellowish-brown saddle across nose/cheeks), Thuja, Caulophyllum, Lycopodium'],
          ],
        },
      },
    ],
  },

  pm_diff_gout_rheumatism: {
    title: 'Differentiate Between Gout and Rheumatism (Rheumatoid / Rheumatic Arthritis) with Remedies',
    sections: [
      {
        heading: 'Comparative Table: Gout vs Rheumatism / Rheumatoid Arthritis',
        table: {
          headers: ['Feature', 'Gout (Metabolic Crystal Arthropathy)', 'Rheumatism / Rheumatoid Arthritis'],
          rows: [
            ['Sex & Age', 'Predominantly males (40–60 yrs), postmenopausal women', 'Predominantly females (3:1), 25–50 yrs (ARF in children 5–15 yrs)'],
            ['Joint Distribution', 'Acute monoarticular — classic 1st MTP joint (podagra)', 'Symmetrical polyarthritis (MCP, PIP, wrists; or migratory large joints in ARF)'],
            ['Onset & Pain', 'Abrupt nocturnal agonizing pain, shiny red swollen joint', 'Insidious morning stiffness >1 hr (RA) or migratory feverish arthritis (ARF)'],
            ['Pathology / Deposits', 'Monosodium urate (MSU) crystals; chronic gouty tophi (pinna, olecranon)', 'Autoimmune synovitis (pannus); rheumatoid nodules (no urate crystals)'],
            ['Lab Markers', 'Hyperuricemia; negatively birefringent needle crystals in synovial fluid', 'RF & Anti-CCP positive (RA); elevated ASO titer (ARF)'],
            ['Homoeopathic Remedies', 'Colchicum, Ledum palustre, Benzoic acid (offensive urine), Urtica urens, Lithium carb', 'Rhus tox, Bryonia, Caulophyllum, Kalmia, Pulsatilla, Actaea spicata'],
          ],
        },
      },
    ],
  },

  pm_diff_lvf_rvf: {
    title: 'Differentiate Between Left Ventricular Failure (LVF) and Right Ventricular Failure (RVF)',
    sections: [
      {
        heading: 'Comparative Table: Left Ventricular Failure vs Right Ventricular Failure',
        table: {
          headers: ['Feature', 'Left Ventricular Failure (LVF)', 'Right Ventricular Failure (RVF)'],
          rows: [
            ['Common Causes', 'Systemic HTN, IHD/MI, Aortic valve disease, Mitral regurgitation', 'Secondary to LVF (commonest), Cor pulmonale (COPD), Pulmonary HTN, Tricuspid/Pulmonary disease'],
            ['Congestion Territory', 'Pulmonary venous congestion (lungs)', 'Systemic venous congestion (body periphery & viscera)'],
            ['Cardinal Symptoms', 'Exertional dyspnea, Orthopnea, Paroxysmal Nocturnal Dyspnea (PND), pink frothy sputum', 'Dependent pitting pedal/sacral edema, abdominal fullness (ascites), RUQ ache (liver)'],
            ['Key Physical Signs', 'Bilateral basal lung crepitations, displaced apex beat, left S3 gallop, pulsus alternans', 'Raised JVP, tender hepatomegaly, hepatojugular reflux, ascites, right S3, parasternal heave'],
            ['Chest X-ray', 'Pulmonary edema ("bat-wing"), Kerley B lines, cardiomegaly', 'Enlarged right atrium/ventricle, clear lung fields (unless coexisting LVF/COPD)'],
          ],
        },
      },
    ],
  },

  pm_diff_fissure_fistula: {
    title: 'Differentiate Between Anal Fissure and Anal Fistula with Homoeopathic Remedies',
    sections: [
      {
        heading: 'Comparative Table: Anal Fissure vs Anal Fistula',
        table: {
          headers: ['Feature', 'Anal Fissure (Fissure-in-Ano)', 'Anal Fistula (Fistula-in-Ano)'],
          rows: [
            ['Definition', 'Longitudinal linear tear/ulcer in the anoderm below dentate line (usually posterior midline)', 'Abnormal granulation-lined track connecting anal canal/rectum (internal opening) to perianal skin (external opening)'],
            ['Etiology', 'Passage of hard constipated stool, sphincter spasm', 'Sequela of burst/drained perianal or ischiorectal abscess, TB, Crohn’s disease'],
            ['Pain Character', 'Excruciating sharp tearing/burning pain DURING and for hours AFTER defecation', 'Throbbing pain before discharge; painless or mild discomfort once pus drains freely'],
            ['Discharge', 'Bright red streaks of blood on stool/paper; minimal discharge', 'Persistent/intermittent foul-smelling purulent or seropurulent discharge staining undergarments'],
            ['Local Sign', 'Sentinel skin tag at lower end of chronic fissure; tight sphincter spasm', 'External opening with pouting granulation tissue near anus; indurated cord-like track'],
            ['Homoeopathic Remedies', 'Nitric acid (splinter-like pain), Ratanhia (broken-glass burning for hours), Graphites, Paeonia', 'Silicea (chronic suppurating fistulae), Berberis vulgaris, Causticum, Calcarea phos, Hepar sulph'],
          ],
        },
      },
    ],
  },

  pm_diff_smallpox_chickenpox: {
    title: 'Differentiate Between Smallpox (Variola) and Chickenpox (Varicella) with Homoeopathic Remedies',
    sections: [
      {
        heading: 'Comparative Table: Smallpox vs Chickenpox',
        table: {
          headers: ['Feature', 'Smallpox (Variola — Eradicated 1980)', 'Chickenpox (Varicella-Zoster)'],
          rows: [
            ['Distribution', 'Centrifugal — densest on face, forearms, hands, feet (involves palms & soles; spares axilla)', 'Centripetal — densest on trunk, back, face (involves axilla; spares palms & soles)'],
            ['Stage of Rash', 'Monomorphic — all lesions at the SAME stage in one area', 'Pleomorphic — macules, papules, vesicles, crusts seen simultaneously ("cropping")'],
            ['Vesicle Structure', 'Deep-seated, hard ("shotty"), multilocular, umbilicated', 'Superficial, thin-walled ("dewdrop on rose petal"), unilocular, non-umbilicated'],
            ['Prodrome & Fever', 'Severe 3-day prodrome; fever falls on rash eruption then rises again in pustular stage', 'Mild/absent prodrome; fever rises with each fresh crop'],
            ['Homoeopathic Remedies', 'Variolinum, Antimonium tartaricum, Sarracenia purpurea, Thuja, Malandrinum', 'Rhus tox, Antimonium crudum/tart, Pulsatilla, Mercurius sol, Aconite'],
          ],
        },
      },
    ],
  },

  pm_diff_amoebic_bacillary: {
    title: 'Differentiate Between Amoebic Dysentery and Bacillary Dysentery with Homoeopathic Remedies',
    sections: [
      {
        heading: 'Comparative Table: Amoebic Dysentery vs Bacillary Dysentery',
        table: {
          headers: ['Feature', 'Amoebic Dysentery', 'Bacillary Dysentery (Shigellosis)'],
          rows: [
            ['Causative Organism', 'Entamoeba histolytica (protozoan)', 'Shigella species (S. dysenteriae, S. flexneri — bacteria)'],
            ['Onset & Fever', 'Gradual/insidious; usually afebrile, patient remains ambulant', 'Abrupt acute onset; high fever, toxemia, prostration'],
            ['Stool Frequency & Character', '6–8/day; copious, dark brownish-red, offensive, mixed with mucus & fecal matter', '>15–20/day; scanty, bright red blood & viscid mucus, odorless, virtually no fecal matter'],
            ['Tenesmus & Tenderness', 'Mild tenesmus; localized tenderness over cecum (RIF) or sigmoid', 'Severe agonizing tenesmus & generalized abdominal colic'],
            ['Stool Microscopy', 'Acidic pH; trophozoites with ingested RBCs, Charcot-Leyden crystals, clumped RBCs, few pus cells', 'Alkaline pH; sheets of pus cells (neutrophils), discrete RBCs, macrophages, no amoebae'],
            ['Complications', 'Amoebic liver abscess ("anchovy sauce" pus), amoeboma, perforation', 'Severe dehydration, Hemolytic Uremic Syndrome (HUS), reactive arthritis'],
            ['Homoeopathic Remedies', 'Mercurius sol, Ipecac, Aloe socotrina, Kurchi (Holarrhena), Chaparro amargoso', 'Mercurius corrosivus (intense never-get-done tenesmus), Cantharis, Colchicum, Arsenicum album'],
          ],
        },
      },
    ],
  },
};
