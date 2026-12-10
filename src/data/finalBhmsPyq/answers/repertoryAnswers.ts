import type { AnswerRegistry } from '../paperTypes';

export const REPERTORY_ANSWERS: AnswerRegistry = {
  rep_definition_history_limitations: {
    title: 'Repertory: Etymology, Definition, Historical Evolution & Limitations',
    definition:
      'The word "Repertory" is derived from the Latin word "Repertorium" (meaning a storehouse, inventory, or catalogue where things are systematically arranged so they can be easily found). In homoeopathy, a repertory is a systematically arranged index of symptoms of the Homoeopathic Materia Medica paired with the remedies capable of producing them.',
    sections: [
      {
        heading: '1. Historical Evolution of Repertory',
        table: {
          headers: ['Period / Milestone', 'Pioneer & Work', 'Key Contribution'],
          rows: [
            ['1805', 'Dr. Samuel Hahnemann — Fragmenta de Viribus Medicamentorum Positivis', 'First alphabetical symptom index (Part II) of 27 medicines; laid the foundation of repertory.'],
            ['1817', 'Dr. Samuel Hahnemann — Symptom Register (MSS)', '4,239-page handwritten repertory (4 volumes) used personally for prescribing.'],
            ['1832', 'Dr. C.M.F. von Boenninghausen — Repertory of Antipsoric Medicines', 'First published repertory with Hahnemann’s preface; introduced 5-grade remedy evaluation.'],
            ['1833–1835', 'Dr. Georg Jahr & Dr. Ruoff', 'Early repertories following Hahnemannian anatomical schema.'],
            ['1846', 'Boenninghausen’s Therapeutic Pocket Book (BTPB)', 'Masterpiece based on Doctrine of Complete Symptom, Concomitants & Concordance (7 sections).'],
            ['1879–1880', 'Dr. Constantine Lippe & Dr. C. Hering (Analytical Repertory)', 'Expanded mental and clinical rubrics.'],
            ['1888', 'Dr. William Jefferson Guernsey & Dr. Gentry (Concordance Repertory)', 'Verbatim concordance repertories preserving exact proving language.'],
            ['1897', 'Dr. James Tyler Kent — Repertory of the Homoeopathic Materia Medica', 'Deductive general-to-particular repertory (37 chapters, 3 grades); standard clinical work.'],
            ['1905', 'Dr. C.M. Boger — Boger-Boenninghausen’s Characteristics & Repertory (BBCR)', 'Integrated pathological generals, causation, fever, and modalities (53 chapters, 5 grades).'],
            ['1912–1959', 'Card Repertories (Field, Boger, Kishore, Sharma)', 'Punch-card mechanical aids for rapid visual repertorization.'],
            ['1970s–Present', 'Synthesis (Schroyens), Complete (Zandvoort), Murphy & Computer Softwares (RadarOpus, MacRepertory, Hompath)', 'Digital multi-repertory synthesis, clinical cross-referencing, and instant expert analysis.'],
          ],
        },
      },
      {
        heading: '2. Limitations of Repertory',
        bullets: [
          'Repertory is only an index/means to an end—never a substitute for Materia Medica. Final selection must always be confirmed by consulting Materia Medica.',
          'Does not supply potencies, dosage, repetition schedules, or diet/regimen instructions.',
          'No single repertory contains all proved remedies or all newly verified clinical symptoms; omissions and misprints exist.',
          'Rubric language is condensed and standardized, sometimes losing the subtle nuances and totality context of original provings.',
          'Cannot replace sound case taking, clinical diagnosis, miasmatic assessment, or physician’s judgement.',
          'Strict adherence to one philosophy (e.g., Kent’s emphasis on mentals) may fail in cases lacking mental symptoms or showing predominantly pathological particulars.',
        ],
      },
    ],
    conclusion:
      'Repertory is an indispensable scientific compass for navigating the vast ocean of Homoeopathic Materia Medica, narrowing down thousands of remedies to a small group of closely indicated medicines for final differentiation.',
  },

  rep_definition_types_purposes: {
    title: 'Repertory: Meaning, Major Repertories & Purposes Served',
    definition:
      'Derived from Latin "Repertorium" (an index/repository), a Homoeopathic Repertory is an organized catalogue of symptoms from drug provings and verified clinical experience arranged logically to facilitate quick selection of the similimum.',
    sections: [
      {
        heading: '1. Major Repertories Every Student Must Know',
        bullets: [
          'General Logico-Utilitarian Repertories: Boenninghausen’s Therapeutic Pocket Book (BTPB), Boger-Boenninghausen’s Characteristics & Repertory (BBCR), Kent’s Repertory, Boger’s Synoptic Key.',
          'Modern Comprehensive Repertories: Synthesis (Dr. F. Schroyens), Complete Repertory (Roger van Zandvoort), Robin Murphy’s Homoeopathic Medical Repertory, Boericke’s Repertory, Phatak’s Concise Repertory.',
          'Puritan / Concordance Repertories: Knerr’s Repertory to Hering’s Guiding Symptoms, Gentry’s Concordance Repertory.',
          'Regional / Clinical Repertories: Bell’s Diarrhoea, Allen’s Intermittent Fever, Minton’s Uterine Therapeutics, Roberts’ Sensations As If, Berridge’s Eye Repertory, Clarke’s Clinical Repertory.',
          'Card & Software Repertories: Kishore Card Repertory, Boger Card Repertory, RadarOpus, Hompath, Zomeo, Cara.',
        ],
      },
      {
        heading: '2. Purposes Served by a Repertory',
        bullets: [
          'Finding the Similimum: Reduces human memory bias and helps identify rare or forgotten remedies matching the totality of symptoms.',
          'Reference Guide: Rapidly locates which remedies have a specific rare, peculiar, or keynote symptom.',
          'Comparative Study of Materia Medica: Shows closely related remedies side-by-side under any rubric, aiding differentiation.',
          'Guided Questioning in Case Taking: Helps the physician ask targeted differentiating questions when two or three remedies compete.',
          'Second Prescription & Remedy Relationships: Concordance chapters (BTPB, BBCR, Clarke) guide complementary, inimical, antidote, and follow-up remedies.',
          'Prevention of Prejudice: Promotes objective, unbiased prescribing instead of prescribing only from a small set of favourite polychrests.',
        ],
      },
    ],
    conclusion:
      'By bridging clinical case taking with the vast Materia Medica, a repertory ensures precision, objectivity, and broader therapeutic reach.',
  },

  rep_case_taking: {
    title: 'Case Taking in Homoeopathy (Aphorisms §83–§104)',
    definition:
      'Case taking is the systematic, unprejudiced art and science of eliciting, observing, and recording the complete portrait of the sick individual—physical, mental, constitutional, miasmatic, and pathological—to erect an accurate totality of symptoms for repertorization and cure.',
    sections: [
      {
        heading: '1. Purpose & Objectives of Case Taking',
        bullets: [
          'To individualize the patient rather than merely naming the disease.',
          'To discover the exciting cause (causa occasionalis), maintaining cause (causa continens), and fundamental miasmatic cause (§5).',
          'To obtain complete symptoms (Location, Sensation, Modality, Concomitant) and uncommon, characteristic symptoms (§153).',
          'To assess susceptibility, vitality, pathology, curability/prognosis, and need for auxiliary/hygienic measures.',
        ],
      },
      {
        heading: '2. Requisites of an Ideal Case Taker (§83)',
        bullets: [
          'Freedom from prejudice and preconceived diagnostic bias.',
          'Sound senses, keen power of observation, and patience.',
          'Fidelity in tracing the exact picture of the disease in the patient’s own words.',
        ],
      },
      {
        heading: '3. Hahnemannian Procedure (§84–§99)',
        bullets: [
          'Uninterrupted Narrative (§84): Allow patient and attendants to narrate complaints freely; write down each symptom on a fresh line (§85).',
          'Systematic Interrogation (§86–§89): Complete every incomplete symptom by asking exact site, character, modalities, and accompaniments without asking leading/yes-no questions (§87).',
          'Objective Examination (§90): Record physical appearance, posture, gait, skin, tongue, pulse, and clinical systemic examination findings.',
          'Special Situations: Account for prior allopathic drugging (§91), urgent acute diseases (§92), hidden moral/domestic grief or miasmatic history (§93–§94), and neglected accessory chronic symptoms (§95).',
          'Patient Types: Differentiate hypochondriacal/exaggerating patients (§96) from indolent/modest patients who conceal symptoms (§97).',
        ],
      },
      {
        heading: '4. Structure of a Complete Case Record',
        table: {
          headers: ['Section', 'Essential Data Captured'],
          rows: [
            ['Preliminary Data', 'Name, age, sex, marital status, occupation, residence, date.'],
            ['Chief & Associated Complaints', 'Chronological onset, location, sensation, modalities, concomitants, extension.'],
            ['History of Present Illness & Past History', 'Evolution, suppressed eruptions/discharges, vaccinations, surgeries, prior drugging.'],
            ['Family History', 'Hereditary diatheses (TB, cancer, diabetes, hypertension, asthma, insanity) indicating miasm.'],
            ['Personal & Physical Generals', 'Thermal reaction, appetite, thirst, cravings/aversions, perspiration, bowel/bladder, sleep, dreams, menstrual/obstetric history.'],
            ['Mental Generals', 'Will (loves/hates/fears/anger), understanding (delusions/obsessions), memory & intellect.'],
            ['Examination & Investigations', 'Vitals, systemic clinical signs, lab/imaging reports for diagnosis & prognosis.'],
          ],
        },
      },
    ],
    conclusion:
      'Case taking is the foundation upon which analysis, evaluation, repertorization, and successful homoeopathic cure rest.',
  },

  rep_case_taking_backbone: {
    title: '“A Well Taken Case is Half Cured” / Proper Case Taking as Backbone of Repertorization',
    definition:
      'This classical aphorism underscores that accurate, unprejudiced case taking supplies the exact raw data required for correct symptom evaluation, rubric selection, and selection of the true similimum.',
    sections: [
      {
        heading: '1. Why Case Taking is the Backbone of Repertorization',
        bullets: [
          'Garbage-in, Garbage-out Principle: Repertorization is only as reliable as the symptoms fed into it. Vague, incomplete, or leading-question symptoms yield false remedies.',
          'Complete Symptoms Enable Accurate Rubrics: Eliciting Location, Sensation, Modality, and Concomitant allows direct conversion into authentic Kent, BTPB, or BBCR rubrics.',
          'Uncovers Characteristic (§153) Symptoms: Careful observation reveals rare, striking, peculiar symptoms that quickly differentiate the similimum from similar polychrests.',
          'Determines the Right Repertory & Approach: Cases rich in mental/physical generals suit Kent; cases with clear modalities/concomitants suit BTPB; pathological/causative cases suit BBCR.',
          'Identifies Maintaining Causes & Obstacles to Cure (§4, §7): Prevents futile repertorization when dietary, occupational, or surgical obstacles must first be corrected.',
        ],
      },
      {
        heading: '2. Clinical Consequences of Poor vs Proper Case Taking',
        table: {
          headers: ['Aspect', 'Poor Case Taking', 'Proper Hahnemannian Case Taking'],
          rows: [
            ['Symptom Quality', 'Common diagnostic symptoms only', 'Characteristic, qualified, individualized symptoms'],
            ['Rubric Selection', 'Forced interpretation & wrong rubrics', 'Direct, exact rubric mapping'],
            ['Prescribing Result', 'Partial palliation or failure', 'Gentle, rapid, permanent cure'],
            ['Follow-up Clarity', 'Cannot evaluate remedy action', 'Clear baseline for Kent’s 12 observations'],
          ],
        },
      },
    ],
    conclusion:
      'Once the physician uncovers the genuine individualized portrait of the patient through skilled case taking, selecting the curative remedy becomes straightforward—truly making a well-taken case half cured.',
  },

  rep_chronic_case_difficulties_record: {
    title: 'Difficulties in Chronic Case Taking & Advantages of Record Keeping',
    sections: [
      {
        heading: '1. Practical Difficulties Faced in Taking Chronic Cases (§94–§98)',
        bullets: [
          'Habituation to Chronic Symptoms (§95): Patients grow accustomed to long-standing minor symptoms (sweat, cravings, headaches) and omit them unless gently questioned.',
          'Concealment & Modesty (§93, §97): Reluctance to reveal emotional trauma, domestic grief, venereal history, suppressed gonorrhoea/syphilis, or psychological peculiarities.',
          'Exaggeration by Hypochondriacal Patients (§96): Over-dramatized complaints obscure true characteristic symptoms.',
          'Masking by Prolonged Allopathic Drugging (§91): Steroids, analgesics, and suppressants distort the natural symptom picture into an artificial drug-disease.',
          'Poor Memory & Chronological Confusion: Difficulty recalling early childhood eruptions, vaccinations, or exact sequence of symptom appearance.',
          'Communication Barriers: Infants, unconscious, delirious, psychotic, or non-native language patients require keen observation and attendant corroboration.',
          'Time Constraint & Multiple Overlapping Miasms: Complex psoric-sycotic-syphilitic layers demand patient, unhurried interrogation.',
        ],
      },
      {
        heading: '2. Advantages of Record Keeping in Chronic Cases (§104)',
        bullets: [
          'Preserves Original Baseline: Prevents reliance on faulty memory over months or years of treatment.',
          'Accurate Evaluation of Remedy Action: Allows exact verification of Hering’s Law of Cure (return of old symptoms, direction of cure) and Kent’s 12 Observations.',
          'Guides the Second Prescription: Documents potencies, dates, repetitions, and responses so the physician knows whether to wait, repeat, change potency, or prescribe a complementary/intercurrent remedy.',
          'Prevents Premature Repetition & Spoiling of Cases: Objective review reveals subtle general improvement even when local symptoms linger.',
          'Clinical Research, Audit & Medico-Legal Protection: Provides verifiable proof of clinical history, diagnosis, consent, and treatment.',
        ],
      },
    ],
    conclusion:
      'Overcoming chronic case-taking obstacles with tact and documenting every follow-up meticulously (§104) are essential pillars of successful chronic homoeopathic practice.',
  },

  rep_hahnemann_chronic_case_taking: {
    title: 'Dr. Hahnemann’s Instructions for Taking the History of a Chronic Case (§93–§98)',
    sections: [
      {
        heading: 'Key Hahnemannian Directives in Organon of Medicine',
        bullets: [
          'Investigate Hidden Exciting & Maintaining Causes (§93): Tactfully inquire in private about persistent grief, vexation, family discord, financial worry, or past venereal/miasmatic infections.',
          'Study Habits, Occupation, Diet & Domestic Environment (§94): Identify subtle lifestyle factors sustaining the chronic illness.',
          'Inquire into Minor / Accessory Symptoms (§95): Chronic patients often consider long-standing symptoms "normal" and fail to mention them; careful systematic inquiry uncovers these high-value characteristics.',
          'Beware of Hypochondriacal Exaggeration (§96): Discount melodramatic language while recognizing that the exaggeration itself reflects the patient’s mental state.',
          'Draw Out Indolent / Modest Patients (§97): Patients of mild, bashful, or apathetic disposition under-report suffering and need patient, non-leading encouragement.',
          'Rely Chiefly on the Patient’s Own Statements (§98): Give greater credence to the patient’s own expressions than to second-hand accounts of relatives, except in children or mental cases.',
          'Avoid Prior Drug Masking (§91): If under heavy medication, note the symptoms prior to drugging or allow a brief medicine-free observation window when safe.',
        ],
      },
    ],
    conclusion:
      'Hahnemann’s chronic case-taking rules ensure that deep-seated miasmatic layers and true individualizing symptoms are brought clearly to light.',
  },

  rep_record_keeping: {
    title: 'Record Keeping in Homoeopathy: Concept, Procedure & Utility',
    definition:
      'Record keeping (Aphorism §104) is the systematic, chronological, written or digital documentation of a patient’s complete initial case history, clinical findings, totality, repertorization chart, prescriptions, and every subsequent follow-up.',
    sections: [
      {
        heading: '1. Procedure of Ideal Record Keeping',
        bullets: [
          'Record symptoms in the patient’s exact colloquial language during consultation, starting each symptom on a new line (§85) with adequate margins for additions.',
          'Enter objective physical examination findings, vitals, clinical diagnosis, miasmatic diagnosis, and laboratory reports.',
          'Document the erected totality, repertory used, rubrics chosen, repertorial sheet, and reasons for selecting the remedy and potency.',
          'Write every prescription clearly with date, medicine name, potency, vehicle, dose, repetition, and placebo (S.L.) given.',
          'At every follow-up, record changes in chief complaints, mental/physical generals, sleep, appetite, appearance of any new or old symptoms, and objective clinical changes.',
        ],
      },
      {
        heading: '2. Importance & Utility in Chronic Cases',
        bullets: [
          'Essential for Second Prescription: Distinguishes genuine cure from palliation, suppression, or wrong remedy action.',
          'Verifies Hering’s Law & Return of Old Symptoms: Without written records, neither patient nor physician remembers minor symptoms suppressed years earlier.',
          'Prevents Hasty Changes & Over-Medicating: Objective comparison confirms steady improvement and encourages waiting while the remedy acts.',
          'Aids Continuity of Care & Research: Enables clinical case series, statistical outcomes, academic teaching, and medico-legal protection.',
          'Saves Time in Future Visits: Provides instant recall of susceptibility, aggravation patterns, and remedies that acted well or failed.',
        ],
      },
    ],
    conclusion:
      'As Hahnemann emphasized in §104, a written record keeps the entire disease portrait ever before the physician’s eye, enabling rational, scientific chronic case management.',
  },

  rep_btpb_plan_construction: {
    title: 'Boenninghausen’s Therapeutic Pocket Book (BTPB): Plan & Construction',
    definition:
      'Published in 1846 by Dr. Clemens Maria Franz von Boenninghausen (translated into English by Dr. T.F. Allen in 1891), BTPB is the earliest generalized repertory designed on the philosophy of the Complete Symptom, Doctrine of Analogy, and Concomitants.',
    sections: [
      {
        heading: '1. Philosophical Foundations of BTPB',
        bullets: [
          'Doctrine of Complete Symptom: Every complete symptom comprises Location, Sensation, Modality, and Concomitant.',
          'Doctrine of Analogy (Grand Generalization): A sensation or modality observed prominently in one part of a proved remedy can be generalized to apply to the whole organism and other anatomical locations.',
          'Doctrine of Concomitants: Symptoms accompanying the chief complaint without obvious pathological connection often individualize the remedy.',
          'Evaluation / Grading of Remedies: First introduced 5 typographical grades (5 = CAPITALS/Boldest, 4 = Bold, 3 = Italics, 2 = Roman, 1 = Roman in parentheses).',
        ],
      },
      {
        heading: '2. Plan & Construction — 7 Sections of BTPB',
        table: {
          headers: ['Section No.', 'Section Title', 'Contents & Scope'],
          rows: [
            ['Section I', 'Mind and Intellect', 'Emotional states (Mind) and intellectual faculties (Intellect) — concise general rubrics.'],
            ['Section II', 'Parts of the Body and Organs (Locations)', 'Head-to-foot anatomical locations (Internal Head, External Head, Eyes, Ears, Nose, Face, Teeth, Mouth, Throat, Appetite, Stomach, Abdomen, Stool, Urine, Sexual, Respiration, Cough, Chest, Back, Extremities, etc.).'],
            ['Section III', 'Sensations and Complaints', 'General sensations (cutting, burning, stitching, numbness), Glands, Bones, and Skin & Exterior body.'],
            ['Section IV', 'Sleep and Dreams', 'Sleeplessness, sleepiness, sleep positions, and dreams.'],
            ['Section V', 'Fever', 'Circulation (Blood/Pulse), Chill, Heat, Shuddering, Sweat, Compound Fevers, and Concomitants of Fever.'],
            ['Section VI', 'Alterations of State of Health (Modalities)', 'Aggravations (Time, Situation/Circumstances) and Ameliorations (General & Situation).'],
            ['Section VII', 'Concordance (Relationship of Remedies)', 'Inter-remedy relationships across Mind, Localities, Sensations, Glands, Bones, Skin, Sleep, Fever, Modalities, and Antidotes/Inimicals (126–141 remedies).'],
          ],
        },
      },
      {
        heading: '3. Typography (5-Grade System in Allen’s Edition)',
        bullets: [
          'Grade 5 (5 marks): BOLD CAPITALS — verified in provings and repeatedly cured clinically.',
          'Grade 4 (4 marks): Bold Roman — strongly proved and clinically confirmed.',
          'Grade 3 (3 marks): Italics — proved prominently.',
          'Grade 2 (2 marks): Plain Roman — observed in provings.',
          'Grade 1 (1 mark): Roman in (parentheses) — doubtful/rare clinical observation.',
        ],
      },
    ],
    conclusion:
      'BTPB remains a compact, logical clinical tool ideal for cases presenting strong physical modalities, clear sensations, and prominent concomitants despite paucity of mental symptoms.',
  },

  rep_btpb_complete_symptom_philosophy: {
    title: 'Complete Symptom (Boenninghausen), Philosophy & Method of Working BTPB',
    definition:
      'According to Dr. Boenninghausen, a Complete Symptom is one that specifies four essential elements: (1) Location (part/organ), (2) Sensation (character of complaint), (3) Modality (time/circumstance of aggravation or amelioration), and (4) Concomitant (accompanying symptom).',
    sections: [
      {
        heading: '1. Four Pillars of Boenninghausen’s Philosophy',
        bullets: [
          'Doctrine of Complete Symptom: Synthesizes fragments from provings into complete clinical units.',
          'Doctrine of Analogy (Generalization): Modalities and sensations proved in one region reflect the constitutional sphere of the drug and apply across regions.',
          'Doctrine of Concomitants: Accompanying symptoms (e.g., chill during stool, nausea during headache) serve as decisive differentiators.',
          'Evaluation of Remedies (5 Grades) & Concordance: Ranks remedies by verification strength and establishes clinical remedy relationships.',
        ],
      },
      {
        heading: '2. Method of Working BTPB (Step-by-Step)',
        bullets: [
          'Step 1 — Case Taking & Fragmentation: Break the patient’s chief complaint into Location, Sensation, Modalities (Agg./Amel.), and Concomitants.',
          'Step 2 — Erect Totality of Symptoms: Prioritize General Modalities, Chief Location, Chief Sensation, Concomitants, and Mind/Fever if prominent.',
          'Step 3 — Select Rubrics across the 7 Sections: Look up Location (Sec II), Sensation (Sec III), Modalities (Sec VI), and Concomitants (respective section).',
          'Step 4 — Tabulate Remedies with Grades (1 to 5): Enter all medicines and sum both the number of rubrics covered and total grade score.',
          'Step 5 — Final Differentiation via Materia Medica & Concordance: Verify the top 3–5 scoring remedies in Materia Medica and check Section VII (Concordance) for follow-up/complementary remedies.',
        ],
      },
    ],
    conclusion:
      'Boenninghausen’s method transforms incomplete clinical complaints into a mathematically clear repertorial totality, excelling where modalities and concomitants dominate.',
  },

  rep_btpb_contribution_difficulties: {
    title: 'Boenninghausen’s Contribution to Repertory & Practical Difficulties in BTPB',
    sections: [
      {
        heading: '1. Major Contributions of Dr. C.M.F. von Boenninghausen',
        bullets: [
          'Authored the world’s first published repertory — Repertory of Antipsoric Medicines (1832), praised by Hahnemann.',
          'Created the iconic Therapeutic Pocket Book (1846) — first generalized repertory allowing synthesis of incomplete symptoms.',
          'Pioneered the 5-grade remedy evaluation system using typography.',
          'Formulated the Concept of Complete Symptom, Doctrine of Analogy, Importance of Concomitants, and Concordance (Relationship of Remedies).',
          'Authored specialized works: Sides of the Body, Aphorisms of Hippocrates, Whooping Cough, and Intermittent Fever.',
        ],
      },
      {
        heading: '2. Practical Difficulties Faced While Repertorizing with BTPB',
        bullets: [
          'Excessive Generalization: Combining separate Location + Sensation + Modality rubrics can yield false remedies that never actually produced that sensation in that particular organ.',
          'Limited Number of Remedies: Covers only ~126–141 (up to 342 in Roberts’ edition) older remedies; omits many newer polychrests and nosodes.',
          'Paucity of Mental Rubrics: Mind & Intellect section is very small and generalized—unsuitable for cases dominated by fine emotional/delusional symptoms.',
          'Lack of Specific Particular Sub-rubrics: Fine regional modalities (e.g., exact headache modalities) cannot be distinguished from general modalities.',
          'Outdated Terminology & Pathological Gaps: Older 19th-century phrasing and limited coverage of modern pathological generals.',
        ],
      },
    ],
    conclusion:
      'Despite its limited drug pool and over-generalization risk, Boenninghausen’s foundational principles remain timeless and were later refined by Dr. C.M. Boger in BBCR.',
  },

  rep_boenninghausen_seven_points: {
    title: 'Boenninghausen’s Seven Points (Quis, Quid, Ubi, Quibus Auxiliis, Cur, Quomodo, Quando)',
    definition:
      'In his preface to the Therapeutic Pocket Book (1846), Boenninghausen borrowed the classical Latin rhetorical hexameter to define the seven essential dimensions that make a clinical case complete for repertorization.',
    sections: [
      {
        heading: 'The Seven Points Explained in Detail',
        table: {
          headers: ['No.', 'Latin Maxim', 'Meaning', 'Homoeopathic Clinical Application'],
          rows: [
            ['1', 'Quis?', 'Who? (The Personality)', 'Age, sex, constitution, temperament, mental make-up, habits, occupation, and diathesis of the patient.'],
            ['2', 'Quid?', 'What? (Nature & Peculiarity)', 'Character of the disease/complaint, pathological nature, exact sensations, discharges, and objective signs.'],
            ['3', 'Ubi?', 'Where? (Seat / Location)', 'Exact anatomical organ, tissue, side (left/right), direction/extension of pain or lesion.'],
            ['4', 'Quibus auxiliis?', 'With what accompaniments?', 'Concomitant symptoms appearing before, during, or after the main complaint without obvious physiological link.'],
            ['5', 'Cur?', 'Why? (Cause)', 'Exciting cause (causa occasionalis), maintaining cause, ailments from grief/injury/exposure, and underlying miasm.'],
            ['6', 'Quomodo?', 'How? (Modalities)', 'Circumstances that aggravate (<) or ameliorate (>) the complaints (posture, motion, pressure, food, weather, warmth/cold).'],
            ['7', 'Quando?', 'When? (Time Dimension)', 'Time of onset, periodicity, diurnal/nocturnal/seasonal rhythm, relation to menses, moon phases, or meals.'],
          ],
        },
      },
    ],
    conclusion:
      'Boenninghausen’s Seven Points provide a foolproof checklist during case taking and symptom evaluation so that no vital individualizing detail is missed.',
  },

  rep_btpb_concordance_chapter: {
    title: 'Working Method of the Concordance Chapter of BTPB',
    definition:
      'Section VII of Boenninghausen’s Therapeutic Pocket Book (Concordance / Relationship of Remedies) maps the therapeutic affinity among 126 remedies across 7 anatomical/physiological headings plus Antidotes and Inimicals.',
    sections: [
      {
        heading: '1. Structure of Concordance Section in BTPB',
        bullets: [
          'Each remedy is listed alphabetically as a main heading.',
          'Under each remedy, related medicines are grouped under: Mind, Localities, Sensations, Glands, Bones, Skin, Sleep & Dreams, Blood/Circulation & Fever, Aggravations/Modalities, Other Remedies (General affinity), Antidotes, and Inimical remedies.',
          'Each listed related remedy carries a grade (1 to 5) showing closeness of relationship in that sphere.',
        ],
      },
      {
        heading: '2. Clinical Working Method of Concordance Chapter',
        bullets: [
          'Selecting the Second Prescription (Follow-up Remedy): After a remedy (e.g., Belladonna) has completed its acute action, turn to Belladonna in Concordance to see high-grade cognate remedies (e.g., Calcarea carb.) matching the remaining sphere.',
          'Handling Incomplete / One-Sided Cases: When a remedy helps partially (e.g., only Localities or Modalities), check remedies listed in high grade under that sphere to find the deeper curative complement.',
          'Antidoting Over-Action or Bad Effects: Consult the "Antidotes" line under the offending drug to calm an excessive aggravation.',
          'Avoiding Inimical Combinations: Verify the "Inimical" (Injurious) line before prescribing a second remedy (e.g., avoiding Phosphorus immediately after Causticum).',
          'Confirming Remedy Selection: When two remedies tie on the repertorial sheet, check which one shares stronger concordance with remedies that previously benefited the patient.',
        ],
      },
    ],
    conclusion:
      'The Concordance chapter transforms BTPB from a single-prescription index into a longitudinal guide for managing chronic disease progression.',
  },

  rep_concordance_repertories: {
    title: 'Concordance Repertories and Their Clinical Importance',
    definition:
      'Concordance repertories (Puritan repertories) index symptoms alphabetically by exact key words in the verbatim language of the original Materia Medica provings, without condensing or generalizing them into abstract rubrics.',
    sections: [
      {
        heading: '1. Principal Examples',
        bullets: [
          'Dr. W.D. Gentry — Concordance Repertory of the More Characteristic Symptoms of the Materia Medica (6 volumes, 1890).',
          'Dr. Calvin B. Knerr — Repertory of Hering’s Guiding Symptoms of our Materia Medica (1896).',
          'Note: Also distinguish "Concordance Section" (Remedy Relationship chapter in BTPB & BBCR) from "Concordance Repertories" (verbatim index repertories like Gentry & Knerr).',
        ],
      },
      {
        heading: '2. Clinical Importance',
        bullets: [
          'Preserves Original Proving Language: Ideal when a patient expresses a vivid, unusual sensation ("as if a live animal moving in abdomen") that is lost in generalized rubrics.',
          'Direct Verification: Each rubric points straight to the full symptom phrase in Hering’s Guiding Symptoms or Allen’s Encyclopedia.',
          'Keynote & Clinical Confirmation: Excellent for confirming rare symptoms after narrowing choices via Kent or BBCR.',
          'Limitations: Bulky, repetitive, lacks hierarchical general-to-particular structure, and slower for full-case mathematical repertorization.',
        ],
      },
    ],
    conclusion:
      'Concordance repertories serve as high-precision reference companions to general repertories whenever exact proving expressions are sought.',
  },

  rep_doctrine_of_analogy: {
    title: 'Doctrine of Analogy (Grand Generalization)',
    definition:
      'Formulated by Dr. C.M.F. von Boenninghausen, the Doctrine of Analogy states that a modality, sensation, or symptom proved prominently in one part or organ of the body by a remedy reflects the constitutional nature of that remedy and may validly be extended (generalized) to other parts of the body.',
    sections: [
      {
        heading: '1. Clinical Rationale & Classic Example',
        bullets: [
          'Provers rarely experience every possible combination of Location + Sensation + Modality during a drug proving.',
          'Example: If Pulsatilla exhibits prominent amelioration in open air and from gentle motion in headache and respiration, by analogy it can cure a Pulsatilla patient’s sciatica or earache exhibiting the same open-air and gentle-motion amelioration.',
          'Similarly, Bryonia’s < from slightest motion and > from firm pressure applies across pleurisy, meningitis, mastitis, and arthritis.',
        ],
      },
      {
        heading: '2. Scope & Cautions',
        bullets: [
          'Scope: Extremely valuable in BTPB and BBCR when dealing with incomplete symptoms or newly localized clinical conditions.',
          'Limitation / Caution (Kent’s Criticism): Blind over-generalization can mislead when a remedy has opposite local and general modalities (e.g., Arsenicum album is generally > by warmth, yet its congestive headache is > by cold applications). Always verify final choice in Materia Medica.',
        ],
      },
    ],
    conclusion:
      'Applied judiciously with Materia Medica verification, the Doctrine of Analogy unlocks curative remedies in otherwise fragmentary clinical cases.',
  },

  rep_bbcr_philosophy: {
    title: 'Philosophical Background of Boger-Boenninghausen’s Characteristics & Repertory (BBCR)',
    definition:
      'Published in 1905 by Dr. Cyrus Maxwell Boger, BBCR is an enlarged English translation and philosophical evolution of Boenninghausen’s Repertory of Antipsoric Medicines (1832) integrated with BTPB, resting on seven distinct Bogerian principles.',
    sections: [
      {
        heading: 'Seven Fundamental Concepts of Boger’s Philosophy',
        bullets: [
          '1. Doctrine of Complete Symptom & Concomitants: Retained Boenninghausen’s emphasis on Location, Sensation, Modality, and Concomitants, placing dedicated Concomitant sections inside each regional chapter.',
          '2. Doctrine of Pathological Generals: Boger elevated tissue affinity, constitutional diathesis, discharges, and gross pathological tendencies (e.g., induration, suppuration, dropsy, haemorrhagic diathesis) to the level of Generals.',
          '3. Causation & Time Dimension: Placed great clinical weight on exciting causes (ailments from grief, dampness, injury, suppressed discharges) and exact time/periodicity.',
          '4. Evaluation of Remedies (5 Grades): Preserved Boenninghausen’s 5-grade typographical scale (CAPITALS, Bold, Italics, Roman, Parentheses).',
          '5. Fever Totality: Built the most comprehensive Fever chapter in homoeopathy, capturing chill, heat, sweat, pulse, and stage-wise concomitants.',
          '6. Concordance / Relationship of Remedies: Retained an updated Concordance section for second prescriptions and remedy sequencing.',
          '7. Clinical & Mind-Body Integration: Expanded the Mind chapter and regional modalities so both general and particular cases could be repertorized accurately.',
        ],
      },
    ],
    conclusion:
      'Boger bridged the gap between Boenninghausen’s generalization and Kent’s particularization, creating a uniquely versatile repertory for pathological, acute febrile, and modality-rich chronic cases.',
  },

  rep_bbcr_plan_construction: {
    title: 'Plan and Construction of Boger-Boenninghausen’s Characteristics & Repertory (BBCR)',
    definition:
      'BBCR (Dr. C.M. Boger, 1905) consists of two major parts: Part I — Characteristics (condensed Materia Medica of 464 remedies) and Part II — Repertory (53 chapters covering ~464 remedies in 5 typographical grades).',
    sections: [
      {
        heading: '1. Two-Part Architecture of BBCR',
        bullets: [
          'Part I — Characteristics (Materia Medica): Concise keynotes, pathological spheres, modalities, and relationships of medicines (arranged alphabetically).',
          'Part II — Repertory: Organized in Hahnemannian anatomical order from Mind to Skin, followed by Sleep, Fever, Sensations & Complaints in General, Conditions of Aggravation & Amelioration, and Concordance.',
        ],
      },
      {
        heading: '2. Key Structural Features of BBCR Chapters (53 Chapters)',
        table: {
          headers: ['Structural Feature', 'Details in BBCR'],
          rows: [
            ['Chapter Sequence', 'Mind → Sensorium → Vertigo → Head (Internal/External) → Eyes → Vision → Ears → Hearing → Nose → Smell → Face → Teeth → Mouth → Throat → Appetite → Taste → Eructations/Nausea/Vomiting → Stomach → Hypochondria → Abdomen → Flatulence → Stool → Anus → Urine → Genitalia → Menses → Leucorrhoea → Respiration → Cough → Larynx → Chest → Back → Extremities → Sleep → Dreams → Fever (Circulation, Chill, Heat, Sweat) → Skin → Sensations & Complaints in General → Conditions of Agg./Amel. → Concordance.'],
            ['Internal Chapter Plan', 'Each regional chapter includes: (1) Rubrics & Sub-rubrics (Location/Sensation/Pathology), (2) Time, (3) Aggravation, (4) Amelioration, and (5) Concomitants!'],
            ['Remedy Grading (5 Grades)', '5 = BOLD CAPITALS, 4 = Bold Roman, 3 = Italics, 2 = Plain Roman, 1 = (Roman in brackets).'],
            ['Unique Chapters', 'Dedicated "Sensations & Complaints in General" (rich in Pathological Generals), exhaustive "Fever" section, and "Conditions of Aggravation & Amelioration" (with Causation).'],
          ],
        },
      },
    ],
    conclusion:
      'By embedding regional modalities and concomitants inside every anatomical chapter while keeping strong General and Pathological sections, BBCR is both thorough and clinically pragmatic.',
  },

  rep_bbcr_how_to_use: {
    title: 'How to Use Boger-Boenninghausen’s Characteristics & Repertory (BBCR)',
    sections: [
      {
        heading: '1. Cases Best Suited for BBCR',
        bullets: [
          'Cases with clear Causation (ailments from exposure, trauma, suppressed eruptions).',
          'Cases rich in Pathological Generals (tendency to bleeding, suppuration, induration, dropsy, ulceration).',
          'Acute and chronic Fevers (malaria, typhoid, intermittent fevers) with distinct chill-heat-sweat concomitants.',
          'Cases with strong general or regional modalities and concomitants, even when mental symptoms are sparse.',
        ],
      },
      {
        heading: '2. Step-by-Step Method of Working BBCR',
        bullets: [
          'Step 1 — Case Taking & Analysis: Collect Causation, Pathological Generals, General Modalities, Time, Chief Location/Sensation, and Concomitants.',
          'Step 2 — Construct Bogerian Totality: Order symptoms as (1) Causation/Modalities/Time, (2) Mental/Physical/Pathological Generals, (3) Chief complaint Location & Sensation, (4) Concomitants.',
          'Step 3 — Select Rubrics: Check "Conditions of Aggravation & Amelioration" for general modalities/causation, "Sensations & Complaints in General" for pathological generals, and the specific regional chapter (including its own Time/Agg./Amel./Concomitants).',
          'Step 4 — Tally Remedies with 5-Grade Scoring: Count total rubrics covered and total numerical grade score (1–5).',
          'Step 5 — Cross-Check in Part I (Characteristics) & Materia Medica: Quickly verify the leading 3–5 remedies in BBCR Part I and standard Materia Medica before prescribing.',
          'Step 6 — Use Concordance for Follow-Up: Consult Concordance at the back of BBCR when selecting a complementary or second remedy.',
        ],
      },
    ],
    conclusion:
      'Using BBCR’s regional concomitants alongside Pathological Generals and Part I Characteristics enables swift, reliable prescribing in clinical practice.',
  },

  rep_btpb_vs_bbcr: {
    title: 'Difference Between BTPB and BBCR',
    sections: [
      {
        heading: 'Comparative Table: BTPB vs BBCR',
        table: {
          headers: ['Feature', 'BTPB (Boenninghausen, 1846)', 'BBCR (C.M. Boger, 1905)'],
          rows: [
            ['Author & Year', 'Dr. C.M.F. von Boenninghausen (1846); translated by T.F. Allen (1891)', 'Dr. C.M. Boger (1905), based on Repertory of Antipsorics + BTPB'],
            ['Parts', 'Single part (Repertory only)', 'Two parts: Part I Characteristics (MM) + Part II Repertory'],
            ['Number of Chapters', '7 Broad Sections', '53 Detailed Chapters'],
            ['Number of Remedies', '~126–141 remedies (342 in Roberts’ ed.)', '~464 remedies'],
            ['Pathological Generals', 'Very limited', 'Richly developed in "Sensations & Complaints in General"'],
            ['Regional Modalities & Concomitants', 'Only general modalities (Sec VI); no separate chapter-wise modalities', 'Dedicated Time, Aggravation, Amelioration & Concomitants in every regional chapter'],
            ['Mind Section', 'Very brief & generalized', 'Expanded with clearer mental rubrics'],
            ['Fever Section', 'Moderately detailed', 'Most exhaustive Fever section among classical repertories'],
            ['Scope', 'Best for cases with general modalities & fragmentary symptoms', 'Best for pathological generals, causation, fevers, and complete regional/general cases'],
          ],
        },
      },
    ],
    conclusion:
      'BBCR retains all core strengths of BTPB while overcoming its drug-count limitation and excessive generalization through 53 regional chapters and Pathological Generals.',
  },

  rep_kent_plan_construction_philosophy: {
    title: 'Kent’s Repertory: Contribution, Philosophy, Plan, Construction, Scope & Limitations',
    definition:
      'Published in 1897 by Dr. James Tyler Kent (6th American Edition, 1957), "Repertory of the Homoeopathic Materia Medica" is the most widely used general repertory worldwide, built on the deductive logic of proceeding from Generals to Particulars.',
    sections: [
      {
        heading: '1. Dr. Kent’s Contribution & Philosophical Background',
        bullets: [
          'Deductive Logic (Generals to Particulars): Unlike Boenninghausen’s inductive synthesis, Kent proceeds from the whole man (Mind → Physical Generals) down to individual organs (Particulars).',
          'Hierarchy of Symptoms: (1) Mental Generals (Will → Understanding → Memory), (2) Physical Generals (Thermal, Cravings/Aversions, Sleep, Menses, Discharges), (3) Characteristic Particulars.',
          'Opposition to Grand Generalization: Kent rejected transferring a local modality to the whole patient unless proved generally.',
          'Exact Grading (3 Grades): 3 Marks = Bold (deeply proved & verified clinically), 2 Marks = Italics (confirmed), 1 Mark = Plain Roman (observed in provings).',
        ],
      },
      {
        heading: '2. Plan & Construction (37 Chapters)',
        table: {
          headers: ['Aspect', 'Structural Detail'],
          rows: [
            ['Total Chapters', '37 Chapters (Hahnemannian head-to-foot schema starting with Mind & Vertigo, ending with Skin and Generalities).'],
            ['Special Combined / Split Chapters', 'Mind, Vertigo, Head, Eye, Vision, Ear, Hearing, Nose, Face, Mouth, Teeth, Throat, External Throat, Stomach, Abdomen, Rectum, Stool, Bladder, Kidneys, Prostate Gland, Urethra, Urine, Genitalia-Male, Genitalia-Female, Larynx & Trachea, Respiration, Cough, Expectoration, Chest, Back, Extremities, Sleep, Chill, Fever, Perspiration, Skin, Generalities.'],
            ['Number of Remedies', '~648 remedies (6th American Edition).'],
            ['Arrangement of Rubrics', 'Alphabetical order of main rubrics; within each rubric: Side → Time (Morning, Forenoon, Noon, Afternoon, Evening, Night) → Conditions/Modalities (alphabetical) → Extension → Concomitants.'],
            ['Generalities Chapter', 'Last chapter; contains Physical Generals, Thermal reactions, Time, Food & Drinks (also in Stomach), Pathological tendencies, and General Modalities.'],
          ],
        },
      },
      {
        heading: '3. Usefulness / Scope & Limitations',
        bullets: [
          'Scope / Usefulness: Unmatched in constitutional & chronic cases with clear Mental and Physical Generals; vast pool of 648 remedies; fine particular sub-rubrics reduce false generalization; easy alphabetical lookup.',
          'Limitations: Weak when mental/general symptoms are absent; lacks a Concordance/Relationship chapter; lacks dedicated Causation chapter; Fever section is split into 3 separate chapters (Chill, Fever, Perspiration); typographical errors and omissions exist; Food desires/aversions are in Stomach rather than Generalities.',
        ],
      },
    ],
    conclusion:
      'Kent’s Repertory remains the cornerstone of modern homoeopathic repertorization, especially for deep-acting constitutional prescribing.',
  },

  rep_kent_chapter_arrangement: {
    title: 'Arrangement of Chapters in Kent’s Repertory',
    sections: [
      {
        heading: 'Hahnemannian Anatomical Sequence of All 37 Chapters',
        bullets: [
          '1–3 (Mental & Cranial): Mind, Vertigo, Head.',
          '4–9 (Special Senses & Face): Eye, Vision, Ear, Hearing, Nose, Face.',
          '10–13 (Oral & Cervical): Mouth, Teeth, Throat, External Throat.',
          '14–17 (Gastrointestinal): Stomach, Abdomen, Rectum, Stool.',
          '18–22 (Urinary System): Bladder, Kidneys, Prostate Gland, Urethra, Urine.',
          '23–24 (Reproductive): Genitalia–Male, Genitalia–Female.',
          '25–29 (Respiratory & Thoracic): Larynx and Trachea, Respiration, Cough, Expectoration, Chest.',
          '30–31 (Musculoskeletal): Back, Extremities.',
          '32–36 (Sleep, Febrile & Cutaneous): Sleep, Chill, Fever, Perspiration, Skin.',
          '37 (Constitutional Whole): Generalities.',
        ],
      },
      {
        heading: 'Notable Peculiarities of Kent’s Chapter Layout',
        bullets: [
          'Unlike BTPB/BBCR, Kent places Generalities at the very end (Chapter 37) and separates Fever into Chill, Fever, and Perspiration.',
          'Sensory organs have paired structural + functional chapters (Eye/Vision, Ear/Hearing) and urinary tract is split into 5 distinct chapters.',
          'Desires and aversions for food/drink—though physical generals—are placed in the Stomach chapter.',
        ],
      },
    ],
    conclusion:
      'Knowing the exact 37-chapter sequence and its few structural quirks ensures rapid, error-free rubric navigation in examinations and clinics.',
  },

  rep_kent_rubric_arrangement: {
    title: 'Arrangement of Rubrics and Sub-Rubrics in Kent’s Repertory',
    sections: [
      {
        heading: 'Standard Deductive Order Inside Every Chapter',
        bullets: [
          'Main Rubrics: Arranged strictly in alphabetical order (e.g., in Head: Congestion, Coldness, Constriction, Dandruff, ..., Pain, Perspiration, ...).',
          'Sub-Rubric Hierarchy (General → Particular): Within any major rubric (such as Pain), sub-rubrics follow a fixed logical order: (1) Sides (Right, Left, Alternating), (2) Time (Daytime, Morning, Forenoon, Noon, Afternoon, Evening, Night — with exact hours inside), (3) Conditions / Modalities in alphabetical order (air, bathing, coughing, eating, motion, pressure, stooping, etc.), (4) Extensions ("extending to..."), and (5) Character / Sub-locations (e.g., Forehead, Occiput, Sides, Temples, Vertex — each repeating Side → Time → Conditions → Extension).',
          'Sub-rubrics of Pain Character: Listed alphabetically after locations (aching, boring, burning, bursting, cutting, drawing, pressing, shooting, stitching, tearing, etc.).',
          'Indentation & Typography: Progressive indentation indicates rubric nesting level; remedies appear alphabetically under each rubric in 3 grades (Bold = 3, Italics = 2, Roman = 1).',
        ],
      },
    ],
    conclusion:
      'Mastering Kent’s fixed "Side → Time → Conditions (A–Z) → Extension → Location → Character" progression lets any student locate complex rubrics within seconds.',
  },

  rep_kent_medicine_grading: {
    title: 'Arrangement and Grading of Medicines in Kent’s Repertory',
    sections: [
      {
        heading: 'Alphabetical Listing & Three-Grade Typographical Evaluation',
        table: {
          headers: ['Grade', 'Marks', 'Typography', 'Clinical & Proving Significance'],
          rows: [
            ['First Grade (Highest)', '3', 'Bold Roman (e.g., Sulph., Puls.)', 'Symptoms produced prominently in the majority of provers AND repeatedly confirmed clinically.'],
            ['Second Grade (Medium)', '2', 'Italics (e.g., Ars., Lyc.)', 'Symptoms produced in a smaller number of provers and verified in clinical practice.'],
            ['Third Grade (Lowest)', '1', 'Plain Roman (e.g., Apis, Kali-c.)', 'Symptoms observed in occasional provers or clinical experience awaiting broader verification.'],
          ],
        },
      },
      {
        heading: 'Rules of Arrangement',
        bullets: [
          'All remedies under every rubric and sub-rubric are listed strictly in alphabetical order of their standard Latin abbreviations (e.g., Acon. to Zinc.).',
          'Kent’s 6th American Edition contains ~648 remedies.',
          'Important Rule: Every remedy listed in a sub-rubric MUST ideally appear in its parent rubric (though minor omissions exist in older editions and are corrected in Synthesis/Complete).',
        ],
      },
    ],
    conclusion:
      'Kent’s 3-grade system balances proving frequency with clinical verification, making mathematical scoring straightforward and reliable.',
  },

  rep_kent_advantages: {
    title: 'Advantages (Merits) of Kent’s Repertory',
    sections: [
      {
        heading: 'Key Clinical & Structural Advantages',
        bullets: [
          'Sound Philosophical Base: Follows Hahnemannian individualization (Generals → Particulars) with supreme importance to Mental and Physical Generals.',
          'Largest Classical Remedy Pool: Includes ~648 medicines (far more than BTPB’s ~126–141), including polychrests, nosodes, and lesser-known drugs.',
          'Exhaustive Mind Chapter: Most detailed psychological section among classical repertories, indispensable for constitutional and psychiatric cases.',
          'Prevents False Generalization: Regional modalities are verified per organ/part rather than blindly extrapolated across the body.',
          'Simple 3-Grade System & Alphabetical Plan: Easy to learn, teach, and compute during busy clinical practice.',
          'Detailed Regional Chapters: Splits complex tracts (Urinary into 5 chapters; Respiratory into 5 chapters) for pinpoint precision.',
        ],
      },
    ],
    conclusion:
      'These strengths have made Kent’s Repertory the universal foundation upon which modern computerized repertories like Synthesis and Complete were built.',
  },

  rep_kent_limitations: {
    title: 'Limitations (Disadvantages / Demerits) of Kent’s Repertory',
    sections: [
      {
        heading: 'Key Clinical & Structural Limitations',
        bullets: [
          'Limited Use in Cases Lacking Generals: In acute, surgical, or one-sided cases with scarce mental/general symptoms, Kent’s deductive method struggles compared to BTPB/BBCR.',
          'No Concordance / Relationship Chapter: Lacks remedy relationships (complementary, antidote, inimical) for planning second prescriptions.',
          'Weak Fever Architecture: Splits fever across three separate chapters (Chill, Fever, Perspiration) without a unified concomitant table like BBCR.',
          'No Separate Causation or Pathological General Section: Causative rubrics are scattered across Mind, Generalities, and local chapters.',
          'Structural Inconsistencies: Food desires/aversions are in Stomach instead of Generalities; some rubrics lack remedies present in their sub-rubrics; typographical errors and omitted cross-references exist in the 6th edition.',
          'Cannot Synthesize Fragmentary Symptoms: Rejecting Boenninghausen’s Doctrine of Analogy makes it harder to repertorize incomplete symptoms.',
        ],
      },
    ],
    conclusion:
      'Recognizing Kent’s limitations guides the clinician to switch to BBCR, BTPB, or specialized clinical repertories whenever the case demands.',
  },

  rep_kent_merits_demerits: {
    title: 'Merits and Demerits of Kent’s Repertory',
    sections: [
      {
        heading: 'Balanced Evaluation of Kent’s Repertory',
        table: {
          headers: ['Merits (Advantages)', 'Demerits (Limitations)'],
          rows: [
            ['Deductive Generals-to-Particulars hierarchy ideal for constitutional cure.', 'Ineffective when mental and physical generals are absent.'],
            ['Rich Mind chapter with nuanced emotional and intellectual rubrics.', 'Lacks Concordance / Relationship of Remedies section.'],
            ['Covers ~648 remedies including nosodes and rare drugs.', 'Fever divided into 3 separate chapters (Chill, Fever, Perspiration).'],
            ['Exact organ-wise modalities prevent false generalization.', 'No dedicated Causation section; weak in pathological generals.'],
            ['Simple 3-grade evaluation (Bold/Italics/Roman) & alphabetical order.', 'Food cravings/aversions placed in Stomach rather than Generalities; occasional print omissions.'],
          ],
        },
      },
    ],
    conclusion:
      'Kent’s Repertory excels in constitutional prescribing, while BBCR and BTPB complement it in pathological, febrile, and modality-predominant cases.',
  },

  rep_kent_vs_btpb: {
    title: 'Difference Between Kent’s Repertory and Boenninghausen’s Repertory (BTPB) — Which is Better & Why?',
    sections: [
      {
        heading: '1. Point-by-Point Comparison',
        table: {
          headers: ['Basis of Comparison', 'Boenninghausen’s Therapeutic Pocket Book (BTPB)', 'Kent’s Repertory of HMM'],
          rows: [
            ['Year & Author', '1846 — Dr. C.M.F. von Boenninghausen', '1897 — Dr. James Tyler Kent'],
            ['Philosophical Logic', 'Inductive (Particulars → General via Doctrine of Analogy)', 'Deductive (Generals → Particulars)'],
            ['Core Doctrine', 'Complete Symptom (Location + Sensation + Modality + Concomitant)', 'Hierarchy of Symptoms (Mentals → Physical Generals → Particulars)'],
            ['Structure / Chapters', '7 Broad Sections', '37 Detailed Anatomical Chapters'],
            ['Number of Remedies', '~126–141 remedies', '~648 remedies'],
            ['Remedy Grading', '5 Grades (CAPITALS, Bold, Italics, Roman, Parentheses)', '3 Grades (Bold, Italics, Roman)'],
            ['Mind Chapter', 'Small, condensed, low priority unless striking', 'Vast, detailed, highest priority (Will → Understanding → Memory)'],
            ['Modalities', 'Generalized in Section VI (applied across all parts)', 'Specific to each organ chapter + Generalities'],
            ['Concordance / Relationships', 'Dedicated Section VII (Concordance)', 'Absent'],
            ['Ideal Clinical Cases', 'Cases with strong modalities, concomitants, fevers, and few mentals', 'Chronic constitutional cases with clear mental & physical generals'],
          ],
        },
      },
      {
        heading: '2. Why Kent’s Repertory is Generally Considered Superior (Yet Both Have Distinct Utility)',
        bullets: [
          'Why Kent is Superior in Routine Constitutional Practice: Larger remedy pool (~648 vs ~126), richly detailed Mental & Physical General chapters, organ-specific modalities that avoid false generalization errors, and direct alignment with Hahnemannian individualization.',
          'Balanced Clinical Verdict: Neither repertory is universally "better" in every single case—Kent is superior for chronic constitutional cases with clear generals, whereas BTPB (and BBCR) is superior for acute, traumatic, febrile, or fragmentary cases dominated by modalities and concomitants.',
        ],
      },
    ],
    conclusion:
      'A master homoeopath selects the repertory according to the nature of the case rather than forcing every case into one book.',
  },

  rep_types_of_repertory: {
    title: 'Types (Classification) of Repertories in Detail',
    definition:
      'Homoeopathic repertories are classified based on their underlying philosophy, clinical scope, structural arrangement, and mechanical/digital medium.',
    sections: [
      {
        heading: 'Comprehensive Classification of Repertories',
        table: {
          headers: ['Category', 'Sub-Types & Characteristics', 'Classic Examples'],
          rows: [
            ['1. General Repertories (Based on Philosophy)', 'A. Logico-Utilitarian: Deductive (General→Particular) or Inductive (Complete Symptom/Analogy).\nB. Alphabetical / Concise: Quick A–Z clinical rubrics.\nC. Modern Synthesized: Comprehensive multi-author integrations.', 'Kent’s Repertory, BTPB, BBCR, Boger’s Synoptic Key; Phatak’s Concise Repertory; Synthesis, Complete Repertory, Robin Murphy’s Repertory.'],
            ['2. Puritan / Concordance Repertories', 'Strict verbatim language of provings indexed alphabetically by keyword without generalization.', 'Gentry’s Concordance Repertory (6 vols), Knerr’s Repertory to Hering’s Guiding Symptoms.'],
            ['3. Regional / Organ-Specific Repertories', 'Focus on a single organ, system, or clinical condition with high depth.', 'Bell’s Diarrhoea, Allen’s Intermittent Fever, Minton’s Uterine Therapeutics, Berridge’s Eye Repertory, Borland’s Pneumonias, Roberts’ Rheumatic Remedies.'],
            ['4. Clinical / Nosological Repertories', 'Arranged by disease names, clinical syndromes, causation, or sensations.', 'Clarke’s Clinical Repertory, Boericke’s Clinical Repertory, Roberts’ Sensations As If, Lilienthal’s Therapeutics.'],
            ['5. Mechanically Aided (Card) Repertories', 'Perforated punch cards representing rubrics overlaid to reveal matching remedy holes visually.', 'Boger Card Repertory, Kishore Card Repertory, Sharma Card Repertory, Field’s Card Repertory.'],
            ['6. Computer / Software Repertories', 'Digital platforms allowing instant multi-repertory search, expert systems, and graphical analysis.', 'RadarOpus, MacRepertory, Hompath, Zomeo, Cara, ISIS.'],
          ],
        },
      },
    ],
    conclusion:
      'Understanding the strengths of each repertory class enables the prescriber to match the tool precisely to the clinical portrait of the patient.',
  },

  rep_steps_repertorization: {
    title: 'Steps (Working Methods) of Repertorization',
    definition:
      'Repertorization is the logical, systematic process of converting an individualized patient’s totality of symptoms into repertorial rubrics, evaluating remedy coverage and grades, and narrowing down to a small group of closely indicated remedies for final Materia Medica differentiation.',
    sections: [
      {
        heading: 'Ten Essential Steps of Repertorization',
        bullets: [
          '1. Case Taking (§83–§104): Unprejudiced, comprehensive recording of chief complaints, generals, mentals, history, and examination findings.',
          '2. Recording & Interpretation: Organize raw data logically; separate clinical/pathological diagnosis from individualizing symptoms.',
          '3. Analysis of Symptoms: Classify symptoms into Common vs Uncommon/Characteristic, Mental Generals, Physical Generals, Pathological Generals, and Particulars.',
          '4. Evaluation (Grading) of Symptoms: Rank symptoms by hierarchy according to the chosen school (Kent: Mentals → Physical Generals → Characteristic Particulars; Boenninghausen: Modalities → Location → Sensation → Concomitants; Boger: Causation/Pathological Generals → Modalities → Concomitants).',
          '5. Erecting the Totality of Symptoms: Select 5–10 sharpest, most reliable, unmistakable characteristic symptoms forming the portrait of the case.',
          '6. Selection of the Appropriate Repertory: Choose Kent (rich generals/mentals), BTPB (strong modalities/concomitants), BBCR (causation/pathological generals/fever), or Regional Repertory (localized pathology).',
          '7. Conversion of Symptoms into Rubrics: Translate patient’s colloquial phrases into exact repertorial language using cross-references and synthesis of rubrics when required.',
          '8. Actual Work-Up (Repertorial Sheet / Totality or Elimination Method): List remedies with their grades under each rubric; calculate both Number of Rubrics Covered and Total Grade Score.',
          '9. Analysis of Repertorial Result: Shortlist the top 3–5 remedies covering the maximum key rubrics (do not blindly pick the highest numeric sum if it misses a crucial general/thermal symptom).',
          '10. Final Selection via Materia Medica, Miasm & Posology: Differentiate shortlisted remedies in authentic Materia Medica, confirm miasmatic suitability, and select the similimum, potency, and dose.',
        ],
      },
    ],
    conclusion:
      'Repertorization ends at a shortlist of 3–5 remedies; true prescribing finishes only after careful verification in Homoeopathic Materia Medica.',
  },

  rep_old_method_repertorization: {
    title: 'Old (Classical / Manual / Totality) Method of Repertorization',
    definition:
      'The Old Method (also called the Classical, Totality, or Manual Sheet Method) records all selected rubrics of the case on a repertorial chart and enters every remedy appearing in each rubric along with its grade, without prematurely eliminating remedies on the first rubric.',
    sections: [
      {
        heading: 'Procedure, Merits & Limitations',
        bullets: [
          'Procedure: Write the evaluated totality rubrics in order of priority along rows/columns; enter every medicine with its numerical grade (1–3 in Kent, 1–5 in BTPB/BBCR); tally total rubrics covered and total marks (e.g., 14/6 = 14 marks across 6 rubrics).',
          'Merits: Unbiased, comprehensive, preserves remedies that might be accidentally omitted from a single rubric, and reveals partial/complementary remedies clearly.',
          'Limitations: Time-consuming manually when large rubrics (e.g., 100+ remedies) are included; now effortlessly automated by computer repertories.',
        ],
      },
    ],
    conclusion:
      'The Old Method remains the gold standard for teaching and rigorous chronic case analysis because it prevents premature loss of the true similimum.',
  },

  rep_eliminating_symptom: {
    title: 'Eliminating Symptom & Elimination Method of Repertorization',
    definition:
      'Introduced by Dr. Margaret Tyler and Dr. John Weir, an Eliminating Symptom is an unmistakable, intense, strongly expressed General symptom (Mental or Physical General, e.g., extreme chilliness or intense aversion to consolation) used at the start of repertorization to restrict the pool of remedies under consideration.',
    sections: [
      {
        heading: '1. Working Method & Utility',
        bullets: [
          'Choose 1–2 indisputable, high-intensity General rubrics (e.g., Generalities — Heat, vital lack of; or Mind — Consolation aggravates).',
          'Carry ONLY the remedies present in this eliminating rubric forward to subsequent rubrics on the repertorial sheet.',
          'Utility: Drastically saves time in manual repertorization by shrinking hundreds of drugs down to a manageable list of 20–50 constitutional candidates.',
        ],
      },
      {
        heading: '2. Safeguards & Risks (Cautions)',
        bullets: [
          'Never use a vague, mild, or particular symptom as an eliminating rubric.',
          'Beware of Repertorial Omissions: If the true similimum was accidentally omitted from that rubric in Kent’s edition, it gets wrongly eliminated at step one.',
          'Prefer broad, well-verified rubrics (e.g., Chilly vs Hot thermal state, or clear Ailments from Grief) and cross-check related rubrics before eliminating.',
        ],
      },
    ],
    conclusion:
      'Used judiciously with rock-solid generals, the eliminating symptom is a powerful time-saver; used carelessly, it can discard the curative remedy.',
  },

  rep_concomitant_symptom: {
    title: 'Concomitant Symptoms & Their Role in Repertorization',
    definition:
      'A Concomitant symptom (from Latin "con" = with, "comitare" = to accompany) is a symptom that occurs concurrently (before, during, or after) with the chief complaint, bearing a definite time relationship to it without any obvious physiological or pathological explanation.',
    sections: [
      {
        heading: '1. Classic Clinical Examples',
        bullets: [
          'Toothache accompanied by urging to urinate; or diarrhoea accompanied by cold sweat on forehead (Veratrum album).',
          'Headache accompanied by blurred vision that clears as pain peaks (Kali bichromicum).',
          'Chill accompanied by unquenchable thirst for large quantities of cold water (Bryonia) or bone-breaking pains (Eupatorium perf.).',
          'Menses accompanied by diarrhoea (Bovista, Veratrum) or violent toothache.',
        ],
      },
      {
        heading: '2. How Concomitants Help in Repertorization',
        bullets: [
          'High Individualizing Value (§153): Because concomitants are unrelated to standard pathology, they reflect the patient’s unique vital force reaction.',
          'Core Pillar of BTPB & BBCR: Boenninghausen called concomitants the "fourth element of a complete symptom"; Boger provided dedicated Concomitant sub-sections inside every chapter of BBCR.',
          'Decisive Differentiator: When 4–5 polychrests cover the chief complaint equally, a single striking concomitant instantly points to the similimum.',
          'Indispensable in Cases Lacking Mentals: Especially valuable in acute fevers, colics, neuralgias, and pediatric cases.',
        ],
      },
    ],
    conclusion:
      'Concomitant symptoms act as golden signposts in repertorization, elevating an ordinary clinical complaint into a sharply individualized homoeopathic portrait.',
  },

  rep_uncommon_peculiar_symptom: {
    title: 'Uncommon, Rare, Striking & Peculiar Symptoms (§153)',
    definition:
      'In Aphorism §153 of the Organon, Hahnemann instructs that during remedy selection we must pay attention "almost solely to the more striking, singular, uncommon and peculiar (characteristic) signs and symptoms of the case."',
    sections: [
      {
        heading: 'Characteristics & Examples',
        bullets: [
          'Cannot be explained by routine disease pathology—they belong to the patient, not the diagnostic label.',
          'Examples: Thirstlessness during high fever (Pulsatilla, Gelsemium); pain better from hard pressure (Bryonia, Colocynth); burning pains better by heat (Arsenicum album); feeling as if a wedge is driven from ovary to uterus (Iodum); sensation as if body is scattered about the bed (Baptisia).',
          'Role in Repertorization: Small, high-value rubrics containing 5–25 remedies immediately narrow the search and prevent confusion among common diagnostic symptoms shared by 200+ drugs.',
        ],
      },
    ],
    conclusion:
      'Uncommon peculiar symptoms form the sharpest cutting edge of both case evaluation and repertorial differentiation.',
  },

  rep_modalities_repertorization: {
    title: 'Use of Modalities in Repertorization',
    definition:
      'Modalities are the modifying circumstances—time, weather, temperature, posture, motion, pressure, food, sleep, emotional states, or physiological functions—that aggravate (<) or ameliorate (>) the patient’s complaints.',
    sections: [
      {
        heading: '1. Classification of Modalities',
        bullets: [
          'General Modalities: Affect the patient as a whole (e.g., < at 4–8 PM in Lycopodium; > in open air in Pulsatilla; < damp weather in Dulcamara/Rhus tox.).',
          'Particular Modalities: Affect only a specific organ/symptom (e.g., headache > cold application in Ars. alb.; cough < lying on left side in Phos.).',
          'Time Modalities: Exact periodicity or diurnal rhythm (e.g., 1–3 AM in Ars., 3 AM in Kali carb., 10–11 AM in Natrum mur.).',
        ],
      },
      {
        heading: '2. Role Across Major Repertories',
        bullets: [
          'In BTPB: Section VI (Modalities) holds the highest generalizing rank via the Doctrine of Analogy.',
          'In BBCR: Both General Conditions (end chapter) and Regional Time/Agg./Amel. inside each chapter are used.',
          'In Kent: General modalities belong to Generalities (high rank), while local modalities refine Particular rubrics.',
          'Clinical Rule: Always verify whether a modality is genuinely general or strictly local to prevent prescribing errors.',
        ],
      },
    ],
    conclusion:
      'Clear, spontaneous modalities qualify common pathological complaints into unmistakable individualizing rubrics.',
  },

  rep_analysis_evaluation_symptoms: {
    title: 'Principles of Analysis and Evaluation of Symptoms',
    definition:
      'Analysis is the classification of recorded symptoms into distinct categories (Common vs Uncommon, Mental, Physical General, Particular); Evaluation is assigning relative prescribing priority (hierarchy) to those symptoms before erecting the totality.',
    sections: [
      {
        heading: '1. Principles of Analysis',
        bullets: [
          'Separate Common (Diagnostic/Pathognomonic) symptoms from Uncommon/Characteristic (§153) symptoms.',
          'Group characteristic symptoms into: (a) Mental Generals, (b) Physical Generals, (c) Pathological Generals, and (d) Characteristic Particulars.',
          'Verify completeness of each symptom (Location, Sensation, Modality, Concomitant).',
        ],
      },
      {
        heading: '2. Three Classical Schools of Evaluation',
        table: {
          headers: ['School', 'Priority Order (Highest → Lowest)'],
          rows: [
            ['Kent’s Method', '1. Mental Generals (Will → Understanding → Memory)\n2. Physical Generals (Thermals, Cravings/Aversions, Sleep, Menses, General Modalities)\n3. Characteristic Particulars (rare/qualified local symptoms)\n4. Common symptoms (lowest/omitted)'],
            ['Boenninghausen’s Method', '1. General Modalities (< / >)\n2. Location (Parts & Organs)\n3. Sensation\n4. Concomitants & Mind/Fever'],
            ['Boger’s Method', '1. Causation & Time\n2. Pathological Generals & Tissue Affinities\n3. General & Regional Modalities\n4. Mental/Physical Generals & Concomitants'],
          ],
        },
      },
    ],
    conclusion:
      'Proper analysis filters out diagnostic noise, while sound evaluation guarantees that the most representative symptoms govern remedy selection.',
  },

  rep_general_symptoms_importance: {
    title: 'General Symptoms & Their Importance in Repertorization',
    definition:
      'General symptoms are those that belong to the patient as a whole ("I feel...", "I am...")—comprising Mental Generals, Physical Generals, and Pathological Generals—as opposed to Particular symptoms confined to one organ ("My knee hurts").',
    sections: [
      {
        heading: '1. Types of General Symptoms',
        bullets: [
          'Mental Generals: Emotions/Will (anger, fear, grief, jealousy, weeping), Intellect/Understanding (delusions, fixed ideas), and Memory.',
          'Physical Generals: Thermal state (chilly/hot), desires and aversions, thirst, perspiration, sleep & dreams, menstrual character, general aggravations/ameliorations (time, weather, motion, bathing).',
          'Pathological Generals (Boger): Constitutional tissue tendencies (suppuration, induration, haemorrhagic diathesis, hypertrophy, keloids, dropsy).',
        ],
      },
      {
        heading: '2. Importance in Repertorization',
        bullets: [
          'Highest Prescribing Rank in Kent’s Method: Generals represent the inner individual and the central disturbance of the vital force.',
          'Differentiate Between Closely Similar Remedies: Two patients with identical peptic ulcers receive different medicines based on their mental and thermal generals.',
          'Serve as Eliminating Symptoms: Unmistakable generals narrow hundreds of drugs swiftly to constitutional similimums.',
          'Prevent Local Palliation: Prescribing on generals ensures deep, lasting constitutional cure rather than temporary relief of one organ.',
        ],
      },
    ],
    conclusion:
      'As Dr. Kent taught, a remedy matching all particulars but contradicting the patient’s strong generals will fail to cure.',
  },

  rep_kent_mental_generals: {
    title: 'Kent’s Mental Generals (Will, Understanding & Memory)',
    definition:
      'In Dr. Kent’s evaluation hierarchy, Mental Generals occupy the supreme rank because the mind represents the innermost core of the human individual.',
    sections: [
      {
        heading: 'Three Grades of Mental Generals (Kent)',
        bullets: [
          '1st Grade — Symptoms of the WILL (Affections / Emotions): Highest rank. Loves, hates, fears, anxieties, jealousy, suspicion, anger, irritability, grief, desire/aversion to company, suicidal impulses, consolation < / >.',
          '2nd Grade — Symptoms of UNDERSTANDING (Intellect / Perception): Second rank. Delusions, hallucinations, illusions, delirium, confusion of mind, fixed ideas, mania, religious fanaticism.',
          '3rd Grade — Symptoms of MEMORY: Third rank among mentals. Forgetfulness, absent-mindedness, mistakes in speaking/writing, dullness, difficulty concentrating.',
        ],
      },
    ],
    conclusion:
      'Only spontaneous, clearly expressed, and changed mental states (compared to the patient’s healthy baseline) should be given top repertorial weight.',
  },

  rep_pathological_generals: {
    title: 'Pathological Generals',
    definition:
      'Emphasized chiefly by Dr. C.M. Boger (in BBCR and Synoptic Key), Pathological Generals are structural, tissue-level, or constitutional disease tendencies that affect multiple organs or the entire body rather than a single localized spot.',
    sections: [
      {
        heading: 'Examples & Clinical Value',
        bullets: [
          'Haemorrhagic diathesis (bleeding easily from slight wounds/orifices — Phos., Lach., Crot-h., Ham.).',
          'Suppurative tendency (every small injury suppurates — Hep., Sil., Merc., Graph.).',
          'Induration / Stony hardness of glands & tissues (Con., Calc-f., Carb-an., Sil.).',
          'Ulcerative/necrotic tendency, dropsical/oedematous constitution, recurrent polypi/warts (Thuja, Calc., Nit-ac.), emaciation despite eating well (Iod., Abrot., Nat-m.).',
          'Role in Repertorization: Crucial in advanced chronic, degenerative, or paediatric cases where mental symptoms are scarce; prominently indexed in BBCR ("Sensations & Complaints in General") and Kent’s "Generalities".',
        ],
      },
    ],
    conclusion:
      'Pathological generals anchor the repertorial choice to deep tissue affinities and miasmatic reality.',
  },

  rep_totality_of_symptoms: {
    title: 'Totality of Symptoms (§7, §18)',
    definition:
      'In Aphorism §7 of the Organon, Hahnemann defines the totality of symptoms as the "outwardly reflected picture of the internal essence of the disease"—not a mere arithmetic sum of every trivial complaint, but a logically integrated, characteristic portrait of the sick individual.',
    sections: [
      {
        heading: 'Components & Role in Repertorization',
        bullets: [
          'Qualitative, Not Merely Quantitative: Formed by arranging characteristic mental generals, physical generals, causation, modalities, concomitants, and striking particulars into a coherent whole.',
          'Sole Guide to the Curative Remedy (§18): Removal of the entire totality of symptoms equates to restoration of health.',
          'Repertorial Totality: Usually comprises 5–10 well-evaluated, unmistakable symptoms representing the patient’s unique state, forming the exact input for repertorization.',
        ],
      },
    ],
    conclusion:
      'An accurately erected totality of symptoms is the bridge between bedside case taking and curative prescribing.',
  },

  rep_rubric_definition_types: {
    title: 'Rubric: Definition, Sources, Types, Importance & Relationship',
    definition:
      'Derived from Latin "rubrica" (red ochre, historically used for headings in manuscripts), a Rubric is a concise, standardized heading or phrase in a repertory representing a specific symptom, sensation, location, modality, or clinical condition under which indicated remedies are listed.',
    sections: [
      {
        heading: '1. Sources of Rubrics',
        bullets: [
          'Drug Provings on Healthy Human Beings (Hahnemann’s Materia Medica Pura, Chronic Diseases, Allen’s Encyclopedia).',
          'Verified Clinical Observations & Cures (Hering’s Guiding Symptoms, clinical journals).',
          'Toxicological / Accidental Poisoning Reports.',
          'Pathological & Anatomical Translations of patient language.',
        ],
      },
      {
        heading: '2. Types of Rubrics (with Examples)',
        table: {
          headers: ['Type of Rubric', 'Description', 'Examples (Kent’s Repertory)'],
          rows: [
            ['General Rubric', 'Broad parent heading with many remedies.', 'Mind — FEAR; Head — PAIN; Generalities — FAINTNESS.'],
            ['Sub-Rubric / Particular Rubric', 'Qualified subdivision adding side, time, modality, or location.', 'Head — PAIN — Forehead — morning — waking, on.'],
            ['Cross-Reference Rubric', 'Points to synonymous or related rubrics in the same or another chapter.', 'Mind — ANGER (see Irritability, Rage); Stomach — APPETITE (see Hunger).'],
            ['Pathological / Clinical Rubric', 'Named medical conditions or tissue states.', 'Chest — INFLAMMATION, lungs; Generalities — ANEMIA.'],
            ['Eliminating Rubric', 'High-certainty general rubric used to filter remedies first.', 'Generalities — HEAT, vital, lack of.'],
            ['Single-Remedy / Small Characteristic Rubric', 'Rare peculiar symptom listing 1–5 drugs.', 'Head — PAIN — hammers, as from little (Nat-m., Psor.).'],
          ],
        },
      },
      {
        heading: '3. Importance of Rubrics & Remedy Relationship',
        bullets: [
          'Translates colloquial patient language into searchable repertorial terms.',
          'Enables objective comparison of remedies and reveals subtle differences between related drugs.',
          'Remedy Relationships (Concordance — Complementary, Antidote, Cognate, Inimical, Follow-well) prevent clinical mistakes during second prescriptions and complete partial cures.',
        ],
      },
    ],
    conclusion:
      'Skillful translation of patient narratives into accurate rubrics is the hallmark of an accomplished repertorizer.',
  },

  rep_cross_reference: {
    title: 'Cross-Reference in Various Repertories',
    definition:
      'Cross-references are editorial pointers printed beside rubrics (e.g., "see...", "compare...") directing the physician to synonymous, closely allied, or complementary rubrics within the same chapter or in another chapter.',
    sections: [
      {
        heading: 'Examples & Clinical Utility',
        bullets: [
          'In Kent’s Repertory: Mind — FEAR (compare Anxiety, Frightened easily); Mind — WEEPING (see Sadness); Chest — PALPITATION (compare Anxiety in region of heart).',
          'In BBCR & Synthesis: Extensive cross-references prevent missing the similimum simply because a prover used a synonym (e.g., "Indolence" vs "Laziness" vs "Aversion to work").',
          'Utility: Helps widen overly narrow rubrics, ensures accurate rubric selection, and supports synthesis of rubrics when building a reliable repertorial sheet.',
        ],
      },
    ],
    conclusion:
      'Consulting cross-references prevents artificial narrowing of remedy choices caused by synonym variations in repertory language.',
  },

  rep_synthesis_rubrics: {
    title: 'Synthesis of Rubrics (Combining Rubrics)',
    definition:
      'Synthesis of rubrics (combining or grouping rubrics) is the technique of merging two or more closely related, synonymous, or overlapping small rubrics into a single unified group rubric during repertorization so that no indicated remedy is missed due to fragmented phrasing.',
    sections: [
      {
        heading: 'Clinical Example & Guidelines',
        bullets: [
          'Example 1 (Synonyms): Combining Mind — TIMIDITY + Mind — BASHFUL + Mind — SHYNESS when a patient shows marked shyness.',
          'Example 2 (Small Split Rubrics): Combining Extremities — PAIN, knee, ascending stairs + descending stairs if patient hurts on all stair movement.',
          'Rule of Grading: When combining rubrics, each remedy is counted ONCE at its highest grade among the merged rubrics (never double-counted).',
          'Caution: Combine only genuinely synonymous rubrics—never merge contradictory or unrelated symptoms.',
        ],
      },
    ],
    conclusion:
      'Rubric synthesis compensates for historical fragmentation in classical repertories and is supported natively in modern software like RadarOpus and Hompath.',
  },

  rep_cross_repertorization: {
    title: 'Cross Repertorization',
    definition:
      'Cross repertorization is the advanced clinical practice of repertorizing the same case using two or more different repertories (e.g., Kent’s Repertory AND BBCR/BTPB, or Kent + a Regional Repertory) and comparing/synthesizing their outputs to confirm the true similimum.',
    sections: [
      {
        heading: 'When & Why It Is Used',
        bullets: [
          'Overcomes limitations of any single repertory (e.g., Kent covers strong mental/physical generals while BBCR captures causation, fever concomitants, and pathological generals).',
          'In complex chronic cases with tied top remedies, checking a second repertory often cleanly separates the similimum.',
          'Prevents bias from omissions or misprints in one book.',
          'Modern software facilitates seamless cross-repertorization across Synthesis, Complete, BBCR, Boericke, and Murphy.',
        ],
      },
    ],
    conclusion:
      'Cross repertorization elevates prescribing confidence in difficult chronic and mixed-miasmatic cases.',
  },

  rep_card_repertory: {
    title: 'Mechanically Aided Repertory (Card Repertory): Scope, Limitations & Working Method',
    definition:
      'A Card Repertory is a mechanically aided repertory consisting of a deck of stiff, perforated/punched cards—each card representing one specific rubric—where punched holes correspond to fixed numbered positions of indicated remedies.',
    sections: [
      {
        heading: '1. Notable Card Repertories',
        bullets: [
          'Dr. William Jefferson Guernsey (1888) — First card repertory concept (BTPB on slips).',
          'Dr. C.M. Boger (1928) — General Analysis Card Repertory (324 cards, 140 remedies).',
          'Dr. Jugal Kishore (1959) — Kishore Card Repertory (~10,000 cards, 680 remedies — most exhaustive).',
          'Dr. P. Sankaran & Dr. R.K. Sharma Card Repertories.',
        ],
      },
      {
        heading: '2. Working Method of a Card Repertory',
        bullets: [
          'Step 1: Complete case taking, analysis, evaluation, and erect the totality of 5–8 key rubrics.',
          'Step 2: Pull out the corresponding punched rubric cards from the alphabetically indexed box.',
          'Step 3: Align and superimpose the selected cards neatly against a bright light source (or insert knitting/sorting needles through punched holes).',
          'Step 4: Holes through which light passes straight across ALL stacked cards identify the remedy numbers covering 100% of those rubrics.',
          'Step 5: Decode the matching remedy numbers from the Master Index Card and differentiate the shortlisted remedies in Materia Medica.',
        ],
      },
      {
        heading: '3. Scope & Limitations',
        bullets: [
          'Scope / Advantages: Extremely fast visual elimination; zero arithmetic errors; eliminates hand-writing lengthy charts; allows easy addition of new rubric cards.',
          'Limitations: Limited number of rubrics and remedies compared to full book/digital repertories; usually lacks 3- or 5-grade differentiation on holes (equal weight per punch); bulky storage; risk of losing or misfiling cards; largely superseded today by computer repertories.',
        ],
      },
    ],
    conclusion:
      'Card repertories were the ingenious mechanical precursors to today’s computerized homoeopathic software.',
  },

  rep_computer_repertory: {
    title: 'Computer Repertory / Homoeopathic Softwares',
    definition:
      'Computer repertories are specialized digital software applications containing digitized classical and modern repertories, Materia Medica libraries, and analytical algorithms for rapid, accurate case repertorization and patient record management.',
    sections: [
      {
        heading: '1. Major Homoeopathic Softwares',
        bullets: [
          'RadarOpus (with Synthesis Repertory & Vithoulkas/Herscu expert systems).',
          'MacRepertory & ReferenceWorks (with Complete Repertory).',
          'Hompath Classic / Zomeo (Mind Technologies, India — wide Indian & classical library).',
          'CARA, ISIS Vision, Complete Dynamics.',
        ],
      },
      {
        heading: '2. Advantages & Limitations',
        bullets: [
          'Advantages: Instant keyword & cross-repertory search across Kent, BBCR, BTPB, Boericke, Synthesis, and Murphy; zero calculation errors; instant rubric synthesis, elimination, miasmatic/kingdom filters, and Materia Medica hyperlinking; integrated electronic patient record keeping.',
          'Limitations: High software cost; risk of mechanical "button-pushing" prescribing without studying Materia Medica; over-reliance on huge unverified rubrics ("rubric inflation"); requires reliable power/device and strong foundational knowledge of Organon & Repertory.',
        ],
      },
    ],
    conclusion:
      'Computer repertories multiply speed and reach, yet the physician’s analytical mind remains irreplaceable in selecting valid rubrics and confirming the similimum.',
  },

  rep_advantages_repertory: {
    title: 'Advantages & Clinical Necessity of Sound Repertory Knowledge',
    sections: [
      {
        heading: 'Why Sound Repertory Knowledge Makes a Good Homoeopathic Prescriber',
        bullets: [
          'Human Memory is Finite: Over 3,000 remedies and lakhs of symptoms exist in Materia Medica—no physician can memorize them all accurately.',
          'Eliminates Personal Bias: Prevents repeatedly prescribing only 15–20 favourite polychrests when a rare drug (e.g., Sanicula, Mephitis, Sabal, Ratanhia) is the true similimum.',
          'Example 1 (Rare Rubric): A patient with "urination only while sitting bent backward" instantly leads via Kent’s Bladder/Urethra chapter to Zincum met.—impossible to guess by rote alone.',
          'Example 2 (Complex Chronic Case): A chilly, weeping patient with right-sided migraine < 4–8 PM and craving sweets can be systematically compared across Lycopodium, Sepia, and Pulsatilla.',
          'Improves Case-Taking Quality: Knowing repertory structure prompts the physician to ask exact differentiating modalities and concomitants.',
          'Facilitates Second Prescription: Concordance sections reveal complementary and follow-up remedies scientifically.',
        ],
      },
    ],
    conclusion:
      'Mastery of repertory transforms homoeopathic prescribing from guesswork into a reproducible, scientific art.',
  },

  rep_hmm_greater_than_repertory: {
    title: 'How is Materia Medica Greater Than Repertory?',
    sections: [
      {
        heading: 'Why Materia Medica Holds Supreme Authority Over Repertory',
        bullets: [
          'Source vs Index: Materia Medica is the living original source of full drug portraits; Repertory is merely a condensed index derived from it.',
          'Whole Portrait vs Fragmented Rubrics: Repertory chops a remedy into isolated rubrics, losing its essence, evolution, temperament, and pace; Materia Medica restores the living unity of the drug.',
          'Final Court of Appeal: Repertorization only shortlists 3–5 mathematical candidates—the final prescription MUST be decided by reading Materia Medica to confirm the genuine dynamic similarity.',
          'Repertory Omissions & Errors: A remedy may rank 2nd or 3rd numerically on a chart yet match the patient’s soul completely in Materia Medica.',
          'Clinical Management Context: Materia Medica explains drug relationships, miasmatic depth, tissue pathology, and clinical course far beyond simple rubric grades.',
        ],
      },
    ],
    conclusion:
      'Repertory is a faithful servant, never the master; Materia Medica is always greater because cure depends on matching the whole living image of the drug to the sick individual.',
  },

  rep_diagnosis_utility: {
    title: 'Diagnosis and Its Utility in Repertory',
    sections: [
      {
        heading: 'Role of Clinical / Nosological Diagnosis in Repertorization',
        bullets: [
          'Separates Common from Uncommon Symptoms (§153): Only by knowing the clinical diagnosis (e.g., bronchial asthma or rheumatoid arthritis) can the physician recognize which symptoms are common to the disease (excluded from totality) and which are uncommon/peculiar to the patient (prioritized in repertorization).',
          'Guides Choice of Repertory: Acute surgical/febrile diagnoses point toward BBCR or regional clinical repertories; functional/constitutional diagnoses suit Kent.',
          'Aids Prognosis & Auxiliary Management: Identifies incurable structural pathology (palliation only), infectious isolation needs, or surgical emergencies.',
          'Caution: Never prescribe mechanically on a pathological diagnostic rubric alone without individualizing the patient.',
        ],
      },
    ],
    conclusion:
      'Sound clinical diagnosis sharpens homoeopathic individualization rather than contradicting it.',
  },

  rep_is_repertorization_necessary: {
    title: 'Is Repertorisation Necessary in All Cases?',
    sections: [
      {
        heading: 'When Repertorization is Essential vs Not Strictly Needed',
        bullets: [
          'Not Necessary in Every Single Case: In clear-cut acute emergencies, classical keynote cases (e.g., sudden high fever after dry cold wind with intense fear of death → Aconite; blunt bruise trauma → Arnica), or well-established epidemics with a known Genus Epidemicus, a master prescriber can prescribe directly from Materia Medica.',
          'Essential in Chronic, Complicated & Unclear Cases: Whenever a case presents deep miasmatic layers, confusing mixed symptoms, partial/failed previous prescriptions, or 3–4 competing remedies, formal repertorization is indispensable.',
          'Essential for Students & Continuous Growth: Protects against bias and continually expands one’s active clinical Materia Medica.',
        ],
      },
    ],
    conclusion:
      'Repertorization is not mandatory in unmistakable keynote emergencies, but it is vital in chronic, complex, and non-responsive cases.',
  },

  rep_shortcut_complicated_case: {
    title: 'Is There Any Short-Cut for Finding the Similimum in a Complicated Case?',
    sections: [
      {
        heading: 'Why True Short-Cuts Fail—and Smart Rational Strategies That Work',
        bullets: [
          'No Mechanical Short-Cut Exists: Complicated, heavily drugged, multi-miasmatic chronic cases cannot be solved by rote keynotes or disease-name prescribing; haste leads to suppression or confusion.',
          'Rational Clinical Accelerators (Not Blind Short-Cuts):',
          '• Clear Eliminating Symptom: Using 1–2 indisputable Mental/Physical Generals (Tyler-Weir method) to trim the field safely.',
          '• Miasmatic & Intercurrent Filter: Identifying a blocked case requiring an intercurrent nosode (Psorinum, Medorrhinum, Syphilinum, Tuberculinum) or anti-miasmatic remedy.',
          '• Boger’s Pathological General + Modality Axis (BBCR / Synoptic Key): Focusing on tissue affinity + unmistakable causation + general modality when symptoms are tangled.',
          '• Computerized Cross-Repertorization: Speeds mechanical lookup while still demanding thoughtful symptom evaluation.',
        ],
      },
    ],
    conclusion:
      'In complicated cases, patient, unprejudiced case taking and disciplined evaluation are the fastest true path to the similimum.',
  },

  rep_second_prescription: {
    title: 'Second Prescription (Dr. J.T. Kent)',
    definition:
      'According to Dr. J.T. Kent, the Second Prescription is the prescription made AFTER a first prescription has acted upon the patient. (If the first medicine produced no action at all, the next medicine is merely another first prescription.)',
    sections: [
      {
        heading: 'Seven Types of Second Prescription (Kent’s Lectures)',
        bullets: [
          '1. Repetition of the Same Remedy: When improvement from the first dose completely ceases and the original symptoms begin returning unchanged.',
          '2. Antidoting the First Remedy: When an excessive aggravation or wrong remedy produces severe new medicinal symptoms endangering vitality.',
          '3. Complementary Remedy: When an acute remedy (e.g., Belladonna, Bryonia) has done its work and a deep constitutional partner (Calcarea carb., Natrum mur.) is needed to complete the cure.',
          '4. Cognate / Follow-Well Remedy: When the symptom picture shifts logically to a closely related remedy (guided by BTPB/BBCR Concordance).',
          '5. Change of Plan of Treatment (Anti-miasmatic / Intercurrent): When a deep miasmatic block stalls progress despite well-selected remedies (e.g., Psorinum, Sulphur, Thuja, Tuberculinum).',
          '6. Change of Remedy: When the original portrait was only partially covered and a fresh, clearer totality emerges.',
          '7. Wait and Watch (Placebo / Sac. Lac.): The most important decision whenever steady improvement is still underway.',
        ],
      },
    ],
    conclusion:
      'Accurate record keeping and knowledge of Kent’s 12 Observations and Concordance chapters are vital for making a safe, curative second prescription.',
  },

  // ===================== RUBRICS (KENT & BBCR / BTPB) =====================
  rep_rubric_dictatorial: {
    title: 'Dictatorial — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → DICTATORIAL (also cross-ref: Haughty, Commanding, Imperious).', 'BBCR: Mind → Haughty / Imperious / Commanding.', 'Principal Remedies: Lyc. (3), Plat. (2), Sulph. (2), Aur., Caust., Cham., Ferr., Lach., Verat.'] }],
  },
  rep_rubric_hearing_otorrhoea: {
    title: 'Hearing Impaired from Otorrhoea — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Hearing → IMPAIRED → otorrhoea, from (or after suppressed discharges of ear).', 'BBCR: Hearing → Diminished / Hard of hearing → Agg. discharges, suppressed.', 'Principal Remedies: Hep., Merc., Puls., Sil., Sulph., Calc., Psor.'] }],
  },
  rep_rubric_gallstone_colic: {
    title: 'Gallstone Colic — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Abdomen → PAIN → Liver → colic, gall-stones (also Abdomen → GALL-STONES).', 'BBCR: Hypochondria → Liver → Gall-stones / Colic.', 'Principal Remedies: Berb., Calc., Card-m., Chel., Chin., Chion., Coloc., Lyc., Mag-p., Nat-s., Pod.'] }],
  },
  rep_rubric_sexual_impulse_weak: {
    title: 'Sexual Impulse Weak — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Genitalia–Male → SEXUAL PASSION → diminished / wanting; Genitalia–Female → SEXUAL DESIRE → diminished / wanting.', 'BBCR: Genitalia → Sexual desire, diminished / absent.', 'Principal Remedies: Agn., Calad., Lyc., Ph-ac., Sel., Sep., Sulph., Graph., Nat-m.'] }],
  },
  rep_rubric_analgesia: {
    title: 'Analgesia — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Generalities → PAINLESSNESS of complaints usually painful (also Skin → INSENSIBILITY; Generalities → NUMBNESS, insensibility).', 'BBCR: Sensations & Complaints in General → Insensibility / Painlessness.', 'Principal Remedies: Op. (3), Stram. (3), Hell., Hyos., Lyc., Bapt.'] }],
  },
  rep_rubric_nymphomania: {
    title: 'Excessive Sexual Desire in Women (Nymphomania) — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → NYMPHOMANIA; also Genitalia–Female → SEXUAL DESIRE → increased / insatiable.', 'BBCR: Genitalia → Sexual desire, increased (Nymphomania).', 'Principal Remedies: Plat. (3), Hyos. (3), Canth. (3), Lach., Orig., Phos., Stram., Verat., Zinc.'] }],
  },
  rep_rubric_carbuncle: {
    title: 'Carbuncle — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Skin → ERUPTIONS → carbuncle (also Back → CARBUNCLE; External Throat → CARBUNCLE).', 'BBCR: Skin → Carbuncles (Anthrax).', 'Principal Remedies: Anthraci. (3), Ars. (3), Lach. (3), Sil. (3), Tarent-c. (3), Hep., Carb-v.'] }],
  },
  rep_rubric_chlorosis: {
    title: 'Chlorosis ("Clarasis") — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Generalities → ANEMIA (and Chlorosis under Generalities).', 'BBCR: Sensations & Complaints in General → Anemia / Chlorosis.', 'Principal Remedies: Ferr. (3), Puls. (3), Calc. (3), Chin., Graph., Nat-m., Phos., Sep., Sulph.'] }],
  },
  rep_rubric_emphysema: {
    title: 'Emphysema — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Chest → EMPHYSEMA.', 'BBCR: Chest → Emphysema (and Respiration → Difficult, asthmatic).', 'Principal Remedies: Am-c., Ant-t., Ars., Carb-v., Hep., Lach., Lob., Sulph.'] }],
  },
  rep_rubric_ranula: {
    title: 'Ranula — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mouth → RANULA (and Swelling → under tongue).', 'BBCR: Mouth → Tongue → Swelling under (Ranula).', 'Principal Remedies: Thuja (3), Calc. (2), Merc. (2), Ambr., Mez., Nit-ac., Staph.'] }],
  },
  rep_rubric_rolling_floor: {
    title: 'Rolling on the Floor — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → ROLLING on the floor (also Generalities → ROLLING on the floor, from pain).', 'Principal Remedies: Ars., Bell., Cham., Coloc., Cupr., Op., Plb., Stram., Verat.'] }],
  },
  rep_rubric_lordosis: {
    title: 'Lordosis — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Back → CURVATURE of spine → forward (or lumbar region).', 'BBCR: Back → Spine → Curvature.', 'Principal Remedies: Calc., Calc-p., Phos., Sil., Sulph.'] }],
  },
  rep_rubric_lesbianism: {
    title: 'Lesbianism — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → LOVE → own sex, with (or Genitalia–Female → SEXUAL DESIRE → perverted; also Synthesis: Mind → HOMOSEXUALITY).', 'Principal Remedies: Plat., Lach., Phos., Sulph., Calc-p., Nat-m.'] }],
  },
  rep_rubric_child_grasps_nurse: {
    title: 'Child Grasps the Nurse When Carried ("nerve" = nurse) — Rubric & Chapter',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → CARRIED, desires to be → grasps the nurse / Fear → falling, of, downward motion.', 'Principal Remedies: Borax (3), Gels. (2), Sanic. (2), Stram., Kali-br.'] }],
  },
  rep_rubric_answer_aversion: {
    title: 'Answer, Aversion to — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → ANSWERS → aversion to answer (refuses to answer).', 'BBCR: Mind → Taciturn / Answers, aversion to (refuses).', 'Principal Remedies: Ph-ac. (3), Arn. (2), Bell., Bry., Coloc., Hyos., Nat-m., Puls., Sulph.'] }],
  },
  rep_rubric_indolence: {
    title: 'Indolence — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → INDOLENCE, aversion to work.', 'BBCR: Mind → Indolence (Laziness / Sluggishness).', 'Principal Remedies: Sulph. (3), Chin. (3), Nux-v. (3), Ph-ac. (3), Sep. (3), Carb-v., Lach., Nat-m.'] }],
  },
  rep_rubric_myopia: {
    title: 'Myopia — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Vision → MYOPIA.', 'BBCR: Vision → Near-sightedness (Myopia).', 'Principal Remedies: Phys. (3), Phos. (3), Puls. (3), Agar., Carb-v., Con., Euphr., Nit-ac., Ruta.'] }],
  },
  rep_rubric_murmur: {
    title: 'Murmur (Heart / Speech) — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Chest → MURMURS (cardiac valvular murmurs); also Mind → MUTTERING (for vocal murmuring).', 'BBCR: Chest → Heart → Murmurs / Circulation (and Mind → Muttering).', 'Principal Remedies: Spig., Dig., Cact., Naja, Kalm., Lach., Phos. (cardiac); Hyos., Bapt., Rhus-t. (muttering).'] }],
  },
  rep_rubric_yawning: {
    title: 'Yawning — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Sleep → YAWNING.', 'BBCR: Sleep → Yawning (also Fever → Chill → Concomitants → Yawning).', 'Principal Remedies: Ign. (3), Rhus-t. (3), Nux-v. (3), Ars., Caust., Cina, Kreos., Nat-m., Puls.'] }],
  },
  rep_rubric_bathing_dread: {
    title: 'Bathing, Dread of — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Mind → WASHING → aversion to (also Generalities → BATHING → dread of / aggravates).', 'BBCR: Conditions of Aggravation → Washing / Bathing (and Mind → Aversion to washing).', 'Principal Remedies: Sulph. (3), Ant-c. (3), Clem., Psor., Rhus-t., Sep., Am-c.'] }],
  },
  rep_rubric_bronchial_asthma: {
    title: 'Bronchial Asthma — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Respiration → ASTHMATIC.', 'BBCR: Respiration → Difficult → Asthmatic.', 'Principal Remedies: Ars. (3), Ip. (3), Kali-c. (3), Nat-s. (3), Puls. (3), Samb. (3), Spong. (3), Lob., Blatta.'] }],
  },
  rep_rubric_cardialgia: {
    title: 'Cardialgia — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Stomach → PAIN (cramping / gastralgia — historically termed cardialgia); also Chest → PAIN → Heart.', 'BBCR: Stomach → Pain / Cardialgia (Gastralgia).', 'Principal Remedies: Nux-v., Bism., Ars., Carb-v., Graph., Lyc., Puls.'] }],
  },
  rep_rubric_apoplexy: {
    title: 'Apoplexy — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Generalities → APOPLEXY (also Head → CONGESTION / APOPLEXY).', 'BBCR: Sensations & Complaints in General → Apoplexy (and Sensorium → Apoplexy).', 'Principal Remedies: Arn. (3), Bell. (3), Glon. (3), Lach. (3), Nux-v. (3), Op. (3), Bar-c., Laur.'] }],
  },
  rep_rubric_fatigue_agg: {
    title: 'Fatigue Aggravation — Kent & Boger (BBCR)',
    sections: [{ heading: 'Repertory Location & Key Remedies', bullets: ['Kent’s Repertory: Generalities → EXERTION, physical, aggravates (and WEAKNESS, enervation).', 'BBCR: Conditions of Aggravation → Exertion / Fatigue, from.', 'Principal Remedies: Arn., Ars., Calc., Cocc., Gels., Ph-ac., Pic-ac., Rhus-t., Sep., Stann.'] }],
  },
  rep_rubric_illusion_touch: {
    title: 'Illusion of Touch — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind (also Skin / Generalities).', 'Rubric: Mind → DELUSIONS, imaginations → touched, as if being (or Skin → SENSATION as if touched).', 'Key Remedies: Bell., Canth., Cocc., Kali-c., Lach., Phos., Stram., Thuja.'] }],
  },
  rep_rubric_opposition_herself: {
    title: 'Active Opposition with Herself — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → CONTRARY / CONTRADICTION, disposition to / WILL, two wills, feels as if he had (or Mind → QUARRELSOME / DISCONTENTED with himself).', 'Key Remedies: Anac. (3), Aur., Ign., Sep., Sulph.'] }],
  },
  rep_rubric_paralysis_single_part: {
    title: 'Paralysis of Single Part — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Generalities (and Extremities).', 'Rubric: Generalities → PARALYSIS → one-sided / single parts.', 'Key Remedies: Caust. (3), Plb. (3), Gels., Rhus-t., Dulc., Cocc., Graph.'] }],
  },
  rep_rubric_involuntary_stool_urine: {
    title: 'Involuntary Stool & Urine — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapters: Rectum & Bladder.', 'Rubrics: Rectum → INVOLUNTARY stool → urination, during (or Stool → INVOLUNTARY); Bladder → URINATION → involuntary → stool, during.', 'Key Remedies: Aloe, Ars., Hyos. (3), Mur-ac., Op., Phos., Rhus-t., Sulph., Verat.'] }],
  },
  rep_rubric_rigidity_os: {
    title: 'Rigidity of Os During Labour — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Genitalia–Female.', 'Rubric: Genitalia–Female → RIGIDITY of os (during labor).', 'Key Remedies: Bell. (3), Caul. (3), Cimic. (3), Gels. (3), Cham., Vib.'] }],
  },
  rep_rubric_parotitis: {
    title: 'Parotitis — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Face (and External Throat).', 'Rubric: Face → INFLAMMATION → parotid gland / SWELLING → parotid gland.', 'Key Remedies: Merc. (3), Puls. (3), Rhus-t. (3), Bar-c., Bell., Carb-v., Jabor., Piloc.'] }],
  },
  rep_rubric_prosopalgia: {
    title: 'Prosopalgia (Facial Neuralgia) — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Face.', 'Rubric: Face → PAIN (neuralgic / prosopalgia).', 'Key Remedies: Spig. (3), Mag-p. (3), Verb. (3), Ars., Bell., Chin., Coloc., Mez., Plat., Stann.'] }],
  },
  rep_rubric_sweat_left_side: {
    title: 'Sweat on Left Side — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Perspiration.', 'Rubric: Perspiration → SINGLE PARTS → one-sided → left side.', 'Key Remedies: Bar-c., Chin., Fluor-ac., Phos., Puls., Rhus-t., Stann., Sulph.'] }],
  },
  rep_rubric_disgusted_life: {
    title: 'Disgusted with Life — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → LOATHING → life, of (also Mind → WEARY of life).', 'Key Remedies: Aur. (3), Ars. (3), Lach., Merc., Nat-s., Nit-ac., Nux-v., Sep., Sil., Thuja.'] }],
  },
  rep_rubric_brittle_nails: {
    title: 'Brittle Nails — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Extremities.', 'Rubric: Extremities → BRITTLE finger nails (and toe nails).', 'Key Remedies: Alum., Ambr., Ant-c., Cast-eq., Fl-ac., Graph. (3), Nit-ac., Psor., Sil. (3), Sulph., Thuja.'] }],
  },
  rep_rubric_looks_happy: {
    title: 'Patient Looks Happy — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Face (and Mind).', 'Rubric: Face → EXPRESSION → cheerful / happy; Mind → CHEERFUL, gay, happy.', 'Key Remedies: Coff., Croc., Lach., Nat-c., Phos., Plat., Stann.'] }],
  },
  rep_rubric_nostalgia: {
    title: 'Nostalgia — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → HOMESICKNESS.', 'Key Remedies: Caps. (3), Ph-ac. (3), Ign. (3), Aur., Carb-an., Clem., Hell., Merc., Sil.'] }],
  },
  rep_rubric_dreams_sexual: {
    title: 'Dreams of Sexual Affairs — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Sleep.', 'Rubric: Sleep → DREAMS → amorous.', 'Key Remedies: Nat-m. (3), Ph-ac. (3), Staph. (3), Canth., Chin., Con., Graph., Lach., Nux-v., Phos., Puls., Sep., Sil.'] }],
  },
  rep_rubric_aversion_cigar: {
    title: 'Aversion to Accustomed Cigar — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Generalities (and Stomach).', 'Rubric: Generalities → TOBACCO → aversion to (or Stomach → AVERSION → tobacco, smoking).', 'Key Remedies: Ign. (3), Nux-v. (3), Calc., Calad., Carb-v., Lyc., Plant., Puls., Spig., Tab.'] }],
  },
  rep_rubric_emission_frolicking: {
    title: 'Sexual Emission When Frolicking with a Woman — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Genitalia–Male.', 'Rubric: Genitalia–Male → SEMINAL DISCHARGE → frolicking with women, when.', 'Key Remedies: Con. (3), Ph-ac. (2), Sars. (2), Cob., Nat-m., Sel.'] }],
  },
  rep_rubric_worm_under_skin: {
    title: 'Sensation as if Worm Under the Skin — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Skin (and Extremities).', 'Rubric: Skin → FORMICATION (crawling, as of insects/worms under skin).', 'Key Remedies: Sec. (3), Cocc., Lach., Ph-ac., Plat., Rhus-t., Sulph., Tarent.'] }],
  },
  rep_rubric_play_children: {
    title: 'Disposition to Play in Children — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → PLAYFUL (and Mind → PLAY, desire to, in children; compare Aversion to play).', 'Key Remedies: Aloe, Elaps, Lach., Meny., Seneg., Tarent.'] }],
  },
  rep_rubric_throbbing_forehead_menses: {
    title: 'Throbbing Pain in Forehead During Menses — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Head.', 'Rubric: Head → PULSATING → Forehead → menses, during (also Head → PAIN → Forehead → menses, during).', 'Key Remedies: Bell., Glon., Lach., Nat-m., Puls., Sep., Sulph.'] }],
  },
  rep_rubric_frigidity: {
    title: 'Frigidity — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Genitalia–Female.', 'Rubric: Genitalia–Female → SEXUAL DESIRE → wanting / diminished (and Aversion to coition).', 'Key Remedies: Sep. (3), Nat-m. (3), Graph. (3), Caust., Ferr., Kali-br., Lyc., Onos., Ph-ac.'] }],
  },
  rep_rubric_sleep_mental_exertion: {
    title: 'Sleep from Slightest Mental Exertion — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Sleep.', 'Rubric: Sleep → SLEEPINESS → mental exertion, from (or reading, while).', 'Key Remedies: Ign., Nat-s., Nux-v., Pic-ac., Anac., Aur., Ph-ac., Sil.'] }],
  },
  rep_rubric_spinal_meningitis: {
    title: 'Spinal Meningitis — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Back.', 'Rubric: Back → INFLAMMATION → Cord / Membranes (Spinal meningitis).', 'Key Remedies: Bell. (3), Cic. (3), Hell. (3), Bry., Gels., Hyper., Nux-v., Op., Rhus-t., Verat-v.'] }],
  },
  rep_rubric_dentition_diarrhea: {
    title: 'Dentition Diarrhea — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Rectum.', 'Rubric: Rectum → DIARRHOEA → dentition, during.', 'Key Remedies: Cham. (3), Calc. (3), Pod. (3), Rheum (3), Aeth., Ars., Ferr., Mag-c., Merc., Sil., Sulph.'] }],
  },
  rep_rubric_croup: {
    title: 'Croup — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Larynx and Trachea (and Cough).', 'Rubric: Larynx and Trachea → CROUP (also Cough → CROUPY).', 'Key Remedies: Acon. (3), Hep. (3), Spong. (3), Brom. (3), Iod. (3), Kali-bi. (3), Samb., Phos.'] }],
  },
  rep_rubric_abscess: {
    title: 'Abscess — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Generalities (and Skin / specific organ chapters).', 'Rubric: Generalities → ABSCESSES (also Skin → ABSCESSES).', 'Key Remedies: Hep. (3), Merc. (3), Sil. (3), Bell., Calc-s., Lach., Myrist., Sulph., Tarent-c.'] }],
  },
  rep_rubric_religious_enthusiastic: {
    title: 'Excessive or Mistaken Religious Enthusiastic — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → FANATICISM / RELIGIOUS affections, too occupied with religion.', 'Key Remedies: Ars., Aur., Lach., Puls., Sel., Stram., Sulph. (3), Verat. (3).'] }],
  },
  rep_rubric_nausea_riding_car: {
    title: 'Nausea Due to Riding Car — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Stomach.', 'Rubric: Stomach → NAUSEA → riding in a carriage, or on the cars, while.', 'Key Remedies: Cocc. (3), Petr. (3), Tab. (3), Nux-m., Sep., Ther.'] }],
  },
  rep_rubric_euphoria: {
    title: 'Euphoria — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → EXHILARATION / MIRTH, hilarity, liveliness / ECSTASY.', 'Key Remedies: Cann-i., Coff. (3), Croc., Hyos., Lach., Op., Phos., Stram.'] }],
  },
  rep_rubric_intolerance_sweat: {
    title: 'Intolerance of Sweat — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Perspiration.', 'Rubric: Perspiration → SYMPTOMS, aggravation of, while sweating (also Perspiration → AVERSION to / UNCOVERING during sweat).', 'Key Remedies: Merc. (3), Chin., Ferr., Lyc., Op., Sep., Stram., Sulph.'] }],
  },
  rep_rubric_asphyxia: {
    title: 'Asphyxia — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Respiration.', 'Rubric: Respiration → ASPHYXIA (and Arrested).', 'Key Remedies: Ant-t. (3), Carb-v. (3), Laur. (3), Camph., Op., Arn., Hydroc-ac.'] }],
  },
  rep_bbcr_fly_out_skin: {
    title: 'Fly Out of Her Skin — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Mind (and Sensorium / Sensations in General).', 'Rubric: Mind → Anxiety / Restlessness — feels as if she would jump/fly out of her skin (compare Kent: Mind → JUMPING out of bed / skin).', 'Key Remedies: Ars., Bell., Camph., Cimic., Lil-t., Nux-v., Stram.'] }],
  },
  rep_bbcr_saccharine: {
    title: 'Saccharine (Sweet Urine / Diabetes) — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Urine.', 'Rubric: Urine → Quality → Saccharine (sweet / diabetic).', 'Key Remedies: Ph-ac., Uran-n., Syzyg., Arg-m., Ars., Helon., Lyc., Nat-s., Phos.'] }],
  },
  rep_bbcr_bronchitis: {
    title: 'Bronchitis — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Chest (and Larynx & Trachea / Cough).', 'Rubric: Chest → Bronchial tubes → Inflammation (Bronchitis).', 'Key Remedies: Acon., Ant-t., Ars., Bry., Carb-v., Hep., Ip., Kali-bi., Phos., Puls., Sulph.'] }],
  },
  rep_bbcr_ovaralgia: {
    title: 'Ovaralgia — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Genitalia (Female).', 'Rubric: Genitalia → Ovaries → Pain (Ovaralgia).', 'Key Remedies: Apis (5), Lach. (4), Coloc., Cimic., Lil-t., Pall., Plat., Pod., Sep.'] }],
  },
  rep_bbcr_hemoptysis: {
    title: 'Hemoptysis — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Cough / Expectoration (and Chest).', 'Rubric: Expectoration → Bloody (Haemoptysis) / Chest → Haemorrhage of lungs.', 'Key Remedies: Acal., Acon., Arn., Ferr., Ham., Ip., Mill., Phos. (5), Puls., Sulph.'] }],
  },
  rep_bbcr_tendo_achilles: {
    title: 'Tendo-Achilles — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Lower Extremities.', 'Rubric: Lower Extremities → Tendo-Achilles (Location).', 'Key Remedies: Anac., Berb., Caust., Cimic., Mur-ac., Rhus-t., Ruta, Sep., Zinc.'] }],
  },
  rep_bbcr_pyelitis: {
    title: 'Pyelitis — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Urine / Urinary Organs (Kidneys).', 'Rubric: Kidneys → Inflammation (Nephritis / Pyelitis).', 'Key Remedies: Berb., Canth., Hep., Merc-c., Tereb., Uva.'] }],
  },
  rep_bbcr_chlorosis: {
    title: 'Chlorosis — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Sensations & Complaints in General.', 'Rubric: Sensations & Complaints in General → Chlorosis (Anemia).', 'Key Remedies: Calc., Chin., Ferr., Graph., Nat-m., Phos., Puls., Sep., Sulph.'] }],
  },
  rep_bbcr_tinnitus: {
    title: 'Tinnitus — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Hearing (and Ears).', 'Rubric: Hearing → Noises in ears (Ringing, Roaring, Buzzing / Tinnitus).', 'Key Remedies: Chin. (5), Chin-s. (5), Sal-ac., Kali-i., Graph., Lyc., Nat-s., Puls., Sulph.'] }],
  },
  rep_bbcr_cyanosis: {
    title: 'Cyanosis — BBCR',
    sections: [{ heading: 'Chapter & Rubric in BBCR', bullets: ['Chapter: Skin (and Sensations & Complaints in General / Circulation).', 'Rubric: Skin → Discoloration → Blue (Cyanosis); Circulation → Cyanosis.', 'Key Remedies: Carb-v. (5), Dig. (4), Lach. (4), Laur. (4), Ars., Camph., Cupr., Op., Verat.'] }],
  },
  rep_rubric_vomiting_diarrhea: {
    title: 'Vomiting During Diarrhea — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Stomach (and Rectum).', 'Rubric: Stomach → VOMITING → diarrhoea, during.', 'Key Remedies: Ars. (3), Verat. (3), Ant-t., Cupr., Ip., Iris, Jatroph., Pod.'] }],
  },
  rep_rubric_lock_jaw: {
    title: 'Lock Jaw (Trismus) — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Face (and Mouth).', 'Rubric: Face → LOCKJAW (Trismus).', 'Key Remedies: Cic. (3), Hyper. (3), Nux-v. (3), Strych. (3), Bell., Cupr., Ign., Laur., Oena., Passi.'] }],
  },
  rep_rubric_frequent_urging_stool: {
    title: 'Frequent Urging to Stool — Kent’s & BBCR',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Kent’s Repertory: Rectum → URGING, desire → frequent.', 'BBCR: Stool → Urging, frequent (Tenesmus).', 'Key Remedies: Merc. (3), Merc-c. (3), Nux-v. (3), Aloe, Ars., Caps., Lil-t., Sulph.'] }],
  },
  rep_rubric_addisons_disease: {
    title: 'Addison’s Disease — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Skin (and Generalities).', 'Rubric: Skin → DISCOLORATION → brown / bronze (Addison’s disease); Generalities → ADDISON’S disease (in Synthesis/Complete).', 'Key Remedies: Arg-n., Ars., Calc., Iod., Nat-m., Nit-ac., Phos., Sec., Sep., Sulph.'] }],
  },
  rep_rubric_photophobia: {
    title: 'Cannot Tolerate Light (Photophobia) — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Eye.', 'Rubric: Eye → PHOTOPHOBIA.', 'Key Remedies: Bell. (3), Con. (3), Euphr. (3), Graph. (3), Merc. (3), Nat-s., Rhus-t., Sulph.'] }],
  },
  rep_rubric_sudden_nervousness: {
    title: 'Sudden Nervousness — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → ANXIETY → sudden / RESTLESSNESS, nervousness → sudden (also Mind → FRIGHTENED easily).', 'Key Remedies: Acon. (3), Arg-n., Ars., Bell., Calc., Ign., Lyc., Phos.'] }],
  },
  rep_rubric_legs_wooden: {
    title: 'Sensation as if Legs are Wooden — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Extremities.', 'Rubric: Extremities → WOODEN sensation → Lower limbs / Legs.', 'Key Remedies: Alum., Arg-n., Ars., Kali-n., Nit-ac., Plb., Rhus-t., Thuja (3).'] }],
  },
  rep_rubric_bleeding_umbilicus: {
    title: 'Bleeding from Umbilicus — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Abdomen.', 'Rubric: Abdomen → BLEEDING from umbilicus (newborn/adults).', 'Key Remedies: Abrot. (3), Calc-p. (2), Crot-h., Lach., Phos.'] }],
  },
  rep_rubric_dreams_suffocation: {
    title: 'Dreams of Suffocation — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Sleep.', 'Rubric: Sleep → DREAMS → suffocation (nightmare).', 'Key Remedies: Ars., Lach., Phos., Spong., Sulph.'] }],
  },
  rep_rubric_headache_stooping: {
    title: 'Headache, Stooping, From — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Head.', 'Rubric: Head → PAIN → stooping, from.', 'Key Remedies: Bell. (3), Bry. (3), Glon. (3), Puls. (3), Spig. (3), Sulph. (3), Calc., Lach., Sep.'] }],
  },
  rep_rubric_name_cannot_pronounce: {
    title: 'Name Cannot Pronounce — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Mind (and Mouth — Speech).', 'Rubric: Mind → FORGETFUL → names, of (and Mind → MISTAKES → speaking, words, misplacing; Mouth → SPEECH → difficult).', 'Key Remedies: Anac., Bar-c., Guai., Lyc. (3), Med. (3), Sulph. (3).'] }],
  },
  rep_rubric_toothache_washerwomen: {
    title: 'Toothache, Washer Women — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Teeth.', 'Rubric: Teeth → PAIN → washerwomen (and damp, wet weather / working in water).', 'Key Remedies: Phos. (3), Calc., Dulc., Puls., Rhus-t., Sep.'] }],
  },
  rep_rubric_pleuro_pneumonia: {
    title: 'Pleuro-Pneumonia — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Chest.', 'Rubric: Chest → INFLAMMATION → Lungs → pleuro-pneumonia (also Chest → INFLAMMATION → Pleura).', 'Key Remedies: Bry. (3), Phos. (3), Kali-c. (3), Acon., Ant-t., Chel., Lyc., Squil., Sulph.'] }],
  },
  rep_dual_cyanosis: {
    title: 'Cyanosis — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Generalities → CYANOSIS (also Skin → DISCOLORATION → bluish; Face → DISCOLORATION → bluish).', 'BBCR: Skin → Discoloration → Blue (Cyanosis) & Circulation → Cyanosis.', 'Key Remedies: Carb-v., Dig., Lach., Laur., Camph., Cupr., Verat.'] }],
  },
  rep_dual_bronchitis: {
    title: 'Bronchitis — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Chest → INFLAMMATION → Bronchial tubes.', 'BBCR: Chest → Bronchial tubes → Inflammation (Bronchitis).', 'Key Remedies: Ant-t., Ars., Bry., Hep., Ip., Kali-bi., Phos., Puls., Sulph.'] }],
  },
  rep_dual_profuse_menses: {
    title: 'Profuse Menses — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Genitalia–Female → MENSES → copious (profuse).', 'BBCR: Menstruation → Profuse (Copious).', 'Key Remedies: Bell., Calc., Chin., Ferr., Ip., Mill., Phos., Plat., Sabin., Sec., Tril., Ust.'] }],
  },
  rep_dual_cannot_tolerate_alcohol: {
    title: 'Cannot Tolerate Alcohol — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Generalities → WINE / LIQUORS, alcoholic, aggravates (and Stomach → AVERSION → alcoholic drinks).', 'BBCR: Conditions of Aggravation → Alcoholic drinks / Spirituous liquors, from.', 'Key Remedies: Lach., Nux-v., Op., Ran-b., Rhod., Sel., Sulph., Zinc. (3).'] }],
  },
  rep_dual_riding_car: {
    title: 'Dislike Riding in a Car — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Generalities → RIDING in a carriage / cars → aggravates (and Stomach → NAUSEA → riding in a carriage).', 'BBCR: Conditions of Aggravation → Riding in a carriage / cars.', 'Key Remedies: Cocc. (3), Petr. (3), Sep., Tab., Ther., Bor., Sanic.'] }],
  },
  rep_dual_refuses_medicine: {
    title: 'Refuses to Take Medicine — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Mind → REFUSES to take medicine.', 'BBCR: Mind → Obstinate / Refuses medicine.', 'Key Remedies: Bell., Hyos., Lach., Stram., Verat., Arn., Cham.'] }],
  },
  rep_dual_craving_sweet: {
    title: 'Craving for Sweet — Kent & BBCR Chapters + Rubrics',
    sections: [{ heading: 'Dual Repertory Conversion', bullets: ['Kent’s Repertory: Stomach → DESIRES → sweets (Note: in Stomach, not Generalities!).', 'BBCR: Appetite → Desires → Sweets.', 'Key Remedies: Arg-n. (3), Chin. (3), Lyc. (3), Sulph. (3), Calc., Kali-c., Med., Sabad.'] }],
  },
  rep_rubric_alcohol_menses_before: {
    title: 'Craving for Alcohol, Menses Before — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Stomach.', 'Rubric: Stomach → DESIRES → alcoholic drinks → menses, before.', 'Key Remedy: Sel. (and Lach., Sulph.).'] }],
  },
  rep_rubric_faintness_crowded_room: {
    title: 'Faintness, Crowded Room in — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Generalities.', 'Rubric: Generalities → FAINTNESS → crowded room, in.', 'Key Remedies: Ign. (3), Nat-m. (3), Puls. (3), Ars., Carb-v., Lach., Plb., Sulph.'] }],
  },
  rep_rubric_inflammation_cervical_glands: {
    title: 'Inflammation, Cervical Glands — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: External Throat.', 'Rubric: External Throat → INFLAMMATION → Glands (cervical).', 'Key Remedies: Bar-c., Bell., Calc., Hep., Merc., Rhus-t., Sil., Sulph.'] }],
  },
  rep_rubric_shocks_epilepsy_before: {
    title: 'Shocks, Electric-Like, Epilepsy Before — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Generalities.', 'Rubric: Generalities → SHOCKS → electric-like → epilepsy, before.', 'Key Remedies: Agar., Cic., Cupr., Nux-v., Stram., Visc.'] }],
  },
  rep_rubric_torticollis: {
    title: 'Torticollis — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Back (also External Throat).', 'Rubric: Back → TORTICOLLIS (Cervical region → Drawn to one side / Stiffness).', 'Key Remedies: Bell., Bry., Cimic., Lachn. (3), Lyc., Nux-v., Rhus-t.'] }],
  },
  rep_rubric_palpitation_seeing_woman: {
    title: 'Palpitation, Heart, on Seeing a Woman — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Chest.', 'Rubric: Chest → PALPITATION heart → woman, on seeing a (or sexual excitement).', 'Key Remedies: Ph-ac., Staph., Con., Dig.'] }],
  },
  rep_rubric_coldness_up_down_back: {
    title: 'Coldness, Up and Down the Back — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Back.', 'Rubric: Back → COLDNESS → extending up and down the back.', 'Key Remedies: Gels. (3), Eup-per. (3), Caps., Dulc., Lach., Puls., Strych.'] }],
  },
  rep_rubric_nodules_scrotum: {
    title: 'Nodules, Hard, Brown on Scrotum — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Genitalia–Male.', 'Rubric: Genitalia–Male → NODULES → Scrotum → hard, brown.', 'Key Remedy: Aur., Calc., Graph., Nit-ac., Sil., Thuja.'] }],
  },
  rep_rubric_boils_near_anus: {
    title: 'Boils, Near Anus — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Rectum.', 'Rubric: Rectum → ABSCESS (and ERUPTIONS → boils, around anus).', 'Key Remedies: Calc-s., Caust., Hep., Merc., Paeon., Sil. (3), Sulph.'] }],
  },
  rep_rubric_violent_from_pain: {
    title: 'Violent from Pain — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Mind.', 'Rubric: Mind → VIOLENT, vehement → pain, from (also Mind → ANGER → pain, from).', 'Key Remedies: Cham. (3), Hep. (3), Aur., Coff., Coloc., Nux-v.'] }],
  },
  rep_rubric_relaxation_pylorus: {
    title: 'Relaxation of Pylorus — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Stomach.', 'Rubric: Stomach → RELAXATION → Pylorus (or Pylorus → relaxation).', 'Key Remedies: Crot-t., Phos., Verat.'] }],
  },
  rep_rubric_dragons: {
    title: 'Dragons — Kent’s Repertory',
    sections: [{ heading: 'Section & Rubric', bullets: ['Section: Mind (and Sleep — Dreams).', 'Rubric: Mind → DELUSIONS → dragons (and Sleep → DREAMS → dragons/monsters).', 'Key Remedy: Op. (and Bell., Stram.).'] }],
  },
  rep_rubric_appendicitis: {
    title: 'Appendicitis — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Abdomen.', 'Rubric: Abdomen → INFLAMMATION → Appendicitis (Ileo-caecal region).', 'Key Remedies: Bell. (3), Bry. (3), Iris-t. (3), Lach. (3), Merc-c., Plb., Rhus-t., Sulph.'] }],
  },
  rep_rubric_flushes_heat_angry: {
    title: 'Flushes of Heat After Getting Angry — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Generalities (and Face).', 'Rubric: Generalities → HEAT → flushes of → anger, after (and Face → HEAT → flushes → anger, after).', 'Key Remedies: Cham., Ign., Lach., Lyc., Nux-v., Sep., Staph., Sulph.'] }],
  },
  rep_rubric_asphyxia_neonatorum: {
    title: 'Asphyxia Neonatorum — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Respiration.', 'Rubric: Respiration → ASPHYXIA → newborn infants (children).', 'Key Remedies: Ant-t. (3), Camph., Carb-v., Laur. (3), Op.'] }],
  },
  rep_rubric_sciatica_numbness: {
    title: 'Sciatica with Numbness — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Extremities.', 'Rubric: Extremities → PAIN → Lower limbs → sciatica → numbness, with.', 'Key Remedies: Gnaph. (3), Coloc. (2), Rhus-t. (2), Cham., Nux-v., Plb.'] }],
  },
  rep_rubric_workaholic: {
    title: 'Workaholic — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Mind.', 'Rubric: Mind → INDUSTRIOUS, mania for work (also Mind → BUSY / OCCUPATION ameliorates).', 'Key Remedies: Aur., Ign., Kali-c., Lach., Nux-v., Sep. (3), Sulph., Tarent.'] }],
  },
  rep_bbcr_sea_sickness: {
    title: 'Sea Sickness — BTPB / BBCR',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['BTPB: Section VI — Aggravation → Sailing / Riding on water (and Stomach → Nausea/Vomiting).', 'BBCR: Conditions of Aggravation → Riding on water / Sailing (and Nausea & Vomiting → Sea-sickness).', 'Key Remedies: Cocc. (5), Petr. (4), Tab. (4), Apomorph., Bor., Colch., Nux-v., Ther.'] }],
  },
  rep_bbcr_vaccination_prophylactic: {
    title: 'Vaccination Prophylactic / Bad Effects — BTPB / BBCR',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['BTPB / BBCR: Conditions of Aggravation → Vaccination, after (and Sensations & Complaints in General → Vaccination, bad effects of).', 'Key Remedies: Thuja (5), Sil. (5), Maland., Sulph., Variol.'] }],
  },
  rep_bbcr_aversion_others: {
    title: 'Aversion to Others (Company) — BTPB / BBCR',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['BTPB: Section I — Mind → Company, aversion to (Solitude, desire for).', 'BBCR: Mind → Company, aversion to / Solitude, loves.', 'Key Remedies: Nat-m. (5), Ign., Lyc., Nux-v., Sep., Cham., Cic., Gels.'] }],
  },
  rep_bbcr_anemia: {
    title: 'Anemia — BTPB / BBCR',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['BTPB: Section III — Sensations & Complaints → Blood, deficiency of (Anemia).', 'BBCR: Sensations & Complaints in General → Anemia / Blood, lack of.', 'Key Remedies: Chin. (5), Ferr. (5), Ars., Calc., Nat-m., Phos., Puls., Sulph.'] }],
  },
  rep_bbcr_remedies_children: {
    title: 'Remedies for Children — BTPB / BBCR',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['BBCR: Sensations & Complaints in General → Children (and Conditions of Aggravation → Children / Infants).', 'Key Remedies: Acon., Bell., Bor., Calc., Cham. (5), Cina (5), Ign., Ipec., Lyc., Merc., Rheum, Sil., Sulph.'] }],
  },
  rep_rubric_faintness: {
    title: 'Faintness — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Generalities.', 'Rubric: Generalities → FAINTNESS, fainting.', 'Key Remedies: Ars., Carb-v., Chin., Ign., Lach., Mosch., Nux-m., Nux-v., Puls., Sep., Verat.'] }],
  },
  rep_rubric_remorse: {
    title: 'Remorse — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Mind.', 'Rubric: Mind → REMORSE (compare Anxiety of conscience).', 'Key Remedies: Aur., Chel., Coff., Dig., Hyos., Ign., Nat-m., Puls., Sulph.'] }],
  },
  rep_rubric_formication: {
    title: 'Formication — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Skin (also Generalities, Back, Extremities).', 'Rubric: Skin → FORMICATION.', 'Key Remedies: Acon., Agar., Ph-ac., Plat., Rhus-t., Sec. (3), Sulph.'] }],
  },
  rep_rubric_loquacity: {
    title: 'Loquacity — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Rubric', bullets: ['Chapter: Mind.', 'Rubric: Mind → LOQUACITY.', 'Key Remedies: Lach. (3), Hyos. (3), Stram. (3), Cimic., Paris, Pod., Stann., Verat.'] }],
  },
  rep_rubric_urine_coughing: {
    title: 'Urine Escapes Out While Coughing — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Bladder.', 'Rubric: Bladder → URINATION → involuntary → coughing, during.', 'Key Remedies: Caust. (3), Puls. (3), Nat-m. (3), Phos. (3), Squil. (3), Zinc., Caps., Rumx., Sep.'] }],
  },
  rep_rubric_perspiration_except_face: {
    title: 'Perspiration of Whole Body Except Face — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Perspiration.', 'Rubric: Perspiration → SINGLE PARTS → everywhere except the face (compare: Perspiration → HEAD, except).', 'Key Remedies: Sec., Rhus-t. (everywhere except head), Samb.'] }],
  },
  rep_rubric_wants_religious_feeling: {
    title: 'Wants of Religious Feeling — Kent’s Repertory',
    sections: [{ heading: 'Chapter & Repertorial Language', bullets: ['Chapter: Mind.', 'Rubric: Mind → RELIGIOUS affections → want of religious feeling.', 'Key Remedies: Anac. (3), Coloc. (2), Croc. (2).'] }],
  },
};
