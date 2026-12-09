import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const MGGAU_2026_HP_PAPER: UniversityPyqPaper = {
  id: 'mggau-2026-bhms-1st-homug-hp',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'first_prof',
  universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
  examYear: 2026,
  examSession: 'Not Specified on Paper',
  examType: 'Not Specified',
  paperNumber: 'HomUG-HP',
  subjectCode: 'HomUG-HP',
  subjectName: 'Homoeopathic Pharmacy',
  title: 'Homeopathic Pharmacy (HomUG-HP) — B.H.M.S. Ist Professional Examination 2026',
  pdfUrl: '',
  pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-HomUG-HP-Homeopathic-Pharmacy.pdf',
  fileSizeBytes: 0,
  notes:
    'Pipri, Bhathat, Gorakhpur · Time: 3 Hours · Min Marks: 50, Max Marks: 100 · Subject Code: HomUG-HP · 10 MCQs + 13 Subjective Questions (8 SAQ incl. Q18 A/B + 5 LAQ)',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const MGGAU_2026_HP_VERBATIM = `MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY
Pipri, Bhathat, Gorakhpur.
B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026
Subject Code – HomUG-HP
Paper Name– Homeopathic Pharmacy
Time : 3 Hours]                                                [Minimum Marks : 50, Maximum Marks : 100

Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.Draw diagrams wherever necessary.

Section-A
(Multiple Choice Questions)
This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.

1. Who is known as the Father of Homoeopathic Pharmacy:-
a. Dr. Samuel Hahnemann
b. Dr. Willmar Schwabe
c. Dr. Boericke
d. Dr. Clarke

2. The common name of Atropa belladonna is:-
a. Deadly Nightshade
b. Henbane
c. Thorn apple
d. Foxglove

3. Which system of weights is officially used in HPI:-
a. Apothecary
b. Metric
c. Imperial
d. Domestic

4. Mother tincture is prepared from fresh plant in the ratio of:-
a. 1:9
b. 1:2
c. 1:99
d. 1:10

5. Vehicles of plant origin include:-
a. Saccharum lactis
b. Aqua distillata
c. Glycerine
d. Alcohol

6. The process of converting drug substance into medicine is:-
a. Trituration
b. Succussion
c. Dynamization
d. Potentization

7. Old Hahnemannian method of potentization is related to:-
a. Single vial
b. Multiple vials
c. Decimal scale
d. Centesimal scale

8. Which of these is a solid vehicle:-
a. Rectified spirit
b. Glycerine
c. Globules
d. Distilled water

9. Pharmacodynamics deals with:-
a. Drug action on living body
b. Drug preparation
c. Drug dispensing
d. Drug collection

10. HPI stands for:-
a. Homoeopathic Pharmacopoeia of India
b. Homoeopathic Pharmacy Index
c. Homoeopathic Preparation Institute
d. None

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. State the basic rules of nomenclature of homoeopathic drugs. Give 2 examples of anomalies.
12. Define Monograph. Enumerate the contents of a monograph with importance of any two.
13. Classify vehicles used in homoeopathy with examples of each type.
14. Describe the method of preparation of 1X and 2X potencies by decimal scale.
15. Differentiate between Drug, Medicine and Remedy with examples.
16. What are the prerequisites of an ideal homoeopathic pharmacy laboratory? Write 5 safety rules.
17. Mention the relationship of homoeopathic pharmacy with other subjects in 1st BHMS.
18. Write short notes on:-
A) Succussion
B) Trituration

Section- C
Long Answer Question
All questions are compulsory. Each question carries 10 Makrs.

19. Trace the history and evolution of Homoeopathic Pharmacopoeias throughout the world. Add a note on HPI.
20. Describe in detail the various sources of homoeopathic drugs with suitable examples under each kingdom.
21. Define potentization. Explain the methods of potentization. Why did Hahnemann introduce the 50 millesimal scale.
22. What is Pharmacodynamics? Explain the scope and specialty of Homoeopathic Pharmacy.
23. Describe the Drugs and Cosmetics Act 1940 and Rules 1945 pertaining to homoeopathic medicines.

*****`;

export const MGGAU_2026_HP_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: MGGAU_2026_HP_PAPER.id,
  header: {
    universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY',
    locationLine: 'Pipri, Bhathat, Gorakhpur.',
    examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026',
    subjectCodeLine: 'Subject Code – HomUG-HP',
    paperNameLine: 'Paper Name– Homeopathic Pharmacy',
    timeLine: 'Time : 3 Hours]',
    marksLine: '[Minimum Marks : 50, Maximum Marks : 100',
    generalNote:
      'Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.Draw diagrams wherever necessary.',
  },
  originalPageImages: [
    {
      label: 'Original Question Paper — Page 1 (Header & Section A: Q1–Q8)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.00__2__68154f3d.jpeg',
    },
    {
      label: 'Original Question Paper — Page 2 (Q9–Q10, Section B & Section C)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.00__3__0d2a9382.jpeg',
    },
  ],
  sectionA: {
    heading: 'Section-A',
    subheading: '(Multiple Choice Questions)',
    instruction:
      'This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.',
    questions: [
      {
        number: 1,
        question: 'Who is known as the Father of Homoeopathic Pharmacy:-',
        options: [
          { key: 'a', text: 'Dr. Samuel Hahnemann' },
          { key: 'b', text: 'Dr. Willmar Schwabe' },
          { key: 'c', text: 'Dr. Boericke' },
          { key: 'd', text: 'Dr. Clarke' },
        ],
        correctOption: 'a',
        correctAnswer: 'Dr. Samuel Hahnemann',
        explanation:
          'Dr. Christian Friedrich Samuel Hahnemann (1755–1843) laid the scientific foundation of Homoeopathic Pharmacy—introducing standardized drug preparation, trituration, succussion, centesimal and 50-millesimal potentization, and authoring the Apothekerlexikon.',
        reference: 'Mandal & Mandal — A Textbook of Homoeopathic Pharmacy',
      },
      {
        number: 2,
        question: 'The common name of Atropa belladonna is:-',
        options: [
          { key: 'a', text: 'Deadly Nightshade' },
          { key: 'b', text: 'Henbane' },
          { key: 'c', text: 'Thorn apple' },
          { key: 'd', text: 'Foxglove' },
        ],
        correctOption: 'a',
        correctAnswer: 'Deadly Nightshade',
        explanation:
          'Atropa belladonna (Solanaceae) is commonly known as Deadly Nightshade. (Henbane = Hyoscyamus niger; Thorn apple = Datura stramonium; Foxglove = Digitalis purpurea).',
        reference: 'Homoeopathic Pharmacopoeia of India (HPI Vol. I)',
      },
      {
        number: 3,
        question: 'Which system of weights is officially used in HPI:-',
        options: [
          { key: 'a', text: 'Apothecary' },
          { key: 'b', text: 'Metric' },
          { key: 'c', text: 'Imperial' },
          { key: 'd', text: 'Domestic' },
        ],
        correctOption: 'b',
        correctAnswer: 'Metric',
        explanation:
          'The Homoeopathic Pharmacopoeia of India (HPI) officially adopts the Metric system (grams, kilograms, millilitres, litres) for all weights and volumetric measurements.',
        reference: 'HPI Vol. I — General Notices; D.D. Banerjee',
      },
      {
        number: 4,
        question: 'Mother tincture is prepared from fresh plant in the ratio of:-',
        options: [
          { key: 'a', text: '1:9' },
          { key: 'b', text: '1:2' },
          { key: 'c', text: '1:99' },
          { key: 'd', text: '1:10' },
        ],
        correctOption: 'd',
        correctAnswer: '1:10 (New Method / HPI standard drug strength 1/10)',
        explanation:
          'Under the modern/new method adopted by HPI, HPUS, and BHP, the standard uniform drug strength of most mother tinctures prepared from fresh plants (calculated on dry crude drug equivalent) is 1:10 (10% w/v). Note: Under the old Hahnemannian Class I method, equal parts of fresh juice and alcohol (1:2 drug strength) were used; HPI standard is 1:10.',
        reference: 'Mandal & Mandal — Mother Tincture Preparation; HPI',
      },
      {
        number: 5,
        question: 'Vehicles of plant origin include:-',
        options: [
          { key: 'a', text: 'Saccharum lactis' },
          { key: 'b', text: 'Aqua distillata' },
          { key: 'c', text: 'Glycerine' },
          { key: 'd', text: 'Alcohol' },
        ],
        correctOption: 'd',
        correctAnswer: 'Alcohol (Note: Glycerine can be both vegetable & animal origin)',
        needsVerificationNote:
          'Both Alcohol (fermentation of plant sugars/molasses/grains) and vegetable Glycerine derive from plants; however, in classical BHMS Pharmacy textbooks (D.D. Banerjee / Mandal & Mandal), Alcohol (ethanol) and Cane Sugar (globules) are listed primarily as plant-origin vehicles, whereas Glycerine is obtained by hydrolysis of both vegetable oils and animal fats. Option (d) Alcohol is the cleanest primary plant-origin answer.',
        explanation:
          'Rectified spirit / Alcohol (C₂H₅OH) is classically produced by fermentation of plant carbohydrates (sugarcane molasses, grains, potatoes). Saccharum lactis (sugar of milk) is of animal origin, and Aqua distillata is mineral/inorganic.',
        reference: 'D.D. Banerjee — Augmented Textbook of Homoeopathic Pharmacy',
      },
      {
        number: 6,
        question: 'The process of converting drug substance into medicine is:-',
        options: [
          { key: 'a', text: 'Trituration' },
          { key: 'b', text: 'Succussion' },
          { key: 'c', text: 'Dynamization' },
          { key: 'd', text: 'Potentization' },
        ],
        correctOption: 'd',
        correctAnswer: 'Potentization (also termed Dynamization)',
        explanation:
          'Potentization (mathematico-mechanical process of serial dilution combined with succussion or trituration) awakens latent curative dynamic power and converts a crude drug substance into a potentized homoeopathic medicine. (Dynamization is used synonymously, though Potentization is the standard pharmaceutical term taught in 1st BHMS exams.)',
        reference: 'Mandal & Mandal — Potentization',
      },
      {
        number: 7,
        question: 'Old Hahnemannian method of potentization is related to:-',
        options: [
          { key: 'a', text: 'Single vial' },
          { key: 'b', text: 'Multiple vials' },
          { key: 'c', text: 'Decimal scale' },
          { key: 'd', text: 'Centesimal scale' },
        ],
        correctOption: 'b',
        correctAnswer: 'Multiple vials (Multi-vial Hahnemannian method)',
        explanation:
          'The Hahnemannian method of potentization uses a fresh, separate clean vial for every successive potency step (multiple-vial method), distinguishing it from Korsakov’s single-vial (K) method.',
        reference: 'D.D. Banerjee — Scales & Methods of Potentization',
      },
      {
        number: 8,
        question: 'Which of these is a solid vehicle:-',
        options: [
          { key: 'a', text: 'Rectified spirit' },
          { key: 'b', text: 'Glycerine' },
          { key: 'c', text: 'Globules' },
          { key: 'd', text: 'Distilled water' },
        ],
        correctOption: 'c',
        correctAnswer: 'Globules',
        explanation:
          'Globules (made of pure cane sugar / sucrose) are classic solid dispensing vehicles in Homoeopathy along with sugar of milk, pilules, cones, and tablets. Rectified spirit, glycerine, and distilled water are liquid vehicles.',
        reference: 'Mandal & Mandal — Vehicles',
      },
      {
        number: 9,
        question: 'Pharmacodynamics deals with:-',
        options: [
          { key: 'a', text: 'Drug action on living body' },
          { key: 'b', text: 'Drug preparation' },
          { key: 'c', text: 'Drug dispensing' },
          { key: 'd', text: 'Drug collection' },
        ],
        correctOption: 'a',
        correctAnswer: 'Drug action on living body',
        explanation:
          'Pharmacodynamics is the branch of pharmacology studying the physiological, biochemical, and dynamic effects of drugs on the living organism (“what the drug does to the body”). In Homoeopathy, it is studied through healthy human drug provings.',
        reference: 'Mandal & Mandal — Specialties of Homoeopathic Pharmacy',
      },
      {
        number: 10,
        question: 'HPI stands for:-',
        options: [
          { key: 'a', text: 'Homoeopathic Pharmacopoeia of India' },
          { key: 'b', text: 'Homoeopathic Pharmacy Index' },
          { key: 'c', text: 'Homoeopathic Preparation Institute' },
          { key: 'd', text: 'None' },
        ],
        correctOption: 'a',
        correctAnswer: 'Homoeopathic Pharmacopoeia of India',
        explanation:
          'HPI stands for the Homoeopathic Pharmacopoeia of India, published officially by the Ministry of AYUSH (formerly Ministry of Health & Family Welfare), Government of India, starting with Volume I in 1971.',
        reference: 'Homoeopathic Pharmacopoeia of India (HPI)',
      },
    ],
  },
  sectionB: {
    heading: 'Section – B',
    subheading: 'Short Answer Question',
    instruction: 'All questions are compulsory. Each question carries 05 marks.',
    questions: [
      {
        number: 11,
        question: 'State the basic rules of nomenclature of homoeopathic drugs. Give 2 examples of anomalies.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Basic Rules of Homoeopathic Drug Nomenclature',
            bullets: [
              '1. Scientific Latin Names (Binomial System): Drugs of vegetable and animal origin follow Linnaeus’s binomial Latin nomenclature (Genus capitalized + species lowercase), e.g., Aconitum napellus, Apis mellifica.',
              '2. Chemical Nomenclature for Minerals: Inorganic salts and acids use Latinized chemical names indicating cation and anion, e.g., Natrum muriaticum (NaCl), Kali bichromicum, Acidum nitricum.',
              '3. Single-Word Traditional Names: Where long-established usage causes no confusion, either the genus name (e.g., Arnica, Bryonia, Thuja) or species name (e.g., Belladonna, Chamomilla, Ipecacuanha) is retained.',
              '4. Differentiation of Same Genus: When multiple species share one genus, the full binomial name is mandatory (e.g., Kali carbonicum vs. Kali phosphoricum; Allium cepa vs. Allium sativum).',
              '5. Part Used Specification: When different parts of the same plant have distinct actions, the part is stated (e.g., Nux vomica seed vs. Cortex).',
              '6. International Uniformity: Latin is used because it is a dead, unchanging universal scientific language avoiding regional vernacular confusion.',
            ],
          },
          {
            heading: 'Examples of Anomalies in Homoeopathic Nomenclature',
            bullets: [
              '1. Mercurius solubilis Hahnemanni: Named “solubilis” (soluble), yet the black oxide of mercury prepared by Hahnemann is actually INSOLUBLE in water and alcohol.',
              '2. Kali muriaticum / Natrum muriaticum: Classical homoeopathic names retain the archaic term “muriaticum” (from muriatic acid) instead of modern chemical “chloridum” (Potassium chloride / Sodium chloride).',
              '3. Additional Classic Anomaly: Hepar sulphuris calcareum (“liver of sulphur”) contains neither animal liver nor pure sulphur alone—it is impure calcium sulphide (CaS) named for its liver-brown appearance.',
            ],
          },
        ],
      },
      {
        number: 12,
        question: 'Define Monograph. Enumerate the contents of a monograph with importance of any two.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition of Monograph',
            paragraphs: [
              'A Monograph in a Homoeopathic Pharmacopoeia (such as HPI) is an authoritative, official, standardized scientific treatise on a single drug substance detailing its identity, source, botanical/chemical standards, preparation methods, and quality-control specifications.',
            ],
          },
          {
            heading: 'Contents of an Official HPI Monograph',
            bullets: [
              '1. Official Latin Title & Standard Abbreviation (e.g., Belladonna — Bell.).',
              '2. Synonyms & Common/Vernacular Names (English, Hindi, German, French).',
              '3. Chemical Formula & Molecular Weight (for chemical/mineral drugs) or Botanical Family & Natural Order (for plants).',
              '4. Description (Macroscopic & Microscopic pharmacognostic features, physical properties, solubility).',
              '5. Part Used (whole fresh plant, root, bark, seed, venom, etc.).',
              '6. Distribution / Habitat & History / Authority (prover & classical reference).',
              '7. Identification Tests, Purity Standards, Ash Value, Moisture Content & Assay (TLC/HPLC/UV).',
              '8. Preparation of Mother Tincture / Trituration & Potencies (vehicle strength, ratio, method).',
              '9. Preservation, Storage Conditions & Caution/Poison Warnings.',
            ],
          },
          {
            heading: 'Importance of Any Two Components',
            bullets: [
              'Identification & Purity Tests (Standardization): Prevents adulteration, substitution, or contamination by toxic heavy metals/foreign matter, guaranteeing authentic therapeutic action and batch-to-batch uniformity.',
              'Preparation & Potentization Instructions: Ensures every manufacturer prepares the mother tincture and serial potencies with the exact drug strength, menstruum (alcohol percentage), and method prescribed by HPI, ensuring reproducible clinical outcomes.',
            ],
          },
        ],
      },
      {
        number: 13,
        question: 'Classify vehicles used in homoeopathy with examples of each type.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'A vehicle (menstruum/excipient) is a pharmacologically inert, neutral substance used as a medium for extracting, potentizing, preserving, and dispensing homoeopathic medicines without altering their medicinal properties.',
            ],
          },
          {
            heading: 'Classification of Homoeopathic Vehicles',
            table: {
              headers: ['Class', 'Sub-types & Examples', 'Primary Pharmaceutical Use'],
              rows: [
                [
                  '1. Solid Vehicles',
                  '• Sugar of Milk (Saccharum lactis)\n• Cane Sugar Globules (sizes No. 10–40)\n• Pilules, Cones (discs), Sugar Tablets',
                  'Trituration of insoluble drugs (Saccharum lactis); oral dispensing of liquid potencies (globules, tablets, cones, powder doses).',
                ],
                [
                  '2. Liquid Vehicles',
                  '• Purified / Distilled Water (Aqua distillata)\n• Alcohol (Absolute, Strong/Rectified Spirit 90–95%, Dispensing Alcohol, Dilute Alcohol)\n• Glycerine, Simple Syrup, Olive/Almond Oil, Solvent Ether',
                  'Extraction of mother tinctures, serial liquid potentization (succussion), preservation of venoms/nosodes (glycerine), and external liniments/lotions.',
                ],
                [
                  '3. Semi-Solid Vehicles',
                  '• White & Yellow Soft Paraffin (Vaseline)\n• Beeswax, Lanolin (Wool fat), Spermaceti\n• Prepared Lard, Polyethylene Glycol (PEG), Soap',
                  'Base for external applications—ointments, creams, cerates, liniments, and suppositories.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 14,
        question: 'Describe the method of preparation of 1X and 2X potencies by decimal scale.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Introduction to Decimal Scale (X)',
            paragraphs: [
              'Introduced by Dr. Constantine Hering (1833), the Decimal Scale uses a 1:10 dilution ratio (1 part drug + 9 parts vehicle = 10 parts) at every potency step, denoted by “X” or “D”.',
            ],
          },
          {
            heading: 'A. Liquid Method (Succussion — for Mother Tinctures with 1/10 Drug Strength)',
            bullets: [
              'Preparation of 1X: A standard HPI mother tincture (Q / Ø) of 1/10 drug strength is already equivalent in drug power to 1X. (For stronger tinctures like 1/2 drug strength, take 2 parts Ø + 8 parts dispensing alcohol and give 10 uniform downward succussions → 1X.)',
              'Preparation of 2X: Take 1 part (e.g., 1 mL) of 1X potency in a clean, new glass phial (filled to ~2/3 capacity) + 9 parts (9 mL) of dispensing alcohol. Cork securely and deliver 10 uniform, forceful downward strokes against a resilient surface → yields 2X potency (drug strength 1/100).',
            ],
          },
          {
            heading: 'B. Solid Method (Trituration — for Insoluble Drugs in Mortar & Pestle)',
            bullets: [
              'Preparation of 1X (1:9 Ratio — 1 Hour Process): Take 1 part finely powdered crude drug + 9 parts Sugar of Milk (divided into three equal portions of 3 parts each).',
              'Stage I (20 min): Add 1st portion (3 parts) of Sugar of Milk to the drug → grind 6 min, scrape 4 min; repeat once more (total 20 min).',
              'Stage II (20 min): Add 2nd portion (3 parts) → grind 6 min, scrape 4 min; repeat once more (total 20 min).',
              'Stage III (20 min): Add 3rd portion (3 parts) → grind 6 min, scrape 4 min; repeat once more (total 20 min) → yields 1X trituration (1/10).',
              'Preparation of 2X: Take 1 part of 1X trituration + 9 parts fresh Sugar of Milk (in 3 equal portions of 3 parts each) and repeat the exact same 60-minute trituration cycle → yields 2X trituration (1/100).',
            ],
          },
        ],
      },
      {
        number: 15,
        question: 'Differentiate between Drug, Medicine and Remedy with examples.',
        marks: 5,
        questionType: 'differentiate',
        answerSections: [
          {
            heading: 'Comparison Table: Drug vs. Medicine vs. Remedy',
            table: {
              headers: ['Feature', 'Drug', 'Medicine', 'Remedy'],
              rows: [
                [
                  'Definition',
                  'Any crude natural or chemical substance capable of altering physiological functions in a healthy living organism (unproved or crude state).',
                  'A drug that has been pharmaceutically prepared/potentized AND proved on healthy human beings, with its pathogenesis recorded in Materia Medica.',
                  'The individualized, single homoeopathic medicine selected on the Law of Similia (totality of symptoms) that matches and cures a specific sick individual.',
                ],
                [
                  'Proving Status',
                  'Unproved or known only toxicologically/botanically.',
                  'Thoroughly proved on healthy human provers (Organon Aph. 105–145).',
                  'Proved AND clinically matched to the patient’s specific disease totality.',
                ],
                [
                  'State / Form',
                  'Crude, raw material (plant, mineral, venom, chemical).',
                  'Potentized/standardized pharmaceutical preparation (Q, 6C, 30C, 200C, LM).',
                  'Administered therapeutic dose chosen for a particular case.',
                ],
                [
                  'Relationship',
                  'Every drug is NOT yet a medicine.',
                  'All medicines originate from drugs, but a medicine becomes a remedy only when indicated for a patient.',
                  'Every remedy is a medicine and originates from a drug.',
                ],
                [
                  'Examples',
                  'Crude Strychnos nux-vomica seed; common table salt (NaCl); raw honeybee.',
                  'Potentized Nux vomica 30C, Natrum muriaticum 200C, Apis mellifica 30C in the pharmacy shelf.',
                  'Apis mellifica 30C prescribed to a specific patient with rosy stinging oedema, thirstlessness, and aggravation from heat.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 16,
        question: 'What are the prerequisites of an ideal homoeopathic pharmacy laboratory? Write 5 safety rules.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Prerequisites of an Ideal Homoeopathic Pharmacy Laboratory',
            bullets: [
              'Location & Environment: Clean, dust-free, well-ventilated, well-lit room away from smoke, dampness, direct sunlight, strong odours (camphor, perfumes, volatile oils, chemicals), and electromagnetic heat sources.',
              'Dedicated Functional Zones: Separate clean sections for raw drug storage/pharmacognosy, mother tincture preparation, trituration & potentization, quality control/testing, washing/sterilization, and dispensing.',
              'Essential Apparatus & Glassware: Neutral borosilicate glass phials/bottles, porcelain mortars & pestles (separate for each potentized drug), analytical balance, hydrometer/alcoholometer, percolators, maceration jars, hot-air sterilizer, and microscope.',
              'Reference Library & Records: Official HPI volumes, Standard Operating Procedures (SOPs), stock registers, and poison register.',
            ],
          },
          {
            heading: '5 Essential Laboratory Safety Rules',
            bullets: [
              '1. Personal Protective Gear: Always wear a clean laboratory apron/coat, gloves, and eye protection when handling crude poisons, strong acids, or rectified spirit.',
              '2. Fire & Alcohol Precautions: Keep rectified spirit, absolute alcohol, and ether strictly away from open flames, spirit lamps, and electrical sparks; maintain a working fire extinguisher nearby.',
              '3. Strict Labelling & No Tasting/Sniffing: Never taste or directly inhale any unknown chemical or crude toxic drug (e.g., Arsenic, Aconite, Belladonna); label every container clearly with drug name, potency, date, and hazard warning.',
              '4. Prevent Cross-Contamination: Wash and sterilize glassware thoroughly; use dedicated mortars/pestles for strong/odorous drugs and never return unused reagents into stock bottles.',
              '5. Safe Disposal & Hygiene: Neutralize and dispose of hazardous chemicals/broken glass in designated containers, keep emergency eyewash/first-aid kit accessible, and wash hands thoroughly after practicals.',
            ],
          },
        ],
      },
      {
        number: 17,
        question: 'Mention the relationship of homoeopathic pharmacy with other subjects in 1st BHMS.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Interdisciplinary Integration in 1st Professional BHMS',
            table: {
              headers: ['1st BHMS Subject', 'Relationship with Homoeopathic Pharmacy'],
              rows: [
                [
                  '1. Organon of Medicine & Homoeopathic Philosophy',
                  'Organon supplies the doctrinal laws of Pharmacy: Drug Dynamization (Aph. 269–270), preparation of 50-millesimal (LM) scale (6th Ed. Aph. 270), minimum/single dose (Aph. 272–275), dispensing & preservation (Aph. 264–268), and genuine drug proving guidelines.',
                ],
                [
                  '2. Homoeopathic Materia Medica',
                  'Pharmacy ensures the authenticity, botanical/chemical identity, source, and standard preparation of every medicine whose symptomatology is studied in Materia Medica (e.g., fresh plant tinctures vs. triturations of metals/tissue salts).',
                ],
                [
                  '3. Human Physiology & Biochemistry',
                  'Explains pharmacokinetics/pharmacodynamics, absorption of sublingual globules/tinctures, enzymatic/cellular interactions of Biochemic tissue salts, toxicology of crude plant/animal poisons, and chemical assays (pH, alcoholometry, chromatography).',
                ],
                [
                  '4. Human Anatomy',
                  'Provides structural knowledge of organs and tissues (mucous membranes, dermal absorption, routes of administration, and anatomical organs/sarcodes such as Thyroidinum or Pituitrinum used as drug sources).',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 18,
        question: 'Write short notes on:-',
        subLines: ['A) Succussion', 'B) Trituration'],
        marks: 5,
        questionType: 'short_note',
        answerSections: [
          {
            heading: 'A) Succussion',
            bullets: [
              'Definition: Succussion is the rhythmic, vigorous downward shaking of a soluble medicinal substance mixed with a liquid vehicle (alcohol or purified water) in a clean glass phial to liberate latent dynamic curative power.',
              'Procedure: Fill a new clean phial up to 2/3 of its capacity (leaving 1/3 air space for mechanical impact) with the required ratio of drug and liquid vehicle (1:9 for Decimal, 1:99 for Centesimal, 1:50,000 for LM scale). Deliver uniform forceful downward strokes (10 strokes for Decimal/Centesimal; 100 strokes for 50-millesimal scale) against a firm, elastic surface (such as a leather-bound book).',
              'Significance: Reduces material toxicity while progressively enhancing medicinal dynamism; ensures uniform molecular dispersion and reproducible potency.',
            ],
          },
          {
            heading: 'B) Trituration',
            bullets: [
              'Definition: Trituration is the methodical grinding/rubbing of an insoluble crude drug substance (metals, minerals, salts, dried biologicals) with a solid vehicle (Sugar of Milk / Saccharum lactis) in an unglazed porcelain mortar and pestle.',
              'Procedure: Carried out in 3 sequential stages totaling 60 minutes per potency (1:9 ratio for Decimal X; 1:99 ratio for Centesimal C). In each 20-minute stage, one-third of the Sugar of Milk is added, triturated briskly for 6 minutes, scraped for 4 minutes, and repeated once.',
              'Significance: Reduces insoluble particles to colloidal/nanoscale dimensions, awakens hidden medicinal energy (e.g., Lycopodium, Silicea, Aurum met., Natrum mur.), and renders insoluble drugs soluble in liquid vehicles from 3C (or 6X) onward for further liquid succussion.',
            ],
          },
        ],
      },
    ],
  },
  sectionC: {
    heading: 'Section- C',
    subheading: 'Long Answer Question',
    instruction: 'All questions are compulsory. Each question carries 10 Makrs.',
    questions: [
      {
        number: 19,
        question: 'Trace the history and evolution of Homoeopathic Pharmacopoeias throughout the world. Add a note on HPI.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Early Roots',
            paragraphs: [
              'A Homoeopathic Pharmacopoeia is an official legal compendium establishing standards for the collection, identification, preparation, potentization, preservation, and quality control of homoeopathic medicines. Early instructions were scattered across Hahnemann’s Organon of Medicine, Materia Medica Pura (1811–1821), and The Chronic Diseases (1828).',
            ],
          },
          {
            heading: '2. Global Evolution of Major Homoeopathic Pharmacopoeias',
            table: {
              headers: ['Year', 'Pharmacopoeia / Author', 'Historical Significance'],
              rows: [
                ['1825', 'Dispensatorium Homoeopathicum (Dr. Carl W. Caspari, Leipzig, Germany)', 'World’s FIRST dedicated Homoeopathic Pharmacopoeia; translated globally and laid the template for standardized drug preparation.'],
                ['1841', 'American Homoeopathic Pharmacopoeia / Jahr’s New Homoeopathic Pharmacopoeia', 'Early American compilation later published by Boericke & Tafel (1882).'],
                ['1870', 'British Homoeopathic Pharmacopoeia (BHP — 1st Ed., London)', 'Published by the British Homoeopathic Society (2nd Ed. 1876, 3rd Ed. 1882); introduced improved standardization of dry-matter drug strength.'],
                ['1872', 'Pharmacopoeia Homoeopathica Polyglotta (Dr. Willmar Schwabe, Leipzig)', 'Published in 5 languages; became the authoritative German/European reference (later evolved into the official German Homoeopathic Pharmacopoeia — GHP / HAB, 1978).'],
                ['1897', 'Homoeopathic Pharmacopoeia of the United States (HPUS — 1st Ed.)', 'Published by AIH; recognized legally as an official compendium under the U.S. Federal Food, Drug, and Cosmetic Act (1938).'],
                ['1965', 'French Homoeopathic Pharmacopoeia (Pharmacopée Française)', 'Official European legal monographs integrated into the European Pharmacopoeia.'],
                ['1892–1946', 'Early Indian Works (M. Bhattacharyya & Co. Pharmaceutist’s Manual, 1892)', 'Served Indian practitioners for decades before India’s official statutory pharmacopoeia was created.'],
              ],
            },
          },
          {
            heading: '3. Homoeopathic Pharmacopoeia of India (HPI)',
            bullets: [
              'Formation: Constituted by the Government of India in 1962 through the Homoeopathic Pharmacopoeia Committee (HPC) under Dr. B.K. Sarkar; supported scientifically by the Homoeopathic Pharmacopoeia Laboratory (HPL), Ghaziabad (established 1975, now merged under PCIM&H).',
              'Legal Authority: Recognized as the official statutory book of standards under the Second Schedule of the Drugs and Cosmetics Act, 1940.',
              'Volumes Published: Volume I (1971) through Volume X (2013) plus Consolidated Volumes containing over 1,100 official drug monographs, general notices, vehicle standards, mother tincture/trituration methods, and TLC/HPTLC quality specifications.',
              'Key Contributions: Adopted the uniform Metric system, standardized 1:10 mother tincture strength, incorporated indigenous Indian drugs (e.g., Azadirachta indica, Ocimum sanctum, Terminalia arjuna, Rauwolfia serpentina), and harmonized modern analytical quality control.',
            ],
          },
        ],
      },
      {
        number: 20,
        question: 'Describe in detail the various sources of homoeopathic drugs with suitable examples under each kingdom.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Overview',
            paragraphs: [
              'Homoeopathic drugs are derived from virtually every realm of nature—six classical sources—carefully collected, purified, and potentized according to pharmacopoeial standards before human proving.',
            ],
          },
          {
            heading: '2. Detailed Sources Across Kingdoms with Examples',
            table: {
              headers: ['Source / Kingdom', 'Parts / Types Used', 'Classical Homoeopathic Examples'],
              rows: [
                [
                  '1. Vegetable Kingdom (Largest source, ~60–65%)',
                  '• Whole fresh plant\n• Root / Rhizome / Bulb\n• Bark / Wood\n• Leaves / Flowers\n• Seeds / Fruits / Spores\n• Resins, Gums & Alkaloids',
                  '• Whole plant: Aconitum napellus, Pulsatilla, Chamomilla\n• Root: Bryonia alba, Hydrastis; Bulb: Allium cepa\n• Bark: Cinchona officinalis (China), Mezereum\n• Leaves: Rhus toxicodendron, Digitalis\n• Seeds: Nux vomica, Ignatia; Spores: Lycopodium clavatum\n• Alkaloids/Resins: Thuja, Asafoetida, Opium',
                ],
                [
                  '2. Animal Kingdom',
                  '• Whole dried/live insect or animal\n• Snake & Spider Venoms\n• Animal secretions / Milk\n• Animal tissues/calculi',
                  '• Whole: Apis mellifica (honeybee), Cantharis (Spanish fly), Blatta orientalis\n• Venoms: Lachesis mutus, Naja tripudians, Crotalus horridus, Tarentula hispanica\n• Secretions/Milk: Sepia (cuttlefish ink), Lac caninum (dog’s milk), Moschus',
                ],
                [
                  '3. Mineral & Chemical Kingdom',
                  '• Pure Metals & Non-metals\n• Inorganic Acids & Salts\n• Organic Chemicals & Mineral Waters',
                  '• Metals: Aurum metallicum, Argentum met., Ferrum met., Plumbum met.\n• Non-metals: Sulphur, Phosphorus, Iodium, Graphites\n• Acids/Salts: Acidum nitricum, Natrum muriaticum, Calcarea carbonica, Arsenicum album\n• Organic: Glonoinum (nitroglycerin), Carbolic acid',
                ],
                [
                  '4. Nosodes (Disease Products)',
                  'Potentized preparations made from diseased human/animal tissues, discharges, or pure microbial cultures (safe in high potencies)',
                  'Psorinum (scabies vesicle), Tuberculinum / Bacillinum, Medorrhinum, Syphilinum, Carcinosin, Pyrogenium, Variolinum, Influenzinum',
                ],
                [
                  '5. Sarcodes (Healthy Endocrine/Organ Secretions)',
                  'Preparations from healthy animal organs, endocrine glands, or normal physiological secretions',
                  'Thyroidinum (sheep thyroid), Insulinum, Pituitrinum, Adrenalinum, Cholesterinum, Pepsinum, Fel tauri (ox gall)',
                ],
                [
                  '6. Imponderabilia (Physical Energy Sources)',
                  'Natural or artificial physical energy exposures transferred to vehicles (Saccharum lactis / water)',
                  'X-Ray, Radium bromatum, Magnetis poli ambo, Sol (sunlight), Luna (moonlight), Electricitas',
                ],
              ],
            },
          },
          {
            heading: '3. Modern Synthetic & Tautopathic Note',
            bullets: [
              'Tautopathy / Modern Drugs: Certain potentized conventional chemicals (e.g., Penicillinum, Cortisone, Aspirin) are also documented in contemporary pharmacopoeias alongside the six classical sources.',
            ],
          },
        ],
      },
      {
        number: 21,
        question: 'Define potentization. Explain the methods of potentization. Why did Hahnemann introduce the 50 millesimal scale.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Potentization',
            paragraphs: [
              'Potentization (Dynamization) is the systematic mathematico-mechanical process introduced by Dr. Samuel Hahnemann (Organon, Aphorism 269) of reducing crude drug substances by serial dilution combined with mechanical friction (trituration) or impact (succussion), whereby inert or toxic crude matter is stripped of material toxicity and its latent dynamic curative powers are aroused.',
            ],
          },
          {
            heading: '2. Two Fundamental Methods of Potentization',
            bullets: [
              'A. Trituration (For Insoluble Drugs): Grinding crude insoluble substances (metals, minerals, salts) with Sugar of Milk in an unglazed porcelain mortar and pestle in three 20-minute stages (6 min grinding + 4 min scraping × 2 = 60 min per potency) up to 3C (or 6X), after which the drug becomes soluble for liquid potentization.',
              'B. Succussion (For Soluble Drugs & Liquid Potencies): Shaking 1 part liquid drug/potency with the prescribed parts of liquid vehicle (alcohol/purified water) in a 2/3-filled glass phial with forceful downward strokes against a resilient pad (10 strokes for Decimal/Centesimal; 100 strokes for 50-millesimal).',
            ],
          },
          {
            heading: '3. Three Scales of Potentization',
            table: {
              headers: ['Scale', 'Introducer', 'Dilution Ratio', 'Succussions / Step', 'Notation'],
              rows: [
                ['Decimal Scale', 'Dr. Constantine Hering (1833)', '1 : 10 (1 drug + 9 vehicle)', '10 strokes', '1X, 2X, 3X, 6X, 12X'],
                ['Centesimal Scale', 'Dr. Samuel Hahnemann (5th Ed. Organon)', '1 : 100 (1 drug + 99 vehicle)', '10 strokes', '6C, 30C, 200C, 1M'],
                ['50-Millesimal (LM / Q) Scale', 'Dr. Samuel Hahnemann (6th Ed. Organon, Aph. 270)', '1 : 50,000 per degree (from 3C trituration)', '100 strokes', '0/1, 0/2, 0/3 … 0/30 (LM1–LM30)'],
              ],
            },
          },
          {
            heading: '4. Why Hahnemann Introduced the 50-Millesimal (LM) Scale',
            bullets: [
              '1. Elimination of Undesirable Homoeopathic Aggravation: High centesimal potencies sometimes caused intense initial aggravations in hypersensitive or advanced chronic patients; the 1:50,000 ratio produces the gentlest, mildest medicinal action.',
              '2. Highest Curative Power with Minimal Materiality: Combining 3C trituration (even for soluble plants) with 1:50,000 dilution and 100 succussions yields medicines of “highest development of power and mildest action” (Organon 6th Ed., Aph. 270).',
              '3. Safe & Frequent Repetition in Chronic Diseases: Unlike dry centesimal doses that required waiting weeks/months, LM potencies dissolved in water and succussed slightly before each dose can be safely repeated daily or every few hours in chronic & acute cases, shortening treatment duration dramatically.',
              '4. Progressive Fine Adjustment: Each dose is slightly altered in potency by fresh succussions, preventing receptor/vital-force resistance and allowing smooth upward progression (0/1 → 0/2 → 0/3).',
            ],
          },
        ],
      },
      {
        number: 22,
        question: 'What is Pharmacodynamics? Explain the scope and specialty of Homoeopathic Pharmacy.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Pharmacodynamics',
            paragraphs: [
              'Pharmacodynamics (Greek: pharmakon = drug, dynamis = power) is the scientific study of the physiological, pathological, and dynamic actions of medicinal substances on the healthy living organism. In Homoeopathy, pharmacodynamics is uniquely established through systematic healthy human drug provings (Organon, Aphorisms 105–145), revealing mental, general, and particular pathogenetic effects rather than relying on animal toxicology alone.',
            ],
          },
          {
            heading: '2. Scope of Homoeopathic Pharmacy',
            bullets: [
              'Scientific Drug Collection & Pharmacognosy: Covers authentic botanical, zoological, and mineral identification, harvesting season, geographical habitat, and preservation of raw materials.',
              'Standardized Manufacturing & Potentization: Encompasses preparation of mother tinctures, mother solutions, triturations, Decimal, Centesimal, and 50-Millesimal potencies, and external applications under GMP & HPI standards.',
              'Quality Control & Analytical Research: Modern standardization using microscopy, TLC/HPTLC, UV spectrophotometry, alcoholometry, heavy-metal testing, and nanoparticle/physicochemical research.',
              'Dispensing, Posology & Clinical Integration: Trains physicians in accurate prescription writing, dosage forms, dispensing hygiene, and incompatibility/preservation precautions.',
              'Regulatory, Industrial & Academic Careers: Opens pathways in licensed homoeopathic pharmaceutical manufacturing, HPL/PCIM&H regulatory inspection, quality assurance, and academic research.',
            ],
          },
          {
            heading: '3. Specialties (Unique Features) of Homoeopathic Pharmacy',
            bullets: [
              '1. Principle of Potentization / Dynamization: Unique serial dilution + mechanical succussion/trituration transforming inert substances (e.g., Lycopodium, Natrum mur., Silicea) and crude poisons (Arsenic, Lachesis) into safe, deep-acting dynamic remedies.',
              '2. Single, Simple, Uncompounded Medicines: Strictly prepares individual medicines (never polypharmacy mixtures) matching Hahnemann’s Law of Simplex (Organon, Aph. 273).',
              '3. Minimum Dose & Inert Vehicles: Uses non-medicinal, tasteless, non-toxic vehicles (Sugar of Milk, cane sugar globules, pure alcohol, distilled water) with zero artificial flavours, dyes, or chemical binders.',
              '4. Use of Fresh Plants & Unique Kingdoms: Preserves volatile active constituents by preparing tinctures from fresh living plants and uniquely utilizes Nosodes, Sarcodes, and Imponderabilia.',
              '5. Human Proving Orientation: Every pharmaceutical preparation is standardized specifically to match the exact substance proved on healthy human beings.',
            ],
          },
        ],
      },
      {
        number: 23,
        question: 'Describe the Drugs and Cosmetics Act 1940 and Rules 1945 pertaining to homoeopathic medicines.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Legislative Overview & Applicability to Homoeopathy',
            paragraphs: [
              'The Drugs and Cosmetics Act, 1940 and Drugs and Cosmetics Rules, 1945 constitute the principal statutory legislation in India governing the import, manufacture, distribution, sale, labelling, and quality standards of medicines—including Homoeopathic medicines (brought specifically under its regulatory fold via amendment of Rules in 1964 and subsequent Schedule updates).',
            ],
          },
          {
            heading: '2. Key Statutory Provisions & Rules Pertaining to Homoeopathy',
            table: {
              headers: ['Provision / Rule / Schedule', 'Statutory Requirement for Homoeopathic Medicines'],
              rows: [
                [
                  'Definition — Rule 2(dd)',
                  'Defines “Homoeopathic medicines” to include any drug recorded in homoeopathic provings or therapeutic efficacy established through long clinical experience as recorded in authoritative homoeopathic literature of India and abroad, prepared by homoeopathic pharmacy techniques (excluding parenteral injections).',
                ],
                [
                  'Second Schedule (Item 4A — Standards)',
                  'Mandates that homoeopathic medicines comply with standards laid down in the Homoeopathic Pharmacopoeia of India (HPI), or if not in HPI, in HPUS, BHP, or GHP (Schwabe).',
                ],
                [
                  'Part VI-A (Rules 67-A to 67-H) — Sale Licence',
                  'Regulates retail and wholesale sale of homoeopathic medicines: Licence in Form 20-C (retail) and Form 20-D (wholesale); premises must be clean, hygienic, and supervised by competent personnel; drugs must be sold in original sealed containers of licensed manufacturers.',
                ],
                [
                  'Part VII-A (Rules 85-A to 85-I) — Manufacturing Licence',
                  'Governs manufacture of homoeopathic medicines & mother tinctures: Licence in Form 25-C (application in Form 24-C); requires qualified technical staff (BHMS / B.Pharm / Science graduate with pharmacy experience) and inspection by Licensing Authority.',
                ],
                [
                  'Schedule M-I (Good Manufacturing Practices — GMP)',
                  'Prescribes mandatory factory premises, hygiene, dedicated rooms for mother tinctures, potentization, bottling, quality-control laboratory, equipment, raw material testing, and batch manufacturing records.',
                ],
                [
                  'Rule 106-A — Labelling Standards',
                  'Every container must prominently bear the words “Homoeopathic Medicine”, official pharmacopoeial name, potency, alcohol content (% v/v if >12% / as prescribed), batch number, manufacturing licence number (Mfg. Lic. No.), name & address of manufacturer, and net content.',
                ],
                [
                  'Rule 106-B — Prohibition of Certain Claims / Packing',
                  'Restricts pack sizes of high-alcohol mother tinctures/dilutions (>12% alcohol) generally to ≤30 mL (except for licensed hospitals/dispensaries) to prevent alcohol misuse as intoxicants.',
                ],
                [
                  'Schedule K (Exemptions)',
                  'Provides limited exemption for registered homoeopathic practitioners preparing/dispensing medicines strictly for their own patients (not for open retail sale).',
                ],
              ],
            },
          },
          {
            heading: '3. Regulatory Enforcement & Penalties',
            bullets: [
              'Regulatory Bodies: Central Drugs Standard Control Organization (CDSCO), Ministry of AYUSH, State Drug Licensing Authorities, Homoeopathic Pharmacopoeia Laboratory (PCIM&H, Ghaziabad), and Drug Inspectors.',
              'Offences & Penalties: Manufacture or sale of spurious, adulterated, misbranded, or unlicensed homoeopathic medicines attracts licence cancellation, seizure of stock, fines, and imprisonment under Sections 18 & 27 of the Act.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: MGGAU_2026_HP_VERBATIM,
};
