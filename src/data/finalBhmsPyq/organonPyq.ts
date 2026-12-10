import type { FinalBhmsPyqQuestion } from './types';

export const ORGANON_PYQS: FinalBhmsPyqQuestion[] = [
  {
    id: 'final-om-2019-p2-q1',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: "Describe Hering's law of cure in detail.",
    keywords: [
      "Hering's Law of Direction of Cure",
      'From Within Outward',
      'From Above Downward',
      'More Important to Less Important Organs',
      'Reverse Order of Appearance',
      'Constantine Hering',
    ],
    answer: {
      definition:
        "Hering's Law of Cure (Law of Direction of Cure), formulated by Dr. Constantine Hering (Father of American Homoeopathy), states that during genuine homoeopathic cure, symptoms disappear from above downward, from within outward, from more important (vital) organs to less important (superficial) organs, and in the reverse order of their original appearance.",
      introduction:
        "After administering the homoeopathic similimum in a chronic disease, the physician must judge whether the patient is moving toward true cure or toward suppression/palliation. Master Hahnemann outlined directional healing in 'The Chronic Diseases', and Dr. Constantine Hering codified these four clinical axes into a practical prognostic law that remains the gold standard for evaluating follow-up responses in Homoeopathy.",
      classification: {
        summary: "Four Fundamental Directions of Hering's Law of Cure:",
        items: [
          '1. From Above Downward (Cephalo-caudal direction).',
          '2. From Within Outward (Center to circumference / internal to external).',
          '3. From More Important Organs to Less Important Organs (Vital to non-vital hierarchy).',
          '4. In the Reverse Order of Appearance (Last symptom to appear is the first to disappear).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Detailed Analysis of Each Direction with Clinical Examples',
          table: {
            headers: ['Direction of Cure', 'Physiological / Pathological Principle', 'Classic Clinical Example', 'Opposite (Suppression / Bad Prognosis)'],
            rows: [
              [
                'From Above Downward',
                'Healing progresses from head/upper trunk toward lower extremities.',
                'Eczema or rheumatic pain clears first from face/shoulders, then moves to elbows/wrists, and finally disappears from knees and ankles.',
                'Joint pain shifting from knees upward to shoulders or chest.',
              ],
              [
                'From Within Outward',
                'Vital force pushes morbid disturbance from deeper tissues/mind to skin and mucous membranes.',
                'A chronic asthmatic experiences relief in dyspnoea accompanied by temporary reappearance of an old skin eruption or discharge.',
                'Topical steroid suppresses eczema, followed by onset of bronchial asthma.',
              ],
              [
                'More Important to Less Important Organs',
                'Vital organs (brain, heart, lungs, kidneys) heal before peripheral joints, muscles, and skin.',
                'Mental depression, insomnia, and cardiac palpitations improve first, even while peripheral skin lesions take longer to resolve.',
                'Skin clears rapidly while patient develops pericarditis, nephritis, or severe anxiety.',
              ],
              [
                'Reverse Order of Appearance',
                'Symptoms unwind chronologically like peeling an onion—newest layers clear first, oldest layers surface briefly and vanish.',
                'A patient who developed eczema (2015) → allergic rhinitis (2017) → asthma (2019) recovers in reverse: asthma clears first → brief rhinitis → transient old eczema → complete health.',
                'Old symptoms remain buried while new deeper organ pathology emerges.',
              ],
            ],
          },
        },
        {
          heading: '2. Schematic Pathway of True Cure vs. Suppression',
          diagram: {
            title: "Directional Flow of Hering's Law of Cure",
            ascii:
              '                  TRUE HOMOEOPATHIC CURE (Centrifugal)\n' +
              '  [Mind / Brain] ──► [Heart / Lungs / Kidneys] ──► [Joints / Muscles] ──► [Skin / Discharges] ──► HEALTH\n' +
              '   (Most Vital)                                                            (Least Vital)\n' +
              '\n' +
              '                  SUPPRESSION / METASTASIS (Centripetal)\n' +
              '  [Skin / Ulcer] ──► [Joints / Mucosa] ──► [Heart / Lungs] ──► [Brain / Mind] (Deeper Pathology)',
            caption: 'True cure moves outward toward non-vital planes; suppression drives disease inward.',
          },
        },
        {
          heading: '3. Limitations and Practical Exceptions',
          bullets: [
            '**Anatomical Direction of Certain Diseases:** In conditions like ascending paralysis or specific acute infections, all four axes may not manifest simultaneously; at least the **mental/general improvement** and **vital-to-non-vital axis** must be satisfied.',
            '**Irreversible Structural Pathology:** In advanced organic destruction (e.g., end-stage fibrosis or malignancy), the vital force cannot execute full curative unwinding; only gentle palliation occurs.',
            '**Return of Old Symptoms Warning:** Reappearing old symptoms are usually mild and transient. They must **never be prescribed upon immediately** or suppressed with topical applications—otherwise the curative process is aborted.',
          ],
        },
      ],
      clinicalImportance: [
        "Guides the physician during follow-up (Second Prescription): when Hering's Law is operating, **wait and watch (placebo)**—do not repeat or change the remedy.",
        'Provides a reliable scientific distinction between **true cure**, **temporary palliation**, and **dangerous suppression**.',
        'Reassures patients when a mild old skin rash or discharge returns alongside marked improvement in mental state, sleep, and energy.',
      ],
      conclusion:
        "Hering's Law of Cure is the clinical compass of homoeopathic case management. By verifying that healing moves from center to circumference, from vital to less vital organs, from above downward, and in reverse chronological order, the physician confirms that the chosen similimum has truly restored harmony to the dynamic vital force.",
    },
  },
  {
    id: 'final-om-2019-p1-q1',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper I',
    year: 2019,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Define suppression and homoeopathic palliation. What is the difference between suppression and palliation?',
    keywords: [
      'Suppression',
      'Homoeopathic Palliation',
      'Organon Aphorism 59–69',
      'Incurable Disease',
      'Metastasis of Disease',
      'Antipathic vs Homoeopathic Palliation',
    ],
    answer: {
      definition:
        'Suppression is the forcible disappearance or driving inward of external, superficial, or physiological disease manifestations (such as skin eruptions, discharges, or perspiration) without curing the internal dynamic derangement, causing the disease to shift to deeper, more vital organs. Homoeopathic palliation is the gentle, temporary amelioration of distressing symptoms using a similimum (or partial similimum) in incurable or advanced structural cases where radical cure is no longer possible.',
      introduction:
        "In the Organon of Medicine (Aphorisms 57–69, 185–203), Dr. Samuel Hahnemann carefully differentiated genuine cure from palliation and suppression. While suppression violates nature's law of cure and worsens prognosis, judicious homoeopathic palliation is an ethical, humane duty in terminal or structurally irreversible conditions.",
      classification: {
        summary: 'Types of Suppression & Palliation:',
        items: [
          '**Types of Suppression:** (a) Natural/Environmental (e.g., sudden cold bath suppressing menses or sweat), (b) Emotional/Mental (suppressed grief, anger, mortification), (c) Medicinal/Iatrogenic (local ointments, steroids, astringents, cautery of warts/ulcers, or wrong high-potency similimum).',
          '**Types of Palliation:** (a) Antipathic/Enantiopathic Palliation (contraria contrariis—brief relief followed by secondary aggravation per Aphorism 59), (b) Homoeopathic Palliation (similia similibus in incurable cases—gentle comfort without secondary rebound).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Mechanism and Consequences of Suppression',
          bullets: [
            '**Violation of Hering’s Law:** Disease shifts centripetally—from skin/mucosa to heart, lungs, kidneys, or nervous system.',
            '**Classical Clinical Examples:** Suppression of psoric eczema with zinc/steroid ointments leading to **bronchial asthma** or migraine; suppression of sycotic gonorrhoeal discharge leading to **rheumatoid arthritis, pelvic inflammatory disease, or cardiac valvular disease**; suppression of foot sweat (*Silicea*) causing chronic sinusitis or seizures.',
            '**Diagnostic Significance:** History of suppressed eruptions or discharges is a crucial pointer to the underlying miasm and intercurrent remedies (*Sulphur*, *Thuja*, *Zincum met.*, *Psorinum*).',
          ],
        },
        {
          heading: '2. Scope and Indications of Homoeopathic Palliation',
          bullets: [
            '**Incurable Structural Pathology:** Advanced malignancy, end-stage organ failure, irreversible tissue destruction where vital force can no longer regenerate organs.',
            '**Acute Emergencies / Severe Suffering:** Temporary relief of excruciating terminal pain (e.g., *Arsenicum album* for burning pain and anguish in terminal cancer, *Carbo veg.* in collapse).',
            '**Posology Rule in Palliation:** Use **low or medium potencies** (6C, 30C, or 50-millesimal scale) and avoid high potencies of deep-acting constitutional remedies that may provoke fatal aggravation (Kent’s 1st Observation).',
          ],
        },
        {
          heading: '3. Comprehensive Comparison: Suppression vs. Homoeopathic Palliation',
          table: {
            headers: ['Feature', 'Suppression', 'Homoeopathic Palliation'],
            rows: [
              ['Basic Objective', 'Forcible removal of superficial local symptoms.', 'Gentle, humane relief of distress in incurable/advanced cases.'],
              ['Direction of Disease', 'Centripetal (outward to inward—against Hering’s Law).', 'Does not drive disease inward; keeps symptoms on existing plane.'],
              ['Patient’s General Well-being', 'Deteriorates—patient feels worse mentally and physically despite local clearance.', 'Improves temporarily—better sleep, calmer mind, reduced pain.'],
              ['Therapeutic Law Used', 'Contraria contrariis / local chemical or mechanical destruction.', 'Law of Similars (Similia Similibus Curentur) on present symptom totality.'],
              ['Long-term Prognosis', 'Harmful; creates deeper, more stubborn chronic pathology.', 'Safe and supportive; preserves dignity and quality of life.'],
              ['Ethical & Clinical Validity', 'Always undesirable and condemned by Hahnemann (Aphorisms 194–203).', 'Ethically indicated when radical cure is biologically impossible.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'Prevents iatrogenic worsening during case management by avoiding topical suppressants on skin eruptions, warts, and discharges.',
        'Guides safe palliative prescribing in geriatric, oncology, and advanced degenerative cases using lower potencies or LM scale.',
        'Directs the physician to inquire actively about past suppressions during chronic case taking.',
      ],
      conclusion:
        'Suppression masks external warnings at the expense of internal vital organs, whereas homoeopathic palliation compassionately eases suffering when cure is beyond biological reach. Distinguishing the two protects the patient from deeper iatrogenic illness and upholds the highest mission of the physician (Aphorism 1).',
    },
  },
  {
    id: 'final-om-2018-p1-q1',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper I',
    year: 2018,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What do you mean by chronic diseases? How the miasmatic theory of chronic disease was developed by master Hahnemann? Discuss its classification in brief.',
    keywords: [
      'Chronic Diseases',
      'Organon Aphorism 72–81',
      'Theory of Chronic Miasms (1828)',
      'Psora',
      'Sycosis',
      'Syphilis',
      'Pseudo-chronic Diseases',
    ],
    answer: {
      definition:
        'According to Master Hahnemann (Organon, Aphorism 72), chronic diseases are those dynamic derangements of the vital force that arise from imperceptible beginnings, dynamically derange the living organism in their own peculiar manner, and gradually progress without self-limitation until the destruction of the organism unless arrested by appropriate antimiasmatic homoeopathic treatment.',
      introduction:
        'Despite establishing the Law of Similars in 1796 and publishing the Organon in 1810, Hahnemann observed over 12 years of rigorous clinical practice (1816–1828) that non-venereal chronic ailments improved only temporarily under well-chosen remedies and repeatedly relapsed with worsening severity. This clinical enigma led him to discover the **Theory of Chronic Miasms**, published in his landmark treatise *The Chronic Diseases, Their Peculiar Nature and Their Homoeopathic Cure* (1828).',
      classification: {
        summary: "Hahnemann's Classification of Chronic Diseases (Organon Aphorisms 74–80):",
        table: {
          headers: ['Category', 'Aphorism', 'Etiology & Core Nature', 'Management Principle'],
          rows: [
            [
              '1. Artificial Chronic Diseases (Drug Diseases)',
              '§ 74–76',
              'Produced by prolonged, heroic allopathic drugging (mercury, quinine, steroids, purgatives).',
              'Hardest to cure; withdraw offending drugs, supportive regimen, careful antidotal/homoeopathic care.',
            ],
            [
              '2. Pseudo-Chronic Diseases (Indispositions / Maintaining Causes)',
              '§ 77',
              'Caused by avoidable noxious influences—unhealthy diet, damp dwelling, overwork, alcohol, grief.',
              'Disappear spontaneously once the maintaining cause (causa occasionalis) is removed.',
            ],
            [
              '3. True Natural Chronic Diseases (Miasmatic)',
              '§ 78–80',
              'Arise from dynamic infection by three fundamental chronic miasms: **Psora**, **Sycosis**, and **Syphilis**.',
              'Never self-limiting; require deep-acting constitutional **antimiasmatic remedies**.',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Evolution & Development of Hahnemann’s Miasmatic Theory (1816–1828)',
          bullets: [
            '**The Clinical Problem (1816):** Hahnemann noticed that while acute diseases were cured swiftly by Homoeopathy, chronic diseases returned after every slight emotional shock, weather change, or dietary error, showing progressively fewer favorable responses.',
            '**Historical & Clinical Investigation:** Hahnemann traced complete life histories of hundreds of chronic patients and studied medical literature spanning centuries. He realized that isolated chronic complaints were merely **partial fragments of a deep-seated constitutional taint**.',
            '**Discovery of the Primordial Taint (Psora):** He noted that most non-venereal chronic sufferers had a personal or ancestral history of suppressed itchy vesicular skin eruptions ("the itch"). Driving this external safety valve inward left the internal dynamic miasm active.',
            '**Identification of Venereal Miasms:** Alongside Psora, he recognized two chronic venereal miasms—**Syphilis** (chancre miasm, characterized by ulceration and destruction) and **Sycosis** (fig-wart / gonorrhoeal miasm, characterized by overgrowth and infiltration).',
            '**Publication (1828):** After 12 years of silent verification and proving deep-acting antipsoric remedies (*Sulphur, Calcarea carb., Lycopodium, Sepia, Silicea, Graphites*), he published *The Chronic Diseases* in 1828 and incorporated the doctrine into the **4th Edition of the Organon (1829)**.',
          ],
        },
        {
          heading: '2. Overview of the Three Fundamental Chronic Miasms',
          table: {
            headers: ['Feature', 'Psora (The Mother of All Diseases)', 'Sycosis (Fig-wart Miasm)', 'Syphilis (Chancre Miasm)'],
            rows: [
              ['Primary Pathology', 'Functional derangement, hypersensitivity, deficiency (minus state).', 'Incoordination, hypertrophy, hyperplasia, fibrous/cystic overgrowth (plus state).', 'Ulceration, degeneration, necrosis, structural destruction (perversion).'],
              ['Primary External Manifestation', 'Itchy vesicular eruption on skin.', 'Fig-warts (condylomata) & thick greenish-yellow mucopurulent discharges.', 'Hard indurated painless chancre & buboes.'],
              ['Mental Sphere', 'Anxiety, fear, restlessness, philosophical alertness.', 'Suspicion, secrecy, fixed ideas, jealousy, cruelty.', 'Despair, suicidal impulse, dullness, memory loss, self-condemnation.'],
              ['Key Antimiasmatic Remedies', 'Sulphur, Psorinum, Calcarea carb., Lycopodium, Graphites.', 'Thuja, Medorrhinum, Natrum sulph., Nitric acid, Causticum.', 'Mercurius, Syphilinum, Aurum met., Kali iod., Lachesis.'],
            ],
          },
        },
        {
          heading: '3. Complex Miasms',
          bullets: [
            '**Mixed / Compound Miasms:** In modern clinical practice, single pure miasms are rare; patients commonly present with **Psoro-sycotic**, **Psoro-syphilitic** (Tubercular / Pseudo-psora described by J.H. Allen), or **Tri-miasmatic** states.',
            '**Prescribing Sequence:** Treat the **currently active (surface) miasm** first based on the present totality, then address the underlying layer as it emerges.',
          ],
        },
      ],
      clinicalImportance: [
        'Explains why acute remedies fail to prevent relapses in recurring allergies, asthma, eczema, arthritis, and autoimmune disorders.',
        'Directs selection of deep-acting **constitutional and intercurrent nosodes** (*Psorinum, Medorrhinum, Syphilinum, Tuberculinum*) to clear miasmatic blocks.',
        'Establishes prognosis and helps differentiate curable functional psoric states from destructive syphilitic pathology.',
      ],
      conclusion:
        "Hahnemann's classification of chronic diseases and his 12-year discovery of the miasmatic doctrine transformed Homoeopathy from symptomatic prescribing into true constitutional medicine capable of eradicating deep inherited and acquired predispositions to illness.",
    },
  },
  {
    id: 'final-om-2017-p2-q2',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2017,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What do you mean by mental diseases? How will you classify it? Describe the case taking of a mental case?',
    keywords: [
      'Mental Diseases',
      'Organon Aphorisms 210–230',
      'One-Sided Diseases',
      'Somatopsychic Origin',
      'Case Taking in Psychiatry',
      'Moral Hygiene',
    ],
    answer: {
      definition:
        'According to Dr. Samuel Hahnemann (Organon, Aphorisms 210–215), mental and emotional diseases do not constitute a class of illness sharply separated from physical diseases; rather, they are **one-sided corporeal diseases** in which the symptom of derangement of the mind and disposition has increased to such a predominance that bodily symptoms have receded into the background.',
      introduction:
        'Hahnemann was a pioneer of humane psychiatry—long before modern psychotherapy, he advocated gentle, non-violent treatment of mentally ill patients (e.g., his celebrated cure of Klockenbring). In Aphorisms 210 to 230 of the Organon, he systematically classified mental diseases into four clinical types and laid down exact rules for case taking, remedy selection, and psychological management.',
      classification: {
        summary: "Hahnemann's Four-Fold Classification of Mental Diseases (Aphorisms 215–227):",
        table: {
          headers: ['Type of Mental Disease', 'Aphorism', 'Mode of Onset & Mechanism', 'Therapeutic Approach'],
          rows: [
            [
              '1. Somatopsychic Mental Disease (from Corporeal Decline)',
              '§ 216–220',
              'Bodily disease declines rapidly or is suppressed (e.g., suppressed eruption/ulcer) and metastasizes to the mental plane as mania or melancholia.',
              'Antipsoric constitutional remedy selected on **combined totality** of previous bodily symptoms + present mental state.',
            ],
            [
              '2. Acute Insanity / Sudden Mental Outburst',
              '§ 221–223',
              'Sudden flare-up of latent internal psora triggered by fright, vexation, alcohol, or acute fever.',
              'First calm the acute storm with acute non-antipsoric remedies (*Aconite, Belladonna, Stramonium, Hyoscyamus*), followed by **antipsoric treatment** to prevent relapse.',
            ],
            [
              '3. Mental Diseases of Doubtful Origin',
              '§ 224',
              'Unclear whether caused by physical illness or poor upbringing/bad habits/emotional errors.',
              'Test with **friendly exhortation, sensible advice, and moral reasoning**: if it improves, origin is non-corporeal; if it worsens or persists, it is a corporeal miasmatic disease.',
            ],
            [
              '4. Psychosomatic Mental Diseases (Emotional Origin)',
              '§ 225–227',
              'Arise directly from prolonged grief, anxiety, fright, mortification, or emotional trauma, subsequently undermining bodily health.',
              'If recent: psychological support, diet, regimen, and remedies like *Ignatia* or *Staphysagria*. If longstanding: full **antipsoric treatment** as latent psora is awakened.',
            ],
          ],
        },
      },
      mainExplanation: [
        {
          heading: '1. Systematic Case Taking of a Mental Case (Aphorisms 217–220)',
          bullets: [
            '**Dual Information Collection:** Because a mentally disturbed patient often lacks insight, gives incoherent answers, or conceals delusions, the physician must obtain the **complete picture from two sources**: (a) detailed narration by close family members, attendants, and friends, and (b) careful direct observation of the patient.',
            '**Trace the Antecedent Physical History (§ 217–218):** Crucially, record the **exact bodily symptoms that existed before the mental illness broke out** (suppressed skin eruptions, ulcers, haemorrhoids, headaches, menstrual disorders, infections). Together with current mental symptoms, these form the complete curative totality.',
            '**Direct Clinical Observation:** Observe facial expression, posture, dress, eye contact, speech tempo (loquacity vs. mutism), psychomotor agitation or retardation, hallucinations, delusions, and reactions to bystanders.',
            '**Eliciting Emotional Triggers & Dispositional Shift:** Note the **exact change in temperament** compared to the patient’s healthy baseline (e.g., a formerly gentle person becoming suspicious or abusive). Record triggering life events (bereavement, humiliation, financial ruin, head injury).',
            '**Examination of Residual Physical Clues:** Examine sleep, appetite, thirst, thermal state, perspiration, bowel habits, menstrual rhythm, and subtle physical modalities that persist quietly beneath the mental state.',
          ],
        },
        {
          heading: '2. Humane Conduct & Auxiliary Management (Aphorisms 228–229)',
          bullets: [
            '**Strict Prohibition of Violence:** Hahnemann vehemently condemned corporal punishment, chains, cold-water shocks, and harsh scolding—such cruelty aggravates mania and drives melancholia into despair.',
            '**Tailored Psychological Demeanor:** Meet **furious mania** with calm fearlessness and firm composure; meet **doleful lamentation** with quiet compassion; meet **senseless chattering** with silent patience rather than mockery or argument.',
            '**Administration of Medicine (§ 228):** Because suspicious or uncooperative patients may refuse visible tablets, remedies may be given dissolved tastelessly in drinking water or milk without deception causing distress.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents prescribing solely on superficial acute mental rubrics by reminding clinicians to retrieve the **pre-existing physical totality**.',
        'Guides safe staging of acute psychotic exacerbations (acute calming remedy first → deep antipsoric follow-up to prevent recurrence).',
        'Integrates empathetic clinical psychiatry with individualized constitutional Homoeopathy.',
      ],
      conclusion:
        "Hahnemann's doctrine of mental diseases bridges mind and body as a single unified vital economy. Thorough case taking—combining antecedent bodily history, attendant observations, and compassionate clinical demeanor—enables lasting homoeopathic restoration of mental equilibrium.",
    },
  },
  {
    id: 'final-om-2017-p2-q3',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2017,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What do you mean by susceptibility? Describe its role in health, disease and cure following Dr. Close.',
    keywords: [
      'Susceptibility',
      'Dr. Stuart Close',
      'The Genius of Homoeopathy',
      'Posology',
      'Hyposusceptibility vs Hypersusceptibility',
      'Dynamic Reaction',
    ],
    answer: {
      definition:
        'According to Dr. Stuart Close (*The Genius of Homoeopathy*, Chapter VII), susceptibility is the general quality or capability of the living organism of receiving impressions and the power to react to stimuli—it is one of the fundamental attributes of life upon which all physiological functioning, disease causation, and therapeutic cure depend.',
      introduction:
        'Why do two people exposed to the same pathogen or climate respond completely differently, or why does one patient react violently to a 30C potency while another requires 10M? Dr. Stuart Close answered these questions through the biological law of **Susceptibility**, demonstrating that susceptibility governs health, disease, proving, contagion, and homoeopathic posology.',
      classification: {
        summary: 'States & Grades of Susceptibility (Dr. Stuart Close):',
        items: [
          '**1. Normal (Physiological) Susceptibility:** Balanced responsiveness to food, air, light, temperature, and normal life stimuli maintaining homeostasis.',
          '**2. Increased / Hypersusceptibility (Idiosyncrasy):** Exaggerated sensitivity to specific drugs, allergens, emotions, or potencies (seen in nervous temperaments, high-grade acute states, or *Nux vomica* / *Phosphorus* constitutions).',
          '**3. Diminished / Hyposusceptibility (Torpidity):** Sluggish or blunted reaction due to chronic miasms, heavy allopathic drugging, structural degeneration, or torpid constitution (*Opium*, *Carbo veg.*, *Laurocerasus*).',
          '**4. Absent Susceptibility:** Complete loss of reactive power—seen in irreversible terminal collapse or biological death.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Role of Susceptibility in Health',
          bullets: [
            '**Sustenance of Life:** Every vital function—digestion, assimilation, respiration, nerve conduction, and sensory perception—depends on the cells’ normal susceptibility to physiological stimuli.',
            '**Adaptive Equilibrium:** Healthy susceptibility allows the organism to adapt dynamically to seasonal shifts, exertion, and mental demands without breaking down into pathology.',
          ],
        },
        {
          heading: '2. Role of Susceptibility in Disease & Contagion',
          bullets: [
            '**Host Factor Over Mere Agent:** Microbes and environmental triggers act only when a **morbid susceptibility** exists in the host (correlating with Hahnemann’s Aphorism 31—inimical forces make us ill *only when our organism is sufficiently disposed and susceptible*).',
            '**Disease as Altered Susceptibility:** Morbid susceptibility is heightened specifically toward agents capable of producing similar symptoms; conversely, susceptibility to ordinary physiological stimuli decreases during illness.',
            '**Idiosyncrasy:** An extreme, individualized hypersusceptibility to particular substances (e.g., dust, roses, shellfish, or specific remedies) rooted in deep constitutional miasms.',
          ],
        },
        {
          heading: '3. Role of Susceptibility in Cure & Homoeopathic Posology',
          table: {
            headers: ['Modifying Factor of Susceptibility', 'Susceptibility Level', 'Recommended Potency & Repetition (Close)'],
            rows: [
              ['Age: Infants, children, vigorous youth', 'High susceptibility', 'Medium to high potencies act rapidly and cleanly.'],
              ['Age: Elderly, debilitated patients', 'Low / depleted susceptibility', 'Low to medium potencies; cautious repetition.'],
              ['Temperament: Nervous, sanguine, sensitive', 'Hypersensitive', 'Medium potencies (30C, 200C) or LM scale; avoid needless repetition.'],
              ['Temperament: Phlegmatic, sluggish, coarse', 'Low / torpid', 'Low potencies repeated or high potencies carefully spaced.'],
              ['Pathology: Functional / Mental / Acute', 'High reactive power', 'High potencies (200C, 1M, 10M) if similarity is exact.'],
              ['Pathology: Gross organic / Structural changes', 'Low / fragile reactive power', 'Low potencies (3X, 6X, 6C, 30C) to prevent fatal aggravation.'],
              ['Habit & Environment: Heavy drugging, occupational toxins', 'Blunted susceptibility', 'Lower potencies repeated, or intercurrent remedy (*Nux vom.*, *Opium*, *Sulphur*).'],
            ],
          },
        },
        {
          heading: '4. Law of Similars as Satisfaction of Morbid Susceptibility',
          bullets: [
            '**Therapeutic Saturation:** The diseased organism has a specific craving/susceptibility for the **similimum**. When the matching potency is given, it satisfies and extinguishes the morbid susceptibility, restoring normal physiological equilibrium.',
            '**Effect of Unnecessary Repetition:** Once the remedy has acted and lowered morbid susceptibility, premature repetition either fails to act or triggers unnecessary proving aggravation.',
          ],
        },
      ],
      clinicalImportance: [
        'Serves as the single most practical bedside guide for **potency selection and dose repetition** in daily clinical practice.',
        'Explains drug provings: healthy provers with high susceptibility yield rich, characteristic symptoms even from higher potencies.',
        'Warns clinicians to recognize **blunted susceptibility** caused by steroids, analgesics, or latent miasms and select appropriate intercurrent remedies (*Sulphur, Psorinum, Opium, Carbo veg.*).',
      ],
      conclusion:
        'As Dr. Stuart Close established, susceptibility is the living bridge linking health, disease, and cure. Judging the exact degree of a patient’s susceptibility is the key to mastering homoeopathic posology and achieving gentle, rapid, and permanent restoration of health.',
    },
  },
  {
    id: 'final-om-2016-p2-q1',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2016,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'What is the prognosis? Describe its different observations as per Kent.',
    keywords: [
      "Kent's 12 Observations",
      'Prognosis After Observing the Action of the Remedy',
      'Homoeopathic Aggravation',
      'Killer Aggravation',
      'Second Prescription',
      'Incurable vs Curable',
    ],
    answer: {
      definition:
        'Prognosis is the clinical forecast of the probable course, duration, curability, and final outcome of a disease. In Homoeopathy, Dr. James Tyler Kent formulated **12 Prognostic Observations** (*Lectures on Homoeopathic Philosophy*, Lecture XXXV) based on how the patient’s vital force responds after receiving the first prescription.',
      introduction:
        'Administering the first prescription is only the beginning of case management. The true test of a homoeopathic physician lies in accurately interpreting the patient’s reaction at follow-up—distinguishing favorable homoeopathic aggravation from disease progression, palliation, or proving. Kent’s 12 Observations provide a complete clinical matrix for reading prognosis and deciding the next step.',
      classification: {
        summary: 'Grouping of Kent’s 12 Observations by Prognostic Outcome:',
        items: [
          '**Unfavorable / Incurable Observations:** 1st, 2nd (partial), 5th, 7th, 10th.',
          '**Favorable / Curative Observations:** 3rd, 4th, 11th, 12th.',
          '**Diagnostic / Remedy-Selection Feedback:** 6th (too short relief), 8th (hypersensitive prover), 9th (proving action).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Complete Table of Kent’s 12 Observations, Inference & Management',
          table: {
            headers: ['Obs.', 'Clinical Reaction Observed', 'Prognostic Inference', 'Clinical Management / Next Step'],
            rows: [
              ['1st', 'Prolonged aggravation followed by final decline of the patient.', 'Incurable case; vital force exhausted; potency too high (deep antipsoric given in advanced organic disease).', 'Antidote immediately if possible; use only **low/medium potencies** for gentle palliation.'],
              ['2nd', 'Long aggravation followed by slow, final improvement.', 'Borderline chronic case with early tissue changes; slow but hopeful recovery.', 'Wait patiently (placebo); do **not** repeat until improvement completely ceases.'],
              ['3rd', 'Aggravation is quick, short, and strong, followed by rapid, lasting improvement.', 'Ideal reaction in a curable case with strong vital force and exact similimum.', 'Wait and watch (placebo); no interference.'],
              ['4th', 'No aggravation whatever, followed by steady recovery.', 'Ideal cure in functional/acute cases where potency exactly matched susceptibility.', 'Wait and watch; do not repeat unnecessarily.'],
              ['5th', 'Amelioration comes first, followed by aggravation.', 'Unfavorable: either case is incurable (only palliative action) OR remedy was superficial/partial similimum.', 'Re-evaluate case; if incurable, palliate gently; if curable, retake case for deeper similimum.'],
              ['6th', 'Too short relief of symptoms.', 'In acute cases: rapid structural threat; in chronic cases: maintaining cause/antidote present OR advanced organ damage.', 'Investigate obstacles to cure (coffee, drugs, lifestyle) and reassess organ pathology.'],
              ['7th', 'Full-time amelioration of symptoms, yet no special relief of the patient (general state unchanged).', 'Incurable structural limitation (e.g., single functioning kidney or fixed organic lesion); remedy only palliated.', 'Maintain realistic prognosis; continue gentle palliative care without high potencies.'],
              ['8th', 'Patient proves every remedy given (idiosyncratic hypersensitive prover).', 'Very difficult to cure; constitution extremely irritable/hypersensitive.', 'Use **low or LM potencies**, avoid frequent repetition; these patients make excellent provers.'],
              ['9th', 'Action of medicine upon healthy provers.', 'Demonstrates drug pathogenesis (useful for Materia Medica; confirms sensitivity).', 'Stop medicine and record proving symptoms carefully.'],
              ['10th', 'New symptoms appearing after the remedy.', 'Wrongly chosen remedy (dissimilar)—patient is proving the medicine rather than healing.', 'Wait to see if they subside; if severe, antidote and retake the case thoroughly.'],
              ['11th', 'Old symptoms are seen to reappear (in reverse order).', 'Highly favorable—true curative unwinding per **Hering’s Law**.', 'Do **not** interfere or prescribe on old symptoms; wait patiently (placebo).'],
              ['12th', 'Symptoms take the wrong direction (moving inward toward vital organs).', 'Dangerous **suppression / metastasis**; serious unfavorable prognosis.', 'Antidote the remedy at once and retake the complete case.'],
            ],
          },
        },
        {
          heading: '2. Clinical Distinction: Homoeopathic vs. Disease Aggravation',
          bullets: [
            '**Homoeopathic Aggravation (3rd Observation):** Temporary intensification of existing symptoms accompanied by a **sense of general well-being** (better sleep, calmer mind, improved appetite). Never interfere!',
            '**Disease Aggravation (1st & 12th Observations):** Worsening of symptoms accompanied by **decline in general vitality**, exhaustion, or inward spread to vital organs. Requires immediate intervention.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents the most common error in homoeopathic practice: **premature repetition or changing a well-acting similimum** during a 2nd, 3rd, or 11th observation.',
        'Protects terminally ill or organically compromised patients from fatal 1st-observation aggravations by guiding low-potency palliative selection.',
        'Forms the scientific foundation for making the **Second Prescription**.',
      ],
      conclusion:
        "Kent's 12 Observations convert follow-up consultation into a precise prognostic science. Mastering these twelve reactions empowers the homoeopathic physician to distinguish curative healing from suppression, protect fragile vital forces, and guide every chronic case to its best achievable outcome.",
    },
  },
  {
    id: 'final-om-2015-p2-q1',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2015,
    questionNumber: 'Q.1',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Describe the second prescription in detail.',
    keywords: [
      'Second Prescription',
      "Kent's Lecture XXXVI",
      'Repetition of First Remedy',
      'Antidote',
      'Complementary Remedy',
      'Cognate Remedy',
      'Change of Plan of Treatment',
    ],
    answer: {
      definition:
        'According to Dr. James Tyler Kent (*Lectures on Homoeopathic Philosophy*, Lecture XXXVI), the **Second Prescription** is the prescription made **after the first prescription has acted**—that is, only after the first remedy has produced a clear clinical response and its action has been carefully evaluated.',
      introduction:
        'Kent emphasized that a prescription given after an inactive or wrong first remedy is not a true second prescription—it is merely another attempt at the first prescription. The true second prescription is often more decisive and difficult than the first because it determines whether a chronic cure will be completed or spoiled.',
      classification: {
        summary: 'Seven Types of Second Prescription (Dr. J.T. Kent):',
        items: [
          '1. **Repetition of the First Remedy** (same or higher potency).',
          '2. **Antidote** to the first remedy.',
          '3. **Complementary Remedy** (completes the action of the first).',
          '4. **Cognate / Follow-well Remedy** (naturally follows in the curative sequence).',
          '5. **Intercurrent Remedy** (removes a miasmatic block or standstill).',
          '6. **Change of Remedy** (new symptom totality after partial cure).',
          '7. **Change of Plan of Treatment** (shifting from one miasmatic/constitutional layer to another).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Clinical Indications for Each Type of Second Prescription',
          table: {
            headers: ['Type of Second Prescription', 'Exact Clinical Indication', 'Practical Example & Rule'],
            rows: [
              [
                '1. Repetition of First Remedy',
                'Original symptoms return unchanged after a good period of improvement, and the symptom picture still matches the first remedy.',
                'Never repeat while improvement continues! Repeat only when improvement **definitely stops** and original symptoms begin returning.',
              ],
              [
                '2. Antidote',
                'First remedy caused severe prolonged aggravation (1st Obs.), wrong inward direction (12th Obs.), or troubling new proving symptoms (10th Obs.).',
                'Select an antidote strictly matching the **new/aggravated symptoms** (e.g., *Camphor*, *Nux vomica*, *Coffea*, or specific dynamic antidote).',
              ],
              [
                '3. Complementary Remedy',
                'An acute or superficial remedy relieved the crisis well, but a deeper chronic remedy is needed to complete the cure and prevent relapse.',
                '*Belladonna → Calcarea carb.*; *Aconite → Sulphur*; *Bryonia → Alumina / Natrum mur.*; *Pulsatilla → Silicea*; *Ignatia → Natrum mur.*',
              ],
              [
                '4. Cognate / Follow-well Series',
                'In deep chronic cases, one constitutional remedy clears its layer and naturally hands over to a closely related chronic remedy.',
                'Classic **Trio**: *Sulphur → Calcarea carb. → Lycopodium* (never reverse directly from Lycopodium to Sulphur without Calcarea).',
              ],
              [
                '5. Intercurrent Remedy',
                'Well-selected remedies act briefly or fail to hold improvement due to a deep miasmatic block (Psora, Sycosis, Syphilis, Tubercular).',
                'Use intercurrent antimiasmatic / nosode (*Sulphur, Psorinum, Tuberculinum, Medorrhinum, Syphilinum*) based on miasmatic totality.',
              ],
              [
                '6. Change of Remedy',
                'First remedy was a partial similimum; original symptoms are altered and a clear new symptom totality has emerged.',
                'Retake the fresh symptom totality completely without bias toward the previous remedy.',
              ],
              [
                '7. Change of Plan of Treatment',
                'Deep chronic case where one miasmatic layer (e.g., Psora) has resolved and a previously hidden miasm (e.g., Sycosis or Syphilis) surfaces.',
                'Shift from antipsoric series to antisycotic (*Thuja, Medorrhinum*) or antisyphilitic (*Mercurius, Aurum*) plan.',
              ],
            ],
          },
        },
        {
          heading: '2. Golden Rule: Wait and Watch (Placebo / Sac Lac)',
          bullets: [
            '**When NOT to Give a Second Prescription:** If the patient shows steady general improvement, brief homoeopathic aggravation, or reappearance of old symptoms per Hering’s Law, the wisest action is **Placebo (Saccharum lactis)**.',
            '**Consequence of Hasty Prescribing:** Giving a second remedy while the first is still acting mixes drug pictures, confuses the vital force, and turns a curable case into an intractable muddled case.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents chronic case spoilage caused by impatient repetition or alternating remedies.',
        'Harnesses classical **remedy relationships** (Complementary, Cognate, Antidote) to complete deep constitutional cures.',
        'Directly pairs with **Kent’s 12 Observations** to make follow-up prescribing structured and predictable.',
      ],
      conclusion:
        'The Second Prescription is the hallmark of clinical maturity in Homoeopathy. By waiting patiently while the first remedy acts and choosing accurately among repetition, antidote, complementary, cognate, or intercurrent remedies only when clearly indicated, the physician guides complex chronic cases to lasting cure.',
    },
  },
  {
    id: 'final-om-2014-p2-q4',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper II',
    year: 2014,
    questionNumber: 'Q.4',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Describe sycotic miasm in detail.',
    keywords: [
      'Sycotic Miasm',
      'Fig-wart Disease',
      'Incoordination & Overgrowth',
      'Gonorrhoeal Suppression',
      'Anti-sycotic Remedies',
      'Thuja & Medorrhinum',
    ],
    answer: {
      definition:
        'Sycosis (from the Greek *sykon* meaning fig) is one of the three fundamental chronic miasms discovered by Master Hahnemann, characterized pathologically by **incoordination, tissue infiltration, hyperplasia, fibrous/cystic overgrowth, and thick catarrhal discharges**, historically linked to the suppression of gonorrhoea or inherited as a constitutional predisposition.',
      introduction:
        'While Psora represents functional deficiency ("minus state") and Syphilis represents ulceration and destruction ("perversion"), Sycosis represents **excess, accumulation, and proliferation ("plus state")**. In modern clinical medicine, sycotic pathology manifests across chronic arthritis, fibroids, PCOS, warts, nasal polyps, asthma, and metabolic/cardiovascular sclerosis.',
      classification: {
        summary: 'Clinical Forms of Sycosis (J.H. Allen & H.A. Roberts):',
        items: [
          '**1. Acquired Sycosis:** Resulting from suppressed acute gonorrhoeal urethritis/discharge or cauterized genital condylomata.',
          '**2. Inherited (Hereditary) Sycosis:** Passed down across generations, presenting early in life as adenoids, recurrent humid asthma, warts, early obesity, or rheumatic tendency.',
          '**3. Complex Sycosis:** Combined with Psora (Psoro-sycotic—eczema + asthma/arthritis) or Syphilis (Syco-syphilitic—malignancy, deep fibrotic destruction).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Mental & Emotional Characteristics of Sycosis',
          bullets: [
            '**Suspicion, Secrecy & Deceit:** Tendency to hide weaknesses, secretive behavior, morbid suspicion, jealousy, and cunning.',
            '**Fixed Ideas & Obsessions:** Rigid thinking, obsessive-compulsive tendencies, brooding over past wrongs, and inability to forgive.',
            '**Impulsive Irritability & Cruelty:** Hurried, restless, impatient, quarrelsome; memory weak for recent events or names (forgets what was just about to be said).',
          ],
        },
        {
          heading: '2. Systemic Physical & Pathological Manifestations',
          table: {
            headers: ['System / Tissue', 'Characteristic Sycotic Pathology & Clinical Features'],
            rows: [
              ['Skin & Appendages', 'Warts (fig-warts, pedunculated, cauliflower-like, bleeding easily), moles, lipomas, keloids, thick corrugated/ribbed nails, oily greasy skin, fishy-odor sweat.'],
              ['Musculoskeletal & Joints', 'Chronic gouty or rheumatoid arthritis, gouty deposits, stiffness worse in damp/rainy weather and rest, **better by slow continued motion** (*Rhus tox., Medorrhinum*).'],
              ['Respiratory System', 'Humid bronchial asthma (worse in damp weather, better at seaside), nasal polyps, hypertrophied tonsils & adenoids, thick greenish-yellow mucopurulent catarrh.'],
              ['Genitourinary & Pelvis', 'Chronic prostatitis, urethral stricture, pelvic inflammatory disease (PID), uterine fibroids, ovarian cysts (PCOS), fishy/greenish leucorrhoea, renal/biliary calculi.'],
              ['Cardiovascular & Metabolic', 'Arteriosclerosis, hypertension, fluid retention/oedema, slow sluggish metabolism, morbid obesity, gout/hyperuricaemia.'],
            ],
          },
        },
        {
          heading: '3. Characteristic Modalities of Sycosis',
          bullets: [
            '**Aggravation (<):** Damp, humid, rainy weather; approaching storm; rest and initial motion; daytime (especially sunrise to sunset in *Medorrhinum*); suppression of discharges or warts; vaccinations.',
            '**Amelioration (>):** Slow, continued motion; dry clear weather; **at the seaside**; return of old physiological discharges; lying on abdomen (in *Medorrhinum*).',
          ],
        },
        {
          heading: '4. Principal Anti-Sycotic Remedies',
          bullets: [
            '**King of Anti-sycotics:** *Thuja occidentalis* (warts, fixed ideas, left-sided, bad effects of vaccination/suppressed gonorrhoea).',
            '**Sycotic Nosode:** *Medorrhinum* (extreme hurry, burning palms/soles, > seaside, knee-chest sleep position, history of gonorrhoea).',
            '**Other Major Remedies:** *Natrum sulphuricum* (hydrogenoid constitution, damp-weather asthma), *Nitricum acidum* (splinter pains, bleeding warts), *Causticum*, *Staphysagria*, *Sabina*, *Sepia*, *Dulcamara*, *Pulsatilla*.',
          ],
        },
      ],
      clinicalImportance: [
        'Explains why local surgical excision or chemical cauterization of warts, nasal polyps, or uterine fibroids frequently results in recurrence or systemic aggravation unless treated constitutionally.',
        'Guides weather- and modality-based prescribing (*Thuja, Natrum sulph., Medorrhinum, Dulcamara*) in damp-aggravated asthma and chronic rheumatism.',
        'Alerts clinicians to evaluate family and past history of suppressed discharges when remedies fail to hold.',
      ],
      conclusion:
        'Sycosis is the miasm of excess, infiltration, and incoordination. Recognizing its proliferative pathology, damp-weather modalities, and secretive mental state allows the homoeopath to uproot stubborn chronic growths, catarrhs, and arthritic conditions using deep-acting anti-sycotic remedies.',
    },
  },
  {
    id: 'final-om-2012-p1-q2',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper I',
    year: 2012,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'Define the term prophylaxis. How does it differ from the phenomenon of immunization of allopathy? Write a short note on the genus epidemicus of homoeopathy with examples.',
    keywords: [
      'Homoeoprophylaxis',
      'Genus Epidemicus',
      'Organon Aphorisms 100–102',
      'Immunization vs Homoeoprophylaxis',
      'Belladonna in Scarlet Fever',
      'Epidemic Totality',
    ],
    answer: {
      definition:
        'Prophylaxis refers to preventive medical measures aimed at protecting susceptible individuals from contracting a specific disease. **Homoeoprophylaxis** is the preventive administration of a homoeopathic remedy selected according to the Law of Similars (especially the **Genus Epidemicus**), whereas **Allopathic Immunization** induces specific humoral or cell-mediated immunity by administering antigens (vaccines) or preformed antibodies.',
      introduction:
        'Master Hahnemann introduced homoeopathic prophylaxis in **1799** during the scarlet fever epidemic in Königslutter, successfully protecting exposed children using *Belladonna* (published in *Cure and Prevention of Scarlet Fever*, 1801). In Aphorisms 33 (footnote) and 100–102 of the Organon, he established the scientific method of discovering the **Genus Epidemicus** during epidemic outbreaks.',
      classification: {
        summary: 'Types of Homoeoprophylaxis:',
        items: [
          '**1. Epidemic Prophylaxis (Genus Epidemicus):** Remedy determined from the collective symptom totality of an active epidemic (e.g., *Belladonna* for smooth scarlet fever).',
          '**2. Nosode Prophylaxis:** Use of specific potentized disease products when indicated (e.g., *Variolinum*, *Morbillinum*, *Pertussin*).',
          '**3. Constitutional Prophylaxis:** Deep antimiasmatic treatment strengthening general resistance and lowering hereditary susceptibility.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Homoeoprophylaxis vs. Allopathic Immunization',
          table: {
            headers: ['Parameter', 'Homoeoprophylaxis', 'Allopathic Immunization (Vaccination)'],
            rows: [
              ['Underlying Principle', 'Dynamic Law of Similars (*Similia Similibus Curentur*)—satisfies morbid susceptibility temporarily.', 'Immunological antigen-antibody stimulation (*Aequalia* / specific adaptive immunity).'],
              ['Substance Administered', 'Ultra-diluted, potentized dynamic remedy (plant, mineral, animal, or nosode).', 'Material biological preparation (killed/live-attenuated microbes, toxoids, subunits, mRNA).'],
              ['Mechanism of Action', 'Dynamic desensitization of host susceptibility to the prevailing epidemic influence.', 'Production of measurable specific antibodies (IgG/IgM) and memory B/T lymphocytes.'],
              ['Scope & Specificity', 'Epidemic-specific (changes if the epidemic genius changes) and holistic.', 'Strictly pathogen/serotype-specific (e.g., OPV only protects against Poliovirus).'],
              ['Route & Safety', 'Oral administration; non-toxic, no anaphylaxis or vaccine-derived infection.', 'Oral or parenteral injection; rare local soreness, fever, or hypersensitivity reactions.'],
              ['Duration & Verification', 'Short-term during active epidemic exposure; clinical epidemiological observation.', 'Long-lasting (years to lifelong); verifiable via serum antibody titres.'],
            ],
          },
        },
        {
          heading: '2. Short Note on Genus Epidemicus (Organon Aphorisms 100–102)',
          bullets: [
            '**Definition:** Genus Epidemicus is the single most indicated homoeopathic remedy that covers the **collective totality of characteristic symptoms** observed across multiple patients in a particular epidemic outbreak.',
            '**Method of Finding Genus Epidemicus (§ 101–102):** Never assume a new epidemic is identical to a past one. Carefully take **15–20 complete cases** from different patients in the current outbreak; combine their common and characteristic symptoms into a **composite portrait of the epidemic**; repertorize this collective totality to identify the 1–3 remedies matching the epidemic genius.',
            '**Why It Changes:** Each epidemic of even the same named disease (e.g., dengue or influenza) may present a different clinical genius depending on season, climate, and viral strain—hence the Genus Epidemicus must be determined freshly for each outbreak.',
          ],
        },
        {
          heading: '3. Classical Historical Examples of Genus Epidemicus',
          table: {
            headers: ['Epidemic Disease', 'Classical Genus Epidemicus Remedy', 'Historical Authority / Clinical Basis'],
            rows: [
              ['Scarlet Fever (Sydenham’s smooth variety)', '*Belladonna*', 'Hahnemann (1799, Königslutter)—bright red smooth rash, high fever, throbbing carotids.'],
              ['Asiatic Cholera (1831 Europe)', '*Camphora* (1st stage), *Cuprum met.*, *Veratrum album*', 'Hahnemann predicted remedies purely from symptom reports before seeing a single case.'],
              ['Influenza / Dengue-like Fevers', '*Gelsemium*, *Eupatorium perf.*, *Bryonia*, *Rhus tox.*', 'Determined by prevailing keynote (prostration/trembling vs. bone-breaking pain vs. thirst/dryness).'],
              ['Japanese Encephalitis (BCT Regime)', '*Belladonna*, *Calcarea carb.*, *Tuberculinum*', 'Used in community public health programmes in India (CCRH/Andhra Pradesh study).'],
              ['Typhus / Hospital Fever (1813)', '*Bryonia alba* and *Rhus toxicodendron*', 'Hahnemann successfully treated 180 cases in Leipzig with near-zero mortality.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'Provides a rapid, rational framework for managing community outbreaks without resorting to blind disease-name prescribing.',
        'Clarifies the complementary public health distinction: national immunization schedules must be respected as public health policy, while homoeoprophylaxis and Genus Epidemicus serve as valuable epidemic-management tools.',
        'Reinforces individualization—even during an epidemic, a patient showing unique individualized symptoms receives their personal similimum rather than a routine Genus Epidemicus.',
      ],
      conclusion:
        'Prophylaxis through the Genus Epidemicus exemplifies the scientific adaptability of Hahnemannian Homoeopathy. Distinct from material immunological vaccination, it relies on collective symptom totality to swiftly protect populations and guide acute epidemic therapeutics.',
    },
  },
  {
    id: 'final-om-2010-p1-q2',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper I',
    year: 2010,
    questionNumber: 'Q.2',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question: 'Describe the various methods of evaluation of symptoms.',
    keywords: [
      'Evaluation of Symptoms',
      'Organon Aphorism 153',
      "Kent's Method",
      "Boenninghausen's Method",
      "Boger's Method",
      'PQRS Symptoms',
      'Mental & Physical Generals',
    ],
    answer: {
      definition:
        'Evaluation (grading or ranking) of symptoms is the analytical process of determining the relative diagnostic and therapeutic value of each recorded symptom in a case so that the most characteristic, individualizing symptoms occupy the highest rank while common pathognomonic symptoms are placed lowest.',
      introduction:
        'Not all symptoms collected during case taking carry equal weight in selecting the homoeopathic similimum. Master Hahnemann laid the golden foundation in **Aphorism 153** by prioritizing the **more striking, singular, uncommon, and peculiar (characteristic / PQRS)** signs and symptoms. Later stalwarts—Dr. Kent, Dr. Boenninghausen, Dr. Boger, and Dr. Garth Boericke—developed structured methods of symptom evaluation suited to different types of clinical cases.',
      classification: {
        summary: 'Major Classical Methods of Symptom Evaluation:',
        items: [
          '1. **Hahnemannian Method** (Aphorism 153 — Characteristic vs. Common symptoms).',
          '2. **Kent’s Method** (Generals to Particulars — deductive hierarchy).',
          '3. **Boenninghausen’s Method** (Complete Symptom & Doctrine of Analogy — inductive).',
          '4. **Boger’s Method** (Pathological Generals & Causation / Time dimension).',
          '5. **Garth Boericke’s Method** (Basic vs. Determinative symptoms).',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Dr. J.T. Kent’s Method (From Generals to Particulars)',
          diagram: {
            title: "Kent's Pyramid of Symptom Hierarchy",
            ascii:
              '                         /\\\n' +
              '                        /1 \\   MENTAL GENERALS (Will -> Understanding -> Memory)\n' +
              '                       /----\\\n' +
              '                      /  2   \\  PHYSICAL GENERALS (Thermal, Cravings, Sleep, Menses)\n' +
              '                     /--------\\\n' +
              '                    /    3     \\ CHARACTERISTIC PARTICULARS (PQRS local symptoms)\n' +
              '                   /------------\\\n' +
              '                  /      4       \\ COMMON / PATHOGNOMONIC SYMPTOMS (Lowest value)\n' +
              '                 /________________\\',
            caption: 'Kent evaluates the patient as a whole (Generals) first, then narrows via Characteristic Particulars.',
          },
          bullets: [
            '**1st Rank — Mental Generals:** Highest rank, graded internally as: (a) **Will / Emotions** (love, hate, fears, jealousy, grief — *highest*), (b) **Understanding / Intellect** (delusions, illusions, hallucinations), (c) **Memory** (forgetfulness, mistakes in writing/speaking).',
            '**2nd Rank — Physical Generals:** Symptoms predicated of the whole person ("I feel...") — thermal reactions, desires/aversions, thirst, perspiration, sleep, menstrual generalities, and general modalities.',
            '**3rd Rank — Characteristic Particulars:** Local organ symptoms possessing striking modalities, strange sensations, or concomitants.',
            '**4th Rank — Common Symptoms:** Diagnostic symptoms shared by all patients with the disease (e.g., burning urine in UTI) — useful for disease diagnosis, least useful for remedy differentiation.',
          ],
        },
        {
          heading: '2. Dr. C. von Boenninghausen’s Method (Complete Symptom)',
          bullets: [
            '**Four Components of a Complete Symptom:** **Location** (anatomical site/side), **Sensation** (exact quality of pain/feeling), **Modality** (aggravation/amelioration — *given highest rank*), and **Concomitant** (unrelated co-existing symptom that individualizes the case).',
            '**Doctrine of Grand Generalization:** A modality strongly present in one part is generalized as true for the entire patient.',
            '**Best Clinical Application:** Cases lacking clear mental symptoms or dominated by strong physical modalities and concomitants.',
          ],
        },
        {
          heading: '3. Dr. C.M. Boger’s Method (Pathological Generals & Time)',
          bullets: [
            '**Key Priorities:** (1) **Causation & Time Dimension** (periodicity, onset, pace of disease), (2) **Pathological Generals** (tissue affinity, diathesis, discharges, haemorrhagic or suppurative tendency), (3) **General Modalities**, (4) **Mind**, (5) **Particulars**.',
            '**Best Clinical Application:** Advanced pathological cases with prominent tissue changes and clear time/causative factors.',
          ],
        },
        {
          heading: '4. Comparative Matrix of Evaluation Methods',
          table: {
            headers: ['Method', 'Highest Priority Symptom', 'Primary Repertory Aligned', 'Ideal Case Type'],
            rows: [
              ['Hahnemann (§ 153)', 'PQRS (Peculiar, Queer, Rare, Strange)', 'Direct Materia Medica', 'All acute and chronic cases.'],
              ['Kent', 'Mental Generals (Will → Intellect → Memory) & Physical Generals', 'Kent’s Repertory', 'Cases rich in mental & general symptoms.'],
              ['Boenninghausen', 'Modalities, Concomitants & Complete Symptom', 'BTPB', 'Cases with paucity of mentals but clear modalities & concomitants.'],
              ['Boger', 'Causation, Time & Pathological Generals', 'BBCR', 'Gross pathological cases with strong tissue affinities.'],
              ['Garth Boericke', 'Determinative Symptoms (vs. Basic disease symptoms)', 'Clinical / Boericke Repertory', 'Clinical bedside practice.'],
            ],
          },
        },
      ],
      clinicalImportance: [
        'Prevents mis-repertorization caused by entering common diagnostic rubrics (which yield huge polychrest lists without individualizing the patient).',
        'Allows the clinician to match the **right evaluation method** to the **type of case** (e.g., Kent for rich mentals, Boenninghausen for modality-rich physical cases, Boger for tissue pathology).',
        'Directly fulfills Aphorism 153 to construct a sharp, accurate **Totality of Symptoms**.',
      ],
      conclusion:
        'Evaluation of symptoms transforms raw case notes into a structured therapeutic portrait. By integrating Hahnemann’s PQRS principle with Kent’s, Boenninghausen’s, and Boger’s hierarchies according to each case’s clinical nature, the physician pinpoints the exact similimum consistently.',
    },
  },
  {
    id: 'final-om-2010-p1-q3',
    subjectId: 'organon',
    subjectName: 'Organon of Medicine & Philosophy',
    paper: 'Paper I',
    year: 2010,
    questionNumber: 'Q.3',
    marks: 20,
    university: 'Dr. Bhimrao Ambedkar University, Agra',
    question:
      'What is the totality of symptoms? Describe that removal of totality of symptom is the removal of the disease.',
    keywords: [
      'Totality of Symptoms',
      'Organon Aphorisms 6, 7, 8, 15, 17, 18',
      'Outwardly Reflected Picture',
      'Dynamic Vital Force',
      'Qualitative Totality',
      'Unprejudiced Observer',
    ],
    answer: {
      definition:
        'In the Organon of Medicine (Aphorism 7 & 18), the **Totality of Symptoms** is defined as the outwardly reflected, perceptibly recognizable composite picture of the internal dynamic derangement of the vital force—comprising all characteristic subjective and objective signs, sensations, modalities, mental state, causation, and miasmatic background of the sick individual.',
      introduction:
        'Dr. Stuart Close clarified that the totality of symptoms is **not a mere numerical arithmetic sum** of disconnected complaints, but a **logically organized, qualitative, unified portrait** of the sick person. Master Hahnemann proved across Aphorisms 6 to 18 that since internal disease is dynamic and invisible, removing the complete totality of symptoms necessarily removes the entire internal disease.',
      classification: {
        summary: 'Essential Constituents of a True Totality of Symptoms:',
        items: [
          '**1. Causation & Maintaining Factors:** Exciting cause (acute) and fundamental miasmatic cause (chronic).',
          '**2. Mental & Physical Generals:** Disposition, intellect, thermal state, cravings, sleep, general modalities.',
          '**3. Characteristic Particulars (PQRS):** Location, sensation, modality, and concomitant symptoms (§ 153).',
          '**4. Objective Pathological Signs:** Physical findings and laboratory evidence integrated with the dynamic picture.',
        ],
      },
      mainExplanation: [
        {
          heading: '1. Hahnemann’s Logical Proof: Removal of Totality = Removal of Disease',
          table: {
            headers: ['Aphorism', 'Core Hahnemannian Proposition', 'Logical Significance'],
            rows: [
              ['§ 6', 'The unprejudiced observer perceives nothing in disease except changes in health felt by the patient and observed by attendants/physician.', 'Symptoms are the sole perceptible language of disease.'],
              ['§ 7', 'In a disease with no obvious exciting/maintaining cause to remove, the **totality of symptoms** is the sole indication to direct the choice of remedy.', 'Totality is the only reliable guide to cure.'],
              ['§ 8', 'It is inconceivable and impossible that after all symptoms and perceptible phenomena are eradicated, disease should still remain in the interior.', 'Effect cannot vanish permanently while its dynamic cause remains active.'],
              ['§ 15', 'The affection of the morbidly deranged vital force and the totality of symptoms constitute **one inseparable whole** (they are one and the same).', 'Internal derangement and external totality are two faces of one reality.'],
              ['§ 17', 'Therefore, the cure is completed solely by the removal of the whole of the perceptible signs and symptoms—simultaneously restoring the internal vital force to health.', 'Removing the totality = annihilating the internal disease.'],
            ],
          },
        },
        {
          heading: '2. Important Distinction: True Removal vs. Artificial Suppression',
          bullets: [
            '**Dynamic Eradication (True Cure):** When the **similimum** removes the entire totality—mental, general, and local symptoms together in accordance with Hering’s Law—health is permanently restored.',
            '**Why Local Removal Is NOT Cure:** Removing one isolated symptom (e.g., suppressing fever with antipyretics or clearing eczema with ointment) does **not** remove the totality; it leaves the internal vital derangement intact and pushes it to deeper organs.',
            '**Necessity of Removing Causa Occasionalis (§ 7 Footnote):** Mechanical/maintaining causes (foreign body in eye, poison in stomach, tight bandage) must first be removed physically before applying the symptom totality.',
          ],
        },
      ],
      clinicalImportance: [
        'Prevents narrow organ-based or disease-name prescribing by keeping the physician focused on the **whole sick individual**.',
        'Establishes clear criteria for judging complete cure—cure is achieved only when **both** local pathology and general/mental deviations resolve together.',
        'Forms the indispensable foundation for both **Materia Medica matching** and **Repertorisation**.',
      ],
      conclusion:
        'Because the deranged vital force and the totality of symptoms are an inseparable unity (Aphorism 15), the complete dynamic eradication of the totality of symptoms through the similimum is, by logical and biological necessity, the complete removal of the internal disease itself.',
    },
  },
];
