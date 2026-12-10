import type { ThirdBhmsOrganonPyqQuestion } from './types';
import {
  ANS_DIET_AND_REGIMEN,
  ANS_INDIVIDUALIZATION,
  ANS_LOGIC_HOMOEOPATHY,
  ANS_SECOND_PRESCRIPTION_KENT,
  SN_ANIMAL_MAGNETISM_MESMERISM,
  SN_IDIOSYNCRASY,
} from './coreAnswers';

export const ORGANON_2012_TO_2010: ThirdBhmsOrganonPyqQuestion[] = [
  // =========================================================================
  // 2012 — Code P-261 | Third Prof. Examination, Dec. 2012
  // =========================================================================
  {
    id: 'org-2012-q1',
    year: 2012,
    paperKey: '2012-P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    paperCode: 'P-261',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '10+10=20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'What is individualisation? Why is it necessary for the selection of suitable homoeopathic medicine for a diseased person. Explain in detail.',
    keywords: ['Individualization', 'PQRS Symptoms', 'Drug Individuality', '§5', '§82', '§118–§119', '§153'],
    answer: ANS_INDIVIDUALIZATION,
  },
  {
    id: 'org-2012-q2',
    year: 2012,
    paperKey: '2012-P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    paperCode: 'P-261',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '10+10=20',
    topicId: 'mental-local-onesided',
    topicName: 'Mental, Local & One-Sided Diseases',
    question: 'What do you mean by local disease. Discuss the scope of Homoeopathy in case of local disease. Explain it with suitable examples.',
    keywords: ['Local Diseases', 'Surgical vs Dynamic Local Maladies', 'External Application Ban', '§185–§203'],
    answer: {
      definitionAndIntro:
        'In **§185** of the *Organon of Medicine*, Hahnemann defines **Local Diseases (Local Maladies)** as **changes and ailments that appear predominantly on the external parts of the body** (skin eruptions, ulcers, warts, fistulae, tumours, inflamed glands). Contrary to the older allopathic view that such lesions are strictly isolated to one part, Hahnemann proved that **every non-mechanical local disease is an external manifestation of an internal dynamic derangement of the entire Vital Force (§187–§190)**.',
      detailedExplanation: [
        {
          heading: '1. Hahnemann’s Twofold Classification of Local Diseases (§186–§188)',
          bullets: [
            '**A. Local Diseases from External Mechanical Violence (§186)**: Caused by trauma, burns, fractures, dislocations, lacerations, foreign bodies, or bleeding arteries. **Scope**: Require **mechanical/surgical aid** (*setting fractures, suturing, ligating, removing foreign bodies*) combined with **internal homoeopathic remedies** (*Arnica*, *Hypericum*, *Calendula*, *Symphytum*, *Staphysagria*) to heal shock, inflammation, and tissue trauma.',
            '**B. True Dynamic Local Diseases (Internal Origin, §187–§193)**: Arise **without significant external injury** (or out of proportion to trivial injury) from an **internal chronic miasm** (Psora, Sycosis, Syphilis) or acute dynamic derangement. Examples: chronic eczema, varicose/trophic ulcers, sycotic fig-warts (*condylomata*), syphilitic chancre, nasal polyps, chalazion, lipomas, fistula-in-ano.',
          ],
        },
        {
          heading: '2. Scope & Principles of Homoeopathic Treatment in Local Diseases (§189–§203)',
          bullets: [
            '**Internal Treatment Alone Cures Both Internal & Local (§190–§193)**: Because the external lesion is sustained by the sick whole organism (**§189**), administering the **exact internal homoeopathic simillimum** (based on the **combined totality of local lesion + constitutional/mental symptoms, §192**) removes the internal derangement and causes the local lesion to heal naturally and permanently (**§193**).',
            '**Strict Prohibition of External Topical Suppression (§194–§203)**: Applying caustic ointments, steroid creams, cautery, or surgical excision to a dynamic local lesion **never cures the internal miasm**; instead it destroys the Vital Force’s protective **vicarious safety valve (§201)**, driving the chronic miasm inward into vital organs (brain, lungs, heart) and robbing the physician of the **visible guide to cure (§198–§200)**.',
            '**Scope Across Clinical Stages**:\n- **Full Curative Scope**: Functional & reversible dynamic local lesions (warts — *Thuja/Causticum*; chalazion — *Staphysagria*; chronic eczema — *Graphites/Sulphur*; early piles/fissures — *Aesculus/Ratanhia/Nitric acid*; nasal polyps — *Teucrium/Calcarea carb.*).\n- **Adjunctive Scope**: Mechanical trauma, operable emergencies, and advanced irreversible necrotic/malignant masses where surgery is mandatory, supported by pre-/post-operative homoeopathy.',
          ],
        },
      ],
      tables: [
        {
          caption: 'Comparison of Mechanical Local Injuries vs Dynamic Local Diseases (§186–§203)',
          headers: ['Feature', 'Mechanical Local Disease (§186)', 'Dynamic Local Disease (§187–§203)'],
          rows: [
            ['**Cause**', 'External physical/mechanical violence', 'Internal derangement of Vital Force / chronic miasm'],
            ['**Primary Treatment**', 'Mechanical / Surgical aid + Internal homoeopathy', '**Internal homoeopathic / antimiasmatic medicine alone**'],
            ['**Topical Application**', 'Gentle wound dressing (*Calendula*, sterile care)', '**Strictly prohibited** (§194–§203; causes suppression)'],
            ['**Examples**', 'Fractures, dislocations, incised wounds, foreign bodies', 'Eczema, warts, chancre, chronic ulcers, polyps, chalazion'],
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§185–§186', theme: 'Definition & Surgical Boundary', essence: 'Defines local maladies and separates mechanical surgical injuries from dynamic local illnesses.' },
        { aphorism: '§187–§193', theme: 'Internal Origin & Internal Cure', essence: 'No true external disease can arise without internal vital derangement; internal simillimum cures both.' },
        { aphorism: '§194–§203', theme: 'Ban on External Suppression', essence: 'Forbids topical destruction of local lesions because it drives internal miasms deeper and hides curative progress.' },
      ],
      examplesAndClinicalSignificance: [
        'Curing recurrent **styes/chalazia** internally with *Staphysagria* or *Pulsatilla* eliminates the constitutional tendency, whereas repeated surgical incision without internal treatment leads to recurrence.',
        'Curing **sycotic warts** internally with *Thuja* or *Causticum* leaves smooth skin with improved overall vitality, whereas burning them off chemically risks asthma or rheumatic metastasis.',
      ],
      conclusion:
        'Hahnemann’s **§185–§203** establish a clear, holistic scope: **surgery for mechanical necessity (§186), internal constitutional Homoeopathy for dynamic local maladies (§190–§193), and zero topical suppression (§194–§203)**.',
    },
  },
  {
    id: 'org-2012-q3',
    year: 2012,
    paperKey: '2012-P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    paperCode: 'P-261',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '15+5=20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'Explain the deductive and Inductive logic in detail with suitable example. To which logic homoeopathy belongs.',
    keywords: ['Inductive Logic', 'Deductive Logic', 'Francis Bacon', 'Aristotle', 'Stuart Close'],
    answer: ANS_LOGIC_HOMOEOPATHY,
  },
  {
    id: 'org-2012-q4',
    year: 2012,
    paperKey: '2012-P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    paperCode: 'P-261',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '10+10=20',
    topicId: 'case-taking-evaluation',
    topicName: 'Case Taking, Evaluation & Prophylaxis',
    question: 'What do you mean by totality of symptom. Write various guidelines mentioned in organon of medicine for totality of symptom.',
    keywords: ['Totality of Symptoms', 'Organon Guidelines', 'PQRS', 'Case Taking', '§6–§8', '§15–§18', '§153'],
    answer: {
      definitionAndIntro:
        'In **§7** of the *Organon of Medicine*, Hahnemann defines the **Totality of Symptoms** as the **"outwardly reflected picture of the internal essence of the disease, that is, of the affection of the vital force"**—constituting the **sole means** whereby the disease makes known what curative remedy it requires. As **Stuart Close** clarified, it is **not a mere numerical sum** of symptoms, but a **logical, synthesized, organic whole** representing the unique sick individual.',
      detailedExplanation: [
        {
          heading: 'Organon Guidelines for Constructing & Using the Totality of Symptoms',
          bullets: [
            '**1. Remove Exciting / Maintaining Cause First (§7 Footnote)**: Before prescribing on symptoms, remove obvious external causes (*causa occasionalis*)—e.g., foreign body in the cornea, poison in stomach, damp unhealthy dwelling, or dietary toxin.',
            '**2. Unprejudiced Sensory Observation (§6)**: Gather all **subjective symptoms** (felt by the patient) and **objective signs** (observed by physician and attendants) without theoretical distortion.',
            '**3. Include Causation, Constitution & Background (§5)**: Integrate the probable exciting cause (acute), fundamental chronic miasm (chronic), physical constitution, moral/intellectual character, occupation, habits, social relations, age, and sexual function.',
            '**4. Meticulous Case-Taking Protocol (§83–§104)**: Let the patient narrate freely (§84), write each symptom on a fresh line (§85), complete Location–Sensation–Modality–Concomitant without leading questions (§86–§89), record objective findings (§90), and take multiple cases for epidemic totality (§100–§102).',
            '**5. Prioritize Characteristic / PQRS Symptoms (§153)**: Keep chiefly and almost solely in view the **striking, singular, uncommon, and peculiar symptoms**, giving little weight to common diagnostic symptoms unless sharply qualified.',
            '**6. Give Supreme Value to Mental & Disposition State (§211–§213)**: Alterations in mind and disposition often decisively determine the simillimum.',
            '**7. Combine Local & General Symptoms (§192)**: In local diseases, unite the local lesion with all concomitant general and historical symptoms into one complete totality.',
            '**8. Sole Guide to Remedy Selection & Proof of Cure (§8, §17–§18)**: The totality is the **sole indication** for choosing the medicine (§18); extinguishing the entire totality automatically annihilates the internal vital derangement and restores complete health (§8, §17).',
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§5–§6', theme: 'Background & Pure Observation', essence: 'Includes constitution, causation, and unprejudiced observation of body-mind phenomena.' },
        { aphorism: '§7–§8', theme: 'Definition & Eradication', essence: 'Totality reflects internal vital derangement; its removal restores health completely.' },
        { aphorism: '§17–§18', theme: 'Sole Therapeutic Guide', essence: 'Extinguishing totality is cure; totality is the sole guide to choosing the simillimum.' },
        { aphorism: '§153 & §211', theme: 'Evaluation Within Totality', essence: 'PQRS characteristics and mental state form the defining core of the totality.' },
      ],
      examplesAndClinicalSignificance: [
        'Two typhoid patients share fever, coated tongue, and malaise (**common symptoms**), but one shows *besotted red face, putrid breath, feeling body scattered in pieces* (**Baptisia** totality) while the other shows *great prostration, restlessness after midnight, burning better warm sips* (**Arsenicum** totality).',
      ],
      conclusion:
        'Following Hahnemann’s guidelines across **§5–§18, §83–§104, §153, and §211** turns raw clinical notes into a living, individualized **Totality of Symptoms**—the infallible compass of homoeopathic prescribing.',
    },
  },
  {
    id: 'org-2012-q5',
    year: 2012,
    paperKey: '2012-P-261',
    examSession: 'December – 2012',
    examType: 'Third Prof. Examination',
    paperCode: 'P-261',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '5+5+5+5=20',
    topicId: 'miasms-chronic-disease',
    topicName: 'Miasms, Chronic & Intermittent Diseases',
    question: 'Write short notes on :',
    subQuestions: [
      '(a) Miasm',
      '(b) Mesmerism',
      '(c) One sided disease',
      '(d) Idiosyncrasy or Aude Sapere',
    ],
    keywords: ['Miasm', 'Mesmerism', 'One-Sided Disease', 'Idiosyncrasy', 'Aude Sapere', '§78–§81', '§117', '§172–§184', '§288–§289'],
    answer: {
      definitionAndIntro:
        'Short notes covering **Miasm (§78–§81)**, **Mesmerism (§288–§289)**, **One-Sided Disease (§172–§184)**, and **both options of (d): Idiosyncrasy (§117) and *Aude Sapere***.',
      subAnswers: [
        {
          label: '(a)',
          title: 'Miasm (§73, §78–§81)',
          marks: '5',
          definitionAndIntro:
            '**Miasm** (Greek *miasma* = taint/pollution) is Hahnemann’s term for a **dynamic, infectious, disease-producing principle** that deranges the Vital Force.',
          principlesAndPoints: [
            '**Acute Miasms (§73)**: Self-limiting acute contagions (fixed: smallpox, measles, scarlet fever; recurring: cholera, influenza).',
            '**Chronic Miasms (§78–§81)**: Deep dynamic taints the unaided Vital Force cannot eradicate—**Psora** (functional/deficiency/itch; 7/8ths of chronic disease), **Sycosis** (infiltration/warts/overgrowth), and **Syphilis** (ulceration/destruction/night <).',
            '**Clinical Utility (§82, §204–§209)**: Explains chronic relapses and guides deep constitutional antimiasmatic therapy.',
          ],
          relevantAphorisms: [
            { aphorism: '§78–§81', theme: 'Three Chronic Miasms', essence: 'Identifies Psora, Sycosis, and Syphilis as the true fundamental causes of chronic diseases.' },
          ],
        },
        { ...SN_ANIMAL_MAGNETISM_MESMERISM, label: '(b)', title: 'Mesmerism (§288–§289)' },
        {
          label: '(c)',
          title: 'One-Sided Disease (§172–§184)',
          marks: '5',
          definitionAndIntro:
            '**One-Sided (Partial) Diseases (§172–§184)** display only **one or two prominent symptoms**, obscuring the rest of the internal derangement.',
          principlesAndPoints: [
            '**Two Divisions (§174)**: **Internal** (physical like chronic migraine, or mental §210) and **External/Local** (ulcers, warts, skin eruptions §185).',
            '**Reality (§175)**: Not truly one-sided in nature; often reflects **physician’s incomplete observation** or overshadowing by one intense symptom.',
            '**Management (§177–§184)**: Prescribe best-matched remedy on available symptoms → observe unveiled **accessory symptoms (§180–§181)** → construct fuller totality → prescribe next exact simillimum.',
          ],
          relevantAphorisms: [
            { aphorism: '§172–§184', theme: 'One-Sided Diseases', essence: 'Explains classification, observational pitfalls, and staged curative management.' },
          ],
        },
        { ...SN_IDIOSYNCRASY, label: '(d) Option 1' },
        {
          label: '(d) Option 2',
          title: 'Aude Sapere ("Dare to Be Wise")',
          marks: '5',
          definitionAndIntro:
            '***Aude Sapere*** (Latin: **"Dare to be wise"** or *"Have the courage to use your own understanding"*), originally coined by the Roman poet **Horace** (*Epistles*) and popularized by philosopher **Immanuel Kant** as the motto of the Enlightenment, was adopted by **Dr. Samuel Hahnemann** as the official motto on the title page of the ***Organon of Medicine*** starting from the **2nd Edition (1819)** onwards (2nd through 6th Editions).',
          principlesAndPoints: [
            '**Why Hahnemann Chose It**: Replaced Gellert’s poem (used in the 1st Edition, 1810) to challenge physicians to **break free from blind dogma, orthodox authority, and speculative polypharmacy**, and instead **think independently and verify Homoeopathy through pure experiment**.',
            '**Relation to Organon Philosophy**: Directly mirrors the **unprejudiced observer (§6)**, experimental human **drug proving (§105–§145)**, and **inductive scientific courage**.',
            '**Enduring Message for Students**: Never accept medical claims passively—observe faithfully, test honestly, and follow natural law courageously.',
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 2011 — Code R-676 | Third Prof. Examination, December, 2011
  // =========================================================================
  {
    id: 'org-2011-q1',
    year: 2011,
    paperKey: '2011-R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    paperCode: 'R-676',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'history-diet-accessory',
    topicName: 'History, Diet & Accessory Therapeutics',
    question: 'Master Hahnemann regarding Diet and Regimen in Acute and chronic diseases ? What Instructions ? According to Aphorism.',
    keywords: ['Diet and Regimen', 'Acute Diseases', 'Chronic Diseases', '§259–§263'],
    answer: ANS_DIET_AND_REGIMEN,
  },
  {
    id: 'org-2011-q2',
    year: 2011,
    paperKey: '2011-R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    paperCode: 'R-676',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'second-prescription-prognosis',
    topicName: "Second Prescription & Kent's Prognosis",
    question: "Is Hering's Law of cure ? The real way of perfect treatment, why and How ?",
    keywords: ["Hering's Law of Cure", 'Direction of Cure', 'Within Outwards', 'Above Downwards', 'Reverse Order', 'Prognosis'],
    answer: {
      definitionAndIntro:
        '**Hering’s Law of Direction of Cure**, formulated by **Dr. Constantine Hering** (1800–1880, *"Father of American Homoeopathy"*), states that **true, permanent homoeopathic cure always progresses in a definite natural direction**:\n1. **From Above Downwards**,\n2. **From Within Outwards**,\n3. **From More Important (Vital) Organs to Less Important Organs**, and\n4. **In the Reverse Order of the Appearance of Symptoms** (last symptoms to appear disappear first).',
      detailedExplanation: [
        {
          heading: '1. Detailed Explanation of the Four Directions of Cure',
          bullets: [
            '**1. From Within Outwards (Centre to Circumference)**: Cure begins in the innermost dynamic plane—**mind, emotions, sleep, and general well-being (§253)**—and moves outward toward peripheral tissues (skin, mucous membranes, extremities). *Example*: Mental depression and chest oppression clear first, followed briefly by an old skin rash reappearing on the limbs before fading completely.',
            '**2. From Above Downwards**: Symptoms recede anatomically from head/upper trunk downward toward hands and feet. *Example*: In rheumatic fever or eczema, clearing progresses from shoulders/elbows down to wrists/ankles—never ascending from joints to heart.',
            '**3. From More Important (Vital) Organs to Less Important Organs**: Disease retreats from life-sustaining structures (brain, heart, lungs, kidneys) to less vital peripheral structures (joints, skin, mucous surfaces). *Example*: Asthma or cardiac pericarditis resolves while minor joint stiffness or skin eruption briefly surfaces.',
            '**4. In Reverse Order of Appearance (Last In, First Out)**: Most recent symptoms disappear first, while older, previously suppressed symptoms may transiently reappear (**Kent’s 11th Observation**) before vanishing permanently—confirming deep chronological unwinding of the chronic miasm.',
          ],
        },
        {
          heading: '2. Why & How Is Hering’s Law the Real Way of Perfect Treatment?',
          bullets: [
            '**Distinguishes True Cure from Dangerous Suppression**: If eczema disappears under steroid cream or a wrong remedy and **asthma or depression ensues**, movement is **from outside inwards** (reversing Hering’s Law = **Suppression / Kent’s 12th Obs.**). Only movement **along Hering’s Law** guarantees genuine, permanent healing (**§2**).',
            '**Guides Clinical Follow-up & Second Prescription**: Prevents panic when an old rash or discharge briefly returns during constitutional cure—the physician recognizes **healthy centrifugal healing** and waits with placebo (**§245**).',
            '**Validates Holistic Mind-Body Hierarchy**: Confirms Kent’s and Hahnemann’s teaching (**§253**) that inner mental calm and vitality must improve first—not merely laboratory numbers or external spots.',
          ],
        },
      ],
      tables: [
        {
          caption: 'True Cure (Hering’s Law) vs Suppression (Reverse Direction)',
          headers: ['Criterion', 'True Cure (Follows Hering’s Law)', 'Suppression (Violates Hering’s Law)'],
          rows: [
            ['**Direction**', 'Within → Outwards; Centre → Periphery', 'Outside → Inwards; Skin → Vital Organs'],
            ['**Organ Priority**', 'Heart/Lungs/Mind → Joints/Skin', 'Skin/Joints → Heart/Lungs/Mind'],
            ['**Chronology**', 'Recent symptoms vanish first; old ones briefly resurface', 'Surface symptom vanishes; deeper new illness appears'],
            ['**Patient’s General State (§253)**', 'Mentally calmer, stronger, better sleep & energy', 'Irritable, fatigued, progressively declining vitality'],
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§2', theme: 'Permanent Restoration of Health', essence: 'True cure is permanent annihilation of disease, verified by Hering’s directional law.' },
        { aphorism: '§201–§203', theme: 'Danger of Inward Suppression', essence: 'Suppressing external local symptoms forces internal chronic miasms onto vital organs.' },
        { aphorism: '§253', theme: 'Earliest Inner Sign of Cure', essence: 'Improvement begins inwardly in the state of mind and general disposition.' },
      ],
      examplesAndClinicalSignificance: [
        'In a patient with childhood eczema → teenage allergic rhinitis → adult bronchial asthma, constitutional *Sulphur* or *Graphites* first clears the **asthma**, transiently revives nasal catarrh, briefly shows a mild rash on the forearms, and finally leaves the patient completely healthy.',
      ],
      conclusion:
        '**Hering’s Law of Cure** is indeed the **real, objective touchstone of perfect treatment**—proving clinically that the Vital Force is unwinding disease from the centre outward toward lasting, complete health.',
    },
  },
  {
    id: 'org-2011-q3',
    year: 2011,
    paperKey: '2011-R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    paperCode: 'R-676',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: '"We treat the patient not the disease" But still we do the study of practice of medicine. Why ? Explain.',
    keywords: ['Treat the Patient Not Disease', 'Practice of Medicine', 'Clinical Diagnosis', 'Prognosis', '§3', '§5', '§153'],
    answer: {
      definitionAndIntro:
        '**"We treat the patient, not the disease"** is a classic homoeopathic maxim rooted in **§1, §82, and §153**—meaning remedies are selected on the **individualized totality of the sick person**, not mechanically on a diagnostic disease label. Yet a thorough mastery of **Practice of Medicine (Clinical Medicine, Pathology & Diagnosis)** is **absolutely indispensable** for every homoeopathic physician (**§3**).',
      detailedExplanation: [
        {
          heading: 'Why Study of Practice of Medicine Is Essential in Homoeopathy',
          bullets: [
            '**1. Distinguishing Common (Pathognomonic) vs Characteristic (PQRS) Symptoms (§153)**: Without knowing the textbook clinical picture of *typhoid, pneumonia, appendicitis, or rheumatoid arthritis*, a physician **cannot separate common disease symptoms from uncommon, peculiar patient symptoms (§153)**. For example, *burning pain* is common in gastritis, but *burning relieved by warm drinks* is characteristic of *Arsenicum*.',
            '**2. Accurate Clinical & Differential Diagnosis (§3)**: Hahnemann demands *"knowledge of disease"* (**§3**) first. Recognizing whether a headache is migraine, meningitis, hypertension, or brain tumour protects patient safety.',
            '**3. Determining Scope, Limitations & Surgical / Emergency Referral (§186)**: Practice of Medicine defines when homoeopathy is **curative**, when **palliative**, and when **emergency surgical or life-support intervention** (acute appendicitis, ectopic pregnancy, diabetic ketoacidosis, myocardial infarction) is urgently required.',
            '**4. Assessing Prognosis & Curability**: Knowing the natural course and structural stage of disease tells the physician whether pathology is functional/reversible or advanced/incurable—directly governing **potency selection** (avoiding fatal aggravation in terminal organ damage, **Kent’s 1st Obs.**).',
            '**5. Auxiliary General Management, Diet & Hygiene (§4, §259–§263)**: Disease-specific dietary and lifestyle advice (low-sodium diet in CHF/nephritis, glycemic control in diabetes, fluid/ORS therapy in cholera, isolation in infectious diseases) stems directly from Practice of Medicine.',
            '**6. Preventing Misinterpretation During Follow-Up**: Distinguishing natural **disease complications/crises** from **homoeopathic aggravation (§157)** or drug proving.',
            '**7. Legal, Public Health & Ethical Duties**: Issuing medical/death certificates, notifying infectious outbreaks (tuberculosis, dengue, cholera), and communicating scientifically with medical colleagues and patients.',
          ],
        },
      ],
      tables: [
        {
          caption: 'Complementary Roles of Practice of Medicine and Homoeopathic Individualization',
          headers: ['Clinical Need', 'Role of Practice of Medicine', 'Role of Homoeopathic Organon'],
          rows: [
            ['**Symptom Sorting**', 'Identifies **common pathognomonic** signs of the disease', 'Isolates **uncommon PQRS (§153)** signs of the patient'],
            ['**Safety & Triage**', 'Detects red flags, emergencies, organ failure, surgical need', 'Selects exact curative or gentle palliative simillimum'],
            ['**Posology**', 'Assesses degree of organic tissue pathology', 'Adapts potency & repetition to patient’s susceptibility'],
            ['**Management**', 'Disease-specific nutrition, isolation, investigations, prognosis', 'Individualized dynamic cure & miasmatic eradication'],
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§3', theme: 'Knowledge of Disease', essence: 'A true practitioner must clearly perceive what is to be cured in diseases—requiring clinical diagnostic mastery.' },
        { aphorism: '§4 & §7 (Footnote)', theme: 'Preserver of Health & Causa Occasionalis', essence: 'Requires clinical insight to identify exciting/maintaining causes and hygienic needs.' },
        { aphorism: '§153', theme: 'Separating Common from Characteristic', essence: 'Only a physician versed in clinical medicine can tell which symptoms are common to the disease and which are peculiar to the patient.' },
      ],
      examplesAndClinicalSignificance: [
        'In a patient with fever, cough, and chest pain, Practice of Medicine diagnoses **right lower-lobe pneumonia with pleural effusion** (guiding monitoring, hydration, oxygen watch, and prognosis), while Organon selects **Bryonia** or **Phosphorus** based on the individual’s modalities and generals.',
      ],
      conclusion:
        'Treating the patient rather than the disease label **never diminishes the importance of Practice of Medicine**; rather, clinical mastery makes **§153 evaluation, patient safety, potency selection, prognosis, and ethical care** scientifically possible.',
    },
  },
  {
    id: 'org-2011-q4',
    year: 2011,
    paperKey: '2011-R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    paperCode: 'R-676',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '10+10=20',
    topicId: 'drug-proving-posology',
    topicName: 'Drug Proving & Homoeopathic Posology',
    question: 'Describe the following :-',
    subQuestions: [
      '(a) Various factors governing the selection of Potency in Homoeopathy. (10)',
      '(b) Various considerations for Repetition of doses in Homoeopathy. (10)',
    ],
    keywords: ['Selection of Potency', 'Repetition of Doses', 'Posology', 'Susceptibility', '§245–§248', '§275–§281'],
    answer: {
      definitionAndIntro:
        '**Homoeopathic Posology** rests on two inseparable bedside decisions: **(a) Selection of the appropriate Potency** and **(b) Scientific Repetition of Doses**—governed by **Organon §245–§248 and §275–§281**, along with the principles of **Kent** and **Stuart Close**.',
      subAnswers: [
        {
          label: '(a)',
          title: 'Various Factors Governing Selection of Potency in Homoeopathy',
          marks: '10',
          definitionAndIntro:
            'Selection of potency adapts the dynamic strength of the simillimum to the reactive capacity of the patient’s Vital Force (**§275–§281**).',
          principlesAndPoints: [
            '**1. Susceptibility of Patient**: Directly proportional—high susceptibility (young, sensitive, functional) → **high potency** (200C, 1M+); low/torpid susceptibility (elderly, coarse labourers, drugged) → **low potency** (6C, 30C).',
            '**2. Degree of Similarity**: Exact mental + general + PQRS match → **high potency**; partial/organopathic match → **low potency**.',
            '**3. Nature & Pathology of Disease**: Acute functional & mental disorders → **medium-to-high**; advanced irreversible organic pathology (malignancy, cirrhosis, cavitary TB) → **low potency or gentle LM** (avoids fatal aggravation, Kent’s 1st Obs.).',
            '**4. Nature of Medicine**: Chemically inert minerals (*Nat. mur., Sil., Lyco., Graph.*) act best in **30C–200C+**; organ drainage remedies (*Crataegus, Carduus, Sabal*) often act best in **Q–6C**.',
            '**5. Hypersensitiveness / Idiosyncrasy (§117)**: Use **50-millesimal (LM) potencies (§270)** or **olfaction** to avoid severe proving reactions.',
          ],
          relevantAphorisms: [
            { aphorism: '§269–§278', theme: 'Dynamization & Dose Adaptation', essence: 'Potency and smallness of dose must harmonize precisely with patient susceptibility.' },
          ],
        },
        {
          label: '(b)',
          title: 'Various Considerations for Repetition of Doses in Homoeopathy (§245–§248)',
          marks: '10',
          definitionAndIntro:
            '**Repetition of doses** is governed by Hahnemann’s golden rule in **§245**: **"Every perceptibly progressive and strikingly increasing amelioration during treatment is a condition which, as long as it lasts, completely precludes every repetition of the administration of any medicine whatsoever."**',
          principlesAndPoints: [
            '**1. Rule of Non-Interference (§245)**: Never repeat while improvement is actively continuing—premature repetition disturbs the Vital Force and creates medicinal aggravation.',
            '**2. Pace & Severity of Disease (Acute vs Chronic)**:\n- **Hyper-acute / Life-threatening emergencies** (cholera, croup, acute collapse): Repeat rapidly—every **5, 10, 15, or 30 minutes** until clear reaction begins, then space out.\n- **Ordinary acute fevers/inflammations**: Every **2, 4, or 6 hours**, stopping as soon as definite amelioration starts.\n- **Chronic diseases (5th Edition Centesimal Method)**: Give a **single dose** and wait weeks or months; repeat **only when original symptoms return unchanged**.',
            '**3. 6th Edition LM / Split-Dose Method (§246–§248)**: Dissolve 1 globule of **50-millesimal (LM)** potency in water; **succuss the bottle 8–12 times** before every dose so the **degree of potency is slightly altered each time (§247)**—permitting safe daily or every-other-day repetition that cuts chronic cure duration in half without exhausting susceptibility.',
            '**4. Nature & Duration of Action of Remedy**: Short-acting remedies (*Aconite*, *Belladonna*, *Camphor*) permit closer repetition than deep long-acting remedies (*Sulphur*, *Silicea*, *Calcarea*, *Psorinum*, *Tuberculinum*).',
            '**5. Kent’s Scale / Potency Series**: When repeating dry centesimals in chronic cases, Kent recommended repeating the same potency once or twice while it holds, then ascending in series (30C → 200C → 1M → 10M) once susceptibility to the lower plane is exhausted.',
          ],
          relevantAphorisms: [
            { aphorism: '§245', theme: 'Wait-and-Watch Golden Rule', essence: 'Progressive improvement strictly forbids repeating any medicine.' },
            { aphorism: '§246–§248 (6th Ed.)', theme: 'Modified Aqueous Repetition', essence: 'Succussing the aqueous LM solution slightly alters potency before each dose, enabling safe, rapid chronic cure.' },
          ],
        },
      ],
    },
  },
  {
    id: 'org-2011-q5',
    year: 2011,
    paperKey: '2011-R-676',
    examSession: 'December – 2011',
    examType: 'Third Prof. Examination',
    paperCode: 'R-676',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '5×4=20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'Write short notes on the following :-',
    subQuestions: [
      '(a) Symptoms and its importance in Homoeopathy prescription. (5)',
      '(b) Inductive and deductive logic. (5)',
      '(c) Dynamic theory and its application in Homoeopathy. (5)',
      '(d) Materia pecaus or Anemeusis (5)',
    ],
    keywords: ['Symptoms', 'Inductive & Deductive Logic', 'Dynamic Theory', 'Materia Peccans', 'Anamnesis', '§6–§18'],
    answer: {
      definitionAndIntro:
        'Four classical philosophical short notes—including **both options of (d): *Materia Peccans* and *Anamnesis*** *(original printed spellings "Materia pecaus or Anemeusis" clarified below)*.',
      editorialNote:
        'Original printed spellings ("Materia pecaus" and "Anemeusis") are preserved verbatim above; standard Latin/medical terms (**Materia Peccans** and **Anamnesis**) are fully explained below.',
      subAnswers: [
        {
          label: '(a)',
          title: 'Symptoms and Their Importance in Homoeopathic Prescription (§6–§18, §153)',
          marks: '5',
          definitionAndIntro:
            'A **Symptom** is any **perceptible outward deviation from the healthy state of body or mind** felt by the patient (*subjective*) or observed by the physician/attendants (*objective*) (**§6**).',
          principlesAndPoints: [
            '**Language of the Vital Force (§7, §14)**: Symptoms are the **only perceptible voice** through which the internally deranged Vital Force reveals its need.',
            '**Sole Guide to Simillimum (§18)**: Matching the **Totality of Symptoms**—prioritizing **PQRS characteristics (§153)** and **mental state (§211)**—guides the physician unerringly to the curative remedy.',
            '**Basis of Prognosis & Follow-up (§8, §253)**: Tracking symptom disappearance along **Hering’s Law** verifies real cure versus suppression.',
          ],
          relevantAphorisms: [
            { aphorism: '§6–§8 & §18', theme: 'Primacy of Symptoms', essence: 'Symptoms constitute the sole perceptible representation of disease and sole guide to remedy selection.' },
          ],
        },
        {
          label: '(b)',
          title: 'Inductive and Deductive Logic',
          marks: '5',
          definitionAndIntro:
            '**Inductive Logic** (Francis Bacon) reasons from **particular experimental facts to a universal natural law**, whereas **Deductive Logic** (Aristotle) reasons from an **accepted general law to a particular conclusion**.',
          principlesAndPoints: [
            '**Inductive Foundation of Homoeopathy**: Hahnemann’s Cinchona experiment (1790), human **Drug Provings (§105–§145)**, and discovery of **Similia Similibus Curentur (§26)** are pure inductive science.',
            '**Deductive Bedside Application**: Applying the general Law of Similars to an individual case and **Kent’s Generals-to-Particulars** repertorization are deductive processes.',
          ],
        },
        {
          label: '(c)',
          title: 'Dynamic Theory and Its Application in Homoeopathy (§9–§16, §269–§271)',
          marks: '5',
          definitionAndIntro:
            'The **Dynamic Theory** holds that **life, health, disease, and medicinal cure operate on an immaterial, energetic (spirit-like / *dynamis*) plane** rather than merely through gross mechanical or chemical matter.',
          principlesAndPoints: [
            '**Application in Health & Disease (§9–§16)**: The material body is animated by the dynamic **Vital Force (§9)**; disease arises from **dynamic morbific agents** deranging the Vital Force (**§11–§12**), never a tangible *materia peccans* (§13).',
            '**Application in Pharmacy — Dynamization (§269–§271)**: Serial **trituration and succussion** liberate latent dynamic medicinal powers from crude/inert substances (*Natrum mur.*, *Silicea*, *Lycopodium*) while stripping away material toxicity.',
            '**Application in Therapeutics (§16, §26–§29)**: Only a **dynamic potentized remedy** can act directly upon the dynamically deranged Vital Force to restore harmony rapidly and gently.',
          ],
          relevantAphorisms: [
            { aphorism: '§9–§16 & §269–§270', theme: 'Dynamic Vitalism & Dynamization', essence: 'Explains life, disease, and potentized cure as dynamic phenomena.' },
          ],
        },
        {
          label: '(d) Option 1',
          title: 'Materia Peccans (Introduction & §13)',
          marks: '5',
          definitionAndIntro:
            '***Materia Peccans*** (Latin: *"offending / peccant matter"*) was the ancient humoral/allopathic doctrine claiming that every disease is caused by some **gross, tangible, corrupt material substance** (bad humours, phlegm, black bile, toxins) lodged inside the body that must be forcibly expelled by **purgatives, emetics, sweats, blisters, or blood-letting**.',
          principlesAndPoints: [
            '**Hahnemann’s Refutation (Organon Introduction & §11–§13)**: Hahnemann proved that disease is **not a separate material substance hidden in the organs (§13)**, but a **dynamic derangement of the Vital Force (§11)**.',
            '**Harm of Treating *Materia Peccans***: Violent evacuants weaken the patient, exhaust vitality, and fail to cure chronic miasms—whereas gentle **dynamic homoeopathic remedies** extinguish the internal derangement without draining bodily fluids.',
          ],
          relevantAphorisms: [
            { aphorism: '§11–§13', theme: 'Rejection of Materia Peccans', essence: 'Refutes the materialistic absurdity that disease is a separate material entity hidden within the organism.' },
          ],
        },
        {
          label: '(d) Option 2',
          title: 'Anamnesis (Case History / Recollection — §5 & §83–§104)',
          marks: '5',
          definitionAndIntro:
            '***Anamnesis*** (Greek: *recollection / calling to mind*) denotes the **complete past and present medical, constitutional, familial, and biographical history** of a patient collected systematically during **case taking (§5, §83–§104)**.',
          principlesAndPoints: [
            '**Components in Homoeopathy**: Chief complaints with evolution, **past illnesses and suppressions** (skin rashes, discharges, warts), **family/miasmatic history**, mental/emotional traumas, childhood milestones, habits, and previous drug treatments.',
            '**Clinical Significance**: Crucial in **chronic miasmatic diseases (§204–§209)** and **somatopsychic mental diseases (§215–§220)**, where suppressed past symptoms often hold the key to selecting the curative antipsoric remedy.',
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 2010 — Code R-674 | Third Prof. Examination, 2010
  // =========================================================================
  {
    id: 'org-2010-q1',
    year: 2010,
    paperKey: '2010-R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    paperCode: 'R-674',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'second-prescription-prognosis',
    topicName: "Second Prescription & Kent's Prognosis",
    question: 'What do you mean by second prescription? What precautions should be observed by an Ideal Homeopathic physician for the best second prescription? Is third prescription is possible. If no, Why?',
    keywords: ['Second Prescription', 'Precautions', 'Third Prescription', 'Kent Philosophy', '§245–§249'],
    answer: {
      ...ANS_SECOND_PRESCRIPTION_KENT,
      detailedExplanation: [
        ...(ANS_SECOND_PRESCRIPTION_KENT.detailedExplanation || []),
        {
          heading: 'Precautions to Be Observed by an Ideal Homoeopathic Physician Before the Second Prescription',
          bullets: [
            '**1. Never Prescribe During Progressive Improvement (§245)**: Wait patiently with placebo (*Sac. lac.*) until improvement genuinely comes to a standstill or original symptoms return.',
            '**2. Always Consult the Original Written Case Record (§104)**: Never rely on memory; verify whether returning complaints are **old symptoms reappearing (Kent’s 11th Obs. — DO NOT TOUCH)** or **new drug symptoms (10th Obs.)**.',
            '**3. Respect Hering’s Law of Direction**: Ensure symptoms are moving outward/downward; if moving inward (**12th Obs.**), antidote immediately.',
            '**4. Avoid Inimical / Incompatible Relationships**: Never prescribe a known inimical remedy after the first (e.g., *Phosphorus* after *Causticum*, *Silicea* after *Mercurius*, *Apis* after *Rhus tox*).',
            '**5. Eliminate Maintaining Causes & Antidotes (§259–§261)**: Before concluding a remedy failed, verify that coffee, camphor, mint, or stress did not antidote it.',
          ],
        },
        {
          heading: 'Is a "Third Prescription" Possible? If No, Why? (Kentian Philosophical Concept)',
          paragraphs: [
            'In **strict Kentian philosophy**, **"No—a separate theoretical category called a \'Third Prescription\' does not exist."**',
            '**Why?** Because in Homoeopathy, *"First Prescription"* and *"Second Prescription"* are **functional clinical concepts, not chronological serial numbers (1st, 2nd, 3rd, 4th...)**. The **First Prescription** is any remedy that acts as the initial curative anchor on the present case portrait. Every subsequent prescription made after observing the reaction to the **immediately preceding active remedy** follows the exact same laws and modes (repetition, antidote, complementary, cognate, change of plan, or intercurrent)—so each new follow-up evaluation simply treats the **previous active remedy as the reference ("first") prescription** and the new decision as the **"Second Prescription"** to it. *(Practically, a patient with a complex chronic miasm may require multiple sequential remedies over months/years, but philosophically every follow-up decision is governed by the single discipline of the **Second Prescription**.)*',
          ],
        },
      ],
    },
  },
  {
    id: 'org-2010-q2',
    year: 2010,
    paperKey: '2010-R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    paperCode: 'R-674',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'What is the "Scope of homeopathy" in different diseases? Explain it with suitable examples.',
    keywords: ['Scope of Homoeopathy', 'Limitations', 'Acute & Chronic Diseases', 'Surgical Scope', 'Palliative Care', '§1–§2', '§186'],
    answer: {
      definitionAndIntro:
        'The **Scope of Homoeopathy** means the **domain of clinical conditions in which Homoeopathy can act curatively, preventively, or palliatively** based on the **Law of Similars (§26)**—together with a clear, scientific recognition of its **limitations** where mechanical, surgical, or deficiency-replacement interventions are required (**Stuart Close**, Chapter VI).',
      detailedExplanation: [
        {
          heading: '1. Curative Scope Across Disease Categories',
          bullets: [
            '**1. Acute Functional, Infectious & Febrile Diseases (§73, §148)**: Rapid, gentle cure without antibiotic resistance or gastric irritation. *Examples*: Acute coryza (*Allium cepa*, *Aconite*), follicular tonsillitis (*Belladonna*, *Hepar sulph.*), acute gastroenteritis (*Arsenicum*, *Podophyllum*), dengue/intermittent fevers (*Eupatorium perf.*, *Natrum mur.*).',
            '**2. Chronic Constitutional & Miasmatic Diseases (§78–§81)**: Unmatched deep curative scope where conventional medicine only suppresses or maintains lifelong drugs. *Examples*: Bronchial asthma (*Arsenicum*, *Natrum sulph.*, *Sulphur*), migraine (*Sanguinaria*, *Iris*, *Nat. mur.*), allergic rhinitis, psoriasis & chronic eczema (*Graphites*, *Sulphur*, *Psorinum*), rheumatoid arthritis (*Rhus tox*, *Bryonia*, *Calcarea*).',
            '**3. Mental, Emotional & Psychosomatic Disorders (§210–§230)**: Safe, non-habit-forming dynamic cure of anxiety, depression, phobias, grief disorders, and psychosomatic illness (*Ignatia*, *Natrum mur.*, *Aurum met.*, *Aconite*, *Argentum nit.*).',
            '**4. Paediatric & Geriatric Disorders**: Ultra-safe, sweet globules ideal for recurrent childhood tonsillitis, dentition troubles (*Chamomilla*, *Calcarea phos.*), nocturnal enuresis (*Equisetum*, *Causticum*), and gentle geriatric constitutional care.',
            '**5. Dynamic Local & Surgical-Borderline Diseases (§185–§193)**: Avoids unnecessary surgery in dynamic lesions—warts (*Thuja*, *Causticum*), chalazion (*Staphysagria*), nasal polyps (*Teucrium*), early benign prostatic hypertrophy (*Sabal serrulata*, *Conium*), renal calculi (*Berberis*, *Lycopodium*), haemorrhoids (*Aesculus*, *Collinsonia*).',
            '**6. Preventive / Prophylactic Scope (§4, §73 Footnote, §100–§102)**: Epidemic prevention via **Genus Epidemicus** (*Belladonna* in scarlet fever/JE, *Camphor/Cuprum* in cholera) and constitutional prevention of hereditary predispositions.',
            '**7. Palliative Scope in Incurable Diseases**: Gentle, dignified relief of pain, dyspnoea, restlessness, and anxiety in terminal malignancy or advanced organ failure using low potencies (*Arsenicum*, *Carbo veg.*, *Phosphorus*, *Opium*).',
          ],
        },
        {
          heading: '2. Scientific Limitations of Homoeopathy (Where Other Aids Are Necessary)',
          bullets: [
            '**True Mechanical / Surgical Emergencies (§186)**: Dislocations, displaced fractures, arterial haemorrhage, strangulated hernia, perforated viscus, foreign bodies, congenital structural anomalies → require **surgery**, supported pre-/post-operatively by homoeopathy (*Arnica*, *Calendula*, *Hypericum*, *Symphytum*).',
            '**True Nutritional / Hormonal Deficiencies & Poisoning (§7 Footnote)**: Severe vitamin/iron deficiency requires nutritional correction; acute chemical poisoning requires gastric lavage/antidotes; absolute Type-1 insulin deficiency requires insulin replacement alongside supportive homoeopathic care.',
            '**Irreversible Structural Destruction**: Completely fibrosed or necrotic organs cannot be anatomically regenerated—here Homoeopathy acts **palliatively**, not radically.',
            '**Unremoved Maintaining Causes (§7 Footnote, §77)**: No remedy can cure permanently while the patient continues daily exposure to the toxic or lifestyle cause.',
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§7 (Footnote)', theme: 'Removal of Maintaining Causes', essence: 'Obvious external mechanical, chemical, or lifestyle causes must be removed first.' },
        { aphorism: '§26 & §72–§81', theme: 'Dynamic Curative Domain', essence: 'Covers all dynamic acute and chronic miasmatic derangements of the Vital Force.' },
        { aphorism: '§186', theme: 'Surgical Domain', essence: 'Defines mechanical injuries requiring surgical aid complemented by internal dynamic remedies.' },
      ],
      conclusion:
        'Homoeopathy’s scope spans **every dynamic, functional, constitutional, psychosomatic, and epidemic illness** where vital reactivity remains, while honestly honouring **surgical, nutritional, and emergency boundaries (§186)**.',
    },
  },
  {
    id: 'org-2010-q3',
    year: 2010,
    paperKey: '2010-R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    paperCode: 'R-674',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'history-diet-accessory',
    topicName: 'History, Diet & Accessory Therapeutics',
    question: 'Who are the best prominent pioneers of homeopathy? Write down the life history of "Dr. J.T. Kent".',
    keywords: ['Pioneers of Homoeopathy', 'Dr. J. T. Kent', 'Kent Repertory', 'Lectures on Homoeopathic Philosophy', 'Hering', 'Boenninghausen'],
    answer: {
      definitionAndIntro:
        'Following **Dr. Samuel Hahnemann** (Founder of Homoeopathy), generations of brilliant physicians expanded Homoeopathy’s philosophy, repertory, materia medica, and global reach. Among these stalwarts, **Dr. James Tyler Kent (1849–1916)** stands as one of the most influential philosophers, teachers, and repertorians in homoeopathic history.',
      detailedExplanation: [
        {
          heading: '1. Prominent Pioneers of Homoeopathy',
          table: {
            caption: 'Foremost Global & Indian Pioneers of Homoeopathy',
            headers: ['Pioneer', 'Era & Country', 'Landmark Contributions'],
            rows: [
              ['**Dr. Samuel Hahnemann**', '1755–1843 (Germany)', 'Founder of Homoeopathy; *Organon*, *Materia Medica Pura*, *Chronic Diseases*'],
              ['**Baron C. M. F. von Boenninghausen**', '1785–1864 (Germany)', 'First practical repertory (*Therapeutic Pocket Book*, 1846); *Complete Symptom* & *Doctrine of Analogy*'],
              ['**Dr. Constantine Hering**', '1800–1880 (Germany/USA)', '*"Father of American Homoeopathy"*; **Hering’s Law of Cure**, *Guiding Symptoms* (10 vols), proved *Lachesis*'],
              ['**Dr. James Tyler Kent**', '1849–1916 (USA)', '***Repertory of the Homoeopathic Materia Medica***, *Lectures on Homoeopathic Philosophy*, *Lectures on HMM*, **Twelve Observations**'],
              ['**Dr. Cyrus Maxwell Boger**', '1861–1935 (USA)', '*Boger-Boenninghausen’s Characteristics & Repertory (BBCR)*, *Synoptic Key*, Pathological Generals'],
              ['**Dr. Stuart Close**', '1860–1929 (USA)', '*The Genius of Homoeopathy*; Susceptibility, Posology & Inductive Logic'],
              ['**Dr. H. A. Roberts**', '1868–1950 (USA)', '*The Principles and Art of Cure by Homoeopathy*; Miasmatic synthesis'],
              ['**Dr. Mahendra Lal Sircar**', '1833–1904 (India)', 'Father of Scientific Homoeopathy in India; *Calcutta Journal of Medicine* & *IACS*'],
            ],
          },
        },
        {
          heading: '2. Life History & Contributions of Dr. James Tyler Kent (1849–1916)',
          bullets: [
            '**Birth & Early Education**: Born on **31 March 1849** in **Woodhull, New York (USA)** to Stephen and Caroline Tyler Kent. Graduated with Ph.B. (1868) and A.M. (1870) from **Madison University** (now Colgate University).',
            '**Eclectic Medical Training**: Earned his medical degree from the **Eclectic Medical Institute of Cincinnati, Ohio (1871)** and became **Professor of Anatomy** at the American Medical College, St. Louis (1877–1878).',
            '**Conversion to Homoeopathy (1878 — Turning Point)**: His second wife, **Lucy**, fell gravely ill with severe nervous exhaustion, anaemia, and insomnia; all eclectic and allopathic treatments failed. At her insistence, homoeopath **Dr. Richard Phelan** was summoned and cured her rapidly with a tiny dose of a homoeopathic remedy. Astounded, Kent began an intense study of Hahnemann’s *Organon* and *Materia Medica*, resigned from eclectic medicine, and dedicated his entire life to **pure classical Hahnemannian Homoeopathy**.',
            '**Academic & Institutional Leadership**:\n- Professor of Anatomy & Materia Medica at **Homoeopathic Medical College of Missouri** (1881–1888).\n- Dean & Professor of Materia Medica at **Post-Graduate School of Homoeopathics, Philadelphia** (1890–1899), where he trained international disciples (including Dr. Margaret Tyler and Dr. Sir John Weir from Britain).\n- Later taught at **Dunham Medical College**, **Hering Medical College**, and **Hahnemann Medical College, Chicago**; also served as President of the **International Hahnemannian Association (IHA)**.',
            '**Immortal Literary & Clinical Contributions**:\n1. ***Repertory of the Homoeopathic Materia Medica* (1897)**: The most widely used classical repertory worldwide, structured **from Generals to Particulars**.\n2. ***Lectures on Homoeopathic Philosophy* (1900)**: Lucid commentary on Hahnemann’s *Organon* introducing **Simple Substance**, **Evaluation Hierarchy (Mental → Physical Generals → Particulars)**, **Kent’s Twelve Observations**, **Second Prescription**, and **Series in Degrees**.\n3. ***Lectures on Homoeopathic Materia Medica* (1905)**: Vivid constitutional drug portraits.\n4. ***New Remedies, Clinical Cases, Lesser Writings, Aphorisms and Precepts*** (published posthumously, 1926).\n5. **High-Potency Prescribing**: Popularized Kentian high centesimal scales (**30C, 200C, 1M, 10M, 50M, CM**) prepared on his own potentizer.',
            '**Passing**: After a lifetime of tireless teaching and practice, Dr. Kent passed away on **6 June 1916** in **Stevensville, Montana** from Bright’s disease (chronic nephritis), leaving behind an enduring global legacy.',
          ],
        },
      ],
      examplesAndClinicalSignificance: [
        'Every modern BHMS student uses **Kent’s Repertory** and **Kent’s Twelve Observations** daily—making him the foremost bridge between Hahnemann’s 19th-century *Organon* and 20th–21st century constitutional prescribing.',
      ],
      conclusion:
        'Alongside Hahnemann, Hering, and Boenninghausen, **Dr. J. T. Kent** elevated Homoeopathy’s philosophical clarity and clinical precision—his *Repertory* and *Lectures* remain foundational pillars of BHMS education worldwide.',
    },
  },
  {
    id: 'org-2010-q4',
    year: 2010,
    paperKey: '2010-R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    paperCode: 'R-674',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: '"We treat the patient not the disease" but still we do the study of practice of medicine. Why? Explain.',
    keywords: ['Treat the Patient Not Disease', 'Practice of Medicine', 'Clinical Diagnosis', '§3', '§153'],
    answer: {
      definitionAndIntro:
        'Although Homoeopathy prescribes on the **individualized totality of the sick person** rather than a diagnostic name (**§1, §82, §153**), the thorough study of **Practice of Medicine** is **indispensable** for safe, accurate, and ethical homoeopathic practice (**§3**).',
      detailedExplanation: [
        {
          heading: 'Seven Essential Reasons Why Homoeopaths Study Practice of Medicine',
          bullets: [
            '**1. Separating Common from Characteristic (PQRS) Symptoms (§153)**: Only clinical knowledge of diseases allows the physician to distinguish **common pathognomonic symptoms** (shared by all cases of a disease) from **uncommon, peculiar patient symptoms** that determine the simillimum.',
            '**2. Accurate Nosological Diagnosis & Patient Safety (§3)**: Fulfils Hahnemann’s first requirement—*"knowledge of disease"*—to detect life-threatening conditions (meningitis, myocardial infarction, ectopic pregnancy, malignancy) early.',
            '**3. Determining Curability, Scope & Surgical Referral (§186)**: Defines when Homoeopathy can cure radically, when to palliate gently, and when mechanical surgery or emergency hospital care is mandatory.',
            '**4. Guiding Potency Selection & Posology**: Assessing the extent of **organic/structural pathology** prevents fatal aggravations from high antipsoric potencies in advanced degenerative diseases (**Kent’s 1st Obs.**).',
            '**5. Prognosis & Clinical Monitoring**: Enables accurate forecasting of natural disease progression, crises, and complications—avoiding confusion between disease complications and **homoeopathic aggravation (§157)**.',
            '**6. Auxiliary Diet, Hygiene & Preventive Advice (§4, §259–§263)**: Disease-specific dietetics (renal, diabetic, cardiac, hepatic) and infectious disease control depend on Practice of Medicine.',
            '**7. Medico-Legal & Public Health Responsibility**: Mandatory for issuing valid medical/fitness/death certificates, notifying communicable diseases, and collaborating across modern healthcare.',
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§3', theme: 'Knowledge of Disease', essence: 'Requires clear clinical comprehension of what is to be cured in diseases.' },
        { aphorism: '§153', theme: 'Characteristic vs Common Symptoms', essence: 'Depends directly on knowing which signs are merely common to the clinical diagnosis.' },
        { aphorism: '§186', theme: 'Surgical & Medical Boundaries', essence: 'Requires clinical diagnosis to recognize mechanical surgical conditions.' },
      ],
      examplesAndClinicalSignificance: [
        'Recognizing that sudden severe right-iliac pain with guarding and rebound tenderness is **acute suppurative appendicitis** allows timely surgical safety alongside supportive homoeopathic care, rather than hazardous delay.',
      ],
      conclusion:
        'Practice of Medicine provides the **diagnostic compass, safety guardrails, and prognostic clarity**, while Organon provides the **individualized curative art**—together forming a complete physician.',
    },
  },
  {
    id: 'org-2010-q5',
    year: 2010,
    paperKey: '2010-R-674',
    examSession: 'Annual Examination – 2010',
    examType: 'Third Prof. Examination',
    paperCode: 'R-674',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '4×5=20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'Short notes on the following--',
    subQuestions: [
      '(a) Dynamic theory and its application in homeopathy.',
      '(b) Deductive logic',
      '(c) Guidelines given by Dr. Hanemann for Homeopathic physicians to draw a good picture of a patient.',
      '(d) What was the causes to write down "Organan Medicine" by Dr. Hanemann in the form of Aphorism.',
    ],
    keywords: ['Dynamic Theory', 'Deductive Logic', 'Case Taking Guidelines', 'Aphorism Style of Organon', '§9–§16', '§83–§104'],
    answer: {
      definitionAndIntro:
        'Four concise, exam-focused short notes covering **Dynamic Theory (§9–§16, §269–§271)**, **Deductive Logic**, **Hahnemann’s Guidelines for Drawing a Good Disease Picture (§83–§104)**, and **Why Hahnemann Wrote the Organon in Aphorisms**.',
      subAnswers: [
        {
          label: '(a)',
          title: 'Dynamic Theory and Its Application in Homoeopathy (§9–§16, §269–§271)',
          marks: '5',
          definitionAndIntro:
            'The **Dynamic Theory** asserts that health, disease, and cure are governed by **immaterial, spirit-like vital and medicinal forces (*dynamis*)**, not merely gross material chemistry.',
          principlesAndPoints: [
            '**In Physiology & Pathology (§9–§15)**: The dynamic **Vital Force (§9)** animates the body; dynamic morbific agents derange it (**§11–§12**), producing outward symptoms (**§14**).',
            '**In Homoeopathic Pharmacy (§269–§271)**: **Dynamization** (trituration & succussion) releases latent curative energy from inert crude drugs (*Lycopodium*, *Silicea*, *Natrum mur.*) while removing material toxicity.',
            '**In Therapeutics (§16, §26–§29)**: Dynamic potentized simillimum remedies gently extinguish weaker natural dynamic diseases.',
          ],
          relevantAphorisms: [
            { aphorism: '§9–§16 & §269–§270', theme: 'Vital Dynamism & Potentization', essence: 'Links dynamic vital animation with dynamic potentized therapeutics.' },
          ],
        },
        {
          label: '(b)',
          title: 'Deductive Logic',
          marks: '5',
          definitionAndIntro:
            '**Deductive Logic** (pioneered by **Aristotle**) is the method of reasoning **from a general, universal law or premise to a specific particular conclusion** (usually structured as a syllogism: Major premise → Minor premise → Conclusion).',
          principlesAndPoints: [
            '**Role in Homoeopathic Practice**: While Homoeopathy’s laws were discovered **inductively**, bedside prescribing applies them **deductively**—e.g., *Major*: Similia cures similibus (§26); *Minor*: *Bryonia* matches this patient’s totality; *Conclusion*: *Bryonia* will cure this patient.',
            '**Kent’s Repertorization**: Moving **from Generals (Mental & Physical) down to Particulars** is a prime clinical use of deductive logic.',
            '**Caution**: Deduction is valid **only when the starting general premise is inductively proved true**—deducing from unproved speculation produces dogmatic error.',
          ],
        },
        {
          label: '(c)',
          title: "Hahnemann's Guidelines to Draw a Good Picture of a Patient (§83–§104)",
          marks: '5',
          definitionAndIntro:
            'In **§83–§104** of the *Organon*, Hahnemann provides exact artistic and scientific guidelines so the physician can trace a **faithful, complete, living portrait** of the sick patient.',
          principlesAndPoints: [
            '**Physician’s Mindset (§83)**: Freedom from prejudice, sound senses, attentive observation, and fidelity in recording.',
            '**Listening Without Interruption (§84–§85)**: Let patient/relatives narrate in their own words; write **each symptom on a fresh line** with space for additions.',
            '**Non-Leading Precision Inquiry (§86–§89)**: Complete location, sensation, time, modalities, and concomitants; **never ask leading Yes/No questions (§87)**.',
            '**Objective Observation & Special Cases (§90–§104)**: Add physician’s sensory findings (§90), adjust for hypochondriacal (§96) or modest (§97) patients, collect multi-patient epidemic pictures (§100–§102), and preserve accurate written follow-up records (§104).',
          ],
          relevantAphorisms: [
            { aphorism: '§83–§90 & §104', theme: 'Drawing the Disease Portrait', essence: 'Establishes the step-by-step technique for creating an authentic, unprejudiced patient picture.' },
          ],
        },
        {
          label: '(d)',
          title: 'Why Dr. Hahnemann Wrote the "Organon of Medicine" in the Form of Aphorisms',
          marks: '5',
          definitionAndIntro:
            'An **Aphorism** (Greek *aphorismos* = crisp boundary/definition) is a **short, pithy, self-contained, numbered statement** expressing a profound scientific truth or practical rule. Hahnemann deliberately chose the **aphoristic style** (291 aphorisms in the 6th Edition) for compelling pedagogical, historical, and scientific reasons.',
          principlesAndPoints: [
            '**1. Inspiration from Classical Masters**: Followed the revered tradition of **Hippocrates’ *Aphorisms*** (Father of Medicine) and **Sir Francis Bacon’s *Novum Organum*** (written in numbered inductive aphorisms).',
            '**2. Clarity, Precision & Logical Progression**: Complex medical laws are broken into **clear, numbered, step-by-step propositions**—each building cleanly on the preceding one without verbose rambling.',
            '**3. Easy Memorization, Citation & Bedside Reference**: Numbered aphorisms (**§1, §2, §7, §26, §153, §245**) allow physicians and students to cite, cross-reference, and recall exact rules rapidly at the bedside.',
            '**4. Compact Depth with Footnotes**: Allowed Hahnemann to keep the **main text crisp, universal, and axiomatic**, while placing lengthy clinical examples, rebuttals, and historical proofs cleanly in **footnotes**.',
            '**5. Easy Revision Across Editions**: Enabled Hahnemann to refine, insert, or update individual principles seamlessly across **six successive editions (1810–1842)**.',
          ],
        },
      ],
    },
  },
];
