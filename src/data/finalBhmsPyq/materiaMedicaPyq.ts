import type { FinalBhmsPyqQuestion } from './types';

const UNI = 'Dr. Bhimrao Ambedkar University, Agra';

export const MATERIA_MEDICA_PYQS: FinalBhmsPyqQuestion[] = [
  {
    id: 'fb-mm-2019-p1-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Write down a drug picture of Stannum metallicum.',
    keywords: [
      'Pure Tin (Sn)',
      'Extreme Weakness in Chest',
      'Crescendo–Decrescendo Pain',
      'Sweetish Mucopurulent Sputum',
      'Hollow Emptiness in Chest',
      'Tubercular Diathesis',
    ],
    answer: {
      definition:
        'Stannum metallicum is a deep-acting mineral homoeopathic polychrest prepared by trituration of pure metallic Tin (Sn), proved by Dr. Samuel Hahnemann and recorded in Materia Medica Pura and The Chronic Diseases.',
      introduction:
        'Stannum metallicum has a profound affinity for the respiratory tract, central and peripheral nervous system, and female pelvic organs. Its overarching theme is profound debility—especially weakness in the chest so marked that the patient can scarcely speak—and neuralgic pains that increase and decrease gradually like the sun.',
      classification: {
        summary: 'Source, Prover, Thermal State & Miasmatic Profile:',
        items: [
          'Kingdom / Source: Mineral kingdom (Pure Tin — Sn).',
          'Thermal Relation: Chilly patient (sensitive to cold drafts yet desires open air for dyspnoea).',
          'Miasmatic Background: Predominantly Psoric and Tubercular (Pseudo-psoric).',
          'Constitution: Weak, emaciated, anaemic, phthisical individuals with sunken eyes and progressive debility.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Guiding Keynotes & Characteristic Pain',
          bullets: [
            'Gradual Onset & Gradual Decline of Pain: Neuralgic headaches and facial/abdominal pains begin lightly, gradually rise to an agonizing peak, and as gradually decline ("crescendo–decrescendo" — compare Platina, Argentum met.).',
            'Extreme Chest Debility: Chest feels so hollow, empty, and weak that talking, reading aloud, singing, or laughing exhausts the patient completely; must drop into a chair when sitting down.',
            'Colic Relieved by Hard Pressure: Abdominal/worm colic relieved only by pressing abdomen firmly across a hard object or nurse’s shoulder (compare Colocynthis).',
          ],
        },
        {
          heading: '2. Mental & Respiratory Sphere (Core Seat of Action)',
          bullets: [
            'Mind: Anxious, sad, despondent, discouraged, weeping before menses; dreads seeing people; feels like crying yet weeping makes her worse.',
            'Cough & Expectoration: Deep, hollow, shattering, concussive cough in paroxysms of three; triggered by talking, laughing, singing, or lying on right side. Sputum is profuse, greenish-yellow, globular, offensive, with a characteristic SWEETISH (or salty/putrid) taste.',
            'Hectic Fever & Night Sweats: Profuse, debilitating, musty-smelling sweats in early morning (4–5 AM), chiefly on neck, chest, and forehead.',
          ],
        },
        {
          heading: '3. Female Organs, Modalities & Drug Relationships',
          bullets: [
            'Female: Uterine prolapse worse during stool—so weak she must drop into a chair; profuse yellow/transparent debilitating leucorrhoea with intense chest weakness.',
            'Modalities — Aggravation (<): Using the voice (talking, singing, reading), lying on right side, descending stairs (paradoxically worse going downstairs than upstairs — compare Borax), warm drinks.',
            'Modalities — Amelioration (>): Hard firm pressure, coughing up mucus (temporary relief), bending double.',
            'Drug Relationships: Complementary — Pulsatilla (follows and precedes well); Compare — Phosphorus, Tuberculinum, Kali carb., Sepia, Silicea.',
          ],
        },
      ],
      clinicalImportance: [
        'Indicated in chronic bronchitis, bronchiectasis, laryngeal phthisis/pulmonary tuberculosis (adjunct), periodic neuralgias, and severe uterine prolapse with profound debility.',
        'Differentiate from Phosphorus (burning heat, bright haemoptysis, craves cold drinks) and Pulsatilla (changeable, thirstless, better open air).',
      ],
      conclusion:
        'Extreme chest weakness from talking, sweetish greenish-yellow expectoration, and pains that wax and wane gradually form the unmistakable clinical triad of Stannum metallicum.',
    },
  },
  {
    id: 'fb-mm-2019-p2-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper II',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Describe the drug picture of Psorinum in detail.',
    keywords: [
      'King of Antipsorics',
      'Lack of Vital Reaction',
      'Extreme Chilliness',
      'Offensive Discharges',
      'Profuse Hunger Before Attack',
      'Filthy Greasy Skin',
    ],
    answer: {
      definition:
        'Psorinum is a deep-acting homoeopathic nosode prepared from the seropurulent fluid of a scabies vesicle, introduced by Dr. Constantine Hering and proved by Hering, Gross, and Stapf.',
      introduction:
        'Regarded as the "King of Antipsorics" (the chronic counterpart of Sulphur when Sulphur fails), Psorinum represents the deepest expression of the Psoric miasm: deficient vital reaction, extreme chilliness, intense offensiveness of every bodily secretion, and profound mental despair.',
      classification: {
        summary: 'Miasmatic & Constitutional Profile:',
        items: [
          'Source: Nosode (Scabies vesicle fluid — Psora).',
          'Thermal Relation: Extremely CHILLY — wears a fur cap, overcoat, or shawl even in the hottest summer (opposite of Sulphur).',
          'Constitution: Pale, delicate, sickly, dirty/unwashed-looking skin, foul body odour despite bathing; psoric and tubercular diathesis.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Guiding Keynotes',
          bullets: [
            'Lack of Vital Reaction: Well-selected remedies fail to act or give only fleeting relief in chronic convalescence after severe acute illnesses (typhoid, influenza, pneumonia).',
            'Universal Offensiveness: Sweat, stools, leucorrhoea, ear discharge, menstrual blood, and body odour smell horribly putrid—like carrion or rotten eggs.',
            'Unusually Well Before an Attack: Feels exceptionally energetic and well the day before a migraine, asthma, or epileptic seizure.',
          ],
        },
        {
          heading: '2. Mental, Skin & Gastrointestinal Particulars',
          bullets: [
            'Mind: Profound hopelessness and despair of recovery; believes he will fail in business or die; religious melancholy; anxious, fearful, full of forebodings; suicidal thoughts.',
            'Skin: Dirty, dingy, greasy, oily complexion; intolerable itching worse from warmth of bed—scratches until it bleeds raw; chronic eczema behind ears, scalp folds, bends of joints; eruptions disappear in summer and return every winter.',
            'Head & Asthma: Periodic sick headache preceded by dim vision/blindness and ravenous hunger (relieved by eating and wrapping head warmly). Asthma/dyspnoea paradoxically BETTER lying flat on the back with arms spread wide apart ("crucifix position").',
            'GIT: Dark brown, watery, horribly offensive (carrion-like) diarrhoea worse 1–4 AM; ravenous hunger in the middle of the night—must get up to eat.',
          ],
        },
        {
          heading: '3. Modalities & Relationships',
          bullets: [
            'Aggravation (<): Cold air, winter, drafts, change of weather, before thunderstorms, warmth of bed (for itching), fasting, suppressed eruptions.',
            'Amelioration (>): Warmth, warm clothing, eating, lying quietly on back with arms spread apart, profuse sweating.',
            'Relationships: Complementary to Sulphur and Tuberculinum; Inimical — none strictly, though avoid repeating too frequently in high potency; Compare — Sulphur (hot vs Psorinum chilly), Graphites, Mezereum, Hepar sulph.',
          ],
        },
      ],
      clinicalImportance: [
        'Pivotal intercurrent remedy to clear psoric blocks when well-chosen polychrests fail to hold.',
        'Indicated in chronic recurrent winter eczema, severe allergic asthma, periodic migraines, otorrhoea, and post-infectious debility.',
      ],
      conclusion:
        'Extreme chilliness, carrion-like offensiveness, despair of recovery, and lack of vital reaction make Psorinum indispensable in chronic constitutional prescribing.',
    },
  },
  {
    id: 'fb-mm-2018-p1-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper I',
    year: 2018,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'What is homoeopathic materia medica? Describe its scope and limitations.',
    keywords: [
      'Pure Drug Proving',
      'Organon Aph. 105–145',
      'Simillimum',
      'Curative vs Palliative Scope',
      'Surgical Limitations',
      'Maintaining Causes',
    ],
    answer: {
      definition:
        'Homoeopathic Materia Medica is the systematic, scientific record of the pure pathogenetic effects of medicinal substances obtained primarily through provings on healthy human beings of both sexes and varied ages, supplemented by toxicological observations and clinically verified symptoms.',
      introduction:
        'Founded by Dr. Samuel Hahnemann with Fragmenta de Viribus Medicamentorum Positivis (1805) and Materia Medica Pura (1811), Homoeopathic Materia Medica differs fundamentally from conventional pharmacology by recording holistic subjective, mental, general, and modal symptoms rather than isolated animal organ effects.',
      classification: {
        summary: 'Major Types of Homoeopathic Materia Medica:',
        items: [
          'Pure / Schema Materia Medica: Hahnemann’s Materia Medica Pura, T.F. Allen’s Encyclopaedia.',
          'Clinical & Keynote Materia Medica: Hering’s Guiding Symptoms, H.C. Allen’s Keynotes, Boericke’s Pocket Manual.',
          'Comparative & Lecture Style: E.A. Farrington’s Clinical Materia Medica, J.T. Kent’s Lectures on Homoeopathic Materia Medica.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Scope of Homoeopathic Materia Medica',
          bullets: [
            'Individualized Curative Prescribing: Enables matching the totality of mental, physical general, and particular symptoms with exact modalities (Similia Similibus Curentur).',
            'Acute & Chronic Miasmatic Disorders: Covers self-limiting acute illnesses as well as deep inherited/acquired chronic miasmatic diseases (Psora, Sycosis, Syphilis).',
            'Psychosomatic & Functional Affections: Corrects dynamic derangements early—before irreversible structural tissue destruction sets in.',
            'Preventive & Epidemic Application: Supports selection of Genus Epidemicus and constitutional susceptibility reduction.',
            'Safe Palliative Care: Offers gentle, non-toxic symptom relief in advanced/incurable conditions.',
            'Timeless Validity: Because healthy human physiology does not change, pure proving records remain permanently valid.',
          ],
        },
        {
          heading: '2. Limitations of Homoeopathic Materia Medica',
          bullets: [
            'Mechanical & Surgical Conditions: Cannot replace fracture reduction, surgical excision of mechanical obstructions, strangulated hernia repair, or foreign-body removal.',
            'Irreversible Structural Pathology: Cannot regenerate necrosed or destroyed organs (e.g., end-stage cirrhosis, destroyed islets in Type 1 DM) — limited to palliation.',
            'Deficiency & Maintaining Causes (Aph. 77): Severe nutritional deficiencies (iron, B12, PEM) or ongoing toxic/occupational exposure require direct nutritional/environmental correction.',
            'Life-Threatening Emergencies: Acute massive haemorrhage, respiratory arrest, severe dehydration shock (Plan C), and acute poisoning require urgent emergency life-support.',
            'Incomplete Provings & Unverified Additions: Certain minor/rare remedies have fragmentary provings or unverified clinical interpolations.',
          ],
        },
      ],
      clinicalImportance: [
        'Recognizing both the vast dynamic scope and honest clinical boundaries of Materia Medica ensures ethical patient safety, timely emergency referrals, and superior therapeutic outcomes.',
      ],
      conclusion:
        'Homoeopathic Materia Medica is an enduring clinical library of human drug-pathogenesis whose optimal power emerges when applied responsibly within the boundaries of natural law and clinical judgement.',
    },
  },
  {
    id: 'fb-mm-2017-p2-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper II',
    year: 2017,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Write the drug picture of Tuberculinum.',
    keywords: [
      'Tubercular Nosode',
      'Changeability of Symptoms',
      'Cosmopolitan / Desire to Travel',
      'Takes Cold Easily',
      'Emaciation Despite Good Appetite',
      'Fear of Dogs',
    ],
    answer: {
      definition:
        'Tuberculinum (Tuberculinum bovinum — Kent) is a deep-acting, broad-spectrum homoeopathic nosode prepared from a sterile tubercular abscess of bovine lung/gland tissue, introduced and popularized by Dr. Swan, Dr. Burnett (Bacillinum), and Dr. J.T. Kent.',
      introduction:
        'Representing the Tubercular (Pseudo-psoric — Psora + Syphilis) miasm, Tuberculinum is a premier constitutional and intercurrent remedy marked by restlessness, constant changeability, rapid emaciation despite eating well, and extreme susceptibility to catching colds.',
      classification: {
        summary: 'Constitutional & Miasmatic Identity:',
        items: [
          'Source: Nosode (Tubercular miasm).',
          'Constitution: Tall, slim, flat/narrow chest, long eyelashes, blue sclera, precocious active mind with weak physical stamina; family or personal history of TB, asthma, or recurrent adenoids.',
          'Thermal Relation: Ambithermal / Hot-blooded tendency — craves open cool air (wants windows wide open) yet takes cold from the slightest exposure.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Guiding Keynotes (The "Changeable, Restless" Remedy)',
          bullets: [
            'Ever-Changing Symptoms: Symptoms constantly shift from one organ to another—headache alternates with diarrhoea, skin eruptions with asthma; remedies help briefly and then stop working.',
            'Cosmopolitan Restlessness: Intense desire to travel, change jobs, change residences, or rearrange furniture; dissatisfied and easily bored.',
            'Takes Cold Easily Without Knowing How: Every slight breeze or change of weather precipitates tonsillitis, bronchitis, or coryza.',
            'Progressive Emaciation Despite Good Appetite: Loses flesh rapidly even while eating ravenously (compare Iodium, Natrum mur., Abrotanum).',
          ],
        },
        {
          heading: '2. Mental, Respiratory, GIT & Skin Sphere',
          bullets: [
            'Mind: Irritable, obstinate, destructive, headstrong children who bang their head, scream in sleep, curse, or break things; intense fear of animals, especially DOGS; fear of cats; averse to mental work.',
            'Respiratory: Hard, dry, hacking cough especially at night; recurrent pneumonia/bronchitis/asthma; drenching night sweats; craves cool moving air.',
            'GIT: Early morning (5 AM) painless watery diarrhoea driving patient out of bed (compare Sulphur, Aloe) with sweating and emaciation; strong craving for cold milk, smoked meat, bacon, fat, and sweets.',
            'Skin & Glands: Chronic ringworm (tinea), eczema itching intensely at night and better cold air; hard, knotted, enlarged cervical and mesenteric lymph nodes.',
          ],
        },
        {
          heading: '3. Modalities & Relationships',
          bullets: [
            'Aggravation (<): Damp cold weather, closed/warm room, before storms, standing, early morning, exertion.',
            'Amelioration (>): Cool open air, mountain breeze, pine forests, continuous motion, riding in cool wind.',
            'Relationships: Complementary to Calcarea phos., Pulsatilla, Phosphorus, Sulphur, Silicea. Caution: Use high potencies infrequently and avoid in advanced active destructive cavitary pulmonary TB (risk of severe aggravation).',
          ],
        },
      ],
      clinicalImportance: [
        'Invaluable intercurrent remedy in recurrent childhood respiratory infections, adenoid hypertrophy, bronchial asthma, chronic migraines, ringworm, and behavioural hyperactivity with tubercular diathesis.',
      ],
      conclusion:
        'Changeability, wanderlust, extreme vulnerability to colds, craving for cool air, and emaciation despite eating well define the clinical portrait of Tuberculinum.',
    },
  },
  {
    id: 'fb-mm-2016-p1-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper I',
    year: 2016,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Describe the complete pen picture of Glonoine in detail.',
    keywords: [
      'Nitroglycerinum',
      'Violent Upward Surging Congestion',
      'Sunstroke / Heatstroke',
      'Bursting Throbbing Headache',
      'Loses Way in Familiar Streets',
      'Worse Radiant Heat & Sun',
    ],
    answer: {
      definition:
        'Glonoine (Glonoinum — Nitroglycerine, C₃H₅(NO₃)₃) is a rapidly acting chemical homoeopathic remedy introduced and proved by Dr. Constantine Hering in 1848–1849.',
      introduction:
        'Glonoine acts with explosive suddenness on the vasomotor centres, cerebral circulation, and heart, producing violent upward waves of blood to the head and chest. It is the foremost homoeopathic remedy for sunstroke, congestive hypertensive headaches, and menopausal hot flushes.',
      classification: {
        summary: 'Source, Thermal & Clinical Profile:',
        items: [
          'Source: Chemical compound (Nitroglycerine).',
          'Constitution: Plethoric, florid, nervous, sanguine individuals prone to cerebral congestion and hypertension.',
          'Thermal Relation: Extremely HOT patient — intolerant of sun, radiant heat, fire, gaslight, or warm rooms.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Guiding Keynotes & Vasomotor Surge',
          bullets: [
            'Sudden Violent Congestion Upward: Surging waves of blood rush violently upward from the chest/heart to the head with visible throbbing of carotid arteries.',
            'Cannot Bear Heat Around Head: Worse from sun rays, open fire, ironing, stove heat, haircuts, or tight hats/collars.',
            'Sensation of Expansion: Head feels enormously large, bursting as if skull were too small for the brain.',
          ],
        },
        {
          heading: '2. Head, Mind, Cardiovascular & Female Symptoms',
          bullets: [
            'Headache (Signature Sphere): Violent bursting, hammering, pulsating headache synchronous with every heartbeat; rises and sets with the sun (compare Natrum mur., Sanguinaria). Every jar, step, or shaking head feels unbearable; holds head tightly with both hands; cannot lie down because pillow feels hot and throbbing worsens.',
            'Mind: Sudden confusion of locality — loses his way in well-known familiar streets; cannot remember where he lives; irritable, averse to talking.',
            'Heart & Circulation: Laborious palpitation with throbbing felt all over the body down to fingertips; full, hard, bounding pulse; fluttering in chest with radiating pain to arms (angina/hypertensive crisis adjunct).',
            'Female: Menopausal hot flushes surging to head with throbbing headache; cerebral congestion from suppressed menses.',
          ],
        },
        {
          heading: '3. Comparison with Belladonna & Modalities',
          table: {
            headers: ['Feature', 'Glonoine', 'Belladonna'],
            rows: [
              ['Head Covering & Position', 'Worse bending head backward, worse covering/wrapping head; wants head uncovered and elevated.', 'Better bending head backward and light covering; better sitting upright.'],
              ['Key Trigger', 'Direct sun heat, stove/radiant heat, suppressed menses, hypertensive surge.', 'Drafts/cold wind after haircut, acute inflammation, scarlet fever.'],
              ['Mental Confusion', 'Loses way in well-known streets; stunned congestion.', 'Furious delirium, biting, striking, visual hallucinations, dilated pupils.'],
            ],
          },
          bullets: [
            'Modalities: Aggravation (<) — Sun heat, radiant heat, jarring, stooping, lying down, tight collar, wine, 6 AM to noon. Amelioration (>) — Cool open air, cold applications to head, elevating head, uncovering.',
          ],
        },
      ],
      clinicalImportance: [
        'Primary remedy for sunstroke (insolation — alongside immediate cooling & hydration), congestive migraines, menopausal flushes, and acute hypertensive headaches (with mandatory BP monitoring).',
      ],
      conclusion:
        'Violent upward arterial surging, bursting pulsatile headaches worse from sun/radiant heat, and sudden spatial disorientation distinguish Glonoine unmistakably.',
    },
  },
  {
    id: 'fb-mm-2015-p1-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper I',
    year: 2015,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Describe Ruta g. in detail.',
    keywords: [
      'Rue (Rutaceae)',
      'Periosteum & Tendons',
      'Bruised Lame Soreness',
      'Eye Strain (Fine Work)',
      'Ganglion & Sprains',
      'Rectal Prolapse',
    ],
    answer: {
      definition:
        'Ruta graveolens (Garden Rue / Herb of Grace, Family: Rutaceae) is a classic vegetable homoeopathic polychrest proved by Dr. Samuel Hahnemann and published in Materia Medica Pura.',
      introduction:
        'Ruta exercises a specific elective affinity for fibrous tissues—periosteum, bone surfaces, cartilage, tendons, ligaments, flexor sheaths, and ocular ciliary muscles—making it a premier remedy for deep sprains, bone bruises, eye-strain headaches, and rectal prolapse.',
      classification: {
        summary: 'Source, Affinity & Thermal Profile:',
        items: [
          'Botanical Source: Fresh whole plant of Ruta graveolens (Family: Rutaceae).',
          'Seat of Action: Periosteum, tendons, ligaments, wrists/ankles, eyes (ciliary muscle), and rectum.',
          'Thermal Relation: Chilly patient (worse cold, damp, wet weather).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Guiding Keynotes & Musculoskeletal Sphere',
          bullets: [
            'Bruised, Lame Soreness All Over: Every part lain upon feels sore and bruised as if beaten (compare Arnica — soft tissues; Ruta — periosteum & tendons), causing constant restlessness to shift position.',
            'Injuries to Periosteum & Tendons: Blows on shin/tibia, wrist/ankle sprains, torn ligaments, tennis elbow, ganglion cysts on wrists, and hard periosteal nodules after bone trauma (follows Arnica well).',
            'Lameness & Contracted Tendons: Thighs give way on rising from a chair; hamstrings feel shortened; aching in back better lying on back and firm pressure.',
          ],
        },
        {
          heading: '2. Eyes (Ocular Asthenopia) & Rectum',
          bullets: [
            'Eyes: Eyestrain followed by headache from reading fine print, sewing, tailoring, watchmaking, or prolonged screen work; eyes feel hot, red, burning like balls of fire, aching deeply inside orbits; blurred vision.',
            'Rectum: Prolapse of rectum immediately on attempting stool (even soft stool), after confinement, or from slightest stooping; severe tearing/stitching pains in rectum when sitting; constipation alternating with mucous frothy stools.',
          ],
        },
        {
          heading: '3. Modalities & Drug Comparisons',
          bullets: [
            'Aggravation (<): Cold wet weather, lying on painful part, sitting, over-exertion of eyes or tendons, stooping.',
            'Amelioration (>): Gentle motion (like Rhus tox.), warmth, rubbing, lying on back (for backache).',
            'Compare: Arnica (muscle/capillary bruise), Symphytum (non-union of bone fracture & blunt eyeball blow), Rhus tox. (ligament strain better continued motion), Euphrasia/Natrum mur. (eyestrain).',
          ],
        },
      ],
      clinicalImportance: [
        'Widely prescribed clinically for wrist/ankle sprains, plantar fasciitis, ganglion cysts, post-fracture periosteal tenderness, computer vision syndrome (eyestrain), and haemorrhoids/rectal prolapse.',
      ],
      conclusion:
        'Whenever trauma or overuse strikes periosteum, tendons, flexor sheaths, or overworked ciliary muscles with bruised soreness worse cold/damp, Ruta graveolens is the leading remedy.',
    },
  },
  {
    id: 'fb-mm-2012-p1-q1',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper I',
    year: 2012,
    questionNumber: 'Q.1',
    marks: 20,
    university: UNI,
    question: 'Write down the pen picture of Kali carbonicum OR Cimicifuga.',
    keywords: [
      'Kali Carb: 2–4 AM Aggravation',
      'Bag-Like Swelling Upper Eyelids',
      'Sharp Stitching Pains',
      'Sweat, Backache & Weakness',
      'Cimicifuga: Muscular & Uterine',
      'Gloomy Black Cloud Mentality',
    ],
    answer: {
      definition:
        'Kali carbonicum (Potassium Carbonate, K₂CO₃) is a deep-acting mineral antipsoric polychrest proved by Hahnemann, while Cimicifuga racemosa (Actaea racemosa — Black Cohosh, Family: Ranunculaceae) is a premier neuromuscular and uterine vegetable remedy.',
      introduction:
        'Both remedies are major Final BHMS examination staples; below is the complete pen picture of Kali carbonicum (primary choice) along with the high-yield clinical sketch of Cimicifuga racemosa so both OR options are thoroughly mastered.',
      mainExplanation: [
        {
          heading: 'Option A: Complete Pen Picture of Kali carbonicum',
          bullets: [
            'Constitution & Thermal State: Fair, fat, flabby, pale, lax-fibred, elderly or postpartum patients with dropsical tendency; EXTREMELY CHILLY—sensitive to every draft and cold air; tri-miasmatic (chiefly Psoric/Sycotic).',
            'Three Great Keynotes (Sweat, Backache, Weakness): Profuse easy sweating, intense aching weakness in the lumbar back ("feels as if back would break, must sit down"), and profound debility—especially after childbirth or miscarriage.',
            'Signature Physical Signs: (1) Bag-like oedematous swelling between upper eyelids and eyebrows (compare Apis — lower lids); (2) Sharp, stitching, darting pains occurring independently of motion (especially lower right chest — compare Bryonia, worse motion); (3) Characteristic 2:00–4:00 AM aggravation of asthma, cough, and chest pains.',
            'Mind: Rigid, conservative, dutiful, irritable, overly sensitive to touch (starts violently when feet/soles are touched), fears being alone, fears ghosts/disease; anxiety felt in the stomach.',
            'Respiratory & GIT: Bronchial asthma worse 2–4 AM, relieved only by sitting upright leaning forward with elbows on knees; lower right-sided pneumonia/pleurisy; everything eaten seems to turn into gas; fullness and stitching in epigastrium.',
            'Modalities: Aggravation (<) — 2–4 AM, cold air/drafts, lying on left/painful side, touch, coition, after labour. Amelioration (>) — Warmth, sitting upright leaning forward, daytime.',
          ],
        },
        {
          heading: 'Option B: High-Yield Pen Picture of Cimicifuga racemosa (Actaea racemosa)',
          bullets: [
            'Sphere of Action: Cerebrospinal nervous system, muscular bellies (myalgia), and female reproductive organs (ovaries, uterus).',
            'Mind: Sensation as if a heavy dark/black cloud has settled over her head; intense fear of going insane; incessant loquacity jumping from subject to subject; postpartum/menopausal depression.',
            'Female & Obstetric Keynote: "The more profuse the menstrual flow, the greater the pain"; severe dysmenorrhoea with electric-shock pains darting from hip to hip across pelvis; false labour pains and rigid os uteri; infra-mammary pain (left side).',
            'Musculoskeletal & Head: Sore, bruised aching in fleshy bellies of large muscles (neck stiffness, torticollis, rheumatism); headache shooting upward from occiput to vertex ("top of head feels as if it would fly off").',
            'Modalities: Worse during menses, cold damp weather, night; Better warmth, eating, open air.',
          ],
        },
      ],
      clinicalImportance: [
        'Kali carbonicum is a mainstay in chronic bronchial asthma (3 AM), right lower-lobe pneumonia, postpartum lumbar weakness, and congestive cardiac oedema.',
        'Cimicifuga is invaluable in spasmodic dysmenorrhoea, menopausal depression, cervical spondylosis/torticollis, and chorea.',
      ],
      conclusion:
        'Remember Kali carb. by its 2–4 AM aggravation, upper-eyelid bags, independent stitching pains, and backache-sweat-weakness triad; remember Cimicifuga by its dark mental cloud, darting pelvic pains proportional to flow, and belly-of-muscle soreness.',
    },
  },
  {
    id: 'fb-mm-2010-p2-q3',
    subjectId: 'materia_medica',
    subjectName: 'Homoeopathic Materia Medica',
    paper: 'Paper II',
    year: 2010,
    questionNumber: 'Q.3',
    marks: 20,
    university: UNI,
    question: 'Write a pen picture of Pyrogenium.',
    keywords: [
      'Septic Nosode',
      'Pulse–Temperature Discrepancy',
      'Bed Feels Too Hard',
      'Horribly Offensive Discharges',
      'Puerperal & Typhoid Sepsis',
      'Chilly Restlessness',
    ],
    answer: {
      definition:
        'Pyrogenium (Artificial Sepsin) is a potent homoeopathic nosode prepared from decomposed lean beef allowed to stand in water and sunlight for two weeks, then potentized; introduced by Dr. John Drysdale (1880) and popularized clinically by Dr. J.C. Burnett and Dr. H.C. Allen.',
      introduction:
        'Pyrogenium is the supreme homoeopathic remedy for septic, pyaemic, and toxaemic states (puerperal sepsis, typhoid, septic abscesses, gangrene, septic peritonitis) whenever blood-poisoning produces profound prostration combined with paradoxical restlessness and vital discord.',
      classification: {
        summary: 'Source, Thermal & Clinical Identity:',
        items: [
          'Source: Nosode (Septic animal decomposition product).',
          'Miasmatic Affinity: Deep Syphilitic–Psoric destructive/septic states.',
          'Thermal Relation: Chilly patient — chill begins in the back between scapulae; wants warm drinks and warm coverings.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Four Unmistakable Guiding Keynotes (H.C. Allen)',
          bullets: [
            'Pulse–Temperature Discrepancy (Classic Keynote): Pulse is abnormally rapid (140–170/min) out of all proportion to a low/moderate temperature, OR high fever (104–106°F) with an abnormally slow pulse (compare Baptisia, Digitalis).',
            'Bed Feels Hard + Restlessness: Bruised soreness all over body—bed feels hard (like Arnica) AND patient must constantly toss and turn for momentary relief (like Rhus tox.).',
            'Horrible Offensiveness: Breath, sweat, lochia, stools, menstrual blood, and abscess discharges smell intolerably putrid/carrion-like.',
            'Tongue: Large, flabby, clean, smooth, fiery-red as if varnished (or dry, cracked, brown streak down centre).',
          ],
        },
        {
          heading: '2. Mind, Fever, Heart & Obstetric Symptoms',
          bullets: [
            'Mind: Loquacious delirium—feels crowded with arms and legs, feels as if one person lies on one side of bed and another on the other (compare Baptisia, Petroleum); restless anxiety.',
            'Fever: Septic hectic fever with violent shaking chills starting between the shoulder blades; hot profuse foul sweats that do NOT bring down the temperature.',
            'Heart & Circulation: Sensation as if heart were enlarged, full, and pumping in cold water; audible throbbing in ears preventing sleep; septic myocarditis/endocarditis.',
            'Obstetrics & Surgery: Puerperal sepsis after retained placenta or septic abortion; lochia thin, acrid, brown, horribly fetid or suddenly suppressed; chronic dissecting abscesses and non-healing septic wounds.',
          ],
        },
        {
          heading: '3. Differentiation Table & Modalities',
          table: {
            headers: ['Feature', 'Pyrogenium', 'Arnica montana', 'Baptisia tinctoria'],
            rows: [
              ['Core State', 'Septicaemia / Pyaemia', 'Traumatic shock / bruising', 'Rapid typhoid-like toxaemia'],
              ['Pulse vs Temp', 'Marked discrepancy (pulse out of proportion)', 'Full/weak with cold extremities', 'Soft compressible pulse'],
              ['Mental Picture', 'Loquacious, crowded limbs, restless', 'Says "nothing is wrong", fears touch', 'Besotted stupor, falls asleep mid-sentence, feels scattered'],
            ],
          },
          bullets: [
            'Modalities: Aggravation (<) — Cold, damp, sitting up, moving eyes. Amelioration (>) — Heat, hot bath, warm drinks, constant turning/motion.',
          ],
        },
      ],
      clinicalImportance: [
        'In modern clinical medicine, suspected septicaemia or puerperal sepsis is a life-threatening emergency requiring urgent hospital blood cultures, IV fluids, and antimicrobials; Pyrogenium is studied for deep septic symptomatology and supportive homoeopathic care.',
      ],
      conclusion:
        'Pulse–temperature discordance, Arnica-like bruised soreness paired with Rhus-like restlessness, varnished red tongue, and carrion-like sepsis define Pyrogenium.',
    },
  },
];
