import type { AnswerRegistry } from '../paperTypes';

export const PRACTICE_OF_MEDICINE_ANSWERS_A: AnswerRegistry = {
  pm_puo: {
    title: 'Pyrexia of Unknown Origin (PUO / FUO): Definition, Causes & Investigations',
    definition:
      'Classical PUO (Petersdorf & Beeson) is defined as a febrile illness with temperature ≥ 38.3°C (101°F) on several occasions, lasting more than 3 weeks, without an established diagnosis despite 1 week of inpatient (or 3 outpatient visits) intensive investigation.',
    sections: [
      {
        heading: '1. Major Etiological Groups of PUO',
        table: {
          headers: ['Category', 'Common Causes in India'],
          rows: [
            ['Infections (30–40%)', 'Extrapulmonary/miliary tuberculosis, enteric fever, kala-azar, subacute infective endocarditis, liver/intra-abdominal abscess, brucellosis, malaria, HIV/opportunistic infections, CMV/EBV.'],
            ['Malignancies (15–20%)', 'Lymphoma (Hodgkin & NHL), leukaemia, renal cell carcinoma, hepatocellular carcinoma, disseminated metastases.'],
            ['Autoimmune / Connective Tissue (15–20%)', 'SLE, adult-onset Still’s disease, polyarteritis nodosa, temporal/giant-cell arteritis, rheumatoid arthritis.'],
            ['Miscellaneous (10–15%)', 'Drug fever, deep vein thrombosis/pulmonary embolism, sarcoidosis, subacute thyroiditis, factitious fever.'],
          ],
        },
      },
      {
        heading: '2. Stepwise Diagnostic Investigation Protocol',
        bullets: [
          'Detailed History & Repeated Examination: Travel, animal/unpasteurized milk exposure, drugs, sexual history, weight loss, night sweats; check lymph nodes, fundi (Roth spots/choroid tubercles), heart murmurs, spleen, skin rashes, and temperature chart.',
          'First-Line Investigations: CBC with peripheral smear & ESR/CRP, MP/rapid malarial antigen, urinalysis & urine culture, 3 sets of blood cultures (aerobic/anaerobic), LFT, RFT, Widal/Typhidot, HIV/HBsAg/HCV, Mantoux/IGRA, Chest X-ray, and USG whole abdomen.',
          'Second-Line / Targeted Tests: Echocardiography (for vegetations), ANA/dsDNA/RF/ANCA, Brucella/Leishmania serology, serum ferritin/LDH, CT chest/abdomen/pelvis, and FDG-PET CT scan.',
          'Invasive / Tissue Biopsy (Gold Standard): Lymph node biopsy, bone marrow aspiration & trephine biopsy, liver biopsy, or temporal artery biopsy when non-invasive tests remain inconclusive.',
        ],
      },
    ],
    conclusion:
      'Systematic repeated clinical examination paired with tiered microbiological, immunological, imaging, and biopsy studies uncovers the cause in over 85% of PUO cases.',
  },

  pm_bronchial_asthma: {
    title: 'Bronchial Asthma & Status Asthmaticus: Definition, D/D & Management',
    definition:
      'Bronchial asthma is a chronic inflammatory disorder of the airways characterized by bronchial hyper-responsiveness and variable, largely reversible airflow obstruction manifesting as recurrent episodes of wheezing, breathlessness, chest tightness, and coughing (especially at night/early morning). Status asthmaticus is an acute, severe, life-threatening exacerbation refractory to standard bronchodilators.',
    sections: [
      {
        heading: '1. Differential Diagnosis of Bronchial Asthma',
        bullets: [
          'Cardiac Asthma (Left Ventricular Failure — elderly, orthopnoea, basal crepitations, pink frothy sputum, cardiomegaly).',
          'COPD (older smoker, progressive irreversible dyspnoea, chronic productive cough).',
          'Upper Airway Obstruction (tracheal stenosis, foreign body, vocal cord dysfunction — inspiratory stridor).',
          'Tropical Pulmonary Eosinophilia, Allergic Bronchopulmonary Aspergillosis (ABPA), and Pulmonary Embolism.',
        ],
      },
      {
        heading: '2. Investigations & General Management',
        bullets: [
          'Investigations: Spirometry (FEV1/FVC < 70% with ≥ 12% & 200 mL post-bronchodilator reversibility), Peak Expiratory Flow Rate (PEFR diurnal variation > 20%), blood eosinophilia, serum IgE, Chest X-ray (hyperinflation/exclude complications).',
          'General & Emergency Management: Allergen/trigger avoidance (dust mites, smoke, NSAIDs, beta-blockers), smoking cessation, breathing exercises; in acute severe asthma/status asthmaticus → high-flow oxygen, nebulized SABA (salbutamol) + ipratropium, systemic corticosteroids, IV magnesium sulphate, and ICU monitoring.',
        ],
      },
      {
        heading: '3. Homoeopathic Therapeutics',
        bullets: [
          'Arsenicum album: Intense restlessness, anxiety, suffocation < midnight–2 AM, > sitting forward & warm sips.',
          'Natrum sulphuricum: Hydrogenoid/sycotic asthma < damp wet weather & 4–5 AM, rattling greenish sputum.',
          'Blatta orientalis: Acute & chronic severe dyspnoea with thick pus-like mucus, < rainy weather.',
          'Ipecacuanha: Wheezing with constant nausea, clean tongue, chest seems full of phlegm yet little comes up.',
          'Kali carbonicum: Asthma < 2–4 AM, > leaning forward with elbows on knees; Medorrhinum / Antimonium tart. / Lobelia inflata as indicated.',
        ],
      },
    ],
  },

  pm_hepatomegaly: {
    title: 'Hepatomegaly: Causes, Differential Diagnosis & Homoeopathic Management',
    definition:
      'Hepatomegaly is abnormal enlargement of the liver beyond the normal vertical mid-clavicular span (>15 cm in adults) or palpable below the right costal margin with upper border normal.',
    sections: [
      {
        heading: '1. Major Etiological Classification (Differential Diagnosis)',
        table: {
          headers: ['Mechanism / Texture', 'Key Causes'],
          rows: [
            ['Infective / Inflammatory (Soft, Tender)', 'Acute viral hepatitis (HAV–HEV), amoebic/pyogenic liver abscess, enteric fever, malaria, kala-azar, leptospirosis, infectious mononucleosis.'],
            ['Congestive / Vascular (Smooth, Tender, Pulsatile)', 'Right-sided congestive heart failure (CHF), constrictive pericarditis, tricuspid regurgitation, Budd-Chiari syndrome.'],
            ['Metabolic / Storage (Smooth, Firm, Non-tender)', 'Fatty liver (NAFLD/alcoholic steatosis), diabetes mellitus, amyloidosis, haemochromatosis, Wilson’s disease, glycogen storage disease.'],
            ['Cirrhosis & Biliary (Firm, Micronodular)', 'Early alcoholic cirrhosis, primary biliary cholangitis, extrahepatic obstructive jaundice.'],
            ['Neoplastic (Hard, Irregular, Nodular, Umbilicated)', 'Metastatic carcinoma (most common malignant cause), hepatocellular carcinoma (HCC), lymphoma, leukaemia.'],
          ],
        },
      },
      {
        heading: '2. Clinical Features, Investigations & Homoeopathic Therapeutics',
        bullets: [
          'Clinical Features: Right hypochondriac fullness/ache, anorexia, nausea, jaundice, ascites or splenomegaly depending on underlying cause.',
          'Investigations: LFT (bilirubin, SGOT/SGPT, ALP, albumin, PT/INR), viral markers, USG abdomen with Doppler, CT/MRI liver, AFP, liver biopsy if needed.',
          'Homoeopathic Therapeutics: Chelidonium majus (right hypochondriac pain radiating to inferior angle of right scapula, > hot drinks/milk, clay stools); Carduus marianus (left lobe tenderness, < lying on left side, varices/cirrhosis); Lycopodium (bloating, < 4–8 PM, craves sweets); China / Natrum sulph / Phosphorus / Nux vomica.',
        ],
      },
    ],
  },

  pm_anaemia_general: {
    title: 'Anaemia: Classification, Clinical Features, Laboratory Diagnosis & Homoeopathic Management',
    definition:
      'Anaemia is a clinical condition characterized by a reduction in haemoglobin concentration (WHO: < 13 g/dL in adult men, < 12 g/dL in non-pregnant women, < 11 g/dL in pregnant women) below normal for age and sex, impairing oxygen delivery to tissues.',
    sections: [
      {
        heading: '1. Morphological & Etiological Classification',
        table: {
          headers: ['Morphology (MCV)', 'Common Causes'],
          rows: [
            ['Microcytic Hypochromic (MCV < 80 fL)', 'Iron deficiency anaemia (commonest), thalassaemia, anaemia of chronic disease, sideroblastic anaemia.'],
            ['Normocytic Normochromic (MCV 80–100 fL)', 'Acute blood loss, haemolytic anaemias, aplastic anaemia, chronic renal failure, chronic inflammatory disease.'],
            ['Macrocytic (MCV > 100 fL)', 'Megaloblastic (Vitamin B12 / Folate deficiency), liver disease, alcoholism, hypothyroidism, myelodysplasia.'],
          ],
        },
      },
      {
        heading: '2. Clinical Features & Laboratory Diagnosis',
        bullets: [
          'Clinical Features: Fatigue, exertional dyspnoea, palpitations, pallor of lower palpebral conjunctiva/palms/nailbeds, tachycardia, systolic haemic (flow) murmur, ankle oedema; specific signs include koilonychia/angular stomatitis (iron deficiency), beefy-red glossitis & subacute combined degeneration (B12), jaundice + splenomegaly (haemolytic).',
          'Laboratory Diagnosis: CBC with red cell indices (Hb, PCV, MCV, MCH, MCHC, RDW), peripheral blood smear (microcytes, macro-ovalocytes, hypersegmented neutrophils, spherocytes), reticulocyte count, serum iron/ferritin/TIBC, serum B12 & folate, stool for occult blood & ova/cysts, Hb electrophoresis, and bone marrow examination when indicated.',
        ],
      },
      {
        heading: '3. General Precautions & Homoeopathic Treatment',
        bullets: [
          'General: Treat root cause (deworming, arrest GI/menstrual bleeding), iron/folate/B12-rich balanced diet (green leafy vegetables, jaggery, legumes, citrus fruits for Vitamin C absorption).',
          'Homoeopathic Remedies: Ferrum metallicum (pallor with false plethora/flushing on slight exertion, breathless, intolerance of eggs); China officinalis (anaemia after profuse blood/vital fluid loss, ringing in ears, debility); Natrum muriaticum (emaciated neck, salt craving, mapped tongue, headache); Calcarea phosphorica (growing children/girls); Pulsatilla / Arsenicum album / Lecithin.',
        ],
      },
    ],
  },

  pm_iron_deficiency_anemia: {
    title: 'Iron Deficiency Anaemia (IDA): Etiopathogenesis, Clinical Features, Diagnosis & Management',
    definition:
      'Iron deficiency anaemia is the commonest nutritional anaemia worldwide, resulting from depleted body iron stores leading to impaired haemoglobin synthesis and microcytic hypochromic erythropoiesis.',
    sections: [
      {
        heading: '1. Etiology & Clinical Features',
        bullets: [
          'Causes: Chronic blood loss (hookworm infestation, menorrhagia, peptic ulcer, piles, GI malignancy), poor dietary intake/malabsorption (celiac disease, gastrectomy), increased physiological demand (infancy, adolescence, pregnancy, lactation).',
          'Clinical Features: Pallor, easy fatigability, exertional dyspnoea, pica (eating clay/ice), angular cheilitis, atrophic glossitis, KOILONYCHIA (spoon-shaped brittle nails), and Plummer-Vinson syndrome (dysphagia + oesophageal web + IDA).',
        ],
      },
      {
        heading: '2. Investigations & Management',
        bullets: [
          'Investigations: Low Hb & MCV (< 80 fL), low MCH/MCHC, high RDW, microcytic hypochromic smear with pencil/target cells; LOW serum ferritin (< 15 ng/mL — most specific), low serum iron, HIGH TIBC, low transferrin saturation (< 16%); stool examination for hookworm/occult blood.',
          'General & Homoeopathic Management: Address bleeding source, iron-rich diet with Vitamin C, oral/parenteral iron in severe deficiency; Homoeopathic remedies: Ferrum metallicum, Ferrum phosphoricum, China, Natrum mur., Calcarea phos., Aletris farinosa (uterine blood loss), and Pulsatilla.',
        ],
      },
    ],
  },

  pm_copd_chronic_bronchitis: {
    title: 'COPD & Chronic Bronchitis: Etiopathogenesis, Clinical Features, Diagnosis & Management',
    definition:
      'COPD (Chronic Obstructive Pulmonary Disease) is a preventable and treatable disease characterized by persistent, progressive, largely irreversible airflow limitation encompassing Chronic Bronchitis (clinical definition: cough with expectoration on most days for ≥ 3 months/year for ≥ 2 consecutive years) and Emphysema (pathological permanent enlargement of airspaces distal to terminal bronchioles with wall destruction).',
    sections: [
      {
        heading: '1. Etiopathogenesis & Clinical Features',
        bullets: [
          'Etiology: Cigarette/bidi smoking (chief cause — 85%), biomass/indoor fuel smoke, occupational dusts/fumes, recurrent childhood respiratory infections, alpha-1 antitrypsin deficiency.',
          'Pathogenesis: Chronic airway inflammation → goblet cell hyperplasia, mucous gland hypertrophy (increased Reid index), ciliary dysfunction, small-airway fibrosis, and alveolar wall proteolysis.',
          'Clinical Features ("Blue Bloater" in Chronic Bronchitis): Chronic productive cough (< winter/morning) with mucoid/mucopurulent sputum, progressive exertional dyspnoea, cyanosis, polycythaemia, barrel-shaped chest, prolonged expiration, scattered rhonchi & coarse crepitations, progressing to cor pulmonale (raised JVP, hepatomegaly, pedal oedema).',
        ],
      },
      {
        heading: '2. Investigations & Management',
        bullets: [
          'Investigations: Spirometry (post-bronchodilator FEV1/FVC < 0.70 — diagnostic gold standard), Chest X-ray (tubular heart, flattened diaphragms, hyperlucency, dirty lung markings), ABG (hypoxaemia, hypercapnia), ECG (P-pulmonale, RVH), sputum culture.',
          'General Management: Strict smoking cessation, pulmonary rehabilitation, influenza/pneumococcal vaccination, inhaled bronchodilators (LABA/LAMA) & oxygen in hypoxaemia.',
          'Homoeopathic Management: Antimonium tartaricum (coarse rattling mucus unable to expectorate, cyanosis); Arsenicum album (wheezing < midnight, anxious); Carbo vegetabilis (air hunger, wants fanning, cyanosis); Hepar sulph / Kali bichromicum (stringy tough sputum) / Senega / Stannum met. / Ammon carb.',
        ],
      },
    ],
  },

  pm_peptic_duodenal_ulcer: {
    title: 'Peptic Ulcer & Chronic Duodenal Ulcer: Signs, Symptoms, Complications & Differentiation',
    definition:
      'A peptic ulcer is a circumscribed break in the gastrointestinal mucosa extending through the muscularis mucosae into the submucosa or deeper, occurring in acid-pepsin exposed regions (most commonly first part of duodenum and lesser curvature of stomach).',
    sections: [
      {
        heading: '1. Etiology & Duodenal vs Gastric Ulcer Comparison',
        table: {
          headers: ['Feature', 'Chronic Duodenal Ulcer', 'Gastric Ulcer'],
          rows: [
            ['Primary Cause', 'H. pylori (>90%), acid hypersecretion, NSAIDs, smoking.', 'NSAIDs, H. pylori (70%), impaired mucosal barrier.'],
            ['Pain Relation to Food', 'HUNGER PAIN: Occurs 2–3 hrs after meals & awakens patient at 1–2 AM; RELIEVED by food/milk/antacids.', 'Pain occurs soon (30–60 min) AFTER meals; AGGRAVATED by food (afraid to eat).'],
            ['Weight & Appetite', 'Good appetite; patient often gains weight.', 'Anorexia and weight loss common.'],
            ['Malignant Risk', 'Virtually never malignant.', '2–5% risk of malignancy (biopsy mandatory).'],
          ],
        },
      },
      {
        heading: '2. Signs, Investigations, Complications & Homoeopathic Remedies',
        bullets: [
          'Signs: Deep localized epigastric tenderness ("pointing sign" just right of midline in duodenal ulcer), waterbrash, heartburn, episodic periodicity (< spring/autumn).',
          'Complications: (1) Upper GI Haemorrhage (melaena/haematemesis — commonest), (2) Perforation (board-like rigid abdomen, gas under diaphragm — surgical emergency), (3) Gastric Outlet Obstruction (pyloric stenosis — projectile non-bilious vomiting, visible peristalsis, succussion splash), (4) Penetration into pancreas.',
          'Investigations: Upper GI Endoscopy (gold standard + biopsy + rapid urease test for H. pylori), urea breath test, stool antigen.',
          'Homoeopathic Remedies: Kali bichromicum (punched-out round ulcers, localized spot pain, stringy mucus); Argentum nitricum (gnawing pain radiating in all directions, craves sweets, loud belching); Uranium nitricum (duodenal ulcer); Anacardium (> eating); Graphites / Nux vomica / Lycopodium.',
        ],
      },
    ],
  },

  pm_dengue_fever: {
    title: 'Dengue Fever ("Break-Bone Fever") & Dengue Haemorrhagic Fever (DHF)',
    definition:
      'Dengue is an acute arboviral febrile illness caused by 4 serotypes of Dengue virus (DENV-1 to DENV-4, Flaviviridae), transmitted by day-biting female Aedes aegypti mosquitoes, ranging from classical Dengue Fever to Dengue Haemorrhagic Fever (DHF) and Dengue Shock Syndrome (DSS).',
    sections: [
      {
        heading: '1. Pathogenesis & Clinical Features',
        bullets: [
          'Pathogenesis: Secondary heterotypic infection triggers Antibody-Dependent Enhancement (ADE) → cytokine storm → capillary endothelial hyperpermeability → plasma leakage, haemoconcentration, and thrombocytopenia.',
          'Classical Dengue ("Break-Bone Fever"): Sudden high biphasic ("saddle-back") fever (3–7 days), intense retro-orbital pain, severe frontal headache, excruciating back/bone/joint pains, maculopapular rash (sparing palms/soles with "white islands in a sea of red"), anorexia, nausea.',
          'DHF Warning Signs (Critical Phase, Day 3–7): Severe abdominal pain, persistent vomiting, mucosal bleeding (epistaxis, gums, petechiae, positive tourniquet test), pleural effusion/ascites, hepatomegaly, rapid fall in platelets (<1,00,000/µL) with ≥20% rise in haematocrit → DSS (narrow pulse pressure ≤20 mmHg, cold clammy skin, shock).',
        ],
      },
      {
        heading: '2. Diagnosis, General Management & Homoeopathic Therapeutics',
        bullets: [
          'Investigations: NS1 Antigen (Days 1–5 — earliest), IgM/IgG ELISA (after Day 5), daily CBC (leukopenia, thrombocytopenia, rising PCV/haematocrit), LFT (mildly raised transaminases), USG chest/abdomen for plasma leakage.',
          'General Management: Strict oral hydration (ORS/fluids) or isotonic IV crystalloids in DHF/DSS; paracetamol for fever; STRICTLY AVOID NSAIDs/Aspirin (bleeding risk); platelet transfusion only if active bleeding or severe thrombocytopenia (<10,000/µL); vector control.',
          'Homoeopathic Therapeutics: Eupatorium perfoliatum (excruciating bone-breaking pains, retro-orbital ache, bilious vomiting); Rhus toxicodendron (restlessness, bodyache, fever with rash); Gelsemium (drowsy, dizzy, heavy eyelids, chills up spine); Crotalus horridus / Phosphorus / China / Carica papaya (haemorrhagic phase & recovery).',
        ],
      },
    ],
  },

  pm_haemophilia: {
    title: 'Haemophilia (A & B): Clinical Features, Diagnosis & Management',
    definition:
      'Haemophilia is an X-linked recessive hereditary bleeding disorder caused by deficiency of clotting Factor VIII (Haemophilia A — 85%) or Factor IX (Haemophilia B / Christmas disease — 15%), affecting males while females are usually asymptomatic carriers.',
    sections: [
      {
        heading: '1. Clinical Features (Severity by Factor Activity)',
        bullets: [
          'Severe (<1% factor): Spontaneous deep tissue bleeding from infancy/walking age; Moderate (1–5%): bleeding after minor trauma; Mild (5–40%): bleeding only after surgery/dental extraction.',
          'Hallmark Bleeding Sites: Recurrent HAEMARTHROSIS (painful swollen knees, ankles, elbows → chronic haemophilic arthropathy/deformity), deep intramuscular haematomas (psoas/calf), prolonged oozing after circumcision/dental extraction, haematuria, and life-threatening intracranial haemorrhage.',
        ],
      },
      {
        heading: '2. Laboratory Diagnosis & Management',
        bullets: [
          'Lab Profile: PROLONGED aPTT (Activated Partial Thromboplastin Time) with NORMAL PT, NORMAL Bleeding Time, NORMAL Platelet Count, and Normal vWF. Confirmatory: Specific Factor VIII / IX assay (<40%).',
          'Management: Avoid IM injections, aspirin/NSAIDs, and contact sports; recombinant Factor VIII/IX replacement (desmopressin in mild Haemophilia A), physiotherapy; Homoeopathic constitutional support: Phosphorus, Lachesis, Crotalus horridus, Hamamelis, Millefolium.',
        ],
      },
    ],
  },

  pm_viral_hepatitis: {
    title: 'Viral Hepatitis (Types, Hepatitis B & C): Clinical Features, Investigations & Homoeopathic Management',
    definition:
      'Viral hepatitis is acute or chronic diffuse necro-inflammatory disease of the liver caused primarily by hepatotropic viruses HAV, HBV, HCV, HDV, and HEV.',
    sections: [
      {
        heading: '1. Types & Routes of Transmission',
        table: {
          headers: ['Virus', 'Genome & Route', 'Chronicity & Key Note'],
          rows: [
            ['HAV & HEV', 'RNA · Faeco-oral (contaminated water/food)', 'Acute self-limiting (NO chronicity); HEV causes fulminant hepatic failure in 3rd-trimester pregnancy.'],
            ['HBV', 'DNA · Parenteral (blood, needles), sexual, vertical (mother-to-child)', '5–10% adults & 90% neonates become chronic → cirrhosis & HCC; preventable by recombinant vaccine.'],
            ['HCV', 'RNA · Parenteral (blood transfusion, IV drug abuse), needle-stick', 'High chronicity (70–85%) → silent cirrhosis & HCC; no vaccine yet.'],
            ['HDV', 'Defective RNA · Parenteral (requires HBV HBsAg)', 'Co-infection or superinfection worsens HBV to fulminant hepatitis/cirrhosis.'],
          ],
        },
      },
      {
        heading: '2. Clinical Stages, Investigations & Complications (Hepatitis B)',
        bullets: [
          'Clinical Stages: (1) Prodromal/Pre-icteric (1–2 wks: anorexia, aversion to smoking/fatty food, nausea, fever, arthralgia/urticaria in HBV); (2) Icteric (scleral jaundice, dark tea-coloured urine, pale clay stools, tender smooth hepatomegaly, pruritus); (3) Convalescent (gradual recovery over 4–8 wks).',
          'Investigations: LFT (markedly raised SGOT/SGPT > 10× normal, conjugated hyperbilirubinaemia, mild ALP rise), Urine bile salts & bile pigments; HBV Serology: HBsAg (active infection), Anti-HBc IgM (acute), HBeAg (high infectivity/replication), HBV DNA PCR, Anti-HBs (immunity/vaccination); Anti-HCV & HCV RNA for Hep C.',
          'Complications: Fulminant hepatic failure (encephalopathy, coagulopathy), chronic active hepatitis, cirrhosis, hepatocellular carcinoma, polyarteritis nodosa, glomerulonephritis.',
        ],
      },
      {
        heading: '3. Prevention & Homoeopathic Therapeutics',
        bullets: [
          'Prevention: Safe drinking water & sanitation (HAV/HEV); universal Hepatitis B vaccination (0, 1, 6 months), blood donor screening, safe disposable syringes, barrier contraception.',
          'Homoeopathic Medicines (3+): (1) Chelidonium majus (right hypochondriac pain radiating to right scapula, > hot drinks, yellow coated tongue, clay stools); (2) Carduus marianus (tender liver < left side, nausea, cirrhosis); (3) Phosphorus (severe fatty/acute yellow atrophy, bleeding tendency, craves ice-cold water); (4) Lycopodium / Natrum sulph / China / Nux vomica.',
        ],
      },
    ],
  },

  pm_japanese_encephalitis: {
    title: 'Japanese Encephalitis (JE) / Viral Encephalitis: Etiology, Clinical Features, Prevention & Management',
    definition:
      'Japanese encephalitis is an acute mosquito-borne zoonotic viral inflammation of the brain parenchyma caused by Japanese Encephalitis Virus (Flavivirus), transmitted by Culex tritaeniorhynchus/vishnui mosquitoes with pigs as amplifier hosts and ardeid birds as natural reservoirs.',
    sections: [
      {
        heading: '1. Clinical Features & Diagnosis',
        bullets: [
          'Prodromal Stage (2–4 days): High fever, severe headache, nausea, vomiting, malaise.',
          'Acute Encephalitic Stage: Altered sensorium (drowsiness → stupor → coma), generalized/focal seizures, neck rigidity, mask-like Parkinsonian facies, dystonia, tremors, cranial nerve palsies, decerebrate rigidity; high mortality (20–30%) and neurological sequelae in survivors.',
          'Investigations: CSF IgM capture ELISA for JEV (gold standard), CSF lymphocytic pleocytosis with mildly raised protein & normal sugar, MRI brain (bilateral thalamic/basal ganglia hyperintensities).',
        ],
      },
      {
        heading: '2. Prevention & Management',
        bullets: [
          'Prevention: SA-14-14-2 live attenuated JE vaccine (under UIP in endemic belts), mosquito control (bed nets, larvicides), keeping piggeries away from human dwellings.',
          'Supportive & Homoeopathic Care: Urgent ICU airway protection, seizure control, IV mannitol for raised ICP, fluid/electrolyte & temperature management. Homoeopathic adjuncts: Belladonna (sudden high fever, hot red face, dilated pupils, throbbing carotids), Helleborus (stupor, automatic rolling of head, wrinkled brow), Hyoscyamus / Stramonium / Cicuta virosa / Apis.',
        ],
      },
    ],
  },

  pm_leprosy_hansen: {
    title: 'Hansen’s Disease (Leprosy): Etiology, Types, Clinical Features & Management',
    definition:
      'Leprosy (Hansen’s disease) is a chronic granulomatous infectious disease caused by Mycobacterium leprae (acid-fast bacillus), primarily affecting the skin, peripheral nerves, upper respiratory mucosa, and eyes.',
    sections: [
      {
        heading: '1. Classification & Clinical Features',
        bullets: [
          'Ridley-Jopling Spectrum: Tuberculoid (TT — strong CMI, 1–2 well-defined hypopigmented anaesthetic patches, early asymmetric nerve thickening) → Borderline (BT, BB, BL) → Lepromatous (LL — poor CMI, numerous symmetrical nodules/plaques, leonine facies, madarosis/loss of outer eyebrows, glove-and-stocking anaesthesia, nasal septum collapse).',
          'WHO Operational Classification: Paucibacillary (PB: ≤5 skin lesions, negative slit-skin smear) vs Multibacillary (MB: ≥6 skin lesions or positive smear).',
          'Cardinal Diagnostic Signs: (1) Hypopigmented/erythematous patch with definite LOSS OF SENSATION (thermal → touch → pain), (2) Thickened, tender peripheral nerves (ulnar, great auricular, common peroneal, posterior tibial), (3) Positive slit-skin smear for AFB.',
          'Complications: Type 1 (Reversal) & Type 2 (ENL) lepra reactions, claw hand, wrist/foot drop, trophic plantar ulcers, lagophthalmos/blindness.',
        ],
      },
      {
        heading: '2. Management & Homoeopathic Treatment',
        bullets: [
          'Standard Public Health Management: WHO Multi-Drug Therapy (MDT — Rifampicin, Dapsone, Clofazimine), foot/eye protection, physiotherapy for deformities, corticosteroids for acute lepra reactions.',
          'Homoeopathic Therapeutics: Hydrocotyle asiatica (thickened, scaly, circular plaques & anaesthetic skin); Calotropis gigantea (nodular/anaesthetic leprosy); Secale cornutum (numbness, trophic ulcers); Chaulmoogra / Arsenicum album / Phosphorus / Tuberculinum / Syphilinum.',
        ],
      },
    ],
  },

  pm_diabetes_mellitus: {
    title: 'Diabetes Mellitus: Pathogenesis, Presentations, Complications, Investigations & Management',
    definition:
      'Diabetes mellitus is a chronic metabolic disorder characterized by persistent hyperglycaemia resulting from defects in insulin secretion (Type 1 — autoimmune beta-cell destruction), insulin action/resistance (Type 2), or both.',
    sections: [
      {
        heading: '1. Clinical Presentations & Diagnostic Criteria (ADA/WHO)',
        bullets: [
          'Classic Triad: Polyuria, Polydipsia, Polyphagia with unexplained weight loss, fatigue, blurred vision, pruritus vulvae/balanitis, recurrent boils/fungal infections, and slow-healing wounds.',
          'Diagnosis: Fasting Plasma Glucose ≥ 126 mg/dL, OR 2-hr OGTT ≥ 200 mg/dL, OR HbA1c ≥ 6.5%, OR Random Glucose ≥ 200 mg/dL with classic symptoms.',
        ],
      },
      {
        heading: '2. Acute & Chronic Complications',
        table: {
          headers: ['Acute Complications', 'Chronic Microvascular', 'Chronic Macrovascular'],
          rows: [
            ['Diabetic Ketoacidosis (DKA — Type 1), Hyperosmolar Hyperglycaemic State (HHS — Type 2), Severe Hypoglycaemia.', 'Diabetic Retinopathy (microaneurysms, blindness), Diabetic Nephropathy (microalbuminuria → ESRD), Diabetic Neuropathy (glove-and-stocking sensory loss, autonomic neuropathy, diabetic foot).', 'Coronary artery disease (silent MI), Cerebrovascular stroke, Peripheral arterial disease (gangrene).'],
          ],
        },
      },
      {
        heading: '3. General & Homoeopathic Management',
        bullets: [
          'General: Low-glycaemic high-fibre diet, daily aerobic exercise (30–45 min), weight reduction, foot care, periodic HbA1c/fundus/urine-albumin screening, and insulin/OADs as clinically required.',
          'Homoeopathic Therapeutics (Four+ Key Remedies): (1) Phosphoricum acidum (diabetes from chronic grief/nervous exhaustion, profuse milky/watery urine, great apathy); (2) Uranium nitricum (marked glycosuria, emaciation, oedema, gastric ulcer, enormous thirst); (3) Syzygium jambolanum (high sugar & specific gravity, intense thirst, prickly heat/ulcers); (4) Lactic acid (profuse saccharine urine + rheumatic joint pains + morning nausea); (5) Arsenicum / Argentum met. / Natrum sulph.',
        ],
      },
    ],
  },

  pm_ascariasis: {
    title: 'Ascariasis (Roundworm Infestation): Symptoms, Prevention, Complications & 4 Homoeopathic Drugs',
    definition:
      'Ascariasis is the commonest human intestinal helminthiasis caused by the large nematode Ascaris lumbricoides, acquired by ingesting embryonated eggs via faecally contaminated food, water, or soil.',
    sections: [
      {
        heading: '1. Clinical Features & Complications',
        bullets: [
          'Pulmonary Phase (Loeffler’s Syndrome — larval migration): Fever, dry cough, wheezing, blood-tinged sputum, eosinophilia, fleeting chest X-ray shadows.',
          'Intestinal Phase: Periumbilical colicky abdominal pain, anorexia or voracious erratic appetite, pot-belly, grinding of teeth at night, nose-picking, nausea, malnutrition/stunted growth, passage of adult worms in stool or vomitus.',
          'Complications: Mechanical INTESTINAL OBSTRUCTION (bolus of worms in terminal ileum), intussusception, volvulus, appendicitis, biliary ascariasis (obstructive jaundice, cholangitis), and acute pancreatitis.',
        ],
      },
      {
        heading: '2. Community Prevention & Four Homoeopathic Drugs',
        bullets: [
          'Community Prevention: Sanitary latrines (no open defecation), handwashing with soap before meals/after toilet, thorough washing/peeling of raw vegetables, safe drinking water, periodic mass deworming in schoolchildren.',
          'Four Key Homoeopathic Drugs: (1) Cina maritima, (2) Santoninum, (3) Teucrium marum verum, (4) Spigelia (also Sulphur, Merc. sol., Chelone).',
        ],
      },
    ],
  },

  pm_hyperpyrexia: {
    title: 'Hyperpyrexia: Three Causes, Clinical Features & Management (with Homoeopathy)',
    definition:
      'Hyperpyrexia is an extreme, life-threatening elevation of core body temperature exceeding 41.5°C (106.7°F), risking rapid cerebral oedema, seizures, multiorgan failure, and death.',
    sections: [
      {
        heading: '1. Three Major Diseases Causing Hyperpyrexia',
        bullets: [
          '1. Heat Stroke (Sunstroke / Environmental hyperthermia)',
          '2. Cerebral Malaria (Plasmodium falciparum)',
          '3. Pontine / Intracranial Haemorrhage (or Septic Shock / Meningitis / Thyroid Storm)',
        ],
      },
      {
        heading: '2. Clinical Features & Management of Two Conditions',
        bullets: [
          'A. Heat Stroke: Core temp > 41°C, hot dry flushed skin (anhidrosis), throbbing headache, delirium, seizures, tachycardia, shock. Management: Immediate move to shade, tepid water sponging + evaporative fanning, ice packs to axilla/groin/neck, IV cold isotonic saline; Homoeopathic remedies: Glonoine (surging throbbing head, carotids hammering), Belladonna (fiery red face, dilated pupils, delirium), Natrum carb.',
          'B. Cerebral Malaria (P. falciparum): Unarousable coma/convulsions, hyperpyrexia, jaundice, hypoglycaemia, blackwater fever. Management: Emergency IV Artesunate, rapid external cooling, IV dextrose, airway care; Homoeopathic adjuncts: Belladonna, China, Chininum sulph., Cedron, Natrum mur.',
        ],
      },
    ],
  },

  pm_case_60f_anasarca_anaemia: {
    title: 'Clinical Case: 60-Year-Old Female with Anasarca, Dyspnoea, Fatigue & White Sclera',
    sections: [
      {
        heading: '1. Clinical Impression & Differential Diagnosis',
        bullets: [
          'Primary Provisional Diagnosis: SEVERE ANAEMIA LEADING TO HIGH-OUTPUT CONGESTIVE HEART FAILURE (note: "white sclera" indicates marked pallor/severe anaemia without jaundice, OR pearly-white sclera of severe iron-deficiency/nephrotic hypoalbuminaemia).',
          'Key Differential Diagnoses: (1) Congestive Heart Failure (CCF) secondary to severe anaemia / ischaemic or hypertensive heart disease, (2) Nephrotic Syndrome / Chronic Kidney Disease (facial + generalized oedema, anaemia), (3) Hypothyroidism / Myxoedema (non-pitting puffiness, fatigue, anaemia), (4) Chronic Liver Disease / Hypoproteinaemia (usually icteric sclera, so less likely with white sclera).',
        ],
      },
      {
        heading: '2. Stepwise Investigations',
        bullets: [
          'Haematology: CBC, Hb, peripheral blood smear, reticulocyte count, serum iron/ferritin/TIBC, Vitamin B12/folate, stool for occult blood (rule out GI malignancy in a 60-year-old!).',
          'Cardiac: ECG, Chest X-ray (cardiomegaly, pulmonary venous congestion), 2D Echocardiography, BNP/NT-proBNP.',
          'Renal, Hepatic & Endocrine: Urinalysis + 24-hour urine protein, RFT (urea/creatinine/electrolytes), LFT & serum albumin, Thyroid profile (TSH, Free T4), USG abdomen.',
        ],
      },
      {
        heading: '3. General & Homoeopathic Management',
        bullets: [
          'General: Bed rest in propped-up (Fowler’s) position, low-salt & fluid-restricted diet, oxygen if hypoxic, treat root cause of anaemia/cardiac failure (packed RBC transfusion cautiously with diuretic cover if Hb < 6 g/dL with CHF).',
          'Homoeopathic Therapeutics: Arsenicum album (anasarca, dyspnoea < midnight, extreme fatigue, restlessness, thirsty for sips); Apis mellifica (puffy waxy oedema, thirstless, < heat); Digitalis (slow weak irregular pulse, cardiac dropsy); Ferrum met. / China / Acetic acid / Crataegus.',
        ],
      },
    ],
  },

  pm_case_30m_hypothyroidism: {
    title: 'Clinical Case: 30-Year-Old Male with Dry Skin, Oedema, Weight Gain, Alopecia, Cold Intolerance & Weak Libido',
    sections: [
      {
        heading: '1. Primary Diagnosis & Differential Diagnosis',
        bullets: [
          'Primary Diagnosis: PRIMARY HYPOTHYROIDISM (MYXOEDEMA) — classical constellation of cold intolerance, weight gain, non-pitting mucinous oedema, dry coarse skin, diffuse hair fall (including outer third of eyebrows), and decreased libido.',
          'Differential Diagnosis: (1) Nephrotic syndrome (pitting oedema, proteinuria), (2) Cushing’s syndrome (central obesity, striae, hypertension), (3) Pituitary insufficiency (secondary hypothyroidism + hypogonadism), (4) Severe Iron-deficiency anaemia / Depression.',
        ],
      },
      {
        heading: '2. Investigations',
        bullets: [
          'Thyroid Function Tests: Serum TSH (markedly ELEVATED in primary hypothyroidism), Free T4 & Free T3 (LOW).',
          'Autoimmune & Metabolic: Anti-TPO & Anti-thyroglobulin antibodies (Hashimoto’s thyroiditis), Fasting Lipid Profile (hypercholesterolaemia), CBC (normocytic/macrocytic anaemia), Serum CPK (raised), ECG (sinus bradycardia, low-voltage QRS), USG neck/thyroid.',
        ],
      },
      {
        heading: '3. General & Homoeopathic Management',
        bullets: [
          'General: Balanced iodine-sufficient diet, avoid excessive raw goitrogens, regular exercise, monitor TSH every 6–8 weeks, levothyroxine replacement if overt severe myxoedema.',
          'Homoeopathic Management: Calcarea carbonica (fat, fair, flabby, chilly, weight gain, sluggish metabolism, profuse head sweat); Graphites (chilly, obese, dry cracked skin, constipation, dullness); Sepia (weak libido, hair fall, chilly, indifferent); Thyroidinum (intercurrent sarcode for myxoedematous dry skin, fatigue, hair loss); Kali carb. / Pulsatilla / Lycopodium.',
        ],
      },
    ],
  },

  pm_myxedema_hypothyroidism: {
    title: 'Myxoedema (Adult Hypothyroidism): Causes, Clinical Features, Diagnosis & Management',
    definition:
      'Myxoedema is severe adult hypothyroidism characterized by accumulation of hydrophilic mucopolysaccharides (hyaluronic acid) in dermal and subcutaneous tissues producing non-pitting oedema alongside generalized slowing of all metabolic processes.',
    sections: [
      {
        heading: '1. Etiology & Clinical Features',
        bullets: [
          'Causes: Primary (Hashimoto’s autoimmune thyroiditis — commonest, iodine deficiency, post-thyroidectomy/radioiodine, drugs like lithium/amiodarone) or Secondary (pituitary/hypothalamic disease).',
          'Clinical Features: Cold intolerance, weight gain despite poor appetite, puffy mask-like face, periorbital non-pitting oedema, coarse dry scaly skin, brittle hair with loss of outer 1/3rd of eyebrows (Queen Anne’s sign), hoarse deep voice, macroglossia, bradycardia, constipation, menorrhagia, sluggishness/depression, carpal tunnel syndrome, and delayed relaxation of ankle jerk (Woltman’s sign).',
        ],
      },
      {
        heading: '2. Diagnosis & Management',
        bullets: [
          'Investigations: Elevated TSH + low Free T4, Anti-TPO antibodies, elevated cholesterol/LDL, ECG (low voltage, bradycardia).',
          'Management: Oral Levothyroxine sodium (started low & titrated slowly in elderly/cardiac patients); Homoeopathic constitutional remedies: Calcarea carb., Graphites, Thyroidinum, Kali carb., Sepia, Baryta carb.',
        ],
      },
    ],
  },

  pm_ca_esophagus: {
    title: 'Carcinoma of Oesophagus: Etiology, Clinical Features, Investigations & Management',
    definition:
      'Carcinoma of the oesophagus is a malignant neoplasm arising from oesophageal mucosa—predominantly Squamous Cell Carcinoma (middle/upper 1/3rd, commonest in India) or Adenocarcinoma (lower 1/3rd, arising from Barrett’s oesophagus).',
    sections: [
      {
        heading: '1. Etiology & Clinical Features',
        bullets: [
          'Risk Factors: Tobacco smoking/chewing, alcohol, very hot beverages, nitrosamines, achalasia cardia, corrosive stricture, Plummer-Vinson syndrome (SCC); chronic GERD, Barrett’s oesophagus, obesity (Adenocarcinoma).',
          'Clinical Features: PROGRESSIVE PAINLESS DYSPHAGIA (initially to solids, then semi-solids, finally liquids — cardinal symptom!), rapid weight loss & cachexia, odynophagia, regurgitation of undigested food, retrosternal pain, hoarseness (recurrent laryngeal nerve invasion), cough on swallowing (tracheo-oesophageal fistula), Virchow’s left supraclavicular node.',
        ],
      },
      {
        heading: '2. Investigations & Management',
        bullets: [
          'Investigations: Upper GI Endoscopy + multiple biopsies (diagnostic gold standard), Barium swallow ("rat-tail" or irregular "apple-core" stricture with proximal dilatation), Contrast CT chest/abdomen & PET-CT for staging, Endoscopic Ultrasound (EUS).',
          'Management: Early resectable disease → neoadjuvant chemoradiation + oesophagectomy; advanced/unresectable → palliative radiotherapy/chemotherapy, self-expanding metallic stent (SEMS) for dysphagia, nutritional gastrostomy/jejunostomy; Homoeopathic palliative support: Condurango (stricture & burning pain), Arsenicum album, Hydrastis, Carbo animalis, Cadmium sulph.',
        ],
      },
    ],
  },

  pm_addisons_disease: {
    title: 'Addison’s Disease (Primary Adrenal Insufficiency): Causes, C/F, Diagnosis, Complications & Management',
    definition:
      'Addison’s disease is primary chronic adrenocortical insufficiency causing deficient production of glucocorticoids (cortisol), mineralocorticoids (aldosterone), and adrenal androgens.',
    sections: [
      {
        heading: '1. Etiology & Clinical Features',
        bullets: [
          'Causes: Autoimmune adrenalitis (commonest in West), Tuberculosis of adrenals (very important in India), HIV/fungal infections, bilateral adrenal haemorrhage (Waterhouse-Friderichsen syndrome), metastases, abrupt steroid withdrawal (secondary).',
          'Clinical Features: Progressive asthenia/fatigue, anorexia, weight loss, POSTURAL HYPOTENSION & dizziness, SALT CRAVING, nausea/vomiting/abdominal pain, hypoglycaemia, and hallmark BRONZE HYPERPIGMENTATION of skin creases (palmar creases), buccal mucosa, knuckles, nipples, and old scars (due to excess ACTH/MSH).',
        ],
      },
      {
        heading: '2. Diagnosis, Complications, Prognosis & Management',
        bullets: [
          'Investigations: Hyponatraemia, hyperkalaemia, mild metabolic acidosis, hypoglycaemia, eosinophilia; LOW morning (8 AM) serum cortisol + HIGH plasma ACTH; Short Synacthen (ACTH stimulation) test fails to raise cortisol (confirmatory); CT adrenals (calcification in TB).',
          'Complications: ADDISONIAN (ADRENAL) CRISIS — refractory shock, severe hyponatraemia, coma triggered by infection/trauma/surgery (medical emergency!).',
          'Management & Prognosis: Lifelong physiological hormone replacement (oral Hydrocortisone + Fludrocortisone), steroid alert card, double dose during illness/stress; Emergency IV hydrocortisone + 0.9% saline + dextrose in crisis. Prognosis is good with faithful replacement. Homoeopathic supportive remedies: Natrum mur., Argentum nitricum, Arsenicum album, Sepia, Calcarea carb.',
        ],
      },
    ],
  },

  pm_hodgkins_disease: {
    title: 'Hodgkin’s Disease (Hodgkin Lymphoma): Causes, C/F, D/D, Prognosis & Management',
    definition:
      'Hodgkin lymphoma is a clonal B-cell lymphoid malignancy characterized histopathologically by giant binucleated REED-STERNBERG (owl-eye) cells within a rich reactive inflammatory background.',
    sections: [
      {
        heading: '1. Etiology, Subtypes & Clinical Features',
        bullets: [
          'Etiology: Strong association with Epstein-Barr Virus (EBV), bimodal age peaks (15–35 yrs & >55 yrs), genetic/immune factors. WHO Subtypes: Nodular sclerosis (commonest), Mixed cellularity, Lymphocyte-rich, Lymphocyte-depleted.',
          'Clinical Features: Painless, firm, rubbery, discrete CERVICAL/SUPRACLAVICULAR LYMPHADENOPATHY (70%), mediastinal widening, hepatosplenomegaly; "B" Symptoms (fever >38°C including cyclic Pel-Ebstein fever, drenching night sweats, >10% weight loss in 6 months); severe pruritus and classic ALCOHOL-INDUCED LYMPH NODE PAIN.',
        ],
      },
      {
        heading: '2. Differential Diagnosis, Investigations, Prognosis & Management',
        bullets: [
          'D/D: Non-Hodgkin lymphoma (NHL), tuberculous lymphadenitis (matted), chronic lymphocytic leukaemia, infectious mononucleosis, metastatic carcinoma, sarcoidosis.',
          'Investigations: Excisional lymph node biopsy (Reed-Sternberg cells, CD15+, CD30+ — diagnostic!), Ann Arbor staging via PET-CT, CBC, ESR, LDH, bone marrow biopsy.',
          'Management & Prognosis: Highly curable (>80–90% 5-yr survival in early stages) using ABVD chemotherapy ± involved-field radiotherapy. Homoeopathic palliative adjuncts: Arsenicum iod., Calcarea fluor., Conium, Baryta iod., Carcinosin.',
        ],
      },
    ],
  },

  pm_pem_malnutrition: {
    title: 'Protein-Energy Malnutrition (PEM — Kwashiorkor & Marasmus): Features, Prevention & Management',
    definition:
      'Protein-Energy Malnutrition (PEM) is a spectrum of paediatric nutritional deficiency states ranging from Marasmus (severe calorie & protein deficit) to Kwashiorkor (predominant protein deficiency with adequate/moderate carbohydrate calories).',
    sections: [
      {
        heading: '1. Marasmus vs Kwashiorkor Comparison',
        table: {
          headers: ['Feature', 'Marasmus', 'Kwashiorkor'],
          rows: [
            ['Age & Weight', 'Usually < 1 year; weight < 60% expected.', '1–3 years (post-weaning); weight 60–80% expected (masked by oedema).'],
            ['Oedema & Face', 'NO oedema; "old-man / monkey facies", sunken cheeks, loose hanging skin folds.', 'PITTING OEDEMA (feet → moon face); fatty hepatomegaly.'],
            ['Muscle & Fat', 'Severe muscle wasting + complete loss of subcutaneous fat.', 'Muscle wasting present; some subcutaneous fat preserved.'],
            ['Appetite & Mood', 'Alert, irritable, RAVENOUS appetite.', 'Apathetic, lethargic, miserable, ANOREXIC.'],
            ['Hair & Skin', 'Dry thin hair; no major dermatosis.', 'Sparse depigmented reddish "flag-sign" hair; flaky-paint dermatosis.'],
          ],
        },
      },
      {
        heading: '2. Management, Prevention & Homoeopathic Therapeutics',
        bullets: [
          'WHO 10-Step Management: Treat/prevent hypoglycaemia, hypothermia, dehydration (ReSoMal), electrolyte imbalance, infections, and micronutrient deficiencies (Vitamin A, zinc, folate); cautious refeeding (F-75 starter → F-100 catch-up formula); sensory stimulation.',
          'Prevention: Exclusive breastfeeding for 6 months, timely energy/protein-dense complementary feeding, growth monitoring (ICDS/Anganwadi), immunization, ORS for diarrhoea.',
          'Homoeopathic Therapeutics: Abrotanum (emaciation of legs, weak neck cannot hold head up, ravenous appetite); Natrum muriaticum (emaciation of neck, craves salt); Iodum (ravenous hunger yet wastes away); Calcarea phos. / Silicea / Sanicula / Sulphur.',
        ],
      },
    ],
  },

  pm_generalized_lymphadenopathy: {
    title: 'Generalized Lymphadenopathy: Causes, Investigations & Management',
    definition:
      'Generalized lymphadenopathy is defined as enlargement of two or more non-contiguous lymph node groups (cervical, axillary, inguinal, mediastinal/abdominal).',
    sections: [
      {
        heading: '1. Major Etiological Causes',
        bullets: [
          'Infections: Tuberculosis (disseminated), HIV/AIDS (persistent generalized lymphadenopathy), infectious mononucleosis (EBV), secondary syphilis, brucellosis, toxoplasmosis, kala-azar.',
          'Haematological Malignancies: Hodgkin lymphoma, Non-Hodgkin lymphoma, Acute & Chronic Lymphocytic Leukaemia (ALL/CLL).',
          'Autoimmune / Drugs / Storage: SLE, rheumatoid arthritis (Still’s disease), sarcoidosis, phenytoin-induced pseudolymphoma, serum sickness.',
        ],
      },
      {
        heading: '2. Four Crucial Diagnostic Investigations & Management (e.g., Tuberculous Lymphadenitis)',
        bullets: [
          'Key Investigations: (1) CBC with peripheral smear & ESR (leukaemia/infection), (2) Serology — HIV, VDRL, Paul-Bunnell, ANA, (3) Chest X-ray & USG/CT abdomen (mediastinal/mesenteric nodes, hepatosplenomegaly), (4) FNAC / Excisional Lymph Node Biopsy with AFB/CBNAAT/immunohistochemistry (definitive gold standard).',
          'Management of Tuberculous Lymphadenitis: Standard 6-month ATT (2HRZE + 4HR), high-protein diet; Homoeopathic constitutional support: Calcarea carb., Calcarea iod., Baryta carb., Silicea, Tuberculinum, Bacillinum.',
        ],
      },
    ],
  },

  pm_tropical_eosinophilia: {
    title: 'Tropical Pulmonary Eosinophilia (TPE): Clinical, Radiological & Homoeopathic Management',
    definition:
      'Tropical pulmonary eosinophilia is a severe immunological hyper-responsiveness syndrome to microfilariae of Wuchereria bancrofti or Brugia malayi trapped in pulmonary capillaries, presenting with paroxysmal nocturnal asthma and massive peripheral eosinophilia.',
    sections: [
      {
        heading: '1. Clinical Features & Radiological Findings',
        bullets: [
          'Clinical Features: Paroxysmal dry/productive cough & wheezing characteristically WORSE AT NIGHT, low-grade fever, weight loss, fatigue, and diffuse bilateral rhonchi/crepitations.',
          'Radiological Features (Chest X-ray): Diffuse bilateral MILIARY MOTTLING (1–3 mm nodular opacities predominantly in mid and lower lung zones), increased bronchovascular markings, and hilar prominence (often mimicking miliary TB, clearing rapidly with therapy).',
          'Diagnostic Criteria: Absolute eosinophil count > 3,000/µL, markedly elevated serum IgE (>1,000 IU/mL), high anti-filarial antibody titres, and dramatic response to DEC.',
        ],
      },
      {
        heading: '2. Management & Homoeopathic Treatment',
        bullets: [
          'Standard Care: Diethylcarbamazine (DEC 6 mg/kg/day for 21 days); mosquito control.',
          'Homoeopathic Therapeutics: Arsenicum album (nocturnal suffocative wheezing < midnight, restlessness); Kali carbonicum (2–4 AM asthma); Blatta orientalis; Ipecacuanha; Phosphorus; Natrum sulphuricum.',
        ],
      },
    ],
  },

  pm_progressive_emaciation: {
    title: 'Approach to Progressive Emaciation (Unexplained Weight Loss)',
    sections: [
      {
        heading: '1. Major Etiological Causes',
        bullets: [
          'Chronic Infections: Pulmonary/abdominal tuberculosis, HIV/AIDS, chronic parasitic infestations, infective endocarditis.',
          'Malignancies: Occult GI, lung, haematological (lymphoma/leukaemia), pancreatic, or hepatic cancers.',
          'Endocrine & Metabolic: Uncontrolled Diabetes Mellitus (Type 1), Hyperthyroidism/Thyrotoxicosis, Addison’s disease, phaeochromocytoma.',
          'GI & Malabsorption: Celiac disease, chronic pancreatitis, Crohn’s disease, peptic stricture.',
          'Psychiatric & Social: Severe depression, anorexia nervosa, poverty/malnutrition, chronic alcoholism.',
        ],
      },
      {
        heading: '2. Investigation & Homoeopathic Approach When Diagnosis is Unclear',
        bullets: [
          'Stepwise Investigations: Detailed dietary/systemic history, CBC, ESR, FBS/HbA1c, TSH, LFT, RFT, HIV, stool exam, Chest X-ray, USG abdomen, upper/lower GI endoscopy or CT scan as clues dictate.',
          'Homoeopathic Individualization (Organon §7, §18, §153): Even before a nosological label is confirmed, homoeopathy treats the sick individual on the verified Totality of Symptoms (mental generals, thermal state, appetite vs emaciation pattern, miasmatic background): Abrotanum (legs waste first, ravenous appetite), Iodum (hot, ravenous, wastes away), Natrum mur. (neck wastes, craves salt, grief), Tuberculinum (tubercular taint, catches cold), Calcarea phos., Arsenicum album, Phosphorus.',
        ],
      },
    ],
  },

  pm_intestinal_tb: {
    title: 'Abdominal / Intestinal Tuberculosis: Etiology, Clinical Features, Investigations, D/D & Management',
    definition:
      'Abdominal tuberculosis is chronic granulomatous infection of the gastrointestinal tract (most commonly the ILEOCAECAL region), peritoneum, mesenteric lymph nodes, or solid viscera caused by Mycobacterium tuberculosis.',
    sections: [
      {
        heading: '1. Pathological Types & Clinical Features',
        bullets: [
          'Types: Ulcerative (transverse ulcers → strictures/obstruction), Hyperplastic ileocaecal mass (mimics Crohn’s/carcinoma), Peritoneal (wet ascitic OR dry plastic/fibroadhesive with "doughy abdomen"), and Mesenteric lymphadenitis (tabes mesenterica).',
          'Clinical Features: Chronic low-grade evening fever with night sweats, weight loss, anorexia, colicky right iliac fossa (RIF) or periumbilical pain, alternating diarrhoea and constipation, abdominal distension.',
          'Abdominal Examination: Tender, firm, mobile/fixed lump in RIF; "doughy" feel of abdomen (plastic peritonitis); shifting dullness/fluid thrill (ascites); visible peristalsis in subacute obstruction.',
        ],
      },
      {
        heading: '2. Investigations, Differential Diagnosis, Complications & Management',
        bullets: [
          'Investigations: CBC/ESR, Mantoux, Chest X-ray (coexisting pulmonary TB), USG/Contrast CT abdomen (bowel wall thickening, necrotic mesenteric nodes, omental caking), Ascitic fluid ADA (>39 U/L — high sensitivity) & lymphocytic exudate (SAAG <1.1), Colonoscopy with ileocaecal biopsy & CBNAAT/GeneXpert, diagnostic laparoscopy.',
          'D/D: Crohn’s disease, carcinoma caecum, amoeboma, appendicular mass, lymphoma.',
          'Complications: Subacute/acute intestinal obstruction, perforation peritonitis, enterocutaneous fistula, malabsorption.',
          'Management: Standard 6-month ATT (2HRZE + 4HR), surgery only for obstruction/perforation; high-protein diet. Homoeopathic adjuncts: Tuberculinum / Bacillinum (intercurrent), Calcarea carb., Calcarea phos., Abrotanum, China, Arsenicum iod., Phosphorus.',
        ],
      },
    ],
  },

  pm_enteric_typhoid: {
    title: 'Enteric Fever (Typhoid): Etiology, Pathogenesis, C/F, Complications, Diagnosis & Management',
    definition:
      'Enteric fever is an acute systemic bacterial infection caused by Salmonella enterica serovar Typhi (and Paratyphi A/B/C), transmitted via faecally contaminated food and water.',
    sections: [
      {
        heading: '1. Pathogenesis & Week-by-Week Clinical Features',
        bullets: [
          'Pathogenesis: Ingested bacilli invade Peyer’s patches of terminal ileum → mesenteric lymph nodes → primary bacteraemia → reticuloendothelial multiplication (liver/spleen/bone marrow) → secondary bacteraemia + necrosis/ulceration of Peyer’s patches (longitudinal ulcers along antimesenteric border).',
          'Week 1: Insidious step-ladder rising fever, severe frontal headache, malaise, relative bradycardia (Faget’s sign), coated tongue with red tip/edges, constipation (or pea-soup diarrhoea).',
          'Week 2: Sustained high fever (103–104°F), rose spots on trunk (blanching pink macules), soft tender splenomegaly, abdominal distension, "typhoid state" (muttering delirium, apathy).',
          'Week 3: Peak risk of complications — INTESTINAL HAEMORRHAGE (melaena) and ILEAL PERFORATION (sudden right iliac pain, shock, gas under diaphragm); toxemia.',
          'Week 4: Gradual defervescence by lysis or chronic carrier state (gallbladder).',
        ],
      },
      {
        heading: '2. Investigations, Management & Homoeopathic Therapeutics',
        bullets: [
          'Investigations (BASU mnemonic): Week 1 — Blood culture (gold standard, >80% positive) & Typhidot IgM; Week 2 — Agglutination (Widal test: O ≥1:160 / 4-fold rise); Week 3 — Stool culture; Week 4 — Urine culture; CBC shows leukopenia with relative lymphocytosis & absent eosinophils.',
          'General Management: Soft low-residue high-calorie diet, hydration, isolation/disinfection of excreta, appropriate antibiotics (Ceftriaxone/Azithromycin per sensitivity), surgical emergency care for perforation.',
          'Homoeopathic Therapeutics: Baptisia tinctoria (besotted dark-red face, offensive breath/stool, feels body scattered in bed, falls asleep while answering); Bryonia (gradual onset, dry lips, thirsty, wants to lie still); Rhus tox. (red triangular tip of tongue, restless, diarrhoea); Muriatic acid (extreme prostration sliding down in bed); Arsenicum album / Pyrogenium.',
        ],
      },
    ],
  },

  pm_filariasis: {
    title: 'Filariasis (Lymphatic Filariasis): Symptoms, Investigations, Prevention & Management',
    definition:
      'Lymphatic filariasis is a vector-borne parasitic disease caused primarily by Wuchereria bancrofti (90%) and Brugia malayi, transmitted by night-biting Culex quinquefasciatus mosquitoes.',
    sections: [
      {
        heading: '1. Clinical Features & Investigations',
        bullets: [
          'Acute Stage (Adenolymphangitis): Recurrent episodic high filarial fever with rigors, painful retrograde lymphangitis, tender inguinal/axillary lymphadenitis, acute epididymo-orchitis and funiculitis.',
          'Chronic Obstructive Stage: Hydrocele, chyluria (milky urine), progressive non-pitting lymphoedema of lower limbs/scrotum/breasts advancing to ELEPHANTIASIS (thickened, hyperkeratotic, fissured, warty skin).',
          'Investigations: Nocturnal peripheral thick blood smear (10 PM–2 AM for microfilariae — nocturnal periodicity), rapid immunochromatographic Filarial Antigen Test (ICT — anytime), DEC provocation test, USG scrotum ("filarial dance sign"), eosinophilia.',
        ],
      },
      {
        heading: '2. Prevention, General & Homoeopathic Management',
        bullets: [
          'Prevention & General: Annual Mass Drug Administration (DEC + Albendazole ± Ivermectin), mosquito control, meticulous limb hygiene/washing, elevation & compression bandages to prevent secondary bacterial cellulitis.',
          'Homoeopathic Therapeutics: Hydrocotyle asiatica (thickened, scaly, elephantoid hypertrophy of skin); Silicea (chronic induration, fistulae, suppurating glands); Apis mellifica (acute burning rosy oedema); Rhus tox. / Pulsatilla / Sulphur / Thuja (sycotic-syphilitic miasmatic base).',
        ],
      },
    ],
  },

  // ===================== 2015 PAPER 1 Q2 — TEN CLINICAL PROBABILITIES =====================
  pm_prob_2015_a: { title: '(a) Koilonychia with Facial Edema', sections: [{ heading: 'Clinical Probability', bullets: ['Probable Diagnoses: Severe IRON DEFICIENCY ANAEMIA (with hypoproteinaemic/anaemic heart-failure facial puffiness) or Plummer-Vinson syndrome with associated renal/nutritional oedema.'] }] },
  pm_prob_2015_b: { title: '(b) Stony Dull Sound on Chest Percussion', sections: [{ heading: 'Clinical Probability', bullets: ['Pathognomonic of PLEURAL EFFUSION (or Empyema / Haemothorax / Hydrothorax — fluid in pleural cavity).'] }] },
  pm_prob_2015_c: { title: '(c) Diffuse Apex-Beat', sections: [{ heading: 'Clinical Probability', bullets: ['Seen in LEFT VENTRICULAR DILATATION / Volume Overload (Aortic regurgitation, Mitral regurgitation, Dilated Cardiomyopathy, Congestive Heart Failure, or Pericardial effusion — feeble/diffuse).'] }] },
  pm_prob_2015_d: { title: '(d) Stridor is Heard', sections: [{ heading: 'Clinical Probability', bullets: ['Indicates UPPER AIRWAY / LARYNGEAL OR TRACHEAL OBSTRUCTION: Acute epiglottitis, viral croup (laryngotracheobronchitis), foreign body aspiration, laryngeal oedema/anaphylaxis, vocal cord palsy, or laryngeal/tracheal tumour.'] }] },
  pm_prob_2015_e: { title: '(e) Visible Pulsation of Carotid & Neck Vessels', sections: [{ heading: 'Clinical Probability', bullets: ['"Corrigan’s Sign" (dancing carotids): Classic of AORTIC REGURGITATION (AR); also hyperdynamic circulation (severe anaemia, thyrotoxicosis, beriberi, PDA, coarctation of aorta); venous pulsations in Tricuspid Regurgitation & CHF.'] }] },
  pm_prob_2015_f: { title: '(f) Abrupt Fall in Platelet Count (with Normal Range)', sections: [{ heading: 'Clinical Probability & Normal Count', bullets: ['Normal Platelet Count: 1,50,000 to 4,50,000 / µL (1.5–4.5 lakhs/mm³).', 'Abrupt Fall (Thrombocytopenia): Dengue Haemorrhagic Fever (DHF), Falciparum malaria, Immune Thrombocytopenic Purpura (ITP), DIC / Septicaemia, Acute leukaemia, Aplastic anaemia, Hypersplenism, or Drug-induced (heparin/quinine).'] }] },
  pm_prob_2015_g: { title: '(g) Bleeding Gums — Commonest Blood Disease', sections: [{ heading: 'Clinical Probability', bullets: ['Commonest Haematological Causes: ACUTE MYELOID LEUKAEMIA (especially AML-M4/M5 — gum hypertrophy + bleeding), Thrombocytopenic Purpura (ITP), Aplastic Anaemia (and Vitamin C deficiency / Scurvy as nutritional cause).'] }] },
  pm_prob_2015_h: { title: '(h) Hooking Method is Done to Elicit...', sections: [{ heading: 'Clinical Probability', bullets: ['Answer: PALPATION OF THE LIVER EDGE (or Gallbladder / Murphy’s sign — Middleton’s hooking method is also used for spleen; classically Hooking Method at right costal margin elicits the lower border of the LIVER in obese patients).'] }] },
  pm_prob_2015_i: { title: '(i) PAS / PSA Test is Done For', sections: [{ heading: 'Clinical Probability', bullets: ['PSA (Prostate-Specific Antigen): Screening, diagnosis, and follow-up of CARCINOMA OF PROSTATE (also elevated in BPH and prostatitis).', 'PAS (Periodic Acid–Schiff) Stain: Histochemical staining for glycogen, mucopolysaccharides, basement membranes, and fungi in tissue biopsies.'] }] },
  pm_prob_2015_j: { title: '(j) Chest Pain + Profuse Blood-Mixed Sputum with Seldom Dyspnoea', sections: [{ heading: 'Clinical Probability', bullets: ['Probable Diagnoses: PULMONARY TUBERCULOSIS (cavitary), BRONCHIECTASIS, Lung Abscess, or Bronchogenic Carcinoma.'] }] },
};
