import type { AnswerRegistry } from '../paperTypes';

export const ORGANON_ANSWERS: AnswerRegistry = {
  om_health_concept_modifying: {
    title: 'Concept of Health & Factors Modifying Health (Organon §9)',
    definition:
      'In **Aphorism 9** of the *Organon of Medicine*, Hahnemann states that *"in the healthy condition of man, the spiritual vital force (autocracy), the dynamis that animates the material body (organism), rules with unbounded sway, and retains all the parts of the organism in admirable, harmonious, vital operation, as regards both sensations and functions, so that our indwelling, reason-gifted mind can freely employ this living, healthy instrument for the higher purposes of our existence."*',
    sections: [
      {
        heading: 'Homoeopathic Philosophical Attributes of Health',
        bullets: [
          '**Dynamic Equilibrium:** Health is not merely anatomical intactness; it is the harmonious dynamic governance of sensations and functions by the untuned **Vital Force**.',
          '**Freedom on Three Planes (Kent & Vithoulkas):** Freedom from pain on the physical plane, freedom from emotional turmoil on the emotional plane, and clarity/creativity on the mental plane enabling the **"higher purposes of existence"**.',
          '**Homeostasis & Adaptive Capacity:** A healthy organism maintains dynamic equilibrium against normal climatic, dietary, and psychosocial variations.',
        ],
      },
      {
        heading: 'Factors Modifying Health (§4, §5, §77, §259–263)',
        table: {
          headers: ['Category', 'Modifying Factors'],
          rows: [
            ['1. Constitutional & Hereditary', 'Inherited miasmatic predisposition (Psora, Sycosis, Syphilis), individual susceptibility, temperament, and age/sex.'],
            ['2. Exciting & Maintaining Causes (§5, §77)', 'Unwholesome diet, sedentary habits, impure air/water, damp dark dwellings, excessive physical/mental overexertion, alcohol/narcotics, and persistent emotional grief/stress.'],
            ['3. Environmental & Climatic', 'Extremes of heat, cold, humidity, barometric shifts, atmospheric pollution, and seasonal epidemics.'],
            ['4. Iatrogenic Factors (§74–76)', 'Suppression of external eruptions/discharges and prolonged heroic crude drug dosing causing artificial chronic drug diseases.'],
          ],
        },
      },
    ],
    conclusion:
      'Health is the harmonious sway of the vital principle; preserving health requires both constitutional balance and removal of avoidable exciting and maintaining obstacles (§4).',
  },

  om_evaluation_of_symptoms: {
    title: 'Evaluation & Grading of Symptoms (Kent, Boenninghausen, Boger & Hahnemann)',
    definition:
      'Evaluation of symptoms is the analytical process of **assessing the relative clinical value and rank of each recorded symptom** in order to separate rare, individualizing characteristics from common diagnostic symptoms and construct the true **Totality of Symptoms**.',
    sections: [
      {
        heading: '1. Hahnemann’s Foundation (Organon §153)',
        bullets: [
          'Hahnemann instructs the physician to focus primarily on the **"more striking, singular, uncommon and peculiar (characteristic) signs and symptoms"** of the case, because common pathognomonic symptoms (e.g., fever, weakness, headache) belong to almost every disease and drug.',
        ],
      },
      {
        heading: '2. Dr. J.T. Kent’s Hierarchical Method (General to Particular)',
        table: {
          headers: ['Rank / Category', 'Sub-Classification (Highest to Lowest Priority)', 'Examples'],
          rows: [
            ['**1. Mental Generals** (Highest)', '(a) **Will / Emotions** (loves, hates, fears, jealousy, grief)\n(b) **Intellect / Understanding** (delusions, confusion)\n(c) **Memory** (forgetfulness, mistakes in speech)', 'Consolation aggravates (*Nat. mur.*); Fear of death predicting the hour (*Aconite*).'],
            ['**2. Physical Generals**', 'Symptoms predicated of **"I"** (the whole patient): **Thermal reaction** (chilly/hot), **Cravings & Aversions**, **Thirst**, **Sleep & Dreams**, **Menstrual generals**, **General Modalities**, **Discharges & Perspiration**.', 'Craves salt; worse 4–8 PM (*Lycopodium*); hot patient, worse warm room (*Pulsatilla*).'],
            ['**3. Characteristic Particulars**', 'Uncommon, strange, rare, or well-qualified local symptoms with distinct modalities or concomitants.', 'Right-sided throbbing headache from sunrise to sunset relieved by sleep (*Sanguinaria*).'],
            ['**4. Common Symptoms** (Lowest)', 'Pathognomonic disease symptoms shared by most patients with the diagnosis.', 'Thirst and elevated temperature in typhoid; cough in bronchitis.'],
          ],
        },
      },
      {
        heading: '3. Boenninghausen’s Method & 4. Boger’s Method',
        bullets: [
          '**Boenninghausen’s Method (Doctrine of Complete Symptom & Analogy):** Evaluates symptoms by **Location, Sensation, Modalities (highest value), and Concomitants**, generalizing modalities across the entire patient.',
          '**C.M. Boger’s Method (Pathological Generals):** Emphasizes **Causation, Time & Thermal Modalities, Tissue Affinities / Pathological Generals** (e.g., haemorrhagic diathesis, induration, suppuration), and striking keynote sensations.',
        ],
      },
    ],
    conclusion:
      'Skillful symptom evaluation transforms a raw case record into a sharp, individualized prescribing totality — using Kent’s hierarchy when mentals/generals dominate, and Boenninghausen/Boger when modalities, concomitants, and tissue pathologies lead.',
  },

  om_totality_of_symptoms: {
    title: 'Totality of Symptoms & Why Its Removal Equals Removal of Disease (§6, §7, §8, §17)',
    definition:
      'In **Aphorism 7**, Hahnemann defines the **Totality of Symptoms** as *"this outwardly reflected picture of the internal essence of the disease, that is, of the affection of the vital force"* — which must be the **sole means** whereby the disease makes known what remedy it requires.',
    sections: [
      {
        heading: 'Nature of True Totality (Logical vs. Numerical Sum)',
        bullets: [
          'As Stuart Close explains, totality is **not a mere haphazard numerical catalogue** of complaints; it is an **organic, logically synthesized portrait** combining Causation, Mental & Physical Generals, Characteristic Particulars (§153), Modalities, and Concomitants.',
          'Each symptom acquires meaning in relation to the whole patient (e.g., time, thermal state, emotional disposition, and miasmatic background).',
        ],
      },
      {
        heading: 'Why Removal of the Totality of Symptoms Is Removal of Disease (§8 & §17)',
        bullets: [
          '**Aphorism 8:** *"It is not conceivable, nor can it be proved by any experience in the world, that, after removal of all the symptoms of the disease and of the entire collection of the perceptible phenomena, there should or could remain anything else besides health."* Once the dynamic internal derangement of the vital force is restored, its outward reflection (symptoms) disappears — and conversely, complete genuine disappearance of all symptoms (without suppression) proves internal cure.',
          '**Aphorism 17:** Since cure can only follow annihilation of the totality of perceptible signs and symptoms, the physician has only to remove the totality in order to extinguish the internal morbid alteration simultaneously.',
          '**Critical Distinction from Suppression:** Removing one isolated local symptom (e.g., applying steroid ointment to eczema) is **suppression**, NOT removal of the totality; true cure removes the **entire totality** from within outward.',
        ],
      },
    ],
  },

  om_disease_and_totality: {
    title: 'Homoeopathic Concept of Disease & Totality of Symptoms (§6–17)',
    definition:
      'In Homoeopathy (**§11–13**), disease is **not a material entity** residing inside an organ, but a **dynamic, spirit-like derangement of the Vital Force** caused by a morbific inimical agent, expressing itself externally through perceptible morbid sensations and functions (**Totality of Symptoms**).',
    sections: [
      {
        heading: 'Key Principles of the Homoeopathic Concept of Disease',
        bullets: [
          '**Dynamic Origin (§11):** When a person falls ill, it is primarily the immaterial, self-acting vital force that is dynamically deranged.',
          '**Unity of Cause & Expression (§12–15):** The internal dynamic derangement and the external totality of symptoms constitute **an inseparable unity**; tissue pathology is the *result* (ultimate) of prior dynamic disturbance, not its primary cause.',
          '**Individualized Expression:** Because every person’s constitution and miasmatic background differ, the "same" nosological disease manifests uniquely in each patient.',
          '**Totality of Symptoms (§7, §8, §17):** The outwardly reflected picture of the deranged vital force is the **sole guide** to selecting the similimum; extinguishing this entire totality genuinely restores health.',
        ],
      },
    ],
  },

  om_kents_12_observations: {
    title: "Prognosis After Remedy Administration — Dr. J.T. Kent's Twelve Observations",
    definition:
      'After administering the first homoeopathic prescription, the physician must carefully observe the patient’s **vital reaction** over time without premature interference. Dr. J.T. Kent systematized these clinical reactions into **Twelve Prognostic Observations** (*Lectures on Homoeopathic Philosophy*, Lecture 35).',
    sections: [
      {
        heading: "Summary Table of Kent's Twelve Observations",
        table: {
          headers: ['Obs. #', 'Observed Remedy Reaction', 'Prognosis & Clinical Interpretation', 'Physician Action'],
          rows: [
            ['**1**', 'Prolonged aggravation and final decline of patient.', '**Unfavourable / Incurable** (vital force too weak; potency too high or deep pathology).', 'Antidote if needed; shift to gentle low-potency palliation.'],
            ['**2**', 'Long aggravation, followed by final slow improvement.', '**Good (Favourable)** — deep constitutional action in chronic case nearing structural change.', '**Wait and watch**; do NOT repeat or interfere.'],
            ['**3**', 'Quick, short, strong aggravation followed by rapid, long-lasting improvement.', '**Best / Ideal Prognosis** — high vitality, functional/curable case, exact similimum.', '**Wait** (placebo only) while improvement holds.'],
            ['**4**', 'Full improvement **without any aggravation** whatsoever.', '**Ideal / Excellent** — potency & dose exactly matched patient’s susceptibility in functional illness.', '**Do not disturb**; allow cure to complete.'],
            ['**5**', '**Amelioration comes first**, followed soon by **aggravation**.', '**Unfavourable** — either case is incurable (remedy only palliated) OR remedy was superficial/partial.', 'Re-evaluate case depth & totality carefully.'],
            ['**6**', '**Too short relief** of symptoms (relapse quickly).', '**Unfavourable / Structural Barrier** — rapid vital exhaustion in chronic cases (or maintaining cause / antidote like coffee/camphor).', 'Check for maintaining causes/antidotes; assess organ pathology.'],
            ['**7**', 'Full-time amelioration of symptoms, yet **no special relief of the patient** (general vitality/pathology stagnant).', '**Guarded / Palliative Only** — advanced organic limits restrict full restoration.', 'Continue gentle constitutional/palliative support.'],
            ['**8**', 'Some patients **prove every remedy** they take.', '**Hypersensitive / Idiosyncratic** (often incurable if advanced, or overly sensitive nervous temperament).', 'Use very low/moderate potencies or LM scale; wait patiently.'],
            ['**9**', 'Action of medicines upon **provers** (healthy individuals).', '**Proving Observation** — confirms pure drug pathogenesis for Materia Medica.', 'Record carefully; stop dosing if accidental proving occurs in clinic.'],
            ['**10**', '**New symptoms appear** after the remedy.', '**Unfavourable** — remedy was **wrongly selected** (patient is proving the unindicated drug).', 'Stop remedy; wait for proving to subside (or antidote) and retake case.'],
            ['**11**', '**Old symptoms reappear** (in reverse order of arrival).', '**Very Good / Curative** — obeys **Hering’s Law of Cure**.', '**Wait strictly** (give placebo); never prescribe for returning old symptoms unless prolonged/severe.'],
            ['**12**', 'Symptoms take the **wrong direction** (from periphery/skin inward to vital organs like heart/lungs/brain).', '**Dangerous / Suppression** — remedy is acting unfavourably/suppressively.', '**Antidote immediately** to protect vital organs.'],
          ],
        },
      },
    ],
    conclusion:
      'Mastering Kent’s Twelve Observations prevents the commonest prescribing error — repeating or changing a well-chosen remedy prematurely — and guides safe clinical prognosis.',
  },

  om_kent_good_prognosis: {
    title: "Kent's Observations Indicating Good / Favourable Prognosis",
    definition:
      'Among Dr. J.T. Kent’s Twelve Observations, **Observations 2, 3, 4, and 11** signify a distinctly favourable, curative response of the Vital Force following the homoeopathic similimum.',
    sections: [
      {
        heading: 'Detailed Analysis of Favourable Prognostic Observations',
        bullets: [
          '**Observation 2 (Long Aggravation → Final Slow Improvement):** Occurs in deep-seated chronic cases with early tissue changes; indicates the remedy has reached the miasmatic core and slow structural repair is possible. *Action:* Wait patiently; never antidote or repeat.',
          '**Observation 3 (Quick, Short, Strong Aggravation → Rapid Long Improvement):** Classic true **Homoeopathic Aggravation (§157–161)** showing robust vitality, no serious organic destruction, and exact similimum selection. *Action:* Wait with placebo.',
          '**Observation 4 (Amelioration Without Any Aggravation):** The **ideal Hahnemannian cure (§2)** — gentle, rapid, permanent restoration when potency and dose precisely match susceptibility. *Action:* Do not interfere.',
          '**Observation 11 (Reappearance of Old Symptoms):** Suppressed/old symptoms return briefly in **reverse order of their original appearance** (Hering’s Law), proving centrifugal curative reversal. *Action:* Reassure patient and give placebo only.',
        ],
      },
    ],
  },

  om_kent_obs_constitutional: {
    title: "Kent's Observations Related to Constitutional Prescribing",
    sections: [
      {
        heading: 'Key Observations in Deep Constitutional Cases',
        bullets: [
          '**Observation 2 (Long aggravation followed by slow improvement):** Classic deep anti-miasmatic constitutional reaction in long-standing chronic cases.',
          '**Observation 3 (Short sharp aggravation followed by prolonged general improvement):** Ideal constitutional response in vigorous patients.',
          '**Observation 4 (Steady improvement without aggravation):** Perfect constitutional matching of remedy and potency.',
          '**Observation 11 (Return of old suppressed symptoms in reverse order):** Gold-standard confirmation that a deep constitutional remedy is unwinding chronic miasmatic layers along Hering’s Law.',
        ],
      },
    ],
  },

  om_kent_obs_wrong_medicine: {
    title: "Kent's Observations Related to Wrong Selection of Medicine",
    sections: [
      {
        heading: 'Clinical Signs of an Unindicated / Wrong Remedy',
        bullets: [
          '**Observation 10 (Appearance of New Symptoms):** The clearest proof that the prescription was **not homoeopathic** — the patient is experiencing a drug proving of the wrong medicine. *Action:* Stop medicine, wait or antidote, and re-evaluate totality.',
          '**Observation 12 (Symptoms Move in Wrong Direction — Outside to Inside):** Superficial complaints disappear while deeper vital organs (heart, lungs, CNS) worsen — indicating a dangerous suppressive/wrong prescription. *Action:* **Antidote immediately**.',
          '**Observation 5 (Amelioration First, Followed by Aggravation):** In curable cases, indicates a superficial/partial remedy that only palliated temporarily rather than covering the deep totality.',
        ],
      },
    ],
  },

  om_kent_obs_aggravation: {
    title: "Kent's Observations Related to Homoeopathic Aggravation",
    sections: [
      {
        heading: 'Observations 1, 2, and 3',
        bullets: [
          '**Observation 1 (Prolonged aggravation → final decline):** Fatal/dangerous aggravation in incurable cases with destroyed vital organs given too high a potency.',
          '**Observation 2 (Long aggravation → final slow improvement):** Borderline chronic cases with incipient tissue change; slow favourable reaction.',
          '**Observation 3 (Quick, short, strong aggravation → rapid lasting improvement):** True **Homoeopathic Aggravation (§157–161)** — temporary slight intensification of existing symptoms confirming exact similimum and strong vitality.',
        ],
      },
    ],
  },

  om_kent_obs_placebo: {
    title: "Kent's Observations Calling for Placebo (Sac. Lac.) Prescribing",
    sections: [
      {
        heading: 'When "Wait and Watch" (Placebo) Is Mandatory',
        bullets: [
          'In **Observations 2, 3, 4, and 11**, the Vital Force is actively carrying out curative reaction. Repeating the remedy prematurely will spoil the case and trigger medicinal aggravation.',
          'Prescribing **Placebo (*Saccharum lactis*)** satisfies the patient’s expectation of ongoing medication while giving the physician an uninterrupted window to observe the full trajectory of cure (Kent: *"The second best remedy in Homoeopathy is Sac. Lac."*).',
        ],
      },
    ],
  },

  om_kent_obs_2: {
    title: "Kent's Observation No. 2",
    sections: [
      {
        heading: 'Long Aggravation Followed by Final Slow Improvement',
        bullets: [
          '**Meaning:** Occurs in deep chronic diseases where early tissue changes have begun; the vital force struggles for weeks before turning the corner.',
          '**Prognosis:** **Favourable (guardedly good)** — the patient can still be restored gradually if handled carefully.',
          '**Kent’s Suggestion:** **Do NOT repeat the remedy** and do not panic/antidote during the aggravation; wait patiently with placebo and avoid jumping to very high potencies prematurely.',
        ],
      },
    ],
  },

  om_kent_obs_6: {
    title: "Kent's Observation No. 6",
    sections: [
      {
        heading: 'Too Short Relief of Symptoms',
        bullets: [
          '**Meaning:** Marked rapid relief occurs immediately after the remedy, but symptoms relapse abnormally quickly (e.g., within hours in an acute case or days in a chronic case).',
          '**Causes & Prognosis:** In **chronic cases**, signals either structural/organic damage exhausting the vital reaction (**unfavourable**) OR an **external maintaining cause / antidote** (coffee, camphor, occupational toxin). In **acute inflammatory cases**, indicates rapid progression requiring closer follow-up.',
          '**Kent’s Suggestion:** First inspect lifestyle/antidotes; if none exist, evaluate deeper organ pathology and avoid excessive high potencies.',
        ],
      },
    ],
  },

  om_kent_obs_9: {
    title: "Kent's Observation No. 9",
    sections: [
      {
        heading: 'Action of Medicines Upon Provers',
        bullets: [
          '**Meaning:** Healthy sensitive provers develop characteristic drug symptoms when testing potentized substances, forming the pure **Homoeopathic Materia Medica** (§105–145).',
          '**Clinical Suggestion:** Healthy provers often feel invigorated after proving; conversely, oversensitive patients who accidentally prove clinical remedies must be managed gently with lower/moderate potencies and longer intervals.',
        ],
      },
    ],
  },

  om_kent_obs_11: {
    title: "Kent's Observation No. 11",
    sections: [
      {
        heading: 'Old Symptoms Reappear',
        bullets: [
          '**Meaning:** Previously suppressed or past complaints return temporarily in the **reverse order of their original appearance** while the patient feels generally better mentally and physically.',
          '**Prognosis:** **Excellent / Curative** — direct proof of **Hering’s Law of Cure** unwinding deeper miasmatic layers.',
          '**Kent’s Suggestion:** **Never interfere or prescribe** for these returning old symptoms; reassure the patient and prescribe **Placebo** while they resolve spontaneously.',
        ],
      },
    ],
  },

  om_modus_operandi: {
    title: 'Modus Operandi of Homoeopathic Cure (§29)',
    definition:
      '**Modus operandi** (literally *"mode of operating"*) explains the dynamic mechanism by which a homoeopathic similimum extinguishes natural disease inside the living organism (**Organon §29**).',
    sections: [
      {
        heading: 'Hahnemann’s Dynamic Explanation (§26–29)',
        bullets: [
          '**Step 1 (Substitution):** The administered potentized similimum produces a **slightly stronger, very similar artificial medicinal disease** that occupies the exact same sphere of the Vital Force as the weaker natural disease.',
          '**Step 2 (Extinction of Natural Disease):** By the Therapeutic Law of Nature (**§26**), the weaker natural dynamic affection is permanently extinguished by the stronger similar medicinal affection.',
          '**Step 3 (Self-Limiting Medicinal Action):** Because the medicinal dose is minute and short-lived, its artificial action rapidly subsides, leaving the Vital Force free to exert its **secondary curative reaction** and return completely to health.',
        ],
      },
    ],
  },

  om_causa_occasionalis: {
    title: 'Causa Occasionalis (Exciting & Maintaining Cause — §7)',
    definition:
      'In the footnote to **Aphorism 7**, Hahnemann defines ***causa occasionalis*** as any obvious **external exciting or maintaining cause** that initiates or perpetuates an ailment and must be removed first before expecting medicinal cure.',
    sections: [
      {
        heading: 'Hahnemann’s Classic Examples (§7 Footnote)',
        bullets: [
          'Removing strong-smelling flowers causing fainting/hysteria; extracting a foreign body from the cornea causing ophthalmia; loosening a tight bandage threatening gangrene; ligating a wounded bleeding artery; removing a stone from the bladder; evacuating ingested poison (belladonna berries) from the stomach.',
          '**Clinical Principle:** *"Tolle causam"* — an intelligent physician removes the maintaining cause first; medicine is indicated only for the dynamic morbid derangement remaining afterward.',
        ],
      },
    ],
  },

  om_indisposition: {
    title: 'Indisposition (Organon §150)',
    definition:
      'In **Aphorism 150**, Hahnemann defines **indisposition** as a slight, transient alteration in health of very recent onset caused by minor dietary indiscretion, exposure, or fatigue — **not a fully developed disease** requiring medicinal intervention.',
    sections: [
      {
        heading: 'Management & Clinical Importance',
        bullets: [
          '**Treatment (§150):** Corrected simply by **slight alteration in diet and regimen** (rest, hydration, fresh air) without administering medicines.',
          '**Why Important:** Unnecessary dosing for mild indisposition disturbs the vital force and confuses subsequent prescribing.',
        ],
      },
    ],
  },

  om_similimum: {
    title: 'Similimum',
    definition:
      'The **Similimum** (from Latin *simillimus* — *"most similar"*) is the **single homoeopathic medicine** whose pathogenetic symptom totality in healthy human provers matches the **individual patient’s characteristic totality of symptoms** most closely in essence, modality, and miasmatic depth.',
    sections: [
      {
        heading: 'Hallmarks of the True Similimum',
        bullets: [
          'Covers **Mental Generals, Physical Generals, and Peculiar Characteristics (§153)** — not merely the diagnostic name.',
          'Produces swift, gentle, permanent cure (**§2**) following Hering’s Law without suppression.',
          'Distinct from a merely *"similar"* (partial) remedy, which only palliates superficially or shifts symptoms without eradicating the root susceptibility.',
        ],
      },
    ],
  },

  om_similar_vs_similimum: {
    title: 'Difference Between Similar and Similimum',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Similar Remedy (Partial Similimum)', 'Similimum (Exact Match)'],
          rows: [
            ['Symptom Match', 'Covers only superficial, common, or regional particulars.', 'Covers the complete individualizing totality (Mentals, Physical Generals, §153 peculiars & miasm).'],
            ['Curative Depth', 'Produces only temporary palliation, partial relief, or accessory proving symptoms.', 'Eradicates the underlying dynamic derangement permanently (**§2**).'],
            ['Prognostic Pattern', 'Often yields Kent’s Obs 5, 6, or 10.', 'Yields Kent’s favourable Obs 2, 3, 4, or 11.'],
          ],
        },
      },
    ],
  },

  om_mmp_vs_materia_peccans: {
    title: 'Difference Between Materia Medica Pura and Materia Peccans',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Materia Medica Pura', 'Materia Peccans'],
          rows: [
            ['Definition', 'Hahnemann’s authentic compilation of **pure, unadulterated drug symptoms** obtained exclusively by proving single medicines on **healthy human beings**.', 'Old-school humoral/allopathic concept of an assumed **tangible morbid "peccant matter"** (bad humours, toxins, phlegm) believed to cause disease.'],
            ['Homoeopathic View', 'The indispensable scientific foundation for selecting the similimum (§143–145).', 'Rejected by Hahnemann (**§13** & Introduction) — disease is **dynamic**, not a material humour to be purged by bloodletting or emetics.'],
          ],
        },
      },
    ],
  },

  om_therapeutic_law_nature: {
    title: "Therapeutic Law of Nature (Nature's Law of Cure — §26)",
    definition:
      'In **Aphorism 26**, Hahnemann states the Homoeopathic Law of Nature: **"A weaker dynamic affection is permanently extinguished in the living organism by a stronger one, if the latter (whilst differing in kind) is very similar to the former in its manifestations."**',
    sections: [
      {
        heading: 'Natural Proofs & Therapeutic Application (§26–51)',
        bullets: [
          '**Physical Analogy (§26 Footnote):** Bright sunlight obscures Jupiter at dawn; stronger mournful grief replaces minor sorrow; snuff removes a mild odour.',
          '**Biological/Clinical Proofs (§38–46):** Cowpox protects against or extinguishes similar Smallpox; Measles temporarily suspends dissimilar Whooping cough (**§38**) but permanently cures a similar chronic herpetic eruption (**§46**).',
          '**Why Medicinal Agents Beat Natural Diseases (§30–34):** Natural similar diseases are rare and uncontrollable; potentized homoeopathic medicines are always available, accurately doseable in strength, and short-acting — making *Similia Similibus Curentur* a reliable, universal therapeutic law.',
        ],
      },
    ],
  },

  om_vital_force: {
    title: 'Role of Vital Force in Health, Disease and Cure (§9–16)',
    definition:
      'The **Vital Force** (*Lebenskraft* / Vital Principle in the 6th edition) is the **immaterial, spirit-like, dynamic, autocratic, instinctual, and unintelligent energy** that animates the material human organism and maintains life (§9–10).',
    sections: [
      {
        heading: 'Threefold Role in Health, Disease & Cure',
        table: {
          headers: ['State', 'Role of Vital Force (Organon Reference)'],
          rows: [
            ['**1. In Health (§9–10)**', 'Rules with unbounded harmonious sway, coordinating all sensations and physiological functions so the mind can freely pursue higher purposes. Without it, the body is dead and decays chemically (§10).'],
            ['**2. In Disease (§11–15)**', 'Initially dynamically deranged by an inimical morbific agent; expresses its untunement externally as morbid sensations and functions (**Totality of Symptoms**). Because it is unintelligent/instinctual, it cannot cure chronic diseases unaided.'],
            ['**3. In Cure (§16, §29)**', 'Can only be restored to harmony by equally **dynamic, potentized homoeopathic remedies** acting upon the nervous/vital plane, evoking a curative vital reaction that extinguishes natural disease.'],
          ],
        },
      },
    ],
    conclusion:
      'Hahnemann’s Vital Force doctrine unifies homoeopathic physiology, dynamic pathology, drug potentization, and gentle cure into a coherent vitalistic philosophy.',
  },

  om_case_taking: {
    title: 'Homoeopathic Case Taking: Definition, Aims, Precautions, Procedure & Utility (§83–104)',
    definition:
      'Homoeopathic case taking is the systematic, empathetic, and unprejudiced art of **eliciting, observing, and recording the complete individualized portrait of a sick person** (mental, physical, miasmatic, and environmental) to establish the **Totality of Symptoms** (§83–104).',
    sections: [
      {
        heading: 'Qualities & Precautions of the Physician (§83–89)',
        bullets: [
          '**Three Essential Qualifications (§83):** Freedom from prejudice (*unprejudiced observer*), sound senses, and fidelity/attention in tracing the picture of disease.',
          '**Listening Without Interruption (§84):** Allow the patient and attendants to narrate complaints in their **own exact expressions** without interrupting, unless they stray completely off topic.',
          '**Avoid Leading Questions (§87):** Never ask questions suggesting a "yes/no" answer (e.g., ask *"How does heat affect you?"* rather than *"Are you worse from heat?"*).',
          '**Recording Format (§85):** Write every symptom on a **fresh line** with ample margin for later additions and modalities.',
        ],
      },
      {
        heading: 'Step-by-Step Procedure (§84–104)',
        bullets: [
          '**1. Spontaneous Narrative (§84–85):** Patient’s chief complaints in own words.',
          '**2. Completing Each Symptom (§86–88):** Probe exact **Location, Sensation, Modalities, Concomitants, and Extensions** for every symptom.',
          '**3. Physician’s Objective Observation (§90):** Note facial expression, posture, demeanour, tongue, skin, discharges, and physical examination findings.',
          '**4. Chronic Case Specifics (§91–98):** Document prior drug suppression, diet, domestic life, occupation, emotional shocks, past/family miasmatic history, and private symptoms with utmost tact.',
          '**5. Acute & Epidemic Cases (§99–102):** Record rapid onset, exciting causes, and collective symptoms across multiple patients to determine the *Genus Epidemicus*.',
        ],
      },
      {
        heading: 'Clinical Utility',
        bullets: [
          'Enables exact **individualization** and **repertorization**, distinguishes curable from incurable cases, exposes maintaining obstacles (§7), and creates a permanent baseline for follow-up evaluation (Kent’s 12 Observations) and second prescriptions (§104).',
        ],
      },
    ],
  },

  om_susceptibility: {
    title: 'Susceptibility (Stuart Close)',
    definition:
      'Stuart Close defines **Susceptibility** as **"the general quality or capability of the living organism of receiving impressions; the power to react to stimuli"** — a fundamental attribute of all living matter.',
    sections: [
      {
        heading: 'Factors Modifying Susceptibility & Types',
        bullets: [
          '**Types:** (1) Normal physiological susceptibility (to air, food, water), (2) Morbid susceptibility (predisposition to disease/miasms), (3) Medicinal/Therapeutic susceptibility (responsiveness to the similimum).',
          '**Modifiers:** **Age** (highest in children/young adults, lower in elderly), **Constitution & Temperament** (nervous/sanguine high; phlegmatic/torpid low), **Habit & Environment** (toxins, narcotics, suppressive drugs blunt susceptibility), **Pathological State** (functional cases have high susceptibility; advanced structural pathology has low susceptibility).',
        ],
      },
    ],
  },

  om_susceptibility_reaction_immunity: {
    title: 'Comparison of Susceptibility, Vital Reaction & Immunity (Stuart Close)',
    definition:
      'In homoeopathic philosophy (Stuart Close, *The Genius of Homoeopathy*), **Susceptibility**, **Vital Reaction**, and **Immunity** represent three interconnected functional expressions of the living Vital Force.',
    sections: [
      {
        heading: 'Detailed Comparison Table',
        table: {
          headers: ['Aspect', 'Susceptibility', 'Vital Reaction', 'Immunity'],
          rows: [
            ['Definition', 'Capability of the living organism to **receive impressions** and respond to stimuli (food, microbes, remedies).', 'Dynamic **secondary counter-action** of the Vital Force opposing any primary disease or medicinal impression (§63–65).', 'State of **specific or constitutional non-susceptibility** / resistance against a morbific agent.'],
            ['Role in Health', 'Enables nutrition, adaptation, and growth.', 'Maintains physiological homeostasis.', 'Prevents infection despite exposure to ubiquitous microbes.'],
            ['Role in Disease', 'Morbid susceptibility (miasmatic terrain) permits infection/illness to take hold.', 'Produces fever, inflammation, and outward symptoms attempting to restore balance.', 'Temporary or permanent breakdown of resistance allows clinical disease.'],
            ['Role in Cure', 'Therapeutic susceptibility allows the similimum to act — **governs potency & dose selection**.', '**Actual curative engine** — the vital force’s curative rebound after the similimum.', 'True constitutional cure restores lasting natural resistance against relapse.'],
          ],
        },
      },
    ],
  },

  om_susceptibility_posology: {
    title: 'Susceptibility in Relation to Homoeopathic Posology (Potency & Dose)',
    definition:
      'Susceptibility is the **supreme governing law of homoeopathic posology** (Stuart Close): the degree of a patient’s susceptibility dictates the optimal potency, size of dose, and frequency of repetition.',
    sections: [
      {
        heading: 'Direct Relationship Rules (Close & Kent)',
        table: {
          headers: ['Patient Susceptibility Level', 'Clinical Profile', 'Recommended Potency & Repetition'],
          rows: [
            ['**High Susceptibility**', 'Young, vigorous, nervous/sensitive temperament; functional/mental illnesses; clear exact similimum.', '**Medium to High potencies** (200C, 1M, 10M) in infrequent single doses (or gentle LM potencies if oversensitive).'],
            ['**Moderate Susceptibility**', 'Average adult chronic cases with moderate vitality and early pathology.', '**Moderate potencies** (30C, 200C) with careful observation.'],
            ['**Low / Blunted Susceptibility**', 'Elderly, coarse/torpid constitution, heavy drug suppression, advanced gross tissue pathology (cancer, organ failure).', '**Low potencies** (Q, 3X, 6C, 12C, 30C) repeated more frequently as needed; **avoid high potencies** (risk of Kent Obs. 1).'],
          ],
        },
      },
    ],
  },

  om_complete_symptom: {
    title: 'Complete Symptom (Boenninghausen)',
    definition:
      'According to Baron von Boenninghausen, a **Complete Symptom** is one that clearly specifies **four essential elements**: **Location, Sensation, Modalities (aggravation/amelioration), and Concomitants**.',
    sections: [
      {
        heading: 'Four Components with Example',
        bullets: [
          '**1. Location:** Exact anatomical part/side affected (e.g., *Right supraorbital region*).',
          '**2. Sensation:** Character of pain or complaint (e.g., *Bursting, throbbing pain*).',
          '**3. Modalities:** Circumstances making it worse or better — time, temperature, position, motion (e.g., *Worse sunrise to sunset, light, noise; better lying in dark room & after sleep*).',
          '**4. Concomitants:** Seemingly unrelated accompanying symptoms occurring simultaneously (e.g., *Bilious vomiting and profuse clear urination*). *(Example matches Sanguinaria canadensis)*.',
        ],
      },
    ],
  },

  om_concomitant: {
    title: 'Concomitant Symptom',
    definition:
      'A **concomitant symptom** is an accessory symptom that occurs **simultaneously with, immediately before, or immediately after** the chief complaint, yet has **no obvious physiological or pathological connection** with it (Boenninghausen).',
    sections: [
      {
        heading: 'Clinical Value & Classical Examples',
        bullets: [
          '**Prescribing Value:** Because concomitants cannot be explained by the disease diagnosis alone, they belong to the **individual patient** (§153) and act as decisive differentiators between closely competing remedies.',
          '**Examples:** **Toothache accompanied by earache** (*Plantago*); **Chill with intense thirst for large quantities** (*Bryonia* / *Nat. mur.*) vs. **high fever with complete thirstlessness** (*Pulsatilla*, *Apis*); **Headache relieved by profuse urination** (*Gelsemium*, *Ignatia*).',
        ],
      },
    ],
  },

  om_ideal_cure: {
    title: 'Ideal Cure (Organon §2)',
    definition:
      'In **Aphorism 2**, Hahnemann defines the **highest ideal of cure** as **"rapid, gentle and permanent restoration of the health, or removal and annihilation of the disease in its whole extent, in the shortest, most reliable, and most harmless way, on easily comprehensible principles."**',
    sections: [
      {
        heading: 'Essential Criteria of Ideal Cure',
        bullets: [
          '**Rapid:** Achieved in the shortest time compatible with the nature of the disease (minutes/hours in acute; steady progressive healing in chronic).',
          '**Gentle:** Without violent purging, bleeding, pain, or severe medicinal aggravation.',
          '**Permanent:** Eradicates the root susceptibility/miasm so the disease does not relapse or metastasize.',
          '**Harmless & Principled:** Based on reproducible natural laws (*Similia Similibus Curentur*, single simple minimum dose) rather than guesswork.',
        ],
      },
    ],
  },

  om_chronic_disease_miasms: {
    title: 'Chronic Diseases: Evolution of Miasmatic Theory, Classification & Treatment Plan (§78–81)',
    definition:
      'True chronic diseases (**§78**) are deep-seated, progressively worsening constitutional illnesses arising from **chronic miasms** (*Psora, Sycosis, Syphilis*) that the unaided Vital Force can never extinguish on its own.',
    sections: [
      {
        heading: 'How Master Hahnemann Developed the Miasmatic Theory (1816–1828)',
        bullets: [
          '**Clinical Observation of Relapse:** Despite applying *Similia* accurately, Hahnemann observed that non-venereal chronic patients improved initially but repeatedly relapsed with new or worse symptoms.',
          '**12 Years of Unremitting Investigation (1816–1828):** By painstakingly tracing entire life histories of hundreds of chronic cases, Hahnemann discovered that all non-venereal chronic ailments traced back to a single deep constitutional taint — **Psora** (historically associated with suppressed itchy skin eruptions) — alongside the two venereal miasms, **Sycosis** and **Syphilis**, published in *The Chronic Diseases* (1828).',
        ],
      },
      {
        heading: 'Classification of Chronic Diseases (§74–81)',
        table: {
          headers: ['Class', 'Sub-Types & Origin'],
          rows: [
            ['**1. Artificial Chronic Diseases (§74–76)**', 'Iatrogenic diseases produced by prolonged heroic/crude allopathic drugging — hardest to cure.'],
            ['**2. Pseudo-Chronic (Inappropriate) Diseases (§77)**', 'Maintained solely by avoidable unhealthy lifestyle, diet, damp housing, grief, or toxins — recover once maintaining causes are removed.'],
            ['**3. True Natural Chronic Diseases (§78–81)**', 'Caused by **3 Chronic Miasms**: (a) **Psora** (non-venereal, 7/8ths of all chronic diseases), (b) **Sycosis** (fig-wart / gonorrhoeal), (c) **Syphilis** (venereal chancre).'],
          ],
        },
      },
      {
        heading: 'Brief Treatment Plan for a Chronic Disease',
        bullets: [
          '1. Take an exhaustive chronic case history including past suppressions and family miasmatic background (§83–98).',
          '2. Remove all maintaining causes and regulate diet/regimen (§7, §259–263).',
          '3. Identify the **predominant active miasm** on the surface and prescribe the individualized **anti-miasmatic similimum** (single remedy, minimum dose).',
          '4. Wait patiently (Kent’s Observations); follow with complementary/intercurrent remedies (or nosodes like *Psorinum, Medorrhinum, Syphilinum, Tuberculinum* when well-chosen remedies fail to hold) until all miasmatic layers are cleared.',
        ],
      },
    ],
  },

  om_prophylaxis_genus_epidemicus: {
    title: 'Homoeopathic Prophylaxis vs. Allopathic Immunization & Genus Epidemicus',
    definition:
      '**Prophylaxis** is the preventive administration of medical measures to protect healthy individuals against impending disease. In Homoeopathy, prophylaxis employs potentized remedies (**Genus Epidemicus**, specific preventives, or nosodes) selected on *Similia* to lower dynamic susceptibility.',
    sections: [
      {
        heading: 'Homoeopathic Prophylaxis vs. Allopathic Immunization',
        table: {
          headers: ['Feature', 'Homoeopathic Prophylaxis', 'Allopathic Immunization (Vaccination)'],
          rows: [
            ['Principle', 'Law of Similars (*Similia*) — dynamic modulation of host susceptibility.', 'Antigen-antibody immunological stimulation (humoral/cellular memory).'],
            ['Agent Used', 'Ultra-diluted potentized remedies (*Genus Epidemicus*, nosodes).', 'Live attenuated/killed microbes, toxoids, or recombinant subunits.'],
            ['Specificity', 'Individualized to current epidemic symptom-totality; adaptable to novel outbreaks rapidly.', 'Strictly pathogen/strain-specific (requires prior vaccine development).'],
            ['Adverse Reactions', 'Virtually zero material toxicity or allergic anaphylaxis.', 'Occasional fever, local soreness, rare hypersensitivity; requires cold chain.'],
          ],
        },
      },
      {
        heading: 'Genus Epidemicus (§100–102) & Classical Prophylactic Examples',
        bullets: [
          '**Determination (§100–102):** Examine several patients at different stages of an epidemic; pool all characteristic symptoms into one **collective epidemic portrait**; select the single remedy matching this collective totality.',
          '**4 Classic Prophylactic Medicines with Indications:**',
          '1. ***Belladonna*** — Smooth **Scarlet fever** (Hahnemann’s landmark 1799 prophylaxis) & acute congestive encephalitis (JE BCT protocol).',
          '2. ***Camphora / Cuprum met. / Veratrum alb.*** — **Asiatic Cholera** (Hahnemann 1831 — sudden collapse, cramps, rice-water stools).',
          '3. ***Eupatorium perfoliatum*** — **Dengue & Chikungunya** outbreaks (severe bone-breaking pains, chill 7–9 AM, bilious vomiting).',
          '4. ***Lathyrus sativus / Variolinum / Influenzinum*** — Historically used as epidemic preventives for poliomyelitis, smallpox, and seasonal influenza respectively.',
        ],
      },
    ],
  },

  om_posology_potency_repetition: {
    title: 'Homoeopathic Posology: Criteria for Selection of Potency & Repetition of Dose',
    definition:
      '**Posology** (Greek *posos* = how much) is the doctrine of **dose**, encompassing the selection of **potency**, **quantity/form of dose**, and **repetition of dose** (§245–248, §275–283).',
    sections: [
      {
        heading: 'Criteria for Selection of Potency (Close, Kent & Roberts)',
        table: {
          headers: ['Criterion', 'Low Potency (Q, 3X–12C)', 'Medium Potency (30C–200C)', 'High Potency (1M–CM)'],
          rows: [
            ['**1. Susceptibility**', 'Low / dull / blunted susceptibility; elderly or heavily drugged.', 'Moderate average susceptibility.', 'High susceptibility; sensitive, vigorous, young patients.'],
            ['**2. Nature & Seat of Disease**', 'Gross structural/organic pathology, terminal/incurable cases, organ remedies.', 'Subacute, moderate chronic, mixed functional-structural.', 'Purely functional, acute dynamic, deep mental/emotional states.'],
            ['**3. Clarity of Similimum**', 'Partial / organ-affinity / palliative match.', 'Good clear match on generals & particulars.', 'Unmistakable, crystal-clear keynote + mental/general similimum.'],
            ['**4. Nature of Drug**', 'Inert vegetable/tincture organ remedies (*Crataegus, Ceanothus, Sabal*).', 'Most polychrests.', 'Deep inert substances unlocked by potentization (*Silicea, Lycopodium, Nat. mur., Sepia*), nosodes.'],
          ],
        },
      },
      {
        heading: 'Principles of Repetition of Dose (§245–248)',
        bullets: [
          '**5th Edition Rule (§245–247):** Give a **single dose** and **wait** as long as perceptible improvement continues; repeat ONLY when improvement ceases and original symptoms begin returning.',
          '**6th Edition (50-Millesimal / LM Potencies — §246–248):** Medicines dissolved in water and succussed slightly before each spoonful (modifying the degree of potency slightly each time) allow safe daily/frequent repetition in chronic cases without aggravation.',
          '**Acute Emergencies:** Rapid, intense acute illnesses (cholera, croup, high fever) exhaust remedy action swiftly and permit frequent repetition (every 15 min – 2 hrs) until reaction starts, then lengthen intervals immediately.',
        ],
      },
    ],
  },

  om_nosodes_utility: {
    title: 'Nosodes: Definition, Utility & Four Important Nosodes with Indications',
    definition:
      '**Nosodes** (Greek *nosos* = disease) are potentized homoeopathic medicines prepared from **pathological disease products, diseased tissues, secretions, or microbial cultures**, thoroughly sterilized and dynamized so they are completely safe and non-infectious.',
    sections: [
      {
        heading: 'Clinical Utility in Homoeopathic Prescribing',
        bullets: [
          '**1. Constitutional / Similimum:** Prescribed directly whenever the patient’s symptom totality matches the proved pathogenesis of the nosode.',
          '**2. Intercurrent / Miasmatic Block-Clearer:** Administered when well-selected remedies fail to act or hold due to an underlying latent miasm (e.g., *Psorinum, Medorrhinum, Syphilinum, Tuberculinum*).',
          '**3. "Never Well Since" (NWS) Cases:** When chronic ill health traces directly back to a past infection (e.g., *Influenzinum*, *Diphtherinum*, *Pertussin*).',
          '**4. Epidemic Prophylaxis & Few-Symptom Cases:** Used judiciously when clear characteristic symptoms are scarce.',
        ],
      },
      {
        heading: 'Four Key Nosodes & Clinical Indications',
        table: {
          headers: ['Nosode', 'Source & Miasm', 'Keynote Clinical Indications'],
          rows: [
            ['**1. Psorinum**', 'Seropurulent scabies vesicle fluid (**Psora**)', 'Extreme chilliness (wears overcoat in summer), hopeless despair of recovery, filthy offensive discharges/sweat, hungry at night during headache, worse winter & cold air.'],
            ['**2. Medorrhinum**', 'Gonorrhoeal urethral virus (**Sycosis**)', 'Time passes too slowly (hurried, anxious), memory weak for names/words, **better at seashore**, sleeps in knee-chest position, fiery burning of palms/soles, severe asthma/arthritis.'],
            ['**3. Syphilinum**', 'Syphilitic chancre virus (**Syphilis**)', '**All pains worse sunset to sunrise (night)**, linear pains along long bones, compulsive hand-washing, hopeless depression, congenital bone/dental/ulcerative deformities.'],
            ['**4. Tuberculinum**', 'Tubercular lung abscess (**Tubercular / Pseudo-psora**)', 'Cosmopolitan desire to travel/change, takes cold from slightest draft, symptoms constantly changing, profuse night sweats, emaciation despite good appetite, ringworm, recurrent bronchitis.'],
          ],
        },
      },
    ],
  },

  om_constitution_types: {
    title: 'Constitution: Definition & Four Classical Types with Indicated Medicines',
    definition:
      '**Constitution** refers to the **inherited and acquired physical structure, physiological temperament, biochemical make-up, and reactive tendencies** of an individual that govern their susceptibility to disease and response to remedies.',
    sections: [
      {
        heading: 'Four Major Constitutional Types (Grauvogl & Classical Typology)',
        table: {
          headers: ['Constitutional Type', 'Key Structural & Physiological Features', 'Indicated Medicines'],
          rows: [
            ['**1. Hydrogenoid (Grauvogl)**', 'Excess tissue water retention; **worse damp weather, rain, living near water**, foggy climate; sycotic predisposition (asthma, warts, rheumatic stiffness).', '*Natrum sulph.*, *Thuja*, *Dulcamara*, *Rhus tox.*, *Aranea diadema*'],
            ['**2. Oxygenoid (Grauvogl)**', 'Excess oxidation & tissue breakdown; thin, lean, restless, rapid metabolism, haemorrhagic/ulcerative tendency; worse before storms & changes of weather.', '*Phosphorus*, *Iodum*, *Tuberculinum*, *Arsenicum alb.*, *Fluoric acid*'],
            ['**3. Carbonitrogenoid (Grauvogl)**', 'Retained carbon/nitrogen wastes, sluggish oxidation; obese/plump, chilly, sluggish digestion, skin eruptions, gouty/psoric tendency.', '*Sulphur*, *Calcarea carb.*, *Graphites*, *Lycopodium*, *Carbo veg.*'],
            ['**4. Phosphoric / Carbonic / Fluoric (Vannier / Nebel)**', '**Carbonic:** Short, stout, rigid, slow (*Calc. carb.*).\n**Phosphoric:** Tall, slender, delicate, artistic (*Calc. phos., Phos.*).\n**Fluoric:** Asymmetric, hyper-flexible joints, dental/bone dystrophy (*Calc. fluor., Fluoric acid*).', '*Calc. carb.*, *Calc. phos.*, *Calc. fluor.*'],
          ],
        },
      },
    ],
  },

  om_one_sided_disease: {
    title: 'One-Sided Diseases (Diseases with Few Symptoms — Organon §172–184)',
    definition:
      'In **Aphorisms 172–174**, Hahnemann defines **one-sided diseases** as chronic or acute maladies that present **very few prominent symptoms** (only one or two principal complaints obscuring the remaining picture), making initial similimum selection difficult.',
    sections: [
      {
        heading: 'Types of One-Sided Diseases (§174)',
        bullets: [
          '**1. Internal One-Sided Diseases:** Predominantly a single internal physical complaint (e.g., chronic headache of years, old diarrhoea, old cardialgia).',
          '**2. External (Local) One-Sided Diseases (§185–203):** Chronic external lesions on skin/extremities (e.g., warts, ulcers, eczema) representing localized expressions of an internal miasm.',
          '**3. Mental One-Sided Diseases (§210–230):** Physical symptoms recede while mental derangement dominates.',
        ],
      },
      {
        heading: 'Hahnemann’s Rules for Treating Diseases with Few Symptoms (§175–184)',
        bullets: [
          '**Rule 1 (§175):** First verify whether the paucity of symptoms is merely due to **superficial case taking**; re-examine thoroughly.',
          '**Rule 2 (§176–177):** If truly few symptoms exist, prescribe the **most similar available remedy (partial similimum)** matching those few definite signs.',
          '**Rule 3 (§178–180):** Occasionally this first remedy cures completely; more often it brings out **accessory symptoms** (previously hidden latent symptoms of the patient’s disease combined with mild medicinal signs).',
          '**Rule 4 (§181–184):** Take a **fresh complete case record** incorporating the newly unfolded symptoms and prescribe the **second, now truly accurate similimum**; repeat this unfolding process until complete cure is achieved.',
        ],
      },
    ],
  },

  om_individualization: {
    title: 'Individualization in Homoeopathy (§82, §118, §153)',
    definition:
      '**Individualization** is the cornerstone principle of Homoeopathy whereby **each sick person is treated as a unique individual** — never as a diagnostic label — and every remedy is differentiated from every other remedy by its unmistakable peculiar characteristics.',
    sections: [
      {
        heading: 'Two Pillars & Clinical Application',
        bullets: [
          '**1. Individualization of the Patient (§82):** Two patients diagnosed with "Bronchial Asthma" or "Migraine" require completely different remedies based on their mental disposition, thermal state, cravings/aversions, modalities, concomitants, and miasm.',
          '**2. Individualization of the Remedy (§118):** Every single medicine possesses a unique, irreplaceable pathogenetic genius (*no two remedies are substitutes/surrogates for each other*).',
          '**Clinical Example:** In Pneumonia — *Bryonia* (worse slightest motion, dry cough, irritable, thirsty for large cold drinks) vs. *Phosphorus* (tall, anxious, tight chest, craves ice-cold water, rust-coloured sputum) vs. *Antimonium tart.* (coarse rattling mucus, drowsy, cyanotic, unable to expectorate).',
        ],
      },
    ],
  },

  om_suppression_palliation: {
    title: 'Suppression vs. Homoeopathic Palliation',
    definition:
      '**Suppression** is the artificial driving inward or superficial removal of external/secondary manifestations (skin eruptions, discharges, sweats, warts) by local ointments, cautery, or antipathic drugs, forcing the disease deeper onto vital organs. **Homoeopathic Palliation** is the gentle, compassionate relief of suffering in **truly incurable, terminal, or advanced structural cases** using similar remedies in safe potencies without harming the patient.',
    sections: [
      {
        heading: 'Comparison: Suppression vs. Palliation',
        table: {
          headers: ['Criterion', 'Suppression', 'Homoeopathic Palliation'],
          rows: [
            ['Direction of Disease', 'Moves **wrong way** (outside → inside; less vital → more vital organ, e.g., eczema → asthma).', 'Relieves acute suffering peacefully **without driving pathology inward**; respects vital limits.'],
            ['Intent & Indication', 'Unintended/harmful result of crude antipathic or topical local treatment in curable cases.', 'Deliberate, humane relief strictly in **incurable / terminal / gross structural diseases** (e.g., advanced cancer, end-stage heart failure).'],
            ['Patient’s General Well-Being', 'Patient feels **worse generally** (vitality declines, new deeper illnesses emerge).', 'Patient feels **more comfortable, calmer, sleeps better** with minimal pain.'],
            ['Homoeopathic Ethics', '**Strictly condemned** by Hahnemann (§59–60, §201–203).', '**Ethically justified & compassionate** when true cure is biologically impossible (Kent).'],
          ],
        },
      },
    ],
  },

  om_eliminating_symptoms: {
    title: 'Eliminating Symptoms',
    definition:
      'An **eliminating symptom** (popularized by Margaret Tyler & John Weir) is a **strong, unequivocal, high-grade General symptom** (usually thermal reaction, striking mental general, or marked modality) used at the start of repertorization to immediately narrow down the pool of candidate remedies.',
    sections: [
      {
        heading: 'Utility & Precautions',
        bullets: [
          '**Examples:** Extreme chilliness (*Psorinum, Silicea, Hepar*), intense heat (*Pulsatilla, Sulphur, Apis*), marked aggravation from consolation (*Nat. mur., Sepia*), or strict 4–8 PM aggravation (*Lycopodium*).',
          '**Danger of Over-Elimination:** Never use a weakly recorded or uncertain symptom as an eliminating rubric — if the true similimum happens to be omitted from that sub-rubric in the repertory, you will mistakenly eliminate the curative medicine.',
        ],
      },
    ],
  },

  om_vital_reaction: {
    title: 'Vital Reaction (§63–65)',
    definition:
      'Vital reaction (**Secondary Action**, §63–65) is the automatic, conservative **counter-response exerted by the living Vital Force** to oppose and neutralize the primary impression of any morbific or medicinal agent.',
    sections: [
      {
        heading: 'Types & Therapeutic Significance',
        bullets: [
          '**In Antipathy (§59, §65):** Crude opposite drugs (e.g., opium for pain/insomnia, purgatives for constipation) evoke a **stronger contrary vital reaction** afterward — worsening the original condition.',
          '**In Homoeopathy (§64–65):** Because the potentized similimum produces a gentle, similar primary action, the Vital Force’s secondary counter-action (**Secondary Curative Action**) works directly in the **direction of health**, extinguishing the natural disease permanently.',
        ],
      },
    ],
  },

  om_history_homoeopathy_india: {
    title: 'History & Development of Homoeopathy in India',
    definition:
      'India is today the world’s largest centre of homoeopathic clinical practice, education, and public-health integration, tracing its origins to the early 19th century.',
    sections: [
      {
        heading: 'Major Historical Milestones in India',
        table: {
          headers: ['Year / Period', 'Landmark Event & Pioneer'],
          rows: [
            ['**1810–1839**', 'Early German missionaries in Bengal; **Dr. John Martin Honigberger** (1839) treated **Maharaja Ranjit Singh** of Lahore for vocal-cord paralysis & oedema using *Dulcamara* — sparking royal patronage.'],
            ['**1851–1867**', 'First Homoeopathic Hospital in **Calcutta (1851)**; **Babu Rajendralal Dutta** popularized Homoeopathy in Bengal and converted eminent allopath **Dr. Mahendra Lal Sircar (1867)**, who founded the *Calcutta Journal of Medicine* (1868) and Indian Association for the Cultivation of Science.'],
            ['**1881**', '**Calcutta Homoeopathic Medical College** founded by Dr. P.C. Majumdar & Dr. D.N. Ray — India’s first homoeopathic college.'],
            ['**1948–1973**', 'Homoeopathic Enquiry Committee (1948); **Homoeopathy Central Council (HCC) Act, 1973** establishing CCH; **National Institute of Homoeopathy (NIH), Kolkata (1975)**; **CCRH (1978)** for national research.'],
            ['**2014–Present**', 'Creation of the independent **Ministry of AYUSH (2014)** and enactment of the **National Commission for Homoeopathy (NCH) Act, 2020** introducing CBDC BHMS Regulations 2022.'],
          ],
        },
      },
    ],
  },

  om_history_homoeopathy_world: {
    title: 'History of Homoeopathy & Its Spread to Different Countries',
    definition:
      'Homoeopathy was discovered by German physician **Dr. Christian Friedrich Samuel Hahnemann (1755–1843)** following his landmark **1790 Cinchona bark self-experiment** while translating Cullen’s *Materia Medica*.',
    sections: [
      {
        heading: 'Foundational Milestones & Global Spread',
        bullets: [
          '**Germany (Birthplace):** *Essay on a New Principle* (1796); *Organon of Rational Art of Healing* (**1810**, 6 editions); *Materia Medica Pura* (1811–21); *The Chronic Diseases* (1828); Boenninghausen & Jahr.',
          '**France:** Hahnemann moved to **Paris (1835–1843)** with Melanie; French clinical school (Leon Vannier, Pierre Schmidt).',
          '**United Kingdom:** Introduced by **Dr. F.H. Quin (1827)**; Royal London Homoeopathic Hospital (1849); giants like Hughes, Clarke, Burnett, Tyler, and Royal Family patronage.',
          '**United States of America:** Introduced by **Dr. Hans Burch Gram (1825)**; **Constantine Hering** (Father of American Homoeopathy — Allentown Academy 1835); **J.T. Kent**, Lippe, Dunham, Allen, Farrington, Boericke, Boger, and Stuart Close.',
          '**India & South America:** Flourished in **India** (Honigberger 1839, Dr. M.L. Sircar 1867, Ministry of AYUSH & NCH) and widely integrated in **Brazil, Argentina, and Mexico**.',
        ],
      },
    ],
  },

  om_life_and_living_environment: {
    title: 'Life and Living Environment (Homoeopathic Philosophy)',
    definition:
      'Life is a **dynamic, self-regulating vital process** (animated by the Vital Force) continuously interacting with its internal and external **living environment** (climate, nutrition, air, water, social & emotional milieu).',
    sections: [
      {
        heading: 'Dynamic Interaction Between Organism & Environment',
        bullets: [
          '**Adaptation & Susceptibility:** Health persists as long as the organism adapts harmoniously to environmental shifts; disease arises when environmental stressors exceed individual adaptive susceptibility.',
          '**Environmental Causa Occasionalis (§5, §77):** Damp cellars, polluted air, impure water, occupational toxins, and chronic emotional trauma act as exciting/maintaining obstacles to cure.',
          '**Holistic Hygiene (§4, §259–263):** The physician must act as a **"preserver of health"** — modifying unwholesome living conditions alongside constitutional homoeopathic care.',
        ],
      },
    ],
  },

  om_modes_of_treatment_scope: {
    title: 'Different Modes of Employing Medicine: Homoeopathy, Antipathy & Allopathy (§52–61)',
    definition:
      'In **Aphorisms 52–61**, Hahnemann classifies all possible methods of employing medicines in disease into **three modes** based on the relationship between drug action and natural disease symptoms.',
    sections: [
      {
        heading: 'Comparison of the Three Therapeutic Modes',
        table: {
          headers: ['Mode', 'Principle', 'Mechanism & Limitations', 'Scope'],
          rows: [
            ['**1. Homoeopathy** (*Similia Similibus Curentur*)', 'Like cures like (§26, §53).', 'Potentized similar remedy evokes **secondary curative vital reaction**; extinguishes natural disease permanently without suppression.', 'Broadest curative scope across acute, chronic miasmatic, functional, and psychosomatic illnesses.'],
            ['**2. Antipathy / Enantiopathy** (*Contraria Contrariis*)', 'Opposites treat opposites (§56–59).', 'Gives temporary relief during primary drug action, followed by **stronger rebound aggravation** (e.g., opium for pain/insomnia, purgatives for constipation, antacids for hyperacidity).', 'Limited strictly to **life-threatening emergencies** (poisoning antidotes, asphyxia, anaphylaxis) or terminal palliation (§67 Footnote).'],
            ['**3. Allopathy / Heteropathy** (*Alloios* = dissimilar)', 'Dissimilar medicines unrelated to disease symptoms (§52, §55).', 'Produces an unrelated artificial disorder elsewhere (counter-irritation, strong purges, empiric polypharmacy); fails to cure and risks **complex/drug diseases**.', 'No true curative law; limited to non-specific supportive/surgical adjuncts.'],
          ],
        },
      },
    ],
  },

  om_scope_limitations_homoeopathy: {
    title: 'Scope and Limitations of Homoeopathy (Stuart Close)',
    definition:
      'The **scope** of Homoeopathy encompasses all **dynamic, reversible, functional, and early-to-moderate chronic/acute morbid states** where the Vital Force retains reactive capacity; its **limitations** occur where mechanical, surgical, nutritional-deficiency, or irreversible structural barriers dominate.',
    sections: [
      {
        heading: 'Scope vs. Limitations',
        table: {
          headers: ['Scope (Where Homoeopathy Excels)', 'Limitations (Where Ancillary / Other Care Is Essential)'],
          rows: [
            ['Dynamic functional disorders, neuro-endocrine, allergic, autoimmune, and psychosomatic illnesses.', '**Mechanical / Surgical Conditions:** Fractures, dislocations, obstructed labour, perforated viscus, strangulated hernia, large obstructive calculi, foreign bodies.'],
            ['Acute epidemic & endemic infections (mild-to-moderate), paediatric & geriatric care.', '**True Deficiency Diseases:** Severe Vitamin C/B12/Iron/Iodine deficiencies, Type 1 Diabetes (absolute insulin lack), myxoedema (thyroid replacement needed alongside constitutional support).'],
            ['Chronic miasmatic conditions (eczema, asthma, migraine, arthritis, PCOS, recurrent infections).', '**Irreversible End-Stage Pathology:** Complete organ destruction/necrosis, fulminant septicaemia/shock needing ICU fluids/ventilator, acute poisoning needing stomach wash/antidote.'],
            ['Gentle palliative support in advanced incurable diseases & post-operative healing (*Arnica, Calendula, Staphysagria*).', '**Persistent Maintaining Causes (§7):** Cure fails unless ongoing toxins, allergens, or severe malnutrition are removed.'],
          ],
        },
      },
    ],
  },

  om_drug_medicine_remedy: {
    title: 'Drug, Medicine and Remedy (Definitions & Distinction)',
    sections: [
      {
        heading: 'Three Distinct Stages in Homoeopathy',
        table: {
          headers: ['Term', 'Exact Definition'],
          rows: [
            ['**1. Drug**', 'Any crude natural or chemical substance capable of altering physiological functions or causing toxic/pathogenetic effects (unproved or proved).'],
            ['**2. Medicine**', 'A drug that has been **systematically proved on healthy human beings** (§105–145) and pharmaceuticalized/potentized so its curative powers are known and recorded in Materia Medica.'],
            ['**3. Remedy**', 'The **specific proved medicine selected according to *Similia Similibus Curentur*** for a **particular sick individual** at a particular time (a medicine becomes a *remedy* only when prescribed for a matching patient).'],
          ],
        },
      },
    ],
  },

  om_history_of_medicine: {
    title: 'Brief History of Medicine (Ancient to Modern Era)',
    sections: [
      {
        heading: 'Major Historical Epochs of Medicine',
        table: {
          headers: ['Era', 'Key Civilizations, Figures & Contributions'],
          rows: [
            ['**1. Primitive / Prehistoric**', 'Supernatural/demonic theory of disease; shamans, herbal lore, trephining of skulls.'],
            ['**2. Ancient Indian (Ayurveda)**', 'Atharva Veda, *Charaka Samhita* (medicine), *Sushruta Samhita* (father of surgery — rhinoplasty, instruments); Tridosha theory.'],
            ['**3. Egyptian & Mesopotamian**', 'Imhotep, **Ebers Papyrus** (pharmacopoeia), **Edwin Smith Papyrus** (surgical trauma); Code of Hammurabi (medical ethics).'],
            ['**4. Greek & Roman Era**', '**Hippocrates** (Father of Medicine — clinical observation, Hippocratic Oath, four humours, early hint of *Similia*); **Galen** (anatomy/polypharmacy).'],
            ['**5. Arabic / Islamic Golden Age**', 'Rhazes (differentiated smallpox & measles) and **Avicenna (Ibn Sina)** (*Canon of Medicine*).'],
            ['**6. Renaissance to 19th Century**', 'Vesalius (anatomy), William Harvey (blood circulation 1628), Edward Jenner (smallpox vaccine 1796), **Samuel Hahnemann (Homoeopathy 1790–1810)**, Louis Pasteur & Robert Koch (Germ Theory).'],
          ],
        },
      },
    ],
  },

  om_history_medicine_egyptian: {
    title: 'History of Medicine & The Egyptian Era of Medicine',
    definition:
      'History of medicine traces humanity’s evolution from magico-religious healing to empirical observation, rational anatomy, germ theory, and holistic therapeutics. **Ancient Egyptian Medicine (~3000–1000 BCE)** represents one of the earliest documented medical systems with specialized physicians and written medical papyri.',
    sections: [
      {
        heading: 'Hallmarks of the Egyptian Era of Medicine',
        bullets: [
          '**Imhotep (~2650 BCE):** Vizier, architect, and revered physician — later deified as the Egyptian God of Medicine.',
          '**Medical Papyri:** **(1) Edwin Smith Papyrus (~1600 BCE):** Remarkably rational surgical treatise describing 48 trauma cases (skull fractures, dislocations, suturing, splints); **(2) Ebers Papyrus (~1550 BCE):** Encyclopaedic compendium of >700 herbal/mineral remedies (castor oil, opium, squill, aloe) and internal medicine; **(3) Kahun Papyrus:** Gynaecology & obstetrics.',
          '**Medical Specialization & Public Hygiene:** Herodotus noted Egyptian physicians specialized in single organs (eyes, teeth, head, abdomen); practised circumcision, daily bathing, linen hygiene, mosquito nets, and embalming (mummification).',
          '**Limitation:** Clinical observation remained intertwined with spells, amulets, and temple priesthood.',
        ],
      },
    ],
  },

  om_second_best_prescription: {
    title: 'Second Best Prescription (Placebo / Sac. Lac.)',
    definition:
      'Dr. J.T. Kent famously remarked that **"the second best prescription in Homoeopathy is *Saccharum lactis* (Placebo)"** — because knowing when **NOT** to prescribe an active medicine is just as vital as selecting the first similimum.',
    sections: [
      {
        heading: 'Indications & Utility of Placebo (§245, Kent)',
        bullets: [
          '**When Amelioration Continues:** Protects the undisturbed curative action of the first similimum (Kent’s Obs 2, 3, 4, 11).',
          '**During Case Evaluation / Waiting Out Drugs:** Allows prior allopathic/crude drug effects to clear so the true natural symptom portrait emerges.',
          '**Psychological Reassurance:** Satisfies anxious patients who expect regular doses while avoiding unnecessary medicinal aggravation.',
        ],
      },
    ],
  },

  om_simple_substance: {
    title: 'Simple Substance (Kent’s Philosophy)',
    definition:
      'Influenced by Emanuel Swedenborg, Dr. J.T. Kent introduced the concept of **Simple Substance** (*Lectures on Homoeopathic Philosophy*, Lecture 7) to describe the **immaterial, dynamic, formative vital energy** (the Vital Force) that animates and governs gross physical matter.',
    sections: [
      {
        heading: 'Five Key Attributes of Simple Substance (Kent)',
        bullets: [
          '1. **Endowed with Formative Intelligence:** Builds and maintains every cell and organ in orderly form.',
          '2. **Subject to Laws of Order & Quantity/Quality:** Flows from centre to circumference (inmost to outmost — foundation of Hering’s Law).',
          '3. **Exists in Degrees (Discrete & Continuous):** Explains how high potentization unlocks progressively finer dynamic planes matching the Vital Force.',
          '4. **Adapts to Environment & Sustains Life:** Cannot be weighed or seen under a microscope, yet is known by its unmistakable vital effects.',
          '5. **Dynamic Compatibility:** Both **miasms (disease causes)** and **potentized homoeopathic medicines** act on this same Simple Substance plane.',
        ],
      },
    ],
  },

  om_cure_vs_recovery: {
    title: 'Difference Between Cure and Recovery (Stuart Close)',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Cure', 'Recovery'],
          rows: [
            ['Definition', 'Complete restoration of health brought about **by the direct action of an indicated homoeopathic similimum**.', 'Spontaneous return to health through **nature’s unaided vis medicatrix naturae**, rest, nursing, or surgical removal of a mechanical obstacle.'],
            ['Scope', 'Possible in both acute and deep-seated **chronic miasmatic diseases**.', 'Occurs in self-limiting acute illnesses, minor trauma, or indispositions — **never in true chronic miasmatic diseases** (§78).'],
            ['Direction & Permanence', 'Follows **Hering’s Law**; removes underlying susceptibility permanently.', 'Underlying constitutional/miasmatic predisposition remains intact, allowing future relapses.'],
          ],
        },
      },
    ],
  },

  om_logic_of_homoeopathy: {
    title: 'Logic of Homoeopathy: Inductive & Deductive Logic (Stuart Close)',
    definition:
      'Homoeopathy is grounded in strict scientific **Inductive Logic** (generalizing universal laws from verified experimental facts) combined with **Deductive Logic** (applying those verified laws to individual clinical cases), as expounded by Stuart Close.',
    sections: [
      {
        heading: 'Inductive vs. Deductive Logic in Homoeopathy',
        table: {
          headers: ['Logic Form', 'Direction of Reasoning', 'Application in Homoeopathy'],
          rows: [
            ['**Inductive Logic** (Baconian / Mill’s Methods)', '**Particular facts → General Law**', 'From thousands of human drug provings and clinical cures, Hahnemann inductively established universal laws: *Similia Similibus Curentur*, Single Remedy, Minimum Dose, and Chronic Miasms.'],
            ['**Deductive Logic** (Syllogistic)', '**General Law → Particular Case**', 'Applying *Similia* to a specific patient: *Major premise* (Like cures like) + *Minor premise* (Drug X produces this patient’s totality) → *Conclusion* (Drug X cures this patient).'],
          ],
        },
      },
      {
        heading: 'Three Requirements of Hahnemannian Inductive Method (Close)',
        bullets: [
          '1. **Exact Observation** (unprejudiced case taking & drug proving), 2. **Correct Interpretation** (symptom evaluation & miasmatic analysis), 3. **Rational Explanation & Verification** (clinical cure obeying Hering’s Law).',
        ],
      },
    ],
  },

  om_syphilitic_miasm: {
    title: 'Syphilitic Miasm: Origin, Spread & Clinical Manifestations',
    definition:
      'The **Syphilitic Miasm** is the **destructive, ulcerative, degenerative venereal chronic miasm** discovered by Hahnemann (*The Chronic Diseases*), originally contracted via impure sexual contact (primary Hunterian **chancre**), whose suppression drives systemic tissue destruction.',
    sections: [
      {
        heading: 'Origin, Spread & Miasmatic Characteristics',
        bullets: [
          '**Origin & Transmission:** Acquired through venereal exposure (primary hard painless chancre) and transmitted **hereditarily** across generations as congenital/latent syphilitic stigma.',
          '**Core Keynote:** **Destruction, ulceration, necrosis, caries, deformity, and degeneration** affecting bones, periosteum, blood vessels, nervous system, and mind.',
          '**Characteristic Modalities:** **Marked aggravation at night (sunset to sunrise)**, worse warmth of bed, worse seaside; painless/destructive ulcers with foetid/sanious discharges.',
        ],
      },
      {
        heading: 'Clinical Manifestations Across Systems',
        table: {
          headers: ['System', 'Characteristic Syphilitic Manifestations'],
          rows: [
            ['**Mind**', 'Deep melancholia, **suicidal impulses**, fixed obsessive ideas, moral degeneration, dullness, dementia, violence/homicidal tendencies.'],
            ['**Bones & Joints**', 'Exostoses, caries, necrosis, **nocturnal boring bone pains** (shin/cranial bones), structural deformities, cleft palate, Hutchinson teeth.'],
            ['**Skin & Mucosa**', 'Copper-coloured non-itching eruptions, deep **punched-out indolent ulcers**, gangrene, alopecia, fissures at mucocutaneous junctions.'],
            ['**CVS & Nervous System**', 'Aneurysms, atherosclerosis, paralysis, tabes dorsalis, deafness, iritis, optic atrophy.'],
          ],
        },
      },
      {
        heading: 'Leading Anti-Syphilitic Remedies',
        bullets: [
          '*Mercurius sol.*, *Syphilinum*, *Aurum metallicum*, *Kali iodatum*, *Nitric acid*, *Fluoric acid*, *Phytolacca*, *Hepar sulph.*, *Arsenicum alb.*, *Asafoetida*.',
        ],
      },
    ],
  },

  om_sycotic_miasm: {
    title: 'Sycotic Miasm: Primary & Secondary Manifestations',
    definition:
      '**Sycosis** (Greek *sykon* = fig) is the **proliferative, hyperplastic, infiltrative venereal chronic miasm** arising from suppressed gonorrhoea or fig-warts (*condylomata*), characterized by **excess, overgrowth, and induration**.',
    sections: [
      {
        heading: 'Primary vs. Secondary Manifestations',
        bullets: [
          '**Primary Manifestation:** Specific infectious **gonorrhoeal urethritis/discharge** (thick, greenish-yellow, burning) and cauliflower-like **fig-warts (condylomata)** on genitals/mucocutaneous borders.',
          '**Secondary Manifestations (Following Suppression or Inheritance):**',
          '• **Mind:** Suspicious, secretive, jealous, fixed ideas, cruelty, hurriedness, forgetfulness of recent names/events.',
          '• **Overgrowths & Tumours:** Warts, polyps, fibroids, ovarian cysts, keloids, lipomas, prostatic hypertrophy, nail ridges/thickening.',
          '• **Joints & Respiratory:** Chronic gouty/rheumatic arthritis (**better slow motion, worse damp/humid weather**), severe humid bronchial asthma (**worse 3–4 AM & dampness**).',
          '• **Genito-Urinary:** Chronic pelvic inflammatory disease (PID), salpingitis, sterility, prostatitis, greenish fishy leucorrhoea.',
        ],
      },
      {
        heading: 'Leading Anti-Sycotic Remedies',
        bullets: [
          '*Thuja occidentalis* (King of anti-sycotics), *Medorrhinum*, *Natrum sulphuricum*, *Nitric acid*, *Causticum*, *Staphysagria*, *Sabina*, *Sepia*, *Dulcamara*, *Pulsatilla*.',
        ],
      },
    ],
  },

  om_psoric_miasm: {
    title: 'Psoric Miasm: Origin, Evolution & Clinical Manifestations',
    definition:
      '**Psora** (Hebrew *Tsorat* — a groove, fault, or itch) is the **oldest, most universal, non-venereal fundamental chronic miasm** — termed by Hahnemann the **"Hydra-headed monster"** and **"Mother of all true chronic diseases"** (accounting for ~7/8ths of all chronic illnesses).',
    sections: [
      {
        heading: 'Core Nature & Three Stages of Psora',
        bullets: [
          '**Core Pathology:** **Deficiency, hypersensitivity, and functional disturbance** (without gross structural destruction or new-growth proliferation unless combined with Syphilis/Sycosis).',
          '**Stage 1 — Primary Manifestation:** Intense **voluptuous itching** (worse warmth of bed & evening) with vesicular/scaly skin eruptions — nature’s outward safety valve.',
          '**Stage 2 — Latent Psora:** Subtle constitutional stigmata (dry skin, cold hands/feet, recurrent colds, morning fatigue, acid eructations, constipation, anxious worrying).',
          '**Stage 3 — Secondary Psora (After Suppression of Skin/Discharges):** Functional internal diseases — migraine, neuralgia, dyspepsia, allergic asthma, insomnia, anxiety/depression, hypertension, and chronic inflammatory disorders.',
        ],
      },
      {
        heading: 'Leading Anti-Psoric Remedies',
        bullets: [
          '*Sulphur* (King of anti-psorics), *Psorinum*, *Calcarea carbonica*, *Lycopodium*, *Graphites*, *Sepia*, *Silicea*, *Arsenicum alb.*, *Natrum mur.*, *Phosphorus*, *Hepar sulph.*.',
        ],
      },
    ],
  },

  om_cancer_homoeopathic_management: {
    title: 'Cancer: Etiology, Signs, Principles of Management & Homoeopathic Approach',
    definition:
      'Cancer is a malignant neoplastic disorder characterized by uncontrolled cellular proliferation, tissue invasion, and distant metastasis. In Homoeopathy, malignancy represents a deep **trimiasmatic (Psora + Sycosis + Syphilis)** systemic breakdown of vital defense.',
    sections: [
      {
        heading: 'Etiology, Warning Signs & General Management',
        bullets: [
          '**Etiology:** Genetic/epigenetic mutations triggered by tobacco, alcohol, radiation, chemical carcinogens, oncogenic viruses (HPV, HBV, EBV), chronic inflammation, and deep inherited miasmatic vulnerability.',
          '**Warning Signs (CAUTION):** Change in bowel/bladder habits, non-healing ulcer, unusual bleeding/discharge, painless firm lump, persistent dysphagia/indigestion, changing mole, nagging cough/hoarseness, unexplained cachexia.',
          '**Principles of Management:** Early biopsy-confirmed staging, multidisciplinary oncology care (surgery/radiotherapy/chemotherapy as indicated), nutritional preservation, and compassionate pain/symptom control.',
        ],
      },
      {
        heading: 'Homoeopathic Clinical Role & Potency Safeguards',
        bullets: [
          '**Pre-Cancerous / Early Constitutional Support:** Deep individualized anti-miasmatic remedies may arrest pre-malignant states and improve vitality.',
          '**Palliative & Adjuvant Care in Confirmed Malignancy:** Strict adherence to Kent’s caution — **avoid high potencies of deep-acting remedies** in advanced cachectic cancer (risk of Kent Obs. 1 irreversible aggravation); use gentle **low/moderate or LM potencies** for pain relief, post-chemo/radiation side effects, anxiety, and quality of life (*Carcinosin*, *Hydrastis*, *Conium*, *Arsenicum alb.*, *Carbo animalis*, *Cadmium sulph.*, *Phytolacca*, *Condurango*).',
        ],
      },
    ],
  },

  om_philosophy_science_art: {
    title: 'Homoeopathy as a Combination of Philosophy, Science & Art (Stuart Close)',
    definition:
      'In *The Genius of Homoeopathy*, Dr. Stuart Close demonstrates that Homoeopathy is uniquely complete because it integrates **Philosophy** (fundamental principles), **Science** (verified inductive laws), and **Art** (skilled clinical application).',
    sections: [
      {
        heading: 'Three Interlocking Dimensions',
        table: {
          headers: ['Dimension', 'How Homoeopathy Embodies It'],
          rows: [
            ['**1. Philosophy**', 'Answers the *"Why?"* — explains life, the Vital Force, dynamic origin of disease, susceptibility, chronic miasms, and the unified teleological goal of health (§9).'],
            ['**2. Science**', 'Answers the *"What?"* — built on reproducible experimental **human drug provings (§105–145)**, inductive natural laws (*Similia*, Simplex, Minimum), and verifiable prognostic rules (Hering’s Law).'],
            ['**3. Art**', 'Answers the *"How?"* — requires refined human empathy, unprejudiced case taking, individualized symptom evaluation, artistic repertorization, and wise clinical judgment in potency and follow-up.'],
          ],
        },
      },
    ],
  },

  om_idiosyncrasy: {
    title: 'Idiosyncrasy & Allergy (§117)',
    definition:
      'In **Aphorism 117**, Hahnemann defines **idiosyncrasy** as *"peculiar corporeal constitutions which, although otherwise healthy, possess a disposition to be brought into a more or less morbid state by certain things which seem to produce no impression and no change in many other individuals."* Modern immunology correlates this heightened hypersensitive reactivity with **Allergy / Atopy**.',
    sections: [
      {
        heading: 'Types & Clinical Significance',
        bullets: [
          '**Types:** Congenital/hereditary or acquired; manifests toward specific foods (shellfish, eggs, milk), odours (roses — *Rosa damascena*), drugs, or environmental triggers.',
          '**Homoeopathic Insight (§117):** Although idiosyncratic reactions appear only in a few sensitive individuals, they reveal genuine latent pathogenetic powers of substances and serve as **high-value individualizing peculiarities (§153)** pointing to constitutional remedies (*Sulphur, Lycopodium, Tub., Nat. mur., Ars. alb.*).',
        ],
      },
    ],
  },

  om_mixed_miasm: {
    title: 'Mixed (Complex) Miasms According to Kent',
    definition:
      'A **mixed miasm** occurs when **two or all three chronic miasms** (Psora + Sycosis, Psora + Syphilis, Sycosis + Syphilis, or Psora + Sycosis + Syphilis) coexist in the same individual, intertwining into complex, stubborn chronic pathology.',
    sections: [
      {
        heading: 'Kent’s Clinical Strategy',
        bullets: [
          'Hahnemann noted Psora + Syphilis/Sycosis combinations; Kent emphasized that modern chronic illness is predominantly **multi-miasmatic** (e.g., **Pseudo-psora / Tubercular miasm** = Psora + Syphilis).',
          '**Prescribing Rule:** Never mix medicines; treat the **predominant active miasm currently uppermost** on the surface first. As that layer clears, the underlying miasmatic layer emerges cleanly and receives its own individualized similimum.',
        ],
      },
    ],
  },

  om_doctrine_of_signature: {
    title: 'Doctrine of Signature',
    definition:
      'The **Doctrine of Signature** (ancient medieval herbalism, popularized by Paracelsus) claimed that the external physical appearance, colour, shape, or habitat of a plant or mineral reveals the organ or disease it can cure (e.g., yellow *Chelidonium* sap for jaundice; heart-shaped leaves for heart disease).',
    sections: [
      {
        heading: 'Hahnemann’s Scientific Critique',
        bullets: [
          'Hahnemann **emphatically rejected** the Doctrine of Signature as unscientific superstition (Introduction & §110).',
          'True curative powers of any substance can ONLY be discovered through **rigorous, controlled drug provings on healthy human beings (§105–145)**, never by guessing from outward shape or colour.',
        ],
      },
    ],
  },

  om_ideal_prover: {
    title: 'Qualification of an Ideal Prover (§121–127)',
    definition:
      'An **ideal prover** is a healthy, reliable, intelligent volunteer who tests single potentized medicines under supervision to build the pure Homoeopathic Materia Medica.',
    sections: [
      {
        heading: 'Hahnemann’s Criteria (§121–127)',
        bullets: [
          '**Health & Sensitivity:** Free from acute/chronic disease, neither overly dull nor hysterically hypersensitive; includes **both sexes** (to elicit male and female organ symptoms) and varied ages/constitutions.',
          '**Moral & Intellectual Integrity (§126):** Trustworthy, conscientious, truthful, free from prejudice, and capable of observing and expressing exact sensations clearly in writing.',
          '**Strict Regimen During Proving (§125):** Plain nutritious diet avoiding spices, coffee, tea, alcohol, strong odours, excessive mental/physical strain, or emotional excitement.',
          '**Best Prover (§141):** Hahnemann states the **physician himself** (if healthy and conscientious) is the finest prover because he experiences first-hand the unmistakable truth of drug action.',
        ],
      },
    ],
  },

  om_surrogate: {
    title: 'Surrogate (§119)',
    definition:
      'A **surrogate** is a supposed substitute medicine administered in place of another medicine under the erroneous assumption that two drugs have identical therapeutic actions.',
    sections: [
      {
        heading: 'Hahnemann’s Rejection (§118–119)',
        bullets: [
          'Hahnemann declares in **§119** that *"there is no such thing as a surrogate in Homoeopathy."* Just as every plant and mineral differs in form and chemistry, every medicine exerts a **unique, individual dynamic action** upon the human organism.',
          'Substituting one drug for another destroys individualization and prevents ideal cure.',
        ],
      },
    ],
  },

  om_second_prescription: {
    title: "Second Prescription According to Dr. J.T. Kent",
    definition:
      'Dr. J.T. Kent defines the **Second Prescription** (*Lectures on Homoeopathic Philosophy*, Lecture 36) strictly as **"the one after the first prescription that has ACTED"** (if the first remedy failed to act, the next remedy is still merely another *first* prescription).',
    sections: [
      {
        heading: 'Seven Types / Indications of the Second Prescription',
        table: {
          headers: ['Type of Second Prescription', 'Exact Clinical Indication'],
          rows: [
            ['**1. Repetition of the First Remedy**', 'Original symptoms return unchanged after a clear period of sustained amelioration (wait until improvement completely stops!).'],
            ['**2. Antidote**', 'Dangerous wrong-direction suppression (Kent Obs. 12), severe prolonged aggravation threatening life (Obs. 1), or distressing proving of a wrong drug (Obs. 10).'],
            ['**3. Complementary Remedy**', 'First acute/superficial remedy (e.g., *Belladonna*) finishes its action, leaving a deep chronic totality requiring its natural constitutional partner (*Calcarea carb.*).'],
            ['**4. Cognate / Series-in-Degrees**', 'Long-standing chronic progression along natural drug series (e.g., *Sulphur → Calc. carb. → Lycopodium → Sulphur*).'],
            ['**5. Change of Remedy (Fresh Totality)**', 'Symptom picture genuinely shifts to a completely new chronic layer after the first remedy has exhausted its sphere.'],
            ['**6. Intercurrent / Anti-Miasmatic / Nosode**', 'Well-indicated remedies fail to hold or act due to an underlying miasmatic block (*Psorinum, Medorrhinum, Syphilinum, Tuberculinum, Sulphur*).'],
            ['**7. Placebo (*Sac. Lac.*)**', 'Improvement is still actively progressing (Kent Obs. 2, 3, 4, 11) — **never interrupt a working remedy!**'],
          ],
        },
      },
    ],
  },

  om_schools_of_philosophy: {
    title: 'Different Schools of Philosophy Relevant to Homoeopathy',
    sections: [
      {
        heading: 'Major Philosophical Currents',
        bullets: [
          '**1. Vitalism (Hahnemann, Kent):** Holds that life is animated by a dynamic, immaterial **Vital Force** governing physical matter — the foundational philosophy of Homoeopathy.',
          '**2. Materialism / Mechanism:** Reduces life and disease strictly to physical-chemical cellular lesions (dominant in orthodox allopathy).',
          '**3. Empiricism & Inductive Science (Bacon, Mill, Stuart Close):** Grounds knowledge on systematic observation and controlled experimentation (drug provings).',
          '**4. Rationalism & Deductive Logic:** Derives clinical decisions logically from verified universal principles (*Similia*).',
        ],
      },
    ],
  },

  om_potentization: {
    title: 'Theory of Potentization (Dynamization — §269–271)',
    definition:
      '**Potentization (Dynamization)** is the unique homoeopathic pharmaceutical process of **serial dilution combined with vigorous mechanical friction (trituration for insoluble substances) or rhythmic impact (succussion for liquid dilutions)** that reduces crude toxicity while awakening latent dynamic medicinal power (§269).',
    sections: [
      {
        heading: 'Three Scales & Advantages',
        bullets: [
          '**Scales:** (1) **Decimal (X)** — 1:9 ratio (Hering); (2) **Centesimal (C)** — 1:99 ratio (Hahnemann, 5th ed.); (3) **50-Millesimal (LM / Q)** — 1:50,000 ratio (Hahnemann, 6th ed. §270 — gentlest, deepest, repeatable).',
          '**Key Benefits:** Renders inert substances (*Silicea, Lycopodium, Carbo veg., Nat. mur.*) powerfully medicinal; removes toxic danger from poisons (*Arsenicum, Lachesis, Nux vom.*); raises the medicine to the **dynamic plane of the Vital Force**.',
        ],
      },
    ],
  },

  om_concept_of_sickness: {
    title: 'Concept of Sickness ("The Sick" — Kent Lecture I)',
    definition:
      'In his opening lecture **"The Sick"**, Dr. J.T. Kent declares: **"It is the MAN that is sick, not his tissues or organs."** Sickness begins first as a **disorder of the inner man (Will and Understanding / Vital Force)** long before measurable structural pathology appears in organs.',
    sections: [
      {
        heading: 'Core Principles of Kent’s Concept of Sickness',
        bullets: [
          '**Prior to Tissue Change:** Morbid anatomy (tumours, ulcers, cirrhosis) is merely the *ultimate end-product* of sickness; removing a tumour surgically does not cure the sick man who produced it.',
          '**Hierarchy of Man:** Man consists of Will (affections) → Understanding (intellect) → Vital Force (Simple Substance) → Material Body; sickness flows from centre to circumference.',
          '**Therapeutic Implication:** Cure must target the **whole sick individual** through individualized mental, general, and characteristic symptoms — restoring order from within outward.',
        ],
      },
    ],
  },

  om_difficult_incurable_diseases: {
    title: 'Difficult and Incurable Diseases (Kent & Organon)',
    definition:
      'Difficult and incurable diseases are advanced chronic conditions marked by **irreversible destruction of vital organs**, profound depletion of vitality, heavy prior drug suppression, or deeply entangled multi-miasmatic pathology where complete restoration to health is no longer biologically possible.',
    sections: [
      {
        heading: 'Causes of Incurability & Safe Homoeopathic Management',
        bullets: [
          '**Key Causes:** Destruction of vital parenchyma (advanced cirrhosis, end-stage renal/cardiac failure, metastasized cancer), congenital absence of organs, severe iatrogenic drugging (§74–76), and irreparable maintaining causes.',
          '**Prescribing Safeguards (Kent):** **NEVER administer high potencies of deep-acting anti-psorics** (e.g., *Sulphur, Silicea, Phosphorus, Arsenicum* 10M) in terminal structural cases — doing so provokes a violent, fatal **Kent Observation 1** reaction.',
          '**Gentle Palliation:** Use **low/moderate potencies (6C, 12C, 30C) or gentle LM potencies** matched to the current distressing symptoms to ease pain, dyspnoea, anxiety, and insomnia peacefully without aggravating the weakened vital force.',
        ],
      },
    ],
  },

  om_complex_disease: {
    title: 'Complex Disease (§40–42)',
    definition:
      'In **Aphorisms 40–42**, Hahnemann defines a **complex disease** as a condition in which **two dissimilar natural diseases of nearly equal strength** meet in the same individual and, unable to extinguish or suspend each other permanently, coexist by each occupying its own distinct sphere of the organism.',
    sections: [
      {
        heading: 'Examples & Management',
        bullets: [
          '**Examples:** Coexistence of **Syphilis and Psora**, or **Sycosis and Syphilis**, or an artificial chronic drug disease superimposed upon natural Psora.',
          '**Treatment:** Treat each miasmatic component sequentially — first addressing the active predominant layer with its specific anti-miasmatic similimum, followed by the complementary remedy for the second layer once it manifests clearly.',
        ],
      },
    ],
  },

  om_herings_law: {
    title: "Hering's Law of Cure (Law of Direction of Cure)",
    definition:
      'Formulated by **Dr. Constantine Hering** (Father of American Homoeopathy), **Hering’s Law of Cure** states the four universal clinical directions along which every genuine homoeopathic cure progresses.',
    sections: [
      {
        heading: 'Four Cardinal Directions of True Cure',
        table: {
          headers: ['Direction of Cure', 'Clinical Example'],
          rows: [
            ['**1. From Above Downward**', 'Rheumatic joint pain or skin rash clearing from head/shoulders → trunk → knees → ankles/feet last.'],
            ['**2. From Within Outward**', 'Internal mental/emotional distress or asthma clearing while a mild harmless eczema reappears briefly on the skin.'],
            ['**3. From More Important (Vital) to Less Important Organs**', 'Cardiac/pulmonary or neurological symptoms resolving as complaints shift to peripheral joints or skin.'],
            ['**4. In the Reverse Order of Appearance**', 'The **most recently developed symptoms disappear first**, while older, earlier suppressed symptoms reappear briefly and vanish last (Kent Obs. 11).'],
          ],
        },
      },
    ],
    conclusion:
      'Hering’s Law provides an objective clinical compass distinguishing genuine holistic cure from dangerous inward suppression (Kent Obs. 12).',
  },

  om_diet_regimen: {
    title: 'Dietary Management & Regimen in Homoeopathy (§259–263)',
    definition:
      'In **Aphorisms 259–263**, Hahnemann prescribes strict yet sensible **diet and regimen** guidelines so that the delicate, minute potentized homoeopathic dose is never antidoted or obstructed by medicinal foods, stimulants, or unhygienic habits.',
    sections: [
      {
        heading: 'Diet in Chronic vs. Acute Diseases',
        bullets: [
          '**In Chronic Diseases (§259–261):** Eliminate all articles possessing strong medicinal/antidotal properties — **coffee, strong green/herbal teas, raw medicinal herbs, strong spices, camphor, mint/mentholated products, alcohol, tobacco, stale/fatty foods**; avoid damp dwellings, sedentary idleness, late nights, and emotional turmoil. Encourage simple, nourishing food, fresh air, and daily exercise.',
          '**In Acute Diseases (§262–263):** The **instinctive desires of the acutely sick patient** (for cool water, light gruel, fruit juice, warmth/fresh air) represent the voice of nature and should be moderately gratified unless clearly injurious; never force heavy solid meals during high fever.',
        ],
      },
    ],
  },

  om_mongrel_sect: {
    title: 'Mongrel Sect (Organon Footnote §148 / 5th Ed. Preface)',
    definition:
      'Hahnemann coined the critical term **"Mongrel Sect"** (half-homoeopaths) for practitioners who claimed to practise Homoeopathy while mixing it with crude allopathic polypharmacy, bloodletting, purgatives, topical suppressants, and alternating/combined remedies.',
    sections: [
      {
        heading: 'Why Hahnemann Condemned the Mongrel Approach',
        bullets: [
          'Violates the **Single Simple Remedy (§273)** and **Minimum Dose** laws.',
          'Causes suppression, complex drug diseases, and prevents clear observation of vital reaction.',
          'True Homoeopathy demands disciplined adherence to *Similia*, pure provings, and individualization.',
        ],
      },
    ],
  },

  om_mesmerism: {
    title: 'Mesmerism / Animal Magnetism & Positive Mesmerism (§288–289)',
    definition:
      'In **Aphorisms 288–289** (6th edition), Hahnemann describes **Mesmerism (Animal Magnetism)** as a genuine dynamic healing power transmitted from a healthy, benevolent, strong-willed person to a sick individual by touch or near-passes of the hands.',
    sections: [
      {
        heading: 'Positive vs. Negative Mesmerism (§289)',
        bullets: [
          '**Positive Mesmerism:** Imparting vital energy to a patient whose vital force is depleted (e.g., nervous exhaustion, apparent death/asphyxia, weakness) via slow downward passes from crown of head to tips of toes.',
          '**Negative Mesmerism:** Drawing off excess localized nervous congestion/hyper-excitability (e.g., hysterical spasms, localized congestion) via rapid upward/outward passes.',
          '**Hahnemann’s Caution:** Acts as a gentle, non-medicinal dynamic adjunct in specific conditions — never a substitute for anti-miasmatic homoeopathic remedies.',
        ],
      },
    ],
  },

  om_easily_comprehensible_principle: {
    title: 'Easily Comprehensible Principles (§2)',
    definition:
      'In **Aphorism 2**, Hahnemann insists that ideal cure must rest **"on easily comprehensible principles"** — transparent, verifiable laws of nature rather than mystical guesswork or speculative pathological theories.',
    sections: [
      {
        heading: 'Core Comprehensible Principles of Homoeopathy',
        bullets: [
          '1. **Law of Similars** (*Similia Similibus Curentur* — §26), 2. **Law of Simplex** (Single simple medicine — §273), 3. **Law of Minimum Dose & Dynamization** (§269–275), 4. **Drug Proving on Healthy Humans** (§105–145), 5. **Doctrine of Chronic Miasms** & **Hering’s Law of Cure**.',
        ],
      },
    ],
  },

  om_aude_sapere: {
    title: 'Aude Sapere ("Dare to Be Wise")',
    definition:
      '***"Aude Sapere"*** (Latin motto from Roman poet Horace — **"Dare to be wise / Dare to know"**) was placed by Hahnemann on the **title page of the *Organon of Medicine*** (from the 2nd edition, 1819 onward).',
    sections: [
      {
        heading: 'Philosophical Significance',
        bullets: [
          'Challenges physicians to break free from blind traditional dogma and authority, test every therapeutic claim honestly through direct observation and human proving, and follow scientific truth courageously for the welfare of the sick.',
        ],
      },
    ],
  },

  om_primary_secondary_action: {
    title: 'Primary Action & Secondary Action (§63–65)',
    definition:
      'In **Aphorisms 63–65**, Hahnemann explains that every medicine acting on the living organism produces two sequential phenomena: a **Primary Action** (belonging chiefly to the medicine) followed by a **Secondary Action / Counter-Action** (belonging entirely to the Vital Force).',
    sections: [
      {
        heading: 'Examples & Clinical Contrast (§65)',
        table: {
          headers: ['Agent', 'Primary Action (Agent on Body)', 'Secondary Action (Vital Force Rebound)'],
          rows: [
            ['Hand dipped in **hot water**', 'Hand becomes warmer and red.', 'After removal, hand becomes **colder** than the other hand.'],
            ['**Strong Coffee**', 'Temporary alertness and wakefulness.', 'Subsequent sluggishness and drowsiness.'],
            ['**Opium** (crude antipathic)', 'Deep stupor, analgesia, constipation.', 'Subsequent heightened insomnia, worse pain, rebound diarrhoea.'],
            ['**Homoeopathic Similimum**', 'Gentle similar dynamic stimulus (brief slight aggravation or none).', '**Secondary Curative Action** — permanently extinguishes natural disease!'],
          ],
        },
      },
    ],
  },

  om_types_of_aggravation: {
    title: 'Different Types of Aggravations in Homoeopathic Philosophy (§157–161)',
    definition:
      'An **aggravation** is a noticeable intensification of symptoms observed after administering a medicine. Differentiating the **three distinct types of aggravation** is crucial for safe case management.',
    sections: [
      {
        heading: 'Comparison of the Three Types of Aggravation',
        table: {
          headers: ['Feature', '1. Homoeopathic Aggravation (§157–161)', '2. Medicinal Aggravation', '3. Disease Aggravation'],
          rows: [
            ['Cause', 'Slightly strong dose of the **true similimum**.', 'Over-repetition, too high a potency, or **wrong remedy** causing proving.', 'Natural progression of **unchecked/worsening disease** (remedy failed to act).'],
            ['Nature of Symptoms', 'Mild, brief intensification of **patient’s EXISTING symptoms only**.', 'Emergence of **NEW symptoms** belonging to the drug (Kent Obs. 10) or violent reaction.', 'Steady worsening of existing pathology with **decline in general vitality**.'],
            ['Patient’s General State', 'Patient feels **mentally calmer / generally better** despite local flare.', 'Patient feels **generally worse, restless, and distressed**.', 'Patient grows **progressively weaker and sicker**.'],
            ['Physician Action', '**Wait & give placebo** — predicts rapid lasting cure!', '**Stop remedy** immediately; wait or **antidote** if severe.', '**Re-take case** and prescribe the true indicated similimum.'],
          ],
        },
      },
    ],
  },

  om_general_pathology_homoeopathy: {
    title: 'General Pathology of Homoeopathy (Stuart Close)',
    definition:
      'Homoeopathic General Pathology views structural tissue changes (inflammation, fibrosis, ulceration, neoplasia) as **ultimates (end-results)** of a preceding **dynamic derangement of the Vital Force** rooted in individual susceptibility and chronic miasms.',
    sections: [
      {
        heading: 'Three Fundamental Principles (Close & Kent)',
        bullets: [
          '**1. Functional Precedes Structural:** Every organic lesion is preceded by a dynamic prodromal period of altered sensations, mentals, and functions — the ideal curative window.',
          '**2. Miasmatic Classification of Tissue Pathology:** **Psora** → functional/inflammatory/deficiency; **Sycosis** → hyperplasia/infiltration/overgrowths; **Syphilis** → ulceration/necrosis/degeneration.',
          '**3. Prescribing Utility:** Diagnostic pathology tells the physician **prognosis, diet, surgical limits, and safe potency limits** (avoiding high potencies in gross destruction), while **individualizing symptoms (§153)** select the curative remedy.',
        ],
      },
    ],
  },

  om_record_keeping: {
    title: 'Record Keeping in Homoeopathy (§104)',
    definition:
      'In **Aphorism 104**, Hahnemann stresses that **accurate written record keeping** of the initial case history and every follow-up visit is indispensable to scientific homoeopathic practice.',
    sections: [
      {
        heading: 'Clinical Utility of Written Case Records',
        bullets: [
          'Allows objective comparison of symptom shifts over weeks/months to evaluate **Kent’s 12 Observations** and **Hering’s Law**.',
          'Prevents repeating failed remedies or forgetting previously effective potencies/intercurrents.',
          'Essential for accurate **Second Prescriptions**, legal documentation, clinical audits, and building verified clinical research.',
        ],
      },
    ],
  },

  om_oversensitive_patients: {
    title: 'Management of Oversensitive Patients (§275–281, Kent Obs. 8)',
    definition:
      'Oversensitive patients (Kent’s **Observation 8**) possess extraordinarily heightened susceptibility and react intensely — often developing proving symptoms — to ordinary potencies or repeated doses.',
    sections: [
      {
        heading: 'Hahnemannian & Kentian Guidelines',
        bullets: [
          'Use **highly gentle, single minimal doses** — ideally **LM (50-Millesimal) potencies** dissolved in water (multiple-cup plussing) or **olfaction (§288 6th ed.)**.',
          'Avoid frequent repetition; rely generously on **Placebo (*Sac. Lac.*)** while carefully observing prolonged reactions.',
          'Rule out chronic miasmatic hypersensitivity (*Nux vom., Ignatia, Phosphorus, Coffea, Asarum, Chamomilla*).',
        ],
      },
    ],
  },

  om_mental_diseases_hahnemann: {
    title: 'Mental Diseases: Classification & Case Taking as per Hahnemann (§210–230)',
    definition:
      'In **Aphorisms 210–230**, Hahnemann explains that **mental and emotional diseases are not a separate class of illnesses** isolated from the body, but **one-sided psoric diseases** in which bodily symptoms have receded while mental derangement dominates.',
    sections: [
      {
        heading: 'Hahnemann’s Fourfold Classification of Mental Diseases (§215–226)',
        table: {
          headers: ['Type', 'Origin & Mechanism', 'Homoeopathic Management'],
          rows: [
            ['**1. Somato-Psychic (§215–220)**', 'Chronic bodily disease declines/is suppressed → shifts into persistent insanity or melancholia.', 'Trace **previous physical symptoms** from relatives + current mental state → prescribe deep **anti-psoric similimum**.'],
            ['**2. Acute Mental Flare (§221–223)**', 'Sudden acute mania/delirium triggered by fright, grief, alcohol, or acute fever in a latent psoric host.', 'Treat acute phase first with acute similimum (*Acon., Bell., Stram., Hyos., Verat.*), then follow with **deep anti-psoric** to prevent recurrence.'],
            ['**3. Doubtful Origin (§224)**', 'Unclear whether rooted in physical miasm or faults of education/bad habits/morals.', 'Test with **kind rational counsel & moral persuasion**: habits improve, whereas true miasmatic insanity worsens or persists and needs medicine.'],
            ['**4. Psycho-Somatic (§225–226)**', 'Prolonged emotional grief, anxiety, or mortification gradually destroys bodily health.', 'If recent, treat with empathetic psychotherapy, change of environment & regimen; if chronic/fixed, administer anti-psoric remedies.'],
          ],
        },
      },
      {
        heading: 'Case Taking & Moral Management of Mental Cases (§220, §228–229)',
        bullets: [
          '**Case Taking:** Gather detailed history of **prior physical complaints** and personality traits from close family/attendants, observe patient’s speech, gestures, delusions, and sleep unobtrusively, and check for hidden physical generals.',
          '**Humane Moral Management (§228–229):** Hahnemann pioneered **non-violent psychiatric care** — strictly forbidding chains, beatings, or mockery; respond to furious mania with calm firmness, to melancholia with quiet sympathy, and to senseless chatter with composed silence, administering medicine discreetly in food/drink if refused.',
        ],
      },
    ],
  },

  om_intermittent_disease: {
    title: 'Intermittent Diseases (§231–244)',
    definition:
      'In **Aphorisms 231–244**, Hahnemann defines **intermittent diseases** as morbid states in which symptoms return at **regular or irregular intervals** separated by relatively symptom-free apyrexial periods (including **Alternating Diseases** and **Intermittent Fevers** like malaria).',
    sections: [
      {
        heading: 'Rules for Management (§235–244)',
        bullets: [
          '**Totality:** Record exact time of paroxysm, sequence of **Chill → Heat → Sweat**, thirst during each stage, concomitants, AND symptoms during the **apyrexia**.',
          '**Best Time to Administer Medicine (§236):** Immediately **after the paroxysm ends** (never during the height of the fit, which risks violent aggravation).',
          '**Endemic/Stubborn Cases (§244):** Remove patient from marshy endemic locale if possible and follow acute remedies with deep **anti-psoric treatment** to prevent relapses.',
        ],
      },
    ],
  },

  om_acute_vs_chronic_diseases: {
    title: 'Difference Between Acute and Chronic Diseases (§72–81)',
    sections: [
      {
        heading: 'Comparative Table',
        table: {
          headers: ['Feature', 'Acute Diseases (§72–73)', 'Chronic Diseases (§74–81)'],
          rows: [
            ['Onset & Course', 'Rapid onset, rapid progress, **fixed self-limiting duration** ending in recovery or death.', 'Slow, insidious onset, **indefinite progressive course**; never cured spontaneously by Vital Force alone.'],
            ['Classification', '**Individual** (exciting causes), **Sporadic** (meteoric/telluric), **Epidemic** (infectious/mass), **Acute Miasms** (measles, smallpox).', '**Artificial** (drug-induced), **Pseudo-chronic** (maintaining lifestyle), **True Natural Chronic** (**Psora, Sycosis, Syphilis**).'],
            ['Treatment Strategy', 'Short-acting acute similimum (or *Genus Epidemicus*); closer repetition as needed.', 'Deep-acting constitutional **anti-miasmatic** remedies; infrequent doses with patient observation.'],
          ],
        },
      },
    ],
  },

  om_pseudo_chronic_disease: {
    title: 'Pseudo-Chronic (Inappropriate) Diseases (§77)',
    definition:
      'In **Aphorism 77**, Hahnemann classifies illnesses sustained purely by **continuous avoidable noxious influences** — prolonged nutritional errors, alcohol/tobacco excess, damp/unventilated housing, overwork, or persistent grief — as **pseudo-chronic (improperly called chronic) diseases**.',
    sections: [
      {
        heading: 'Management Principle',
        bullets: [
          'They are **not true miasmatic chronic diseases**; provided no underlying chronic miasm is active, they disappear spontaneously once the unhealthy maintaining lifestyle/environment is corrected.',
        ],
      },
    ],
  },

  om_fixed_miasm: {
    title: 'Fixed Miasm (Acute Fixed Miasms — §73)',
    definition:
      '**Fixed acute miasms** (**§73**) are specific, unchanging infectious diseases that always reproduce under the exact same clinical form and typically **attack a human being only once in a lifetime** (conferring lifelong immunity) — or recur identically.',
    sections: [
      {
        heading: 'Examples & Clinical Significance',
        bullets: [
          '**Examples:** **Smallpox, Measles, Whooping cough, Scarlet fever, Mumps** (typically once in a lifetime); Cholera, Yellow fever, Plague (fixed clinical identity that may recur).',
          '**Therapeutic Note:** Because their essential clinical picture is relatively fixed, specific *Genus Epidemicus* remedies (*Belladonna* in scarlet fever, *Pulsatilla* in measles, *Drosera* in pertussis) recur reliably across outbreaks while still individualizing each patient.',
        ],
      },
    ],
  },

  om_importance_of_symptom: {
    title: 'Importance of Symptoms in Homoeopathy (§6, §7, §15–18, §153)',
    definition:
      'In Homoeopathy, **symptoms** are the sole perceptible language through which the invisibly deranged Vital Force communicates its internal suffering and guides the physician to the curative similimum.',
    sections: [
      {
        heading: 'Five Vital Roles of Symptoms',
        bullets: [
          '1. **Only Knowable Manifestation of Disease (§6–7):** Internal dynamic derangement is inaccessible directly; symptoms form its exact outward mirror.',
          '2. **Basis of Individualization (§153):** Uncommon, peculiar, characteristic symptoms distinguish one patient from another with the same diagnosis.',
          '3. **Bridge Between Patient & Materia Medica (§18):** Matching patient symptoms to proved drug symptoms makes *Similia Similibus Curentur* practically executable.',
          '4. **Miasmatic & Prognostic Compass:** Shifts in symptoms after a dose reveal whether the patient is curing (Hering’s Law) or suppressing (Kent Obs. 12).',
        ],
      },
    ],
  },
};
