import type { ThirdBhmsSurgeryPyqQuestion } from './types';

export const SURGERY_PYQ_2019_AND_2018: ThirdBhmsSurgeryPyqQuestion[] = [
  // =========================================================================
  // PAPER 3: JUNE 2019 · CODE P-661 · MAIN & SUPPLE. · PAPER I (NEW COURSE)
  // =========================================================================
  {
    id: 'sur-2019-q1',
    year: 2019,
    examSession: 'June 2019',
    paperCode: 'P-661',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'gangrene_vascular',
    topicName: 'Gangrene & Vascular Disorders',
    question: 'Define Gangrene. Write its causes types, clinical features of dry and wet Gangrene.',
    keywords: [
      'Gangrene',
      'Dry vs Wet Gangrene',
      'Line of Demarcation',
      'Buerger Disease',
      'Atherosclerosis',
      'Putrefaction',
    ],
    answer: {
      definition:
        '**Gangrene** is defined as **macroscopic death (necrosis) of body tissue in bulk** with superimposed **putrefaction** (bacterial decomposition of dead tissue), caused primarily by critical failure of arterial blood supply, venous outflow obstruction, or overwhelming necrotising infection.',
      etiology: [
        '**1. Secondary to Arterial Occlusion (Ischaemic)**: Atherosclerosis (senile gangrene), **Thromboangiitis obliterans (Buerger’s disease)** in young male smokers, diabetic micro-/macro-angiopathy, arterial embolism (atrial fibrillation, rheumatic heart disease), thrombosis, Raynaud’s phenomenon, ergotism.',
        '**2. Infective Causes**: **Gas gangrene** (*Clostridium perfringens*), **Fournier’s gangrene** (necrotising fasciitis of scrotum/perineum), Meleney’s synergistic gangrene, cancrum oris (noma), carbuncle.',
        '**3. Traumatic Causes**: Direct crush injuries, lacerated major arteries, tight plaster casts/tourniquets, compartment syndrome.',
        '**4. Physical & Chemical Causes**: **Frostbite** (severe cold), deep thermal burns, electrical burns, strong corrosive acids/alkalis, accidental intra-arterial injection of thiopentone.',
        '**5. Venous Gangrene**: Phlegmasia cerulea dolens (massive iliofemoral DVT), strangulated hernia, volvulus, or testicular torsion.',
      ],
      classification: {
        summary: 'Clinically and pathologically, gangrene is classified into three primary types:',
        items: [
          '**1. Dry Gangrene**: Slow, gradual arterial occlusion with intact venous drainage and minimal bacterial invasion → desiccated, mummified black tissue with a sharp **line of demarcation**.',
          '**2. Wet (Moist) Gangrene**: Sudden arterial + venous obstruction (or diabetic/bowel ischaemia) with rapid bacterial putrefaction → swollen, foul-smelling, rapidly spreading necrosis with NO clear line of demarcation and severe toxaemia.',
          '**3. Gas Gangrene**: Fulminant clostridial myonecrosis (*Clostridium perfringens*) producing subcutaneous gas crepitus, foul sweetish odour, bronzed skin, and lethal shock.',
        ],
      },
      clinicalFeatures: {
        paragraphs: [
          '**Cardinal Signs of Tissue Death (Gangrene)**: Loss of **pulsation**, loss of **heat** (coldness), loss of **sensation**, loss of **function**, and **change of colour** (pallor → duskiness → purple → jet black due to iron sulphide from degraded haemoglobin).',
        ],
        table: {
          caption: 'Detailed Comparison: Clinical Features of Dry vs. Wet Gangrene',
          headers: ['Feature', 'Dry Gangrene', 'Wet (Moist) Gangrene'],
          rows: [
            ['**Typical Cause**', 'Slow arterial occlusion (**atherosclerosis, Buerger’s disease**)', 'Venous + arterial occlusion, **diabetes mellitus**, strangulated bowel, crush trauma'],
            ['**Common Site**', 'Distal extremities — toes, foot, fingertips', 'Moist organs (bowel, lung, gallbladder), diabetic foot, bedsores'],
            ['**Appearance**', '**Dry, shrivelled, wrinkled, hard, mummified**, jet-black ("coal-black")', '**Swollen, oedematous, soft, boggy, dark purple-black** with weeping foul blisters'],
            ['**Odour & Putrefaction**', 'Minimal putrefaction; little or **no foul odour**', 'Marked bacterial putrefaction; **intensely foul, offensive odour**'],
            ['**Line of Demarcation**', '**Sharp, well-defined hyperaemic zone** separating dead from viable tissue', '**Vague or ABSENT** — spreads rapidly proximally'],
            ['**Rate of Spread**', 'Very slow; often halts at collateral level; may undergo **auto-amputation**', 'Rapid, fulminant proximal spread along tissue planes'],
            ['**Systemic Toxaemia**', 'Minimal or absent; patient remains relatively stable', '**Severe toxaemia, high fever, tachycardia, septic shock** — surgical emergency'],
          ],
        },
      },
      investigations: [
        '**Blood**: CBC (leukocytosis in wet gangrene), **FBS/PPBS & HbA1c** (mandatory diabetes screen), Lipid profile, RFT, Blood & wound cultures.',
        '**Vascular Studies**: **Ankle-Brachial Pressure Index (ABPI < 0.5 = critical limb ischaemia)**, **Arterial & Venous Colour Doppler**, and **CT / Digital Subtraction Angiography (DSA)** to plan revascularisation or amputation level.',
        '**Radiology**: Plain X-ray of limb to check arterial calcification (Monckeberg’s sclerosis), underlying osteomyelitis, or **subcutaneous gas** (gas gangrene).',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Simple Ischaemia / Pre-gangrene** (rest pain, rubor on dependency, blanching on elevation — tissue still salvageable before true necrosis), **Necrotising fasciitis**, and **Chronic venous lipodermatosclerosis**.',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'General & Surgical Principles of Gangrene Management',
          bullets: [
            '**Rule of Thumb**: **"Save life first, then save limb, then preserve length."**',
            '**Dry Gangrene**: Keep the part **clean, dry, and exposed** (prevent conversion into wet gangrene!); strict smoking cessation, vasodilators/antiplatelets (aspirin, cilostazol), control diabetes/hypertension, **revascularisation** (angioplasty/bypass) if feasible, and **await clear line of demarcation** before elective conservative amputation.',
            '**Wet Gangrene (Surgical Emergency)**: Aggressive IV fluid resuscitation, strict insulin control, **broad-spectrum IV antibiotics** (covering Gram-positive, Gram-negative, and anaerobes), and **urgent surgical debridement or emergency guillotine/definitive amputation** well above the level of spreading sepsis.',
            '**Homoeopathic Adjuncts**: **Secale cornutum** (dry senile/arterial gangrene with icy coldness yet intense internal burning, wants parts uncovered), **Arsenicum album** (burning gangrene better by heat with intense restlessness), **Lachesis** (bluish-purple wet/septic gangrene with foul discharge).',
          ],
        },
      ],
      complications: [
        'Conversion of dry into wet gangrene, **septicaemia & septic shock**, acute kidney injury, secondary haemorrhage from sloughing vessels, phantom limb pain, and permanent disability/amputation.',
      ],
      conclusion:
        'Differentiating slow, sharply demarcated **dry gangrene** from rapidly spreading, toxic **wet gangrene** dictates whether the surgeon can pursue staged vascular salvage or must execute emergency life-saving amputation.',
    },
  },
  {
    id: 'sur-2019-q2',
    year: 2019,
    examSession: 'June 2019',
    paperCode: 'P-661',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '10 × 2 = 20',
    topicId: 'burns',
    topicName: 'Burns & Thermal Injuries',
    question: 'Write in detail about :',
    subQuestions: [
      '(a) Classification of Burn',
      '(b) Management of shock',
    ],
    keywords: [
      'Classification of Burn',
      'Dupuytren vs Wilson',
      'Lund Browder',
      'Management of Shock',
      'Fluid Resuscitation',
      'Vasopressors',
    ],
    answer: {
      definition:
        'This 20-mark two-part long question requires an exhaustive classification of **burns** (by cause, depth, extent, and severity) and a structured emergency protocol for the **management of shock**.',
      managementAndTreatment: [
        {
          heading: 'Structure Overview',
          paragraphs: [
            'Both 10-mark sub-questions (a) and (b) are presented below with complete textbook classifications, resuscitation algorithms, and monitoring targets.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Classification of Burn',
          definition:
            'Burns are classified systematically on four clinical parameters: **Causative agent**, **Depth of tissue destruction**, **Surface area extent (% TBSA)**, and **Overall clinical severity (ABA criteria)**.',
          classification: {
            summary: 'Four-axis clinical classification used in surgical practice:',
            items: [
              '**1. According to Etiology / Mechanism**:\n   - **Thermal Burns**: Dry heat (flame, hot metal) and Moist heat (**scalds** from boiling liquids/steam).\n   - **Chemical Burns**: Acid burns (coagulative necrosis) and Alkali burns (liquefactive necrosis — deeper).\n   - **Electrical Burns**: High-voltage (>1000 V, deep muscle necrosis), low-voltage, and flash burns.\n   - **Radiation & Friction Burns**: Ionizing/UV radiation and road-rash friction burns.',
              '**2. According to Depth (Modern Classification — Preferred over Dupuytren’s 6-degree system)**:\n   - **1st Degree (Superficial Epidermal)**: Erythema, pain, NO blisters; heals in 5–7 days without scar.\n   - **2nd Degree Superficial (Superficial Partial-Thickness)**: Papillary dermis; moist red painful blisters, blanches on pressure; heals in 10–14 days.\n   - **2nd Degree Deep (Deep Partial-Thickness)**: Reticular dermis; mottled white/cherry-red, decreased pain, sluggish capillary refill; heals in 3–6 weeks with scarring.\n   - **3rd Degree (Full-Thickness)**: Entire dermis destroyed; dry, leathery, charred white/black **painless eschar**; requires excision & skin grafting.\n   - **4th Degree**: Involves subcutaneous fat, fascia, muscle, and bone.',
              '**3. According to Surface Area (% TBSA)**:\n   - **Wallace’s Rule of Nines (Adults)**: Head & neck 9%, Each upper limb 9%, Anterior trunk 18%, Posterior trunk 18%, Each lower limb 18%, Perineum 1%.\n   - **Lund & Browder Chart**: Accurate age-adjusted chart mandatory for **children** (larger head %, smaller lower limb %).\n   - **Palmar Rule**: Patient’s palm including fingers ≈ **1% TBSA** (for irregular scattered burns).',
              '**4. According to Severity (American Burn Association)**:\n   - **Minor Burns**: <10% TBSA partial-thickness in adults (<5% in children/elderly); <2% full-thickness; no face/hand/perineum/inhalational involvement.\n   - **Moderate Burns**: 10–20% TBSA partial-thickness in adults (5–10% children); 2–5% full-thickness.\n   - **Major / Critical Burns (Burn Centre Referral)**: >20% TBSA adults (>10% children/elderly), >5% full-thickness, **face/eyes/ears/hands/feet/perineum/major joints**, **inhalational**, **electrical/chemical**, or circumferential burns.',
            ],
          },
          managementAndTreatment: [
            'Accurate classification immediately determines outpatient vs. ICU Burn Centre admission, need for Parkland IV fluid resuscitation (>15% adult / >10% child), escharotomy (circumferential 3rd-degree), and early surgical grafting.',
          ],
          table: {
            caption: 'Quick Comparison: Partial-Thickness vs. Full-Thickness Burns',
            headers: ['Feature', 'Superficial Partial-Thickness', 'Full-Thickness (3rd Degree)'],
            rows: [
              ['**Blisters**', 'Large, intact, fluid-filled', 'Absent (dry charred surface)'],
              ['**Colour & Capillary Refill**', 'Pink/red, brisk blanching', 'Pearly white / charred black; **no blanching**'],
              ['**Pinprick Sensation**', 'Intact and **exquisitely painful**', '**Absent (painless / anaesthetic)**'],
              ['**Healing**', 'Spontaneous (10–14 days)', 'Requires **tangential excision & SSG**'],
            ],
          },
        },
        {
          label: '(b)',
          title: 'Management of Shock',
          definition:
            '**Shock** is a life-threatening clinical syndrome of **acute circulatory failure** leading to inadequate cellular oxygen delivery and widespread tissue hypoperfusion. Management must be immediate, goal-directed, and simultaneously target **resuscitation** and **reversing the underlying cause**.',
          clinicalFeatures: [
            'Hypotension (SBP <90 mmHg or MAP <65 mmHg), tachycardia, tachypnoea, cold clammy skin (warm flushed early in distributive/septic shock), capillary refill >3 sec, oliguria (<0.5 mL/kg/hr), and confusion/lethargy.',
          ],
          managementAndTreatment: [
            '**1. Immediate Primary Resuscitation (VIP / ABCDE Protocol)**:\n   - **Position**: Supine with legs elevated 15–20° (modified Trendelenburg — avoid in cardiogenic shock/pulmonary oedema).\n   - **Airway & Ventilation (V)**: Clear airway, high-flow **100% Oxygen** via non-rebreather mask; intubate if GCS ≤8 or severe respiratory distress.\n   - **Vascular Access & Infusion (I)**: Insert **two large-bore (14G–16G) peripheral IV cannulae** (or central venous line); draw blood for grouping/cross-match, CBC, lactate, ABG, electrolytes, cultures.\n   - **Fluid Resuscitation**: Rapid bolus of **isotonic crystalloids (Ringer’s Lactate / 0.9% Normal Saline)** 1–2 L in adults (20 mL/kg in children) in hypovolaemic/septic shock; switch to **packed RBCs + FFP + platelets (1:1:1 massive transfusion protocol)** in Class III–IV haemorrhagic shock.',
            '**2. Specific Etiological & Pharmacological Therapy (P — Pump / Cause)**:\n   - **Haemorrhagic Shock**: Urgent surgical/endoscopic/interventional **haemostasis** (direct pressure, tourniquet, laparotomy, **Tranexamic acid 1 g IV** within 3 hours of trauma).\n   - **Septic Shock (Surviving Sepsis Bundle)**: IV crystalloids 30 mL/kg, **broad-spectrum IV antibiotics within 1 hour**, **source control** (drain abscess/debride), and **Noradrenaline** (first-line vasopressor, target MAP ≥65 mmHg).\n   - **Cardiogenic Shock**: Cautious fluids, **Dobutamine + Noradrenaline**, urgent coronary reperfusion (PCI), diuretics for pulmonary oedema, IABP.\n   - **Anaphylactic Shock**: Immediate **IM Adrenaline 0.5 mg (1:1000)** into anterolateral thigh, IV fluids, hydrocortisone, chlorpheniramine, nebulised salbutamol.\n   - **Obstructive Shock**: Immediate **needle decompression + chest tube** (tension pneumothorax), **pericardiocentesis** (cardiac tamponade), or thrombolysis/anticoagulation (massive PE).\n   - **Neurogenic Shock**: IV fluids + vasopressors (**Phenylephrine / Noradrenaline**) + **Atropine** for severe bradycardia + spinal immobilisation.',
            '**3. Continuous Clinical & Haemodynamic Monitoring**:\n   - **Hourly Urine Output** via Foley catheter (target **≥0.5 mL/kg/hr** adults — most practical organ-perfusion marker).\n   - Pulse, BP/MAP (target ≥65 mmHg), SpO₂, ECG, mental status, capillary refill, **CVP (8–12 cm H₂O)**, and **serial serum lactate clearance (<2 mmol/L)** + base deficit.',
          ],
          diagram: {
            title: 'VIP Resuscitation Algorithm in Acute Shock',
            ascii: `   [ V ] VENTILATE : Airway + High-Flow O2 (Intubate if needed)
             |
   [ I ] INFUSE    : 2 Wide-Bore IVs -> Crystalloid Bolus (RL/NS)
             |        + Cross-Matched Blood (if Haemorrhagic)
   [ P ] PUMP &    : Identify Type -> Stop Bleed / Antibiotics /
         PRESSORS     IM Adrenaline / PCI / Decompress Tension PTX
             |        Add Noradrenaline / Dobutamine if MAP < 65 mmHg
             v
   [ MONITOR ]     : Urine Output >= 0.5 mL/kg/hr | Lactate Clearance | MAP >= 65`,
            caption: 'Structured emergency sequence for managing circulatory shock.',
          },
        },
      ],
      conclusion:
        'Systematic burn classification and disciplined VIP/ABCDE shock resuscitation save lives by preventing irreversible organ hypoxia and burn wound conversion.',
    },
  },
  {
    id: 'sur-2019-q3',
    year: 2019,
    examSession: 'June 2019',
    paperCode: 'P-661',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '5 × 4 = 20',
    topicId: 'infections_swellings',
    topicName: 'Infections, Abscesses, Cysts & Swellings',
    question: 'Write short notes on :',
    subQuestions: [
      '(a) Sebaceous cyst',
      "(b) Raynau'ds disease",
      '(c) Keloid',
      '(d) Syphilitic ulcer',
    ],
    keywords: [
      'Sebaceous Cyst',
      'Punctum',
      "Raynaud's Disease",
      'Triphasic Colour Change',
      'Keloid vs Hypertrophic Scar',
      'Hunterian Chancre',
    ],
    answer: {
      definition:
        'This 20-mark short-note question covers four essential surgical entities: **Sebaceous cyst (epidermoid retention cyst)**, **Raynaud’s disease (digital vasospasm)**, **Keloid (abnormal dermal fibroproliferation)**, and **Syphilitic ulcer (primary chancre & tertiary gummatous ulcer)**.',
      managementAndTreatment: [
        {
          heading: 'Overview',
          paragraphs: [
            'All four short notes (a)–(d) are structured with definition, pathology/etiology, classic clinical signs, and definitive management.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Sebaceous Cyst (Epidermoid / Retention Cyst)',
          definition:
            'A **sebaceous cyst** is a **retention cyst** caused by obstruction of the mouth of a sebaceous gland duct, resulting in accumulation of **putty-like, foul-smelling cheesy sebum** (keratin & fatty debris) within a stratified squamous epithelial sac.',
          etiology: [
            'Blockage of sebaceous duct opening by keratin plugs, inflammation, or trauma.',
            '**Common Sites**: **Scalp (commonest)**, face, neck, back, chest, and scrotum. **NEVER occurs on palms and soles** (no sebaceous glands!).',
          ],
          clinicalFeatures: [
            'Painless, smooth, hemispherical, **fluctuant** intradermal swelling **fixed to the overlying skin** (cannot pinch skin over the summit), freely mobile over deeper structures.',
            '**Pathognomonic Sign**: Presence of a central dark **PUNCTUM** (~70% of cases) representing the blocked duct opening; **moulding / indentation sign** positive; **NOT transilluminant**.',
          ],
          managementAndTreatment: [
            '**Uninfected Cyst**: **Complete surgical excision** of the entire cyst wall with an **elliptical skin incision enclosing the punctum** under local anaesthesia (leaving even a tiny fragment of cyst wall causes recurrence).',
            '**Infected / Abscessed Cyst**: Incision, drainage of pus, and antibiotics first; perform definitive excision of the wall 4–6 weeks later once inflammation resolves.',
          ],
          complications: ['Infection & abscess formation, rupture/ulceration (**Cock’s peculiar tumour** on scalp), **sebaceous horn** (hardened keratin spike), and calcification.'],
        },
        {
          label: '(b)',
          title: "Raynaud's Disease (Original Paper Print: \"Raynau'ds disease\")",
          definition:
            "**Raynaud's disease (Primary Raynaud’s phenomenon)** is an **idiopathic, bilateral, symmetrical paroxysmal vasospasm of the digital arterioles** of the fingers (and occasionally toes), triggered by **cold exposure or emotional stress**, predominantly affecting young females (20–40 years) without underlying structural vascular disease.",
          etiology: [
            'Exaggerated local sympathetic α₂-adrenergic arteriolar vasoconstriction in response to cold/stress. *(Must distinguish from **Secondary Raynaud’s syndrome** due to scleroderma/CREST, SLE, thoracic outlet syndrome/cervical rib, or vibrating tools.)*',
          ],
          clinicalFeatures: [
            '**Classic Triphasic Colour Change (White → Blue → Red)**:\n   1. **Phase of Local Syncope (Pallor / White)**: Sudden digital arteriolar spasm → dead-white, cold, numb fingers.\n   2. **Phase of Local Asphyxia (Cyanosis / Blue)**: Stagnant deoxygenated blood in dilated capillaries → dusky bluish-purple, aching fingers.\n   3. **Phase of Recovery (Rubor / Red)**: Reactive hyperaemia as spasm relaxes → bright red, warm, throbbing/tingling fingers.',
            'Radial and ulnar pulses remain **completely normal**.',
          ],
          investigations: [
            'Clinical diagnosis; exclude secondary causes via **ANA, anti-Scl-70, anti-centromere antibodies**, ESR, **Nailfold capillaroscopy** (normal in primary), **Chest/Cervical spine X-ray** (cervical rib), and **Arterial Doppler**.',
          ],
          managementAndTreatment: [
            '**Conservative**: Strict **cold avoidance** (warm gloves/socks), **complete smoking cessation**, avoid beta-blockers/ergotamine/vibrating tools.',
            '**Medical**: **Calcium Channel Blockers (Nifedipine / Amlodipine — first-line vasodilators)**, prazosin, topical glyceryl trinitrate, or phosphodiesterase-5 inhibitors (sildenafil) / IV iloprost in severe ischaemia.',
            '**Surgical**: **Cervicodorsal (thoracic) sympathectomy** only for severe refractory cases with digital ulceration.',
          ],
          complications: ['Recurrent painful attacks; rare fingertip micro-ulceration or pulp atrophy (more typical of secondary Raynaud’s).'],
        },
        {
          label: '(c)',
          title: 'Keloid',
          definition:
            'A **keloid** ("claw-like" growth) is an abnormal, excessive proliferation of **immature, dense, hyalinised Type III/I collagen** in the dermis following minor skin injury, which characteristically **invades and extends BEYOND the original boundaries of the wound** and does NOT regress spontaneously.',
          etiology: [
            'Genetic predisposition (autosomal dominant tendency), **dark-skinned individuals**, young adults (10–30 years), high skin-tension sites (**pre-sternal area — commonest**, earlobes after piercing, deltoid/vaccination site, shoulders), burns, acne, and wound infection.',
          ],
          clinicalFeatures: [
            'Smooth, firm, rubbery, raised, **pinkish-brown/violaceous glossy plaque** with **claw-like irregular projections** encroaching onto normal surrounding skin; associated with **itching, tenderness, and cosmetic disfigurement**.',
          ],
          managementAndTreatment: [
            '**Rule**: **Simple surgical excision alone is CONTRAINDICATED** because recurrence rate exceeds 70–80% and the recurrent keloid grows even larger!',
            '**First-Line Therapy**: **Intralesional Triamcinolone Acetonide** injections (10–40 mg/mL every 3–4 weeks) + **Silicone gel sheeting** and pressure garments.',
            '**Refractory Keloids**: **Intralesional excision** (leaving a thin rim) combined immediately with post-op **triamcinolone / 5-FU / cryotherapy / superficial radiotherapy**, or **pulsed-dye laser**.',
            '**Homoeopathic Adjuncts**: **Graphites**, **Silicea**, **Fluoric acid**, and **Thiosinaminum**.',
          ],
          table: {
            caption: 'Keloid vs. Hypertrophic Scar',
            headers: ['Feature', 'Keloid', 'Hypertrophic Scar'],
            rows: [
              ['**Wound Margins**', '**Extends BEYOND** original wound borders (claw-like)', '**Confined strictly WITHIN** original wound borders'],
              ['**Natural Course**', 'Persists / continues growing; **never regresses**', 'Spontaneously softens & flattens after 6–12 months'],
              ['**Common Sites**', 'Pre-sternal, earlobes, deltoid', 'Across flexor joints / high-tension incisions'],
              ['**Recurrence after Excision**', 'Very high (~80%)', 'Low / rare'],
            ],
          },
        },
        {
          label: '(d)',
          title: 'Syphilitic Ulcer',
          definition:
            'A **syphilitic ulcer** is a specific infective ulcer caused by the spirochaete **Treponema pallidum**, presenting in two distinct surgical forms: the **Primary Hunterian Chancre** (Primary Syphilis) and the **Tertiary Gummatous Ulcer** (Tertiary Syphilis).',
          etiology: [
            'Sexually transmitted (or rarely congenital/transfusion) infection by **Treponema pallidum**.',
          ],
          clinicalFeatures: [
            '**1. Primary Syphilitic Ulcer (Hard / Hunterian Chancre)**:\n   - Develops 2–4 weeks post-exposure on **glans penis, prepuce, labia, cervix, lip, or tongue**.\n   - Usually **solitary, PAINLESS**, circular/oval ulcer with **clean red base**, **indurated "button-like" firm edges**, serous discharge, and **bilateral painless, discrete, rubbery ("shotty") inguinal lymphadenopathy**.',
            '**2. Tertiary Syphilitic Ulcer (Gummatous Ulcer)**:\n   - Appears years later over **anterior tibia, sternum, scalp, or palate/tongue**.\n   - **Painless, circular/serpiginous** ulcer with **classic "PUNCHED-OUT" vertical edges** and a **wash-leather sloughing floor** (yellowish necrotic gumma); regional lymph nodes are usually NOT enlarged; heals with a thin **tissue-paper scar**.',
          ],
          investigations: [
            '**Dark-ground illumination microscopy** of chancre exudate (demonstrates motile spiral *T. pallidum*), **VDRL / RPR** (non-treponemal screening), and **TPHA / FTA-ABS** (specific treponemal confirmation); **HIV screening**.',
          ],
          managementAndTreatment: [
            '**Drug of Choice**: **Injection Benzathine Penicillin G 2.4 million units IM** (single dose for primary syphilis; weekly × 3 doses for late/tertiary gumma). In penicillin-allergic patients: **Doxycycline 100 mg BD** (14–28 days).',
            'Treat sexual partners, screen for other STIs, and monitor VDRL titres serially.',
          ],
          complications: ['Secondary bacterial infection, phagedenic destruction, perforation of hard palate/nasal septum (gumma), cardiovascular syphilis (aortic aneurysm), and neurosyphilis.'],
        },
      ],
      conclusion:
        'Each of these four lesions carries a signature clinical identifier: punctum (sebaceous cyst), triphasic colour change (Raynaud’s), claw-like extension beyond margins (keloid), and painless indurated/punched-out base (syphilitic ulcer).',
    },
  },
  {
    id: 'sur-2019-q4',
    year: 2019,
    examSession: 'June 2019',
    paperCode: 'P-661',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '5 × 4 = 20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Write short notes on :',
    subQuestions: [
      '(a) Berberis-Vulgaris in Renal Calculi',
      '(b) Lycopodium in Liver Disease',
      '(c) Silicea and Heparsulph in sinus',
      '(d) Carboveg & camphore in shock',
    ],
    keywords: [
      'Berberis vulgaris',
      'Lycopodium',
      'Silicea & Hepar sulph',
      'Sinus',
      'Carbo veg & Camphora',
    ],
    answer: {
      definition:
        'This 20-mark therapeutic short-note question evaluates four foundational homoeopathic surgical indications spanning **renal calculi, hepatic disorders, chronic sinuses, and circulatory shock**.',
      managementAndTreatment: [
        {
          heading: 'Clinical Note',
          paragraphs: [
            'Each sub-answer highlights guiding keynotes, pathological stage, comparative differentiations, modalities, and recommended clinical potencies.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Berberis Vulgaris in Renal Calculi',
          definition:
            '**Berberis vulgaris** is the foremost homoeopathic medicine for **left-sided renal calculi and ureteric colic** characterised by **radiating, stitching pains** and a **bubbling sensation** in the kidneys.',
          clinicalFeatures: [
            '**Characteristic Pain**: Sudden **stitching, cutting, tearing pains** originating in the **left kidney** and **radiating outward in all directions** — down the ureter into the bladder, urethra, groin, hips, and thighs.',
            '**Keynote Sensation**: Distinct **bubbling sensation** in the renal region (as if water were bubbling under the skin); soreness and stiffness in lumbar region.',
            '**Urine Character**: Thick, turbid, greenish or dark blood-red urine containing **bright reddish-yellow mealy / bran-like sediment** and copious **slimy mucus**; burning in urethra even when not urinating; pain in thighs/loins during micturition.',
            '**Modalities**: **<** Motion, jarring, stepping hard, standing, sudden movement; **>** Rest.',
          ],
          managementAndTreatment: [
            'Clinically effective in **Q (Mother Tincture, 10–15 drops in warm water)** or **6C–30C** during acute colic, paired with generous oral hydration and USG/NCCT-KUB monitoring.',
          ],
        },
        {
          label: '(b)',
          title: 'Lycopodium Clavatum in Liver Disease',
          definition:
            '**Lycopodium clavatum** is a deep-acting **right-sided hepatobiliary polychrest** indicated in **fatty liver, chronic hepatitis, gallstones, cirrhosis, and hepatic enlargement** accompanied by extreme flatulence and metabolic weakness.',
          clinicalFeatures: [
            '**Hepatic Symptoms**: Liver region sore, tender, and full with **dull aching or tension as if a cord/hoop were tied around the hypochondrium**; **cannot lie on the right side**; gallstone colic.',
            '**Digestive Triad**: **Excessive flatulence, bloating, and rumbling especially in the lower abdomen**, **cannot bear tight clothing** around waist, and **ravenous hunger with fullness after a few mouthfuls**.',
            '**Characteristic Time & Cravings**: Prominent **4 PM – 8 PM aggravation**; strong **craving for sweets and warm drinks**; sallow yellowish-grey skin; **red sand** in urine.',
            '**Constitutional Mind**: Intellectually sharp yet physically frail, anticipatory anxiety, irritable/dictatorial at home, fear of being alone.',
          ],
          managementAndTreatment: [
            'Administered in **30C–200C** in chronic hepatic insufficiency, cholelithiasis, and cirrhosis alongside low-fat diet, alcohol abstinence, and LFT/USG follow-up.',
          ],
        },
        {
          label: '(c)',
          title: 'Silicea and Hepar Sulph in Sinus',
          definition:
            'A **sinus** is a blind-ending granulation-lined track opening onto an epithelial surface. **Hepar sulph** and **Silicea** are complementary remedies addressing **acute hypersensitive suppurating sinuses** vs. **chronic indurated non-healing sinuses** respectively.',
          clinicalFeatures: [
            '**Hepar Sulphuris**: Indicated when the sinus opening is **red, inflamed, exquisitely tender to touch**, with **splinter-like throbbing pains** and thick, offensive, cheesy/blood-streaked pus; patient is **chilly, hypersensitive to cold drafts**, and irritable; better by warm moist poultices.',
            '**Silicea Terra**: Indicated in **chronic, indolent, painless or mildly sore sinuses** (post-abscess, osteomyelitis sinus with bone sequestra, pilonidal/perianal sinus, stitch sinus) with **hard indurated margins** and **thin, watery, acrid, offensive pus**; promotes **expulsion of necrotic bone/foreign bodies** and stimulates healthy granulation from the floor upward.',
          ],
          managementAndTreatment: [
            'Surgical curettage/removal of underlying focus (sequestrum, foreign suture, ATT in tuberculous sinus) combined with **Hepar sulph** (acute tender flare) followed by **Silicea 6X/30C/200C** (chronic closure).',
          ],
        },
        {
          label: '(d)',
          title: 'Carbo Veg & Camphora in Shock (Original Print: "Carboveg & camphore")',
          definition:
            'Both **Carbo vegetabilis** and **Camphora** are top-rank homoeopathic collapse remedies in surgical/traumatic shock, distinguished clearly by their **craving for fanning vs. aversion to covering** and **stage of collapse**.',
          clinicalFeatures: [
            '**Carbo Vegetabilis**: Late/advanced collapse from **haemorrhage, sepsis, or vital exhaustion** — **icy cold breath, cold nose & knees, bluish pallor, cold sweat**, faint pulse, and overwhelming **AIR HUNGER (wants doors/windows open and to be fanned hard)**.',
            '**Camphora Officinalis**: Sudden **initial shock/collapse** immediately after injury, burns, or surgery — **entire body icy cold and bluish**, weak thready pulse, **cold clammy skin**, yet the patient **cannot bear to be covered (throws off blankets)** despite freezing surface temperature.',
          ],
          managementAndTreatment: [
            'Always administer alongside mandatory emergency medical/surgical shock resuscitation (IV crystalloids/blood, oxygen, haemostasis, vasopressors).',
          ],
          table: {
            caption: 'Carbo Veg vs. Camphora in Acute Shock',
            headers: ['Feature', 'Carbo Vegetabilis', 'Camphora Officinalis'],
            rows: [
              ['**Stage**', 'Advanced/terminal exhaustion, haemorrhage, sepsis', 'Sudden **initial collapse** after trauma/pain/burns'],
              ['**Keynote Modality**', '**Wants to be fanned hard** (air hunger)', '**Throws off covers** despite icy cold body'],
              ['**Coldness**', 'Cold breath, nose, tongue, knees', '**Entire body surface icy cold** & dry/clammy'],
              ['**Onset**', 'Gradual sinking of vital force', 'Sudden, rapid prostration with anguish'],
            ],
          },
        },
      ],
      conclusion:
        'Mastery of keynote differentiations — Berberis radiating pain, Lycopodium 4–8 PM hepatic flatulence, Hepar vs. Silicea in sinuses, and Carbo veg vs. Camphora in shock — ensures high-scoring surgical therapeutics answers.',
    },
  },
  {
    id: 'sur-2019-q5',
    year: 2019,
    examSession: 'June 2019',
    paperCode: 'P-661',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '4 × 5 = 20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Write short notes on :',
    subQuestions: [
      '(a) Cantharis in Burn',
      '(b) Belladonna in Boils',
      '(c) Secale in Gangrene',
      '(d) Arnica in Accident',
    ],
    keywords: [
      'Cantharis',
      'Belladonna',
      'Secale cornutum',
      'Arnica montana',
      'Surgical First Aid',
    ],
    answer: {
      definition:
        'This 20-mark question examines four cornerstone acute surgical remedies: **Cantharis in burns**, **Belladonna in early boils**, **Secale cornutum in dry gangrene**, and **Arnica montana in accidents/trauma**.',
      managementAndTreatment: [
        {
          heading: 'Clinical Principle',
          paragraphs: [
            'Each remedy matches a distinct pathological signature — vesiculation (Cantharis), acute arterial hyperaemia (Belladonna), arteriolar ischaemia (Secale), and blunt capillary extravasation (Arnica).',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Cantharis Vesicatoria in Burn',
          definition:
            '**Cantharis** is the premier homoeopathic medicine for **1st- and 2nd-degree burns and scalds**, especially when **intense raw burning pain and blister formation (vesication)** dominate.',
          clinicalFeatures: [
            '**Pathological Affinity**: Produces and cures violent **inflammatory vesication (large serous bullae/blisters)** on fiery red skin.',
            '**Pain & Modality**: **Intolerable, smarting, raw, scalding, fiery burning pain**; markedly **ameliorated by cold applications** (cool water compresses) and aggravated by touch or warmth.',
            '**Clinical Benefit**: Given promptly after burn/scald, it **relieves agonising burning pain, limits blister formation, and reduces secondary burn nephritis/dysuria** (strangury after extensive burns).',
          ],
          managementAndTreatment: [
            'Internal **Cantharis 30C** repeated frequently in acute minor/moderate burns; diluted sterile **Cantharis Q lotion** (only on intact/non-septic minor burns) alongside standard cool-water first aid and surgical burn care for major burns.',
          ],
        },
        {
          label: '(b)',
          title: 'Belladonna in Boils',
          definition:
            '**Belladonna** is the foremost remedy in the **very FIRST (hyperaemic / pre-suppurative) stage of acute boils (furuncles)** before pus has formed.',
          clinicalFeatures: [
            '**Classic Celsus Inflammatory Pentad**: Sudden, violent onset with **bright scarlet-red**, **glossy, intensely hot, swollen** swelling radiating heat even to the examiner’s hand.',
            '**Pain Character**: **Violent, severe THROBBING, pulsating pain** synchronous with the arterial pulse; sudden coming and going of pains.',
            '**Systemic Concomitants**: High fever, flushed face, dilated pupils, **full bounding pulse**, dry hot skin without much thirst, and hypersensitivity to **jar, touch, light, and noise**.',
          ],
          managementAndTreatment: [
            'Prescribe **Belladonna 30C/200C** at the earliest onset to **abort inflammation before suppuration**; once throbbing shifts to splinter-like chilliness/pus formation, transition to **Hepar sulph**.',
          ],
        },
        {
          label: '(c)',
          title: 'Secale Cornutum in Gangrene',
          definition:
            '**Secale cornutum (Ergot of Rye)** is the leading homoeopathic medicine for **dry, senile, atherosclerotic, and diabetic gangrene** driven by **persistent peripheral arteriolar vasoconstriction**.',
          clinicalFeatures: [
            '**Lesion Character**: **Dry, shrivelled, wrinkled, cold, bluish-black gangrene** of toes, feet, or fingers (especially in **thin, scrawny, feeble, elderly patients** with poor peripheral circulation).',
            '**Paradoxical Keynote**: Affected limb feels **icy cold objectively to touch**, yet the patient experiences **intense internal BURNING as if sparks of fire were falling on the part**.',
            '**Modality**: **Markedly AGGRAVATED by heat/covering** and **AMELIORATED by cold air and uncovering** the gangrenous limb (opposite of Arsenicum album, which wants warmth!).',
            '**Associated Signs**: Formication (crawling sensation under skin), numbness, cramping calves (intermittent claudication), dark passive oozing if ulcerated.',
          ],
          managementAndTreatment: [
            'Use **Secale cornutum 30C/200C** alongside smoking cessation, foot protection, Doppler vascular assessment, and surgical consultation.',
          ],
        },
        {
          label: '(d)',
          title: 'Arnica Montana in Accident (Blunt Trauma & Shock)',
          definition:
            '**Arnica montana** is the universal **first-line homoeopathic remedy for mechanical accidents, falls, blows, concussions, contusions, sprains, and blunt trauma** (with intact skin), accelerating blood resorption and preventing traumatic shock.',
          clinicalFeatures: [
            '**Sensation**: Whole body feels **sore, lame, beaten, and bruised**; **bed feels too hard** causing restless shifting to find a soft spot.',
            '**Haematoma & Ecchymosis**: Rapidly promotes absorption of **subcutaneous bruising (black-and-blue ecchymosis)**, haematomas, and subdural/concussion effusions.',
            '**Mental State in Accident**: **Traumatic shock/stupor** — patient answers correctly when spoken to, **insists "I am quite well, send the doctor away"** despite severe injury, and **fears being touched or approached**.',
            '**Fever/Head**: Hot head with **cold nose and cold body/extremities**.',
          ],
          managementAndTreatment: [
            'Administer **Arnica 30C/200C** internally after blunt trauma/head concussion/fracture reduction alongside full ATLS trauma evaluation (CT head/X-rays/surgical haemostasis). **Never apply Arnica tincture on broken/open skin** (causes erysipelatous dermatitis — use **Calendula** for open wounds).',
          ],
        },
      ],
      conclusion:
        'Matching **Cantharis** (burning blisters), **Belladonna** (bright-red throbbing pre-pus boil), **Secale** (cold dry gangrene better uncovering), and **Arnica** (blunt trauma & bruised shock) directly reflects Hahnemannian clinical precision.',
    },
  },

  // =========================================================================
  // PAPER 4: 2018 · CODE P-546 · EXAMINATION 2018 · PAPER I (NEW COURSE)
  // =========================================================================
  {
    id: 'sur-2018-q1',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section I',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'burns',
    topicName: 'Burns & Thermal Injuries',
    question: 'Define burn. Write its types. Write Patho-Physiology of burn and write management of 60% of burn.',
    keywords: [
      'Pathophysiology of Burn',
      '60% TBSA Burn Management',
      'Parkland Calculation',
      'Capillary Leak',
      'Burn ICU Protocol',
      'Hypermetabolic Phase',
    ],
    answer: {
      definition:
        'A **burn** is a coagulative tissue injury to skin and/or underlying structures produced by thermal energy (flame, scalds, contact), chemicals, electricity, friction, or radiation. A **60% TBSA burn** is a **critical, life-threatening major burn** demanding immediate Burn ICU resuscitation.',
      etiology: [
        'Flame/LPG/kerosene burns, scalds (boiling liquids), high-voltage electricity, strong acids/alkalis, and radiation.',
      ],
      classification: {
        summary: 'Types of burns classified by depth and mechanism:',
        items: [
          '**By Cause**: Thermal (flame/scald/contact), Electrical, Chemical (acid/alkali), Radiation, Inhalational.',
          '**By Depth**: **1st Degree** (superficial epidermal), **2nd Degree Superficial** (papillary dermis — painful red blisters), **2nd Degree Deep** (reticular dermis — mottled, scarring), **3rd Degree** (full-thickness painless leathery eschar), **4th Degree** (muscle/bone).',
        ],
      },
      clinicalFeatures: {
        paragraphs: [
          '**Pathophysiology of a Major (60% TBSA) Burn** involves both **Local** and **Systemic** cascades:',
        ],
        bullets: [
          '**1. Local Pathophysiology (Jackson’s 3 Zones)**: Central **Zone of Coagulation** (irreversible protein denaturation), surrounded by **Zone of Stasis** (microvascular thrombosis/ischaemia — turns necrotic if hypotension/infection occurs), and outer **Zone of Hyperaemia**.',
          '**2. Systemic Vascular & Fluid Shifts (First 24–48 hrs — Ebb / Shock Phase)**:\n   - Massive release of **histamine, bradykinin, prostaglandins, leukotrienes, TNF-α, IL-1/IL-6** triggers **generalised capillary permeability** (even in unburned tissues once TBSA >25–30%).\n   - Huge **extravasation of plasma water, electrolytes, and albumin** into the interstitial space → massive burn oedema, **severe hypovolaemia**, **haemoconcentration (high haematocrit)**, reduced cardiac output, and **burn hypovolaemic shock**.',
          '**3. Renal, GI, Pulmonary & Haematological Effects**:\n   - **Renal**: Decreased GFR → oliguria/acute tubular necrosis; haemoglobinuria/myoglobinuria in deep burns.\n   - **GI**: Splanchnic ischaemia → paralytic ileus, bacterial translocation, and **Curling’s stress ulcer**.\n   - **Haematological**: Early thermal RBC haemolysis, hyperkalaemia from lysed cells, later anaemia & thrombocytosis.\n   - **Immunological**: Loss of skin barrier + impaired neutrophil/T-cell function → extreme susceptibility to **burn sepsis**.',
          '**4. Hypermetabolic (Flow) Phase (After 48–72 hrs)**: Surge in catecholamines, cortisol, and glucagon drives resting energy expenditure up by **100%**, causing severe **protein catabolism, muscle wasting, hyperglycaemia, and weight loss**.',
        ],
      },
      investigations: [
        'CBC & serial **Haematocrit**, Blood grouping & cross-match, **ABG + COHb + Lactate**, Serum electrolytes (Na⁺, K⁺, Ca²⁺), RFT, LFT, Serum Albumin, Coagulation profile, Chest X-ray, ECG, and **strict hourly urine output monitoring**.',
      ],
      managementAndTreatment: [
        {
          heading: 'Step-by-Step Management of a 60% TBSA Major Burn (Example: 60 kg Adult)',
          bullets: [
            '**1. Burn ICU Admission & Airway Priority**:\n   - Place on sterile burn sheets in a **warm (28–32°C) barrier-nursed room** (prevents lethal hypothermia).\n   - Administer **100% humidified oxygen**; perform **early endotracheal intubation** if facial/inhalational burns or hoarseness exist.\n   - Insert **two large-bore IV cannulae** (or central venous line) + **Foley urinary catheter** + **Nasogastric (Ryle’s) tube** (mandatory in >20% TBSA for gastric decompression and subsequent enteral feeding).',
            '**2. Exact Parkland Fluid Resuscitation Calculation (Example: 60 kg Adult with 60% Burn)**:\n   - **Formula**: `4 mL × Weight (kg) × % TBSA` = `4 × 60 × 60` = **14,400 mL (14.4 Litres) of Ringer’s Lactate in the first 24 hours**.\n   - **First 8 hours (from time of burn)**: **7,200 mL** (~900 mL/hr).\n   - **Next 16 hours**: **7,200 mL** (~450 mL/hr).\n   - **Titration Rule**: Adjust hourly rate dynamically to maintain **urine output = 0.5–1 mL/kg/hr (30–60 mL/hr)**, MAP ≥65 mmHg, and falling lactate.\n   - **Day 2 (24–48 hrs)**: Capillary leak seals — switch to **colloids (5% Albumin, 0.3–0.5 mL/kg/%TBSA)** + **5% Dextrose in water** to replace evaporative free-water loss and keep serum Na⁺ normal.',
            '**3. Pain, Ulcer, Tetanus & Thromboembolism Prophylaxis**:\n   - **IV Morphine / Fentanyl** titrated carefully (never IM).\n   - **IV Pantoprazole** (prevents Curling’s ulcer); **TT 0.5 mL IM ± HTIG**; **LMWH** for DVT prophylaxis.',
            '**4. Burn Wound Care & Surgical Intervention**:\n   - Gentle cleansing with sterile saline/chlorhexidine; apply **1% Silver Sulfadiazine** or nanocrystalline silver closed dressings.\n   - **Urgent Escharotomy** if circumferential deep burns compromise limb circulation or thoracic expansion.\n   - **Staged Early Tangential Excision & Split-Skin Grafting (SSG)** (using meshed autografts / cadaver allografts / Integra due to limited donor skin in 60% burn) starting Days 3–7.',
            '**5. High-Calorie Enteral Nutrition & Infection Surveillance**:\n   - Begin **early enteral feeding within 24 hrs** via NG tube using **Curreri Formula**: `25 kcal/kg + 40 kcal/%TBSA` = `(25 × 60) + (40 × 60)` = **3,900 kcal/day** with **1.5–2 g/kg/day protein**, Vitamin C, Zinc, and Glutamine.\n   - Avoid blind prophylactic systemic antibiotics; give culture-guided IV antibiotics immediately if sepsis develops (*Pseudomonas*, MRSA, *Acinetobacter*, *Candida*).',
            '**6. Rehabilitation**: Anti-contracture splinting, early physiotherapy, psychological counselling, and pressure garments post-healing.',
          ],
          diagram: {
            title: 'Pathophysiological Cascade & 48-Hour Resuscitation Timeline (60% Burn)',
            ascii: `   [ 60% THERMAL INJURY ]
            |
     Cytokine Storm (Histamine, TNF-a, IL-6)
            |
     Systemic Capillary Leak --> Massive Plasma Loss --> Burn Shock
            |
   =================================================================
   0–8 hrs   : 50% Parkland RL (7.2 L for 60 kg) + Airway + Foley + NG
   8–24 hrs  : 50% Parkland RL (7.2 L) | Target Urine >= 30-60 mL/hr
   24–48 hrs : Capillary leak seals -> Colloid (Albumin) + D5W + Enteral Feed
   Day 3–14  : Staged Tangential Excision + Meshed SSG + Sepsis Watch`,
            caption: 'Timeline integrating burn pathophysiology with ICU resuscitation in a 60% TBSA burn.',
          },
        },
      ],
      complications: [
        'Refractory burn shock, ARDS/inhalational lung injury, acute kidney injury, **burn wound sepsis & MODS (leading cause of late death)**, Curling’s ulcer, compartment syndrome, severe contractures, and Marjolin’s ulcer.',
      ],
      conclusion:
        'A 60% TBSA burn is a systemic physiological crisis; survival depends on meticulous ICU airway protection, Parkland fluid titration against hourly urine output, early enteral hyperalimentation, sepsis control, and staged excision with meshed skin grafting.',
    },
  },
  {
    id: 'sur-2018-q2',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section I',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '05 + 05 = 10',
    topicId: 'hernia_anorectal',
    topicName: 'Hernia, Sinus & Anorectal Surgery',
    question: 'Write short notes on :',
    subQuestions: [
      '(i) Seba ceous cyst (05)',
      '(ii) Sinus & fistula (05)',
    ],
    keywords: [
      'Sebaceous Cyst',
      'Punctum',
      'Sinus vs Fistula',
      'Causes of Persistence',
      'Excision',
    ],
    answer: {
      definition:
        'This 10-mark short-note question tests two fundamental general surgical concepts: **(i) Sebaceous cyst** (original print: "Seba ceous cyst") and **(ii) Sinus & Fistula** (definitions, causes of persistence, and management).',
      managementAndTreatment: [
        {
          heading: 'Structure',
          paragraphs: [
            'Both 5-mark short notes (i) and (ii) are answered thoroughly below.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(i)',
          title: 'Sebaceous Cyst (Original Print: "Seba ceous cyst")',
          definition:
            'A **sebaceous cyst (epidermoid retention cyst)** is a benign intradermal cystic swelling caused by blockage of a sebaceous gland duct, filled with greyish-white, foul-smelling, cheesy sebum/keratin.',
          clinicalFeatures: [
            '**Common Sites**: Scalp (commonest), face, neck, back, scrotum; **absent on palms & soles**.',
            '**Examination**: Smooth, tense/fluctuant, **attached to overlying skin**, mobile over deeper plane, **non-transilluminant**, with a diagnostic central black **PUNCTUM** (~70%).',
          ],
          managementAndTreatment: [
            '**Complete surgical excision** of the entire sac wall via an elliptical skin incision enclosing the punctum under local anaesthesia (prevents recurrence).',
            'If infected/abscessed → I&D + antibiotics first, then elective excision after inflammation settles.',
          ],
          complications: ['Suppuration/abscess, rupture → **Cock’s peculiar tumour** (fungating scalp ulcer mimicking SCC), **sebaceous horn**, calcification.'],
        },
        {
          label: '(ii)',
          title: 'Sinus & Fistula',
          definition:
            '• A **Sinus** is a **blind-ending track** lined by granulation tissue (or epithelium) connecting a deep cavity/focus to an epithelial surface (one opening only, e.g., pilonidal sinus, osteomyelitis sinus).\n• A **Fistula** is an **abnormal communication** lined by granulation tissue or epithelium connecting **two epithelial-lined surfaces** (e.g., fistula-in-ano, vesicovaginal fistula, tracheo-oesophageal fistula).',
          etiology: [
            '**Congenital**: Pre-auricular sinus, branchial fistula, thyroglossal fistula, tracheo-oesophageal fistula.',
            '**Acquired**: Infection/abscess (cryptoglandular fistula-in-ano, TB, actinomycosis), trauma/iatrogenic surgery, malignancy, radiation, and Crohn’s disease.',
            '**Classic Causes of Persistence of a Sinus / Fistula (High-Yield Exam List — "F-O-R-E-I-G-N")**:\n   1. **Foreign body** or necrotic tissue (sequestrum, retained gauze/suture).\n   2. **Obstruction** distal to the fistula (e.g., distal bowel/urethral stricture).\n   3. **Specific chronic infections** (Tuberculosis, Actinomycosis, Syphilis).\n   4. **Epithelialisation** of the track.\n   5. **Malignancy** or prior **irradiation**.\n   6. **Inadequate / non-dependent drainage** or continuous passage of fluid/faeces/urine.',
          ],
          investigations: [
            'Discharge culture & AFB/CBNAAT, **Fistulogram / Sinogram**, **MRI**, and biopsy of track wall.',
          ],
          managementAndTreatment: [
            '**1. Remove the Underlying Persisting Cause** (extract sequestrum/foreign body, relieve distal obstruction, give ATT for TB).',
            '**2. Surgical Treatment**: Adequate drainage, **sinusectomy / fistulotomy / fistulectomy** (complete excision of track), or sphincter-preserving **seton / LIFT** for high fistula-in-ano.',
          ],
          table: {
            caption: 'Key Differences: Sinus vs. Fistula',
            headers: ['Feature', 'Sinus', 'Fistula'],
            rows: [
              ['**Openings**', '**One** surface opening (blind-ending track)', '**Two** openings connecting two epithelial surfaces'],
              ['**Examples**', 'Pilonidal sinus, pre-auricular sinus, chronic osteomyelitis sinus', 'Fistula-in-ano, enterocutaneous fistula, vesicovaginal fistula'],
              ['**Discharge**', 'Pus, seropurulent fluid, bone spicules, sulphur granules', 'Pus, faeces, urine, saliva, or GI contents depending on organ'],
            ],
          },
        },
      ],
      conclusion:
        'Complete wall excision cures sebaceous cysts, while eradicating any persisting cause (foreign body, distal obstruction, TB, malignancy) is essential to heal any sinus or fistula permanently.',
    },
  },
  {
    id: 'sur-2018-q3',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section I',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'gangrene_vascular',
    topicName: 'Gangrene & Vascular Disorders',
    question: 'Define Gangrene. Write its causes, types and clinical features of dry and wet gangrene along with management.',
    keywords: [
      'Gangrene',
      'Dry Gangrene',
      'Wet Gangrene',
      'Line of Demarcation',
      'Revascularisation',
      'Amputation',
    ],
    answer: {
      definition:
        '**Gangrene** is **macroscopic necrosis (death) of tissue in bulk accompanied by bacterial putrefaction**, resulting from critical deprivation of arterial blood flow, combined arteriovenous stasis, or fulminant necrotising infection.',
      etiology: [
        '**Arterial Occlusion**: Atherosclerosis (senile), **Buerger’s disease (TAO)**, diabetic vascular disease, arterial embolism/thrombosis, Raynaud’s, ergotism.',
        '**Infective**: *Clostridium perfringens* (gas gangrene), Fournier’s gangrene, Meleney’s gangrene, diabetic foot sepsis.',
        '**Traumatic & Mechanical**: Crush injuries, arterial transection, tight casts/tourniquets, strangulated hernia/volvulus.',
        '**Physical & Chemical**: Frostbite, deep thermal/electrical burns, strong corrosives, intra-arterial drug injection.',
      ],
      classification: {
        summary: 'Three principal clinical types:',
        items: [
          '**Dry Gangrene**: Gradual arterial occlusion, desiccated black mummification, crisp **line of demarcation**, minimal systemic toxicity.',
          '**Wet Gangrene**: Venous + arterial stasis or severe infection (e.g., diabetic foot, strangulated bowel), boggy foul-smelling rapid spread, **no demarcation**, severe sepsis.',
          '**Gas Gangrene**: Clostridial myonecrosis with crepitus, gas bubbles on X-ray, and rapid toxaemic shock.',
        ],
      },
      clinicalFeatures: {
        table: {
          caption: 'Clinical Differentiation of Dry vs. Wet Gangrene',
          headers: ['Parameter', 'Dry Gangrene', 'Wet Gangrene'],
          rows: [
            ['**Vascular Mechanism**', 'Slow arterial occlusion; veins patent', 'Arterial + venous obstruction / severe infection'],
            ['**Tissue Appearance**', 'Shrunken, hard, dry, mummified black', 'Swollen, oedematous, soft, blistered, purplish-black'],
            ['**Putrefaction & Smell**', 'Minimal / odourless', 'Severe putrefaction; intensely foul smell'],
            ['**Line of Demarcation**', '**Clear, sharp, hyperaemic line**', '**Ill-defined / absent**; rapid proximal spread'],
            ['**General Condition**', 'Afebrile, non-toxic', 'High fever, tachycardia, **septic shock**'],
          ],
        },
      },
      investigations: [
        'CBC, **FBS/HbA1c**, RFT, Lipid profile, Blood & pus culture; **ABPI**, **Arterial/Venous Colour Doppler**, **CT Angiography / DSA**; **Plain X-ray** (gas shadows / osteomyelitis / arterial calcification).',
      ],
      managementAndTreatment: [
        {
          heading: '1. General Systemic & Preventive Care',
          bullets: [
            '**Strict smoking cessation** (mandatory in Buerger’s disease & atherosclerosis), optimal **insulin glycaemic control** in diabetics, blood transfusion for anaemia, nutritional support, and analgesia.',
            'Protect the affected limb: **Keep dry gangrene strictly DRY and exposed** (use bed cradle; NEVER apply hot fomentation or tight dressings — heat raises metabolic O₂ demand and accelerates necrosis!).',
          ],
        },
        {
          heading: '2. Specific Management of Dry Gangrene',
          bullets: [
            '**Pharmacotherapy**: Antiplatelets (**Aspirin 75–150 mg / Clopidogrel**), statins, **Cilostazol** or Pentoxifylline for claudication.',
            '**Vascular Salvage (Before Amputation)**: Perform **Percutaneous Transluminal Angioplasty (PTA) / stenting** or **bypass grafting** (femoropopliteal/aorto-bifemoral) if CT angiography shows reconstructible proximal stenosis.',
            '**Definitive Surgery**: Wait for a **clear line of demarcation** to form, then perform **conservative elective amputation** (toe/ray/transmetatarsal/below-knee) at the lowest viable vascular level (determined by skin temperature, Doppler, and bleeding at incision).',
          ],
        },
        {
          heading: '3. Emergency Management of Wet Gangrene',
          bullets: [
            '**Immediate Resuscitation**: IV crystalloids, correction of electrolytes/ketoacidosis, **empirical broad-spectrum IV antibiotics** (e.g., Piperacillin-Tazobactam or Meropenem + Clindamycin/Metronidazole), and tetanus prophylaxis.',
            '**Life-Saving Surgery**: **Do NOT wait for a line of demarcation** — perform **urgent debridement or emergency amputation** (guillotine amputation with delayed stump closure if severely septic, or definitive BKA/AKA) well proximal to necrotic/infected tissue.',
          ],
        },
        {
          heading: '4. Homoeopathic Supportive Remedies',
          bullets: [
            '**Secale cornutum** (dry senile gangrene — icy cold externally, burning internally, wants uncovered), **Arsenicum album** (burning painful gangrene better heat, extreme restlessness), **Lachesis / Carbo veg** (dark bluish septic wet gangrene with offensive discharge and collapse).',
          ],
        },
      ],
      complications: [
        'Septicaemia, septic shock, MODS, secondary haemorrhage, acute renal failure, stump infection/neuroma, and phantom limb pain.',
      ],
      conclusion:
        'Successful management of gangrene balances **conservative vascular salvage & awaiting demarcation** in dry gangrene against **urgent resuscitation, IV antibiotics, and prompt amputation** in life-threatening wet gangrene.',
    },
  },
  {
    id: 'sur-2018-q4',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section II',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'shock_haemorrhage',
    topicName: 'Shock & Haemorrhage',
    question: 'Define shock. Give its types. Write down management of shock.',
    keywords: [
      'Shock',
      'Hypovolaemic',
      'Cardiogenic',
      'Distributive / Septic',
      'Obstructive',
      'ATLS Classes',
      'VIP Protocol',
    ],
    answer: {
      definition:
        '**Shock** is a life-threatening clinical state of **systemic circulatory failure** resulting in **inadequate tissue perfusion and cellular oxygen delivery** relative to metabolic demand, leading to anaerobic metabolism (lactic acidosis), cellular injury, and — if uncorrected — multiple organ dysfunction syndrome (MODS) and death.',
      etiology: [
        'Acute loss of circulating blood/plasma volume (haemorrhage, burns, dehydration), primary myocardial pump failure (AMI), severe systemic vasodilation (sepsis, anaphylaxis, spinal cord trauma), or mechanical obstruction to cardiac filling/ejection (tension pneumothorax, tamponade, massive PE).',
      ],
      classification: {
        summary: 'Modern physiological classification divides shock into **Four Major Types** (Hinshaw & Cox):',
        table: {
          caption: 'Classification & Haemodynamic Profile of Types of Shock',
          headers: ['Type of Shock', 'Key Causes', 'CVP', 'Cardiac Output', 'SVR (Resistance)'],
          rows: [
            ['**1. Hypovolaemic**', 'Trauma haemorrhage, GI bleed, ruptured ectopic, **major burns**, severe vomiting/diarrhoea', '↓ Low', '↓ Low', '↑ High (cold clammy)'],
            ['**2. Cardiogenic**', '**Acute MI**, severe arrhythmias, acute valve rupture, myocarditis', '↑ High', '↓ Low', '↑ High (pulmonary oedema)'],
            ['**3. Distributive**\n*(Septic, Anaphylactic, Neurogenic)*', '• **Septic**: Gram-negative/positive sepsis\n• **Anaphylactic**: IgE drug/venom reaction\n• **Neurogenic**: High spinal cord injury (T6+)', '↓ / Normal', '↑ Early (warm)\n↓ Late', '**↓↓ Very Low** (vasodilation)'],
            ['**4. Obstructive**', '**Tension pneumothorax**, **cardiac tamponade**, **massive pulmonary embolism**', '↑↑ High', '↓ Low', '↑ High'],
          ],
        },
      },
      clinicalFeatures: {
        bullets: [
          '**Cardiovascular**: Tachycardia (>100/min — earliest compensatory sign; exception: bradycardia in neurogenic shock), weak thready pulse, hypotension (SBP <90 mmHg or MAP <65 mmHg), narrowed pulse pressure.',
          '**Cutaneous**: Cold, clammy, pale, mottled extremities with delayed capillary refill (>3 sec) — *warm, flushed skin in early septic/neurogenic shock*.',
          '**Renal & Neurological**: Oliguria (<0.5 mL/kg/hr), anxiety, restlessness, confusion progressing to stupor/coma, and tachypnoea (compensating for metabolic lactic acidosis).',
        ],
      },
      investigations: [
        'CBC, Blood group & cross-match, **ABG & Serum Lactate** (tracks tissue hypoxia & resuscitation response), Serum electrolytes, RFT, LFT, Coagulation profile (PT/INR, fibrinogen, D-dimer), ECG, Troponin, Chest X-ray, Bedside **FAST / Echocardiography**, and Blood/urine cultures (sepsis).',
      ],
      managementAndTreatment: [
        {
          heading: '1. Immediate Resuscitation (ABCDE / VIP Approach)',
          bullets: [
            '**Airway & Oxygen**: Clear airway, high-flow **100% O₂**, early endotracheal intubation for respiratory fatigue or GCS ≤8.',
            '**Vascular Access**: Two wide-bore (14G–16G) peripheral IV lines (central venous catheter if vasopressors/CVP needed).',
            '**Fluid Resuscitation**: Rapid isotonic crystalloid bolus (**Ringer’s Lactate / 0.9% NaCl** 1–2 L) in hypovolaemic/distributive shock; **packed RBCs + FFP + platelets (1:1:1)** in Class III–IV haemorrhage. *Avoid aggressive fluids in cardiogenic shock with pulmonary oedema.*',
          ],
        },
        {
          heading: '2. Cause-Specific Definitive Management',
          bullets: [
            '**Haemorrhagic**: Immediate surgical/endoscopic haemostasis + **Tranexamic acid 1 g IV** (trauma).',
            '**Septic**: **Broad-spectrum IV antibiotics within 1 hour**, source drainage/debridement, **Noradrenaline** (first-line vasopressor, MAP ≥65 mmHg), Vasopressin/Hydrocortisone if refractory.',
            '**Cardiogenic**: **Dobutamine ± Noradrenaline**, urgent PCI/thrombolysis, diuretics for pulmonary congestion, IABP.',
            '**Anaphylactic**: **IM Adrenaline 0.5 mg (1:1000)** immediately, IV fluids, hydrocortisone, antihistamine.',
            '**Obstructive**: Immediate **needle thoracostomy + ICD** (tension pneumothorax), **pericardiocentesis** (tamponade), thrombolysis (massive PE).',
            '**Neurogenic**: IV crystalloids, Noradrenaline/Phenylephrine, **Atropine** for bradycardia.',
          ],
        },
        {
          heading: '3. Monitoring Resuscitation Endpoints',
          bullets: [
            '**Hourly urine output ≥ 0.5 mL/kg/hr** (1 mL/kg/hr in children), **MAP ≥ 65 mmHg**, HR normalizing, warm peripheries with CRT <2 sec, clear sensorium, CVP 8–12 cm H₂O, and **falling serum lactate (<2 mmol/L)**.',
            '**Homoeopathic Adjuncts (Never delaying IV/ICU care)**: **Camphora** (sudden icy collapse, throws off covers), **Carbo veg** (cold breath, air hunger, wants fanning), **Veratrum album** (cold sweat on forehead, profuse fluid loss).',
          ],
        },
      ],
      complications: [
        'Acute kidney injury (ATN), ARDS ("shock lung"), DIC, stress gastric ulceration, ischaemic hepatitis/bowel, MODS, and death.',
      ],
      conclusion:
        'Rapid classification of shock type, prompt restoration of tissue perfusion via fluids/blood/vasopressors, and immediate correction of the underlying surgical or medical cause are decisive for survival.',
    },
  },
  {
    id: 'sur-2018-q5',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section II',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '10',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'How will you manage a case of Haemorrhage with use of homoeopathic medicine ?',
    keywords: [
      'Haemorrhage',
      'First Aid & Haemostasis',
      'Millefolium',
      'Phosphorus',
      'Hamamelis',
      'China officinalis',
      'Ipecacuanha',
      'Carbo veg',
    ],
    answer: {
      definition:
        '**Haemorrhage** is the escape of blood from a ruptured blood vessel (arterial, venous, or capillary) either externally or internally into body cavities. Safe clinical management combines **immediate mechanical/surgical haemostasis & fluid resuscitation** with **individualised homoeopathic haemostatic remedies** matched to the character of blood, cause, and systemic response.',
      etiology: [
        'Trauma/surgery (primary, reactionary, secondary), local pathology (peptic ulcer, haemorrhoids, varices, tumours, fibroids), and systemic bleeding diatheses (thrombocytopenia, haemophilia, liver failure, anticoagulants).',
      ],
      clinicalFeatures: {
        bullets: [
          'Visible bright-red spurting (arterial), dark steady flow (venous), or oozing (capillary) bleeding; systemic features of blood loss: pallor, tachycardia, thirst, air hunger, cold clammy skin, dizziness, hypotension, and oliguria.',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'Step 1: Essential General & First-Aid Surgical Measures (Mandatory First)',
          bullets: [
            '**Direct Local Pressure & Elevation**: Apply firm sterile pressure pad directly over external bleeding site; elevate injured limb; apply digital pressure over proximal pressure point or emergency tourniquet for uncontrolled limb arterial bleed.',
            '**Position & Monitoring**: Lay patient flat with head low (foot end elevated), loosen tight clothing, keep calm and warm, monitor pulse/BP/SpO₂ every 5–15 minutes.',
            '**Surgical & Resuscitation Triage**: Secure two wide-bore IV lines for Ringer’s Lactate / blood transfusion in moderate-to-severe blood loss; perform surgical ligation, cautery, packing, or endoscopic control whenever major vessel bleeding is present.',
          ],
        },
        {
          heading: 'Step 2: Individualised Homoeopathic Therapeutics of Haemorrhage',
          table: {
            caption: 'Key Homoeopathic Remedies for Haemorrhage & Post-Haemorrhagic Recovery',
            headers: ['Remedy', 'Character of Blood', 'Keynote Clinical Indications'],
            rows: [
              [
                '**1. Millefolium**\n*(Active Bright-Red)*',
                '**Profuse, bright-red, fluid, painless** arterial blood',
                'Haemorrhage from **any orifice** (epistaxis, haemoptysis, haematuria, uterine, wounds) **after trauma, falls, or overexertion**; **NO fever or anxiety** (unlike Aconite).',
              ],
              [
                '**2. Ipecacuanha**\n*(Nausea Keynote)*',
                '**Profuse, bright-red, gushing** blood (often with clots)',
                'Active haemorrhage from lungs, stomach, nose, or uterus accompanied by **constant, persistent NAUSEA (unrelieved by vomiting)**, clean tongue, gasping, and fainting.',
              ],
              [
                '**3. Phosphorus**\n*(Haemorrhagic Diathesis)*',
                '**Bright-red, non-coagulable** blood; **small wounds bleed profusely**',
                'Haemophilia/purpura, epistaxis, haemoptysis, post-dental/post-op oozing; tall slender anxious patient craving **ice-cold water** (vomited when warm).',
              ],
              [
                '**4. Hamamelis virginiana**\n*(Passive Venous)*',
                '**Dark, venous, passive steady flow**, slow to clot',
                'Bleeding **piles, varicose ulcers, epistaxis, trauma** with intense **bruised soreness** of part and **prostration out of proportion to blood lost**.',
              ],
              [
                '**5. Cinchona (China) officinalis**\n*(Post-Haemorrhagic Debility)*',
                'Dark, clotted or profuse loss of vital fluids',
                '**Severe weakness, ringing in ears (tinnitus), fainting, dim vision, cold sweat, and throbbing headache** AFTER massive blood loss (premier post-haemorrhagic anaemia remedy).',
              ],
              [
                '**6. Carbo vegetabilis**\n*(Collapse Stage)*',
                'Dark, passive, continuous oozing',
                'Haemorrhage with **extreme collapse**: icy cold breath & extremities, cyanosis, weak pulse, **wants to be fanned hard** (air hunger).',
              ],
              [
                '**7. Secale cornutum / Sabina / Arnica**',
                '• *Secale*: Dark, thin, offensive passive oozing (worse warmth)\n• *Sabina*: Bright-red + dark clots (uterine)\n• *Arnica*: Internal trauma/extravasation',
                'Select per site and modality; **Calendula** locally/internally for open bleeding lacerations.',
              ],
            ],
          },
        },
      ],
      complications: [
        'Hypovolaemic shock, acute kidney injury, hypoxic organ damage, DIC, and severe iron-deficiency anaemia.',
      ],
      conclusion:
        'Safe management of haemorrhage integrates immediate local haemostasis and volume resuscitation with precise homoeopathic prescribing (Millefolium, Ipecac, Phosphorus, Hamamelis, Carbo veg) followed by **China officinalis** to restore post-haemorrhagic vitality.',
    },
  },
  {
    id: 'sur-2018-q6',
    year: 2018,
    examSession: '2018',
    paperCode: 'P-546',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    section: 'Section II',
    questionNumber: 'Q. 6',
    questionOrder: 6,
    marks: '20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Write short notes on :',
    subQuestions: [
      '(i) Berberis and graphitis in fissure.',
      '(ii) Camphora and carboreg in shock.',
      '(iii) Mer sol. and silicea in abscess.',
      '(iv) Acidnit and mat. mur in ulcer.',
    ],
    keywords: [
      'Berberis & Graphites',
      'Anal Fissure',
      'Camphora & Carbo veg',
      'Merc sol & Silicea',
      'Nitric acid & Natrum mur',
    ],
    answer: {
      definition:
        'This 20-mark comparative surgical therapeutics question examines four classic remedy pairs across **anal fissure**, **shock**, **abscess**, and **ulcers**. *(Note on original print typos preserved verbatim: "graphitis" = Graphites; "carboreg" = Carbo vegetabilis; "Mer sol." = Mercurius solubilis; "Acidnit" = Acidum nitricum; "mat. mur" = Natrum muriaticum.)*',
      managementAndTreatment: [
        {
          heading: 'Prescribing Overview',
          paragraphs: [
            'All four paired comparisons (i)–(iv) are detailed below with clinical keynotes, differential features, and practical surgical coordination.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(i)',
          title: 'Berberis Vulgaris and Graphites in Anal Fissure',
          definition:
            'An **anal fissure** is a longitudinal tear in the anoderm distal to the dentate line (usually posterior midline) causing severe pain during/after defaecation and bright-red streaking.',
          clinicalFeatures: [
            '**Berberis Vulgaris**: Intense **tearing, burning, stitching pain around the anus** radiating outward to perineum and thighs; **soreness and itching around anus**; often associated with **fistula-in-ano** or bilious/renal symptoms; hard scanty stool covered with blood; pain worse sitting and during/after stool.',
            '**Graphites**: Classic constitutional remedy for **chronic, painful anal fissures** in **stout, chilly, constipated patients** with unhealthy skin; **large, hard, knotty stools united by tough mucus threads** (no urging for days); **smarting, sore, burning, cutting pain** in anus with **oozing of sticky honey-like fluid** or blood; cracked mucocutaneous junctions (corners of mouth, eyelids, anus).',
          ],
          managementAndTreatment: [
            'Combine warm **sitz baths**, high-fibre diet, stool softeners, and topical 0.2% GTN/2% diltiazem with **Graphites 30C/200C** (chilly constipated fissure with sticky discharge) or **Berberis 30C** (radiating stitching/fistulous tendency).',
          ],
        },
        {
          label: '(ii)',
          title: 'Camphora and Carbo Vegetabilis in Shock (Original Print: "carboreg")',
          definition:
            'Two premier collapse medicines differentiated by timing and thermal preference during acute circulatory shock.',
          clinicalFeatures: [
            '**Camphora**: **Initial rapid collapse** right after trauma/burns/pain — **entire body icy cold and bluish**, feeble thready pulse, anguish, yet **throws off all bedcovers** (intolerant of warmth/covering).',
            '**Carbo Vegetabilis**: **Late/advanced exhaustion collapse** after haemorrhage, sepsis, or prolonged illness — **cold breath, cold nose & knees**, cyanotic face, cold sweat, **intense air hunger (demands rapid fanning and open windows)**.',
          ],
          managementAndTreatment: [
            'Use strictly as adjuncts alongside full emergency ABCDE fluid, blood, oxygen, and vasopressor resuscitation.',
          ],
        },
        {
          label: '(iii)',
          title: 'Mercurius Solubilis and Silicea in Abscess (Original Print: "Mer sol.")',
          definition:
            'Key suppurative remedies distinguishing **acute, profuse, offensive, night-aggravated glandular/soft-tissue abscesses (Merc. sol.)** from **chronic, slow-healing, indurated abscesses and sinuses (Silicea)**.',
          clinicalFeatures: [
            '**Mercurius Solubilis**: Indicated once **pus has formed** in rapidly spreading, boggy abscesses (quinsy, lymph node abscess, dental/gum boil) with **burning, stinging pain markedly WORSE AT NIGHT and from warmth of bed**; **profuse offensive sweat that gives NO relief**, metallic taste, **excessive salivation**, flabby tooth-imprinted tongue, and green-yellow offensive pus. Hastens pus maturation.',
            '**Silicea Terra**: Indicated in **chronic, sluggish, indolent abscesses** and **post-drainage sinuses/fistulae** with **indurated borders**, **thin watery offensive pus**, and retained foreign bodies/sequestra; chilly patient with offensive foot sweat; **worse cold air, better wrapping warmly**.',
          ],
          managementAndTreatment: [
            'Coordinate with surgical incision & drainage when fluctuant; **Merc. sol.** (hot/cold intolerant, night aggravation, profuse wet sweat) vs. **Silicea** (chilly, chronic indurated draining cavity).',
          ],
        },
        {
          label: '(iv)',
          title: 'Acidum Nitricum and Natrum Muriaticum in Ulcer (Original Print: "Acidnit and mat. mur")',
          definition:
            '*(Print note: "mat. mur" is a typographical error in the 2018 question paper for **Natrum muriaticum**.)* Both remedies treat chronic, obstinate ulcers with sharply contrasting pain character, bleeding tendency, and constitution.',
          clinicalFeatures: [
            '**Acidum Nitricum (Nitric Acid)**:\n   - **Classic Keynote Pain**: **Sharp, sticking, splinter-like pains** as if a piece of wood or glass were thrust into the ulcer on slightest touch.\n   - **Ulcer Morphology**: **Irregular, zig-zag, jagged edges**, exuberant proud flesh, **bleeds easily on touch**, **foul, offensive, thin, acrid, excoriating ichorous discharge**; predilection for **mucocutaneous junctions** (mouth, anus, genitals) and syphilitic/mercurial chronic ulcers.\n   - **Constitution**: Chilly, dark-complexioned, irritable, vindictive patient; **strong urine smelling like horse’s urine**; better riding in a carriage.',
            '**Natrum Muriaticum**:\n   - **Ulcer Morphology**: Shallow, **smarting, burning, dry or clear-watery oozing ulcers** (aphthous oral ulcers, labial/herpetic ulcers around lips & corners of mouth, chronic varicose/leg ulcers in anaemic patients); **mapped tongue** and deep **crack in the centre of the lower lip**.\n   - **Constitution**: Emaciated (especially neck) despite eating well, **intense craving for salt**, **aggravated by heat/sun and consolation**, worse **10–11 AM**, reserved grief-bearing temperament.',
          ],
          managementAndTreatment: [
            'Address local ulcer etiology (venous compression, glycaemic control, biopsy if malignant) alongside **Acidum nitricum 30C/200C** (splinter pain, jagged bleeding foul ulcer) or **Natrum muriaticum 30C/200C** (mucocutaneous/herpetic/anaemic ulcer with salt craving & 10 AM aggravation).',
          ],
        },
      ],
      conclusion:
        'Precision in matching pain quality, discharge, thermal state, and stage transforms paired homoeopathic surgical prescriptions into clear, high-scoring clinical reasoning.',
    },
  },
];
