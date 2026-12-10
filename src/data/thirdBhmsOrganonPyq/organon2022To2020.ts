import type { ThirdBhmsOrganonPyqQuestion } from './types';
import {
  ANS_DRUG_PROVING,
  ANS_INTERMITTENT_AND_ALTERNATING,
  ANS_KENTS_TWELVE_OBSERVATIONS,
  ANS_MENTAL_DISEASES_HAHNEMANN,
  ANS_PROPHYLAXIS,
  ANS_SECOND_PRESCRIPTION_KENT,
  ANS_SUSCEPTIBILITY_AND_POSOLOGY,
  SN_CONSTITUTION,
  SN_IDIOSYNCRASY,
  SN_INDISPOSITION,
  SN_LOGIC_SHORT,
  SN_TOTALITY_OF_SYMPTOMS,
} from './coreAnswers';

export const ORGANON_2022_TO_2020: ThirdBhmsOrganonPyqQuestion[] = [
  // =========================================================================
  // 2022 — Code P-534 | Main & Supple. Exam, June 2022 (Held in May-2023)
  // =========================================================================
  {
    id: 'org-2022-q1',
    year: 2022,
    paperKey: '2022-P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    paperCode: 'P-534',
    questionNumber: 'Q. I',
    questionOrder: 1,
    marks: '20',
    topicId: 'susceptibility-idiosyncrasy',
    topicName: 'Susceptibility, Idiosyncrasy & Constitution',
    question: 'What is susceptibility? Explain its relation with posology.',
    keywords: ['Susceptibility', 'Posology', 'Stuart Close', 'Potency Selection', '§31–§33', '§246–§248'],
    answer: ANS_SUSCEPTIBILITY_AND_POSOLOGY,
  },
  {
    id: 'org-2022-q2',
    year: 2022,
    paperKey: '2022-P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    paperCode: 'P-534',
    questionNumber: 'Q. II',
    questionOrder: 2,
    marks: '20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'Explain how Homoeopathy is Art and Science.',
    keywords: ['Homoeopathy as Science', 'Homoeopathy as Art', 'Law of Similars', 'Individualization', 'Stuart Close', '§1–§3'],
    answer: {
      definitionAndIntro:
        '**Science** is systematized, verifiable knowledge governed by universal natural laws, whereas **Art** is the skilled, creative practical application of scientific principles to achieve a desired human end. **Homoeopathy is uniquely both a pure Science and a refined Healing Art**—a synthesis emphasized by **Hahnemann** (*Organon* §1–§3), **Dr. Stuart Close**, and **Dr. H. A. Roberts** (*The Principles and Art of Cure by Homoeopathy*).',
      detailedExplanation: [
        {
          heading: '1. Homoeopathy as a Science (Fixed Natural Laws & Methodology)',
          bullets: [
            '**Founded on Fixed Natural Laws**: Governed by reproducible laws—the **Law of Similars** (*Similia Similibus Curentur*, **§26**), **Law of Simplex** (**§272–§274**), **Law of Minimum Dose** (**§275–§281**), **Doctrine of Drug Dynamization** (**§269–§271**), **Theory of Chronic Miasms** (**§78–§81**), and **Hering’s Law of Direction of Cure**.',
            '**Inductive Experimental Method**: Built upon **systematic Drug Proving on healthy human beings** (**§105–§145**) rather than speculation—following Francis Bacon’s scientific method.',
            '**Exact Observation & Reproducibility (§6)**: Requires unprejudiced observation, faithful record keeping (**§104**), and reproducible verification across provers and clinicians.',
            '**Systematic Classification & Auxiliary Sciences**: Integrates anatomy, physiology, pathology, clinical diagnosis, miasmatic classification (**§72–§81**), and repertorial mathematics.',
          ],
        },
        {
          heading: '2. Homoeopathy as an Art (Individualized Bedside Application)',
          bullets: [
            '**Art of Case Taking (§83–§104)**: Demands psychological tact, empathy, patience, freedom from prejudice, and deep knowledge of human nature (**§98**) to draw an authentic portrait of the patient—much like a master portrait artist.',
            '**Art of Symptom Evaluation & Individualization (§153)**: Discerning the subtle **PQRS characteristics** and mental nuances that distinguish one patient from another requires refined clinical judgement.',
            '**Art of Posology & Case Management (§245–§248)**: Selecting the exact **potency, dose, repetition, and timing** according to individual susceptibility, and knowing when to **wait with placebo** rather than interfere.',
            '**Art of Interpreting Vital Reaction & Second Prescribing**: Applying **Kent’s Twelve Observations** and humane psychiatric care (**§228–§230**) with wisdom and compassion.',
          ],
        },
      ],
      tables: [
        {
          caption: 'Synthesis of Homoeopathy as Both Science and Art',
          headers: ['Dimension', 'As a Science (Knowledge & Laws)', 'As an Art (Clinical Skill & Judgement)'],
          rows: [
            ['**Foundation**', 'Universal **Law of Similars (§26)**, Miasms, Drug Dynamization', 'Empathetic, individualized bedside application (**§3**)'],
            ['**Investigation**', 'Standardized **Drug Proving (§105–§145)** & *Materia Medica Pura*', 'Tactful **Case Taking (§83–§98)** & observing unspoken cues'],
            ['**Prescribing**', 'Repertorization & mathematical matching of totality', 'Discerning the **genius of the patient** & selecting exact potency'],
            ['**Follow-up**', 'Objective verification via **Hering’s Law**', 'Patience to **wait & watch (§245)** and master the **Second Prescription**'],
          ],
        },
      ],
      principlesAndConcepts: [
        '**Science without Art** becomes rigid, mechanical, routine prescribing that fails at the bedside.',
        '**Art without Science** degenerates into guesswork, empiricism, and inconsistency.',
        'Hahnemann captured both in **§3**: *"knowledge of disease and medicines"* (**Science**) combined with *"applying what is curative to what is diseased—choice of remedy, exact dose, and proper repetition"* (**Art**).',
      ],
      relevantAphorisms: [
        { aphorism: '§1–§2', theme: 'Mission & Ideal Cure', essence: 'Restoring health rapidly, gently, and permanently on easily comprehensible principles unites scientific law with healing art.' },
        { aphorism: '§3', theme: 'Requisites of a True Practitioner', essence: 'Combines scientific knowledge (disease & medicines) with practical clinical artistry (adaptation, dose, repetition, obstacle removal).' },
        { aphorism: '§26 & §108', theme: 'Scientific Law & Experiment', essence: 'Establishes the immutable natural law and experimental basis of Homoeopathy.' },
        { aphorism: '§83 & §98', theme: 'Art of Case Taking', essence: 'Calls for unprejudiced observation, tact, discretion, and knowledge of human nature.' },
      ],
      examplesAndClinicalSignificance: [
        'Two physicians may use the same repertory (**Science**), yet the master clinician who senses a patient’s unspoken grief (*Ignatia* / *Natrum mur.*) and selects the right potency at the right interval (**Art**) achieves a rapid, gentle cure.',
      ],
      conclusion:
        'Homoeopathy stands as a **harmonious union of exact Science and compassionate Art**: its laws are immutable and experimental, while its clinical application is deeply creative, humane, and individualized.',
    },
  },
  {
    id: 'org-2022-q3',
    year: 2022,
    paperKey: '2022-P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    paperCode: 'P-534',
    questionNumber: 'Q. III',
    questionOrder: 3,
    marks: '20',
    topicId: 'case-taking-evaluation',
    topicName: 'Case Taking, Evaluation & Prophylaxis',
    question: 'What do you mean by Prophylaxis? Describe Homoeopathic prophylaxis in detail.',
    keywords: ['Prophylaxis', 'Homoeoprophylaxis', 'Genus Epidemicus', 'Belladonna', '§4', '§73 Footnote', '§100–§102'],
    answer: ANS_PROPHYLAXIS,
  },
  {
    id: 'org-2022-q4',
    year: 2022,
    paperKey: '2022-P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    paperCode: 'P-534',
    questionNumber: 'Q. IV',
    questionOrder: 4,
    marks: '20',
    topicId: 'history-diet-accessory',
    topicName: 'History, Diet & Accessory Therapeutics',
    question: 'Write in detail History of medicine in India.',
    keywords: ['History of Medicine in India', 'Ayurveda', 'Charaka', 'Sushruta', 'Unani', 'Siddha', 'Homoeopathy in India', 'Honigberger', 'Mahendra Lal Sircar'],
    answer: {
      definitionAndIntro:
        'The **History of Medicine in India** spans over **5,000 years**—from prehistoric Indus Valley sanitation and the sacred **Vedic healing traditions** through the golden classical era of **Ayurveda** (*Charaka*, *Sushruta*, *Vagbhata*), medieval **Siddha and Unani** synthesis, colonial introduction of **modern Western medicine**, and the remarkable rise of **Homoeopathy** to today’s integrated **AYUSH** healthcare framework.',
      detailedExplanation: [
        {
          heading: '1. Indus Valley Civilization (c. 3300–1300 BCE)',
          bullets: [
            'Remarkable **preventive medicine and public sanitation**: covered underground drainage, Great Bath at Mohenjo-daro, brick-lined wells, planned ventilation, and granaries.',
            'Archaeological evidence of medicinal minerals (*Shilajit*), herbs, and primitive trephination/dental drilling (Mehrgarh).',
          ],
        },
        {
          heading: '2. Vedic Period (c. 1500–600 BCE)',
          bullets: [
            '**Rigveda** mentions medicinal plants (*Oshadhi Sukta*) and divine healers (*Ashwini Kumaras*).',
            '**Atharvaveda** is the primary Vedic source of medicine (root of **Ayurveda** as its *Upaveda*), describing anatomy, fevers (*Takman*), herbs, surgical charms, and hygiene.',
          ],
        },
        {
          heading: '3. Classical / Golden Age of Ayurveda (c. 600 BCE – 600 CE)',
          bullets: [
            '**Atreya Punarvasu** (School of Physicians, Taxila) and **Divodasa Dhanvantari** (School of Surgeons, Kashi).',
            '**Charaka Samhita** (Medicine): Formulated *Tridosha* theory (*Vata, Pitta, Kapha*), *Ashtanga Ayurveda*, ethical code of the physician, diagnosis, and therapeutics.',
            '**Sushruta Samhita** (Surgery): **Sushruta**—revered as the **Father of Surgery & Plastic Surgery**—described over **120 surgical instruments**, **300 surgical procedures**, **rhinoplasty (pedicle flap)**, cataract couching, lithotomy, and systematic human dissection.',
            '**Vagbhata** (*Ashtanga Hridaya* & *Ashtanga Sangraha*) unified medicine and surgery; **Jivaka** (Buddha’s physician) advanced clinical pediatrics and neurosurgery; **Emperor Ashoka** built the world’s earliest public hospitals for humans and animals.',
          ],
        },
        {
          heading: '4. Siddha, Unani & Medieval Period (c. 600 – 1700 CE)',
          bullets: [
            '**Siddha Medicine**: Flourished in South India (Agastya and 18 Siddhars) focusing on mineral/herbo-mineral alchemy (*Rasa Shastra*) and longevity.',
            '**Unani-Tibb**: Introduced into India during the medieval era via Persian/Arab scholars (*Avicenna’s Canon*), blended richly with Indian materia medica under Mughal patronage (*Hakim Ajmal Khan* later modernized it).',
            '**Madhava Nidana** (pathology/diagnosis) and **Bhavaprakasha** (materia medica) enriched Indian clinical literature.',
          ],
        },
        {
          heading: '5. Colonial Era, Modern Medicine & Arrival of Homoeopathy in India (1700 – 1947)',
          bullets: [
            '**Western Medicine**: East India Company established Indian Medical Service (IMS) and early medical colleges — **Calcutta Medical College (1835)** and **Madras Medical College (1835)**.',
            '**Introduction of Homoeopathy in India**:\n- **1810**: German missionaries in Bengal distributed homoeopathic remedies.\n- **1839**: **Dr. John Martin Honigberger** (a pupil of Hahnemann) successfully treated **Maharaja Ranjit Singh** of Lahore for vocal cord paralysis and oedema—the landmark milestone of Homoeopathy in India.\n- **Babu Rajendralal Dutta** (Bengal) popularized Homoeopathy and famously converted **Dr. Mahendra Lal Sircar (1867)**—the first Indian MD of Calcutta Medical College and founder of the *Calcutta Journal of Medicine* & *IACS*—into India’s foremost scientific pioneer of Homoeopathy.\n- **1881**: **Calcutta Homoeopathic Medical College** (founded by Dr. Pratap Chandra Majumdar & Dr. B. N. Banerjee) became India’s first homoeopathic medical institution.',
          ],
        },
        {
          heading: '6. Post-Independence & Modern Integrated Era (1947 – Present)',
          bullets: [
            '**Bhore Committee (1946)** & **Dave Committee (1955)** guided national public health and formal recognition of Indian systems and Homoeopathy.',
            '**Statutory Regulation of Homoeopathy**: **Homoeopathy Central Council (HCC) Act, 1973** created the **CCH**; **CCRH (1978)** and **NIH, Kolkata (1975)** advanced research and education; **Ministry of AYUSH (2014)** elevated traditional systems.',
            '**NCH Act, 2020**: Replaced CCH with the **National Commission for Homoeopathy (NCH)**, introducing the **Competency-Based Dynamic Curriculum (CBDC)** for BHMS across India.',
          ],
        },
      ],
      tables: [
        {
          caption: 'Key Milestones in the History of Medicine in India',
          headers: ['Era', 'Landmark Figures / Texts', 'Major Contribution'],
          rows: [
            ['**Vedic & Classical**', 'Atharvaveda, **Charaka**, **Sushruta**, Vagbhata', 'Tridosha medicine, rhinoplasty, 120+ surgical instruments, public hospitals'],
            ['**Medieval Synthesis**', 'Siddhars, Unani Hakims, Madhava', 'Herbo-mineral therapeutics, Unani-Tibb, systematic nosology'],
            ['**19th Century**', '**Dr. J. M. Honigberger (1839)**, **Rajendralal Dutta**, **Dr. M. L. Sircar (1867)**', 'Introduction, royal patronage & scientific institutionalization of Homoeopathy'],
            ['**Modern India**', 'HCC Act 1973, CCRH 1978, **Ministry of AYUSH 2014**, **NCH Act 2020**', 'Statutory BHMS education, global research leadership & CBDC curriculum'],
          ],
        },
      ],
      examplesAndClinicalSignificance: [
        'India today possesses the **world’s largest institutional infrastructure for Homoeopathy** alongside Ayurveda, Yoga, Unani, and Siddha—demonstrating deep cultural continuity of holistic healing.',
      ],
      conclusion:
        'From Mohenjo-daro sanitation and Sushruta’s surgery to **Dr. Mahendra Lal Sircar’s** scientific championing of Homoeopathy and the **NCH CBDC era**, India’s medical history reflects an unbroken pursuit of rational, holistic healthcare.',
    },
  },
  {
    id: 'org-2022-q5',
    year: 2022,
    paperKey: '2022-P-534',
    examSession: 'June – 2022 (Held in May – 2023)',
    examType: 'Main & Supplementary Examination',
    paperCode: 'P-534',
    questionNumber: 'Q. V',
    questionOrder: 5,
    marks: '4×5=20',
    topicId: 'philosophy-logic-scope',
    topicName: 'Philosophy, Logic & Scope of Homoeopathy',
    question: 'Write short notes on the following:',
    subQuestions: [
      '(a) Individualization',
      '(b) Indisposition',
      '(c) Logic of Homoeopathy.',
      "(d) Kent's Twelve observation.",
    ],
    keywords: ['Individualization', 'Indisposition', 'Logic of Homoeopathy', "Kent's Twelve Observations", '§82', '§150'],
    answer: {
      definitionAndIntro:
        'Four foundational concepts of Organon and Homoeopathic Philosophy covering **patient-remedy individualization (§82, §153)**, **indisposition (§150)**, **inductive-deductive logic**, and **Kent’s Twelve Prognostic Observations**.',
      subAnswers: [
        {
          label: '(a)',
          title: 'Individualization (§82, §118–§119, §153)',
          marks: '5',
          definitionAndIntro:
            '**Individualization** is distinguishing one sick person from every other patient carrying the same disease label, and matching them with the one unique medicine in Materia Medica whose proving mirrors their individual totality.',
          principlesAndPoints: [
            '**Patient Individualization**: Based on **PQRS characteristics (§153)**, mental disposition (§211–§213), physical generals, modalities, and miasmatic background (§5, §82).',
            '**Remedy Individualization (§118–§119)**: Every drug acts uniquely; **no surrogates** exist.',
            '**Clinical Example**: Three asthma patients may need *Arsenicum* (1–2 AM restless, warm drinks >), *Natrum sulph.* (damp weather, 4–5 AM), or *Ipecac.* (constant nausea, clean tongue).',
          ],
          relevantAphorisms: [
            { aphorism: '§82 & §153', theme: 'Mandatory Individualization', essence: 'Every case must be individualized through its uncommon, peculiar symptoms.' },
          ],
        },
        { ...SN_INDISPOSITION, label: '(b)' },
        { ...SN_LOGIC_SHORT, label: '(c)' },
        {
          label: '(d)',
          title: "Kent's Twelve Observations (Prognosis After Remedy)",
          marks: '5',
          definitionAndIntro:
            '**Dr. J. T. Kent** outlined **Twelve Observations** (*Lectures on Homoeopathic Philosophy*, Lecture XXXV) to evaluate vital reaction and prognosis after administering a homoeopathic medicine.',
          principlesAndPoints: [
            '**Favourable Observations**: **2nd** (long aggravation → slow final improvement), **3rd** (quick, short, strong aggravation → rapid lasting cure), **4th** (no aggravation → steady recovery), and **11th** (old symptoms reappearing in reverse order — wait!).',
            '**Unfavourable / Cautionary Observations**: **1st** (prolonged aggravation & final decline — incurable/too high potency; antidote), **5th** (amelioration first then aggravation — palliative or incurable), **6th** (too short relief — antidote/obstacle or structural change), **7th** (full-time relief of symptoms without general relief — structural limit), **10th** (new symptoms appear — wrong remedy), and **12th** (symptoms take wrong inward direction — antidote immediately!).',
            '**Prover Observations**: **8th** (hypersensitive patients who prove every remedy) and **9th** (drug action on healthy provers).',
          ],
          relevantAphorisms: [
            { aphorism: '§157–§161 & §245–§253', theme: 'Aggravation & Follow-up', essence: 'Provides the Hahnemannian clinical basis for interpreting remedy reactions.' },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 2021 — Code P-498 | Main Examination, June 2021 [Held in March-2022]
  // =========================================================================
  {
    id: 'org-2021-q1',
    year: 2021,
    paperKey: '2021-P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-498',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'drug-proving-posology',
    topicName: 'Drug Proving & Homoeopathic Posology',
    question: 'What is drug proving ? Describe drug proving in detail.',
    keywords: ['Drug Proving', 'Healthy Human Beings', 'Ideal Prover', '30C Potency', 'Materia Medica Pura', '§105–§145'],
    answer: ANS_DRUG_PROVING,
  },
  {
    id: 'org-2021-q2',
    year: 2021,
    paperKey: '2021-P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-498',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'susceptibility-idiosyncrasy',
    topicName: 'Susceptibility, Idiosyncrasy & Constitution',
    question: 'What do you mean by susceptibility ? Describe in detail.',
    keywords: ['Susceptibility', 'Stuart Close', 'Natural vs Medicinal Susceptibility', 'Modifying Factors', '§31–§33'],
    answer: ANS_SUSCEPTIBILITY_AND_POSOLOGY,
  },
  {
    id: 'org-2021-q3',
    year: 2021,
    paperKey: '2021-P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-498',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'miasms-chronic-disease',
    topicName: 'Miasms, Chronic & Intermittent Diseases',
    question: 'What is Intermittent and alternating disease ? Describe its type and treatment.',
    keywords: ['Intermittent Disease', 'Alternating Disease', 'Apyrexia', 'Marsh Fever', '§231–§244'],
    answer: ANS_INTERMITTENT_AND_ALTERNATING,
  },
  {
    id: 'org-2021-q4',
    year: 2021,
    paperKey: '2021-P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-498',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'history-diet-accessory',
    topicName: 'History, Diet & Accessory Therapeutics',
    question: 'What are the other therapeutics measures of treatment describe in detail ?',
    keywords: ['Accessory Therapeutic Measures', 'Electricity', 'Galvanism', 'Magnet', 'Mesmerism', 'Massage', 'Baths', '§286–§291'],
    answer: {
      definitionAndIntro:
        'In the closing aphorisms of the *Organon of Medicine* (6th Edition, **§286–§291**), Hahnemann evaluates **Other (Accessory / Auxiliary) Therapeutic Measures**—dynamic physical and hygienic agents such as **mineral magnetism, electricity, galvanism, mesmerism (animal magnetism), massage, and hydrotherapy (baths)**—explaining their valid scope, limitations, and proper place alongside internal homoeopathic medicines.',
      detailedExplanation: [
        {
          heading: '1. Dynamic Forces of Minerals, Electricity & Galvanism (§286)',
          bullets: [
            '**Nature of Action**: The dynamic forces of **minerals, magnets, electricity, and galvanism** act with remarkable homoeopathic-like power upon the living Vital Force, particularly in nervous, sensory, paralytic, and muscular affections.',
            '**Hahnemann’s Caution**: Because their pure pathogenetic actions were not yet sufficiently proved on healthy human beings, they had been used crudely and harmfully in allopathic practice; when properly proved and gently applied, they may serve as valuable dynamic aids.',
          ],
        },
        {
          heading: '2. Mineral Magnet (§287)',
          bullets: [
            'Hahnemann proved the **North Pole (*Magnetis polus arcticus*)**, **South Pole (*Magnetis polus australis*)**, and whole magnet (*Magnetis poli ambo*) in his *Materia Medica Pura*.',
            'Each pole produces distinct dynamic symptoms and can be applied homoeopathically for neuralgias, cramps, and sensory disorders by brief contact or proximity.',
          ],
        },
        {
          heading: '3. Mesmerism / Animal Magnetism (§288–§289)',
          bullets: [
            '**Definition**: Dynamic transfer or modulation of **Vital Force** from a healthy, benevolent, strong-willed individual to a sick person.',
            '**Positive Mesmerism**: Infuses vital power in cases of **vital exhaustion**, fainting, severe haemorrhage, or apparent death (slow, gentle passes from head to feet).',
            '**Negative Mesmerism**: Discharges **excessive accumulated vital force** to relieve acute congestion, nervous excitability, insomnia, or awaken a person from somnambulistic sleep (brisk passes ~1 inch above the body).',
          ],
        },
        {
          heading: '4. Massage / Rubbing (§290)',
          bullets: [
            'Gentle **kneading, stroking, and rubbing** performed by a vigorous, healthy, benevolent person serves as a helpful **mechanical-vital auxiliary** in **convalescent chronic patients** suffering from emaciation, muscular atrophy, loss of tone, or sluggish circulation.',
            '**Contraindication**: Must **not** be overused in hypersensitive or acutely inflamed patients.',
          ],
        },
        {
          heading: '5. Baths / Hydrotherapy (§291)',
          bullets: [
            '**Pure Water Baths**: Warm or cold pure-water baths act as **hygienic and palliative aids** during convalescence or acute nerve-shock, **never as primary curative agents** for deep chronic miasms.',
            '**Warm Baths (25°–27° Reaumur / ~31°–34°C)**: Soothe dormant sensibility in frostbite, asphyxia, or nervous exhaustion.',
            '**Cold Baths (10°–6° Reaumur / ~12°–7.5°C, brief immersion)**: Act as a quick **tonic stimulant** in weak convalescents whose chronic disease has already been cured by antipsorics, helping restore muscular and vascular tone.',
          ],
        },
      ],
      tables: [
        {
          caption: 'Summary of Accessory Therapeutic Measures in Organon (6th Ed., §286–§291)',
          headers: ['Aphorism', 'Therapeutic Measure', 'Mode of Action', 'Clinical Indications & Precautions'],
          rows: [
            ['**§286**', 'Electricity & Galvanism', 'Dynamic physical energy', 'Paralysis, sensory defects; avoid crude unproved shocks'],
            ['**§287**', 'Mineral Magnet (N/S Poles)', 'Dynamic polar magnetism', 'Specific proved neuralgic & spasmodic states'],
            ['**§288–§289**', 'Mesmerism (Positive & Negative)', 'Vital-force transfer/discharge', 'Vital collapse/apparent death (+); congestion/somnambulism (−)'],
            ['**§290**', 'Massage', 'Mechanical + vital stimulation', 'Convalescent emaciation, muscular weakness; avoid in hypersensitivity'],
            ['**§291**', 'Pure Water Baths (Warm/Cold)', 'Hygienic & tonic palliative', 'Convalescence & vitality restoration after cure; never suppress skin rashes'],
          ],
        },
      ],
      relevantAphorisms: [
        { aphorism: '§286–§287', theme: 'Electricity, Galvanism & Magnet', essence: 'Acknowledges dynamic power of physical/magnetic agents while demanding pure pathogenetic proving.' },
        { aphorism: '§288–§289', theme: 'Mesmerism', essence: 'Describes positive and negative animal magnetism as genuine vital-force therapies.' },
        { aphorism: '§290–§291', theme: 'Massage & Baths', essence: 'Defines gentle massage and pure warm/cold baths as supportive hygienic-convalescent auxiliaries.' },
      ],
      examplesAndClinicalSignificance: [
        'In modern integrative homoeopathic practice, **§286–§291** support combining constitutional homoeopathy with safe **physiotherapy, gentle massage, and hygienic hydrotherapy** during rehabilitation without resorting to suppressive drugs.',
      ],
      conclusion:
        'Hahnemann’s **§286–§291** reflect a **broad-minded, dynamic clinical vision**: while internal potentized simillimum remedies remain supreme, rational **accessory measures** play a gentle supportive role in resuscitation and convalescence.',
    },
  },
  {
    id: 'org-2021-q5',
    year: 2021,
    paperKey: '2021-P-498',
    examSession: 'June – 2021 [Held in March – 2022]',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-498',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '4×5=20',
    topicId: 'susceptibility-idiosyncrasy',
    topicName: 'Susceptibility, Idiosyncrasy & Constitution',
    question: 'Write short note on the following :',
    subQuestions: [
      '(a) Ideocyncrasy',
      '(b) Constitution',
      '(c) Logic of Homoeopathy',
      "(d) 4th Kent's obervation",
    ],
    keywords: ['Idiosyncrasy', 'Constitution', 'Logic of Homoeopathy', "4th Kent's Observation", '§117', '§5'],
    answer: {
      definitionAndIntro:
        'Structured short notes on four key Organon & Philosophy concepts. *(Editorial clarification: printed typos "Ideocyncrasy" = **Idiosyncrasy** and "4th Kent\'s obervation" = **4th Kent\'s Observation**.)*',
      editorialNote:
        'Original question paper spellings ("Ideocyncrasy" and "4th Kent\'s obervation") are preserved verbatim above; standard terminology is used in the model answers below.',
      subAnswers: [
        { ...SN_IDIOSYNCRASY, label: '(a)' },
        { ...SN_CONSTITUTION, label: '(b)' },
        { ...SN_LOGIC_SHORT, label: '(c)' },
        {
          label: '(d)',
          title: "Kent's 4th Observation (No Aggravation with Steady Recovery)",
          marks: '5',
          definitionAndIntro:
            '**Kent’s Fourth Observation** (*Lectures on Homoeopathic Philosophy*, Lecture XXXV) states: **"Where there is no aggravation whatever, with recovery of the patient."** Kent considered this the **highest order of cure** achievable in clinical practice.',
          principlesAndPoints: [
            '**Meaning & Interpretation**: Indicates that the **potency was perfectly adapted to the patient’s susceptibility**, the remedy was an **exact simillimum**, and the disorder is **purely functional** with no deep organic tissue change.',
            '**Prognosis**: **Extremely favourable**—the Vital Force responds smoothly without even a brief initial disturbance, gliding directly into permanent health.',
            '**Physician’s Duty**: **Do not interfere, repeat, or change the medicine** (**§245**); give placebo if needed and let recovery complete naturally.',
            '**Clinical Contrast**: Unlike the **3rd Observation** (brief aggravation then rapid cure—where potency is slightly stronger than susceptibility), the **4th Observation** represents exact mathematical harmony between dose and susceptibility.',
          ],
          relevantAphorisms: [
            { aphorism: '§2 & §159', theme: 'Gentle Cure & Minute Dose', essence: 'The smaller and more accurately adapted the dose, the milder or absent the aggravation.' },
            { aphorism: '§245', theme: 'Non-Interference', essence: 'Progressive improvement forbids repeating any medicinal dose.' },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // 2020 — Code P-539 | Main Examination, May 2020 (Held in October 2020)
  // =========================================================================
  {
    id: 'org-2020-q1',
    year: 2020,
    paperKey: '2020-P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-539',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'drug-proving-posology',
    topicName: 'Drug Proving & Homoeopathic Posology',
    question: 'What is drug Proving ? Describe in detail.',
    keywords: ['Drug Proving', 'Healthy Human Provers', '30th Potency', 'Daybook', '§105–§145'],
    answer: ANS_DRUG_PROVING,
  },
  {
    id: 'org-2020-q2',
    year: 2020,
    paperKey: '2020-P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-539',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'mental-local-onesided',
    topicName: 'Mental, Local & One-Sided Diseases',
    question: 'Describe Mental diseases and their treatment according to Dr. Hahnemann.',
    keywords: ['Mental Diseases', 'Somatopsychic', 'Psychosomatic', 'Acute Mania', 'Humane Regimen', '§210–§230'],
    answer: ANS_MENTAL_DISEASES_HAHNEMANN,
  },
  {
    id: 'org-2020-q3',
    year: 2020,
    paperKey: '2020-P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-539',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '20',
    topicId: 'second-prescription-prognosis',
    topicName: "Second Prescription & Kent's Prognosis",
    question: "Describe KENT's Twelve Observation in detail.",
    keywords: ["Kent's Twelve Observations", 'Prognosis', 'Remedy Reaction', "Hering's Law", '§157–§161', '§245'],
    answer: ANS_KENTS_TWELVE_OBSERVATIONS,
  },
  {
    id: 'org-2020-q4',
    year: 2020,
    paperKey: '2020-P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-539',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'second-prescription-prognosis',
    topicName: "Second Prescription & Kent's Prognosis",
    question: 'What is Second Prescription ? Explain in detail.',
    keywords: ['Second Prescription', 'Repetition', 'Antidote', 'Complementary', 'Cognate', '§245–§249'],
    answer: ANS_SECOND_PRESCRIPTION_KENT,
  },
  {
    id: 'org-2020-q5',
    year: 2020,
    paperKey: '2020-P-539',
    examSession: 'May – 2020 (Held in October – 2020)',
    examType: 'Main Examination (New Course)',
    paperCode: 'P-539',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '5×4=20',
    topicId: 'case-taking-evaluation',
    topicName: 'Case Taking, Evaluation & Prophylaxis',
    question: 'Write short notes on :',
    subQuestions: [
      '(a) Indisposition with aphorism',
      '(b) Totality of symptoms',
      '(c) Miasm means & describe psora miasm',
      '(d) Evaluation of Symptoms',
    ],
    keywords: ['Indisposition', 'Totality of Symptoms', 'Psora Miasm', 'Evaluation of Symptoms', '§7', '§80–§81', '§150', '§153'],
    answer: {
      definitionAndIntro:
        'Four high-yield short notes covering **Indisposition (§150)**, **Totality of Symptoms (§7–§18)**, **Miasm & Psora (§78–§81)**, and **Evaluation of Symptoms (§153 & Kent)**.',
      subAnswers: [
        { ...SN_INDISPOSITION, label: '(a)' },
        { ...SN_TOTALITY_OF_SYMPTOMS, label: '(b)' },
        {
          label: '(c)',
          title: 'Miasm & Psora Miasm (§78–§81)',
          marks: '5',
          definitionAndIntro:
            '**Miasm** (Greek *miasma* = taint/pollution) is a dynamic, infectious morbific principle deranging the Vital Force. **Psora** (**§80–§81**) is the oldest, fundamental non-venereal chronic miasm responsible for nearly seven-eighths of all chronic illnesses.',
          principlesAndPoints: [
            '**Three Chronic Miasms**: **Psora** (functional/deficiency/itch), **Sycosis** (infiltration/overgrowth/warts), and **Syphilis** (ulceration/destruction).',
            '**Psora Progression**: Dynamic infection → primary itchy vesicular skin eruption (safety valve) → suppression → **Latent Psora** → **Secondary Psora** (asthma, migraine, neuralgia, hysteria, dyspepsia, skin affections).',
            '**Key Characteristics**: Anxiety, hypersensitivity, functional weakness, dry unhealthy skin with voluptuous itching worse warmth of bed; top antipsorics: *Sulphur*, *Psorinum*, *Calcarea carb.*, *Lycopodium*, *Graphites*.',
          ],
          relevantAphorisms: [
            { aphorism: '§78–§81', theme: 'Chronic Miasms & Psora', essence: 'Identifies Psora as the real fundamental cause of innumerable non-venereal chronic diseases.' },
          ],
        },
        {
          label: '(d)',
          title: 'Evaluation of Symptoms (§153 & Kent’s Hierarchy)',
          marks: '5',
          definitionAndIntro:
            '**Evaluation of Symptoms** is ranking collected symptoms by their **prescribing value** to construct the true individualizing totality.',
          principlesAndPoints: [
            '**Hahnemann (§153)**: Elevates **striking, singular, uncommon, peculiar (PQRS)** symptoms above vague common/diagnostic symptoms.',
            '**Kent’s Hierarchy**: **1. Mental Generals** (Will → Intellect → Memory) → **2. Physical Generals** (thermal, cravings, sleep, menses) → **3. Characteristic Particulars** → **4. Common Particulars** (lowest).',
            '**Boenninghausen & Boger**: Prioritize **Complete Symptoms (Location, Sensation, Modality, Concomitant)** and **Pathological Generals** respectively.',
          ],
          relevantAphorisms: [
            { aphorism: '§153 & §211', theme: 'PQRS & Mental State', essence: 'Peculiar characteristic and mental symptoms chiefly guide remedy choice.' },
          ],
        },
      ],
    },
  },
];
