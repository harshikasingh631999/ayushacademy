import type { ThirdBhmsSurgeryPyqQuestion } from './types';

export const SURGERY_PYQ_2017_AND_2014: ThirdBhmsSurgeryPyqQuestion[] = [
  // =========================================================================
  // PAPER 5: DECEMBER 2017 · CODE P-100 · SUPPLE./MAIN · PAPER I (OLD COURSE)
  // =========================================================================
  {
    id: 'sur-2017-q1',
    year: 2017,
    examSession: 'December 2017',
    paperCode: 'P-100',
    paperLabel: 'Paper I (Old Course)',
    examType: 'Supple./Main Examination',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'burns',
    topicName: 'Burns & Thermal Injuries',
    question: 'What is Burn ? Classify Burn or what is type ? Eetiology clinical feature and management. When shock occurs do to burn and what is complication ?',
    keywords: [
      'Burn Classification',
      'Burn Shock Timing',
      'Parkland Formula',
      'Wallace Rule of Nines',
      'Curling Ulcer',
      'Burn Complications',
    ],
    answer: {
      definition:
        'A **burn** is a coagulative injury of the skin and/or deeper body tissues caused by **heat (dry flame or moist scalds), electricity, chemicals, friction, or radiation**. *(Original question spelling "Eetiology" and "do to burn" preserved verbatim from Paper P-100.)*',
      etiology: [
        '**Thermal (~80%)**: Domestic flame burns (kerosene/gas), **scalds** from hot liquids/steam (commonest in children), contact with hot metal.',
        '**Electrical**: High-voltage (>1000 V) deep tissue/muscle destruction and low-voltage domestic shocks.',
        '**Chemical**: Strong acids (coagulative necrosis) and strong alkalis (liquefactive necrosis — penetrates deeper).',
        '**Radiation & Inhalational**: UV/radiotherapy and hot smoke inhalation.',
      ],
      classification: {
        summary: 'Classified by **Depth**, **Extent (% TBSA)**, and **Severity**:',
        table: {
          caption: 'Classification of Burns by Depth',
          headers: ['Type / Degree', 'Tissues Involved', 'Key Clinical Appearance', 'Healing'],
          rows: [
            ['**1st Degree (Superficial Epidermal)**', 'Epidermis only', 'Red, dry, painful, **no blisters**', '5–7 days, no scar'],
            ['**2nd Degree Superficial (Partial-Thickness)**', 'Epidermis + papillary dermis', 'Bright pink, **moist painful blisters**, blanches', '10–14 days, minimal scar'],
            ['**2nd Degree Deep (Partial-Thickness)**', 'Epidermis + reticular dermis', 'Mottled white/cherry-red, reduced sensation', '3–6 weeks, **hypertrophic scar**'],
            ['**3rd Degree (Full-Thickness)**', 'Full dermis into subcutis', 'Dry, leathery charred eschar, **painless to pinprick**', 'Requires **excision & SSG**'],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          '**When Does Shock Occur Due to Burn?**\nBurn shock occurs in **two distinct phases**:\n1. **Immediate Primary (Neurogenic) Shock (Within Minutes)**: Transient vasovagal hypotension triggered by excruciating pain and fear.\n2. **True Hypovolaemic (Oligaemic) Burn Shock (Within First 2–24 Hours, peaking at 6–12 Hours)**: Occurs whenever burn extent exceeds **>15% TBSA in adults** or **>10% TBSA in children**. Mediated by massive cytokine-driven **capillary leak**, causing profound plasma exudation into tissues, haemoconcentration, reduced venous return, and organ hypoperfusion.\n3. **Late Septic Shock (After 48–72 Hours / Days 5–14)**: Driven by invasive burn wound sepsis (*Pseudomonas*, MRSA, *Candida*).',
        ],
        bullets: [
          '**Local Features**: Erythema, blistering, weeping plasma, charred eschar, severe pain (partial-thickness) or anaesthesia (full-thickness), progressive oedema.',
          '**Extent Estimation**: **Wallace’s Rule of Nines** (Adults: Head 9%, each Arm 9%, Ant Trunk 18%, Post Trunk 18%, each Leg 18%, Perineum 1%) and **Lund & Browder chart** (children).',
          '**Systemic Shock Features**: Intense thirst, tachycardia, cold clammy skin, restlessness, rapid drop in urine output (<30 mL/hr), and hypotension.',
        ],
      },
      investigations: [
        'CBC & **Haematocrit**, Blood grouping/cross-match, Serum electrolytes, RFT, LFT, **ABG + COHb** (inhalational injury), Chest X-ray, ECG (electrical burns), and **strict hourly urine output**.',
      ],
      managementAndTreatment: [
        {
          heading: 'Comprehensive Burn Management Protocol',
          bullets: [
            '**1. First Aid**: Stop burning, remove clothing/rings, cool with running tap water (15–20°C) for 15–20 minutes (NO ice/home pastes), cover with clean dry cloth.',
            '**2. Airway & ICU Triage**: 100% O₂; early endotracheal intubation for facial/inhalational burns (singed nasal hairs, carbonaceous sputum, stridor).',
            '**3. Fluid Resuscitation (Parkland Formula — >15% Adult / >10% Child)**:\n   - **4 mL × Weight (kg) × % TBSA of Ringer’s Lactate** in first 24 hrs — **half in first 8 hrs** (from time of burn) and **half over next 16 hrs**.\n   - Titrate strictly to maintain **urine output 0.5–1 mL/kg/hr (adults)** or **1–1.5 mL/kg/hr (children)**.',
            '**4. Pain, Ulcer & Tetanus Care**: IV morphine/fentanyl, IV PPI (prevents Curling’s ulcer), TT ± HTIG, NG tube (>20% TBSA).',
            '**5. Local Wound Care & Surgery**: Sterile cleansing, **1% Silver Sulfadiazine** / silver dressings, **emergency escharotomy** for circumferential full-thickness burns, and **early tangential excision + Split-Skin Grafting (SSG)** for deep burns.',
            '**6. Nutrition & Rehab**: Early high-protein/high-calorie enteral diet (Curreri formula), Vitamin C & Zinc, anti-contracture splints, physiotherapy. *(Homoeopathic adjuncts in minor/supportive care: Cantharis, Urtica urens, Causticum.)*',
          ],
        },
      ],
      complications: [
        '**Early (0–48 hrs)**: **Hypovolaemic burn shock**, acute airway oedema/ARDS, **acute kidney injury (ATN)**, hypothermia, hyperkalaemia, and compartment syndrome.',
        '**Intermediate (Days 3–21)**: **Burn wound sepsis & septic shock (commonest cause of mortality)**, **Curling’s ulcer** (upper GI bleed/perforation), paralytic ileus, DVT/PE, and severe catabolic malnutrition.',
        '**Late (Months–Years)**: **Hypertrophic scars & keloids**, **disabling joint/neck contractures**, hypopigmentation/hyperpigmentation, and **Marjolin’s ulcer** (squamous cell carcinoma in chronic burn scar).',
      ],
      conclusion:
        'Recognising that **true hypovolaemic burn shock develops within the first 2–24 hours in burns >15% TBSA** enables life-saving Parkland resuscitation, preventing acute renal failure, sepsis, and long-term burn disability.',
    },
  },
  {
    id: 'sur-2017-q2',
    year: 2017,
    examSession: 'December 2017',
    paperCode: 'P-100',
    paperLabel: 'Paper I (Old Course)',
    examType: 'Supple./Main Examination',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'shock_haemorrhage',
    topicName: 'Shock & Haemorrhage',
    question: "Define shock what are the different type of shock ? How would you clinically 'Monitor' Shock ? Discuss the treatment of shock.",
    keywords: [
      'Types of Shock',
      'Clinical Monitoring of Shock',
      'Urine Output',
      'CVP & Lactate',
      'Shock Index',
      'Shock Treatment',
    ],
    answer: {
      definition:
        '**Shock** is an acute, life-threatening syndrome of **systemic circulatory failure** resulting in **inadequate cellular oxygen delivery and tissue hypoperfusion**, progressing rapidly to anaerobic lactic acidosis and multi-organ failure if untreated.',
      classification: {
        summary: 'Clinically classified into **Four Main Physiological Types** (plus endocrine/mixed variants):',
        items: [
          '**1. Hypovolaemic Shock**: Loss of blood (haemorrhagic — trauma, GI bleed) or plasma/water (burns, cholera, intestinal obstruction).',
          '**2. Cardiogenic Shock**: Primary myocardial pump failure (acute MI, malignant arrhythmias, acute valve rupture, myocarditis).',
          '**3. Distributive (Vasogenic) Shock**: Pathological systemic vasodilation — **Septic shock**, **Anaphylactic shock**, and **Neurogenic shock** (high spinal cord injury).',
          '**4. Obstructive Shock**: Mechanical barrier to cardiac filling or outflow — **Tension pneumothorax**, **cardiac tamponade**, **massive pulmonary embolism**.',
        ],
      },
      clinicalFeatures: {
        paragraphs: [
          '**How to Clinically "Monitor" a Patient in Shock** — Continuous bedside + laboratory + invasive monitoring is vital to judge whether resuscitation is reversing tissue hypoxia:',
        ],
        table: {
          caption: 'Comprehensive Clinical & Haemodynamic Monitoring Parameters in Shock',
          headers: ['Category', 'Parameter Monitored', 'Normal / Target Endpoint & Clinical Significance'],
          rows: [
            [
              '**1. Bedside Clinical (Non-Invasive)**',
              '• **Pulse Rate & Volume**\n• **Blood Pressure & MAP**\n• **Shock Index (HR / SBP)**\n• **Respiratory Rate & SpO₂**\n• **Skin Perfusion & CRT**\n• **Mental Status (GCS / AVPU)**',
              '• Pulse falling toward <90–100/min with fuller volume.\n• **MAP ≥ 65 mmHg** (SBP ≥ 90–100 mmHg).\n• **Shock Index < 0.7** (>1.0 signals severe hypovolaemia).\n• SpO₂ ≥ 94%; warm extremities, **Capillary Refill Time < 2 sec**.\n• Alert, calm, oriented (cerebral perfusion restored).',
            ],
            [
              '**2. Organ-Specific (Gold Standard Bedside)**',
              '• **Hourly Urine Output** (via indwelling Foley catheter with urometer)',
              '• **Most reliable bedside indicator of visceral/renal perfusion**:\n  Target **≥ 0.5 mL/kg/hr (30–50 mL/hr) in adults** and **≥ 1 mL/kg/hr in children**.',
            ],
            [
              '**3. Invasive Haemodynamic**',
              '• **Central Venous Pressure (CVP)**\n• **Invasive Arterial Line (IBP)**\n• **Bedside Echo / IVC Collapsibility**\n• **PCWP / Cardiac Output** (ICU)',
              '• **CVP: 8–12 cm H₂O** (low in hypovolaemia; elevated in cardiogenic/obstructive shock or fluid overload).\n• Beat-to-beat MAP accuracy during vasopressor infusion.',
            ],
            [
              '**4. Metabolic / Laboratory**',
              '• **Serial Serum Lactate**\n• **ABG & Base Deficit**\n• **ScvO₂ (Central Venous O₂ Sat)**\n• **Serial Hb / Haematocrit / Coag**',
              '• **Serum Lactate < 2 mmol/L** (falling lactate confirms resolution of cellular anaerobiosis — best biochemical resuscitation marker!).\n• Base deficit normalising (0 to −2 mEq/L); **ScvO₂ ≥ 70%**.',
            ],
          ],
        },
      },
      investigations: [
        'CBC, Grouping & cross-matching, ABG + Lactate, RFT, LFT, Electrolytes, ECG, Chest X-ray, Bedside FAST/Echo, and Blood cultures.',
      ],
      managementAndTreatment: [
        {
          heading: 'Treatment of Shock (Immediate Resuscitation + Etiological Control)',
          bullets: [
            '**1. General Emergency Measures (ABCDE / VIP)**:\n   - Position flat with legs raised 15–20° (except cardiogenic pulmonary oedema), keep warm (prevent hypothermia).\n   - Clear airway + **100% high-flow Oxygen** (intubate if respiratory failure).\n   - **Two wide-bore (14G–16G) IV lines** → rapid **Ringer’s Lactate / Normal Saline** bolus (1–2 L) in hypovolaemic/septic shock; **cross-matched Packed RBCs + FFP + Platelets (1:1:1)** in severe haemorrhage.',
            '**2. Specific Etiological Therapy**:\n   - **Haemorrhagic**: Immediate surgical/endoscopic haemostasis + **Tranexamic acid 1 g IV**.\n   - **Septic**: **Broad-spectrum IV antibiotics within 1 hour**, surgical source control, **Noradrenaline** (first-line vasopressor, MAP ≥65 mmHg).\n   - **Cardiogenic**: **Dobutamine + Noradrenaline**, urgent PCI/revascularisation, cautious diuretics, IABP.\n   - **Anaphylactic**: Immediate **IM Adrenaline 0.5 mg (1:1000)**, IV fluids, hydrocortisone, antihistamine.\n   - **Obstructive**: Needle decompression + chest tube (tension PTX), pericardiocentesis (tamponade), thrombolysis (massive PE).\n   - **Neurogenic**: Crystalloids + Noradrenaline/Phenylephrine + Atropine for bradycardia.',
            '**3. Correct Acidosis & Electrolytes**: Restore tissue perfusion (resolves lactic acidosis naturally; reserve NaHCO₃ only for extreme pH <7.1).',
            '**4. Homoeopathic Adjuncts (Alongside Emergency ICU Care)**: **Camphora**, **Carbo veg**, **Veratrum album** based on collapse totality.',
          ],
        },
      ],
      complications: [
        'Acute kidney injury, ARDS, DIC, stress gastric ulceration, ischaemic hepatitis, MODS, and cardiac arrest.',
      ],
      conclusion:
        'Effective shock management relies equally on rapid VIP/ABCDE resuscitation, targeted reversal of the primary cause, and disciplined **serial monitoring of hourly urine output, MAP, CVP, and lactate clearance**.',
    },
  },
  {
    id: 'sur-2017-q3',
    year: 2017,
    examSession: 'December 2017',
    paperCode: 'P-100',
    paperLabel: 'Paper I (Old Course)',
    examType: 'Supple./Main Examination',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'gangrene_vascular',
    topicName: 'Gangrene & Vascular Disorders',
    question: 'What is Gangrene ? Discuss its Types, Etiology Clinical Feature and Management.',
    keywords: [
      'Gangrene',
      'Dry Wet Gas Gangrene',
      'Buerger Disease',
      'Line of Demarcation',
      'Surgical Management',
    ],
    answer: {
      definition:
        '**Gangrene** is macroscopic death (necrosis) of tissue in bulk accompanied by bacterial putrefaction, caused by failure of arterial blood supply, venous stasis, or fulminant necrotising infection.',
      etiology: [
        '**Ischaemic / Arterial**: Atherosclerosis (senile), **Thromboangiitis obliterans (Buerger’s disease)**, diabetic angiopathy, embolism, thrombosis, Raynaud’s disease, ergotism.',
        '**Infective**: **Gas gangrene** (*Clostridium perfringens*), **Fournier’s gangrene**, Meleney’s postoperative synergistic gangrene, cancrum oris.',
        '**Traumatic / Mechanical**: Crush trauma, arterial injury, tight plaster/tourniquet, strangulated hernia/volvulus.',
        '**Physical & Chemical**: Frostbite, deep thermal/electrical burns, strong acids/alkalis.',
      ],
      classification: {
        summary: 'Three main clinical types of gangrene:',
        items: [
          '**1. Dry Gangrene**: Slow arterial occlusion (atherosclerosis/Buerger’s), dry shrivelled black mummification, **sharp line of demarcation**, minimal toxaemia.',
          '**2. Wet Gangrene**: Venous + arterial block or severe infection (diabetic foot, strangulated bowel), swollen boggy foul-smelling tissue, **no clear demarcation**, rapid proximal spread with **severe septicaemia**.',
          '**3. Gas Gangrene**: Clostridial anaerobic myonecrosis with **subcutaneous gas crepitus**, copper/bronze skin, sweetish foul smell, and profound shock.',
        ],
      },
      clinicalFeatures: {
        bullets: [
          '**Five Cardinal Signs of Gangrene**: Loss of **pulsation**, loss of **heat** (cold extremity), loss of **sensation**, loss of **function**, and **colour change** (pallor → cyanosis → black mummification/slough).',
          '**Pre-Gangrenous Warning Signs**: **Intermittent claudication** → **Rest pain** (worse at night/elevation, relieved by hanging foot over edge of bed), shiny hairless atrophic skin, brittle nails, absent dorsalis pedis/posterior tibial pulses, and **Buerger’s postural angle (<30°)**. ',
          '**Systemic Contrast**: Dry gangrene remains afebrile and non-toxic; wet/gas gangrene causes high fever, tachycardia, delirium, jaundice (haemolysis in gas gangrene), and septic shock.',
        ],
      },
      investigations: [
        'CBC, **FBS/HbA1c**, Lipid profile, RFT, Wound/blood culture & Gram stain; **ABPI**, **Arterial Colour Doppler**, **CT Angiography / DSA**; **Plain X-ray** (soft-tissue gas / osteomyelitis).',
      ],
      managementAndTreatment: [
        {
          heading: 'Stepwise Management of Gangrene',
          bullets: [
            '**1. General & Risk-Factor Control**: **Complete cessation of smoking**, strict **insulin control** in diabetics, correct anaemia/nutrition, pain control, and **NEVER apply direct heat** to an ischaemic limb.',
            '**2. Dry Gangrene**: Keep part clean, dry, and exposed; antiplatelets (**Aspirin/Clopidogrel**), statins, cilostazol; evaluate for **angioplasty / bypass revascularisation**; once a **clear line of demarcation** forms, perform **conservative elective amputation** at the lowest viable level.',
            '**3. Wet Gangrene (Emergency)**: Aggressive IV fluid resuscitation, **broad-spectrum IV antibiotics**, and **urgent debridement or emergency amputation** well proximal to infection without waiting for demarcation.',
            '**4. Gas Gangrene**: High-dose **IV Penicillin G + Clindamycin**, ICU resuscitation, **emergency radical excision of all dead muscle / open guillotine amputation**, and **Hyperbaric Oxygen Therapy (HBOT)**.',
            '**5. Homoeopathic Adjuncts**: **Secale cornutum** (dry gangrene, cold yet burning, better uncovering), **Arsenicum album** (burning gangrene better heat), **Lachesis / Carbo veg** (septic bluish wet gangrene).',
          ],
        },
      ],
      complications: [
        'Conversion of dry to wet gangrene, septicaemia, septic shock, acute renal failure, secondary haemorrhage, and major limb amputation.',
      ],
      conclusion:
        'Early identification of pre-gangrenous ischaemia permits vascular salvage, while prompt differentiation between dry, wet, and gas gangrene guides life-saving medical and surgical intervention.',
    },
  },
  {
    id: 'sur-2017-q4',
    year: 2017,
    examSession: 'December 2017',
    paperCode: 'P-100',
    paperLabel: 'Paper I (Old Course)',
    examType: 'Supple./Main Examination',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'ophthalmology_systemic',
    topicName: 'Ophthalmology & Systemic Surgery',
    question: 'What is Trachoma ? Give the signs symptoms and management.',
    keywords: [
      'Trachoma',
      'Chlamydia trachomatis',
      'Arlt Line',
      'Herbert Pits',
      'WHO FISTO Grading',
      'SAFE Strategy',
    ],
    answer: {
      definition:
        '**Trachoma** (Egyptian Ophthalmia / Granular Conjunctivitis) is a **chronic, contagious keratoconjunctivitis** caused by **Chlamydia trachomatis (Serotypes A, B, Ba, and C)**, characterised by mixed follicular and papillary hypertrophy of the upper tarsal conjunctiva, corneal pannus, and progressive conjunctival scarring leading to trichiasis and preventable blindness.',
      etiology: [
        '**Causative Organism**: Obligate intracellular bacterium **Chlamydia trachomatis (Serovars A, B, Ba, C)**.',
        '**Mode of Transmission (4 Fs)**: **Fingers** (direct hand-to-eye contact), **Flies** (*Musca sorbens* attracted to ocular/nasal discharges), **Fomites** (shared towels, kajal/surma applicators, bed linen), and **Faces** (crowding).',
        '**Predisposing Factors**: Poverty, poor facial hygiene, scarcity of clean water, dust, hot dry sandy climates, and overcrowding.',
      ],
      classification: {
        summary: 'Globally graded using the **WHO Simplified Trachoma Grading System ("F-I-S-T-O")**:',
        table: {
          caption: 'WHO Simplified Grading of Trachoma (FISTO)',
          headers: ['Grade', 'Full Name', 'Diagnostic Clinical Criterion'],
          rows: [
            ['**TF**', 'Trachomatous Inflammation — Follicular', '**≥ 5 follicles** (each ≥ 0.5 mm) on the **upper tarsal conjunctiva**'],
            ['**TI**', 'Trachomatous Inflammation — Intense', 'Pronounced inflammatory thickening obscuring **> 50% of deep tarsal vessels**'],
            ['**TS**', 'Trachomatous Scarring', 'White fibrous bands/sheets (**Arlt’s line**) on upper tarsal conjunctiva'],
            ['**TT**', 'Trachomatous Trichiasis', '**≥ 1 eyelash rubbing the eyeball** (or evidence of recent epilation)'],
            ['**CO**', 'Corneal Opacity', 'Easily visible corneal opacity over the pupil causing visual impairment (< 6/18)'],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          'Trachoma begins insidiously in childhood (often bilateral) and progresses over decades of repeated re-infection into cicatricial blinding complications in adulthood.',
        ],
        bullets: [
          '**Symptoms**:\n   - **Uncomplicated Active Stage**: Mild foreign-body / gritty sensation, watering (lacrimation), mild mucoid/mucopurulent discharge, redness, and slight photophobia.\n   - **Cicatricial / Complicated Stage**: Severe pain, photophobia, blepharospasm, and progressive **diminution of vision** due to rubbing eyelashes (trichiasis) and corneal ulceration/opacity.',
          '**Conjunctival Signs (Upper Tarsal Predilection)**:\n   - **Sago-grain follicles** (grey-white lymphoid aggregates on upper tarsus & fornix).\n   - **Papillary hypertrophy** (velvety red appearance).\n   - **Arlt’s Line**: Linear horizontal band of **conjunctival scarring** parallel to and 2 mm above the upper lid margin (pathognomonic!).\n   - **Concretions**: Chalky yellow-white degenerated epithelial deposits in palpebral conjunctiva.',
          '**Corneal Signs (Pathognomonic)**:\n   - **Trachomatous Pannus**: Superficial fibrovascular infiltration descending from the **upper limbus** onto the upper cornea (progressive pannus: infiltrate ahead of vessels; regressive pannus: vessels ahead of infiltrate).\n   - **Herbert’s Pits**: Small, depressed, oval translucent pits along the **upper limbus** left behind after limbal follicles heal (100% pathognomonic of healed trachoma!).\n   - **Corneal ulceration** and dense central **corneal opacity (CO)**.',
          '**Lid Sequelae**: **Trichiasis** (inward-turned lashes), **cicatricial entropion**, **symblepharon**, **xerosis** (destruction of goblet cells/lacrimal ducts), and **mechanical ptosis** ("sleepy look").',
        ],
      },
      investigations: [
        '**Clinical diagnosis** (everting the upper eyelid with a loupe/slit lamp) is standard.',
        '**Conjunctival Scraping (Giemsa Stain)**: Demonstrates characteristic basophilic intracytoplasmic **Halberstaedter–Prowazek (HP) inclusion bodies** capping the epithelial nucleus.',
        '**NAAT / PCR** or **Direct Fluorescent Antibody (DFA)** test for *C. trachomatis* antigen.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Vernal Keratoconjunctivitis (Spring Catarrh)**: Intense itching, giant "cobblestone" papillae, ropy discharge, seasonal; NO Arlt’s line or Herbert’s pits.',
          '**Adult Inclusion Conjunctivitis** (Serovars D–K — lower tarsal predominance, no scarring/pannus) and **Adenoviral Follicular Conjunctivitis** (acute watery discharge, pre-auricular node).',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'WHO "SAFE" Strategy (Gold Standard Comprehensive Management)',
          bullets: [
            '**S — Surgery for Trichiasis & Entropion**:\n   - **Bilamellar Tarsal Rotation (BLTR)** or **Trabut’s procedure** to evert the scarred upper lid margin and stop eyelashes abrading the cornea.\n   - **Epilation / Electrolysis / Cryotherapy** for isolated misdirected lashes; **Penetrating Keratoplasty** for dense central corneal opacity (once eye is quiet and moist).',
            '**A — Antibiotics (Eliminate Active Infection)**:\n   - **Drug of Choice (Systemic)**: **Oral Azithromycin — Single Dose 1 g in adults** (20 mg/kg in children) — high compliance and cures active infection.\n   - **Topical Alternative (Infants <6 months / Pregnancy)**: **1% Tetracycline eye ointment** applied twice daily for **6 weeks** (or Erythromycin ointment).',
            '**F — Facial Cleanliness**: Daily washing of children’s faces with clean water to remove ocular/nasal secretions that attract eye-seeking flies.',
            '**E — Environmental Improvement**: Clean water supply, fly control, sanitary latrines, avoiding shared towels/kajal, and health education.',
          ],
        },
        {
          heading: 'Homoeopathic Adjuncts in Trachoma / Granular Lids',
          bullets: [
            '**Argentum nitricum** (profuse purulent discharge, scarlet-red granular lids), **Euphrasia** (acrid lachrymation, photophobia), **Thuja / Pulsatilla / Sulphur** (chronic recurrent granular conjunctivitis — strictly alongside SAFE antibiotic/surgical care to prevent blindness).',
          ],
        },
      ],
      complications: [
        'Trichiasis, cicatricial entropion, corneal abrasion & **secondary bacterial corneal ulcer**, dense **corneal opacity**, severe dry eye (**xerosis**), symblepharon, and irreversible **corneal blindness**.',
      ],
      conclusion:
        'Trachoma is the world’s leading infectious cause of preventable blindness; early recognition of upper tarsal follicles, Arlt’s line, and Herbert’s pits combined with the **WHO SAFE strategy (Azithromycin + lid surgery + hygiene)** achieves complete elimination.',
    },
  },
  {
    id: 'sur-2017-q5',
    year: 2017,
    examSession: 'December 2017',
    paperCode: 'P-100',
    paperLabel: 'Paper I (Old Course)',
    examType: 'Supple./Main Examination',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '5 × 4 = 20',
    topicId: 'ophthalmology_systemic',
    topicName: 'Ophthalmology & Systemic Surgery',
    question: 'Write the short notes on the following :',
    subQuestions: [
      '(a) Hydrocele',
      '(b) Bronchiectasis',
      '(c) Gas Gangrene',
      '(d) Senile Cataract',
    ],
    keywords: [
      'Vaginal Hydrocele',
      'Jaboulay Procedure',
      'Bronchiectasis',
      'Clostridium perfringens',
      'Senile Cataract',
      'Phacoemulsification',
    ],
    answer: {
      definition:
        'This 20-mark short-note question covers four distinct high-yield surgical & ophthalmic conditions: **Hydrocele**, **Bronchiectasis**, **Gas Gangrene**, and **Senile Cataract**.',
      managementAndTreatment: [
        {
          heading: 'Overview',
          paragraphs: [
            'All four 5-mark short notes (a)–(d) are detailed below with etiology, diagnostic signs, investigations, and definitive surgical management.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Hydrocele',
          definition:
            'A **hydrocele** is an abnormal collection of clear, amber-coloured serous fluid within the **tunica vaginalis** (or along a patent remnant of the processus vaginalis) surrounding the testis.',
          etiology: [
            '**Congenital Hydrocele**: Patent processus vaginalis communicating with peritoneal cavity (reduces on lying down).',
            '**Primary (Idiopathic) Vaginal Hydrocele (Commonest)**: Defective fluid absorption by tunica vaginalis in middle-aged/elderly men.',
            '**Secondary Hydrocele**: Secondary to **filariasis (*Wuchereria bancrofti*)**, acute/chronic epididymo-orchitis, tuberculosis, trauma, or **testicular tumour** (always exclude in young males!).',
          ],
          clinicalFeatures: [
            'Painless, smooth, pyriform scrotal swelling; **CAN get above the swelling** (distinguishes from inguinoscrotal hernia), **fluctuation positive**, **NO cough impulse** (except congenital), **brilliantly TRANSILLUMINANT**, and **testis cannot be palpated separately** (surrounded by fluid).',
          ],
          investigations: [
            '**Scrotal Ultrasonography (USG)**: Confirms anechoic fluid collection and rules out underlying **testicular malignancy** or epididymal pathology.',
          ],
          managementAndTreatment: [
            '**Congenital (Infants)**: Observe until 1–2 years (often closes spontaneously); if persistent → **Herniotomy**.',
            '**Adult Primary Hydrocele (Definitive Surgery)**:\n   - **Lord’s Plication**: For small-to-moderate thin-walled hydrocele (minimal dissection/haematoma).\n   - **Jaboulay’s Eversion of Sac**: Incise sac, drain fluid, evert and suture edges behind epididymis (commonest).\n   - **Subtotal Excision of Sac**: For thick-walled/calcified chronic filarial hydrocele.',
            '*Note*: Simple needle aspiration is discouraged due to near-100% recurrence and infection/haematocele risk.',
          ],
          complications: ['Haematocele (bleeding into sac), pyocele (infection), calcification, and testicular pressure atrophy.'],
        },
        {
          label: '(b)',
          title: 'Bronchiectasis',
          definition:
            '**Bronchiectasis** is a chronic, **irreversible, abnormal permanent dilatation and destruction** of the medium-sized **bronchi and bronchioles** accompanied by loss of elastic/muscular walls and chronic suppurative airway infection.',
          etiology: [
            '**Post-infective (Commonest in India)**: Childhood **pulmonary tuberculosis**, measles, pertussis, necrotising pneumonia.',
            '**Congenital / Genetic**: **Cystic fibrosis**, **Kartagener’s syndrome** (primary ciliary dyskinesia: bronchiectasis + sinusitis + situs inversus).',
            '**Obstructive / Immune**: Foreign body, endobronchial tumour, **ABPA** (Allergic Bronchopulmonary Aspergillosis), hypogammaglobulinaemia.',
          ],
          clinicalFeatures: [
            '**Hallmark Symptom**: Chronic productive cough yielding **copious, foul-smelling, purulent sputum** (especially **early morning** or on **postural change**), which classically separates into **three layers** on standing (top frothy, middle clear mucoid, bottom thick purulent sediment).',
            'Recurrent **haemoptysis** ("dry bronchiectasis" in post-TB upper lobes), halitosis, recurrent pneumonia, **coarse leathery basal crepitations** (changing with cough), and **digital clubbing**.',
          ],
          investigations: [
            '**HRCT Chest (Gold Standard)**: Shows **"Signet-ring sign"** (dilated bronchus larger than accompanying pulmonary artery), **"Tram-track" parallel lines**, and lack of bronchial tapering; **Sputum AFB/culture**.',
          ],
          managementAndTreatment: [
            '**Medical (Mainstay)**: Daily **postural drainage & chest physiotherapy**, mucolytics, bronchodilators, **culture-guided antibiotics** during exacerbations (covering *Pseudomonas*, *H. influenzae*), influenza/pneumococcal vaccination.',
            '**Surgical (Lobectomy / Segmentectomy)**: Indicated ONLY for **localised (unilateral/single-lobe) disease** causing refractory life-threatening **massive haemoptysis** or disabling recurrent suppuration despite optimal medical therapy.',
          ],
          complications: ['Massive haemoptysis, lung abscess, empyema, **cor pulmonale**, metastatic **brain abscess**, and **secondary amyloidosis**.'],
        },
        {
          label: '(c)',
          title: 'Gas Gangrene (Clostridial Myonecrosis)',
          definition:
            '**Gas gangrene** is an acute, fulminant, life-threatening **anaerobic necrotising infection of skeletal muscle** caused primarily by **Clostridium perfringens** (also *C. novyi, C. septicum*), characterised by rapid **myonecrosis, gas production (crepitus), and lethal exotoxin shock**.',
          etiology: [
            'Deep, crushed, **soil- or faeces-contaminated lacerated wounds** (road accidents, war injuries, farm trauma, septic abortions, ischaemic amputations) creating **low-oxygen (anaerobic) necrotic muscle** where spores germinate and release **α-toxin (lecithinase C)**.',
          ],
          clinicalFeatures: [
            '**Incubation**: Rapid (12–48 hours post-injury).',
            '**Local**: Sudden, **excruciating, disproportionate wound pain** & tense swelling; pale → **copper/bronze-coloured skin** with haemorrhagic bullae; **thin, brownish, watery, sweetish-foul ("mousy") discharge**; **palpable SUBCUTANEOUS CREPITUS (crackling gas)**.',
            '**Systemic**: Severe tachycardia out of proportion to fever, profound hypotension/shock, **haemolytic jaundice**, acute renal failure, yet patient remains **anxiously alert** until terminal coma.',
          ],
          investigations: [
            '**Clinical emergency — NEVER delay surgery for lab results!** Gram stain of exudate shows **large Gram-positive spore-bearing bacilli with few/NO pus cells**; **Plain X-ray** shows **feathery gas shadows along muscle planes**.',
          ],
          managementAndTreatment: [
            '**1. Emergency ICU Resuscitation**: IV fluids, blood transfusion, vasopressors, correction of acidosis.',
            '**2. High-Dose IV Antibiotics**: **IV Benzylpenicillin (Penicillin G) + IV Clindamycin** (clindamycin inhibits α-toxin synthesis!) + Metronidazole.',
            '**3. Urgent Radical Surgery (Life-Saving)**: Wide decompressive incisions, **excision of ALL dead/non-contractile muscle**, or **emergency open guillotine amputation** for extensive limb involvement; leave wound **WIDE OPEN** (never close primarily!).',
            '**4. Hyperbaric Oxygen Therapy (HBOT)** (where available) inhibits clostridial growth & toxin production.',
          ],
          complications: ['Intravascular haemolysis, acute renal failure, DIC, septic shock, limb loss, and high mortality (25–50%).'],
        },
        {
          label: '(d)',
          title: 'Senile Cataract (Age-Related Cataract)',
          definition:
            '**Senile cataract** is the commonest type of acquired cataract — a **progressive, painless, bilateral (often asymmetrical) opacification of the crystalline lens** occurring in individuals **above 50 years of age** due to age-related oxidative lens protein denaturation.',
          etiology: [
            'Advancing age, cumulative **UV-B sunlight exposure**, **diabetes mellitus**, smoking, dehydration/diarrhoeal crises, long-term corticosteroids, and genetic factors.',
            '**Morphological Types**: **Cortical** (cuneiform/cupuliform — stages: lamellar separation → incipient → **immature** → **mature** → **hypermature Morgagnian/sclerotic**) and **Nuclear** (progressive nuclear sclerosis causing index myopia — **"Second Sight"**).',
          ],
          clinicalFeatures: [
            '**Symptoms**: Gradual, **painless, progressive diminution of vision**, glare/haloes around lights (especially at night), **uniocular polyopia** (early cortical), and **"Second Sight"** (improved near reading without glasses in nuclear cataract).',
            '**Signs**: Diminished visual acuity; **Iris shadow** present in **immature** cataract, **absent** in **mature** cataract; **pearly-white pupillary reflex (leukocoria)** in mature cataract; absent/dim red glow on distant direct ophthalmoscopy.',
          ],
          investigations: [
            'Slit-lamp biomicroscopy, Intraocular Pressure (IOP — rule out glaucoma), **Keratometry & A-scan Biometry** (calculates Intraocular Lens power via SRK formula), B-scan USG (if fundus not visible), FBS, BP, and lacrimal syringing (rule out dacryocystitis).',
          ],
          managementAndTreatment: [
            '**No proven medical cure — Surgery is the ONLY definitive treatment** (indicated whenever visual impairment interferes with daily activities or to prevent phacomorphic/phacolytic glaucoma):',
            '**1. Phacoemulsification with Foldable Posterior Chamber IOL (PCIOL)**: Modern gold standard — sutureless 2.2–2.8 mm clear-corneal incision, ultrasonic lens emulsification, rapid visual recovery.',
            '**2. Manual Small Incision Cataract Surgery (SICS) with Rigid PMMA PCIOL**: Cost-effective, sutureless, ideal for hard/mature cataracts in high-volume settings.',
          ],
          complications: ['Untreated hypermature cataract → **phacomorphic / phacolytic glaucoma**, subluxation; Post-op → **Posterior Capsular Opacification (PCO — treated by Nd:YAG laser)**, cystoid macular oedema, **endophthalmitis** (most feared).'],
        },
      ],
      conclusion:
        'Targeted surgical intervention — sac eversion/plication (hydrocele), postural drainage/selective lobectomy (bronchiectasis), emergency radical debridement + penicillin/clindamycin (gas gangrene), and phacoemulsification + PCIOL (senile cataract) — delivers definitive outcomes.',
    },
  },

  // =========================================================================
  // PAPER 6: DECEMBER 2014 · CODE P-540 · EXAMINATION · PAPER I
  // =========================================================================
  {
    id: 'sur-2014-q1',
    year: 2014,
    examSession: 'December 2014',
    paperCode: 'P-540',
    paperLabel: 'Paper I',
    examType: 'Main Examination',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'ophthalmology_systemic',
    topicName: 'Ophthalmology & Systemic Surgery',
    question: 'What is "Glaucoma". Explain Primary open Angle Glaucoma with its Aetiology Clinical feature, Investigation and surgical treatment.',
    keywords: [
      'Glaucoma',
      'POAG',
      'Optic Disc Cupping',
      'Visual Field Defects',
      'Goldmann Tonometry',
      'Trabeculectomy',
    ],
    answer: {
      definition:
        '**Glaucoma** is a group of chronic, progressive **optic neuropathies** characterised by **structural excavation (cupping) of the optic nerve head** and corresponding **irreversible visual field loss**, for which **raised Intraocular Pressure (IOP > 21 mmHg)** is the major modifiable risk factor. **Primary Open-Angle Glaucoma (POAG / Chronic Simple Glaucoma)** is a chronic, bilateral (often asymmetrical), slowly progressive adult-onset optic neuropathy with an **open, normal-appearing anterior chamber angle** and no identifiable secondary cause.',
      etiology: [
        '**Primary Pathogenesis**: Age-related thickening and sclerosis of the **trabecular meshwork (juxtacanalicular tissue)** and Schlemm’s canal → **increased resistance to aqueous humour outflow** → gradual elevation of IOP → mechanical compression + ischaemic vascular damage to retinal ganglion cell axons at the **lamina cribrosa**.',
        '**Risk Factors**: Age >40 years, **positive family history** (MYOC/TIGR gene mutations), **diabetes mellitus**, systemic hypertension, **high myopia**, **thin central corneal thickness (<520 μm)**, African ancestry, and prolonged steroid responsiveness.',
      ],
      classification: {
        summary: 'Broadly classified into:',
        items: [
          '**Primary Glaucoma**: (1) **Primary Open-Angle Glaucoma (POAG — commonest, ~70%)**, (2) **Primary Angle-Closure Glaucoma (PACG)**, (3) **Congenital / Developmental Glaucoma**.',
          '**Secondary Glaucoma**: Lens-induced (phacomorphic/phacolytic), uveitic, neovascular (diabetic/CRVO), steroid-induced, traumatic, and pseudoexfoliation glaucoma.',
        ],
      },
      clinicalFeatures: {
        paragraphs: [
          'POAG is notoriously called the **"Silent Thief of Sight"** because central visual acuity stays normal (6/6) until very late stages while peripheral vision is painlessly destroyed.',
        ],
        bullets: [
          '**Symptoms**:\n   - Usually **completely asymptomatic** in early-to-moderate stages.\n   - Mild dull eye ache/headache, **frequent change of presbyopic reading glasses**, delayed dark adaptation, and progressive **peripheral visual field constriction ("tunnel vision")** culminating in blindness.',
          '**Classic Diagnostic Triad of POAG**:\n   1. **Raised Intraocular Pressure**: IOP **> 21 mmHg** OR **diurnal variation > 8 mmHg** OR **inter-eye asymmetry > 5 mmHg**.\n   2. **Characteristic Optic Disc Cupping (Fundoscopy)**:\n      - Vertical **Cup-to-Disc Ratio (CDR) > 0.5** (or asymmetry > 0.2 between two eyes).\n      - Thinning/notching of inferior & superior **neuroretinal rim (violation of ISNT rule)**.\n      - **Nasal shifting of retinal vessels**, **bayoneting sign**, **lamellar dot sign**, and **splinter (Drance) disc haemorrhages**.\n   3. **Progressive Visual Field Defects (Automated Perimetry)**:\n      - Early: **Isopter contraction**, **baring of blind spot**, **paracentral scotomas**, **Seidel’s sickle-shaped scotoma**.\n      - Moderate: **Bjerrum’s arcuate scotoma** arching from blind spot to nasal raphe, **Roenne’s central nasal step**.\n      - Advanced: **Double arcuate (ring) scotoma** → **Tubular (tunnel) vision** with small temporal island → Total blindness.',
          '**Anterior Segment**: Normal deep anterior chamber, normal pupil (late RAPD if asymmetric), and **wide-open angle on gonioscopy**.',
        ],
      },
      investigations: [
        '**1. Tonometry**: **Goldmann Applanation Tonometry (Gold Standard)** + **Diurnal IOP Phasing** (measures morning peaks) + **Pachymetry** (Central Corneal Thickness correction).',
        '**2. Gonioscopy**: Confirms an **open anterior chamber angle** (Shaffer Grade 3–4 — differentiates POAG from PACG).',
        '**3. Fundoscopy / Slit-Lamp 90D Biomicroscopy**: Documents optic disc CDR, rim notching, and disc haemorrhages.',
        '**4. Automated Perimetry (Humphrey Visual Field Analyser)**: Detects and tracks glaucomatous scotomas.',
        '**5. Optical Coherence Tomography (OCT — RNFL & Ganglion Cell Analysis)**: Detects earliest pre-perimetric retinal nerve fibre layer thinning.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Ocular Hypertension** (IOP >21 mmHg with normal optic disc & normal visual fields), **Normal-Tension Glaucoma** (typical cupping & field loss with IOP ≤21 mmHg), and **Chronic Angle-Closure Glaucoma** (narrow/closed angle on gonioscopy).',
        ],
      },
      managementAndTreatment: [
        {
          heading: '1. Medical & Laser Management (First-Line to Achieve "Target IOP")',
          bullets: [
            '**Topical Medications**:\n   - **Prostaglandin Analogues (First-Line — Latanoprost / Travoprost / Bimatoprost 1 drop HS)**: Increase **uveoscleral outflow** (25–33% IOP drop).\n   - **Beta-Blockers (Timolol 0.5% BD)**: Decrease aqueous production (avoid in asthma/bradycardia).\n   - **Alpha-2 Agonists (Brimonidine)** and **Carbonic Anhydrase Inhibitors (Dorzolamide / Brinzolamide)**.',
            '**Laser Therapy — Selective Laser Trabeculoplasty (SLT) / Argon Laser Trabeculoplasty (ALT)**: Targets pigmented trabecular meshwork cells to enhance aqueous outflow (effective primary or adjunct therapy).',
          ],
        },
        {
          heading: '2. Surgical Treatment of POAG (Indications & Procedures)',
          bullets: [
            '**Indications for Surgery**: Progressive visual field/disc damage despite maximal tolerated medical/laser therapy, poor drug compliance/cost barrier, or very advanced disease requiring low target IOP (<12–14 mmHg).',
            '**1. Trabeculectomy (Guarded Filtration Surgery — Gold Standard)**:\n   - Creates a partial-thickness **scleral flap** at the superior limbus, excises a small block of deep trabecular meshwork + peripheral iridectomy, and loosely sutures the scleral flap.\n   - Aqueous drains controlledly from the anterior chamber into the **subconjunctival space**, forming a filtering **bleb**.\n   - Augmented with **antimetabolites (Mitomycin-C 0.02% or 5-Fluorouracil)** to prevent bleb fibrosis/failure.',
            '**2. Minimally Invasive Glaucoma Surgery (MIGS)**: Trabecular micro-bypass stents (**iStent**, Hydrus), GATT, or Xen gel stent (for mild-to-moderate POAG, often combined with cataract phacoemulsification).',
            '**3. Glaucoma Drainage Devices (Tube Shunts — Ahmed Valve / Baerveldt Implant)**: Reserved for failed trabeculectomy or refractory/neovascular glaucoma.',
            '**4. Cyclodestructive Procedures (Transscleral Diode Cyclophotocoagulation)**: Destroys ciliary epithelium in painful blind/end-stage eyes.',
          ],
          diagram: {
            title: 'Schematic Mechanism of Trabeculectomy (Filtering Surgery)',
            ascii: `   [ Subconjunctival Filtering Bleb ] <--- Aqueous absorbed by veins
               ^
   =======[ Scleral Flap ]=======  (Loosely sutured guard valve)
               ^
   ----[ Trabeculectomy Ostium ]---- (Excised block of trabeculum)
               ^
   [ Anterior Chamber (Aqueous) ]  + [ Peripheral Iridectomy ]`,
            caption: 'Trabeculectomy bypasses the sclerosed trabecular meshwork into a subconjunctival bleb.',
          },
        },
      ],
      complications: [
        '**Of Untreated POAG**: Irreversible tunnel vision and **permanent blindness**.',
        '**Of Trabeculectomy**: Shallow anterior chamber, hypotony/choroidal detachment, **bleb failure/fibrosis**, accelerated cataract, and **bleb-related endophthalmitis**.',
      ],
      conclusion:
        'Because optic nerve loss in POAG is irreversible, screening after age 40 (tonometry, disc exam, perimetry, OCT), lifelong IOP control (prostaglandin drops/SLT), and timely **Mitomycin-C augmented trabeculectomy** are crucial to preserve lifelong vision.',
    },
  },
  {
    id: 'sur-2014-q2',
    year: 2014,
    examSession: 'December 2014',
    paperCode: 'P-540',
    paperLabel: 'Paper I',
    examType: 'Main Examination',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'gangrene_vascular',
    topicName: 'Gangrene & Vascular Disorders',
    question: 'Define Aneurysm. Give its type, Aetiology clinical feature and treatment.',
    keywords: [
      'Aneurysm',
      'True vs False Aneurysm',
      'Abdominal Aortic Aneurysm',
      'Expansile Pulsation',
      'EVAR',
      'Laplace Law',
    ],
    answer: {
      definition:
        'An **aneurysm** is a **permanent, localised, abnormal dilatation of a blood vessel (usually an artery)** to **at least 1.5 times (≥50% greater than) its normal anatomical diameter**, caused by structural weakening of the arterial wall (especially the tunica media).',
      etiology: [
        '**1. Degenerative / Atherosclerotic (~80% — Commonest)**: Destruction of medial elastin & collagen by matrix metalloproteinases (MMPs) — classic cause of **infrarenal Abdominal Aortic Aneurysm (AAA)** in older male smokers (>65 yrs) with hypertension.',
        '**2. Congenital / Inherited**: Berry aneurysms of the **Circle of Willis** (defective media at arterial bifurcations), **Marfan syndrome** (fibrillin-1 defect → ascending aortic aneurysm/dissection), and **Ehlers-Danlos syndrome**.',
        '**3. Infective (Mycotic Aneurysm)**: Bacterial weakening of arterial wall (*Staph. aureus*, *Salmonella*, infective endocarditis) and **Tertiary Syphilis** (endarteritis obliterans of vasa vasorum → ascending thoracic aortic aneurysm).',
        '**4. Traumatic / Iatrogenic**: Penetrating/blunt arterial injury, femoral arterial catheterisation/angiography (**pseudoaneurysm**), or anastomotic failure.',
        '**5. Inflammatory / Post-Stenotic**: Takayasu arteritis, Kawasaki disease (coronary aneurysms), polyarteritis nodosa, and subclavian post-stenotic dilatation (cervical rib).',
      ],
      classification: {
        summary: 'Aneurysms are classified by **Wall Composition**, **Morphology (Shape)**, and **Site**:',
        table: {
          caption: 'Classification of Aneurysms',
          headers: ['Basis', 'Types', 'Key Pathological Feature'],
          rows: [
            [
              '**Wall Structure**',
              '1. **True Aneurysm**\n2. **False Aneurysm (Pseudoaneurysm)**\n3. **Dissecting Aneurysm**',
              '• **True**: Wall consists of **all 3 arterial layers** (intima, media, adventitia).\n• **False**: Arterial wall breached; sac is a **pulsating haematoma** walled off by surrounding fibrous tissue/adventitia.\n• **Dissecting**: Blood tracks through an intimal tear splitting the **tunica media**.',
            ],
            [
              '**Shape (Morphology)**',
              '1. **Fusiform** (commonest)\n2. **Saccular**\n3. **Cylindrical / Cirsoid**',
              '• **Fusiform**: Circumferential spindle-shaped dilatation (typical of AAA).\n• **Saccular**: Outpouching from one side only (typical of Berry & syphilitic aneurysms).',
            ],
            [
              '**Anatomical Site**',
              'Abdominal aorta (infrarenal — commonest), Thoracic aorta, Popliteal (commonest peripheral), Femoral, Cerebral (Circle of Willis)',
              'Risk of rupture rises exponentially with diameter per **Laplace’s Law (Wall Tension T = Pressure × Radius)**.',
            ],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          'Over 70% of abdominal aortic aneurysms remain **asymptomatic** until detected incidentally on ultrasound or presenting catastrophically with rupture.',
        ],
        bullets: [
          '**Local Signs (Pathognomonic)**:\n   - Smooth, firm, **EXPANSILE PULSATILE SWELLING** along the line of an artery (two fingers placed over the mass move **apart AND upward** with each heartbeat — differentiating it from a **transmitted pulsation** of a tumour lying over an artery!).\n   - **Compressibility** (reduces on proximal arterial compression, refills on release); **systolic thrill** and **loud systolic bruit** on auscultation; delayed/diminished distal pulses.',
          '**Pressure Symptoms**: Backache/vertebral erosion (AAA), hoarseness (left recurrent laryngeal nerve palsy), dysphagia (oesophagus), dyspnoea/tracheal tug (thoracic aneurysm), or venous oedema/nerve pain (popliteal aneurysm).',
          '**Classic Ruptured AAA Triad (Surgical Emergency)**: Sudden **severe tearing abdominal/back/flank pain** + **pulsatile abdominal mass** + **hypotension / haemorrhagic shock**.',
        ],
      },
      investigations: [
        '**Abdominal / Peripheral Duplex Ultrasound**: Best **screening and surveillance** test (measures exact diameter & mural thrombus).',
        '**CT Angiography (CTA — Gold Standard)**: Essential pre-operative map defining exact size, neck length, iliac involvement, renal artery relation, and suitability for EVAR.',
        '**MR Angiography (MRA)** / **Digital Subtraction Angiography (DSA)**; Plain X-ray may show curvilinear **eggshell rim calcification**.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Transmitted Pulsation** (pancreatic/retroperitoneal tumour or para-aortic lymph nodes overlying the aorta — pulsation is unidirectional, NOT expansile, and disappears in knee-elbow position), **Arteriovenous Fistula** (continuous machinery murmur + Nicoladoni-Branham sign), and **Tortuous sclerotic artery**.',
        ],
      },
      managementAndTreatment: [
        {
          heading: '1. Conservative Surveillance & Medical Risk Reduction',
          bullets: [
            '**Indicated for**: Asymptomatic small AAA (**< 5.5 cm in men**, **< 5.0 cm in women**).',
            '**Measures**: Strict **smoking cessation**, aggressive **BP control (Beta-blockers / ACEi)**, **Statins & Antiplatelets**, and periodic ultrasound surveillance (annual if 3.0–4.4 cm; every 3–6 months if 4.5–5.4 cm).',
          ],
        },
        {
          heading: '2. Indications for Elective Intervention (AAA)',
          bullets: [
            'Diameter **≥ 5.5 cm** (men) or **≥ 5.0 cm** (women); **rapid expansion (> 1 cm/year)**; **symptomatic/tender aneurysm**; saccular/mycotic morphology; or peripheral (popliteal) aneurysm > 2 cm (high thrombosis/embolism risk).',
          ],
        },
        {
          heading: '3. Definitive Surgical & Endovascular Repair',
          bullets: [
            '**1. Endovascular Aneurysm Repair (EVAR — Preferred when anatomically suitable)**: Minimally invasive deployment of a **self-expanding covered stent-graft** via bilateral femoral arteries under fluoroscopy, excluding the aneurysm sac from arterial pressure. Lower early perioperative mortality and faster recovery; requires lifelong CT/USG surveillance for **endoleaks**.',
            '**2. Open Surgical Repair (Inlay Dacron / PTFE Graft)**: Midline laparotomy, proximal & distal aortic clamping, opening aneurysm sac, evacuating thrombus, suturing a **straight or bifurcated Dacron/PTFE prosthetic graft** inside the sac, and wrapping the native sac wall around the graft to prevent aorto-enteric fistula.',
            '**3. Emergency Ruptured AAA**: **Permissive hypotension** (SBP 70–90 mmHg — avoid aggressive over-resuscitation that blows off the clot!) + immediate transfer to OR for **emergency EVAR or open aortic clamping & graft repair**.',
            '**4. Peripheral / False Aneurysms**: USG-guided **thrombin injection** (small femoral pseudoaneurysm), resection + saphenous vein interposition graft, or **exclusion + bypass** (popliteal aneurysm).',
          ],
        },
      ],
      complications: [
        '**Rupture (Most lethal — >80% overall mortality)**, **distal thromboembolism** (blue toe syndrome / acute limb ischaemia — commonest in popliteal aneurysm), thrombosis, infection, compression of adjacent organs, and post-repair **endoleak / graft infection / aorto-enteric fistula**.',
      ],
      conclusion:
        'An aneurysm’s hallmark is **expansile pulsation**; timely ultrasound surveillance and elective **EVAR or open Dacron graft repair** before reaching the 5.5 cm rupture threshold prevents catastrophic fatal haemorrhage.',
    },
  },
  {
    id: 'sur-2014-q3',
    year: 2014,
    examSession: 'December 2014',
    paperCode: 'P-540',
    paperLabel: 'Paper I',
    examType: 'Main Examination',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'infections_swellings',
    topicName: 'Infections, Abscesses, Cysts & Swellings',
    question: 'Describe, "Tetanus" with its Aetiopathogenesis, types, clinical feature, prophylaxis, and management.',
    keywords: [
      'Clostridium tetani',
      'Tetanospasmin',
      'Trismus',
      'Risus Sardonicus',
      'Opisthotonus',
      'Tetanus Prophylaxis',
      'HTIG',
    ],
    answer: {
      definition:
        '**Tetanus (Lockjaw)** is an acute, potentially fatal, vaccine-preventable neurological toxinfection caused by the potent exotoxin (**tetanospasmin**) of the obligate anaerobic bacterium **Clostridium tetani**, characterised by **painful muscular rigidity, trismus, and paroxysmal reflex tonic spasms**.',
      etiology: [
        '**Causative Organism**: **Clostridium tetani** — Gram-positive, motile, **strictly anaerobic**, terminal spore-forming bacillus (**"drumstick" / tennis-racket appearance**). Spores are ubiquitous in soil, road dust, and herbivore/human faeces and resist boiling/antiseptics.',
        '**Tetanus-Prone Wounds**: Deep puncture wounds, crushed/devitalised wounds, soil/manure-contaminated wounds, compound fractures, burns, frostbite, septic abortions, unsterile umbilical cord cutting (neonatal tetanus), and ear infections.',
        '**Pathogenesis**:\n   1. Spores enter an anaerobic/necrotic wound → germinate into vegetative bacilli → remain **localised at the wound** (do NOT invade blood).\n   2. Release **Tetanospasmin** (neurotoxin) and Tetanolysin.\n   3. Tetanospasmin enters motor nerve endings and ascends via **retrograde intra-axonal transport** to the spinal cord and brainstem.\n   4. Cleaves **synaptobrevin (VAMP)** in inhibitory interneurons (**Renshaw cells**), **blocking release of inhibitory neurotransmitters GABA and Glycine** → unopposed α-motor neuron firing → **sustained muscular rigidity, violent reflex spasms, and autonomic instability**.',
      ],
      classification: {
        summary: 'Clinically classified into **Four Types**:',
        items: [
          '**1. Generalised Tetanus (~80% — Commonest & Most Severe)**: Descending rigidity starting at jaw (**trismus**) → face → neck → trunk → limbs + reflex spasms.',
          '**2. Localised Tetanus**: Persistent rigidity confined to muscles near the injury site (mild, better prognosis, may progress to generalised).',
          '**3. Cephalic Tetanus**: Rare form following head/face trauma or chronic otitis media; involves **cranial nerves (especially CN VII palsy)** alongside trismus; poor prognosis.',
          '**4. Neonatal Tetanus (Tetanus Neonatorum)**: Occurs within 3–14 days of birth due to **unsterile umbilical cord cutting** in infants of unimmunised mothers — inability to suck ("8th-day disease"), clenched fists, opisthotonus; high mortality.',
        ],
      },
      clinicalFeatures: {
        paragraphs: [
          '**Incubation Period**: Typically **3–21 days** (average 7–10 days). **Period of Onset** (time from first symptom to first reflex spasm): Shorter incubation (<7 days) and shorter period of onset (<48 hrs) predict **grave prognosis**.',
        ],
        bullets: [
          '**1. Trismus ("Lockjaw")**: **Earliest and commonest symptom** — painless → painful stiffness of masseter muscles making mouth opening/chewing difficult.',
          '**2. Risus Sardonicus**: Spasm of facial muscles producing a characteristic fixed, grinning ("sardonic") expression with raised eyebrows and drawn-out mouth angles.',
          '**3. Neck Stiffness & Dysphagia**: Spasm of pharyngeal/cervical muscles causing difficulty swallowing and choking.',
          '**4. Board-Like Abdominal Rigidity & Opisthotonus**: Intense paraspinal & abdominal muscle contraction arching the back backward so only the **occiput and heels touch the bed** (opisthotonus); rarely emprosthotonus (forward) or pleurosthotonus (lateral).',
          '**5. Paroxysmal Reflex Spasms**: Sudden, excruciating, tonic convulsions triggered by **slightest external stimuli (noise, bright light, touch, cold air)**; **sensorium remains COMPLETELY CLEAR (patient is fully conscious during agonising spasms)**; laryngeal/diaphragmatic spasm causes **asphyxia and cyanosis**.',
          '**6. Autonomic Dysfunction (Week 2)**: Labile severe hypertension alternating with hypotension, tachycardia/arrhythmias, hyperpyrexia, and profuse sweating.',
        ],
      },
      investigations: [
        '**Purely a CLINICAL diagnosis — NEVER delay treatment waiting for microbiology!**',
        '**Spatula Test**: Touching the posterior pharyngeal wall elicits reflex **biting down on the spatula** (94% sensitive, 100% specific) instead of a normal gag reflex.',
        'Wound Gram stain/culture is positive in <30% of cases. Check ABG, electrolytes, CK (rhabdomyolysis), and RFT.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Strychnine Poisoning** (muscles relax completely between spasms; no trismus early), **Acute Dystonia** (phenothiazines/metoclopramide — responds rapidly to IV diphenhydramine/benztropine), **Meningitis**, **Rabies** (hydrophobia, delirium, no persistent trismus), **Dental/Peritonsillar Abscess** (local trismus), and **Hypocalcaemic Tetany** (carpopedal spasm).',
        ],
      },
      managementAndTreatment: [
        {
          heading: '1. Prophylaxis of Tetanus (Active & Passive Immunisation)',
          table: {
            caption: 'Wound Management & Tetanus Prophylaxis Schedule (WHO / Standard Surgical Protocol)',
            headers: ['Immunisation History (Previous TT Doses)', 'Clean, Minor Wound', 'All Other Wounds (Tetanus-Prone / Dirty / >6 hrs)'],
            rows: [
              ['**Complete (≥3 doses), last dose < 5 years ago**', 'Nothing required', 'Nothing required'],
              ['**Complete (≥3 doses), last dose 5–10 years ago**', 'Nothing required', '**TT 0.5 mL IM** (Booster)'],
              ['**Complete (≥3 doses), last dose > 10 years ago**', '**TT 0.5 mL IM**', '**TT 0.5 mL IM** (+ HTIG if severely contaminated/immunocompromised)'],
              ['**Uncertain / Incomplete (<3 doses) / Unimmunised**', '**TT 0.5 mL IM** (complete 3-dose series)', '**TT 0.5 mL IM** + **HTIG 250–500 IU IM** (at separate site with separate syringe!)'],
            ],
          },
          bullets: [
            '**Universal Childhood & Maternal Prophylaxis**: Pentavalent/DPT at 6, 10, 14 weeks + boosters at 16–24 months, 5–6 yrs, 10 & 16 yrs (Td); **2 doses of Td** during pregnancy (1 month apart) prevents neonatal tetanus.',
            '**Surgical Wound Prophylaxis**: Thorough saline irrigation, **excision of devitalised tissue**, and leaving dirty wounds open.',
          ],
        },
        {
          heading: '2. Definitive ICU Management of Established Tetanus (6 Pillars)',
          bullets: [
            '**1. Neutralise Unbound Toxin (Immediate)**: **Human Tetanus Immunoglobulin (HTIG) 3,000–6,000 IU IM** (single dose; or equine ATS 10,000–20,000 IU after skin test if HTIG unavailable) + **TT 0.5 mL IM** at a separate site (clinical tetanus confers NO natural immunity!).',
            '**2. Eradicate Organism & Wound Toilet**: **IV Metronidazole 500 mg q6–8h** for 7–10 days (drug of choice — safer than Penicillin G which has mild GABA-antagonist action); surgical **debridement of wound** AFTER giving HTIG.',
            '**3. Control Muscle Spasms & Rigidity**: Nurse in a **quiet, dark, stimulus-free ICU room**; **IV Benzodiazepines (Diazepam / Lorazepam / Midazolam — first-line GABA agonists)**; **IV Magnesium Sulphate** (controls spasms AND autonomic storm); **Neuromuscular blockade (Vecuronium)** + mechanical ventilation for refractory spasms.',
            '**4. Airway & Respiratory Support**: **Early elective tracheostomy** (prevents sudden fatal laryngospasm) and mechanical ventilation.',
            '**5. Manage Autonomic Instability & Supportive Care**: IV **Magnesium sulphate** or **Labetalol** for sympathetic surges, high-calorie enteral feeding (via NG/PEG tube — spasms burn massive calories), DVT & stress ulcer prophylaxis, turning to prevent bedsores.',
            '**6. Homoeopathic Adjuncts (Supportive — Never substituting HTIG/ICU)**: **Hypericum** (prevention/nerve puncture trauma), **Ledum palustre** (puncture wounds), **Nux vomica / Cicuta virosa / Strychninum** (reflex tetanic spasms).',
          ],
        },
      ],
      complications: [
        '**Laryngospasm & respiratory arrest (commonest cause of death)**, aspiration pneumonia, rhabdomyolysis → acute kidney injury, vertebral compression fractures from violent spasms, cardiac arrhythmias/autonomic storm, DVT/PE, and nosocomial sepsis.',
      ],
      conclusion:
        'Tetanus is 100% preventable through routine **Td/DPT vaccination** and timely **wound debridement + TT/HTIG**; once established, survival hinges on immediate HTIG, metronidazole, quiet ICU care, benzodiazepines/MgSO₄, and early tracheostomy.',
    },
  },
  {
    id: 'sur-2014-q4',
    year: 2014,
    examSession: 'December 2014',
    paperCode: 'P-540',
    paperLabel: 'Paper I',
    examType: 'Main Examination',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '10 + 10 = 20',
    topicId: 'shock_haemorrhage',
    topicName: 'Shock & Haemorrhage',
    question: '(a) Describe "Sebaceous Cyst". Common sites in the body, clinical feature, complication and treatment. (b) Describe "different types of Haemorrhage" with its clinical feature and management.',
    subQuestions: [
      '(a) Describe "Sebaceous Cyst". Common sites in the body, clinical feature, complication and treatment. (10)',
      '(b) Describe "different types of Haemorrhage" with its clinical feature and management. (10)',
    ],
    keywords: [
      'Sebaceous Cyst',
      'Punctum',
      'Types of Haemorrhage',
      'Primary Reactionary Secondary',
      'ATLS Blood Loss Classes',
      'Haemostasis',
    ],
    answer: {
      definition:
        'This 20-mark paired question covers two essential general surgery foundations: **(a) Sebaceous Cyst** (10 marks) and **(b) Types, Clinical Features, and Management of Haemorrhage** (10 marks).',
      managementAndTreatment: [
        {
          heading: 'Structure Overview',
          paragraphs: [
            'Both 10-mark sections (a) and (b) are presented completely below with clinical classifications, examination signs, tables, and surgical protocols.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Sebaceous Cyst (Epidermoid / Retention Cyst)',
          definition:
            'A **sebaceous cyst** is a **retention cyst** caused by blockage of a sebaceous gland duct opening, leading to accumulation of greyish-white, cheesy, rancid-smelling sebum/keratin inside a stratified squamous epithelial sac.',
          etiology: [
            'Obstruction of sebaceous duct mouth by keratin debris, acne inflammation, or minor trauma.',
            '**Common Sites in the Body**: **Scalp (commonest — often multiple pilar/trichilemmal cysts)**, face, neck, chest, back, and **scrotum** (multiple). **Absent on palms and soles** (devoid of sebaceous glands).',
          ],
          clinicalFeatures: [
            'Slow-growing, painless, smooth, hemispherical, intradermal swelling **tethered to the overlying skin** (skin cannot be pinched over the summit), freely mobile over deeper fascia/bone.',
            '**Diagnostic Hallmarks**: Visible dark central **PUNCTUM** (~70% of cases), **fluctuation positive**, **moulding/indentation sign positive** (putty-like feel), and **transillumination NEGATIVE**.',
          ],
          differentialDiagnosis: [
            '**Lipoma** (skin free, lobulated, positive slip sign), **Dermoid cyst** (lines of embryonic fusion — outer canthus, midline neck; no punctum), **Neurofibroma**, and **Cold abscess**.',
          ],
          managementAndTreatment: [
            '**1. Uninfected Cyst — Complete Excision (Dissection Method)**: Under local anaesthesia, make an **elliptical skin incision enclosing the punctum**, dissect the entire cyst intact without rupturing it, achieve haemostasis, and close skin. *(Complete removal of the cyst wall is mandatory to prevent recurrence.)*',
            '**2. Incision & Avulsion Method** (sometimes used for thick-walled scalp pilar cysts): Incise cyst, squeeze out sebum, and grasp/avulse the entire sac wall cleanly with forceps.',
            '**3. Infected / Abscessed Cyst**: Incision & drainage + oral antibiotics first; perform definitive excision 4–6 weeks later once inflammation subsides.',
          ],
          complications: [
            '**Infection & abscess formation** (commonest), **rupture & ulceration**, **Cock’s peculiar tumour** (proliferating fungating ulcerated scalp cyst mimicking squamous cell carcinoma), **sebaceous horn** (hardened conical keratin extrusion), and **calcification**.',
          ],
        },
        {
          label: '(b)',
          title: 'Different Types of Haemorrhage — Clinical Features & Management',
          definition:
            '**Haemorrhage** is the escape of blood from the vascular system following disruption of an arterial, venous, or capillary wall.',
          classification: {
            summary: 'Classified systematically across **Four Clinical Axes**:',
            items: [
              '**1. According to Source Vessel**:\n   - **Arterial**: Bright scarlet-red, **pulsatile spurting** synchronous with heartbeat (most dangerous).\n   - **Venous**: Dark red, **steady continuous non-pulsatile flow** (air embolism risk in large neck veins).\n   - **Capillary**: Bright-red **slow diffuse oozing** from raw/abraded surfaces.',
              '**2. According to Timing (Crucial Surgical Classification)**:\n   - **Primary Haemorrhage**: Occurs **immediately** at the time of injury or operation.\n   - **Reactionary (Intermediate) Haemorrhage**: Occurs **within 24 hours** (usually 4–6 hrs) post-op/injury as **BP normalises from shock**, causing **dislodgement of clots or slipping of a ligature**.\n   - **Secondary Haemorrhage**: Occurs **7–14 days** post-op/injury due to **bacterial infection/sepsis sloughing through an arterial wall** (preceded by small **"warning / herald bleeds"** — very dangerous!).',
              '**3. According to Site**: **External (Revealed)** (visible outside — wound, epistaxis, haematemesis) vs. **Internal (Concealed)** (hidden inside body cavities — haemoperitoneum, haemothorax, retroperitoneal, fracture femur/pelvis).',
              '**4. According to Duration**: **Acute** (rapid volume loss → shock) vs. **Chronic** (slow occult loss — piles, peptic ulcer, GI cancer → iron-deficiency anaemia).',
            ],
          },
          clinicalFeatures: [
            '**Systemic Clinical Features (ATLS Classes I–IV)**:\n   - **Class I (<15% / <750 mL)**: Normal BP & HR (<100/min); minimal anxiety.\n   - **Class II (15–30% / 750–1500 mL)**: **Tachycardia (100–120/min)**, narrowed pulse pressure, anxiety, tachypnoea, delayed CRT, normal systolic BP.\n   - **Class III (30–40% / 1500–2000 mL)**: **Hypotension (SBP drops)**, HR >120/min, cold clammy pale skin, confusion, **oliguria (5–15 mL/hr)**, intense thirst.\n   - **Class IV (>40% / >2000 mL)**: Life-threatening shock — HR >140/min, severe hypotension, **air hunger**, lethargy/coma, **anuria**.',
          ],
          managementAndTreatment: [
            '**1. Arrest the Bleeding (Local & Surgical Haemostasis)**:\n   - **First Aid**: Direct firm sterile pressure pad + limb elevation + digital pressure over proximal pressure point (emergency tourniquet ONLY for catastrophic limb arterial bleed).\n   - **Surgical / Mechanical**: Artery forceps & **ligature/transfixion**, **vascular sutures** (major vessel repair), **diathermy/electrocautery**, sterile **gauze packing** (liver/pelvis), **bone wax** (bleeding bone), topical haemostats (**Gelfoam, Surgicel, Fibrin glue**), or angiographic embolisation.\n   - **Reactionary Bleed**: Return to OR, evacuate clot, re-ligate slipped vessel.\n   - **Secondary Bleed**: **Broad-spectrum IV antibiotics**, local packing, or proximal arterial ligation / embolisation.',
            '**2. Restore Circulating Volume (Resuscitation)**:\n   - Two wide-bore (14G–16G) IV lines → **Ringer’s Lactate** bolus (Class I–II) + **cross-matched Packed RBCs + FFP + Platelets (1:1:1)** in Class III–IV.\n   - **IV Tranexamic Acid 1 g** (within 3 hours of trauma/major bleed); keep patient warm to prevent the **lethal triad (Hypothermia, Acidosis, Coagulopathy)**.',
            '**3. Homoeopathic Adjuncts**: **Millefolium** (bright-red arterial), **Hamamelis** (dark passive venous), **Ipecac** (bright-red with nausea), **Phosphorus** (oozing diathesis), **Carbo veg** (collapse), and **China officinalis** (post-haemorrhagic weakness).',
          ],
          table: {
            caption: 'ATLS Classification of Acute Haemorrhagic Shock (70 kg Adult)',
            headers: ['Parameter', 'Class I', 'Class II', 'Class III', 'Class IV'],
            rows: [
              ['**Blood Loss (%)**', '< 15% (<750 mL)', '15–30% (750–1500)', '30–40% (1500–2000)', '> 40% (>2000 mL)'],
              ['**Pulse Rate**', '< 100 /min', '100–120 /min', '120–140 /min', '> 140 /min'],
              ['**Systolic BP**', 'Normal', 'Normal (narrow PP)', '**Decreased**', '**Severely Decreased**'],
              ['**Urine Output**', '> 30 mL/hr', '20–30 mL/hr', '5–15 mL/hr', 'Negligible / Anuria'],
              ['**Replacement**', 'Crystalloid', 'Crystalloid', '**Crystalloid + Blood**', '**Massive Transfusion**'],
            ],
          },
        },
      ],
      conclusion:
        'Intact wall excision prevents sebaceous cyst recurrence, while rapid haemostasis coupled with ATLS-guided crystalloid/blood resuscitation saves lives in acute haemorrhage.',
    },
  },
  {
    id: 'sur-2014-q5',
    year: 2014,
    examSession: 'December 2014',
    paperCode: 'P-540',
    paperLabel: 'Paper I',
    examType: 'Main Examination',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '4 × 5 = 20',
    topicId: 'infections_swellings',
    topicName: 'Infections, Abscesses, Cysts & Swellings',
    question: 'Write short notes on following:-',
    subQuestions: [
      '(a) Tuberculous Lymphedenitis',
      '(b) Lipoma',
      '(c) Keloid',
      '(d) Collar stud Abscess',
    ],
    keywords: [
      'Tuberculous Lymphadenitis',
      'Matting of Nodes',
      'Lipoma Slip Sign',
      'Keloid',
      'Collar-Stud Abscess',
    ],
    answer: {
      definition:
        'This 20-mark short-note question tests four classic surgical swellings frequently examined in clinical viva and theory: **Tuberculous Lymphadenitis** (original print: "Lymphedenitis"), **Lipoma**, **Keloid**, and **Collar-stud Abscess**.',
      managementAndTreatment: [
        {
          heading: 'Overview',
          paragraphs: [
            'All four short notes (a)–(d) are thoroughly structured below with pathology, clinical stages, investigations, and standard surgical/medical treatment.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Tuberculous Lymphadenitis (Original Print: "Tuberculous Lymphedenitis")',
          definition:
            '**Tuberculous lymphadenitis (Scrofula)** is the commonest form of extrapulmonary tuberculosis, caused by **Mycobacterium tuberculosis** infecting lymph nodes — most frequently the **upper deep cervical (jugulodigastric) and posterior triangle nodes**.',
          etiology: [
            'Lymphatic spread of *M. tuberculosis* from tonsils/adenoids or retrograde lymphatic/haematogenous spread from pulmonary TB; affects children and young adults predominantly.',
          ],
          clinicalFeatures: [
            '**Five Classical Pathological Stages (Jones & Campbell)**:\n   1. **Stage 1 (Lymphadenitis)**: Firm, mobile, discrete, painless enlarged nodes.\n   2. **Stage 2 (Periadenitis / MATTING)**: **Characteristic matting** (nodes fuse into a lobulated fixed mass due to periadenitis).\n   3. **Stage 3 (Caseation / Cold Abscess)**: Central softening & fluctuation without acute warmth/redness.\n   4. **Stage 4 (Collar-Stud Abscess)**: Pus tracks through a small opening in the **deep cervical fascia** into the subcutaneous plane.\n   5. **Stage 5 (Tuberculous Sinus)**: Rupture through thinned bluish skin forming a chronic sinus with **undermined bluish margins** and watery caseous discharge.',
            '**Constitutional Symptoms**: Low-grade evening fever, night sweats, anorexia, weight loss.',
          ],
          investigations: [
            '**FNAC (First-Line)** showing **epithelioid cell granulomas, Langhans giant cells, and caseous necrosis** + **ZN stain for AFB** + **CBNAAT (GeneXpert)**; Excision biopsy if FNAC inconclusive; **ESR, Mantoux, Chest X-ray**.',
          ],
          managementAndTreatment: [
            '**Cornerstone**: Full **Anti-Tubercular Therapy (ATT — 2HRZE + 4HRE)** for 6–9 months.',
            '**Surgical**: **Non-dependent (anti-gravity) aspiration** for fluctuant cold abscess; excision of residual non-resolving nodes or curettage + primary closure of collar-stud abscess under ATT cover.',
          ],
          complications: ['Collar-stud abscess, chronic discharging tuberculous sinus, secondary pyogenic infection, and cosmetic scarring.'],
        },
        {
          label: '(b)',
          title: 'Lipoma',
          definition:
            'A **lipoma** is a benign, slow-growing mesenchymal tumour composed of mature **adipose (fat) cells** enclosed in a thin fibrous capsule — nicknamed the **"Universal Tumour"** because it can arise anywhere fat exists.',
          etiology: [
            'Idiopathic; familial multiple lipomatosis (autosomal dominant), obesity, and post-traumatic fat proliferation. Anatomical types: **Subcutaneous (commonest)**, subfascial, intermuscular, submucous, subserous, and retroperitoneal.',
          ],
          clinicalFeatures: [
            'Painless, slow-growing, soft, **lobulated** swelling (common on nape of neck, shoulders, back, arms, thighs); overlying **skin is completely FREE** (unlike sebaceous cyst); **Slip Sign POSITIVE** (lobulated margin slips away beneath the palpating finger); pseudo-fluctuant.',
          ],
          investigations: [
            'Clinical diagnosis; **USG** shows well-defined hyperechoic homogenous fat lesion; **MRI / biopsy** if >5 cm, deep subfascial, or rapidly enlarging (rule out **liposarcoma**).',
          ],
          managementAndTreatment: [
            'Reassurance if small and asymptomatic; **Surgical Enucleation / Complete Excision** (shelled out cleanly along its capsule) for cosmetic concern, nerve compression, or suspicious growth.',
            '*Homoeopathic constitutional remedies*: **Calcarea carbonica** and **Baryta carbonica**.',
          ],
          complications: ['Myxomatous degeneration, calcification, saponification, nerve compression, and rare sarcomatous change (deep retroperitoneal lipomas).'],
        },
        {
          label: '(c)',
          title: 'Keloid',
          definition:
            'A **keloid** is a benign, locally aggressive **dermal fibroproliferative overgrowth of dense hyalinised collagen** following skin trauma that characteristically **extends BEYOND the original boundaries of the wound** with claw-like projections and **does not regress spontaneously**.',
          etiology: [
            'Dark-skinned individuals, genetic predisposition, young adults, burns/piercings/vaccinations, especially over the **pre-sternal region (commonest)**, earlobes, and deltoid.',
          ],
          clinicalFeatures: [
            'Firm, raised, glossy pinkish-brown/violaceous **claw-like plaque** extending onto surrounding healthy skin; itchy, tender, and cosmetically distressing. *(Contrast with hypertrophic scar, which stays strictly within wound margins and regresses over 6–12 months.)*',
          ],
          managementAndTreatment: [
            '**NEVER perform simple excision alone** (70–80% recurrence with larger regrowth!).',
            '**First-Line**: **Intralesional Triamcinolone Acetonide** injections (every 3–4 weeks) + **Silicone gel sheets** + pressure therapy.',
            '**Refractory**: Intralesional excision immediately followed by post-op steroid / 5-FU / cryotherapy / superficial radiotherapy.',
          ],
          complications: ['High recurrence rate, chronic pruritus/pain, contracture, and severe cosmetic/psychological distress.'],
        },
        {
          label: '(d)',
          title: 'Collar-Stud Abscess',
          definition:
            'A **collar-stud abscess** is a characteristic **bilocular (dumbbell-shaped) cold abscess** consisting of **two communicating pus cavities** — a deep cavity (usually caseating **tuberculous deep cervical lymph nodes**) connected through a **narrow opening in the deep fascia** to a superficial **subcutaneous cavity** directly beneath the skin.',
          etiology: [
            'Stage 4 of **tuberculous cervical lymphadenitis** (occasionally pyogenic infection of hand/pulp space tracking from deep to superficial compartment).',
          ],
          clinicalFeatures: [
            'Painless, soft, fluctuant **subcutaneous swelling in the neck** (no warmth or redness) overlying deeper matted cervical lymph nodes; overlying skin gradually becomes **thin, shiny, and bluish-purple** before rupturing to form a chronic tuberculous sinus.',
            '**Cross-fluctuation** may be demonstrated between superficial and deep pockets.',
          ],
          investigations: [
            '**USG / CECT Neck** (clearly delineates dumbbell track piercing deep fascia), **FNAC + ZN stain (AFB) + CBNAAT**, ESR, Mantoux, and Chest X-ray.',
          ],
          managementAndTreatment: [
            '**1. Systemic Anti-Tubercular Therapy (ATT — 2HRZE + 4HRE)** started immediately.',
            '**2. Anti-Gravity (Non-Dependent) Aspiration**: Aspirate subcutaneous pus obliquely through healthy skin to relieve tension and prevent spontaneous rupture.',
            '**3. Surgical Evacuation (If Thick Caseous Pus / Impending Rupture)**: Incise, evacuate superficial pocket, **widen the narrow opening in the deep fascia** to curette the deep caseating nodal cavity completely, and perform **primary skin closure WITHOUT a drain** under ATT cover.',
          ],
          diagram: {
            title: 'Cross-Section of a Tuberculous Collar-Stud Abscess',
            ascii: `      ===========( Thin Bluish Skin )===========
                 /     Superficial Pus     \\
                (    Subcutaneous Cavity    )
                 \\___________   ___________/
      ============ Deep Fascia | Narrow Neck ============
                 /             |             \\
                (   Deep Caseating TB Node    )
                 \\___________________________/`,
            caption: 'Two pus pockets joined by a narrow neck through the deep cervical fascia ("collar-stud" shape).',
          },
          complications: ['Spontaneous skin rupture → **chronic non-healing tuberculous sinus**, secondary bacterial infection, and puckered neck scarring.'],
        },
      ],
      conclusion:
        'Accurate clinical palpation (matting in TB nodes, slip sign in lipoma, claw-like margin extension in keloid, bilocular fascial track in collar-stud abscess) enables precise diagnosis and avoids surgical pitfalls.',
    },
  },
];
