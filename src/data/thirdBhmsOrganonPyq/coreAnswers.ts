import type { OrganonModelAnswer, OrganonSubAnswer } from './types';

/**
 * Canonical, academically verified 3rd BHMS Organon & Homoeopathic Philosophy
 * model answers based on Hahnemann's Organon of Medicine (5th & 6th Editions),
 * Kent's Lectures on Homoeopathic Philosophy, Stuart Close's The Genius of
 * Homoeopathy, H.A. Roberts' Principles and Art of Cure, and B.K. Sarkar.
 */

export const ANS_SECOND_PRESCRIPTION_KENT: OrganonModelAnswer = {
  definitionAndIntro:
    'According to **Dr. J. T. Kent** (*Lectures on Homoeopathic Philosophy*, Lecture XXXVI), the **Second Prescription** is the prescription made **after the first prescription has acted** upon the patient. A remedy that produces no action on the vital force does not count as an effective first prescription; therefore, true second prescribing begins only after observing the patient’s reaction to a remedy that has actually acted.',
  detailedExplanation: [
    {
      heading: 'Essential Prerequisites Before Making the Second Prescription',
      bullets: [
        '**Wait and Watch**: Never prescribe hastily while the patient is still improving (**§245**). Premature repetition or hasty change spoils the case.',
        '**Re-take and Compare the Case**: Compare the present symptom totality against the **original case record** (**§104**) to determine whether old symptoms are returning, original symptoms are subsiding, or new drug symptoms have appeared.',
        '**Evaluate Using Kent’s Twelve Observations & Hering’s Law**: Confirm whether the direction of cure is from above downwards, from within outwards, from more important to less important organs, and in reverse order of appearance.',
      ],
    },
    {
      heading: 'Different Modes (Types) of Second Prescription (Dr. J. T. Kent)',
      bullets: [
        '**1. Repetition of the First Remedy**: Indicated **only when original symptoms return unchanged** after a period of genuine amelioration, confirming that the first remedy was truly the simillimum and its action is now exhausted. Usually repeated in the same potency first (or stepped up in the 5th-edition centesimal method, or modified aqueous LM doses per **§246–§248**).',
        '**2. Antidoting the First Remedy**: Indicated when an **unfavourable reaction** occurs—such as violent, prolonged aggravation without amelioration (wrongly chosen remedy or too high a potency in an incurable/hypersensitive patient), or when **new, threatening proving symptoms** appear that do not belong to the patient’s original disease. Select an antidote that covers both the new distressing symptoms and the original totality (e.g., *Camphora*, *Coffea*, *Nux vomica*, or a specific concordant antidote).',
        '**3. Complementary Remedy**: Indicated when an **acute remedy** has completed its action on an acute illness or flare-up, leaving behind the underlying chronic constitutional picture that requires a deeper-acting chronic remedy to **complete the cure** (e.g., *Belladonna* → *Calcarea carb*; *Bryonia* → *Natrum mur* or *Alumina*; *Aconite* → *Sulphur*; *Pulsatilla* → *Silicea*).',
        '**4. Cognate / Follow-up Remedy (Series in Degrees)**: In deep chronic miasmatic cases where the symptom picture has genuinely shifted after months of improvement, a closely related **cognate remedy** completes the next layer of cure (e.g., *Sulphur* → *Calcarea carb* → *Lycopodium*; *Ignatia* → *Natrum mur*).',
        '**5. Change of Plan of Treatment**: Indicated when the first prescription proved only **partially similar (palliative)**, produced short relief followed by rapid relapse with a changed symptom picture, or revealed that the initial assessment missed the underlying miasmatic stratum.',
        '**6. Intercurrent / Antimiasmatic Remedy (Nosode or Deep Constitutional)**: When well-indicated remedies fail to hold or act only briefly due to a **miasmatic block** (psora, sycosis, syphilis, or tubercular taint), an intercurrent remedy (e.g., *Sulphur*, *Psorinum*, *Medorrhinum*, *Syphilinum*, *Tuberculinum*) clears the obstacle so the indicated remedy can act.',
      ],
    },
  ],
  principlesAndConcepts: [
    'Kent emphatically warned: **"The first prescription is the easiest; the second prescription is the most difficult and determines the fate of the patient."**',
    'Prescribing **Placebo (Saccharum lactis)** while the first remedy is still actively curing is a vital clinical discipline—it satisfies the patient psychologically without disturbing the healing vital force.',
    'An **incompatible (inimical)** remedy must never follow the first prescription (e.g., *Phosphorus* after *Causticum*, *Silicea* after *Mercurius*, *Apis* after *Rhus tox*).',
  ],
  relevantAphorisms: [
    {
      aphorism: '§104',
      theme: 'Case Record Comparison',
      essence: 'Keeping an exact written record enables the physician to compare subsequent symptom states accurately before making a follow-up prescription.',
    },
    {
      aphorism: '§162–§168',
      theme: 'Partial Simillimum & Second Remedy',
      essence: 'When the first remedy only partially matches the disease, the physician re-examines the altered state and chooses the next most similar remedy.',
    },
    {
      aphorism: '§245–§248',
      theme: 'Wait-and-Watch & Repetition Rules',
      essence: 'Every perceptible and progressive improvement strictly contraindicates repeating any medicine; repetition is permitted only when improvement ceases or symptoms return (with 6th-ed. LM modification in §246–§248).',
    },
    {
      aphorism: '§249',
      theme: 'Antidoting Improper Medicine',
      essence: 'If a medicine produces new, troublesome symptoms not belonging to the disease, it was not homoeopathically chosen and must be antidoted or followed by a more accurate simillimum.',
    },
  ],
  tables: [
    {
      caption: 'Summary of Kent’s Modes of Second Prescription',
      headers: ['Mode of 2nd Prescription', 'Clinical Indication', 'Classical Example'],
      rows: [
        ['**Repetition of 1st Remedy**', 'Original symptoms return unchanged after clear amelioration', 'Repeating *Sulphur* 200C when old itching returns after weeks of relief'],
        ['**Antidote**', 'Violent aggravation or dangerous new proving symptoms', '*Nux vomica* or *Camphora* after over-reaction to an ill-chosen drug'],
        ['**Complementary Remedy**', 'Acute remedy finished its work; chronic diathesis remains', '*Belladonna* followed by *Calcarea carbonica*'],
        ['**Cognate / Deep Follow-up**', 'Chronic picture evolves cleanly to the next constitutional layer', '*Sulphur* → *Calcarea carb* → *Lycopodium*'],
        ['**Change of Remedy / Plan**', '1st remedy was only partially similar or wrong', 'Re-taking totality and selecting true simillimum'],
      ],
    },
  ],
  examplesAndClinicalSignificance: [
    'In acute follicular tonsillitis cured initially by **Belladonna**, the recurrent chilly, sweaty, sluggish constitutional susceptibility is later eradicated by its complementary **Calcarea carbonica**.',
    'In chronic cases, rushing to repeat a high potency during steady improvement causes **medicinal aggravation** and **zig-zag cure** (*Organon* §245).',
  ],
  conclusion:
    'The **Second Prescription** is the true test of a homoeopathic physician’s mastery of **Organon, Materia Medica, and prognosis**. By observing the vital force patiently, respecting **§245**, and choosing accurately among repetition, antidoting, complementary, cognate, or intercurrent prescribing, the physician guides chronic disease toward a gentle, permanent cure.',
};

export const ANS_KENTS_TWELVE_OBSERVATIONS: OrganonModelAnswer = {
  definitionAndIntro:
    '**Prognosis** in homoeopathy means forecasting the course, curability, and ultimate outcome of a case **after administering a homoeopathic remedy** by carefully interpreting the reaction of the **Vital Force**. **Dr. J. T. Kent** formulated **Twelve Prognostic Observations** (*Lectures on Homoeopathic Philosophy*, Lecture XXXV) to help physicians judge whether a case is curable, incurable, improving, or mismanaged.',
  detailedExplanation: [
    {
      heading: 'The Twelve Observations of Dr. J. T. Kent',
      table: {
        caption: 'Kent’s Twelve Observations: Clinical Meaning, Prognosis & Physician’s Action',
        headers: ['Obs. No.', 'Observation After Remedy', 'Prognosis & Interpretation', 'Action Required'],
        rows: [
          ['**1st**', 'Prolonged aggravation and **final decline** of the patient', '**Grave / Incurable**: Advanced structural pathology; potency too high (antipsoric too deep); vital reaction exhausted.', '**Antidote** immediately; give only low potencies or mild palliatives.'],
          ['**2nd**', '**Long aggravation**, followed by **slow, final improvement**', '**Guardedly Favourable**: Beginning of tissue change / deep chronic state; vital force still capable of recovery.', '**Wait patiently** (give *Sac. lac.*); do not repeat prematurely.'],
          ['**3rd**', '**Quick, short, strong aggravation**, followed by **rapid, lasting improvement**', '**Most Favourable (Ideal)**: Superficial/functional disorder, high vitality, accurate simillimum.', '**Do not interfere**; allow cure to progress unhindered.'],
          ['**4th**', '**No aggravation whatever**, with steady recovery of the patient', '**Very Favourable (Ideal Precision)**: Exact simillimum in the exact potency matching patient’s susceptibility; no organic disease.', '**Wait**; best possible prescription in functional/acute cases.'],
          ['**5th**', '**Amelioration comes first**, followed later by **aggravation**', '**Unfavourable**: Either the remedy was only **superficial/palliative** OR the case is **incurable** (advanced pathology).', 'Re-evaluate case carefully; if curable, find deeper true simillimum.'],
          ['**6th**', '**Too short relief** of symptoms', '**Unfavourable / Obstacle Present**: Either an **antidoting factor** (coffee, drugs, maintaining cause) exists in acute cases, OR **advanced structural change** prevents sustained reaction in chronic cases.', 'Remove maintaining causes/antidotes; assess organ damage.'],
          ['**7th**', '**Full-time amelioration** of symptoms, yet **no special relief of the patient** (general state unimproved)', '**Limited / Palliative**: Patient has latent structural limits; remedy acts only palliatively as far as pathology permits.', 'Maintain gentle palliation; avoid high deep-acting potencies.'],
          ['**8th**', 'Patients who **prove every remedy** they receive', '**Hypersensitive / Idiosyncratic Prover**: Constitutions overly sensitive to dynamic potencies; often incurable if oversensitive due to broken vitality.', 'Use moderate/lower potencies (30C or 200C carefully) and avoid over-repetition.'],
          ['**9th**', '**Action of medicines upon provers** (healthy or near-healthy individuals)', '**Proving Phenomenon**: Healthy provers benefit overall while manifesting pure pathogenetic symptoms.', 'Record pure symptoms carefully for Materia Medica.'],
          ['**10th**', '**New symptoms appearing** after the remedy', '**Unfavourable (Wrong Prescription)**: If many new symptoms appear that were never in the patient’s history, the remedy is **not homoeopathic**.', 'Wait to see if they subside; if severe/persistent, **antidote** and retake the case.'],
          ['**11th**', '**Old symptoms reappearing**', '**Very Favourable (Curative)**: Proof that cure is proceeding in **reverse order of appearance** (Hering’s Law).', '**Do not touch/interfere**; give placebo and let old symptoms pass off spontaneously.'],
          ['**12th**', 'Symptoms take the **wrong direction** (from periphery to centre / skin to vital organs)', '**Dangerous / Suppressive**: Cure is reversing Hering’s Law (e.g., eczema disappears and asthma develops).', '**Antidote immediately** to restore outward direction and save vital organs.'],
        ],
      },
    },
  ],
  principlesAndConcepts: [
    '**Good Prognosis Group**: Observations **2, 3, 4, and 11** signify genuine curative vital reaction.',
    '**Unfavourable / Cautionary Group**: Observations **1, 5, 6, 7, 10, and 12** warn of advanced pathology, wrong prescription, maintaining causes, or dangerous suppression.',
    '**Hering’s Law of Cure** underpins Observations 11 and 12: cure must proceed from **within outwards, above downwards, more vital to less vital organs, and in reverse order of symptom appearance**.',
  ],
  relevantAphorisms: [
    {
      aphorism: '§157–§161',
      theme: 'Homoeopathic Aggravation',
      essence: 'A brief, gentle intensification of original symptoms after an accurate remedy is a favourable sign of impending cure (basis of Kent’s 3rd Observation).',
    },
    {
      aphorism: '§245',
      theme: 'No Repetition During Improvement',
      essence: 'As long as progressive improvement continues, no further dose is to be given.',
    },
    {
      aphorism: '§249',
      theme: 'New Troublesome Symptoms',
      essence: 'Appearance of new non-disease symptoms indicates an improperly selected remedy (basis of Kent’s 10th Observation).',
    },
    {
      aphorism: '§253',
      theme: 'Earliest Signs of Improvement or Aggravation',
      essence: 'The state of mind and general disposition is the earliest and most reliable indicator of incipient amelioration or deterioration.',
    },
  ],
  examplesAndClinicalSignificance: [
    'If a patient treated for bronchial asthma develops a brief return of a childhood skin eruption while breathing becomes free (**11th Observation**), the physician must **wait with placebo** rather than applying ointment or changing the remedy.',
    'Conversely, if joint pains vanish rapidly after a remedy while pericarditis or dyspnoea ensues (**12th Observation**), immediate **antidoting** is mandatory.',
  ],
  conclusion:
    '**Kent’s Twelve Observations** provide the clinical compass of homoeopathic follow-up, linking Hahnemann’s **§157–§161 and §245–§253** with **Hering’s Law** to prevent premature repetition, recognize curability, and guide the **Second Prescription** safely.',
};

export const ANS_MENTAL_DISEASES_HAHNEMANN: OrganonModelAnswer = {
  definitionAndIntro:
    'In Hahnemann’s *Organon of Medicine* (**§210–§230**), **Mental and Emotional Diseases** are classified as **one-sided chronic diseases of psoric origin** in which the disturbance of mind and disposition has grown so predominant that the accompanying bodily symptoms have receded into the background. Hahnemann emphasized that **mental diseases are not separate from corporeal diseases**—every bodily illness involves some alteration of the mind (**§210–§213**).',
  detailedExplanation: [
    {
      heading: 'Hahnemann’s Four-Fold Classification & Treatment of Mental Diseases (§215–§230)',
      table: {
        caption: 'Hahnemannian Classification and Specific Management of Mental Diseases',
        headers: ['Type of Mental Disease', 'Aphorisms', 'Pathogenesis / Origin', 'Hahnemannian Line of Treatment'],
        rows: [
          ['**1. Somatopsychic (Chronic Bodily Disease Transformed into Insanity)**', '**§215–§220**', 'A long-standing bodily illness (e.g., lung suppuration, ulcers, suppressed skin eruption) suddenly subsides and transforms into mania or melancholia (vicarious metastasis to the mind).', 'Obtain complete **history of prior bodily symptoms** from relatives + current mental symptoms → form **complete totality** → treat with **deep-acting antipsoric remedies** (*Sulphur*, *Calcarea*, *Psorinum*, *Lachesis*, *Aurum*).'],
          ['**2. Acute Mental Disease (Sudden Outbreak)**', '**§221–§223**', 'Sudden eruption of insanity/mania in an apparently calm person triggered by **fright, vexation, grief, or spirituous liquors** (acute flare-up of latent psora).', '1st phase: **Acute non-antipsoric remedies** in high potency (*Aconite*, *Belladonna*, *Stramonium*, *Hyoscyamus*, *Veratrum album*, *Merc.*) to calm the acute storm.\n2nd phase: Follow with **antipsoric treatment** (§222) to eradicate latent psora and prevent relapse.'],
          ['**3. Mental Disease of Doubtful Origin**', '**§224**', 'Uncertain whether arising from corporeal psoric disease OR from **defective education, bad habits, corrupt morals, neglect of mind, superstition, or ignorance**.', '**Therapeutic Test**: Apply sensible friendly exhortations, consolatory arguments, and moral counsel. If due to bad habits/education, patient improves; if of **true bodily/psoric origin**, patient quickly grows worse (melancholic becomes sadder, maniac more furious) → confirms need for **antipsoric remedies**.'],
          ['**4. Psychosomatic (Purely Emotional Origin)**', '**§225–§226**', 'Originating primarily in the **emotional sphere** from prolonged anxiety, worry, vexation, wrongs, or repeated fright, which later deranges bodily health.', 'If **recent** (before bodily organs are deeply affected): **Psychical remedies** — display of confidence, friendly exhortation, sensible advice, well-disguised deception, change of environment, and supportive regimen.\nIf **long-standing**: Combine psychical management with **antipsoric constitutional remedies** (§227).'],
        ],
      },
    },
    {
      heading: 'Hahnemann’s Humane Moral Regimen & Auxiliary Management (§228–§230)',
      bullets: [
        '**Zero Coercion or Cruelty**: Strictly forbids corporal punishment, beatings, chains, cold-water torture, or harsh scolding (§228)—making Hahnemann a world pioneer of humane psychiatry (demonstrated famously in his cure of **Klockenbring**, 1792).',
        '**Empathetic Conduct by Physician & Relatives**: Meet furious mania with **calm intrepidity and cool, firm resolution**; meet sorrowful weeping with **mute, compassionate sympathy**; meet senseless chattering with **dignified silence** (never argue logically against delusions, which only aggravates them).',
        '**Disguised Administration of Medicine**: In patients who refuse medicine out of paranoia, administer the odourless, tasteless dynamic remedy mixed discreetly in their usual drink (§228).',
        '**Removal of External Exciting Causes**: Shield the patient from disturbing visitors, humiliating reminders, and emotional triggers (§229).',
      ],
    },
  ],
  principlesAndConcepts: [
    'In **every** disease (even apparently physical ones), the **state of disposition and mind** is often the **decisive factor** in choosing the simillimum (**§211–§213**; e.g., *Aconite* vs *Pulsatilla* vs *Nux vomica* vs *Ignatia*).',
    'Never treat an acute manic crisis with antipsorics straight away—calm the acute explosion first (**§221**), then uproot the latent psora (**§222**).',
  ],
  relevantAphorisms: [
    { aphorism: '§210', theme: 'Nature of Mental Diseases', essence: 'Almost all mental/emotional diseases are one-sided psoric diseases where mental symptoms have heightened while physical ones declined.' },
    { aphorism: '§211–§213', theme: 'Primacy of Mental State', essence: 'The state of the patient’s mind and disposition is of chief importance in selecting a homoeopathic remedy.' },
    { aphorism: '§215–§220', theme: 'Somatopsychic Insanity', essence: 'Case taking requires reconstructing past physical symptoms from relatives and prescribing antipsorics on the combined totality.' },
    { aphorism: '§221–§223', theme: 'Acute Insanity', essence: 'Treat sudden flare-ups first with acute remedies (*Acon.*, *Bell.*, *Stram.*, *Hyos.*, *Verat.*) followed by antipsorics.' },
    { aphorism: '§224–§227', theme: 'Doubtful & Emotional Origin', essence: 'Distinguish moral/educational faults from true psoric disease; use psychical therapy in recent emotional cases and antipsorics in deep cases.' },
    { aphorism: '§228–§230', theme: 'Humane Psychiatric Management', essence: 'Prescribes gentle, dignified, non-coercive psychological care alongside exact homoeopathic prescribing.' },
  ],
  examplesAndClinicalSignificance: [
    'A patient whose chronic eczema was suppressed with zinc ointment and who subsequently developed severe depressive melancholia represents **§215–§216**; only an **antipsoric remedy** (e.g., *Sulphur* or *Graphites*) covering both the previous skin state and current depression will cure.',
    'Acute delirium after intense fright calls for *Aconite*, *Opium*, or *Stramonium* (**§221**), followed by constitutional antipsoric care (**§222**).',
  ],
  conclusion:
    'Hahnemann’s aphorisms **§210–§230** establish a **holistic, miasmatic, and profoundly humane** psychiatric framework—integrating past corporeal history, acute-versus-chronic prescribing, psychical therapy, and complete rejection of asylum cruelty.',
};

export const ANS_ONE_SIDED_DISEASES: OrganonModelAnswer = {
  definitionAndIntro:
    'According to Hahnemann (*Organon of Medicine*, **§172–§184**), **One-Sided Diseases (Partial Diseases)** are chronic or acute maladies that present **very few prominent symptoms**, obscuring almost all the other manifestations of the internal derangement and thereby making the selection of a homoeopathic simillimum exceptionally difficult.',
  detailedExplanation: [
    {
      heading: 'Are There Any True One-Sided Diseases in Reality? (§175)',
      paragraphs: [
        'Hahnemann explicitly answers this in **§175**: In **true physiological reality, no disease is genuinely one-sided**, because the Vital Force animates the entire organism as an indivisible whole (**§15**).',
        'A disease *appears* one-sided either because: (1) **Physician’s Defect of Observation** — the physician lacks keenness, patience, or skill in uncovering subtle constitutional, mental, and historical symptoms (**§175**), OR (2) **Natural Predominance of One Severe Symptom** — one intense local or mental symptom overshadows the fainter, quieter concomitant symptoms (**§174, §176**).',
      ],
    },
    {
      heading: 'Classification of One-Sided Diseases (§174)',
      bullets: [
        '**1. Internal One-Sided Diseases**: Presenting chiefly a single persistent internal physical complaint (e.g., chronic migraine/hemicrania of years’ standing, chronic diarrhoea, ancient cardialgia) OR a predominant **mental/emotional derangement** (**§210**).',
        '**2. External (Local) One-Sided Diseases**: Appearing predominantly on external parts of the body (e.g., chronic ulcers, warts, fistulae, skin eruptions, indurated glands — detailed further in **§185–§203**).',
      ],
    },
    {
      heading: 'Step-by-Step Hahnemannian Management (§176–§184)',
      bullets: [
        '**Step 1 — Rigorous Re-examination (§175–§176)**: Conduct an exhaustive, unprejudiced inquiry into past history, mental disposition, modalities, and suppressed discharges to verify that no symptoms were overlooked.',
        '**Step 2 — Select the First Best-Matched (Partially Similar) Remedy (§177–§178)**: Using the few available striking/characteristic symptoms, prescribe the most closely indicated medicine available.',
        '**Step 3 — Observe the Clinical Outcome (§179–§181)**: Rarely, the first remedy cures directly if the few symptoms were highly characteristic (**§178**). More commonly, being only partially similar, it removes part of the disease and **elicits accessory symptoms** — partly mild drug symptoms and partly **latent, previously hidden symptoms of the patient’s own disease** (**§180–§181**).',
        '**Step 4 — Construct a Fuller New Totality (§182–§183)**: Combine the remaining original symptoms with the newly unveiled disease symptoms to form a much **clearer, fuller symptom picture**.',
        '**Step 5 — Prescribe the Second More Accurate Remedy (§183–§184)**: Choose the next closely matching remedy on the expanded totality, repeating this methodical process until complete recovery is achieved.',
      ],
    },
  ],
  principlesAndConcepts: [
    'Most true one-sided diseases are **chronic psoric maladies** (or complicated with sycosis/syphilis) that have masked their systemic expression behind a single focal complaint.',
    '**Never apply external topical suppressants** to external one-sided maladies (**§194–§203**), as this destroys the sole visible guide to cure.',
  ],
  relevantAphorisms: [
    { aphorism: '§172–§173', theme: 'Definition & Difficulty', essence: 'Diseases with too few symptoms are termed one-sided because only one or two chief symptoms appear, obscuring the rest.' },
    { aphorism: '§174', theme: 'Two Divisions', essence: 'Divided into internal complaints (physical or mental) and external/local complaints.' },
    { aphorism: '§175', theme: 'Reality of One-Sidedness', essence: 'Apparent paucity of symptoms is frequently attributable to the physician’s lack of thorough observation.' },
    { aphorism: '§177–§184', theme: 'Therapeutic Strategy', essence: 'Prescribe the best-matched remedy on available symptoms; allow accessory/unveiled symptoms to complete the picture for the subsequent more exact remedy.' },
  ],
  examplesAndClinicalSignificance: [
    'A patient presenting solely with periodic right-sided headache (*hemicrania*) receives *Sanguinaria* or *Belladonna* (**§177**); afterwards, suppressed gastric acidity, chilliness, and specific sleep modalities emerge (**§181**), revealing *Lycopodium* or *Sepia* as the true deep curative simillimum (**§183**).',
  ],
  conclusion:
    'One-sided diseases are **not truly single-symptom disorders** but masked systemic derangements. Through meticulous case-taking (**§175**) and staged prescribing (**§177–§184**), the homoeopath gently unfolds the hidden totality and achieves permanent cure.',
};

export const ANS_MIASM_AND_PSORA: OrganonModelAnswer = {
  definitionAndIntro:
    'The word **Miasm** (Greek *miasma* = stain, pollution, noxious taint) was used by **Dr. Samuel Hahnemann** to denote a **dynamic, infectious, disease-producing principle** that deranges the human Vital Force. In **§78–§81** of the *Organon* and *The Chronic Diseases* (1828), Hahnemann classified **True Natural Chronic Diseases** into **three fundamental chronic miasms**: **Psora**, **Sycosis**, and **Syphilis**—declaring **Psora** to be the oldest, most universal, and the **"Hydra-headed monster"** underlying nearly seven-eighths of all non-venereal chronic diseases.',
  detailedExplanation: [
    {
      heading: 'Hahnemann’s Discovery of Chronic Miasms (1816–1828)',
      bullets: [
        'After 12 years of rigorous clinical observation, Hahnemann noticed that non-venereal chronic diseases, even when treated with the best-selected remedies, kept **relapsing with progressively worse symptoms**.',
        'He concluded that the visible chronic illness was merely a **fragment of a deep-seated primordial dynamic taint**—the **chronic miasm**—which the unaided Vital Force can never extinguish on its own (**§78**).',
      ],
    },
    {
      heading: 'Classification of Miasms',
      table: {
        caption: 'Hahnemannian Classification of Miasms',
        headers: ['Category', 'Sub-Types', 'Core Characteristics'],
        rows: [
          ['**Acute Miasms (§73)**', 'Fixed (Smallpox, Measles, Scarlet fever, Whooping cough) & Recurring (Cholera, Influenza, Yellow fever)', 'Self-limiting course; acute infectious dynamic agents; fixed acute miasms usually attack once in a lifetime.'],
          ['**Chronic Non-Venereal Miasm (§80–§81)**', '**Psora** (Internal Itch / Scabies-like vesicular taint)', 'Functional/deficiency/hypersensitivity bias; itch, dryness, anxiety, functional disturbances across every organ system.'],
          ['**Chronic Venereal Miasms (§79)**', '**Sycosis** (Fig-wart / Gonorrhoeal) & **Syphilis** (Chancre / Venereal)', '**Sycosis**: Infiltration, overgrowth, warts, rheumatism, catarrh.\n**Syphilis**: Ulceration, structural destruction, necrosis, night aggravation.'],
        ],
      },
    },
    {
      heading: 'Psora Miasm in Detail — Stages & Clinical Manifestations (§80–§81)',
      bullets: [
        '**Stage 1 — Moment of Dynamic Infection**: Contact with the psoric miasm instantaneously deranges the internal Vital Force dynamically.',
        '**Stage 2 — Primary External Manifestation (Vicarious Safety Valve)**: After days/weeks of internal incubation, the Vital Force throws out a **pruritic vesicular skin eruption** (itch-vesicles with voluptuous itching, burning after scratching, worse at night and from warmth of bed). As long as this eruption remains on the skin, internal vital organs are protected.',
        '**Stage 3 — Latent (Dormant) Psora**: If the primary eruption is **suppressed** by external ointments/caustics, the internal miasm retreats into dormancy, showing subtle warning signs (dryness of skin, offensive sweat, frequent colds, piles, headaches, constipation, timidity).',
        '**Stage 4 — Secondary (Awakened) Psora**: Triggered by grief, shocks, acute illness, or deprivation, latent psora explodes into **innumerable secondary chronic diseases** across every organ system.',
      ],
    },
    {
      heading: 'Characteristic Clinical Features of Psora',
      bullets: [
        '**Mind & Disposition**: Anxiety, fearfulness, apprehension, alertness, mental restlessness, oversensitivity to impressions, fear of poverty/failure, religious or health anxiety (yet clear intellect and remorse, unlike syphilitic dullness or sycotic suspicion).',
        '**Generalities & Pathology**: **Functional derangements** and **deficiency/lack** (lack of vital heat, anaemia, debility, poor assimilation, constipation without structural obstruction); **hypersensitivity** to cold air, noise, odours, and weather changes.',
        '**Skin**: Dry, rough, dirty, unhealthy skin; **voluptuous itching** worse from warmth of bed and washing, relieved temporarily by scratching until burning/bleeding occurs.',
        '**Modalities**: Symptoms generally **worse in winter, cold dry weather, morning or evening, during full moon**, and **better by natural discharges** (sweat, diarrhoea, menses, skin eruption reappearing) and **lying down / rest**.',
        '**Key Antipsoric Remedies**: *Sulphur* (King of Antipsorics), *Psorinum* (Nosode), *Calcarea carbonica*, *Lycopodium*, *Graphites*, *Hepar sulph*, *Sepia*, *Silicea*, *Natrum muriaticum*, *Arsenicum album*.',
      ],
    },
  ],
  principlesAndConcepts: [
    'Psora is **never a mere local skin disease**; the skin vesicle is only the **external vicarious representative** of an already established internal dynamic malady (**§80, §194–§201**).',
    '**Pseudo-psora (Tubercular Miasm)** was later described by J. H. Allen and Kent as a complex combination of **Psora + Syphilis**.',
  ],
  relevantAphorisms: [
    { aphorism: '§78', theme: 'True Natural Chronic Diseases', essence: 'True chronic diseases arise from a chronic miasm and steadily worsen until death unless cured by proper homoeopathic art.' },
    { aphorism: '§79', theme: 'Syphilis and Sycosis', essence: 'Venereal chronic miasms (Syphilis and Sycosis) are named as distinct chronic miasms.' },
    { aphorism: '§80–§81', theme: 'Psora — The Fundamental Chronic Miasm', essence: 'Psora is the only real fundamental cause and producer of almost all non-venereal chronic diseases (nervous debility, hysteria, asthma, epilepsy, insanity, skin maladies, etc.).' },
    { aphorism: '§82', theme: 'Individualization Remains Essential', essence: 'Even knowing the chronic miasm, the physician must individualize every single case by its unique totality of symptoms.' },
    { aphorism: '§204–§209', theme: 'Treatment of Chronic Miasms', essence: 'Chronic miasmatic diseases require careful tracing of suppressed primary manifestations and deep antimiasmatic remedies.' },
  ],
  examplesAndClinicalSignificance: [
    'Suppression of a psoric skin eruption with topical steroids frequently precipitates **bronchial asthma, migraine, or allergic rhinitis**—which only clear permanently when an **antipsoric remedy** restores the outward direction of cure.',
  ],
  conclusion:
    'Hahnemann’s **Miasmatic Doctrine**—with **Psora** as the foundational soil of functional chronic disease—explains why chronic illnesses relapse and guides deep constitutional prescribing to achieve permanent eradication rather than temporary palliation.',
};

export const ANS_DRUG_PROVING: OrganonModelAnswer = {
  definitionAndIntro:
    '**Drug Proving (Homoeopathic Pathogenetic Trial)** is the systematic, scientific experimentation of medicinal substances upon **healthy human beings** of both sexes and various constitutions to discover their pure, positive pathogenetic (disease-producing) powers (**§105–§145**). As Hahnemann declared in **§108**, there is **no other sure or natural way** to learn the true curative virtues of medicines.',
  detailedExplanation: [
    {
      heading: 'Why Proving Must Be Done on Healthy Human Beings (§106–§108)',
      bullets: [
        '**Not on the Sick (§107)**: In sick patients, pure medicinal effects intermingle with natural disease symptoms, making it impossible to separate drug action from disease expression.',
        '**Not Exclusively on Animals**: Animals cannot verbally communicate **subjective sensations, mental/emotional states, or fine modalities**—the highest-grade symptoms in homoeopathic prescribing.',
        '**Not by Chemical Analysis or Doctrine of Signatures**: Chemistry reveals material composition, not dynamic effects on the living human Vital Force.',
      ],
    },
    {
      heading: 'Selection & Qualifications of Ideal Provers (§125–§127, §139, §141)',
      bullets: [
        '**Health & Constitution**: Must be **reasonably healthy, intelligent, sensitive, truthful, and conscientious**—free from acute or active chronic illness.',
        '**Both Sexes & Diverse Ages (§127)**: Necessary to elicit sex-specific (uterine, menstrual, prostatic) and constitutional symptoms.',
        '**The Physician Himself as Best Prover (§141)**: Hahnemann states the **best provings** are conducted by the unprejudiced, careful physician upon himself, as he knows with absolute certainty what he feels and learns true self-observation.',
      ],
    },
    {
      heading: 'Diet, Regimen & Preparation of the Medicine (§121–§129)',
      bullets: [
        '**Strict Bland Diet (§125)**: Plain, nourishing, non-medicinal food; **strictly avoid** coffee, tea, alcohol, spices, green herbs, roots, strong perfumes, or medicines during proving.',
        '**Calm Lifestyle (§126)**: Avoid excessive mental exertion, emotional shocks, dissipation, and physical exhaustion.',
        '**Source & Purity of Drug (§122–§124)**: Use only **single, pure, well-identified, unadulterated medicines**—never mixtures (§124).',
        '**Potency & Dosage (§128–§129)**: In the **6th Edition (§128)**, Hahnemann recommends proving drugs in the **30th centesimal potency** (4–6 moistened globules daily on an empty stomach for several days), because potentization unfolds latent dynamic powers of inert substances (*Natrum mur.*, *Silicea*, *Lycopodium*, *Carbo veg.*). If weak, gradually increase doses (§129).',
      ],
    },
    {
      heading: 'Conduct of Proving, Recording & Verification (§130–§145)',
      bullets: [
        '**Daybook / Proving Journal (§139)**: Prover writes every sensation immediately in plain, exact language, noting **location, sensation, modalities (time, posture, eating, motion, temperature, §133), concomitants**, and exact time elapsed since ingestion (§130).',
        '**Daily Interrogation by Director (§139–§140)**: The director reads the prover’s notes daily, asking non-leading clarifying questions while the memory is fresh.',
        '**Primary, Secondary & Alternating Actions (§111–§115)**: Distinguish primary drug impressions from vital counter-action; note alternating actions (§115) and **idiosyncratic symptoms (§117)** (which are genuine pathogenetic effects).',
        '**Re-proving & Clinical Verification (§135–§137)**: A complete drug picture requires **multiple provers** of diverse constitutions; verified pure symptoms build the **Materia Medica Pura (§143–§145)**.',
      ],
    },
  ],
  principlesAndConcepts: [
    '**No Surrogates (§119)**: Every single medicinal substance differs from every other in its dynamic action; therefore no drug can substitute for another.',
    '**Modern Standardization**: Modern HPTs (CCRH / LMHI guidelines) extend Hahnemann’s protocol with **double-blind, placebo-controlled, ethical IEC-approved protocols** while retaining Hahnemann’s qualitative symptom recording.',
  ],
  relevantAphorisms: [
    { aphorism: '§105–§108', theme: 'Purpose & Necessity of Proving', essence: 'Acquiring pure knowledge of medicinal pathogenetic powers requires testing drugs solely on healthy human beings.' },
    { aphorism: '§111–§117', theme: 'Actions & Idiosyncrasy', essence: 'Distinguishes primary, secondary, and alternating drug actions; affirms idiosyncratic reactions (§117) as true drug effects.' },
    { aphorism: '§118–§120', theme: 'Individuality of Drugs', essence: 'Each medicine has unique effects; no surrogates exist (§119).' },
    { aphorism: '§125–§129', theme: 'Prover Regimen & 30C Potency', essence: 'Details non-medicinal diet, lifestyle, both sexes (§127), and 30th centesimal proving potency (§128, 6th ed.).' },
    { aphorism: '§133–§141', theme: 'Modalities, Recording & Physician-Prover', essence: 'Testing modalities systematically (§133), keeping accurate daybooks (§139), and the physician as ideal prover (§141).' },
    { aphorism: '§143–§145', theme: 'Materia Medica Pura', essence: 'Pure, verified proving data form the only true, reliable Homoeopathic Materia Medica.' },
  ],
  examplesAndClinicalSignificance: [
    'Hahnemann’s **1790 Cinchona Bark experiment** on himself was the first historical homoeopathic proving, unveiling *Similia Similibus Curentur*.',
    'Proving in the **30th potency (§128)** unlocked the profound curative spheres of chemically inert substances such as *Lycopodium*, *Silicea*, *Natrum muriaticum*, and *Graphites*.',
  ],
  conclusion:
    '**Drug Proving (§105–§145)** is the experimental bedrock of Homoeopathy—replacing speculative pharmacology with direct, reproducible human pathogenetic knowledge compiled into the *Materia Medica Pura*.',
};

export const ANS_EVALUATION_HAHNEMANN_AND_KENT: OrganonModelAnswer = {
  definitionAndIntro:
    '**Evaluation (Grading / Valorisation) of Symptoms** is the systematic process of weighing and ranking every symptom gathered during case taking according to its **individualizing value and diagnostic importance** for selecting the simillimum. Without evaluation, a case record is merely a heap of raw data; with evaluation, the true **Totality of Symptoms** emerges.',
  detailedExplanation: [
    {
      heading: '1. Dr. Samuel Hahnemann’s Method of Evaluation (§153 & §211–§213)',
      bullets: [
        '**Primary Division (Organon §153)**: Hahnemann divides all symptoms into two broad groups:\n1. **Characteristic (Uncommon / Striking / Singular / Peculiar) Symptoms (PQRS)**: Chiefly and almost solely kept in view because they individualize the patient (e.g., *thirstlessness during high fever* in *Pulsatilla*, *chilly yet better by cold applications* in *Ledum*).\n2. **Common (General / Indefinite) Symptoms**: Pathognomonic symptoms shared by almost every patient of that disease (e.g., loss of appetite, headache, debility, restless sleep, fever)—they help in **nosological diagnosis** but deserve little attention in remedy selection unless sharply qualified by modalities.',
        '**Importance of Mental & Disposition Symptoms (§211–§213)**: Hahnemann emphasized that changes in **mind and disposition** often turn the scale in choosing the remedy.',
        '**Causation & Maintaining Factors (§5, §7, §206)**: Exciting causes (acute) and fundamental chronic miasms (chronic) hold high evaluative priority.',
      ],
    },
    {
      heading: '2. Dr. J. T. Kent’s Method of Evaluation (Three-Tier Hierarchy)',
      bullets: [
        'Kent classified symptoms into **Generals** (affecting the **patient as a whole**, expressed as *"I feel..."*), **Particulars** (confined to a specific organ/part, expressed as *"My head/stomach..."*), and **Common Symptoms**.',
        '**Rank 1 — Mental Generals (Highest Value)**:\n- *1st Grade*: **Will & Emotions** (loves, hates, fears, jealousy, grief, suicidal impulse, desire/aversion to company).\n- *2nd Grade*: **Understanding / Intellect** (delusions, hallucinations, delirium, confusion).\n- *3rd Grade*: **Memory** (forgetfulness, absent-mindedness, mistakes in words/writing).',
        '**Rank 2 — Physical Generals (Second Highest Value)**: Reactions of the **whole organism** to external environment and physiological functions — **thermal reactions** (chilly/hot), **food cravings & aversions**, thirst, sleep/dreams, perspiration, weather/time modalities, **menstrual & sexual generals**, and pathological tissue tendencies (haemorrhagic, suppurative, indurative).',
        '**Rank 3 — Characteristic Particulars (Third Value)**: Organ-specific symptoms that are **peculiar, rare, or strongly qualified by modalities and concomitants** (e.g., *burning pain in stomach relieved by hot drinks* in *Arsenicum album*).',
        '**Rank 4 — Common / Pathognomonic Particulars (Lowest Value)**: Ordinary disease-defining symptoms (e.g., cough in bronchitis, burning micturition in UTI) — useful for clinical diagnosis but lowest for individualization.',
      ],
    },
    {
      heading: '3. Brief Overview of Other Classical Methods',
      bullets: [
        '**Boenninghausen’s Method**: Evaluates symptoms by **completeness** (Location, Sensation, Modalities, Concomitants — *Quis, Quid, Ubi, Quibus auxiliis, Cur, Quomodo, Quando*) and gives highest rank to **Modalities and Concomitants** using the *Doctrine of Analogy*.',
        '**Boger’s Method**: Emphasizes **Pathological Generals** (tissue affinity, diathesis, objective pathology), **Causation**, **Time & Thermal Modalities**, and **General Sensations**.',
        '**Garth Boericke’s Method**: Divides symptoms into **Basic Symptoms** (common/diagnostic) and **Determinative Symptoms** (characteristic/prescribing).',
      ],
    },
  ],
  tables: [
    {
      caption: 'Comparison of Hahnemann’s, Kent’s, Boenninghausen’s, and Boger’s Evaluation Methods',
      headers: ['Method', 'Top Priority Symptoms', 'Core Philosophy', 'Best Clinical Application'],
      rows: [
        ['**Hahnemann (§153)**', 'Striking, singular, uncommon, peculiar (**PQRS**) + Mental state (§211)', 'Pure individualization; discard vague common symptoms', 'All acute and chronic bedside prescribing'],
        ['**Kent**', '1. Mental Generals (Will → Intellect → Memory)\n2. Physical Generals\n3. Characteristic Particulars', '**From Centre to Circumference** (General to Particular)', 'Constitutional cases rich in mental & physical generals'],
        ['**Boenninghausen**', 'Complete Symptom (**Location + Sensation + Modality + Concomitant**)', '**Doctrine of Analogy** (grand generalization)', 'Cases with strong modalities & concomitants but scarce mentals'],
        ['**Boger**', 'Causation, **Pathological Generals**, Time & Thermal modalities', 'Pathological-clinical synthesis', 'Cases with pronounced tissue changes & clear modalities'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§153', theme: 'Characteristic vs Common Symptoms', essence: 'The more striking, singular, uncommon, and peculiar signs are chiefly and almost solely to be kept in view in searching for a homoeopathic remedy.' },
    { aphorism: '§211–§213', theme: 'Mental State in Evaluation', essence: 'The state of the patient’s disposition often chiefly determines the selection of the remedy.' },
    { aphorism: '§5 & §7', theme: 'Causation & Totality', essence: 'Exciting causes, miasmatic background, and the complete totality define the curative target.' },
  ],
  examplesAndClinicalSignificance: [
    'In a pneumonia case, **fever, cough, and chest consolidation** are **common symptoms** (diagnose pneumonia), whereas **dryness of mouth, great thirst for large quantities at long intervals, stitching chest pain better by lying on the painful side, and irritability wanting to be left alone** are **characteristic (§153)** symptoms pointing unerringly to *Bryonia alba*.',
  ],
  conclusion:
    '**Evaluation of Symptoms** transforms a raw case record into a sharp therapeutic portrait. Combining **Hahnemann’s §153 PQRS discipline** with **Kent’s hierarchy of Mental and Physical Generals** enables precise, reproducible selection of the simillimum.',
};

export const ANS_SUSCEPTIBILITY_AND_POSOLOGY: OrganonModelAnswer = {
  definitionAndIntro:
    '**Susceptibility** is defined by **Dr. Stuart Close** (*The Genius of Homoeopathy*) as **"the general quality or capability of the living organism of receiving impressions; the power to react to stimuli."** It is one of the fundamental attributes of life—essential for maintaining health (assimilation of food, air, warmth), for acquiring disease (reaction to morbific agents), and for achieving cure (reaction to the homoeopathic remedy).',
  detailedExplanation: [
    {
      heading: 'Types & Role of Susceptibility in Health, Disease, and Cure',
      bullets: [
        '**Normal / Physiological Susceptibility**: Maintains homeostasis—organism absorbs nutrients, responds to climate, and resists minor pathogens.',
        '**Morbid / Pathological Susceptibility**: Heightened or perverted vulnerability to morbific agents (e.g., miasmatic susceptibility, allergic hypersensitiveness, **idiosyncrasy** §117). Without susceptibility, no contagion or miasm can infect the organism (**§31**).',
        '**Therapeutic / Medicinal Susceptibility**: Capacity of the deranged Vital Force to react to the similar dynamic remedy (**§32–§33**). Human susceptibility to **homoeopathic medicinal potencies** is far stronger and more unconditional than to natural diseases (**§33**).',
      ],
    },
    {
      heading: 'Factors Modifying Susceptibility (Stuart Close)',
      bullets: [
        '**Age**: Highest in **children and young adults** (vital reaction quick and vigorous); gradually diminishes in **old age**.',
        '**Constitution & Temperament**: Highest in **nervous, sanguine, choleric, intelligent, sensitive** individuals; lower in **phlegmatic, torpid, sluggish** constitutions.',
        '**Habit & Environment**: Sedentary, intellectual urban workers are more susceptible than outdoor manual labourers accustomed to coarse stimuli, stimulants, or heavy drugs.',
        '**Pathological State of Disease**: Functional, acute, and mental disorders preserve **high susceptibility**; advanced organic/structural degeneration (e.g., end-stage malignancy, organ failure) drastically **reduces or extinguishes** curative susceptibility.',
        '**Suppression & Allopathic Drugging**: Heavy prior drugging or suppression blunts natural vital reactivity (may require *Nux vomica* or an intercurrent remedy to restore susceptibility).',
      ],
    },
    {
      heading: 'Direct Relationship of Susceptibility with Homoeopathic Posology (Potency & Repetition)',
      bullets: [
        '**Core Law of Posology (Stuart Close)**: **The degree of potency must be directly proportional to the degree of susceptibility** of the patient, and **inversely proportional to the degree of gross organic pathology**.',
        '**High Susceptibility → High Potency, Infrequent Repetition**: Clear, striking mental/characteristic similarity + vigorous vitality + functional illness → **High potencies** (200C, 1M, 10M) in single or infrequent doses.',
        '**Moderate Susceptibility → Medium Potency**: Balanced acute/subacute cases or mild hypersensitiveness → **30C–200C**.',
        '**Low / Diminished Susceptibility → Low Potency, More Frequent Repetition**: Torpid constitutions, advanced organic pathology, palliation in incurable cases, or organ-specific drainage → **Low potencies** (Q, 3X, 6C, 12C, 30C) repeated more frequently.',
        '**Hypersensitive / Idiosyncratic Patients**: Avoid very high centesimal potencies initially (which cause violent aggravations — Kent’s 1st/8th Obs.); prefer **50-millesimal (LM) potencies** (§270, 6th ed.) or olfaction (§288 footnote / §248) or cautious 30C.',
        '**Exhaustion of Susceptibility**: Repeating the exact same unmodified potency repeatedly exhausts susceptibility to that plane—hence Hahnemann introduced **slight modification of potency via succussion before every dose** in the 6th Edition (**§247–§248**).',
      ],
    },
  ],
  tables: [
    {
      caption: 'Clinical Correlation Between Susceptibility and Homoeopathic Posology',
      headers: ['Susceptibility Level', 'Typical Patient / Disease Profile', 'Recommended Potency', 'Repetition Strategy'],
      rows: [
        ['**High Susceptibility**', 'Young, sensitive, nervous; acute or functional chronic illness with sharp mental & PQRS match', '**High** (200C, 1M, 10M)', 'Single dose; **Wait & Watch** (§245)'],
        ['**Moderate Susceptibility**', 'Average adult; subacute/chronic functional illness; partial symptom clarity', '**Medium** (30C, 200C)', 'Infrequent repetition or split doses'],
        ['**Low / Torpid Susceptibility**', 'Elderly, coarse labourers, advanced structural/organic pathology, heavy prior drugging', '**Low** (Q, 3X, 6C, 12C, 30C)', 'More frequent repetition as needed'],
        ['**Hypersensitive / Idiosyncratic**', 'Proves every remedy; severe reactions to high C potencies', '**LM (50-Millesimal)** (0/1–0/3) or cautious 30C', 'Aqueous solution with gentle succussion / olfaction'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§31', theme: 'Conditional Natural Susceptibility', essence: 'Natural morbific agents possess only a conditional power to make us ill—they affect us only when our organism is sufficiently disposed and susceptible.' },
    { aphorism: '§32–§33', theme: 'Unconditional Medicinal Susceptibility', essence: 'The living human organism is far more readily and unconditionally affected by homoeopathic medicinal potencies than by natural morbific agents.' },
    { aphorism: '§117', theme: 'Idiosyncrasy', essence: 'Peculiar constitutional hypersusceptibility to specific substances.' },
    { aphorism: '§246–§248 & §275–§281', theme: 'Posology & Potency Modification', essence: 'Suitability of medicine depends equally on exact adaptation of the dose; modifying potency slightly at each repetition preserves susceptibility without aggravation.' },
  ],
  examplesAndClinicalSignificance: [
    'In an acute high fever of a vigorous child with classic *Belladonna* symptoms, **200C** acts rapidly and gently; in an elderly cirrhotic patient with ascites needing *Chelidonium* or *Carduus marianus* palliation, **mother tincture or 6C** is safer and more effective.',
  ],
  conclusion:
    '**Susceptibility** is the physiological bridge between the dynamic remedy and the living Vital Force. Judging susceptibility accurately by age, temperament, pathology, and similarity governs every sound decision in **homoeopathic posology**—preventing both over-aggravation and therapeutic failure.',
};

export const ANS_INTERMITTENT_AND_ALTERNATING: OrganonModelAnswer = {
  definitionAndIntro:
    'In *Organon of Medicine* (**§231–§244**), Hahnemann describes **Intermittent Diseases** as morbid states that return at **fixed or uncertain periods** with an apparently disease-free interval (*apyrexia* or interval of relative health) between paroxysms, and **Alternating Diseases** as a special variety of intermittent disease in which **two or three opposite morbid states** alternate with one another.',
  detailedExplanation: [
    {
      heading: '1. Alternating Diseases (§232)',
      bullets: [
        '**Definition**: Diseases in which **certain morbid states alternate at uncertain or fixed periods** with morbid states of a **different or opposite character** (e.g., melancholy alternating with cheerful mania; neuralgic headache alternating with gastric colic; skin eruption alternating with asthma; constipation alternating with diarrhoea).',
        '**Miasmatic Basis (§232)**: Almost all alternating diseases are **manifestations of pure Psora**, occasionally complicated with **Syphilis**.',
        '**Treatment**: Treated with **antipsoric remedies** (and antisyphilitic remedies if complicated by syphilis) covering **both alternating phases** in the totality.',
      ],
    },
    {
      heading: '2. Typical Intermittent Diseases (§233–§244)',
      bullets: [
        '**A. Non-Febrile Typical Intermittent Diseases (§233–§234)**: Non-febrile complaints returning at exact periodic intervals (e.g., periodic migraine every 7th day, periodic trigeminal neuralgia at the same hour daily, periodic asthma or epileptic fits). Usually **psoric** (rarely syphilitic) — cured by **antipsoric** remedies (sometimes intercurrent *Cinchona* to break periodicity).',
        '**B. Intermittent Fevers (§235–§244)** — subdivided into three clinical types:\n- **Sporadic Intermittent Fevers (§235)**: Isolated cases occurring in non-marshy regions; generally psoric.\n- **Epidemic Intermittent Fevers (§241)**: Outbreaks sharing a common collective character; treated via **Genus Epidemicus** (§101–§102, §241) followed by antipsorics if psora was awakened (§242).\n- **Endemic / Marsh Intermittent Fevers (§244)**: Occurring in marshy/malarious tracts; young healthy persons may recover by **leaving the marshy region** + a single or few doses of potentized *Cinchona* (or indicated remedy); if persistent, **antipsoric treatment** is indispensable.',
      ],
    },
    {
      heading: '3. Hahnemann’s Specific Rules for Treating Intermittent Fevers (§235–§240)',
      bullets: [
        '**Totality Must Include Both Paroxysm & Apyrexia (§235)**: Select a remedy that mirrors the exact **sequence, predominance, and modalities of the three stages** (Chill, Heat, Sweat) **AND** the **accessory symptoms during the apyrexia (fever-free interval)**.',
        '**Best Time to Administer the Remedy (§236)**: The **most useful and safest time** to give the medicine is **immediately or very soon after the termination of the paroxysm**, as soon as the patient has somewhat recovered from its effects. This gives the Vital Force maximum calm time during apyrexia to respond gently without violent collision.',
        '**If Apyrexia Is Very Short (§237)**: Administer the remedy as soon as the **perspiration begins to abate** or the declining stage sets in.',
        '**Repetition (§238)**: Repeat the dose only if the next paroxysm returns unchanged; if the patient remains cured, give no more.',
        '**Suppression Warning**: Massive crude doses of *Quinine / Cinchona* suppress the paroxysm without curing the psoric soil, producing chronic **Cinchona cachexia** (enlarged spleen/liver, dropsy, debility — §240).',
      ],
    },
  ],
  tables: [
    {
      caption: 'Classification & Therapeutic Approach to Intermittent and Alternating Diseases (§231–§244)',
      headers: ['Variety', 'Aphorism', 'Clinical Example', 'Primary Treatment'],
      rows: [
        ['**Alternating Disease**', '§232', 'Asthma alternating with eczema; mania alternating with melancholia', 'Antipsoric remedy covering **all alternating phases** (+ antisyphilitic if syphilitic)'],
        ['**Non-Febrile Intermittent**', '§233–§234', 'Periodic neuralgia (*Cedron*), weekly migraine (*Sulphur*, *Iris*)', 'Antipsoric treatment matching periodicity & constitutional totality'],
        ['**Sporadic / Epidemic Intermittent Fever**', '§235–§242', 'Quotidian, tertian, or quartan fevers (*Nat. mur.*, *Ars.*, *Eup. perf.*, *Nux vom.*)', 'Simillimum / Genus Epidemicus given **immediately after paroxysm** (§236)'],
        ['**Endemic Marsh Fever**', '§244', 'Malaria in swampy endemic districts', 'Remove from marshy locality + potentized *Cinchona* / simillimum + **antipsorics**'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§231–§232', theme: 'Intermittent & Alternating Diseases', essence: 'Defines intermittent diseases and alternating opposite morbid states (chiefly psoric).' },
    { aphorism: '§233–§234', theme: 'Non-Febrile Periodicity', essence: 'Typical non-febrile intermittent complaints returning at fixed periods require antipsoric therapy.' },
    { aphorism: '§235', theme: 'Totality in Intermittent Fevers', essence: 'Remedy must correspond to the chill-heat-sweat sequence and especially to the apyrexia symptoms.' },
    { aphorism: '§236–§238', theme: 'Timing of Administration', essence: 'Administer remedy immediately or very soon after the paroxysm ends, during the calm apyrexia.' },
    { aphorism: '§241–§244', theme: 'Epidemic & Marsh Fevers', essence: 'Apply Genus Epidemicus in epidemics and combine locality change, potentized *Cinchona*, and antipsorics in marsh fevers.' },
  ],
  examplesAndClinicalSignificance: [
    '*Natrum muriaticum* (chill at 10–11 AM, bursting headache, fever blisters on lips during apyrexia), *Eupatorium perfoliatum* (chill 7–9 AM with bone-breaking pains), and *Arsenicum album* (chill at 1–2 PM/AM with burning heat, anxiety, and sips of warm water) illustrate **§235** individualization.',
  ],
  conclusion:
    'Hahnemann’s aphorisms **§231–§244** show that periodicity and alternation are **dynamic miasmatic expressions**—cured permanently not by suppressive crude antiperiodics, but by matching the complete **paroxysm + apyrexia totality**, timing doses **immediately post-paroxysm (§236)**, and eradicating underlying **Psora**.',
};

export const ANS_PROPHYLAXIS: OrganonModelAnswer = {
  definitionAndIntro:
    '**Prophylaxis** (Greek *pro* = before + *phylassein* = to guard) means the **prevention of disease** before it manifests clinically. **Homoeopathic Prophylaxis (Homoeoprophylaxis)** is the safe, dynamic prevention of epidemic, sporadic, and constitutional diseases using potentized homoeopathic remedies selected according to the **Law of Similars**—alongside hygienic, sanitary, and dietary preservation of health (**§4, §73 footnote, §100–§102**).',
  detailedExplanation: [
    {
      heading: 'Historical Origin of Homoeopathic Prophylaxis',
      bullets: [
        '**1799 Scarlet Fever Epidemic (Königslutter, Germany)**: Dr. Samuel Hahnemann discovered that **Belladonna** (which both cured and mimicked smooth Sydenham’s scarlet fever) protected exposed children from contracting the disease. He published *Cure and Prevention of Scarlet Fever* (1801) and recorded this in the **footnote to §73** of the *Organon*.',
        '**1831 Asiatic Cholera Epidemic**: Hahnemann predicted and successfully advised **Camphora**, **Cuprum metallicum**, and **Veratrum album** as preventives and curatives solely from the epidemic symptom reports, achieving markedly lower mortality across Europe.',
      ],
    },
    {
      heading: 'Types of Homoeopathic Prophylaxis',
      bullets: [
        '**1. General / Hygienic Prophylaxis (§4, §77, §259–§263)**: Removal of exciting/maintaining causes, pure water, sanitation, nutrition, quarantine, and avoidance of unhealthy habits.',
        '**2. Specific Acute Epidemic Prophylaxis via Genus Epidemicus (§100–§102)**: Studying **several patients** in an active epidemic to assemble the collective symptom totality (**Genus Epidemicus**) and giving that dynamic remedy to healthy exposed contacts to temporarily extinguish their susceptibility to that epidemic.',
        '**3. Prophylaxis Using Nosodes**: Potentized disease products used selectively during outbreaks or familial predisposition (e.g., *Variolinum* for smallpox, *Morbillinum* for measles, *Pertussin* for whooping cough, *Influenzinum* for influenza, *Diphtherinum* for diphtheria).',
        '**4. Constitutional / Antimiasmatic Prophylaxis**: Treating latent **Psora, Sycosis, and Syphilis** early in life (or during pregnancy) using constitutional remedies (*Calcarea carb.*, *Sulphur*, *Tuberculinum*, *Psorinum*) to prevent inherited chronic tendencies from manifesting.',
      ],
    },
    {
      heading: 'How Homoeopathic Prophylaxis Works (Dynamic Mechanism)',
      paragraphs: [
        'According to **§31–§33**, a natural epidemic agent only infects a **susceptible** organism. Administering the **Genus Epidemicus** creates a mild, brief, non-harmful **dynamic artificial impression** on the Vital Force in the same sphere of susceptibility, rendering the organism temporarily **insusceptible (refractory)** to the weaker natural epidemic miasm without introducing toxic antigens or causing serum sickness.',
      ],
    },
  ],
  tables: [
    {
      caption: 'Classical Homoeopathic Prophylactics and Their Clinical Indications',
      headers: ['Disease / Epidemic', 'Classical Homoeopathic Prophylactic(s)', 'Key Source / Basis'],
      rows: [
        ['**Scarlet Fever (Sydenham’s)**', '**Belladonna**', 'Hahnemann (*Organon* §73 footnote, 1799)'],
        ['**Asiatic Cholera**', '**Cuprum metallicum**, **Camphora**, **Veratrum album**', 'Hahnemann (1831 European Epidemic)'],
        ['**Japanese Encephalitis (BCT Protocol)**', '**Belladonna**, **Calcarea carb.**, **Tuberculinum**', 'CCRH / Govt. of Andhra Pradesh Public Health Programme'],
        ['**Dengue / Chikungunya**', '**Eupatorium perfoliatum** (or current Genus Epidemicus)', 'Clinical epidemic totality'],
        ['**Measles / Whooping Cough / Mumps**', '**Pulsatilla** / *Morbillinum*; **Drosera** / *Pertussin*; **Pilocarpus** / *Parotidinum*', 'Kent, Clarke & Boericke'],
        ['**Smallpox**', '**Variolinum**, **Malandrinum**, **Thuja**', 'Burnett, Boericke & Kent'],
      ],
    },
    {
      caption: 'Homoeopathic Prophylaxis vs Conventional Immunization (Vaccination)',
      headers: ['Parameter', 'Homoeopathic Prophylaxis', 'Conventional Vaccination'],
      rows: [
        ['**Principle**', 'Dynamic **Law of Similars** (Genus Epidemicus / Nosode)', 'Antigen-antibody humoral/cellular immunity'],
        ['**Preparation**', 'Ultra-diluted potentized dynamic medicines', 'Attenuated/inactivated microbes, toxoids, or mRNA'],
        ['**Specificity**', 'Adapts immediately to **new/mutating epidemics** via symptom totality (§100–§102)', 'Requires prior pathogen isolation and vaccine manufacturing'],
        ['**Adverse Effects**', 'Minimal/gentle; no local abscess or anaphylaxis', 'Possible fever, local soreness, rare hypersensitivity'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§4', theme: 'Physician as Preserver of Health', essence: 'The physician is likewise a preserver of health if he knows the things that derange health and how to remove them.' },
    { aphorism: '§31–§33', theme: 'Susceptibility Basis', essence: 'Natural morbific agents act only conditionally upon susceptible organisms; dynamic remedies engage susceptibility more powerfully.' },
    { aphorism: '§73 (Footnote)', theme: 'Scarlet Fever Prophylaxis', essence: 'Hahnemann cites *Belladonna* as the true prophylactic and curative remedy for smooth scarlet fever.' },
    { aphorism: '§100–§102', theme: 'Genus Epidemicus', essence: 'Every epidemic is investigated as unique by combining symptoms from multiple patients to discover its collective curative and preventive remedy.' },
  ],
  examplesAndClinicalSignificance: [
    'In every new epidemic, the homoeopath must **never blindly copy a past remedy** (**§100**); the true prophylactic is the **current Genus Epidemicus** confirmed from active clinical cases.',
  ],
  conclusion:
    '**Homoeopathic Prophylaxis** fulfills **§4** (*Preserver of Health*) by uniting hygiene, **Genus Epidemicus (§100–§102)**, selective nosodes, and constitutional antimiasmatic care into a rapid, safe, and adaptable preventive strategy.',
};

export const ANS_INDIVIDUALIZATION: OrganonModelAnswer = {
  definitionAndIntro:
    '**Individualization** is the foundational homoeopathic principle of distinguishing **one sick person from every other sick person** suffering from the same named clinical disease, and distinguishing **one medicinal substance from every other medicine** in the Materia Medica. In Homoeopathy, we treat the **sick individual**, not merely the diagnostic disease label (**§82, §118–§119, §153**).',
  detailedExplanation: [
    {
      heading: 'Why Individualization Is Indispensable in Homoeopathy',
      bullets: [
        '**No Two Patients Are Identical**: Genetic makeup, miasmatic soil, mental disposition, emotional trauma, thermal preferences, diet, and environment differ in every human being (**§5**).',
        '**Disease Is a Dynamic Derangement of a Unique Vital Force**: Although ten patients may share the pathological diagnosis of *bronchial asthma* or *typhoid fever*, each Vital Force expresses the disturbance through **unique characteristic symptoms (PQRS, §153)**.',
        '**No Two Medicines Are Identical (§118–§119)**: Every drug produces a distinct, irreplaceable pathogenetic portrait; hence **no surrogates (substitutes)** exist.',
        '**Essential Even After Miasmatic Diagnosis (§82)**: Hahnemann stressed that discovering Psora, Sycosis, or Syphilis does **not** permit routine specific prescribing; meticulous individualization remains mandatory for every single patient.',
      ],
    },
    {
      heading: 'Two Pillars of Individualization',
      bullets: [
        '**1. Individualization of the Patient (Case Taking & Evaluation)**:\n- Thorough unprejudiced case taking (**§83–§104**).\n- Recording **mental generals** (fears, grief, irritability, weeping, consolation — **§211–§213**).\n- Recording **physical generals** (thermal state, thirst, food cravings/aversions, sleep, sweat).\n- Identifying **characteristic PQRS symptoms (§153)**, complete modalities (Location, Sensation, Modality, Concomitant), and exciting/maintaining causes (**§5**).',
        '**2. Individualization of the Remedy (Materia Medica Pura)**:\n- Selecting a **single simple remedy (§272–§274)** whose pure proving symptoms mirror the patient’s unique totality.\n- Individualizing **potency, dose, and repetition** according to the patient’s **susceptibility** (**§246–§248, §275–§281**).',
      ],
    },
  ],
  tables: [
    {
      caption: 'Example of Individualization in Three Patients Diagnosed with Bronchial Asthma',
      headers: ['Patient Profile', 'Key Individualizing Characteristics (§153)', 'Indicated Simillimum'],
      rows: [
        ['**Patient A**', 'Attacks **1–2 AM**, intense **restlessness & fear of death**, chilly, burning chest **better by warm sips** and sitting upright', '**Arsenicum album**'],
        ['**Patient B**', 'Worse in **damp rainy weather**, attacks **4–5 AM**, rattling mucus with green expectoration, holds chest while coughing', '**Natrum sulphuricum**'],
        ['**Patient C**', 'Constant **nausea not relieved by vomiting**, clean tongue, suffocative chest constriction with rattling, no thirst', '**Ipecacuanha**'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§5', theme: 'Individual Context', essence: 'Physical constitution, moral/intellectual character, occupation, habits, social relations, age, and miasm shape each individual case.' },
    { aphorism: '§82', theme: 'Mandatory Individualization', essence: 'Even in chronic miasmatic diseases, strict individualization of every case remains an indispensable duty.' },
    { aphorism: '§118–§119', theme: 'Individuality of Drugs', essence: 'Every medicine has peculiar, distinct effects; no drug can substitute for another.' },
    { aphorism: '§153', theme: 'PQRS Characteristic Symptoms', essence: 'Striking, singular, uncommon, and peculiar symptoms individualize the case for remedy selection.' },
  ],
  examplesAndClinicalSignificance: [
    'Individualization prevents **routine/specific prescribing** (treating a disease name with a fixed drug), explains why one medicine cures one migraine patient while failing in another, and lies at the heart of personalized homoeopathic care.',
  ],
  conclusion:
    '**Individualization** is the truthful, scientific, and dependable cornerstone of Homoeopathy—uniting unique patient biology with unique drug pathogenesis to achieve **rapid, gentle, and permanent cure (§2)**.',
};

export const ANS_DIET_AND_REGIMEN: OrganonModelAnswer = {
  definitionAndIntro:
    '**Diet and Regimen** refers to the systematic regulation of a patient’s **food, drinks, daily habits, clothing, environment, and mental-emotional lifestyle** during homoeopathic treatment. In **§259–§263** of the *Organon of Medicine*, Hahnemann provides distinct, practical, and compassionate guidelines for **chronic diseases** versus **acute diseases** so that no external medicinal or lifestyle obstacle interferes with the minute dynamic dose.',
  detailedExplanation: [
    {
      heading: '1. Diet and Regimen in Chronic Diseases (§259–§261)',
      bullets: [
        '**Why Strict Regulation Is Essential (§259)**: Because the homoeopathic dose is exceedingly minute and dynamic, everything in the patient’s diet or lifestyle that possesses **medicinal action** must be removed lest it extinguish, antidote, or disturb the delicate remedy.',
        '**Dietary & Medicinal Obstacles to Remove (§260 & Footnote)**:\n- **Beverages**: Coffee, fine Chinese/herbal teas, beer containing medicinal vegetable substances, liqueurs, spiced chocolate.\n- **Spices & Perfumes**: Strongly aromatic spices, medicinal herbs/roots in soups, raw onions/celery in excess, perfumed waters, odorous dentifrices/mouthwashes, scented sachets, heavily perfumed rooms.\n- **Rich/Harmful Foods**: Excessively spiced sauces, old putrid cheese, stale salted meats, over-refined pastries, excessive sugar or salt.',
        '**Lifestyle & Moral Obstacles to Remove (§260–§261)**:\n- Sedentary indoor life in damp/unventilated rooms, late-night habits, overwork of mind or body, reading obscene/exciting literature, gambling, anger, grief, vexation, sexual excesses, and tight/unhealthy clothing (e.g., wool next to skin in sensitive patients).',
        '**Positive Supportive Regimen (§261)**: Simple, wholesome, nutritious food taken at regular hours; daily moderate exercise in fresh open air; clean, airy dwellings; cheerful, tranquil mental occupations; and elimination of avoidable maintaining causes (**§7 footnote, §77**).',
      ],
    },
    {
      heading: '2. Diet and Regimen in Acute Diseases (§262–§263)',
      bullets: [
        '**Trust the Instinctive Voice of Nature (§262)**: In acute diseases (except acute mental alienation), the **subtle internal sense of the awakened Vital Force** expresses itself clearly through the patient’s **natural desires and aversions**. Therefore, the physician should **not forbid** simple foods or cool drinks the acutely sick patient genuinely craves, nor force food upon a patient who has aversion to eating.',
        '**Moderation & Palliative Comfort (§263)**: The desired articles (e.g., cold water, light fruit juice, warm broth) should be allowed **in moderation**—they act merely as gentle physiological palliatives and do **not** interfere with the homoeopathic cure, provided they contain no strong medicinal substances.',
        '**Environmental Care (§263)**: Adjust room temperature, bed-coverings, lighting, and quietness to the patient’s comfort; strictly protect the acutely ill patient from emotional excitement, loud noise, or mental over-exertion.',
      ],
    },
  ],
  tables: [
    {
      caption: 'Hahnemann’s Guidelines on Diet & Regimen: Chronic vs Acute Diseases (§259–§263)',
      headers: ['Feature', 'Chronic Diseases (§259–§261)', 'Acute Diseases (§262–§263)'],
      rows: [
        ['**Degree of Restriction**', '**Strict** removal of all medicinal foods, drinks, and lifestyle obstacles', '**Flexible & Compassionate** — guided by the patient’s natural instinct'],
        ['**Patient Cravings**', 'Harmful habits (coffee, spices, alcohol) must be **prohibited**', 'Simple non-medicinal desires **allowed in moderation** (§262–§263)'],
        ['**Forcing Food**', 'Regular wholesome, simple, non-medicinal meals', '**Never force** food when appetite is absent'],
        ['**Primary Objective**', 'Prevent antidoting of subtle dynamic antipsoric action & remove maintaining causes', 'Conserve vital energy, soothe distress, and avoid obstructing rapid acute recovery'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§4 & §7 (Footnote)', theme: 'Removing Exciting/Maintaining Causes', essence: 'Preserving health and curing disease require removing obvious dietary and environmental causes.' },
    { aphorism: '§259', theme: 'Protection of Minute Dose', essence: 'Owing to the minuteness of homoeopathic doses, all medicinal influences in diet and regimen must be removed.' },
    { aphorism: '§260–§261', theme: 'Chronic Disease Regimen', essence: 'Careful investigation and removal of dietary, aromatic, and lifestyle obstacles; promotion of fresh air, exercise, and wholesome food.' },
    { aphorism: '§262–§263', theme: 'Acute Disease Regimen', essence: 'Honor the patient’s moderate, natural cravings and ensure calm physical and emotional surroundings.' },
  ],
  examplesAndClinicalSignificance: [
    'A chronic migraine patient taking *Natrum muriaticum* who continues drinking strong black coffee daily or using camphorated balms suffers repeated relapses (**Kent’s 6th Observation**); simply enforcing **§260** allows the remedy to hold and cure.',
  ],
  conclusion:
    'Hahnemann’s aphorisms **§259–§263** embody **rational, patient-centred clinical hygiene**—strictly eliminating medicinal interference in chronic diseases while respecting the healing instinct of nature in acute illnesses.',
};

export const ANS_LOGIC_HOMOEOPATHY: OrganonModelAnswer = {
  definitionAndIntro:
    '**Logic** is the science of correct reasoning and valid inference from observed facts to general laws (or vice versa). **Homoeopathy is fundamentally founded on Inductive Logic** (the **Baconian / Novum Organum** scientific method), while utilizing **Deductive Logic** secondarily during bedside clinical application (**Stuart Close**, *The Genius of Homoeopathy*, Chapter IV).',
  detailedExplanation: [
    {
      heading: '1. Inductive Logic (Particulars → General Law)',
      bullets: [
        '**Definition**: Reasoning from **particular observed facts and experiments** to formulate a **universal general law or principle** (championed by **Francis Bacon** in *Novum Organum*, 1620).',
        '**Four Steps of Inductive Method (Stuart Close)**:\n1. **Exact Observation** of facts (unprejudiced observer, §6).\n2. **Correct Interpretation** of observed phenomena.\n3. **Rational Explanation** without speculative bias.\n4. **Scientific Construction** into a general law and systematic discipline.',
        '**How Homoeopathy Belongs to Inductive Logic**:\n- Hahnemann began with a **particular experiment** (his 1790 *Cinchona bark* proving), verified it across **hundreds of pure drug provings** on healthy humans (§105–§145) and clinical cures, and inductively discovered the universal **Law of Similars** (*Similia Similibus Curentur*, §26).\n- Even the title **Organon of Medicine** echoes Francis Bacon’s *Novum Organum* (inductive instrument of science).',
      ],
    },
    {
      heading: '2. Deductive Logic (General Law → Particular Application)',
      bullets: [
        '**Definition**: Reasoning from an **accepted general law, premise, or axiom** to derive a **specific conclusion about a particular case** (associated with **Aristotle’s** *Organon* and syllogistic reasoning: Major premise → Minor premise → Conclusion).',
        '**Role in Homoeopathic Clinical Practice**:\n- Once the universal law (*Similia Similibus Curentur*) is established inductively, the homoeopath uses **deduction** at the bedside:\n  - *Major Premise*: A remedy producing symptoms similar to a patient’s totality cures that patient (§26).\n  - *Minor Premise*: This patient’s totality matches the proving picture of *Pulsatilla*.\n  - *Conclusion*: Therefore, *Pulsatilla* will cure this patient.\n- **Kent’s Repertorization** (moving from **Generals to Particulars**) is also a classic clinical application of **deductive reasoning**.',
      ],
    },
    {
      heading: '3. To Which Logic Does Homoeopathy Belong?',
      paragraphs: [
        'As a **scientific system of medicine**, Homoeopathy belongs primarily to **Inductive Logic** (its laws—Law of Similars, Law of Simplex, Law of Minimum Dose, Chronic Miasms, and Materia Medica Pura—were all discovered inductively from pure experimentation and observation, never from armchair speculation). However, in **daily therapeutic practice**, **Inductive and Deductive logic work hand in hand**: case taking and proving are **inductive**, while applying the Law of Similars and Kent’s Generals-to-Particulars repertorization are **deductive**.',
      ],
    },
  ],
  tables: [
    {
      caption: 'Comparison Between Inductive Logic and Deductive Logic in Homoeopathy',
      headers: ['Feature', 'Inductive Logic', 'Deductive Logic'],
      rows: [
        ['**Direction of Reasoning**', '**Particular facts → General universal law**', '**General universal law → Particular conclusion**'],
        ['**Philosophical Pioneer**', 'Sir **Francis Bacon** (*Novum Organum*)', '**Aristotle** (*Organon*, syllogisms)'],
        ['**Nature**', 'Experimental, empirical, discovery-oriented', 'Analytical, confirmatory, application-oriented'],
        ['**Application in Homoeopathy**', 'Discovery of *Similia Similibus Curentur*, **Drug Proving (§105–§145)**, **Case Taking (§83–§104)**, Boenninghausen’s grand generalization', 'Applying Law of Similars to a specific patient; **Kent’s Generals-to-Particulars** evaluation & repertorization'],
      ],
    },
  ],
  relevantAphorisms: [
    { aphorism: '§1 (Footnote)', theme: 'Rejection of Speculative Systems', essence: 'Condemns weaving empty speculative hypotheses (*theoretic medicine*) without pure observation.' },
    { aphorism: '§6', theme: 'Unprejudiced Observer', essence: 'Pure sensory observation of morbid phenomena—the first pillar of Baconian induction.' },
    { aphorism: '§26 & §108', theme: 'Experimental Law & Proving', essence: 'Therapeutic law established strictly through reproducible human experiments.' },
  ],
  examplesAndClinicalSignificance: [
    'Understanding both logics prevents students from falling into **unverified speculation** (bad deduction from false premises) and ensures **faithful clinical observation** (true induction) followed by **principled prescribing** (sound deduction).',
  ],
  conclusion:
    'Homoeopathy is fundamentally an **inductive science** born of pure experimentation, harmonized with **deductive reasoning** in clinical practice—making it a rigorous, logical, and reproducible medical discipline.',
};

// Reusable concise yet complete Short Note sub-answers (5 marks each)
export const SN_INDISPOSITION: OrganonSubAnswer = {
  label: '(a)',
  title: 'Indisposition (§150)',
  marks: '5',
  definitionAndIntro:
    'In **§150** of the *Organon of Medicine*, Hahnemann defines **Indisposition** as a **slight, transient alteration in health** presenting one or more trivial symptoms that have recently appeared due to minor errors in diet, regimen, or temporary environmental stress—not a fully developed disease.',
  principlesAndPoints: [
    '**Cause**: Trivial dietary indiscretion, mild fatigue, brief exposure to chill, emotional upset, or slight lack of sleep.',
    '**Management (§150)**: Does **not** require homoeopathic medicinal treatment; a **simple alteration in diet and regimen** (rest, hydration, light food, removing the minor trigger) suffices to restore complete health.',
    '**Clinical Caution**: Giving potentized medicines unnecessarily for trivial indispositions violates the principle of non-interference and may introduce confusing drug symptoms.',
  ],
  relevantAphorisms: [
    { aphorism: '§150', theme: 'Indisposition', essence: 'Slight indispositions are not true developed diseases and are removed simply by correcting diet and regimen without medicine.' },
  ],
  conclusion:
    'Recognizing **Indisposition (§150)** saves patients from over-medication and distinguishes self-limiting lifestyle disturbances from true dynamic diseases.',
};

export const SN_IDIOSYNCRASY: OrganonSubAnswer = {
  label: '(a)',
  title: 'Idiosyncrasy (§117)',
  marks: '5',
  definitionAndIntro:
    'In **§117** of the *Organon of Medicine*, Hahnemann defines **Idiosyncrasy** as a **peculiar corporeal constitution** which, although otherwise healthy, possesses a **marked disposition to be brought into a more or less morbid state by certain things** that seem to produce no impression or change whatsoever in many other individuals (e.g., fainting from the smell of roses, urticaria from strawberries or shellfish).',
  principlesAndPoints: [
    '**Dual Factor Mechanism (§117)**: The idiosyncratic effect does **not** belong solely to the person’s imagination or solely to the substance—it results from the **interaction between the specific dynamic power of the substance AND the heightened constitutional susceptibility** of the individual.',
    '**Value in Drug Proving (§117)**: Because these substances actually affect everyone latently (only manifesting vividly in hypersensitive constitutions), symptoms elicited in idiosyncratic provers are **genuine, highly characteristic pathogenetic symptoms** worthy of inclusion in the *Materia Medica Pura*.',
    '**Types**: **Congenital / Hereditary** (miasmatic constitutional hypersensitiveness) and **Acquired** (e.g., sensitization after massive exposure to *Rhus tox* or *Quinine*).',
  ],
  relevantAphorisms: [
    { aphorism: '§117', theme: 'Idiosyncrasies', essence: 'Explains idiosyncratic reactions as genuine dynamic drug impressions revealed by heightened constitutional susceptibility.' },
  ],
  conclusion:
    '**Idiosyncrasy (§117)** is a living proof of heightened **susceptibility** and a valuable source of rare, peculiar (**PQRS**) indications in homoeopathic prescribing.',
};

export const SN_MONGREL_SECT: OrganonSubAnswer = {
  label: '(a)',
  title: 'Mongrel Sect (§149 Footnote & §273–§274)',
  marks: '5',
  definitionAndIntro:
    'The **Mongrel Sect** (*Bastard-Homöopathen*) is the sharp term coined by **Dr. Samuel Hahnemann** (in the **footnote to §149**, Preface to the 5th Edition, and aligned with **§52, §272–§274**) to denounce **half-homoeopaths / eclectic practitioners** who profess to practice Homoeopathy while secretly or openly mixing it with **allopathic palliatives, purgatives, blood-letting, leeches, crude mixtures, or topical suppressants**.',
  principlesAndPoints: [
    '**Why Hahnemann Condemned Them**: Mixing opposing systems (**Homoeopathy + Allopathy/Antipathy**) violates the **Law of Similars (§26)** and **Law of Simplex (§272–§274)**, confuses the Vital Force, suppresses symptoms, and creates incurable complex drug-diseases (**§74–§76**).',
    '**True Causes of Mongrel Practice**: Laziness in taking thorough cases, insufficient mastery of *Materia Medica Pura*, impatience to wait for chronic cure (§149), and desire to please patients with rapid palliation.',
    '**Hahnemann’s Warning (§52 & §149 Footnote)**: There can be no compromise between true Homoeopathy and Allopathy; the mongrel practitioner brings discredit upon genuine Homoeopathy.',
  ],
  relevantAphorisms: [
    { aphorism: '§149 (Footnote)', theme: 'Denunciation of Mongrel Sect', essence: 'Condemns half-homoeopaths who mix allopathic measures with homoeopathic practice out of ignorance or impatience.' },
    { aphorism: '§52 & §272–§274', theme: 'Single Remedy & Pure Practice', essence: 'Only one single, simple medicinal substance should be administered at a time; mixing remedies or systems is strictly harmful.' },
  ],
  conclusion:
    'Hahnemann’s critique of the **Mongrel Sect** calls every student to practice **pure, classical, single-remedy Homoeopathy** grounded in deep study of Organon and Materia Medica.',
};

export const SN_ANIMAL_MAGNETISM_MESMERISM: OrganonSubAnswer = {
  label: '(a)',
  title: 'Mesmerism / Animal Magnetism (§288–§289)',
  marks: '5',
  definitionAndIntro:
    '**Mesmerism (Animal Magnetism)**, discovered by **Dr. Franz Anton Mesmer** and critically evaluated by Hahnemann in **§288–§289** (6th Edition), is a **marvellous, priceless dynamic healing gift** whereby the **Vital Force of a healthy, benevolent, strong-willed person** dynamically flows into a sick person through touch or near-contact with or without explicit intention.',
  principlesAndPoints: [
    '**1. Positive Mesmerism (§288–§289)**: Infusing/imparting vital energy into a patient suffering from **vital deficiency**—such as sudden apparent death, collapse, fainting, severe haemorrhage, debility, or weakness of a single organ (performed by gentle, warm, deliberate passes from head to feet with focused benevolent will).',
    '**2. Negative Mesmerism (§289)**: Discharging or drawing off **excessive, accumulated vital energy**—used to calm violent local congestion, intense nervous excitement, sleeplessness, spasms, or waking a patient from **somnambulistic sleep** (performed by brisk passes with fingertips held ~1 inch from the body from head to toes).',
    '**Precautions**: The mesmeriser must be **physically healthy, morally pure, calm, and compassionate**, never exhausted or diseased; Hahnemann warns against theatrical abuse and over-application.',
  ],
  relevantAphorisms: [
    { aphorism: '§288–§289', theme: 'Mesmerism / Animal Magnetism', essence: 'Recognizes Mesmerism as a dynamic vital-force therapy operating via Positive (infusing) and Negative (discharging) mesmerism.' },
  ],
  conclusion:
    'Hahnemann placed **Mesmerism (§288–§289)** among the dynamic **accessory therapeutic measures**, reinforcing his core vision that life and healing are fundamentally **dynamic, not merely chemical**.',
};

export const SN_TOTALITY_OF_SYMPTOMS: OrganonSubAnswer = {
  label: '(a)',
  title: 'Totality of Symptoms (§6–§8, §15–§18)',
  marks: '5',
  definitionAndIntro:
    'In **§7** of the *Organon*, Hahnemann defines the **Totality of Symptoms** as the **outwardly reflected picture of the internal essence of the disease**—that is, of the dynamic affection of the Vital Force—constituting the **sole means** whereby the disease makes known what remedy it requires.',
  principlesAndPoints: [
    '**Not a Mere Numerical Sum (Stuart Close)**: It is a **logical, synthesized, organic whole** combining **subjective + objective** symptoms, **mental + physical generals**, **PQRS characteristic symptoms (§153)**, modalities, concomitants, and causative/miasmatic background (**§5**).',
    '**Sole Guide to Cure (§17–§18)**: Removing the totality of symptoms automatically removes the internal dynamic derangement of the Vital Force and restores health (**§8, §17**).',
    '**Prerequisite (§7 Footnote)**: Obvious exciting or maintaining causes (*causa occasionalis*) must first be removed.',
  ],
  relevantAphorisms: [
    { aphorism: '§7–§8', theme: 'Totality & Cure', essence: 'Totality is the outward reflection of internal vital derangement; extinguishing it restores complete health.' },
    { aphorism: '§17–§18', theme: 'Sole Indication for Remedy', essence: 'The totality of symptoms is the sole indication and guide to the choice of the curative medicine.' },
  ],
  conclusion:
    'The **Totality of Symptoms** is the diagnostic and therapeutic bridge between the unseen Vital Force and the selection of the exact **simillimum**.',
};

export const SN_IDEAL_CURE: OrganonSubAnswer = {
  label: '(a)',
  title: 'Ideal Cure (§2)',
  marks: '5',
  definitionAndIntro:
    'In **§2** of the *Organon of Medicine*, Hahnemann defines the **Highest Ideal of Cure** as the **"rapid, gentle, and permanent restoration of the health, or removal and annihilation of the disease in its whole extent, in the shortest, most reliable, and most harmless way, on easily comprehensible principles."**',
  principlesAndPoints: [
    '**Rapid**: As swift as the nature of the disease allows (hours/days in acute illness; proportionally longer in deep chronic miasms, §148–§149).',
    '**Gentle**: Without painful purging, blood-letting, toxic side effects, or harsh medicinal aggravations.',
    '**Permanent**: Eradicating the underlying dynamic/miasmatic root rather than temporarily palliating or suppressing symptoms.',
    '**Shortest, Most Reliable & Most Harmless Way**: Achieved via a single, minimal, potentized simillimum (§26, §272).',
    '**Easily Comprehensible Principles**: Governed by the transparent, verifiable **Law of Similars** rather than obscure speculation.',
  ],
  relevantAphorisms: [
    { aphorism: '§1–§2', theme: 'Mission & Highest Ideal of Cure', essence: 'Defines the physician’s sole mission (§1) and the five qualitative benchmarks of an ideal cure (§2).' },
  ],
  conclusion:
    '**§2** serves as the eternal gold standard by which every homoeopathic prescription and clinical outcome is evaluated.',
};

export const SN_MODUS_OPERANDI: OrganonSubAnswer = {
  label: '(a)',
  title: 'Modus Operandi of Homoeopathic Cure (§26–§29)',
  marks: '5',
  definitionAndIntro:
    '**Modus Operandi** (Latin: *method of operation*) in Homoeopathy explains **how a homoeopathic remedy cures a natural disease** inside the living organism, formulated by Hahnemann in **§26–§29** of the *Organon of Medicine*.',
  principlesAndPoints: [
    '**Step 1 — Dynamic Substitution (§26, §29)**: Administering the simillimum creates a **very similar, slightly stronger artificial medicinal disease** that immediately substitutes for and **permanently extinguishes the weaker natural dynamic disease** in the Vital Force.',
    '**Step 2 — Vital Reaction (§29)**: Being now affected solely by the artificial medicinal disease, the Vital Force reacts with increased energy to overcome it.',
    '**Step 3 — Spontaneous Subsidence & Cure (§29)**: Because the medicinal force is given in a minute dose and has a **brief, fixed duration of action**, the artificial medicinal disease soon subsides, leaving the Vital Force **completely free and restored to health**.',
    '**Hahnemann’s Scientific Humility (§28)**: Hahnemann explicitly notes that he attaches little importance to speculative explanation—what matters is the **invariable experimental fact of the Therapeutic Law of Nature (§26)**.',
  ],
  relevantAphorisms: [
    { aphorism: '§26', theme: 'Homoeopathic Law of Nature', essence: 'A weaker dynamic affection is permanently extinguished by a stronger one very similar in manifestation.' },
    { aphorism: '§28–§29', theme: 'Explanation of Modus Operandi', essence: 'Describes substitution of natural disease by the brief, slightly stronger artificial medicinal disease and subsequent vital recovery.' },
  ],
  conclusion:
    'The **Modus Operandi (§26–§29)** demonstrates that homoeopathic cure is a **dynamic vital-force substitution**, not chemical neutralization or suppression.',
};

export const SN_HOMOEOPATHIC_AGGRAVATION: OrganonSubAnswer = {
  label: '(a)',
  title: 'Homoeopathic Aggravation (§157–§161)',
  marks: '5',
  definitionAndIntro:
    '**Homoeopathic Aggravation** (**§157–§161**) is a **slight, temporary intensification of the patient’s own existing symptoms** occurring shortly after administering an accurately chosen homoeopathic simillimum—caused by the **primary action of the slightly stronger artificial medicinal disease** overtaking the natural disease.',
  principlesAndPoints: [
    '**Prognostic Meaning (§158)**: A **highly favourable prognostic sign** (corresponds to **Kent’s 3rd Observation**) confirming that the remedy is homoeopathic and that the acute disease will generally yield to the first dose.',
    '**Relation to Dose (§159)**: The **smaller and better adapted** the homoeopathic dose, the **shorter and milder** the aggravation.',
    '**Acute vs Chronic Diseases (§161, 6th Edition)**: In **acute diseases**, aggravation appears in the **first few hours**; in **chronic diseases** treated with **50-millesimal (LM) potencies**, no initial aggravation occurs—instead, a slight aggravation may appear **only at the end of treatment** when cure is nearly complete, signalling that medicine should be stopped.',
    '**Distinction from Disease & Medicinal Aggravation**: Unlike *Disease Aggravation* (patient feels generally worse, progressing downward) or *Medicinal Aggravation* (violent new drug symptoms from excess dose/wrong remedy), in true **Homoeopathic Aggravation** the **patient feels better in himself (mentally/generally)** even as local symptoms briefly sharpen.',
  ],
  relevantAphorisms: [
    { aphorism: '§157–§161', theme: 'Homoeopathic Aggravation', essence: 'Defines primary medicinal intensification, its favourable significance (§158), inverse relation to dose minuteness (§159), and end-of-cure pattern in chronic LM therapy (§161).' },
  ],
  conclusion:
    'Recognizing true **Homoeopathic Aggravation (§157–§161)** prevents the physician from panicking, antidoting, or prematurely changing a genuinely curative simillimum.',
};

export const SN_THE_SICK: OrganonSubAnswer = {
  label: '(a)',
  title: 'The Sick (§1, §6–§16 & Kent’s Lecture I)',
  marks: '5',
  definitionAndIntro:
    'In **§1** of the *Organon*, Hahnemann states that the physician’s sole mission is **"to restore the sick to health"**—deliberately using the phrase **"the sick"** rather than *"the disease"*. **Dr. J. T. Kent** (*Lectures on Homoeopathic Philosophy*, Lecture I: *The Sick*) famously elaborated that **it is the man himself (his inner will, understanding, and Vital Force) who is sick, long before his tissues show pathological ultimates**.',
  principlesAndPoints: [
    '**Priority of the Whole Person**: Tissues and organs do not become diseased independently; **morbid anatomy is the ultimate (result)** of an antecedent dynamic derangement of the Vital Force (**§11–§13**).',
    '**What Makes Man Sick**: A dynamic disorder flowing **from within outwards**—beginning in the interior vital principle (mind, will, disposition) and only later manifesting in physical organs.',
    '**Therapeutic Implication**: Removing a tumour, wart, or ulcer surgically or topically without curing the sick person leaves the internal dynamic sickness intact, leading to recurrence or deeper metastasis.',
  ],
  relevantAphorisms: [
    { aphorism: '§1', theme: 'Restore the Sick to Health', essence: 'Focuses medical mission on the sick human being as an individual whole.' },
    { aphorism: '§11–§15', theme: 'Dynamic Derangement', essence: 'Disease is a dynamic derangement of the Vital Force inseparably united with the organism.' },
  ],
  conclusion:
    'Understanding **"The Sick"** is the philosophical heart of Homoeopathy: cure targets the **deranged Vital Force of the individual**, not merely the isolated diseased organ.',
};

export const SN_COMPLETE_SYMPTOM: OrganonSubAnswer = {
  label: '(a)',
  title: 'Complete Symptom (Boenninghausen)',
  marks: '5',
  definitionAndIntro:
    'Introduced systematically by **Baron Clemens von Boenninghausen** (based on **§86–§89 and §133** of the *Organon*), a **Complete Symptom** is one that contains all four essential elements needed to individualize a complaint: **Location, Sensation, Modalities, and Concomitants** (often remembered as **LSMC**).',
  principlesAndPoints: [
    '**1. Location (Ubi)**: Exact anatomical site, side (right/left), depth, and **direction/extension** of pain (e.g., pain in right hypochondrium extending to inferior angle of right scapula — *Chelidonium*).',
    '**2. Sensation (Quid)**: Exact quality of distress described in the patient’s own words (burning, stitching, throbbing, crushing, tearing, numbness).',
    '**3. Modalities (Quando & Quomodo)**: Conditions of **Aggravation (<)** and **Amelioration (>)** regarding time, temperature, weather, motion, rest, pressure, eating, posture, and emotion.',
    '**4. Concomitants (Quibus auxiliis)**: Seemingly unrelated **accompanying symptoms** occurring simultaneously with the chief complaint (e.g., *chilly with profuse thirstlessness during fever* in *Pulsatilla*; *copious urination relieving migraine* in *Gelsemium* / *Ignatia*).',
  ],
  relevantAphorisms: [
    { aphorism: '§86–§89 & §133', theme: 'Completing Symptoms & Modalities', essence: 'Directs physicians and provers to elicit precise location, character, time, and aggravating/ameliorating circumstances of every symptom.' },
  ],
  conclusion:
    'Completing vague fragments into a **Complete Symptom (LSMC)** elevates ordinary complaints into sharp **characteristic prescribing indicators**.',
};

export const SN_SUSCEPTIBILITY_SHORT: OrganonSubAnswer = {
  label: '(a)',
  title: 'Susceptibility (§31–§33)',
  marks: '5',
  definitionAndIntro:
    '**Susceptibility** (Stuart Close) is the **inherent capability of the living organism to receive impressions and react to external stimuli**—whether physiological (food, warmth), morbific (pathogens, miasms), or therapeutic (homoeopathic potencies).',
  principlesAndPoints: [
    '**Conditional vs Unconditional (§31–§33)**: Natural morbific agents act only **conditionally** when the organism is disposed (**§31**), whereas homoeopathic medicinal potencies act far more powerfully and **unconditionally** upon human susceptibility (**§32–§33**).',
    '**Modifying Factors**: Age (high in children, lower in elderly), temperament (high in nervous/sensitive, low in torpid), pathology (high in functional, low in advanced organic disease), and prior drugging.',
    '**Posology Guide**: High susceptibility calls for **higher potencies & infrequent doses**; low/torpid susceptibility calls for **lower potencies & more frequent repetition**.',
  ],
  relevantAphorisms: [
    { aphorism: '§31–§33', theme: 'Natural vs Medicinal Susceptibility', essence: 'Establishes why remedies can overcome natural diseases dynamically.' },
  ],
  conclusion:
    'Assessing **Susceptibility** is indispensable for explaining disease causation, immunity, idiosyncrasy, and **potency selection**.',
};

export const SN_LOGIC_SHORT: OrganonSubAnswer = {
  label: '(a)',
  title: 'Logic of Homoeopathy',
  marks: '5',
  definitionAndIntro:
    '**Homoeopathy is grounded in Inductive Logic** (Francis Bacon’s *Novum Organum*), reasoning from pure experimental observations (drug provings and clinical cures) to universal natural laws—while using **Deductive Logic** to apply those laws at the bedside.',
  principlesAndPoints: [
    '**Inductive Foundation**: Hahnemann formulated *Similia Similibus Curentur* (§26), *Materia Medica Pura* (§105–§145), and the *Chronic Miasms* through exact observation, interpretation, explanation, and scientific construction—rejecting speculative hypotheses (§1 footnote).',
    '**Deductive Clinical Application**: Applying the general Law of Similars to an individual patient’s totality, and **Kent’s Generals-to-Particulars** repertorization, employ sound deductive logic.',
    '**Mutual Harmony**: Inductive case-taking and proving combined with deductive prescribing make Homoeopathy a complete, logical medical science.',
  ],
  relevantAphorisms: [
    { aphorism: '§6 & §26', theme: 'Pure Observation & Natural Law', essence: 'Unprejudiced sensory observation inductively establishes the universal Therapeutic Law of Nature.' },
  ],
  conclusion:
    'By uniting **Baconian induction** in discovery with **deductive precision** in prescribing, Homoeopathy achieves scientific consistency.',
};

export const SN_CONSTITUTION: OrganonSubAnswer = {
  label: '(a)',
  title: 'Constitution (§5)',
  marks: '5',
  definitionAndIntro:
    '**Constitution** is the **aggregate of inherited (genetic/miasmatic) and acquired physical, physiological, and psychological traits** that determine an individual’s structural build, functional tendencies, susceptibility to diseases, and mode of reaction to environment and remedies (**§5**).',
  principlesAndPoints: [
    '**Classical Homoeopathic Classifications**:\n- **Grauvogl’s Biochemical Constitutions**: **Hydrogenoid** (excess water/worse damp — *Nat. sulph.*, *Thuja*), **Oxygenoid** (excess oxidation/lean, restless — *Iodum*, *Phosphorus*, *Tuberculinum*), and **Carbo-nitrogenoid** (imperfect oxygenation/sluggish, venous — *Sulphur*, *Carbo veg.*, *Nux vom.*).\n- **Nebel & Vannier’s Calcarea Types**: *Carbonic* (*Calc. carb.* — square, solid, chilly), *Phosphoric* (*Calc. phos.* — tall, slender, delicate), and *Fluoric* (*Calc. fluor.* — asymmetric, hypermobile, indurations).\n- **Kretschmer’s Morphological Types**: Asthenic, Athletic, Pyknic, Dysplastic.',
    '**Clinical Utility (§5)**: Helps assess **susceptibility**, predict **miasmatic predisposition**, guide **diet/regimen**, and select deep **constitutional remedies**.',
  ],
  relevantAphorisms: [
    { aphorism: '§5', theme: 'Physical Constitution & Character', essence: 'Lists physical constitution, moral/intellectual character, habits, and miasmatic background as essential aids in curing chronic disease.' },
  ],
  conclusion:
    'Understanding **Constitution** allows the homoeopath to look beyond isolated acute episodes and prescribe deeply for the whole individual.',
};
