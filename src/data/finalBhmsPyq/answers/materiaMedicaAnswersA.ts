import type { AnswerRegistry } from '../paperTypes';

export const MATERIA_MEDICA_ANSWERS_A: AnswerRegistry = {
  // ===================== GENERAL HMM & PHILOSOPHY =====================
  mm_definition_scope_limitations: {
    title: 'Homoeopathic Materia Medica: Definition, Scope & Limitations',
    definition:
      'Homoeopathic Materia Medica (HMM) is the systematic, scientific record of the pure, unadulterated pathogenetic (sick-making) effects of medicinal substances observed through drug provings on healthy human beings of both sexes and different ages, supplemented by verified clinical cures and toxicological data.',
    sections: [
      {
        heading: '1. Scope of Homoeopathic Materia Medica',
        bullets: [
          'Curative Weapon in Dynamic Functional & Early Structural Diseases: Matches natural disease totallity via Law of Similia (§26).',
          'Individualized Constitutional & Miasmatic Cure: Deeply addresses psoric, sycotic, syphilitic, and tubercular dispositions.',
          'Psychosomatic & Mental Disorders: Rich mind symptoms enable holistic psychological healing.',
          'Preventive & Epidemic Prophylaxis: Supplies Genus Epidemicus and constitutional prophylaxis.',
          'Safe Across All Age Groups: Gentle, non-toxic action in infants, pregnant women, and geriatric patients.',
          'Palliative Support in Incurable & Terminal Cases: Relieves pain, restlessness, and suffering without toxic side effects.',
        ],
      },
      {
        heading: '2. Limitations of Homoeopathic Materia Medica',
        bullets: [
          'Surgical & Mechanical Obstacles: Cannot replace surgical intervention for gross anatomical obstructions, strangulated hernia, displaced fractures, foreign bodies, or advanced malignancies requiring excision.',
          'Severe Deficiency States & Nutritional Deprivation: Requires nutritional/hormonal replacement (e.g., insulin in Type 1 DM, vitamin B12, iron in severe blood loss) alongside constitutional care.',
          'Acute Fulminant Emergencies & Poisonings: Requires immediate mechanical antidotes, fluid resuscitation, or ICU stabilization.',
          'Incomplete Provings & Unproved Clinical Drugs: Many rare drugs lack full human provings and rely heavily on clinical fragments.',
          'Absence of Maintaining Cause Removal (§4, §7): Cannot cure if patient continues exposure to toxins, allergens, or gross lifestyle errors.',
        ],
      },
    ],
    conclusion:
      'Understanding both the vast curative scope and practical boundaries of HMM ensures safe, ethical, and scientific clinical prescribing.',
  },

  mm_ways_of_studying: {
    title: 'Different Ways of Studying Homoeopathic Materia Medica',
    definition:
      'Because HMM contains hundreds of drugs and thousands of symptoms, structured study methodologies are essential to master remedies clinically rather than rote-memorizing disconnected lists.',
    sections: [
      {
        heading: 'Principal Methods of Studying HMM',
        table: {
          headers: ['Method', 'Description & Key Reference Works', 'Clinical Advantage'],
          rows: [
            ['1. Schema / Anatomical Method', 'Studying drug symptoms head-to-foot (Mind → Skin → Modalities) as in Boericke, Clarke, Allen’s Encyclopedia.', 'Ensures systematic organ-wise completeness.'],
            ['2. Keynote / Characteristic Method', 'Focusing on 3–5 rare, striking, peculiar (§153) symptoms forming the "three-legged stool" (H.C. Allen, Guernsey, Nash).', 'Rapid bedside recognition and differentiation.'],
            ['3. Drug Picture / Constitutional Portrait', 'Visualizing the living personality, temperament, evolution, and essence of a remedy (Kent’s Lectures, Tyler, Vithoulkas).', 'Ideal for chronic constitutional prescribing.'],
            ['4. Comparative Materia Medica', 'Studying closely related remedies side-by-side in a common sphere (e.g., Sanguinaria vs Spigelia in headache — Farrington, Gross).', 'Prevents confusion among competing drugs.'],
            ['5. Group / Kingdom Study', 'Studying chemically, botanically, or zoologically related drugs (Acids, Kalis, Carbons, Ophidia, Nosodes, Compositae — Farrington, Sankaran).', 'Reveals shared family themes and individual differentiators.'],
            ['6. Therapeutic / Clinical Method', 'Studying remedies indicated in a clinical disease (e.g., pneumonia, gout, dysmenorrhoea — Lilienthal, Dewey, Borland).', 'Bridges pathology with practical bedside prescribing.'],
            ['7. Physiological / Pathological Method', 'Understanding tissue affinity, sphere of action, and toxicology (Richard Hughes, Burt).', 'Connects drug action with modern anatomy/pathology.'],
            ['8. Repertorial / Relationship Study', 'Learning drug affinities via rubrics and Concordance (complementary, antidote, inimical — Gibson Miller, BTPB).', 'Guides follow-up and second prescriptions.'],
          ],
        },
      },
    ],
    conclusion:
      'Combining the Drug Picture, Keynote, Comparative, and Group Study methods builds lasting, bedside-ready mastery of HMM.',
  },

  mm_sources_construction_study: {
    title: 'Homoeopathic Materia Medica: Definition, Sources, Construction & Ways of Studying',
    definition:
      'HMM is an authoritative compilation of pure drug symptomatology obtained primarily from proving potentized and crude medicinal substances on healthy human volunteers, structured systematically for therapeutic application under the Law of Similars.',
    sections: [
      {
        heading: '1. Sources of Homoeopathic Materia Medica',
        bullets: [
          'Primary Source — Drug Proving on Healthy Human Beings (§105–§145): The purest, most reliable foundation (e.g., Hahnemann’s Materia Medica Pura & Chronic Diseases, Austrian Provers’ Union).',
          'Secondary Source — Toxicology / Accidental Poisonings: Provides violent, objective, and pathological tissue changes (e.g., Arsenicum, Phosphorus, Plumbum, Belladonna, Opium).',
          'Tertiary Source — Clinical Observations & Verified Cures: Symptoms repeatedly cured in sick patients even if not prominently seen in provings (Hering’s Guiding Symptoms).',
          'Quaternary / Minor Sources: Empirical/folk usage, Doctrine of Signatures (historical clues only, must be verified by proving), and chemical/botanical group analogies.',
        ],
      },
      {
        heading: '2. Construction of Homoeopathic Materia Medica',
        bullets: [
          'Hahnemannian Anatomical Schema: Mind → Vertigo → Head → Eyes → Ears → Nose → Face → Mouth → Throat → Stomach → Abdomen → Stool/Rectum → Urinary → Sexual → Respiratory → Heart/Chest → Back → Extremities → Sleep/Dreams → Fever → Skin → Modalities → Relationships.',
          'Symptomatic / Encyclopedic Construction: Preserves exact prover daybooks and chronological evolution (Allen’s Encyclopedia, Cyclopaedia of Drug Pathogenesy).',
          'Keynote / Condensed Construction: Extracts verified red-strand characteristics (H.C. Allen’s Keynotes, Boericke’s Pocket Manual).',
          'Narrative / Lecture Construction: Weaves dynamic drug portraits (Kent’s Lectures, Farrington’s Clinical MM).',
        ],
      },
      {
        heading: '3. Ways of Studying HMM',
        bullets: [
          'Keynote method, Constitutional Drug-Picture method, Comparative study, Group/Kingdom study, Therapeutic/Clinical study, Pathological-sphere study, and Repertorial cross-study.',
        ],
      },
    ],
    conclusion:
      'Because HMM is rooted in immutable human provings rather than shifting pharmacological hypotheses, remedies proved 200 years ago remain clinically valid today.',
  },

  mm_nosodes_sarcodes: {
    title: 'Homoeopathic Materia Medica: Importance of Nosodes & Sarcodes',
    definition:
      'Nosodes (Greek "nosos" = disease) are potentized homoeopathic remedies prepared from pathological secretions, diseased tissues, or microbial products. Sarcodes (Greek "sarx" = flesh) are potentized preparations made from healthy endocrine/animal secretions or healthy organ tissues.',
    sections: [
      {
        heading: '1. Comparison & Examples of Nosodes vs Sarcodes',
        table: {
          headers: ['Feature', 'Nosodes', 'Sarcodes'],
          rows: [
            ['Source Material', 'Pathological products / diseased discharges or tissues.', 'Healthy animal glands, hormones, or normal secretions.'],
            ['Major Examples', 'Psorinum (scabies vesicle), Medorrhinum (gonorrhoeal discharge), Syphilinum (syphilitic chancre), Tuberculinum / Bacillinum (TB lung/sputum), Carcinosin, Pyrogenium, Lyssin, Anthracinum, Variolinum.', 'Thyroidinum (sheep/calf thyroid), Lac caninum (bitch’s milk), Lac defloratum (skimmed cow’s milk), Adrenalinum, Insulinum, Pituitrinum, Cholesterinum, Fel tauri.'],
            ['Chief Clinical Role', 'Clearing miasmatic blocks, intercurrent remedies, "never well since" states, inherited diatheses, and constitutional prescribing when symptom picture matches.', 'Endocrine/metabolic imbalances, organ support, trophic weakness, and full constitutional prescribing (especially Lac caninum, Thyroidinum).'],
          ],
        },
      },
      {
        heading: '2. Clinical Importance in Homoeopathy',
        bullets: [
          'Remove Miasmatic Obstacles: When well-selected remedies fail to act or relapse quickly (e.g., Psorinum, Tuberculinum, Medorrhinum, Syphilinum).',
          'Never-Well-Since (Aetiological) Prescribing: Chronic sequelae after typhoid, diphtheria, septicemia, gonorrhoea, or rabies bite (Pyrogenium, Lyssin, Medorrhinum).',
          'Constitutional Polychrest Value: Proved deeply on healthy humans (especially Psorinum, Medorrhinum, Lac caninum, Thyroidinum), enabling totality-based prescribing.',
          'Prophylaxis & Deep Hereditary Taints: Address strong family histories of TB, cancer, syphilis, or severe eczema.',
        ],
      },
    ],
    conclusion:
      'Nosodes and sarcodes vastly extend the curative depth of homoeopathy into stubborn miasmatic, hereditary, and endocrine disorders.',
  },

  mm_acid_group: {
    title: 'Common Characteristics of the Acid Group in Homoeopathy',
    definition:
      'The Acid group comprises mineral acids (Sulphuric, Nitric, Muriatic, Phosphoric, Fluoric, Hydrocyanic) and organic acids (Acetic, Benzoic, Carbolic, Lactic, Oxalic, Picric, Salicylic), united by a deep prostrating, corrosive, and haemorrhagic constitutional sphere.',
    sections: [
      {
        heading: 'Shared Group Characteristics of Acids',
        bullets: [
          '1. Profound Debility & Exhaustion (Hallmark): Both mental and physical exhaustion—hurry followed by utter breakdown (Sulph-ac., Ph-ac., Mur-ac., Pic-ac., Acet-ac.).',
          '2. Destructive / Syphilitic-Psoric Tendency: Ulceration, aphthae, gangrene, fissures, caries of bone, and malignant degeneration (Nit-ac., Fl-ac., Carb-ac., Mur-ac.).',
          '3. Haemorrhagic Diathesis: Dark, thin, passive, non-coagulable haemorrhages from all orifices; ecchymoses and purpura (Sulph-ac., Nit-ac., Acet-ac.).',
          '4. Acrid, Offensive, Corrosive Discharges: Putrid, sour, excoriating sweat, stools, leucorrhoea, and urine (Benzoic-ac.: horse-urine odour; Nit-ac., Carb-ac.).',
          '5. Septic / Typhoid States & Low Vitality: Prostration with sliding down in bed (Mur-ac.), sour sweating, burning pains, and slow tissue repair.',
          '6. Mental Picture: Initially hurried, anxious, or irritable (Sulph-ac., Fl-ac.), progressing to apathy, indifference, and complete brain-fag (Ph-ac., Pic-ac.).',
          '7. Thermal & Modalities: Mostly chilly (Exception: Fluoric acid is distinctly HOT and > cold bathing); craving for refreshing/juicy/sour things or stimulants.',
        ],
      },
    ],
    conclusion:
      'Whenever a clinical case shows extreme prostration, corrosive discharges, ulceration, and passive dark bleeding, the Acid group immediately comes into sharp focus.',
  },

  mm_classification_constitution: {
    title: 'Classification of Constitution in Homoeopathy',
    definition:
      'Constitution is the aggregate of an individual’s inherited and acquired physical structure, physiological reactions, biochemical makeup, temperament, and susceptibility to disease.',
    sections: [
      {
        heading: 'Major Classical Classifications of Constitution',
        table: {
          headers: ['Author / System', 'Constitutional Types', 'Key Features & Prototype Remedies'],
          rows: [
            ['1. Dr. von Grauvogl (Biochemical / Oxygenation)', 'Hydrogenoid\nOxygenoid\nCarbonitrogenoid', '• Hydrogenoid: Excess water/tissue dampness, < wet weather/seaside (Nat-s., Thuja, Dulc., Rhus-t.).\n• Oxygenoid: Excess oxidation/destruction, lean, restless, < before storms (Phos., Iod., Syph., Tub.).\n• Carbonitrogenoid: Defective oxygenation, sluggish metabolism, psoric auto-intoxication (Sulph., Lyc., Nux-v., Carb-v.).'],
            ['2. Dr. Leon Vannier (Morphological / Mineral)', 'Carbonic\nPhosphoric\nFluoric', '• Carbonic: Stocky, square, rigid, methodical, conservative (Calc-c., Kali-c.).\n• Phosphoric: Tall, slender, graceful, delicate, hypersensitive, tubercular (Phos., Calc-p., Tub.).\n• Fluoric: Asymmetric, hypermobile joints, crooked teeth, erratic, destructive (Calc-f., Fl-ac., Syph.).'],
            ['3. Dr. Ernst Kretschmer (Somatotype)', 'Pyknic, Asthenic (Leptosomic), Athletic, Dysplastic', 'Correlates body build with psychological predisposition (e.g., Pyknic → cyclothymic; Asthenic → schizothymic).'],
            ['4. Hippocratic / Temperamental', 'Sanguine, Choleric, Melancholic, Phlegmatic, Nervous', 'Based on prevailing emotional-humoral reactivity (e.g., Nux-v. choleric; Puls. phlegmatic/mild; Aur. melancholic; Phos. sanguine/nervous).'],
            ['5. Hahnemannian / Miasmatic', 'Psoric, Sycotic, Syphilitic, Tubercular (Pseudo-psoric)', 'Based on underlying chronic miasmatic predisposition guiding deep anti-miasmatic prescribing.'],
          ],
        },
      },
    ],
    conclusion:
      'Evaluating constitution integrates morphology, biochemistry, temperament, and miasm to select the deepest constitutional remedy.',
  },

  mm_biochemic_schuessler: {
    title: 'Biochemic System of Medicine (Dr. Wilhelm Heinrich Schuessler)',
    definition:
      'Introduced in 1873 by German homoeopathic physician Dr. Wilhelm Heinrich Schuessler of Oldenburg, the Biochemic System of Medicine is a physiological system based on the principle that health depends on the proper balance of 12 vital inorganic cell salts (tissue remedies) in the body’s cells.',
    sections: [
      {
        heading: '1. History & Scientific Background',
        bullets: [
          'Inspired by Rudolf Virchow’s Cellular Pathology ("the disease of the body is the disease of the cell") and Jakob Moleschott’s studies on inorganic tissue salts.',
          'Schuessler analyzed cremated human tissue ash and identified 12 constant inorganic mineral salts essential for cell structure and function.',
          'In 1873 he published "An Abridged Therapy", establishing Biochemistry as a gentle, non-toxic, decimal-triturated therapy.',
        ],
      },
      {
        heading: '2. Core Concepts & Principles',
        bullets: [
          'Law of Deficiency: Disease arises whenever there is a molecular imbalance or deficiency of one or more of the 12 inorganic cell salts in affected tissues.',
          'Law of Cure (Biochemic): Supplying the deficient cell salt in micro-doses (decimal potencies 3X, 6X, 12X, 30X) via trituration allows direct absorption through buccal/gastric mucosa into blood and cells, restoring molecular equilibrium.',
          'Tissue Affinity: Each salt has specific affinity for particular tissues (bone, nerve, muscle, elastic fibre, serous membrane, blood).',
          'Difference from Homoeopathy: Homoeopathy operates on Similia Similibus Curentur (dynamic proving on healthy humans), whereas Biochemistry operates on cellular nutritional/molecular restoration (though all 12 salts are also well-proved homoeopathic medicines!).',
        ],
      },
      {
        heading: '3. The Twelve Biochemic Tissue Remedies',
        table: {
          headers: ['Tissue Salt', 'Primary Tissue Affinity & Key Clinical Sphere'],
          rows: [
            ['1. Calcarea fluorica', 'Elastic fibres, tooth enamel, periosteum — varicose veins, stony indurations, fissures, bony spurs.'],
            ['2. Calcarea phosphorica', 'Bones, teeth, cell growth — rickets, delayed dentition/fracture union, anaemia, growing pains.'],
            ['3. Calcarea sulphurica', 'Connective tissue & suppuration — late-stage yellow thick pus with an open vent.'],
            ['4. Ferrum phosphoricum', 'Haemoglobin & capillaries — FIRST stage of all inflammations, acute fever, congestion, bright bleeding.'],
            ['5. Kali muriaticum', 'Fibrin & mucous membranes — SECOND stage of inflammation, white/grey exudates, white-coated tongue, Eustachian catarrh.'],
            ['6. Kali phosphoricum', 'Nerve & brain cells — nerve nutrient for neurasthenia, brain-fag, anxiety, insomnia, putrid states.'],
            ['7. Kali sulphuricum', 'Epidermis & mucosa — THIRD stage of inflammation, yellow slimy discharges, desquamation, < warm room.'],
            ['8. Magnesia phosphorica', 'Motor nerves & muscle fibres — anti-spasmodic; sharp shooting/cramping pains > heat & firm pressure.'],
            ['9. Natrum muriaticum', 'Water distribution — dryness OR watery discharges, blisters, mapped tongue, anaemia, salty cravings.'],
            ['10. Natrum phosphoricum', 'Acid-base regulator — hyperacidity, sour eructations/vomiting, golden-yellow creamy tongue coating, worms.'],
            ['11. Natrum sulphuricum', 'Water elimination (liver/pancreas/bile) — biliousness, asthma < damp weather, green stools, head injury sequelae.'],
            ['12. Silicea', 'Connective tissue, hair, nails, pus expulsion — ripens abscesses, expels foreign bodies, chilly, sweaty feet.'],
          ],
        },
      },
    ],
    conclusion:
      'Schuessler’s 12 tissue remedies bridge physiological cell chemistry with homoeopathic potentization and remain indispensable in everyday clinical practice.',
  },

  // ===================== FULL DRUG PEN PICTURES (20 MARKS) =====================
  mm_drug_psorinum: {
    title: 'Pen Picture of Psorinum (Scabies Vesicle Nosode)',
    definition:
      'Prepared from the sero-purulent fluid of a scabies vesicle (proved by Hahnemann & Hering), Psorinum is the supreme deep-acting anti-psoric nosode characterized by profound lack of vital reaction, extreme chilliness, filthiness/offensiveness, and utter despair of recovery.',
    sections: [
      {
        heading: '1. Constitution, Miasm & Thermal State',
        bullets: [
          'Miasm: Fundamental Psora (especially suppressed itch/eruptions).',
          'Thermal: EXTREMELY CHILLY — wears heavy woollens, overcoat, or fur cap even in hottest summer; < least draft or open air.',
          'Appearance: Pale, sickly, dirty, greasy, unwashed look despite bathing; offensive carrion-like odour of body and all discharges.',
        ],
      },
      {
        heading: '2. Guiding Mental Symptoms',
        bullets: [
          'Deepest melancholy and hopelessness; despairs of recovery; thinks he will die or fail in business (religious/business despair).',
          'Anxious, full of forebodings; feels forsaken; thoughts of suicide; irritable children good during day but scream and cry all night.',
        ],
      },
      {
        heading: '3. Key Clinical Spheres',
        bullets: [
          'Lack of Vital Reaction: Well-chosen remedies fail to act or relapse; slow convalescence after acute illness ("never well since").',
          'Head & Periodicity: Chronic periodic migraine/headache preceded by dim vision or unusual feeling of well-being the day before; > eating, wrapping head warmly, or nosebleed.',
          'Appetite & GIT: Ravenous canine hunger—must get up in the middle of the night to eat; profuse, dark-brown, watery, horribly offensive (rotten-egg) diarrhoea < 1–4 AM.',
          'Respiratory: Asthma/dyspnoea > lying flat on back with arms spread wide apart (crucifix position), < sitting up or in open air; annual hay fever.',
          'Skin & Ears: Intolerable itching < warmth of bed (scratches till it bleeds); dry, scaly, crusty eruptions on scalp/bends of joints; fetid, brownish, pus-like otorrhoea; eruptions disappear in summer and return every winter.',
          'Quinsy: Recurrent suppurative tonsillitis to eradicate predisposition.',
        ],
      },
      {
        heading: '4. Modalities & Relationships',
        bullets: [
          'Aggravation (<): Cold air, winter, drafts, change of weather, storms, warmth of bed (itching), coffee, fasting.',
          'Amelioration (>): Warmth, warm clothing, eating, lying quietly with arms spread apart, profuse sweat.',
          'Relationships: Complementary to Sulphur (cold counterpart of Sulphur); follows well after Sulphur when Sulphur fails.',
        ],
      },
    ],
    conclusion:
      'Psorinum is the "chilly Sulphur"—indispensable whenever filthiness, extreme chilliness, despair, and lack of vital reaction dominate a chronic psoric case.',
  },

  mm_drug_medorrhinum: {
    title: 'Pen Picture of Medorrhinum (Gonorrhoeal Virus Nosode)',
    definition:
      'Prepared from the urethral discharge of acute gonorrhoea (introduced by Swan), Medorrhinum is the premier deep-acting anti-sycotic nosode indicated in chronic ailments traceable to suppressed gonorrhoea or inherited sycotic diathesis.',
    sections: [
      {
        heading: '1. Constitution, Miasm & Thermal State',
        bullets: [
          'Miasm: Sycosis (king of anti-sycotics).',
          'Thermal: Generally HOT; burning of palms and soles (uncovers feet at night); great craving for ice, cold drinks, sour/unripe fruits, salt, sweets, and stimulants.',
          'Stunted, pale, rachitic children with chronic catarrh, recurrent asthma, and nocturnal enuresis.',
        ],
      },
      {
        heading: '2. Guiding Mental Symptoms',
        bullets: [
          'Time passes TOO SLOWLY; hurried, anxious, impatient—always in a rush as if something must be done immediately.',
          'Weak memory: Forgets names, words, spelling, and what she was about to say; loses thread of conversation.',
          'Extremes of temperament: Cruel/hard-hearted alternating with overly sensitive/sentimental (loves animals); anticipates events; sensation as if someone is behind him; dread of darkness; feels everything is unreal/dreamlike.',
          'Marked Diurnal Inversion: Feels miserable, sluggish, and depressed in daytime (sunrise to sunset), yet becomes lively, energetic, and cheerful at NIGHT.',
        ],
      },
      {
        heading: '3. Key Clinical Spheres',
        bullets: [
          'Respiratory (Asthma): Intractable asthma in children > lying on abdomen/knee-chest position (with tongue protruding) and > AT THE SEASHORE.',
          'Female & Male Genitalia: Intense pruritus, fishy-briny offensive leucorrhoea, left ovaritis, chronic pelvic inflammation, sterility, profuse dark clotted menses; gleet, prostatitis, impotence after suppressed gonorrhoea.',
          'Urinary & Renal Colic: Intense renal colic with craving for ice; painful tenesmus; nocturnal enuresis in children passing enormous quantities of high-coloured urine.',
          'Rheumatism & Extremities: Gonorrhoeal arthritis; tender, burning, sore soles (cannot walk on them); restless legs/fidgety feet in bed; stiffness of ankles and knees.',
          'Skin & Rectum: Fiery red diaper rash around anus in infants; warts/condylomata; stool passed only by leaning far back.',
        ],
      },
      {
        heading: '4. Modalities',
        bullets: [
          'Aggravation (<): Daytime (sunrise to sunset), damp/inland weather, thinking of ailments, early morning 3–4 AM.',
          'Amelioration (>): AT THE SEASHORE, lying on abdomen/knee-chest position, evening/night, dampness (for some respiratory cases), hard rubbing.',
        ],
      },
    ],
    conclusion:
      'Hurried mind, daytime aggravation, knee-chest relief, burning soles, and dramatic amelioration at the seashore form the unmistakable clinical signature of Medorrhinum.',
  },

  mm_drug_kali_carb: {
    title: 'Pen Picture of Kali Carbonicum (Carbonate of Potassium)',
    definition:
      'Proved by Dr. Samuel Hahnemann, Kali carbonicum is a deep-acting polychrest of the Potassium group marked by the classic triad of STITCHING pains (independent of motion), 2–4 AM aggravation, and profound weakness with bag-like swelling of the upper eyelids.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Constitution: Fat, flabby, pale, aged, or exhausted multiparous women with weak muscles, anaemia, and chilly constitution (< cold drafts).',
          'Mentals: Rigid, dogmatic, dutiful, hyper-sensitive to noise/touch (starts violently when touched, especially on soles of feet); dread of being alone; anxiety felt in the stomach; irritable and despondent.',
        ],
      },
      {
        heading: '2. Guiding Keynotes & Clinical Spheres',
        bullets: [
          'Pathognomonic Face Sign: Bag-like oedematous swelling between the upper eyelids and eyebrows (especially morning).',
          'Pain Character: Sharp, STITCHING, darting pains occurring anywhere (chest, pleura, joints, uterus) INDEPENDENT OF MOTION (unlike Bryonia).',
          'Respiratory: Asthma and pneumonia (especially lower right lung) < 2–4 AM; must sit leaning forward with elbows on knees; tough, scanty, tenacious mucus flying out of mouth on coughing.',
          'Back & Female: Profuse SWEAT, BACKACHE, and WEAKNESS (triad after labour/abortion); back feels as if it would break—must sit down or press firmly; labour pains in back radiating down buttocks.',
          'GIT & Heart: Extreme flatulence (everything eaten turns to gas); sensation of lump/fullness; weak, irregular, intermittent heart with stitching precordial pain.',
        ],
      },
      {
        heading: '3. Modalities & Relationships',
        bullets: [
          'Aggravation (<): 2–4 AM (especially 3 AM), cold air/drafts, lying on painful/left side, after coition, winter.',
          'Amelioration (>): Warm weather, sitting up leaning forward, motion in daytime, eructations.',
          'Relationships: Complementary to Carbo veg. and Phosphorus; inimical: never give Phosphorus blindly if Kali carb has been heavily abused without indications.',
        ],
      },
    ],
    conclusion:
      'Kali carbonicum combines structural weakness, stitching pains, 3 AM aggravation, and upper-eyelid puffiness into one of homoeopathy’s greatest chronic remedies.',
  },

  mm_drug_cimicifuga: {
    title: 'Pen Picture of Cimicifuga Racemosa (Actaea Racemosa / Black Cohosh)',
    definition:
      'Cimicifuga racemosa (Ranunculaceae) acts profoundly on the female reproductive organs, cerebro-spinal nervous system, and muscular/rheumatic tissues, linking uterine pathology directly with mental gloom and muscular neuralgia.',
    sections: [
      {
        heading: '1. Mental & Nervous Sphere',
        bullets: [
          'Sensation of a heavy, black, gloomy cloud settling over her head and enveloping her ("as if going crazy").',
          'Incessant loquacity—jumps rapidly from one subject to another (like Lachesis); puerperal mania; fear of riding in a closed carriage or of impending evil.',
          'Hysterical spasms, chorea (worse left side, during menses), tremors, and alternating physical & mental symptoms (e.g., rheumatism disappears and mental depression appears).',
        ],
      },
      {
        heading: '2. Female Reproductive Sphere (Chief Affinity)',
        bullets: [
          'Menses: Irregular, profuse, dark, clotted; pain is PROPORTIONAL TO FLOW ("the more profuse the flow, the greater the suffering").',
          'Characteristic Pain: Sharp, electric-like, shooting pains across the pelvis from hip to hip (side to side).',
          'Obstetrics: False labour pains; rigid os; severe shivers in first stage of labour; infra-mammary pain (especially left side) at climacteric.',
        ],
      },
      {
        heading: '3. Head, Back & Muscular Rheumatism',
        bullets: [
          'Headache: Severe pressing-outward pain in occiput and vertex ("top of head feels as if it would fly off"), shooting down neck/spine or into eyeballs.',
          'Spine & Muscles: Extreme soreness/tenderness of upper dorsal and cervical spine (cannot lean back in chair); stiff neck; aching in bellies of muscles (myalgia) < cold damp weather.',
        ],
      },
      {
        heading: '4. Modalities',
        bullets: [
          'Aggravation (<): During menses, morning, cold damp weather, drafts, alcohol.',
          'Amelioration (>): Warmth, eating, open air (headache), continued gentle motion.',
        ],
      },
    ],
    conclusion:
      'Whenever gloomy "black cloud" depression, loquacity, hip-to-hip uterine pains, and aching muscle bellies coexist, Cimicifuga is the clear similimum.',
  },

  mm_drug_capsicum: {
    title: 'Pen Picture of Capsicum Annuum (Cayenne Pepper)',
    definition:
      'Capsicum (Solanaceae) is a premier remedy for sluggish, fat, flabby, chilly constitutions with lack of reaction, intense burning pains as from red pepper (< cold water), homesickness, and explosive cough causing pain in distant parts.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Constitution: Fat, indolent, chilly, relaxed fibre, averse to exercise, easily exhausted, drunkards with diminished vitality; red cheeks that are paradoxically cold to touch.',
          'Mentals: Intense HOMESICKNESS (nostalgia) with red cheeks and sleeplessness; peevish, obstinate, easily offended, suicidal thoughts from nostalgia.',
        ],
      },
      {
        heading: '2. Key Clinical Spheres',
        bullets: [
          'Burning Pains (Keynote): Intense burning, smarting pains as if cayenne pepper were sprinkled on parts—worse from cold water (unlike Cantharis).',
          'Throat & Tonsillitis: Hot, burning, constricted sensation in fauces worse BETWEEN acts of swallowing (unlike Ignatia); dark-red swollen uvula/tonsils; smarting pain shooting to ears on swallowing; diphtheria/tonsillitis in smokers/drinkers.',
          'Ears (Mastoiditis): Swelling and exquisite tenderness behind ear (mastoid process) with threat of suppuration; pain worse coughing.',
          'Respiratory: Explosive, fetid-breath cough causing PAIN IN DISTANT PARTS (bladder, knees, legs, ears, head feels as if it would burst).',
          'GIT & Urinary: Dysentery with tenesmus of rectum AND bladder simultaneously; thirst AFTER every stool with shivering after drinking; burning in urethra and neck of bladder with strangury.',
          'Fever: Chill begins in the BACK between scapulae, worse after drinking.',
        ],
      },
      {
        heading: '3. Modalities',
        bullets: [
          'Aggravation (<): Open air, uncovering, drafts, cold water, drinking, between acts of swallowing.',
          'Amelioration (>): Continued motion, heat, while eating.',
        ],
      },
    ],
    conclusion:
      'Nostalgia, red-pepper burning, pain in distant parts on coughing, chill starting in the back, and mastoid tenderness define Capsicum.',
  },

  mm_drug_stannum: {
    title: 'Pen Picture of Stannum Metallicum (Metallic Tin)',
    definition:
      'Proved by Hahnemann, Stannum metallicum is characterized by EXTREME WEAKNESS (especially in the chest so that talking is exhausting), neuralgic pains that INCREASE AND DECREASE GRADUALLY like the sun, and profuse sweetish/salty mucopurulent expectoration.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Constitution: Emaciated, weak, pale, tubercular diathesis; trembling limbs, drops into a chair instead of sitting down, legs give way going downstairs.',
          'Mentals: Deep sadness, weeping (weeping makes worse), discouragement, anxious about future/health, wants to cry all the time yet cannot; aversion to company and conversation because talking exhausts.',
        ],
      },
      {
        heading: '2. Characteristic Pain Curve (Crescendo–Decrescendo)',
        bullets: [
          'Neuralgias and headaches begin lightly, increase gradually to an agonizing climax, and then decline slowly in the same gradual manner (compare Belladonna/Kali-bi. sudden onset & exit).',
        ],
      },
      {
        heading: '3. Respiratory Sphere (Prime Affinity)',
        bullets: [
          'Profound EMPTY, HOLLOW, WEAK sensation in the chest—cannot talk, read aloud, or laugh without becoming breathless and exhausted.',
          'Cough: Deep, hollow, shattering, paroxysmal (3 coughs at a time), < daytime, laughing, singing, talking, lying on right side.',
          'Expectoration: Profuse, thick, yellow-green, globular mucus tasting SWEETISH or salty (sometimes putrid).',
        ],
      },
      {
        heading: '4. GIT & Female',
        bullets: [
          'Empty, all-gone sensation in stomach not relieved by eating; colic > hard pressure across abdomen (child lies over mother’s shoulder/knee).',
          'Bearing-down uterine prolapse < during stool; profuse, debilitating, transparent or yellowish leucorrhoea with marked weakness.',
        ],
      },
      {
        heading: '5. Modalities',
        bullets: [
          'Aggravation (<): Using voice (talking, reading, singing), lying on right side, warm drinks, descending stairs, 10 AM.',
          'Amelioration (>): Hard pressure, coughing up mucus (temporarily), walking (except weakness), bending double.',
        ],
      },
    ],
    conclusion:
      'Hollow chest weakness, sweetish copious sputum, and gradual rise-and-fall neuralgias make Stannum metallicum unmistakable in phthisis, chronic bronchitis, and neuralgia.',
  },

  mm_drug_mezereum: {
    title: 'Pen Picture of Mezereum (Daphne Mezereum / Spurge Olive)',
    definition:
      'Mezereum (Thymelaeaceae) is a deep-acting anti-syphilitic and anti-psoric drug acting selectively on the SKIN, PERIOSTEUM/LONG BONES, and CILIARY/FACIAL NERVES, especially after abuse of Mercury or suppressed eczema.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Chilly, sensitive to cold air; hypochondriacal, despondent, indifferent, apprehensive (feels anxiety in pit of stomach); irritable.',
        ],
      },
      {
        heading: '2. Skin Sphere (Signature Keynote)',
        bullets: [
          'Thick, leathery, chalky-white or brownish CRUSTS/SCABS (especially on scalp — crusta lactea / eczema capitis) under which THICK YELLOW PUS collects and oozes out on pressure.',
          'Hair becomes glued and matted together; foul smell; vermin breed beneath crusts.',
          'Intolerable itching < warmth of bed and touch; itching CHANGES PLACE after scratching; herpes zoster (shingles) with intense burning vesicles followed by obstinate post-herpetic neuralgia.',
          'Ulcers surrounded by shining fiery-red areola and small vesicles, bleeding easily.',
        ],
      },
      {
        heading: '3. Bones, Periosteum & Neuralgia',
        bullets: [
          'Periostitis and nocturnal boring/tearing pains in long bones (tibia, skull, jaw) < night, warmth of bed, damp weather, and lightest touch.',
          'Ciliary & Trigeminal Neuralgia: Violent lightning-like pains in malar/supraorbital bones leaving parts numb; < eating, cold air, after shingles; toothache in carious roots > drawing in cold air (unique modality!).',
        ],
      },
      {
        heading: '4. Modalities',
        bullets: [
          'Aggravation (<): Night, warmth of bed, cold damp air, touch, motion, after Mercury abuse or vaccination.',
          'Amelioration (>): Open air (for toothache), wrapping up warmly (head/face neuralgia).',
        ],
      },
    ],
    conclusion:
      'Thick pus-trapping crusts, shifting itching, nocturnal long-bone pains, and post-herpetic neuralgia form the classic clinical triad of Mezereum.',
  },

  mm_drug_abrotanum: {
    title: 'Pen Picture of Abrotanum (Southernwood / Artemisia Abrotanum)',
    definition:
      'Abrotanum (Compositae) is a remarkable nutritional and anti-tubercular remedy characterized by MARASMUS ASCENDING FROM BELOW UPWARDS, METASTASIS (alternation of complaints), and extreme weakness of the neck in infants.',
    sections: [
      {
        heading: '1. Guiding Keynotes & Children’s Marasmus',
        bullets: [
          'Descending-to-Ascending Emaciation: Marked marasmus especially of the LOWER EXTREMITIES (legs dwindle to skin and bone) while face stays relatively plump or looks old, wrinkled, and pale with blue rings around eyes.',
          'Weak Neck: Head is so weak the child CANNOT HOLD IT UP.',
          'Ravenous Appetite with Wasting: Eats ravenously yet continues losing flesh (compare Iodum, Nat-m., Tub.); loose, flabby skin hanging in folds.',
          'Umbilical Bleeding / Oozing: Blood and moisture oozing from the umbilicus of newborns; hydrocele in boys.',
        ],
      },
      {
        heading: '2. Metastasis & Alternation (Hallmark)',
        bullets: [
          'Rheumatism suddenly appears AFTER suppression of diarrhoea (metastatic rheumatism), or haemorrhoids appear as rheumatism improves.',
          'Gouty/rheumatic joints swollen, painful, stiff, < cold air and motion; sudden metastasis of rheumatism to the heart.',
          'Alternating diarrhoea and constipation; undigested food (lienteria).',
        ],
      },
      {
        heading: '3. Mentals, Chest & Modalities',
        bullets: [
          'Mentals: Cross, irritable, cruel, anxious, depressed, violent children.',
          'Chest: Pleurisy when a pressing sensation remains in affected side after Aconite/Bryonia.',
          'Modalities: < Cold air, damp fog, night, checked secretions/diarrhoea; > motion (for stiffness).',
        ],
      },
    ],
    conclusion:
      'Abrotanum is the sovereign remedy for lower-limb marasmus with inability to hold up the head and for metastatic rheumatism following checked diarrhoea.',
  },

  mm_drug_ruta: {
    title: 'Pen Picture of Ruta Graveolens (Rue)',
    definition:
      'Ruta graveolens (Rutaceae) is a top-rank traumatic and rheumatic remedy acting predominantly on PERIOSTEUM, CARTILAGES, TENDONS, FLEXOR SHEATHS, EYES, and RECTUM.',
    sections: [
      {
        heading: '1. Sphere of Action & Trauma',
        bullets: [
          'Injuries to Periosteum, Cartilage & Tendons: Bruised, lame, sore aching as if beaten—follows Arnica when bone-covering (shin, patella, wrist) stays bruised and nodular.',
          'Sprains & Over-Exertion: Wrist and ankle sprains, ganglion on wrist, tennis elbow, bruised sciatica < lying down at night.',
          'Restlessness like Rhus tox.: Constantly shifts position in bed because parts lain on feel bruised and sore.',
        ],
      },
      {
        heading: '2. Eye Strain (Keynote)',
        bullets: [
          'Eyestrain (asthenopia) from fine sewing, reading small print, or watchmaking; eyes feel red, hot, and aching like balls of fire with headache < evening/artificial light.',
        ],
      },
      {
        heading: '3. Rectum, Bladder & Modalities',
        bullets: [
          'Prolapse of Rectum: Immediately on attempting a stool, from slightest stooping, or after confinement; carcinoma of lower bowel.',
          'Urinary: Constant urging as if bladder were always full; pressure at neck of bladder after urinating.',
          'Modalities: < Cold wet weather, lying down, sitting, over-exertion of eyes/tendons; > motion, warmth, lying on back.',
        ],
      },
    ],
    conclusion:
      'Periosteal bruises, flexor-tendon sprains, accommodative eyestrain, and rectal prolapse constitute the four clinical pillars of Ruta graveolens.',
  },

  mm_drug_glonoine: {
    title: 'Pen Picture of Glonoine (Nitro-glycerinum)',
    definition:
      'Proved by Dr. Constantine Hering, Glonoine is a rapid, violent vascular remedy producing sudden, surging, congestive PULSATIONS throughout the body—especially in the head and heart—triggered by SUN HEAT, radiant heat, or suppressed menses.',
    sections: [
      {
        heading: '1. Guiding Mentals & Vertigo',
        bullets: [
          'Confusion of Place: Loses his way in well-known streets; forgets where he lives; cannot recognize familiar surroundings.',
          'Frightened, refuses to speak, feels as if chin is elongated or head is enormously large.',
        ],
      },
      {
        heading: '2. Head & Sunstroke (Prime Affinity)',
        bullets: [
          'Violent, bursting, THROBBING headache rising upwards from neck/chest in waves; feels as if skull were too small and brain would burst out.',
          'Every pulsation of heart is felt hammering in the head; visible throbbing of carotid arteries.',
          'Triggered by SUNSTROKE (heatstroke), gaslight, working under hot lamps/furnaces, haircut, or suppressed menses.',
          'Cannot bear weight of hat or tight collar; cannot lay head on pillow; < shaking/jarring head, stooping, sun, warmth; > open air, cold applications, uncovering head, elevating head.',
        ],
      },
      {
        heading: '3. Heart, Female & GIT',
        bullets: [
          'Heart: Violent palpitation with dyspnoea, fluttering, throbbing into fingertips, laboured pulse, angina-like constriction radiating to arms.',
          'Female: Climacteric flushes of heat to head; menses suppressed → violent cerebral congestion/headache; convulsions during pregnancy/puerperium.',
          'GIT: Gnawing, faint, empty sensation at pit of stomach; nausea and vomiting during sun-headache.',
        ],
      },
      {
        heading: '4. Modalities',
        bullets: [
          'Aggravation (<): Sun, heat, radiant fire, jarring, stooping, lying flat, tight clothing, wine/stimulants.',
          'Amelioration (>): Cold open air, cold compresses, elevating head, sleep.',
        ],
      },
    ],
    conclusion:
      'Glonoine is the homoeopathic emergency remedy of first choice for sunstroke and violent surging cerebral or hypertensive congestion.',
  },

  mm_drug_fluoric_acid: {
    title: 'Pen Picture of Fluoricum Acidum (Hydrofluoric Acid)',
    definition:
      'Fluoricum acidum is a deep-acting anti-syphilitic mineral acid acting destructively on BONES, VEINS, NAILS, HAIR, and SKIN, uniquely distinguished among acids by its HOT thermal state and amelioration from cold.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Constitution: Prematurely aged appearance in young people; debilitated, syphilitic/post-mercurial cachexia; marasmus in children.',
          'Thermal: HOT patient — feels hot internally, desires cold bathing, < warmth and summer.',
          'Mentals: Buoyant, unnaturally cheerful/materialistic, yet emotionally INDIFFERENT to those loved best (wife, children) while animated with strangers; increased lascivious sexual desire; hurried.',
        ],
      },
      {
        heading: '2. Skin, Veins, Nails & Bones',
        bullets: [
          'Varicose Veins & Ulcers: Obstinate, long-standing varicose veins and ulcers in multiparous women; ulcers with red indurated edges, copious thin acrid discharge, < warmth, > COLD washing.',
          'Cicatrices & Fistulae: Old scars become red around edges and itch violently; dental, lachrymal, and anal fistulae; bedsores.',
          'Bones & Teeth: Caries and necrosis of long bones (after Silicea); thin, offensive pus; early rapid decay of teeth.',
          'Hair & Nails: Alopecia in spots (hair falls out in patches); brittle, corrugated, rapid-growing nails; panaritium/whitlow.',
          'Extremities: Burning in palms and soles; offensive profuse foot sweat; > cold bathing.',
        ],
      },
      {
        heading: '3. Modalities & Relationships',
        bullets: [
          'Aggravation (<): Warmth, warm room, warm drinks, night, standing.',
          'Amelioration (>): COLD bathing/washing, cool air, walking in open air, short sleep.',
          'Relationships: Follows Silicea well (Hot counterpart of chilly Silicea in bone/fistula/ulcer pathology).',
        ],
      },
    ],
    conclusion:
      'Fluoricum acidum is the "hot Silicea"—essential in varicose ulcers, bone caries, fistulae, itching scars, and premature ageing aggravated by warmth.',
  },

  mm_drug_lobelia: {
    title: 'Pen Picture of Lobelia Inflata (Indian Tobacco)',
    definition:
      'Lobelia inflata (Lobeliaceae) acts powerfully on the pneumogastric (vagus) nerve, producing DEATHLY NAUSEA with profuse salivation, spasmodic ASTHMA with chest constriction, and extreme prostration.',
    sections: [
      {
        heading: '1. Gastric Sphere (Keynote)',
        bullets: [
          'Extreme, deathly, continuous NAUSEA (morning sickness, dyspepsia) with profuse watery salivation, cold sweat on face, and faintness at epigastrium.',
          'Sensation of a lump/weight in stomach or oesophagus; acidity, flatulence, heartburn; vomiting gives brief relief; < slightest motion, smell/sight of tobacco, cold water.',
        ],
      },
      {
        heading: '2. Respiratory & Cardiac Sphere',
        bullets: [
          'Spasmodic Asthma / Emphysema: Intense constriction across chest as if lungs would not expand; sensation of lump above sternum; breathing short, impossible to take a deep breath; preceded by prickling all over body including fingers and toes.',
          'Mitral stenosis / cardiac asthma with extreme dyspnoea and sinking at epigastrium; < cold air, tobacco, exertion; > rapid walking (mild) or towards evening.',
        ],
      },
      {
        heading: '3. Head, Sacrum & Modalities',
        bullets: [
          'Head: Gastric/congestive headache with dizziness, nausea, and bursting pain < tobacco and afternoon.',
          'Back: Extreme tenderness over sacrum—cannot bear slightest touch, sits leaning forward.',
          'Modalities: < Tobacco, afternoon, cold bathing, slightest motion; > towards evening, brief warmth.',
        ],
      },
    ],
    conclusion:
      'Vagal deathly nausea with salivation paired with severe spasmodic chest constriction forms the unmistakable clinical portrait of Lobelia inflata.',
  },

  mm_drug_eupatorium: {
    title: 'Pen Picture of Eupatorium Perfoliatum (Boneset)',
    definition:
      'Eupatorium perfoliatum (Compositae) is the foremost homoeopathic remedy for dengue, influenza, and intermittent fevers characterized by intense BONE-BREAKING PAINS, 7–9 AM chill with insatiable thirst, and bilious vomiting.',
    sections: [
      {
        heading: '1. Fever Paroxysm (Signature Portrait)',
        bullets: [
          'Periodicity: Chill characteristically arrives between 7 AM and 9 AM (one day light, next day severe).',
          'Prodrome: Insatiable THIRST for cold water HOURS BEFORE the chill; drinking cold water provokes violent shivering and bilious vomiting.',
          'Pains: Intense aching, bruised, BREAKING sensation in ALL BONES (back, limbs, wrists, shins) as if broken or dislocated—patient moans and moves restlessly though motion does not relieve.',
          'Heat & Sweat: High fever with throbbing occipital headache, sore eyeballs, and bilious vomiting at close of chill/heat; SCANTY sweat (yet sweat relieves all symptoms EXCEPT the headache).',
        ],
      },
      {
        heading: '2. Head, Respiratory & GIT',
        bullets: [
          'Head: Throbbing, bursting occipital pain with soreness of scalp and eyeballs; < 7–9 AM and motion.',
          'Respiratory: Hoarseness (< morning); violent loose or dry cough with intense soreness of chest—patient MUST SUPPORT CHEST WITH BOTH HANDS while coughing (like Bryonia, Drosera); < lying on back, > getting on hands and knees.',
          'GIT: Yellow bitter bilious vomiting, jaundice, soreness over hepatic region, aversion to sight/smell of food.',
        ],
      },
      {
        heading: '3. Modalities',
        bullets: [
          'Aggravation (<): Periodically 7–9 AM, cold air, sight/smell of food, motion.',
          'Amelioration (>): Sweating (except headache), vomiting bile, getting on hands and knees (cough), conversation.',
        ],
      },
    ],
    conclusion:
      'Bone-breaking pains, 7–9 AM chill with pre-chill thirst, bilious vomiting, and chest held with both hands during cough make Eupatorium perf. the classic dengue and flu remedy.',
  },

  mm_drug_pyrogenium: {
    title: 'Pen Picture of Pyrogenium (Artificial Sepsin Nosode)',
    definition:
      'Prepared from decomposed lean beef (introduced by Drysdale & Burnett), Pyrogenium is the great homoeopathic septic nosode indicated in puerperal sepsis, typhoid, septicaemia, and gangrenous states marked by DISPROPORTION BETWEEN PULSE AND TEMPERATURE and horrible offensiveness.',
    sections: [
      {
        heading: '1. Cardinal Keynotes of Pyrogenium',
        bullets: [
          '1. Pulse–Temperature Dissociation (Pathognomonic): Pulse is abnormally rapid (140–170/min) with low/moderate temperature, OR very high fever (104–106°F) with a relatively slow pulse.',
          '2. Bed Feels Too Hard (like Arnica) + Extreme Restlessness (like Rhus tox.): Intense bruised, aching soreness in bones and muscles—must keep moving for momentary relief.',
          '3. Horrible Offensiveness: Breath, sweat, lochia, stools, menstrual blood, and pus smell carrion-like / cadaverous.',
          '4. Chill Starting in Back (between scapulae) with rattling teeth and bone pains; cold sweat on body.',
          '5. Mental Confusion & Delirium: Loquacious, thinks clearly at night, feels body is scattered or someone else is in bed with him (like Baptisia); conscious of heart beating (palpitation).',
        ],
      },
      {
        heading: '2. Clinical Indications',
        bullets: [
          'Septicaemia, pyaemia, puerperal fever (retained placenta/septic abortion with suppressed or putrid lochia).',
          'Typhoid / enteric fever with glazed red dry cracked tongue ("varnished tongue") and extreme prostration.',
          'Chronic septic sequelae ("never well since septic fever, abscess, or sewer-gas poisoning").',
          'Constipation with large black balls or horribly offensive brownish-black painless diarrhoea.',
        ],
      },
      {
        heading: '3. Modalities',
        bullets: [
          'Aggravation (<): Cold, dampness, sitting up, motion (initially), suppressed discharges.',
          'Amelioration (>): Heat, hot drinks, hot bath, constant turning/changing position.',
        ],
      },
    ],
    conclusion:
      'Pyrogenium is the dynamic homoeopathic "antiseptic" whenever sepsis, pulse-temperature discrepancy, carrion offensiveness, and Arnica-like soreness + Rhus-like restlessness unite.',
  },

  mm_drug_sabina: {
    title: 'Pen Picture of Sabina (Juniperus Sabina / Savin)',
    definition:
      'Sabina (Coniferae) has a specific, powerful affinity for the FEMALE REPRODUCTIVE ORGANS (uterus) and fibrous/gouty joints, famed as the foremost remedy for threatened abortion at the 3rd month and bright-red clotted uterine haemorrhage.',
    sections: [
      {
        heading: '1. Female Reproductive Sphere (Prime Affinity)',
        bullets: [
          'Haemorrhage Character: Profuse, gushing, PAROXYSMAL flow of BRIGHT RED FLUID BLOOD MIXED WITH DARK CLOTS, aggravated by the least motion (often > walking in some subacute cases).',
          'Signature Pain Direction: Drawing, labour-like pains extending FROM SACRUM TO PUBIS (back to front) and shooting UP THE VAGINA.',
          'Threatened Abortion: Especially at the THIRD MONTH of pregnancy; retained placenta with intense after-pains.',
          'Menses & Leucorrhoea: Early, profuse, protracted menses in plethoric women with heightened sexual desire; thick, yellow, offensive, corrosive leucorrhoea; fig-warts (condylomata) with intolerable itching and burning.',
        ],
      },
      {
        heading: '2. Head, Joints & Modalities',
        bullets: [
          'Head: Vertigo with suppressed menses; congestive fullness and bursting pain in temples/forehead appearing suddenly and disappearing slowly.',
          'Joints: Arthritic/gouty nodosities of small joints, burning/tearing pains in heels and metatarsals < warmth of bed.',
          'Modalities: < LEAST MOTION, warm air, warm room, warm bed, music (intolerable—produces nervousness); > cool fresh open air.',
        ],
      },
    ],
    conclusion:
      'Bright red blood mixed with dark clots, sacrum-to-pubis pain, 3rd-month threatened abortion, and intolerance of heat/music distinguish Sabina immediately.',
  },

  mm_drug_sanguinaria: {
    title: 'Pen Picture of Sanguinaria Canadensis (Bloodroot)',
    definition:
      'Sanguinaria canadensis (Papaveraceae) is a classic RIGHT-SIDED remedy acting prominently on the vasomotor system (headache, climacteric flushes), respiratory mucosa, and right deltoid/shoulder.',
    sections: [
      {
        heading: '1. Right-Sided Periodic Sick Headache (Signature)',
        bullets: [
          'Recurring every 7th day ("Sunday headache"): Begins in the OCCIPUT in the morning, spreads upward and forward, and settles OVER THE RIGHT EYE.',
          'Follows the course of the sun (increases until noon, decreases toward sunset).',
          'Accompanied by bilious nausea/vomiting, temporal veins distended; > lying quietly in a dark room, SLEEP, and passing flatus or vomiting.',
        ],
      },
      {
        heading: '2. Respiratory & Vasomotor Sphere',
        bullets: [
          'Chest: Pneumonia (2nd/3rd stage, right lung) with circumscribed RED FLUSH ON CHEEKS (hectic blush), burning in chest, tough rust-coloured or terribly offensive sputum (patient smells it himself).',
          'Cough: Dry, teasing cough from tickling behind sternum < lying down at night, > sitting up and passing flatus; nasal polypi; hay fever ("rose cold").',
          'Climacteric Flushes: Sudden burning flushes of heat rising to face with burning of palms and soles (puts feet out of bed like Sulphur); menses offensive, bright red, with sore breasts.',
        ],
      },
      {
        heading: '3. Right Shoulder Rheumatism & Modalities',
        bullets: [
          'Right Deltoid Rheumatism: Severe tearing pain in right shoulder/arm, CANNOT RAISE ARM, < night in bed and turning in bed (compare Ferrum met. — left shoulder).',
          'Modalities: < Right side, sun, motion, jarring, noise, odours, sweets, lying on right side; > sleep, darkness, lying on back/left side, eructation/flatus, cool air.',
        ],
      },
    ],
    conclusion:
      'Right-sided occiput-to-right-eye sick headache, circumscribed red cheeks, right deltoid rheumatism, and burning palms/soles define Sanguinaria canadensis.',
  },

  mm_drug_clematis: {
    title: 'Pen Picture of Clematis Erecta (Virgin’s Bower)',
    definition:
      'Clematis erecta (Ranunculaceae) is a deep sycotic-psoric remedy with specific affinity for MALE GENITALIA (testes & urethra), GLANDS, EYES, and VESICULAR/ECZEMATOUS SKIN, especially after suppressed gonorrhoea.',
    sections: [
      {
        heading: '1. Male Genitalia & Urinary Sphere (Chief Affinity)',
        bullets: [
          'Orchitis & Epididymitis (especially RIGHT testicle): Swollen, STONY-HARD, bruised, tender testicles with drawing pain along spermatic cord to groin, after suppressed gonorrhoea; < warmth of bed, night, touch.',
          'Urethral Stricture: Beginning stricture—urine flows in a thin, interrupted stream, stops and starts, dribbling after urination; burning at onset of urination.',
        ],
      },
      {
        heading: '2. Skin & Glands',
        bullets: [
          'Vesicular, herpetic, crusty eruptions (occiput, scalp, hands, scrotum) with intense itching and burning; eruptions appear MOIST and red during INCREASING MOON and dry/scaly during DECREASING MOON.',
          'Aggravated violently by washing in COLD WATER and warmth of bed (compare Sulphur/Rhus tox.).',
          'Hard, indurated swelling of inguinal glands and mammary scirrhus.',
        ],
      },
      {
        heading: '3. Teeth, Eyes & Modalities',
        bullets: [
          'Toothache < night, lying horizontally, smoking tobacco; temporarily > holding COLD WATER in mouth.',
          'Iritis / conjunctivitis with smarting and heat, < cold air.',
          'Modalities: < Night, warmth of bed, washing in cold water, waxing (new) moon; > open air.',
        ],
      },
    ],
    conclusion:
      'Stony-hard orchitis, interrupted-stream urethral stricture, and moon-phased eczema worse from cold water are the clinical hallmarks of Clematis erecta.',
  },

  mm_drug_tuberculinum: {
    title: 'Pen Picture of Tuberculinum Bovinum (Koch’s Nosode)',
    definition:
      'Prepared from tubercular abscess/bovine tuberculin (introduced by Swan & Burnett), Tuberculinum is the master nosode of the tubercular (pseudo-psoric) miasm, marked by CONSTANT CHANGEABILITY, COSMOPOLITAN RESTLESSNESS, rapid emaciation, and extreme susceptibility to catching cold.',
    sections: [
      {
        heading: '1. Constitution & Mentals',
        bullets: [
          'Constitution: Tall, slender, narrow-chested, long eyelashes, fair complexion, family/past history of TB; loses flesh rapidly despite eating ravenously (especially craves smoked meat, cold milk, sweets, ice cream).',
          'Mentals: Intense COSMOPOLITANISM (desire to travel, change jobs/places/doctors constantly); deeply dissatisfied, irritable upon waking; destructive, obstinate children who bang heads, throw things, or swear; fear of DOGS and animals.',
        ],
      },
      {
        heading: '2. Guiding Keynotes & Clinical Spheres',
        bullets: [
          'Changeability of Symptoms: Symptoms shift constantly from organ to organ, suddenly appearing and disappearing (like Pulsatilla, Kali-bi.).',
          'Takes Cold Easily: Every slightest exposure causes recurrent coryza, tonsillitis, enlarged adenoids, bronchitis, or pneumonia—without knowing how or where he caught cold.',
          'Respiratory & Fever: Hard dry hacking cough < sleep, profuse night sweats soaking clothes, suffocation in warm closed room (craves cold wind blowing in face); chronic asthma/bronchiectasis.',
          'GIT & Head: Early morning 5 AM driving diarrhoea (like Sulphur) with emaciation; deep-seated chronic periodic headaches ("iron hoop around head"), schoolgirls’ headache.',
          'Skin: Chronic ringworm (tinea), fiery red itching eczema < undressing and warmth of bed, > cold open air; strawberry tongue.',
        ],
      },
      {
        heading: '3. Modalities & Relationships',
        bullets: [
          'Aggravation (<): Closed warm room, damp cold weather, before a storm, early morning, exertion, standing.',
          'Amelioration (>): Open cool mountain/pine air, cold wind, continual motion.',
          'Relationships: Follows Calcarea carb., Phosphorus, Pulsatilla, and Sulphur as an intercurrent when well-chosen remedies cease acting.',
        ],
      },
    ],
    conclusion:
      'Cosmopolitan restlessness, fear of dogs, catching cold at every turn, and rapidly shifting symptoms in a tubercular constitution make Tuberculinum an indispensable deep remedy.',
  },

  mm_drug_baryta_mur: {
    title: 'Pen Picture of Baryta Muriatica (Barium Chloride)',
    definition:
      'Baryta muriatica combines the glandular/mental retardation of Barium with the sclerotic/vascular depth of Muriaticum, acting decisively on ARTERIES (atherosclerosis/hypertension), GLANDS (tonsils, parotids, mesenterics), and the NERVOUS SYSTEM.',
    sections: [
      {
        heading: '1. Cardiovascular & Vascular Sphere (Prime Affinity)',
        bullets: [
          'Arteriosclerosis & Systolic Hypertension in the Elderly: High systolic blood pressure with relatively LOW diastolic pressure (wide pulse pressure).',
          'Aneurysm (aortic/cerebral), senile cerebral sclerosis, apoplectic tendency, heavy bounding pulse, icy coldness of body with paralytic weakness.',
        ],
      },
      {
        heading: '2. Mentals & Nervous System',
        bullets: [
          'Idiocy, developmental delay in children (sits with mouth open, stupid expression), senile dementia, extreme anxiety; hysterical/epileptiform convulsions with electric-like shocks through body.',
          'Multiple sclerosis / ascending paralysis with heaviness and loss of voluntary muscular power.',
        ],
      },
      {
        heading: '3. Glands, Throat, Ears & GIT',
        bullets: [
          'Tonsils & Glands: Enormously enlarged, stony-hard, indurated tonsils, parotid, submaxillary, and mesenteric glands (tabes mesenterica); recurrent quinsy.',
          'Ears: Whizzing, buzzing, and deafness from Eustachian tube blockage; crackling noises > blowing nose or swallowing.',
          'GIT & Respiratory: Fetid diarrhoea, chronic bronchitis of the aged with heavy mucopurulent rattling sputum difficult to expectorate.',
        ],
      },
      {
        heading: '4. Modalities',
        bullets: [
          'Aggravation (<): Spring, damp cold, lying on painful side.',
          'Amelioration (>): Cold drinks, warmth (general).',
        ],
      },
    ],
    conclusion:
      'Baryta muriatica stands out for elderly arteriosclerotic systolic hypertension, stony glandular induration, Eustachian deafness, and childhood developmental weakness.',
  },

  mm_drug_syphilinum: {
    title: 'Main Indications of Syphilinum (Luesinum — Syphilitic Nosode)',
    definition:
      'Prepared from the serous exudate of a primary syphilitic chancre (introduced by Swan), Syphilinum is the king of anti-syphilitic nosodes marked by SUNSET-TO-SUNRISE AGGRAVATION, destructive tissue pathology, and obsessive fear of night and contamination.',
    sections: [
      {
        heading: '1. Guiding Keynotes & Mentals',
        bullets: [
          'Time Modality (Pathognomonic): ALL pains and complaints aggravate from SUNSET TO SUNRISE (gradually increase at dusk, peak at midnight, fade at dawn).',
          'Mentals: Utter despair of recovery; dread of the approaching night; obsessive-compulsive frequent HAND WASHING; loss of memory (forgets names, dates, recent events); suicidal melancholy; inherited alcoholism.',
          'Pains: Deep, linear, boring bone pains (tibia, skull, sternum) increasing and decreasing gradually; > cold applications or pouring cold water.',
        ],
      },
      {
        heading: '2. Key Systemic Indications',
        bullets: [
          'Eyes & Head: Diplopia ("one image seen below the other"); chronic severe nocturnal iritis/keratitis; linear occipital-to-temple bursting headache causing sleeplessness and falling of hair.',
          'Mouth & Teeth: Profuse drooling of saliva at night soaking the pillow; Hutchinson’s notched, dwarf, cupped teeth that decay early at the gum line.',
          'Skin & Ulcers: Copper-coloured macular eruptions, deep punched-out indolent ulcers, recurring abscesses.',
          'Respiratory & Extremities: Chronic nocturnal asthma (summer/warm damp air); bone caries, osteomyelitis, severe nocturnal rheumatism of shoulder/deltoid.',
        ],
      },
    ],
    conclusion:
      'Sunset-to-sunrise aggravation, obsessive hand-washing, nocturnal drooling, bone pains, and destructive syphilitic stigmata are the unmistakable hallmarks of Syphilinum.',
  },

  // ===================== COMPARATIVE STUDIES =====================
  mm_comp_sulph_ac_selenium: {
    title: 'Comparative Study: Sulphuric Acid vs Selenium',
    sections: [
      {
        heading: 'Side-by-Side Comparison Table',
        table: {
          headers: ['Feature', 'Sulphuric Acid (Sulph-ac.)', 'Selenium Metallicum (Sel.)'],
          rows: [
            ['Core Weakness', 'Profound debility with sensation of INTERNAL TREMBLING (not visible externally).', 'Extreme physical and mental exhaustion especially AFTER COITION, seminal losses, or hot weather; emaciation of face/hands/thighs.'],
            ['Mental State', 'Extreme HURRY and impatience in everything (eating, walking, talking); irritable, gloomy.', 'Extreme forgetfulness in business, yet dreams of what he forgot; lascivious thoughts with physical impotence; dread of society.'],
            ['Sexual Sphere', 'Climacteric flushes of heat with trembling; acrid leucorrhoea; haemorrhages.', 'PRIME SPHERE: Prostatic fluid oozes during sleep/stool; involuntary dribbling of semen; weak/absent erections despite strong desire.'],
            ['GIT & Cravings', 'Sour eructations setting teeth on edge; water chills the stomach unless mixed with alcohol; craves brandy/stimulants.', 'Craving for brandy/stimulants (worse after); extreme constipation with hard impacted stools requiring mechanical removal (like Alumina/Sanicula).'],
            ['Respiratory & Voice', 'Hoarseness, aphthae in mouth, black-blood haemorrhages.', 'Laryngitis of SINGERS/SPEAKERS—hoarseness as soon as beginning to sing, must clear transparent starchy mucus frequently.'],
            ['Skin & Hair', 'Ecchymoses, purpura, bluish spots from slight trauma, gangrenous ulcers, hot flushes + sour sweat.', 'Hair falls out from head, eyebrows, beard, and genitals; comedones/oily face; vesicular rash between fingers.'],
            ['Modalities', '< Cold, open air, morning, odour of coffee; > warmth, lying on affected side.', '< HOT WEATHER, sun, draught of air, after sleep, coition, tea, lemonade; > cool air (breathing), cold water in mouth.'],
          ],
        },
      },
    ],
    conclusion:
      'While both share profound exhaustion and craving for stimulants, Sulphuric acid centres on hurried internal trembling, sourness, and haemorrhagic trauma, whereas Selenium centres on sexual/prostatic debility, singers’ hoarseness, and heat aggravation.',
  },

  mm_comp_sang_spig_headache: {
    title: 'Comparison: Sanguinaria Canadensis vs Spigelia in Headache',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Sanguinaria Canadensis', 'Spigelia Anthelmia'],
          rows: [
            ['Side Affected', 'RIGHT-SIDED (begins in occiput, settles over RIGHT eye).', 'LEFT-SIDED (begins in occiput, settles over LEFT eye/orbit).'],
            ['Time Course', 'Periodic every 7th day; rises and falls with the SUN (morning → noon peak → sunset).', 'Also follows the SUN (begins sunrise, peaks at noon, eases at sunset).'],
            ['Character of Pain', 'Bursting, throbbing, sick bilious headache; veins of temples distended.', 'Violent stitching, tearing, neuralgic pain through left eyeball as if eye were too large for orbit.'],
            ['Concomitants', 'Bilious nausea and vomiting, circumscribed red cheeks, flushed face.', 'Profuse lachrymation of left eye, palpitation of heart, pain < slightest eye movement.'],
            ['Modalities', '< Noise, light, odours, motion; > sleep, dark room, vomiting, passing flatus.', '< Slightest jar, noise, stooping, cold damp air, motion of eyes; > lying with head high, washing with cold water.'],
          ],
        },
      },
    ],
  },

  mm_comp_eup_pyrog_fever: {
    title: 'Comparison: Eupatorium Perfoliatum vs Pyrogenium in Fever',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Eupatorium Perfoliatum', 'Pyrogenium'],
          rows: [
            ['Clinical Type', 'Dengue, influenza, intermittent/malarial fever.', 'Septicaemia, puerperal sepsis, typhoid, pyaemia.'],
            ['Chill & Time', 'Distinct 7–9 AM periodicity; chill starts in lumbar back with violent bone-breaking pains.', 'Chill begins between scapulae with chattering teeth; irregular septic rigors.'],
            ['Pulse vs Temperature', 'Pulse rises proportionally with fever.', 'DISPROPORTION: Very fast pulse with low temp OR very high temp with slow pulse.'],
            ['Thirst & GIT', 'Insatiable thirst for cold water HOURS BEFORE chill; drinking causes vomiting of bile.', 'Thirst for small sips of hot water; fiery-red glazed "varnished" tongue; putrid vomiting/stool.'],
            ['Soreness & Restlessness', 'Intense deep bone-breaking aches; restless yet motion does NOT relieve.', 'Bed feels too hard (Arnica) + constant restless tossing (Rhus tox.) giving momentary relief.'],
            ['Discharges & Sweat', 'Scanty sweat (sweat relieves all except headache); no cadaverous odour.', 'Carrion-like, horribly offensive sweat, breath, lochia, and stools; cold clammy sweat.'],
          ],
        },
      },
    ],
  },

  mm_comp_meph_just_cough: {
    title: 'Comparison: Mephitis Putorius vs Justicia Adhatoda in Cough',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Mephitis Putorius', 'Justicia Adhatoda'],
          rows: [
            ['Primary Sphere', 'Spasmodic whooping cough (pertussis) & laryngismus stridulus.', 'Acute coryza, catarrhal bronchitis, allergic/asthmatic cough.'],
            ['Cough Character', 'Violent, suffocative spasmodic paroxysms—only a few spells by day but VERY FREQUENT AT NIGHT (every 2 hours).', 'Dry, incessant, suffocative cough from sternal region with severe sneezing and dyspnoea.'],
            ['Key Peculiarity', 'Cannot exhale ("inhalation easy, exhalation seems impossible"); cyanotic face, vomiting of food hours after eating.', 'Profuse fluent coryza, loss of smell & taste, tightness across chest, tough yellow/blood-streaked sputum.'],
            ['Modalities', '< Night, lying down, talking, reading aloud, drinking; > cold washing/ice-cold bath (paradoxical!).', '< Warm closed room, dust, coughing paroxysms; > open air.'],
          ],
        },
      },
    ],
  },

  mm_comp_coll_ficus_piles: {
    title: 'Comparison: Collinsonia Canadensis vs Ficus Religiosa in Haemorrhoids',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Collinsonia Canadensis', 'Ficus Religiosa'],
          rows: [
            ['Pathological Core', 'Pelvic & portal venous congestion with obstinate constipation.', 'Active bright-red arterial/capillary bleeding (haemostatic remedy).'],
            ['Rectal Sensation', 'Sensation of SHARP STICKS, sand, or gravel in the rectum; intense pruritus ani.', 'Painless or mildly sore bleeding piles without stick-like sensation.'],
            ['Stool & Bleeding', 'Hard, dry, light-coloured, sluggish balls; chronic bleeding/blind piles alternating with cardiac palpitation; worse in pregnancy.', 'Profuse, BRIGHT RED, fresh blood from piles (also haemoptysis, epistaxis, menorrhagia) with weakness and restlessness.'],
            ['Modalities', '< Evening, night, slightest emotion, cold, pregnancy; > heat.', '< Motion, exertion; > rest.'],
          ],
        },
      },
    ],
  },

  mm_comp_viburnum_trillium: {
    title: 'Comparison: Viburnum Opulus vs Trillium Pendulum in Uterine Symptoms',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Viburnum Opulus', 'Trillium Pendulum'],
          rows: [
            ['Primary Clinical Use', 'Spasmodic & membranous dysmenorrhoea; threatened miscarriage (false labour pains).', 'Active & passive uterine haemorrhages (menorrhagia, metrorrhagia, fibroids, climacteric bleeding).'],
            ['Menses Flow', 'TOO LATE, SCANTY, lasting only a few hours; pale, offensive.', 'TOO EARLY (every 2 weeks), PROFUSE, gushing, bright red or dark clots, lasting a week or longer.'],
            ['Characteristic Pain', 'Sudden, cramping, bearing-down pains starting in back/sacrum, going around loins to uterus and down front of thighs.', 'Sensation as if HIPS AND BACK WERE FALLING TO PIECES—desires TIGHT BANDAGING around hips.'],
            ['Concomitants & Modalities', 'Fainting on sitting up, frequent urination during cramps; < warm room, evening, lying on affected side; > open air, rest.', 'Faintness, dim vision, cold extremities from blood loss; < least motion, over-exertion, long ride; > tight binding/pressure.'],
          ],
        },
      },
    ],
  },

  mm_comp_lithium_urtica: {
    title: 'Comparison: Lithium Carbonicum vs Urtica Urens in Joint Symptoms',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Lithium Carbonicum', 'Urtica Urens'],
          rows: [
            ['Joint Distribution', 'SMALL JOINTS (fingers, toes, ankles) with chronic rheumatic/gouty nodosities & stiffness.', 'Acute gout and uric-acid diathesis; right deltoid, wrists, and ankles.'],
            ['Concomitants', 'CARDIAC VALVULAR SYMPTOMS (rheumatic heart soreness, pain < bending forward, > AFTER URINATING); red sandy urine; hemiopia.', 'Intense stinging/burning URTICARIA (hives) alternating with rheumatism; profuse uric acid gravel/stones; agalactia.'],
            ['Modalities', '< Morning, right side, bending forward; > HOT WATER bathing, eating, urinating.', '< Cold moist air, snow-air, water/bathing, touch, every year at same season; > lying down, gentle warmth.'],
          ],
        },
      },
    ],
  },

  mm_comp_ranunculus_cicuta: {
    title: 'Comparison: Ranunculus Bulbosus vs Cicuta Virosa in Skin Symptoms',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Ranunculus Bulbosus', 'Cicuta Virosa'],
          rows: [
            ['Primary Eruption', 'HERPES ZOSTER (shingles) along intercostal nerves; bluish-black, translucent vesicles filled with serum.', 'IMPETIGO / pustular eczema on chin, beard, face, and scalp forming thick HONEY / LEMON-YELLOW CRUSTS.'],
            ['Sensation & Pain', 'Intense burning, stitching, sharp neuralgic pains along ribs preceding/accompanying vesicles.', 'NO ITCHING (painless pustules that coalesce into hard yellow scabs); suppuration of scalp/chin.'],
            ['Modalities & Peculiarity', '< Touch, motion, change of weather, cold open air, evening, alcohol; horny excrescences on palms.', 'Suppressing eruptions leads to violent convulsions/opisthotonos; < touch, jarring, cold.'],
          ],
        },
      },
    ],
  },

  mm_comp_cassia_squilla: {
    title: 'Comparison: Cassia Sophera vs Squilla Maritima in Respiratory & Throat Symptoms',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Cassia Sophera', 'Squilla Maritima'],
          rows: [
            ['Primary Clinical Sphere', 'Indian drug for bronchial asthma, spasmodic cough, and dry irritating throat.', 'Bronchitis, pleuro-pneumonia, and violent loose/dry cough of children & elderly with cardiac/renal dropsy.'],
            ['Cough & Throat', 'Dry, hacking, asthmatic cough from tickling/constriction in throat and larynx; wheezing dyspnoea < evening, winter, dust, smoke.', 'Violent, exhausting, rattling cough with STITCHES IN CHEST and INVOLUNTARY SPURTING OF URINE on every cough; child rubs face with fists.'],
            ['Expectoration & Modalities', 'Scanty, sticky phlegm; < cold air, night, change of weather; > warmth.', 'Profuse sweetish or mucopurulent sputum (morning loose, evening dry); < cold drinks, deep inspiration, morning; > sitting up, rest.'],
          ],
        },
      },
    ],
  },

  mm_rauwolfia_crataegus_heart: {
    title: 'Rauwolfia Serpentina & Crataegus Oxyacantha in Heart Disease',
    sections: [
      {
        heading: '1. Rauwolfia Serpentina (Sarpagandha)',
        bullets: [
          'Indicated primarily in ESSENTIAL HYPERTENSION and hypertensive heart disease without gross atheromatous degeneration.',
          'Symptoms: High blood pressure with emotional nervous tension, irritability, insomnia, congestive throbbing headache, flushes of heat, palpitation with irregular heart action, sensation of pressure over precordium.',
          'Often used clinically in Q (mother tincture) or low/medium potencies when individual totality matches.',
        ],
      },
      {
        heading: '2. Crataegus Oxyacantha (Hawthorn Berry)',
        bullets: [
          'True homoeopathic CARDIAC TONIC acting directly on weakened myocardium (myocarditis, failing compensation, senile heart, arteriosclerosis).',
          'Symptoms: Extreme dyspnoea on least exertion without much increase of pulse; weak, rapid, feeble, irregular, intermittent pulse; dilated heart with first sound weak; pain under left clavicle; cardiac dropsy, cyanosis of fingers/toes, insomnia of aortic patients.',
          'Modalities: < Warm room; > fresh air, quiet and rest.',
        ],
      },
    ],
  },

  mm_hydrastis_carbo_an_breast: {
    title: 'Hydrastis Canadensis & Carbo Animalis in Breast Cancer',
    sections: [
      {
        heading: '1. Hydrastis Canadensis',
        bullets: [
          'Indicated in pre-cancerous and early scirrhous stage of breast cancer (BEFORE ulceration) as well as cachectic debilitated patients.',
          'Symptoms: Hard, heavy, adherent tumour in breast with sharp, cutting, knife-like pains; retracted nipple; yellowish cachectic complexion; profound weakness with thick, yellow, ropy, stringy mucosal discharges and empty sinking at stomach.',
        ],
      },
      {
        heading: '2. Carbo Animalis',
        bullets: [
          'Indicated in advanced, STONY-HARD SCIRRHOUS carcinoma of the breast with purplish/coppery-blue venous discoloration of overlying skin.',
          'Symptoms: Hard, painful nodules in mammae with intense BURNING, tearing, lancinating pains radiating to axilla; stony induration of axillary lymph nodes; offensive ichorous discharges upon ulceration; extreme prostration, chilly, worse from slightest loss of vital fluids.',
        ],
      },
    ],
  },

  mm_five_pneumonia_remedies: {
    title: 'Five Homoeopathic Medicines Indicated in Pneumonia',
    sections: [
      {
        heading: 'Differentiating Table of Five Major Pneumonia Remedies',
        table: {
          headers: ['Remedy', 'Stage / Lung Side', 'Key Clinical & Guiding Symptoms', 'Modalities'],
          rows: [
            ['1. Aconitum napellus', '1st Stage (Hyperaemia / Congestion)', 'Sudden onset after dry cold wind; high fever, dry hot skin, intense restlessness, extreme FEAR OF DEATH, short dry painful cough, bright-red haemoptysis, intense thirst.', '< Dry cold wind, night, warm room; > open air, sweat.'],
            ['2. Bryonia alba', '2nd Stage (Red Hepatization / Pleuro-pneumonia)', 'Gradual onset; sharp STITCHING pleuritic pains; patient lies PERFECTLY STILL ON PAINFUL SIDE; holds chest while coughing; dry parched lips, thirst for large quantities at long intervals; rust-coloured sputum.', '< LEAST MOTION, deep breath, warmth; > lying on painful side, firm pressure, absolute rest.'],
            ['3. Phosphorus', '2nd–3rd Stage (Lower Left / Right Hepatization)', 'Tall slender build; oppressive WEIGHT ON CHEST; painless or burning tight cough; bright-red or RUST-COLOURED sputum; craving for ICE-COLD WATER (vomited when warm); anxiety when alone at twilight.', '< Lying on left side, twilight, talking, cold air; > sleep, cold drinks, company.'],
            ['4. Antimonium tartaricum', '3rd Stage (Resolution / Bronchopneumonia in Infants & Elderly)', 'LOUD COARSE RATTLING of mucus in chest yet NOTHING IS EXPECTORATED; extreme drowsiness/cyanosis, cold sweat on forehead, flapping of alae nasi, impending paralysis of lungs.', '< Lying down, warmth, 4–8 PM; > sitting upright, eructation, expectoration.'],
            ['5. Lycopodium clavatum', 'Delayed Resolution (Right Lower Lobe)', 'Unresolved hepatization with FAN-LIKE MOTION OF ALAE NASI, furrowed brow, dyspnoea < 4–8 PM, thick grey/salty sputum, one foot hot and one cold, abdominal flatulence.', '< 4–8 PM, right side, warm room; > warm drinks, uncovering head.'],
          ],
        },
      },
    ],
  },
};
