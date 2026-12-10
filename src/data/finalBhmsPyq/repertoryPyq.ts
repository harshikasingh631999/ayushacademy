import type { FinalBhmsPyqQuestion } from './types';

export const REPERTORY_PYQS: FinalBhmsPyqQuestion[] = [
  {
    id: 'final-rep-2019-q1',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is repertory? What is the contribution of Dr. Kent toward this field? Describe Kent repertory, plan, construction, philosophical background and usefulness of Kent repertory.',
    keywords: [
      "Kent's Repertory",
      'General to Particular',
      '37 Chapters',
      'Three-Grade Typography',
      'Philosophical Background',
      'Inductive vs Deductive',
    ],
    answer: {
      definition:
        'A **Homoeopathic Repertory** (from Latin *repertorium* — a storehouse or systematic index) is a systematically arranged index of symptoms of the Homoeopathic Materia Medica paired with the remedies known to have produced or cured those symptoms, serving as a clinical bridge between the patient’s **Totality of Symptoms** and the **Similimum**.',
      introduction:
        'Published in 1897 by **Dr. James Tyler Kent** (*Repertory of the Homoeopathic Materia Medica*), Kent’s Repertory revolutionized homoeopathic prescribing. Drawing from earlier repertories (Lippe, Lee, Boenninghausen, Knerr, Allen), Kent unified a vast Materia Medica into a single deductive, general-to-particular reference work that remains the foundational model for modern repertories (Synthesis, Complete, Radar).',
      classification: {
        summary: 'Contribution of Dr. J.T. Kent to Homoeopathic Repertory:',
        items: [
          '1. Introduced the **General-to-Particular (Deductive)** architectural layout across the entire repertory.',
          '2. Elevated **Mental Generals** (Will → Understanding → Memory) to Chapter 1 as the supreme prescriber’s guide.',
          '3. Created a dedicated **Generalities Chapter** (Chapter 37) indexing whole-person modalities, thermal states, food cravings, and pathological diatheses.',
          '4. Standardized the clear **3-Grade Typographical System** (**Bold** = 3, *Italics* = 2, Roman = 1) representing proving + clinical verification strength.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Philosophical Background of Kent’s Repertory',
          bullets: [
            '**Deductive Logic (Generals → Particulars):** Rooted in Hahnemann’s Aphorism 153 and Swedenborgian/Kentian philosophy—man is evaluated from **center to circumference**: first the inner man (**Mind**), then the whole physical economy (**Physical Generals**), and finally individual organs (**Particulars**).',
            '**Rejection of Mechanical Generalization:** Unlike Boenninghausen, Kent taught that a modality true for one part (e.g., head better cold) cannot automatically be assumed true for another part (e.g., stomach better heat — as seen in *Arsenicum album*). Therefore, Kent placed local modalities specifically under each anatomical chapter.',
          ],
        },
        {
          heading: '2. Plan & Construction of Kent’s Repertory',
          table: {
            headers: ['Structural Element', 'Architectural Details in Kent’s Repertory'],
            rows: [
              ['**Total Chapters**', '**37 Chapters** arranged roughly in Hahnemannian anatomical schema: starting with **1. Mind**, **2. Vertigo**, **3. Head** ... through organs ... ending with **34. Chill**, **35. Fever**, **36. Perspiration**, **37. Generalities** (Skin = 33, Sleep = 32).'],
              ['**Internal Rubric Layout**', 'Strict **Alphabetical Order** of main rubrics; within each rubric, sub-rubrics follow a fixed sequence: **Side → Time → Conditions/Modalities (Alphabetical) → Extension → Localization → Character/Sub-sensation**.'],
              ['**Gradation of Remedies**', '**3 Grades:** **BOLD** (3 marks — proved repeatedly, clinically verified), *Italics* (2 marks — proved moderately, verified), Roman (1 mark — occasional proving/clinical mention).'],
              ['**Editions**', '1st Edition (1897–1899 in fascicles); **6th American Edition (1957)** is the standard reference (plus Indian corrected editions adding missing rubrics).'],
            ],
          },
          diagram: {
            title: 'Internal Sequence of a Rubric in Kent’s Repertory',
            ascii:
              '  CHAPTER (e.g., Head)\n' +
              '     └─► MAIN RUBRIC (e.g., Pain)\n' +
              '            ├─► 1. Side (right / left)\n' +
              '            ├─► 2. Time (morning / afternoon / night)\n' +
              '            ├─► 3. Conditions / Modalities (alphabetical: cold air <, pressure >)\n' +
              '            ├─► 4. Extension (extending to eyes / occiput)\n' +
              '            ├─► 5. Localization (forehead / temples / vertex)\n' +
              '            └─► 6. Character of Pain (burning / bursting / stitching)',
            caption: 'Consistent internal ordering makes navigating thousands of sub-rubrics predictable.',
          },
        },
        {
          heading: '3. Usefulness (Scope) & Limitations',
          bullets: [
            '**Usefulness / Strengths:** Unmatched for **chronic constitutional cases** rich in mental and physical generals; vast vocabulary of **Mind** rubrics; exact local-modality preservation; ideal for clinical verification and computer repertory databases.',
            '**Limitations:** Less effective when mental and general symptoms are absent (paucity of generals); **no Concomitant section** (unlike Boenninghausen); occasional missing remedies or typographical errors in older editions; newer drugs proved after 1916 are absent.',
          ],
        },
      ],
      clinicalImportance: [
        'Knowing Kent’s exact sub-rubric order (**Side → Time → Modality → Extension → Location → Character**) saves critical minutes during viva examinations and busy clinical repertorisation.',
        'Combining Kent’s Repertory with Materia Medica verification remains the cornerstone of constitutional prescribing for chronic illnesses.',
        'Recognizing its limitation (lack of concomitants) guides clinicians to switch to BTPB or BBCR when cases lack mental/general symptoms.',
      ],
      conclusion:
        "Kent's Repertory is the crowning achievement of general-to-particular homoeopathic repertorisation. By structuring 37 chapters around Hahnemannian individualization and three-grade clinical verification, Dr. Kent gave physicians an enduring, systematic gateway to the Materia Medica.",
    },
  },
  {
    id: 'final-rep-2019-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      '(a) What is a card repertory and explain the method of working with a card repertory? (10) (b) What do you understand about the totality of symptoms? (10)',
    keywords: [
      'Card Repertory',
      'Punched-Card System',
      'Kishore Card Repertory',
      'Boger & Field Card Repertories',
      'Totality of Symptoms',
      'Aphorism 7 & 18',
    ],
    answer: {
      definition:
        '(a) A **Card Repertory** is a mechanical repertorisation system in which each symptom/rubric is printed on a separate individual **punched or marked card**, with numbered holes/positions corresponding to remedies; superimposing selected rubric cards against light rapidly reveals the common remedies covering the case. (b) The **Totality of Symptoms** (Organon § 7, 18) is the complete, logically organized, qualitative portrait of all characteristic mental, general, and particular signs representing the internal dynamic derangement of the sick individual.',
      introduction:
        'Before desktop software existed, manually copying hundreds of remedies from book repertories onto repertory sheets was slow and error-prone. Card repertories—pioneered by Dr. William Jefferson Guernsey (1888) and perfected in India by **Dr. Jugal Kishore** and **Dr. P. Sankaran**—offered instant visual mechanical repertorisation at the clinic desk.',
      classification: {
        summary: 'Notable Card Repertories in Homoeopathy:',
        items: [
          '1. **Guernsey’s Boenninghausen Slips (1888)** — earliest card/slip repertory.',
          '2. **Boger’s Card Index Repertory (1928)** — 344 cards based on BBCR.',
          '3. **Field’s Card Repertory (1925)** — 680 cards.',
          '4. **Kishore’s Card Repertory (1959)** — ~10,000 cards (based on Kent, Boenninghausen, Boger, Clarke) — most comprehensive.',
          '5. **Sankaran’s Card Repertory (1961)** & **Sharma’s Card Repertory** — concise Indian clinical decks.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Part (a): Step-by-Step Method of Working with a Card Repertory',
          diagram: {
            title: 'Optical Superimposition Workflow of Punched Card Repertory',
            ascii:
              '  [Take Case & Evaluate] ──► [Convert to Rubrics] ──► [Pull Matching Cards from Box]\n' +
              '                                                                  │\n' +
              '  [Verify in Materia Medica] ◄── [Decode Remedy Numbers] ◄── [Stack Cards Against Light]\n' +
              '                                   using Master Index Card    (Light passes ONLY through\n' +
              '                                                               common punched holes!)',
            caption: 'Overlapping punched holes immediately eliminate non-matching remedies.',
          },
          bullets: [
            '**Step 1 — Case Analysis:** Take the complete case, evaluate symptoms, and build the **Totality of Symptoms**.',
            '**Step 2 — Convert Symptoms to Card Rubrics:** Look up each symptom in the card index book and retrieve the corresponding punched cards (usually starting with 4–6 highest-ranking generals/eliminating rubrics).',
            '**Step 3 — Alignment & Superimposition:** Stack the selected cards neatly together (ensuring corner-cut edges align in the same orientation) and hold them against a **light source** or colored background.',
            '**Step 4 — Reading Common Remedies:** Light passes cleanly **only through the numbered holes punched in ALL stacked cards** (representing remedies covering every selected rubric).',
            '**Step 5 — Decoding & Gradation:** Match the visible hole coordinates against the **Master Remedy Reference Card** to identify the short-listed remedies; note grade indicators (if color-coded or shape-punched, e.g., circular vs. triangular holes).',
            '**Step 6 — Final Differentiation:** Confirm the similimum by comparing the top 3–4 candidates in the **Homoeopathic Materia Medica** and return cards cleanly to their index slots.',
          ],
          table: {
            headers: ['Advantages of Card Repertory', 'Limitations of Card Repertory'],
            rows: [
              ['Extremely fast mechanical repertorisation; zero transcription/copying mistakes.', 'Expensive and bulky; cards get worn, misplaced, or damaged if mishandled.'],
              ['Easy to add new clinical rubrics or update remedies by punching new cards.', 'Strict elimination may accidentally drop the true similimum if even one rubric lacks it.'],
              ['Encourages disciplined small-rubric selection (concise totality).', 'Limited sub-rubric granularity compared to full book or computer repertories.'],
            ],
          },
        },
        {
          heading: '2. Part (b): Concept & Significance of Totality of Symptoms',
          bullets: [
            '**Qualitative Unity, Not Quantitative Sum:** Totality does not mean dumping 100 unverified complaints into a list; it means assembling the **most characteristic, coherent, individualizing features** (PQRS — Aphorism 153) that uniquely identify the sick patient.',
            '**Components of Totality:** (1) **Causation & Miasm**, (2) **Mental Generals**, (3) **Physical Generals**, (4) **Characteristic Particulars (Location, Sensation, Modality, Concomitant)**.',
            '**Role in Prescribing:** Per Aphorisms 7 & 18, the totality of symptoms is the **sole reliable guide** to selecting the curative similimum and serves as the baseline benchmark during follow-up to evaluate cure per Hering’s Law.',
          ],
        },
      ],
      clinicalImportance: [
        'Card repertories serve as the historical bridge between manual paper repertorisation and modern **Computer Repertories** (RadarOpus, Hompath, MacRepertory) which use the same Boolean intersection logic digitally.',
        'Always build a **qualitative Totality of Symptoms** before pulling cards—mechanical speed cannot compensate for poor case taking or un-evaluated rubrics.',
      ],
      conclusion:
        'Card repertories offer rapid, error-free mechanical repertorisation through punched-card superimposition, while the Totality of Symptoms remains the philosophical soul guiding which rubrics enter the repertorisation process.',
    },
  },
  {
    id: 'final-rep-2019-q5',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.5',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      "(A) Rubric found in which chapter in Kent repertory: (a) Faintness (b) Remorse (c) Formication (d) Loquacity (e) Nymphomania. (B) Write down the rubric of the following symptoms and where will you find these rubrics in the chapters of Kent repertory: (a) Urine escapes out while coughing (b) Disgusted with life (c) Sleep from slightest mental exertion (d) Perspiration of whole body except face (e) Wants of religious feeling.",
    subQuestions: [
      '(A) Locate chapters in Kent Repertory for: Faintness, Remorse, Formication, Loquacity, Nymphomania.',
      '(B) Convert symptoms to exact Kent rubrics & chapters: Urine escapes while coughing, Disgusted with life, Sleep from slightest mental exertion, Perspiration of whole body except face, Want of religious feeling.',
    ],
    keywords: [
      'Kent Repertory Rubrics',
      'Chapter Location',
      'Symptom-to-Rubric Conversion',
      'Bladder / Mind / Sleep / Perspiration / Generalities',
      'Repertory Practical & Viva',
    ],
    answer: {
      definition:
        'Rubric localization and symptom-to-rubric conversion is the practical skill of translating a patient’s vernacular clinical complaint into the exact standardized terminology (**Rubric** and **Sub-rubric**) and locating its precise **Chapter** inside **Kent’s Repertory**.',
      introduction:
        'Accurate rubric finding is one of the highest-scoring and most frequently tested competencies in Final BHMS Repertory theory and viva exams. Because Kent distributes certain general sensations (like faintness or formication) across Generalities, Skin, and specific organ chapters, mastering exact chapter conventions avoids fruitless searching.',
      classification: {
        summary: 'Key Rule for Locating Rubrics in Kent’s Repertory:',
        items: [
          'Mental/emotional states & speech/moral traits → **MIND** chapter.',
          'Whole-body physiological sensations (faintness, weakness, general modalities) → **GENERALITIES** chapter.',
          'Superficial cutaneous sensations (formication, itching) → **SKIN** (and also under Extremities/Face if localized).',
          'Urinary retention/incontinence mechanics → **BLADDER** chapter (whereas chemical/physical qualities of urine → **URINE** chapter).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Part (A): Exact Chapter Locations in Kent’s Repertory',
          table: {
            headers: ['Item', 'Given Rubric', 'Primary Chapter in Kent’s Repertory', 'Secondary / Cross-Reference Note'],
            rows: [
              ['(a)', '**Faintness**', '**GENERALITIES** (`Faintness`)', 'Also found in *Stomach* (`Faintness, sinking`) if gastric empty feeling.'],
              ['(b)', '**Remorse**', '**MIND** (`Remorse`)', 'Cross-reference: *Mind — Anxiety of conscience* / *Reproaches himself*.'],
              ['(c)', '**Formication**', '**SKIN** (`Formication`) & **GENERALITIES** (`Formication`)', 'Also under specific anatomical parts (e.g., *Extremities — Formication*, *Face — Formication*).'],
              ['(d)', '**Loquacity**', '**MIND** (`Loquacity`)', 'Key 3-grade remedies: **Lach., Stram.**'],
              ['(e)', '**Nymphomania**', '**GENITALIA — FEMALE** (`Nymphomania`) & **MIND** (`Nymphomania`)', 'In Kent’s 6th Ed., indexed primarily under *Mind — Nymphomania* (p. 68) and *Genitalia Female — Sexual passion, increased / Nymphomania*.'],
            ],
          },
        },
        {
          heading: '2. Part (B): Symptom-to-Rubric Conversion & Exact Chapters in Kent’s Repertory',
          table: {
            headers: ['Item', 'Patient’s Clinical Symptom', 'Kent Repertory Chapter', 'Exact Rubric & Sub-Rubric Path', 'Leading Remedy Hint'],
            rows: [
              [
                '(a)',
                'Urine escapes out while coughing',
                '**BLADDER**',
                '`BLADDER → Urination → involuntary → coughing, on`',
                '**Caust., Puls., Nat-m., Phos., Sep., Squil.**',
              ],
              [
                '(b)',
                'Disgusted with life',
                '**MIND**',
                '`MIND → Loathing → life` (cross-ref: `MIND → Wearisome, life is` / `Suicidal disposition`)',
                '**Aur., Lach., Nat-s., Nit-ac., Sil., Sulph.**',
              ],
              [
                '(c)',
                'Sleep from slightest mental exertion',
                '**SLEEP**',
                '`SLEEP → Sleepiness → mental exertion, from` (or `exertion, mental, after`)',
                '**Ign., Kali-p., Nat-c., Nux-v., Phos-ac., Sulph.**',
              ],
              [
                '(d)',
                'Perspiration of whole body except face (or head)',
                '**PERSPIRATION**',
                '`PERSPIRATION → Single parts` / `FACE → Perspiration` (Note: Whole body except head = `PERSPIRATION → Whole body, except head`; for face specifically check `PERSPIRATION → Face` / cross-reference `Except` rubrics)',
                '**Rhus-t.** (whole body except head); **Bell., Merc., Sep.** (selective regional sweat).',
              ],
              [
                '(e)',
                'Want of religious feeling',
                '**MIND**',
                '`MIND → Religious affections → want of religious feeling`',
                '**Anac., Coloc.**',
              ],
            ],
          },
        },
      ],
      clinicalImportance: [
        'Confusing **Bladder** (urination act: involuntary, frequent, painful urging) with **Urine** (physical nature: bloody, albuminous, sediment, odor) is the most common mistake in Kent repertorisation.',
        'Always check Kent’s **cross-references** (e.g., *Disgusted with life* → *Loathing of life*) so key remedies are not missed due to synonym variations.',
        'Regular rubric-drilling builds speed and confidence for both Final BHMS university practicals and AIAPGET exams.',
      ],
      conclusion:
        'Mastery of Kent’s chapter architecture and rubric phrasing bridges everyday patient language with precise repertorial indexing, ensuring accurate, reproducible remedy selection.',
    },
  },
  {
    id: 'final-rep-2018-q1',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2018,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: '‘A well taken case is half cured’. Explain.',
    keywords: [
      'A Well Taken Case Is Half Cured',
      'Case Taking (Organon § 83–104)',
      'Unprejudiced Observer',
      'Individualization',
      'Listening & Direct Questioning',
      'Obstacles to Cure',
    ],
    answer: {
      definition:
        'The famous homoeopathic maxim **"A well-taken case is half cured"** emphasizes that thorough, unprejudiced, systematic **case taking** (Organon Aphorisms 83–104) is the decisive foundation of homoeopathic healing—because once the true, individualized **Totality of Symptoms** is accurately elicited, selecting the similimum and guiding the cure becomes clear and straightforward.',
      introduction:
        'In Homoeopathy, prescriptions are never based merely on a nosological disease name (like "asthma" or "migraine"); they rest on the unique expression of illness in a specific human being. As Master Hahnemann emphasized in Aphorism 83, individualizing examination demands freedom from prejudice, sound senses, attentive observation, and fidelity in tracing the picture of disease.',
      classification: {
        summary: 'Core Phases of Systematic Homoeopathic Case Taking (§ 83–99):',
        items: [
          '1. **Spontaneous Narration (§ 84–85):** Patient and attendants speak freely without interruption while the physician records verbatim in separate lines.',
          '2. **Clarification & Completion (§ 86–88):** Physician probes every incomplete symptom for **Location, Sensation, Modality, and Concomitant** using **non-leading questions**.',
          '3. **Direct Interrogation (§ 89–98):** Specific inquiry into mental/emotional life, physical generals, past suppressions, family miasmatic history, occupation, and habits.',
          '4. **Physician’s Objective Observation (§ 90):** Recording demeanor, posture, facial expression, speech, skin, and clinical examination findings.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Why a Well-Taken Case Accomplishes Half the Cure',
          bullets: [
            '**1. Reveals the Exact Individualizing Portrait (PQRS):** Listening attentively exposes the subtle, uncommon modalities and emotional shifts (Aphorism 153) that immediately narrow 3,000+ remedies down to 2 or 3 close similimums.',
            '**2. Uncovers Hidden Exciting & Maintaining Causes (§ 7, 77):** Discovering a silent emotional grief, occupational toxin, poor diet, or habitual coffee/steroid use allows removal of **obstacles to cure**—often initiating recovery before medicine even begins.',
            '**3. Exposes Fundamental Miasmatic Roots (§ 5, 206):** Eliciting past suppressed skin eruptions, childhood illnesses, and family tendencies reveals the active and latent miasms, guiding deep constitutional and intercurrent prescribing.',
            '**4. Prevents Repertorisation Failure:** Repertorisation is strictly "garbage in, garbage out." Complete, unambiguous symptoms translate effortlessly into sharp rubrics, making the second half of the work (repertorisation + Materia Medica differentiation) rapid and accurate.',
            '**5. Establishes Prognosis & Susceptibility:** Evaluating the patient’s vitality, tissue pathology, and emotional resilience during case taking guides safe **potency selection** (high vs. low/LM) and prevents 1st-observation aggravations.',
            '**6. Therapeutic Value of Empathetic Listening:** A compassionate, non-judgmental consultation builds profound trust, relieves emotional tension, and encourages honest follow-up reporting.',
          ],
        },
        {
          heading: '2. Common Pitfalls That Spoil Case Taking',
          table: {
            headers: ['Pitfall / Error', 'Negative Impact on Cure', 'Correct Hahnemannian Practice'],
            rows: [
              ['Asking **Leading Questions** (§ 87)', 'Suggests false yes/no answers and contaminates totality.', 'Ask open-ended questions: "How does weather affect your pain?"'],
              ['Interrupting the Patient (§ 84)', 'Breaks patient’s train of thought; misses key mental symptoms.', 'Allow uninterrupted initial narration; take quiet notes.'],
              ['Preconceived Remedy Bias (§ 83)', 'Physician twists symptoms to fit a favorite polychrest.', 'Remain an **unprejudiced observer** until all facts are gathered.'],
              ['Ignoring Objective & General Data', 'Prescribing only on local diagnosis leads to palliation/failure.', 'Integrate physical exam, labs, mentals, and physical generals.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'When a seemingly "well-indicated" remedy fails repeatedly, the most frequent reason is **incomplete or biased case taking** rather than failure of Homoeopathy.',
        'Properly recorded baseline case sheets provide the exact reference needed to judge **Hering’s Law** and **Kent’s 12 Observations** at follow-up.',
      ],
      conclusion:
        'A well-taken case is truly half cured because it brings the entire invisible internal illness into sharp clinical focus. When a physician listens without prejudice, completes every symptom, and uncovers the patient’s miasmatic and maintaining background, the path to the curative similimum opens naturally.',
    },
  },
  {
    id: 'final-rep-2018-q3',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2018,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Explain: (a) Working method of concordance chapter of BTPB (10) (b) Difference between BTPB and BBCR (10).',
    keywords: [
      'Concordance Chapter (BTPB)',
      'Relationship of Remedies',
      'BTPB (Boenninghausen)',
      'BBCR (Boger)',
      '7 Sections vs 53 Chapters',
      '5-Grade Typography',
    ],
    answer: {
      definition:
        '(a) The **Concordance Chapter** (Section VII — *Relationship of Remedies*) of Boenninghausen’s Therapeutic Pocket Book (BTPB) is a unique comparative index displaying the **affinities and concordances of 141 remedies** across Mind, Localities, Sensations, Glands, Bones, Skin, Sleep, Fever, Modalities, and Antidotes. (b) **BTPB** (1846, by Dr. C. von Boenninghausen) is the first grand-generalizing repertory structured in 7 sections, whereas **BBCR** (1905, by Dr. C.M. Boger) is an expanded regional-plus-pathological synthesis combining Boenninghausen’s original repertories with Boger’s Materia Medica additions.',
      introduction:
        'Boenninghausen’s Therapeutic Pocket Book (BTPB) introduced the revolutionary concept of **Concordances** to solve chronic second-prescription dilemmas, while Dr. Cyrus Maxwell Boger later refined and expanded Boenninghausen’s work into the **Boger-Boenninghausen Characteristics & Repertory (BBCR)** to overcome BTPB’s over-generalization.',
      classification: {
        summary: 'The 7 Sections of BTPB (1846):',
        items: [
          '1. Mind and Intellect · 2. Parts of the Body and Organs · 3. Sensations and Complaints · 4. Sleep and Dreams · 5. Fever · 6. Aggravation and Amelioration (Modalities) · 7. **Concordance / Relationship of Remedies**.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Part (a): Structure & Working Method of the Concordance Chapter (BTPB)',
          bullets: [
            '**Internal Structure:** Lists 141 major remedies alphabetically. Under each remedy, related remedies are graded (5 grades) across **11 specific sub-heads**: (1) Mind, (2) Localities, (3) Sensations, (4) Glands, (5) Bones, (6) Skin, (7) Sleep & Dreams, (8) Blood Circulation & Fever, (9) Aggravation, (10) Other Remedies (General Concordance), and (11) **Antidotes / Inimicals**.',
            '**Working Method for Second Prescription:** Suppose *Sulphur* acted well in a chronic skin + joint case and stopped acting. Open **Concordance → Sulphur**; check the remedies appearing in **highest grades** under *Skin*, *Localities*, and *Aggravation* (e.g., *Calcarea carb.*, *Lycopodium*, *Sepia*). Cross-verify these cognate remedies against the patient’s remaining symptom totality.',
            '**Working Method for Confirming a Repertorisation:** After repertorizing a complex case, check the top candidate remedy in the Concordance chapter to verify whether it harmonizes with the remedies that previously helped the patient or to select a safe **Antidote** if aggravation occurred.',
            '**Practical Uses:** Selecting cognate/complementary second prescriptions, antidoting bad effects, avoiding inimical remedies, and studying comparative Materia Medica.',
          ],
        },
        {
          heading: '2. Part (b): Comprehensive Comparison — BTPB vs. BBCR',
          table: {
            headers: ['Feature', 'BTPB (Boenninghausen, 1846)', 'BBCR (C.M. Boger, 1905)'],
            rows: [
              ['Author & Year', 'Dr. Clemens von Boenninghausen (1846; Allen’s English ed. 1891).', 'Dr. Cyrus Maxwell Boger (1905 — 1st Ed.; 1937 — 2nd Ed.).'],
              ['Philosophical Focus', '**Doctrine of Complete Symptom & Grand Generalization** (Analogy).', 'Retains Boenninghausen’s philosophy + emphasizes **Pathological Generals, Causation & Time**; avoids excessive over-generalization.'],
              ['Number of Chapters', '**7 Broad Sections** (Mind, Parts, Sensations, Sleep, Fever, Modalities, Concordance).', '**53 Chapters** (includes dedicated Mind, Fever, Time, Conditions of Aggravation/Amelioration, and anatomical regions).'],
              ['Number of Remedies', '~126 (original) / ~342 (T.F. Allen edition).', '~464 remedies (with rich Materia Medica characteristics in Part I).'],
              ['Gradation System', '**5 Grades:** **CAPITALS (5)**, **Bold (4)**, *Italics (3)*, Roman (2), (Parentheses — 1).', '**5 Grades:** **CAPITALS (5)**, **Bold (4)**, *Italics (3)*, Roman (2), (Parentheses — 1).'],
              ['Location-Modality Pairing', 'Modalities are **all lumped generally** in Section VI (not under local parts).', 'Each anatomical chapter has its **own local Aggravation & Amelioration** plus a general Conditions chapter.'],
              ['Fever & Pathology', 'Fever is one compact section.', '**Exhaustive Fever section** (Chill, Heat, Sweat, Concomitants) & rich **Pathological Generals** (tissues, discharges).'],
              ['Part I (Materia Medica)', 'None (pure repertory).', 'Contains **Part I: Characteristics & Synopsis** of remedies before the Repertory.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'BTPB’s Concordance chapter is an extraordinary clinical shortcut for **chronic second prescriptions** and preventing inimical drug sequences.',
        'BBCR bridges BTPB and Kent—offering both **local modalities** and **pathological generals**, making it superior for fever cases and gross organic pathology.',
      ],
      conclusion:
        'While BTPB pioneered grand generalization and the invaluable Concordance chapter for remedy relationships, BBCR refined Boenninghausen’s genius by adding regional modalities, pathological generals, and a comprehensive fever section.',
    },
  },
  {
    id: 'final-rep-2017-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2017,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Describe different steps of repertorisation.',
    keywords: [
      'Steps of Repertorisation',
      'Case Taking',
      'Analysis & Evaluation',
      'Totality Formation',
      'Repertorial Sheet',
      'Materia Medica Confirmation',
    ],
    answer: {
      definition:
        '**Repertorisation** is the systematic, logical clinical procedure of analyzing a patient’s recorded case, evaluating symptoms, converting them into repertorial rubrics, working them out through an appropriate repertory, and narrowing down to a small group of matching remedies for final differentiation in the Materia Medica.',
      introduction:
        'Repertorisation is **never a mechanical mathematical exercise**; it is a disciplined art requiring clinical judgment at every stage. Following standardized sequential steps ensures accuracy, saves time, and prevents errors such as prescribing purely on highest numerical score without Materia Medica confirmation.',
      classification: {
        summary: 'The Eight Sequential Steps of Standard Repertorisation:',
        items: [
          '1. Complete Case Taking & Recording · 2. Case Processing (Analysis & Classification of Symptoms) · 3. Evaluation (Grading) of Symptoms · 4. Erecting the Repertorial Totality · 5. Selection of Appropriate Repertory · 6. Translation of Symptoms into Rubrics · 7. Working Out the Case (Repertorial Chart / Eliminating Symptom) · 8. Repertorial Result & Final Materia Medica Differentiation.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Flowchart of the Repertorisation Process',
          diagram: {
            title: 'End-to-End Clinical Repertorisation Pipeline',
            ascii:
              '  [1. Case Taking] ──► [2. Analysis] ──► [3. Evaluation] ──► [4. Repertorial Totality]\n' +
              '                                                                         │\n' +
              '  [8. Materia Medica] ◄── [7. Charting / Totalling] ◄── [6. Rubrics] ◄── [5. Choice of Repertory]\n' +
              '   & Similimum Selection',
            caption: 'Repertorisation ends in the Materia Medica—never at the highest numerical score alone.',
          },
        },
        {
          heading: '2. Detailed Explanation of Each Step',
          table: {
            headers: ['Step', 'Core Action & Clinical Guidelines'],
            rows: [
              ['**1. Case Taking**', 'Unprejudiced collection of chief complaints, mental state, physical generals, past/family miasmatic history, and physical exam (Organon § 83–104).'],
              ['**2. Analysis of Symptoms**', 'Sort raw symptoms into **Mental Generals**, **Physical Generals**, **Characteristic Particulars (PQRS)**, and **Common/Diagnostic Symptoms**.'],
              ['**3. Evaluation (Ranking)**', 'Rank symptoms using the appropriate hierarchy (Kent’s Generals→Particulars, Boenninghausen’s Complete Symptom, or Boger’s Pathological Generals); discard common pathognomonic symptoms.'],
              ['**4. Repertorial Totality**', 'Select the **6–10 most characteristic, individualizing symptoms** representing the case’s essence (too few misses specificity; too many dilutes the portrait).'],
              ['**5. Selection of Repertory**', 'Match the repertory to the case: **Kent** (rich mentals/generals), **BTPB** (clear modalities & concomitants, poor mentals), **BBCR** (pathological generals, fever, causation), **Clinical Repertories** (acute/one-sided cases).'],
              ['**6. Rubric Conversion**', 'Translate each totality symptom accurately into the chosen repertory’s exact rubric/sub-rubric terminology without distorting meaning.'],
              ['**7. Working Out / Charting**', 'Plot rubrics horizontally and remedies vertically with grade marks (**3/2/1** in Kent; **5–1** in BTPB/BBCR). Optionally use an **Eliminating Symptom** (an indisputable strong general like thermal state) cautiously to trim the list. Calculate **Number of Rubrics Covered / Total Marks** (e.g., `8/19`).'],
              ['**8. Final Differentiation**', 'Take the top **3–5 remedies** (prioritizing **breadth of rubrics covered** over raw score alone) and compare their holistic portrait, miasm, and keynote nuances in the **Materia Medica** to prescribe the true **Similimum** + proper potency.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        '**Coverage Beats Raw Score:** A remedy covering `7/14` rubrics is usually closer to the totality than one scoring `4/16` (high marks in only 4 rubrics).',
        '**Caution with Eliminating Symptoms:** Never use an uncertain or mild symptom as an eliminating rubric—it may erroneously eliminate the true similimum.',
        'Always consult the **Materia Medica** at Step 8: repertory is a **map**, Materia Medica is the **territory**.',
      ],
      conclusion:
        'Following the eight structured steps of repertorisation—from unprejudiced case taking through evaluation, rubric mapping, charting, and Materia Medica confirmation—turns complex clinical puzzles into reproducible, scientific homoeopathic prescriptions.',
    },
  },
  {
    id: 'final-rep-2016-q3',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2016,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is meant by complete symptoms according to Dr. Boenninghausen? Describe in short the philosophy and method of working Boenninghausen’s repertory.',
    keywords: [
      'Complete Symptom',
      'Location, Sensation, Modality, Concomitant',
      'Doctrine of Analogy (Grand Generalization)',
      'BTPB Philosophy',
      'Working Method of BTPB',
      'Boenninghausen',
    ],
    answer: {
      definition:
        'According to Dr. Clemens von Boenninghausen, a **Complete Symptom** is one that clearly specifies four essential components: **(1) Location** (exact anatomical part, tissue, or side), **(2) Sensation** (distinctive character of pain or complaint), **(3) Modality** (conditions of aggravation and amelioration), and **(4) Concomitant** (an accompanying symptom occurring simultaneously without direct pathological link).',
      introduction:
        'Because few patients or drug provings ever report all four elements in a single uninterrupted phrase, Boenninghausen formulated his famous **Doctrine of Analogy (Grand Generalization)** and built the **Therapeutic Pocket Book (BTPB, 1846)**—the world’s first truly generalized repertory—to reconstruct complete symptoms logically during repertorisation.',
      classification: {
        summary: 'Four Pillars of Boenninghausen’s Complete Symptom:',
        items: [
          '1. **Location (Quis / Ubi):** Organ, tissue, side of body, or direction of spread.',
          '2. **Sensation (Quid):** Burning, stitching, tearing, bursting, numbness, etc.',
          '3. **Modality (Quando / Quomodo):** Time, weather, thermal, motion, rest, pressure, food (*given supreme rank by Boenninghausen*).',
          '4. **Concomitant (Cum):** Apparently unrelated accessory symptom (e.g., *chilly with burning pains*, or *profuse urination relieving headache*) that stamps individuality on the case.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Core Philosophical Concepts of BTPB',
          bullets: [
            '**Doctrine of Complete Symptom:** Every clinical complaint must be completed across Location, Sensation, Modality, and Concomitant to qualify for accurate prescribing.',
            '**Doctrine of Analogy (Grand Generalization):** Boenninghausen reasoned that a strong modality or sensation repeatedly verified in one part of a drug’s proving reflects the constitutional nature of that remedy and can be generalized across the entire organism. Thus, BTPB separates **Parts (Section II)**, **Sensations (Section III)**, and **Modalities (Section VI)** so the clinician can cross-combine them to bridge gaps in provings.',
            '**Doctrine of Concomitants:** Concomitants hold exceptional individualizing power because they are not explained by common pathology (e.g., *nausea accompanying headache* or *thirstlessness during high fever*).',
            '**Doctrine of Concordance:** Remedies bear fixed clinical affinities to one another (Section VII), aiding chronic follow-up.',
          ],
        },
        {
          heading: '2. Step-by-Step Method of Working BTPB',
          table: {
            headers: ['Step', 'How to Work a Case in BTPB'],
            rows: [
              ['1. Case Collection & Completion', 'Elicit chief complaint(s) fully with **Location, Sensation, Modality, and Concomitant** plus Mind and Sleep/Fever features.'],
              ['2. Break Into Separate Components', 'Unlike Kent (where you look up one combined rubric like *Head → Pain → temples → stitching → evening*), in BTPB you break the symptom into 4 separate sections.'],
              ['3. Lookup Across BTPB Sections', '• **Section II (Parts):** `Temples` · **Section III (Sensations):** `Stitching externally/internally` · **Section VI (Modalities):** `Evening <` · **Section I (Mind) / Concomitant section**.'],
              ['4. Record 5-Grade Scores', 'Plot remedy grades (**5 to 1**) on the repertorial sheet for each rubric.'],
              ['5. Check Concordance & Materia Medica', 'Shortlist remedies covering maximum components with highest total grade; confirm via **Section VII (Concordance)** and **Materia Medica** (ensuring the combined symptom truly fits the drug’s genius).'],
            ],
          },
        },
        {
          heading: '3. Ideal Clinical Cases for BTPB',
          bullets: [
            'Cases with **clear modalities, distinct sensations, and strong concomitants** where mental symptoms are scarce or unobtainable (infants, acute physical ailments, surgical/orthopaedic conditions).',
            'Cases where a specific symptom combination is missing from Kent’s Repertory (bridged via Boenninghausen’s analogy).',
          ],
        },
      ],
      clinicalImportance: [
        'Warning against **Over-Generalization:** Always verify BTPB results in Materia Medica, because occasional remedies show opposite modalities in different parts (e.g., *Arsenicum*: head better cold, body better heat).',
        'Training students to ask **"Where, What sensation, When/What makes it better or worse, and What happens along with it?"** instantly upgrades bedside case taking.',
      ],
      conclusion:
        'Boenninghausen’s concept of the Complete Symptom and his Doctrine of Analogy unlocked the ability to repertorize incomplete clinical cases systematically. When verified carefully against Materia Medica, BTPB remains an indispensable companion to Kent’s Repertory.',
    },
  },
  {
    id: 'final-rep-2015-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2015,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Write in detail the plan and construction of Boger-Boenninghausen characteristics & repertory.',
    keywords: [
      'BBCR (1905)',
      'Dr. C.M. Boger',
      '53 Chapters',
      'Pathological Generals',
      'Time Dimension',
      '5-Grade Typography',
      'Part I Characteristics & Part II Repertory',
    ],
    answer: {
      definition:
        'The **Boger-Boenninghausen Characteristics & Repertory (BBCR)**, compiled by **Dr. Cyrus Maxwell Boger** and first published in **1905** (2nd Edition 1937), is a comprehensive general-and-regional repertory synthesizing Boenninghausen’s earlier repertories (*Antipsoric*, *Non-Antipsoric*, *BTPB*, *Intermittent Fever*, *Whooping Cough*, *Sides of the Body*) with Boger’s own Materia Medica additions and pathological insights.',
      introduction:
        'Dr. Boger recognized both the brilliance and the limitations of Boenninghausen’s BTPB (which lacked regional modalities and pathological generals). He therefore constructed BBCR to combine **Boenninghausen’s complete-symptom & concomitant philosophy** with **pathological tissue affinities, causation, time dimensions, and regional modalities**.',
      classification: {
        summary: 'Two Major Parts of BBCR:',
        items: [
          '**Part I — Characteristics & Synopsis of Remedies:** Concise keynote portraits, spheres of action, modalities, and relationships of major remedies.',
          '**Part II — The Repertory (53 Chapters):** Systematically indexed rubrics covering ~464 remedies in a 5-grade typographical hierarchy.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Philosophical Pillars of BBCR (7 Bogerian Concepts)',
          bullets: [
            '1. **Doctrine of Pathological Generals:** Systemic tissue tendencies (suppuration, haemorrhage, induration, dropsy, caries, cancer, glands, bones) rank near the top.',
            '2. **Doctrine of Causation & Time:** Exact exciting causes and chronological periodicity (**Time** has its own dedicated chapter!).',
            '3. **Complete Symptom with Local Modalities:** Preserves Boenninghausen’s Location–Sensation–Modality–Concomitant model while restoring **local Aggravation & Amelioration** inside every anatomical chapter.',
            '4. **Clinical Fever Mastery:** Unrivalled **Fever** structure detailing Chill, Heat, Sweat, Compound Fevers, and **Concomitants** for each stage.',
            '5. **Feverish & Constitutional Modalities:** Massive general **Conditions of Aggravation and Amelioration** chapter (Chapter 52).',
            '6. **Evaluating the Whole Patient:** Evaluates Mind, Causation/Time, Pathological Generals, General Modalities, and Particulars.',
            '7. **Concordances:** Retained in Chapter 53 to guide remedy relationships and follow-up.',
          ],
        },
        {
          heading: '2. Plan & Architectural Construction of BBCR (53 Chapters)',
          table: {
            headers: ['Structural Feature', 'Detailed Specification in BBCR'],
            rows: [
              ['**Total Chapters**', '**53 Chapters** starting with **1. Mind**, **2. Sensorium**, **3. Head (Internal/External)** ... anatomical regions ... **46. Sensations & Complaints in General**, **47. Glands**, **48. Bones**, **49. Skin**, **50. Sleep**, **51. Fever**, **52. Conditions of Aggravation & Amelioration**, **53. Concordances**.'],
              ['**Internal Chapter Layout**', 'Each regional chapter follows a logical sub-plan: (a) Main Rubric/Sub-locations → (b) **Time** → (c) **Aggravation** → (d) **Amelioration** → (e) **Concomitants** (in key chapters like Fever, Cough, Menses).'],
              ['**Typography (5 Grades)**', '**5 Grades:** 1. **BOLD CAPITALS** (5 marks), 2. **Bold Lowercase** (4 marks), 3. *Italics* (3 marks), 4. Roman (2 marks), 5. (Parentheses) (1 mark — doubtful/unverified).'],
              ['**Unique Dedicated Chapters**', '**Time**, **Circulation**, **Glands**, **Bones**, **Sensations & Complaints in General**, and **Pathological Fever Concomitants** (absent as standalone chapters in Kent).'],
            ],
          },
        },
        {
          heading: '3. Scope (Adaptability) & Limitations of BBCR',
          bullets: [
            '**Best Suited For:** (a) Cases dominated by **gross pathological changes / tissue affinities** (ulcers, tumors, bone/glandular pathology), (b) **Acute & chronic fevers** with prominent stage concomitants, (c) Cases with strong **causation and time modalities**, (d) Cases lacking detailed mental rubrics.',
            '**Limitations:** **Mind chapter is relatively brief** compared to Kent; rubrics use some archaic 19th-century clinical terms; smaller drug list (~464 remedies) compared to modern repertories; requires familiarity with dual regional + general cross-checking.',
          ],
        },
      ],
      clinicalImportance: [
        'BBCR is the repertory of choice in **fever cases** (malaria, enteric, dengue-like febrile patterns) because it explicitly indexes concomitants of **Chill, Heat, and Sweat**.',
        'Its dedicated **Glands, Bones, and Sensations in General** chapters make it uniquely effective for deep sycotic and syphilitic pathology.',
      ],
      conclusion:
        'BBCR masterfully fuses Boenninghausen’s inductive synthesis with Boger’s clinical pathology and regional precision. Its 53-chapter architecture, 5-grade hierarchy, and unmatched Fever and Pathological General sections make it an essential pillar of Final BHMS repertorial training.',
    },
  },
  {
    id: 'final-rep-2014-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2014,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What are concomitant symptoms? In what ways do they help in repertorising a case?',
    keywords: [
      'Concomitant Symptoms',
      'Boenninghausen',
      'Individualization',
      'PQRS Value',
      'Fever & Menstrual Concomitants',
      'BTPB & BBCR',
    ],
    answer: {
      definition:
        'A **Concomitant Symptom** (from Latin *concomitari* — "to accompany") is an accessory or accompanying symptom that occurs **simultaneously with the chief complaint** (sharing the same time/duration) yet has **no direct, obvious pathological or physiological relationship** to the primary disease process—thereby reflecting the unique constitutional reaction of the patient.',
      introduction:
        'First highlighted systematically by **Dr. C. von Boenninghausen** (and called by Dr. Roberts *"the unreasonable attendant of the case"*), concomitant symptoms represent pure **Aphorism 153 (PQRS)** manifestations. While common pathological symptoms diagnose the disease, concomitants diagnose the **remedy**.',
      classification: {
        summary: 'Types of Concomitant Symptoms in Clinical Practice:',
        items: [
          '1. **Mental Concomitants:** Emotional shift accompanying physical crisis (e.g., *intense fear of death during acute fever* — *Aconite*; *weeping during cough* — *Pulsatilla*).',
          '2. **Physical / Sensory Concomitants:** Distant physical sign occurring during a local complaint (e.g., *profuse clear urination relieving migraine* — *Gelsemium, Ignatia*; *icy cold feet during hot flashes*).',
          '3. **Stage-Specific Concomitants:** Symptoms paired with specific physiological phases—**Before, During, or After** Chill, Heat, Sweat, Menses, Stool, or Cough.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Classic Clinical Examples of Concomitant Symptoms',
          table: {
            headers: ['Chief Complaint', 'Unrelated Concomitant Symptom', 'Keystone Remedy Indicated'],
            rows: [
              ['High burning fever', '**Complete thirstlessness** during heat stage', '**Pulsatilla, Gelsemium, Apis**'],
              ['Severe headache', 'Accompanied by **visual dimness/blindness** or relieved by **profuse urination**', '**Gelsemium, Kali bich., Iris v.**'],
              ['Severe labour or colicky pain', 'Accompanied by **intense chilliness** or desire to uncover', '**Pulsatilla / Secale**'],
              ['Cough paroxysm', 'Accompanied by **involuntary urination** or **epistaxis**', '**Causticum, Pulsatilla** (urine); **Ipecac, Bell.** (epistaxis)'],
              ['Toothache or neuralgia', 'Accompanied by **profuse salivation** or **diarrhoea**', '**Mercurius** (salivation); **Chamomilla** (diarrhoea)'],
            ],
          },
        },
        {
          heading: '2. Six Ways Concomitants Help in Repertorising a Case',
          bullets: [
            '**1. Complete the Symptom Totality:** Together with Location, Sensation, and Modality, concomitants fulfill Boenninghausen’s **Complete Symptom** framework.',
            '**2. Powerful Individualizers (High PQRS Rank):** Common symptoms (like cough or fever) contain 200+ remedies; adding one clear concomitant (e.g., *cough with involuntary urination*) immediately narrows the field to ~10 remedies.',
            '**3. Differentiate Closely Competing Polychrests:** When *Bryonia*, *Rhus tox.*, and *Sulphur* score equally on the repertory chart, a single striking concomitant decides the exact similimum.',
            '**4. Crucial in One-Sided & Acute Cases:** In acute infections, neuralgias, or pediatric cases where rich chronic mental histories are absent, concomitants (e.g., thirst during chill, sweat on uncovered parts) guide swift prescribing.',
            '**5. Guide Repertory Selection:** Presence of prominent concomitants immediately directs the clinician toward **BTPB** or **BBCR** (which explicitly index concomitant sections under Fever, Cough, Stool, Menses, etc.), or Kent’s cross-referenced sub-rubrics (`with`, `accompanied by`).',
            '**6. Anchor the Eliminating / Confirming Step:** Verified concomitants act as reliable confirming rubrics during final Materia Medica verification.',
          ],
        },
      ],
      clinicalImportance: [
        'Patients rarely volunteer concomitants spontaneously because they consider them "unrelated" to their main illness—the homoeopath must actively ask: **"What else happens in your body or mind while this pain/fever is going on?"**',
        'Never force a coincidental chronic trait into a concomitant; a true concomitant **arises, intensifies, and subsides in strict synchrony** with the chief complaint.',
      ],
      conclusion:
        'Concomitant symptoms are among the sharpest individualizing tools in homoeopathic repertorisation. By capturing the organism’s unique, non-pathological accompanying reactions, they narrow large repertory lists rapidly and pinpoint the exact similimum.',
    },
  },
  {
    id: 'final-rep-2013-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2013,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Importance of record keeping in chronic cases.',
    keywords: [
      'Case Record Keeping',
      'Organon Aphorism 104',
      'Follow-Up Evaluation',
      "Hering's Law Verification",
      'Second Prescription',
      'Medico-Legal & Clinical Research Value',
    ],
    answer: {
      definition:
        '**Record Keeping** in Homoeopathy (mandated by Master Hahnemann in **Organon, Aphorism 104**) is the systematic, accurate, permanent written or digital documentation of a patient’s complete initial case portrait, symptom totality, miasmatic assessment, repertorisation chart, prescription (remedy, potency, dose), and every chronological follow-up reaction.',
      introduction:
        'Chronic diseases unfold over months or years and involve multiple miasmatic layers, remedy sequences, and returning old symptoms. No human memory can reliably recall exact baseline symptoms, potencies, or dates across dozens of patients—making disciplined **Case Record Keeping** indispensable to scientific homoeopathic practice.',
      classification: {
        summary: 'Essential Components of a Standard Chronic Case Record:',
        items: [
          '1. **Patient Identification & Demographics** (Name, age, sex, occupation, address, date).',
          '2. **Initial Baseline Case Portrait** (Chief complaints with L-S-M-C, history of present/past illness, suppressions, family history, mental & physical generals, physical exam & lab reports).',
          '3. **Case Analysis & Repertorisation Sheet** (Evaluated totality, miasmatic diagnosis, repertory chart, differential diagnosis).',
          '4. **Prescription & Follow-Up Log** (Exact date, remedy, potency, repetition, diet/regimen instructions, and dated follow-up observations).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Eight Key Dimensions of Importance in Chronic Cases',
          table: {
            headers: ['Clinical / Professional Dimension', 'Why Written Record Keeping Is Indispensable'],
            rows: [
              ['**1. Accurate Follow-Up & Hering’s Law Verification**', 'Comparing current symptoms against the exact dated baseline proves whether old symptoms are returning in reverse order and whether vital organs are healing before peripheral ones.'],
              ['**2. Interpreting Kent’s 12 Observations**', 'Distinguishing a brief homoeopathic aggravation from new proving symptoms (10th Obs.) or partial palliation (5th Obs.) is impossible without a written pre-treatment symptom list.'],
              ['**3. Scientific Second Prescription**', 'Prevents accidental premature repetition, tracks which potencies worked best, and guides cognate/complementary sequences (e.g., *Sulphur → Calcarea → Lycopodium*).'],
              ['**4. Uncovering Miasmatic Layers & Obstacles**', 'Longitudinal records reveal seasonal periodicity, stress triggers, and underlying sycotic/syphilitic layers surfacing over time.'],
              ['**5. Objective Patient Confidence**', 'Patients often forget how severe their original insomnia, headaches, or anxiety were 3 months earlier; reviewing baseline notes demonstrates objective improvement clearly.'],
              ['**6. Continuity of Care**', 'Enables seamless handover if another physician manages an acute emergency or chronic follow-up.'],
              ['**7. Medico-Legal Protection**', 'Chronological clinical records, informed consent, lab investigations, and referral notes provide vital legal documentation under healthcare regulations.'],
              ['**8. Clinical Research & Materia Medica Verification**', 'Verified cured clinical cases contribute to homoeopathic evidence-based case reports, repertory additions, and academic teaching.'],
            ],
          },
        },
        {
          heading: '2. Hahnemann’s Specific Rules for Recording (§ 84–85, 104)',
          bullets: [
            '**Verbatim Recording:** Write symptoms in the patient’s **own exact words** rather than vague diagnostic labels.',
            '**Blank-Line / Wide-Margin Method (§ 85):** Start every new symptom on a **fresh line** with generous margins so later elaborations, modalities, and follow-up changes can be inserted cleanly beside the original symptom.',
            '**Never Rely on Memory:** Record every dose, potency, placebo interval, and intercurrent acute prescription on the day it is given.',
          ],
        },
      ],
      clinicalImportance: [
        'A single missed note about a previous high-potency dose can cause dangerous over-repetition or accidental inimical prescribing (e.g., *Phosphorus* immediately after *Causticum*).',
        'Structured digital or paper chronic case sheets directly support ethical, auditable, evidence-based homoeopathic clinical practice.',
      ],
      conclusion:
        'As Hahnemann declared in Aphorism 104, once the totality of symptoms is accurately committed to writing, the most difficult part of the work is accomplished. Meticulous record keeping transforms chronic case management from guesswork into an accountable, scientific, and reproducible healing art.',
    },
  },
  {
    id: 'final-rep-2012-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2012,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Define rubric? Source of rubric? Type of rubrics with examples.',
    keywords: [
      'Rubric Definition',
      'Sources of Rubrics',
      'General vs Particular Rubrics',
      'Eliminating & Confirming Rubrics',
      'Cross-Reference Rubrics',
      'Clinical & Pathological Rubrics',
    ],
    answer: {
      definition:
        'A **Rubric** (derived from Latin *rubrica* — red ochre, historically used for red-ink chapter headings in manuscripts) is a standardized, concise heading or statement of a **symptom, sensation, modality, or clinical condition** listed in a Homoeopathic Repertory alongside the graded remedies corresponding to it.',
      introduction:
        'Rubrics form the vocabulary of every repertory. Understanding where rubrics originate and how different types of rubrics function enables the physician to translate a patient’s everyday language accurately into repertorial language without losing clinical nuance.',
      classification: {
        summary: 'Major Sources of Rubrics in Homoeopathic Repertories:',
        items: [
          '1. **Drug Provings (Pathogenesy):** Healthy human proving records (primary and purest source — Hahnemann’s *Materia Medica Pura*, Allen’s *Encyclopaedia*, Hering’s *Guiding Symptoms*).',
          '2. **Toxicological Records:** Symptoms observed in accidental or intentional human poisonings (e.g., *Arsenic, Opium, Belladonna, Plumbum*).',
          '3. **Clinical Verification / Cured Symptoms:** Symptoms repeatedly cured in sick patients even if not prominent in provings (marked as clinical additions).',
          '4. **Classical Nosology & Pathology:** Standard disease/tissue headings (e.g., *Erysipelas, Caries, Tumours, Calculi*) especially in clinical and Bogerian repertories.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Classification & Types of Rubrics with Concrete Examples',
          table: {
            headers: ['Type of Rubric', 'Definition & Role in Repertorisation', 'Classic Repertory Examples'],
            rows: [
              ['**1. General Rubrics**', 'Reflect the patient as a whole — **Mental Generals** and **Physical Generals** (highest evaluative rank in Kent).', '`MIND — Fear, dark, of`; `GENERALITIES — Cold, in general, agg.`; `GENERALITIES — Food and drinks — salt, desires`.'],
              ['**2. Particular Rubrics**', 'Refer to a specific anatomical organ, part, or local function.', '`HEAD — Pain, temples, right`; `STOMACH — Nausea, morning`; `EXTREMITIES — Swelling, knees`.'],
              ['**3. Eliminating Rubrics**', 'A single, indisputable, high-grade general rubric used cautiously at the start to filter down the remedy pool.', '`GENERALITIES — Heat, vital, lack of` (chilly patient) or `GENERALITIES — Warm, agg.` (hot patient).'],
              ['**4. Confirming / Qualifying Rubrics**', 'Smaller, sharper PQRS or modality rubrics used to confirm and differentiate the top candidate remedies.', '`BLADDER — Urination, involuntary, coughing, on`; `HEAD — Pain, better by profuse urination`.'],
              ['**5. Clinical / Pathological Rubrics**', 'Based on nosological diagnoses or pathological tissue states (abundant in Boericke, Clarke, BBCR, Synthesis).', '`GENERALITIES — Anaemia`; `SKIN — Eczema`; `EXTREMITIES — Arthritis, nodosities`.'],
              ['**6. Cross-Reference Rubrics**', 'Direct the user to closely related synonymous or overlapping rubrics in the same or another chapter.', '`MIND — Timidity` (see *Bashful, Cowardice*); `MIND — Loathing of life` (see *Wearisome*).'],
              ['**7. Small vs. Large Rubrics**', '**Large rubrics** (> 50–100 remedies — broad screening); **Small / Single-remedy rubrics** (1–5 remedies — sharp keynotes, use with caution so true similimum isn’t missed).', 'Large: `MIND — Irritability`; Small: `MIND — Religious affections, want of religious feeling` (*Anac., Coloc.*).'],
              ['**8. Combined / Complete Rubrics**', 'Combine multiple symptom dimensions (Location + Sensation + Modality) in one line.', '`HEAD — Pain, forehead, pulsating, morning, waking, on`.'],
            ],
          },
        },
        {
          heading: '2. Guidelines for Accurate Rubric Selection',
          bullets: [
            '**Match Intensity & Meaning:** Never pick a dramatic mental rubric (e.g., *Delusion, poisoned*) for mild everyday worry.',
            '**Combine Synonymous Rubrics:** When a patient’s symptom falls between two related rubrics, group/combine them (especially in software repertorisation) rather than arbitrarily excluding remedies.',
            '**Verify Small Rubrics:** Never base an entire prescription solely on a 1- or 2-remedy rubric unless confirmed by the general constitutional portrait.',
          ],
        },
      ],
      clinicalImportance: [
        'Selecting overly tiny or literal rubrics is the #1 cause of missing the true similimum during computerized repertorisation.',
        'Mastering **cross-references** expands clinical recall and prevents getting trapped by unfamiliar 19th-century rubric synonyms.',
      ],
      conclusion:
        'Rubrics—sourced from drug provings, toxicology, and clinical verification—are the essential building blocks of repertorial work. Understanding the distinct roles of general, particular, clinical, eliminating, and cross-reference rubrics ensures faithful translation of every patient’s illness into a curative prescription.',
    },
  },
  {
    id: 'final-rep-2010-q2',
    subjectId: 'repertory',
    subjectName: 'Homoeopathic Repertory & Case Taking',
    paper: 'Paper I',
    year: 2010,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is the difference between the plan of Kent repertory and Boenninghausen repertory? Which one is better and why? Give reasons in detail.',
    keywords: [
      'Kent vs Boenninghausen (BTPB)',
      'Deductive vs Inductive Logic',
      'Generals to Particulars vs Grand Generalization',
      '37 Chapters vs 7 Sections',
      '3 Grades vs 5 Grades',
      'Complementary Utility',
    ],
    answer: {
      definition:
        '**Kent’s Repertory (1897)** is built on a **deductive, general-to-particular** anatomical plan preserving strict local modalities across 37 chapters, whereas **Boenninghausen’s Therapeutic Pocket Book (BTPB, 1846)** is built on an **inductive, grand-generalization** plan separating Location, Sensation, and Modality across 7 compact sections.',
      introduction:
        'The comparison between Kent and Boenninghausen represents the two great philosophical traditions of homoeopathic repertorisation. Rather than declaring one universally superior in every scenario, clinical mastery lies in understanding **which repertory is better suited for which type of clinical case**.',
      classification: {
        summary: 'Core Philosophical Contrast:',
        items: [
          '**Kent = Deductive (Analytic):** Whole Patient (**Mind → Physical Generals**) → Narrowed to **Characteristic Particulars** (no mechanical transfer of local modalities).',
          '**Boenninghausen = Inductive (Synthetic):** Fragmented **Parts + Sensations + Modalities + Concomitants** → Combined via **Doctrine of Analogy** into a complete constitutional portrait.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Detailed Structural & Philosophical Comparison: Kent vs. Boenninghausen (BTPB)',
          table: {
            headers: ['Basis of Comparison', 'Kent’s Repertory (1897)', 'Boenninghausen’s BTPB (1846)'],
            rows: [
              ['**Philosophical Logic**', '**Deductive** (Generals → Particulars).', '**Inductive** (Particulars synthesized via **Grand Generalization / Analogy**).'],
              ['**Highest Evaluative Rank**', '**Mental Generals** (Will → Intellect → Memory) followed by Physical Generals.', '**Modalities & Concomitants** + Complete Symptom (Location, Sensation, Modality, Concomitant).'],
              ['**Number of Chapters**', '**37 Chapters** (Mind to Generalities).', '**7 Broad Sections** (Mind, Parts, Sensations, Sleep, Fever, Modalities, Concordance).'],
              ['**Gradation Typography**', '**3 Grades:** **Bold (3)**, *Italics (2)*, Roman (1).', '**5 Grades:** **CAPITALS (5)**, **Bold (4)**, *Italics (3)*, Roman (2), (Parentheses — 1).'],
              ['**Placement of Modalities**', 'Placed specifically **under each anatomical part** AND in Generalities (avoids over-generalization).', 'All modalities grouped **generally in Section VI** (applicable by analogy to any part).'],
              ['**Mind Chapter**', 'Vast, deeply differentiated (~95 pages) — ideal for psychosomatic/constitutional cases.', 'Very brief (~12 pages; broad mental rubrics only).'],
              ['**Concomitants**', 'No separate concomitant section (scattered as sub-rubrics).', 'Strong structural emphasis on **Concomitants** across sections.'],
              ['**Concordance / Relationships**', 'Absent.', 'Dedicated **Section VII (Concordance of 141 Remedies)** for second prescription.'],
              ['**Number of Remedies**', '~648 remedies (much wider drug coverage).', '~126 original (~342 in Allen’s edition).'],
            ],
          },
        },
        {
          heading: '2. Critical Evaluation: Which One Is Better and Why?',
          bullets: [
            '**Balanced Academic Verdict:** **Neither repertory is absolutely superior in all cases—they are complementary tools.** The better repertory depends strictly on the **nature and available symptoms of the patient’s case**.',
            '**When Kent’s Repertory Is Better (Why):** (1) Chronic constitutional cases with rich **Mental Generals** and **Physical Generals**, (2) Cases where **opposite local modalities** exist in different organs (e.g., head > cold, body > heat), (3) Cases requiring modern/broader drug coverage (~648 remedies vs. ~126–342), (4) Avoiding false positive matches caused by over-generalization.',
            '**When Boenninghausen’s BTPB Is Better (Why):** (1) Cases with **paucity of mental symptoms** (infants, unconscious/reticent patients, acute physical/joint ailments) but **clear modalities and concomitants**, (2) Incomplete symptoms needing reconstruction via the **Doctrine of Analogy**, (3) Chronic follow-up cases requiring **remedy relationships / Concordance**.',
            '**Practical Clinical Synthesis:** Most experienced homoeopaths use **Kent as their primary daily constitutional repertory** (because of its rich Mind/Generals, wider drug list, and precise local modalities) and turn immediately to **BTPB / BBCR** whenever a case lacks mental generals or is dominated by strong modalities, fever stages, and concomitants.',
          ],
        },
      ],
      clinicalImportance: [
        'Choosing the right repertory for the right case prevents forcing a modality-only physical case into Kent (yielding poor matches) or forcing a psychiatric case into BTPB (missing nuanced mental rubrics).',
        'Modern digital repertories (Synthesis, Complete Repertory) integrate Kent’s architectural backbone with Boenninghausen’s and Boger’s clinical additions—giving clinicians the best of both worlds.',
      ],
      conclusion:
        'Kent’s Repertory excels in depth, drug breadth, mental-general precision, and anatomical specificity, whereas Boenninghausen’s BTPB excels in grand generalization, concomitants, and remedy concordances. Rather than rivals, they are complementary lenses—Kent is generally better for rich constitutional cases, while Boenninghausen is better for modality- and concomitant-driven physical cases.',
    },
  },
];
