import type { UniversityPyqPaper } from '../types/academy';
import { MGGAU_2026_PB1_PAPER, MGGAU_2026_PB1_SOLUTION } from './firstProf/mggau2026Pb1';
import { MGGAU_2026_PB2_PAPER, MGGAU_2026_PB2_SOLUTION } from './firstProf/mggau2026Pb2';
import { MGGAU_2026_HP_PAPER, MGGAU_2026_HP_SOLUTION } from './firstProf/mggau2026Hp';
import { MGGAU_2026_OM1_PAPER, MGGAU_2026_OM1_SOLUTION } from './firstProf/mggau2026Om1';
import {
  MGGAU_2026_ANATOMY_P2_PAPER,
  MGGAU_2026_ANATOMY_P2_SOLUTION,
} from './firstProf/mggau2026AnatomyPage2';
import {
  SPM_2017_2020_PAPERS,
  SPM_2017_2020_SOLUTIONS,
} from './finalProf/spmPapers2017To2020';
import {
  SPM_2013_2016_PAPERS,
  SPM_2013_2016_SOLUTIONS,
} from './finalProf/spmPapers2013To2016';
import {
  SPM_2010_2012_PAPERS,
  SPM_2010_2012_SOLUTIONS,
} from './finalProf/spmPapers2010To2012';

export type SubjectiveQuestionType =
  | 'short_answer'
  | 'long_answer'
  | 'short_note'
  | 'differentiate'
  | 'definition'
  | 'case_based';

export interface UniversityPyqMcqEntry {
  number: number;
  question: string;
  options: Array<{ key: 'a' | 'b' | 'c' | 'd'; text: string }>;
  correctOption: 'a' | 'b' | 'c' | 'd';
  correctAnswer: string;
  explanation: string;
  reference: string;
  needsVerificationNote?: string;
}

export interface UniversityPyqEssayEntry {
  number: number;
  question: string;
  subLines?: string[];
  marks: number;
  questionType?: SubjectiveQuestionType;
  editorialNote?: string;
  needsVerificationNote?: string;
  answerSections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    table?: {
      headers: string[];
      rows: string[][];
    };
    diagram?: {
      title: string;
      ascii: string;
      caption?: string;
    };
  }>;
}

export interface UniversityPyqSolutionRecord {
  paperId: string;
  header: {
    universityLine: string;
    locationLine: string;
    examLine: string;
    subjectCodeLine: string;
    paperNameLine: string;
    timeLine: string;
    marksLine: string;
    generalNote: string;
  };
  originalPageImages: Array<{ label: string; url: string }>;
  sectionA: {
    heading: string;
    subheading: string;
    instruction: string;
    questions: UniversityPyqMcqEntry[];
  };
  sectionB: {
    heading: string;
    subheading: string;
    instruction: string;
    questions: UniversityPyqEssayEntry[];
  };
  sectionC: {
    heading: string;
    subheading: string;
    instruction: string;
    questions: UniversityPyqEssayEntry[];
  };
  verbatimPlainText: string;
}

export const VERIFIED_UPLOADED_UNIVERSITY_PAPERS: UniversityPyqPaper[] = [
  {
    id: 'mggau-2026-bhms-1st-homug-hmm-1',
    streamId: 'homoeopathy',
    course: 'BHMS',
    profYear: 'first_prof',
    universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
    examYear: 2026,
    examSession: 'Not Specified on Paper',
    examType: 'Not Specified',
    paperNumber: 'HomUG-HMM-1',
    subjectCode: 'HomUG-HMM-I',
    subjectName: 'Homoeopathic Materia Medica — I',
    title: 'Homeopathic Materia Medica (HomUG-HMM-1) — B.H.M.S. Ist Professional Examination 2026',
    pdfUrl: '',
    pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-HomUG-HMM-1-Homeopathic-Materia-Medica.pdf',
    fileSizeBytes: 0,
    notes:
      'Pipri, Bhathat, Gorakhpur · Time: 3 Hours · Min Marks: 50, Max Marks: 100 · Subject Code: HomUG-HMM-1 · 10 MCQs + 13 Subjective Questions (8 SAQ + 5 LAQ)',
    approvalStatus: 'published',
    authorUid: 'verified-university-upload',
  },
  MGGAU_2026_PB1_PAPER,
  MGGAU_2026_PB2_PAPER,
  MGGAU_2026_HP_PAPER,
  MGGAU_2026_OM1_PAPER,
  MGGAU_2026_ANATOMY_P2_PAPER,
  ...SPM_2017_2020_PAPERS,
  ...SPM_2013_2016_PAPERS,
  ...SPM_2010_2012_PAPERS,
];

const MGGAU_2026_HMM1_VERBATIM = `MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY
Pipri, Bhathat, Gorakhpur.
B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026
Subject Code – HomUG-HMM-1
Paper Name– Homeopathic Materia Medica
Time : 3 Hours]                                                [Minimum Marks : 50, Maximum Marks : 100

Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.

Section-A
(Multiple Choice Questions)
This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.

1. The bowels are moved as if by spasmodic jerks, “coming out like a shot”; as soon as patient eats, drinks, or even while eating, is the indication of
a. Arsenicum album
b. Aloe socotrina
c. Croton tiglium
d. Coffea cruda

2. Keynote Symptoms are
a. Peculiar, rare, uncommon, and characteristic.
b. Can originate from generalities, mental symptoms, causations, or specific modalities.
c. Help differentiate one remedy from others.
d. All are true.

3. Acrid, excoriating discharges and constant picking at the nose until it bleeds, the most suitable medicine is
a. Arnica montana
b. Arum triphyllum
c. Calendula officinalis
d. Ammonium carbonicum

4. All the stomach and abdominal symptoms of this Biochemic drug are worse after taking fatty food, pastry, or any rich food
a. Ferrum phosphoricum
b. Natrum phosphoricum
c. Calcarea phosphorica
d. Kali muriaticum

5. The author of “The Guiding symptoms of our Materia Medica” is
a. T. F. Allen
b. C. F. S. Hahnemann
c. C. Hering
d. J. H. Clarke

6. Bad effects: from loss of sleep, mental excitement and night watching is indication of
a. Chamomilla
b. Cocculus indicus
c. Cina maritima
d. Arnica montana

7. The remedy for first stage of all febrile disturbances and inflammations before exudation sets in, is
a. Kalium sulphuricum
b. Ferrum phosphoricum
c. Kalium muriaticum
d. Calcarea sulphurica

8. The anticipation of any unusual ordeal, preparing for church, theatre, or to meet an engagement, brings on diarrhoea, is present in
a. Gelsemium semipervirens
b. Dioscorea villosa
c. Colocynthis
d. Lycopodium clavatum

9. Fragmenta de viribus medicamentorum positivis, sive in sano corpora, humano observatis is a ____________ publication.
a. Greek
b. English
c. Latin
d. German

10. Colocynth, belongs to family
a. Cucurbitaceae
b. Solanaceae
c. Compositae
d. Rubiaceae

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. Describe the respiratory symptoms of Drosera Rotundifolia.
12. Differentiate the injury of Calendula with that of Arnica.
13. Discuss the scope and limitations of Homoeopathic Materia Medica.
14. Define Doctrine of signature with examples. Explain its relevance with Homoeopathy.
15. Define the mental symptoms of Antimonion crudum.
16. Who gave the Biochemic tissue salts. What is the principle behind the use of these tissue salts, explain with examples.
17. Describe the physio-chemical relation of Calcarea Phosphorica.
18. Compare and contrast the child of Cina maritima and Chamomilla.

Section- C
Long Answer Question
All questions are compulsory: Each question carries 10 Makrs.

19. Describe the Pen Picture of Lycopodium clavatum under the following head -
Common name and family
Constitution and Thermal relation
Guiding key symptoms- Mental and Physical
Modalities
Drug relationship

20. Describe the characteristic indications, headache, paralysis and modalities of Gelsemium semipervirens in detail.
21. Describe the types of Homoeopathic materia medica in detail with examples.
22. Describe the symptomatology of biochemic salt Magnesia Phosphorica. Justify its anti-spasmodic character in correlation with its physiologico-chemical action.
23. Define ‘Materia Medica’. List the various sources of Homoeopathic materia medica.

*****`;

export const UNIVERSITY_PYQ_SOLUTIONS: Record<string, UniversityPyqSolutionRecord> = {
  'mggau-2026-bhms-1st-homug-hmm-1': {
    paperId: 'mggau-2026-bhms-1st-homug-hmm-1',
    header: {
      universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY',
      locationLine: 'Pipri, Bhathat, Gorakhpur.',
      examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026',
      subjectCodeLine: 'Subject Code – HomUG-HMM-1',
      paperNameLine: 'Paper Name– Homeopathic Materia Medica',
      timeLine: 'Time : 3 Hours]',
      marksLine: '[Minimum Marks : 50, Maximum Marks : 100',
      generalNote:
        'Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.',
    },
    originalPageImages: [
      {
        label: 'Original Question Paper — Page 1 (Header & Section A: Q1–Q8)',
        url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.01_cbce3f66.jpeg',
      },
      {
        label: 'Original Question Paper — Page 2 (Q9–Q10, Section B & Section C)',
        url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.02_d283d64f.jpeg',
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
          question:
            'The bowels are moved as if by spasmodic jerks, “coming out like a shot”; as soon as patient eats, drinks, or even while eating, is the indication of',
          options: [
            { key: 'a', text: 'Arsenicum album' },
            { key: 'b', text: 'Aloe socotrina' },
            { key: 'c', text: 'Croton tiglium' },
            { key: 'd', text: 'Coffea cruda' },
          ],
          correctOption: 'c',
          correctAnswer: 'Croton tiglium',
          explanation:
            'Croton tiglium is classically indicated for sudden, forcible, yellow watery stool expelled in spasmodic jerks (“coming out like a shot”), aggravated immediately after eating, drinking, or even while eating.',
          reference: 'H.C. Allen — Keynotes and Characteristics',
        },
        {
          number: 2,
          question: 'Keynote Symptoms are',
          options: [
            { key: 'a', text: 'Peculiar, rare, uncommon, and characteristic.' },
            {
              key: 'b',
              text: 'Can originate from generalities, mental symptoms, causations, or specific modalities.',
            },
            { key: 'c', text: 'Help differentiate one remedy from others.' },
            { key: 'd', text: 'All are true.' },
          ],
          correctOption: 'd',
          correctAnswer: 'All are true.',
          explanation:
            'Grounded in Aphorism 153 of Hahnemann’s Organon and developed by H.N. Guernsey and H.C. Allen, keynote symptoms are peculiar, rare, uncommon, and characteristic features arising from mental states, generalities, causations, or modalities that differentiate closely related remedies.',
          reference: 'Organon of Medicine (Aph. 153) & H.C. Allen',
        },
        {
          number: 3,
          question:
            'Acrid, excoriating discharges and constant picking at the nose until it bleeds, the most suitable medicine is',
          options: [
            { key: 'a', text: 'Arnica montana' },
            { key: 'b', text: 'Arum triphyllum' },
            { key: 'c', text: 'Calendula officinalis' },
            { key: 'd', text: 'Ammonium carbonicum' },
          ],
          correctOption: 'b',
          correctAnswer: 'Arum triphyllum',
          explanation:
            'Arum triphyllum produces intensely acrid, excoriating nasal and oral discharges that make the nostrils, lips, and corners of the mouth raw and sore, causing constant picking at the nose and lips until they bleed.',
          reference: 'H.C. Allen’s Keynotes & Boericke’s Pocket Manual',
        },
        {
          number: 4,
          question:
            'All the stomach and abdominal symptoms of this Biochemic drug are worse after taking fatty food, pastry, or any rich food',
          options: [
            { key: 'a', text: 'Ferrum phosphoricum' },
            { key: 'b', text: 'Natrum phosphoricum' },
            { key: 'c', text: 'Calcarea phosphorica' },
            { key: 'd', text: 'Kali muriaticum' },
          ],
          correctOption: 'd',
          correctAnswer: 'Kali muriaticum',
          explanation:
            'In Boericke & Dewey’s Twelve Tissue Remedies of Schüssler (under Kali muriaticum Modalities), all stomach and abdominal symptoms are characteristically worse after taking fatty food, pastry, or any rich food.',
          reference: 'Boericke & Dewey — The Twelve Tissue Remedies of Schüssler',
        },
        {
          number: 5,
          question: 'The author of “The Guiding symptoms of our Materia Medica” is',
          options: [
            { key: 'a', text: 'T. F. Allen' },
            { key: 'b', text: 'C. F. S. Hahnemann' },
            { key: 'c', text: 'C. Hering' },
            { key: 'd', text: 'J. H. Clarke' },
          ],
          correctOption: 'c',
          correctAnswer: 'C. Hering',
          explanation:
            'Dr. Constantine Hering authored The Guiding Symptoms of Our Materia Medica (10 volumes, 1879–1891), integrating pure proving data with clinically verified guiding symptoms.',
          reference: 'C. Hering — The Guiding Symptoms (1879–1891)',
        },
        {
          number: 6,
          question:
            'Bad effects: from loss of sleep, mental excitement and night watching is indication of',
          options: [
            { key: 'a', text: 'Chamomilla' },
            { key: 'b', text: 'Cocculus indicus' },
            { key: 'c', text: 'Cina maritima' },
            { key: 'd', text: 'Arnica montana' },
          ],
          correctOption: 'b',
          correctAnswer: 'Cocculus indicus',
          explanation:
            'Cocculus indicus is a chief remedy for ailments resulting from loss of sleep, mental excitement, and prolonged night watching (e.g., nursing the sick), producing marked prostration, vertigo, and nausea.',
          reference: 'H.C. Allen — Keynotes and Characteristics',
        },
        {
          number: 7,
          question:
            'The remedy for first stage of all febrile disturbances and inflammations before exudation sets in, is',
          options: [
            { key: 'a', text: 'Kalium sulphuricum' },
            { key: 'b', text: 'Ferrum phosphoricum' },
            { key: 'c', text: 'Kalium muriaticum' },
            { key: 'd', text: 'Calcarea sulphurica' },
          ],
          correctOption: 'b',
          correctAnswer: 'Ferrum phosphoricum',
          explanation:
            'In Schüssler’s Biochemic therapeutics, Ferrum phosphoricum corresponds to the first (congestive/hyperaemic) stage of all febrile disturbances and inflammations before exudation begins (Kali mur. follows in the second stage of fibrinous exudation).',
          reference: 'Boericke & Dewey — The Twelve Tissue Remedies of Schüssler',
        },
        {
          number: 8,
          question:
            'The anticipation of any unusual ordeal, preparing for church, theatre, or to meet an engagement, brings on diarrhoea, is present in',
          options: [
            { key: 'a', text: 'Gelsemium semipervirens' },
            { key: 'b', text: 'Dioscorea villosa' },
            { key: 'c', text: 'Colocynthis' },
            { key: 'd', text: 'Lycopodium clavatum' },
          ],
          correctOption: 'a',
          correctAnswer: 'Gelsemium semipervirens (standard spelling: Gelsemium sempervirens)',
          explanation:
            'Gelsemium is classically indicated for painless diarrhoea and trembling triggered by fright, bad news, stage fright, or anticipation of any unusual ordeal such as preparing for church, theatre, or meeting an engagement.',
          reference: 'H.C. Allen — Keynotes and Characteristics',
        },
        {
          number: 9,
          question:
            'Fragmenta de viribus medicamentorum positivis, sive in sano corpora, humano observatis is a ____________ publication.',
          options: [
            { key: 'a', text: 'Greek' },
            { key: 'b', text: 'English' },
            { key: 'c', text: 'Latin' },
            { key: 'd', text: 'German' },
          ],
          correctOption: 'c',
          correctAnswer: 'Latin',
          explanation:
            'Published in 1805 in Leipzig by Dr. Samuel Hahnemann, Fragmenta de viribus medicamentorum positivis, sive in sano corpore humano observatis was written in Latin and represents the earliest work of Homoeopathic Materia Medica (27 medicines).',
          reference: 'S. Hahnemann (1805), Leipzig',
        },
        {
          number: 10,
          question: 'Colocynth, belongs to family',
          options: [
            { key: 'a', text: 'Cucurbitaceae' },
            { key: 'b', text: 'Solanaceae' },
            { key: 'c', text: 'Compositae' },
            { key: 'd', text: 'Rubiaceae' },
          ],
          correctOption: 'a',
          correctAnswer: 'Cucurbitaceae',
          explanation:
            'Colocynthis (Citrullus colocynthis — Bitter Cucumber / Bitter Apple) belongs to the botanical family Cucurbitaceae (Gourd family).',
          reference: 'Boericke’s Pocket Manual & Homoeopathic Pharmacopoeia',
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
          question: 'Describe the respiratory symptoms of Drosera Rotundifolia.',
          marks: 5,
          answerSections: [
            {
              heading: 'Introduction',
              bullets: [
                'Common Name: Sundew | Family: Droseraceae.',
                'Drosera rotundifolia has a deep, specific affinity for the larynx, trachea, and bronchi; Hahnemann regarded it as a chief remedy for whooping cough (pertussis) and laryngeal phthisis.',
              ],
            },
            {
              heading: 'Characteristic Respiratory Symptoms',
              bullets: [
                'Spasmodic Paroxysmal Cough: Deep-sounding, hoarse, barking cough resembling a trumpet tone or crowing; paroxysms follow so rapidly that the patient can scarcely catch their breath.',
                'Choking & Vomiting: Suffocative fits end in retching, gagging, and vomiting of food followed by tenacious mucus.',
                'Laryngeal Sensations: Constant tickling in the larynx as if from a feather or crumb; rough, scraping, dry sensation deep in the fauces and larynx with constriction of chest.',
                'Voice (Clergyman’s Sore Throat): Deep, hoarse, cracked, toneless voice requiring great effort to speak; laryngeal tuberculosis with rapid emaciation.',
                'Chest & Concomitants: Stitching/bruised pain in chest and hypochondria—patient holds chest/sides with both hands while coughing; epistaxis and bleeding from mouth during violent fits; cold sweat on forehead and cyanotic face.',
                'Expectoration: Dry cough at night; yellow, bitter, offensive, or blood-streaked mucopurulent sputum in the morning.',
              ],
            },
            {
              heading: 'Modalities',
              bullets: [
                'Aggravation (<): After midnight, immediately on lying down in bed (as soon as head touches pillow), warmth of bed, talking, singing, laughing, weeping, drinking, and after measles.',
                'Amelioration (>): Open air, sitting up, and supporting/pressing chest with hands.',
              ],
            },
          ],
        },
        {
          number: 12,
          question: 'Differentiate the injury of Calendula with that of Arnica.',
          marks: 5,
          answerSections: [
            {
              heading: 'Comparison Table (Calendula officinalis vs. Arnica montana)',
              paragraphs: [
                'Both belong to the Compositae family and are leading homoeopathic vulnerary remedies, yet their injury profiles are sharply distinct (H.C. Allen, Boericke, Kent):',
              ],
              table: {
                headers: ['Feature', 'Calendula officinalis', 'Arnica montana'],
                rows: [
                  [
                    'Type of Injury',
                    'Open, incised, lacerated, torn, or jagged wounds with skin broken and loss of soft tissue.',
                    'Blunt, closed injuries, bruises, contusions, sprains, and concussions with skin generally intact.',
                  ],
                  [
                    'Cause / Mechanism',
                    'Cuts, surgical incisions, torn muscles/tendons, perineal lacerations, gunshot wounds, ulcers.',
                    'Falls, blows, blunt trauma, mechanical shock, over-exertion, brain/spinal concussion.',
                  ],
                  [
                    'Pain & Sensation',
                    'Pain is excessive and completely out of proportion to the injury; raw, smarting soreness.',
                    'Sore, lame, bruised feeling all over the body as if beaten; bed feels too hard.',
                  ],
                  [
                    'Tissue Action',
                    'Acts as a homoeopathic antiseptic; promotes healthy granulation, prevents suppuration, controls capillary oozing, favors healing by first intention.',
                    'Promotes absorption of extravasated blood (ecchymosis/haematoma), resolves venous stasis, prevents traumatic sepsis/shock.',
                  ],
                  [
                    'Mental State',
                    'Nervous, chilly, easily frightened; dread of pain near open wound.',
                    'Fear of being approached or touched lest struck; insists “nothing is the matter with me” even when badly hurt.',
                  ],
                  [
                    'External Application',
                    'Safe externally (aqueous/lotion/succus) on open, raw, bleeding wounds.',
                    'Tincture must NOT be applied to broken/abraded skin (risk of erysipelatous dermatitis).',
                  ],
                ],
              },
            },
          ],
        },
        {
          number: 13,
          question: 'Discuss the scope and limitations of Homoeopathic Materia Medica.',
          marks: 5,
          answerSections: [
            {
              heading: 'Definition',
              paragraphs: [
                'Homoeopathic Materia Medica is the systematically arranged record of pure pathogenetic effects of drugs obtained through drug provings on healthy human beings, supplemented by toxicological data and clinically verified symptoms.',
              ],
            },
            {
              heading: 'Scope of Homoeopathic Materia Medica',
              bullets: [
                'Curative Prescribing (Similia Similibus Curentur): Supplies complete mental, physical general, and particular symptoms with modalities for selecting the individualized simillimum.',
                'Acute & Chronic Miasmatic Care: Covers rapid acute illnesses as well as deep constitutional chronic miasmatic disorders.',
                'Functional & Psychosomatic Disorders: Addresses dynamic functional disturbances before irreversible structural lesions form.',
                'Preventive / Prophylactic Role: Guides selection of genus epidemicus and reduces constitutional susceptibility.',
                'Palliative Support: Provides gentle relief in incurable or advanced structural conditions.',
                'Enduring Scientific Validity: Pure human proving data remain timelessly applicable.',
              ],
            },
            {
              heading: 'Limitations of Homoeopathic Materia Medica',
              bullets: [
                'Surgical & Mechanical Conditions: Cannot replace surgical correction, fracture reduction, removal of foreign bodies, or mechanical obstructions.',
                'Irreversible Structural Pathology: Cannot regenerate destroyed organs or reverse end-stage tissue necrosis (limited to palliation).',
                'Deficiency & Maintaining Causes: Severe nutritional deficiencies or ongoing toxic/environmental maintaining causes require direct correction/removal.',
                'Incomplete Provings: Several minor remedies have fragmentary provings or unverified clinical additions.',
                'Emergency Interventions: Acute catastrophic emergencies (massive haemorrhage, acute poisoning needing antidotes/lavage, airway obstruction) require urgent emergency care.',
              ],
            },
          ],
        },
        {
          number: 14,
          question:
            'Define Doctrine of signature with examples. Explain its relevance with Homoeopathy.',
          marks: 5,
          answerSections: [
            {
              heading: 'Definition',
              paragraphs: [
                'The Doctrine of Signature (Signatura Rerum) is an ancient concept elaborated by Paracelsus (16th century) and Giambattista della Porta, stating that nature stamps every medicinal plant, mineral, or animal substance with an external physical “signature” (color, shape, habitat, odor, or growth pattern) indicating the organ or disease it cures.',
              ],
            },
            {
              heading: 'Classical Examples',
              bullets: [
                'Chelidonium majus: Bright yellow sap resembling bile — liver and jaundice affections.',
                'Euphrasia officinalis (Eyebright): Flower bears a pupil-like dark spot — eye and conjunctival affections.',
                'Hypericum perforatum: Fine leaf venation resembling nerve networks — injuries to nerves and nerve-rich parts.',
                'Sanguinaria canadensis (Bloodroot): Blood-red root juice — congestive headaches, flushes of heat, haemorrhagic tendencies.',
                'Arnica montana: Grows on steep, rocky mountain slopes prone to falls — blunt trauma, bruises, and falls.',
              ],
            },
            {
              heading: 'Relevance with Homoeopathy',
              bullets: [
                'Rejected as a Prescribing Basis: Dr. Samuel Hahnemann firmly rejected the Doctrine of Signature as speculative and unscientific. In Homoeopathy, healthy human drug proving (Organon, Aphorisms 105–145) is the sole authentic basis of medicinal knowledge.',
                'Permissible Role as a Mnemonic Aid: Classical teachers (Farrington, Clarke) noted that correspondences observed AFTER scientific proving can serve only as study mnemonics to remember a remedy’s sphere of action—never as proof of therapeutic power.',
              ],
            },
          ],
        },
        {
          number: 15,
          question: 'Define the mental symptoms of Antimonion crudum.',
          marks: 5,
          editorialNote:
            'Printed as “Antimonion crudum” on the original question paper; standard homoeopathic spelling is Antimonium crudum (Black Sulphide of Antimony).',
          answerSections: [
            {
              heading: 'Characteristic Mental Picture (H.C. Allen, Kent, Boericke)',
              bullets: [
                'Aversion to Being Looked At or Touched: Fretful, peevish, cross, sulky child who cannot bear to be looked at, spoken to, or touched; screams when bathed in cold water.',
                'Sentimental & Romantic Mood in Moonlight: Intense sentimental, romantic, poetic ecstasy—especially in moonlight; ailments from disappointed love.',
                'Sadness, Weeping & Loathing of Life: Great sadness and weeping in the evening; loathing of life with suicidal impulse (by drowning or shooting — Kent).',
                'Sulkiness & Obstinacy: Taciturn, refuses to answer, easily offended, angry without apparent cause; wishes to be left undisturbed.',
                'Link with Gastric & Thermal States: Crossness and depression closely accompany gastric upsets (thick milk-white tongue), over-eating, sun/radiant heat, or suppressed eruptions.',
              ],
            },
            {
              heading: 'Mental Modalities',
              bullets: [
                'Aggravation (<): Being looked at or touched, moonlight, radiant heat/sun, cold bathing, over-eating.',
                'Amelioration (>): Open air, rest, warm bath.',
              ],
            },
          ],
        },
        {
          number: 16,
          question:
            'Who gave the Biochemic tissue salts. What is the principle behind the use of these tissue salts, explain with examples.',
          marks: 5,
          answerSections: [
            {
              heading: 'Founder',
              paragraphs: [
                'The Biochemic System of Medicine (Twelve Tissue Remedies) was introduced in 1873 by Dr. Wilhelm Heinrich Schüssler (1821–1898), a German physician and homoeopath from Oldenburg, Germany.',
              ],
            },
            {
              heading: 'Fundamental Principle',
              bullets: [
                'Cellular Mineral Basis: Every living cell requires organic matter, water, and 12 essential inorganic mineral salts in proper quantity and molecular motion.',
                'Concept of Disease: Disease arises from a deficiency or disturbance in the molecular equilibrium of one or more of these 12 inorganic cell salts in specific tissues.',
                'Therapeutic Law: Health is restored by supplying the deficient tissue salt in finely triturated micro-doses (decimal potencies such as 3X, 6X, 12X) capable of direct cellular absorption to re-establish molecular balance.',
              ],
            },
            {
              heading: 'Examples',
              bullets: [
                'Ferrum phosphoricum: Essential for oxygen transport and vascular wall tone; deficiency causes hyperaemia/congestion → given in the first stage of fever and inflammation before exudation.',
                'Magnesia phosphorica: Essential for white nerve fibers and muscle cells; deficiency causes nerve irritability and muscular spasms → given in warm water for cramps, colic, and neuralgia.',
                'Calcarea phosphorica: Essential for ossification and new cell growth; deficiency causes rickets, delayed dentition, and slow fracture union → restores bone and cellular nutrition.',
              ],
            },
          ],
        },
        {
          number: 17,
          question: 'Describe the physio-chemical relation of Calcarea Phosphorica.',
          marks: 5,
          answerSections: [
            {
              heading: 'Introduction',
              paragraphs: [
                'Calcarea phosphorica (Phosphate of Lime, Ca₃(PO₄)₂) is the most abundant inorganic tissue salt in the human body and the primary biochemic salt governing cellular growth, ossification, and nutrition (Boericke & Dewey).',
              ],
            },
            {
              heading: 'Physio-Chemical Distribution & Actions',
              bullets: [
                'Bones & Teeth: Forms the primary structural mineral matrix of bones and teeth; indispensable for ossification of fontanelles/sutures, long-bone growth, dentition, and callus formation in fractures.',
                'Affinity for Albumen (Cell Builder): Unites chemically with albumen (proteins) to form the structural foundation of new tissue cells wherever active proliferation or repair occurs.',
                'Blood & Digestion: Present in red blood corpuscles, blood plasma, and gastric juice; aids digestion, nutrient assimilation, haematopoiesis, and convalescence.',
              ],
            },
            {
              heading: 'Effects of Physio-Chemical Deficiency',
              bullets: [
                'Defective Ossification: Open or reopening fontanelles, delayed/difficult dentition, rickets, soft/brittle bones, spinal curvature, non-union of fractures.',
                'Impaired Nutrition: Emaciation, flabby/sunken abdomen, delayed walking, anaemia, school-girl’s headache, slow convalescence.',
                'Unassimilated Albumen Loss: Free albumen is excreted via mucous membranes (albuminous leucorrhoea, chronic catarrh) or kidneys (albuminuria).',
              ],
            },
          ],
        },
        {
          number: 18,
          question: 'Compare and contrast the child of Cina maritima and Chamomilla.',
          marks: 5,
          answerSections: [
            {
              heading: 'Points of Similarity (Comparison)',
              bullets: [
                'Both belong to the Compositae family and represent classic irritable, cross, fretful, hard-to-please children.',
                'Both demand objects and throw them away when offered.',
                'Both suffer from restless, screaming sleep and may show one cheek red and hot while the other is pale and cold.',
              ],
            },
            {
              heading: 'Points of Contrast (Differentiation)',
              table: {
                headers: ['Feature', 'Cina maritima Child', 'Chamomilla Child'],
                rows: [
                  [
                    'Primary Sphere / Cause',
                    'Helminthiasis (worm affections), nervous irritation, reflex convulsions.',
                    'Dentition (teething troubles), colic, earache, ailments from anger/vexation.',
                  ],
                  [
                    'Carrying & Touch',
                    'Cannot bear to be touched, looked at, or caressed; strikes/kicks even when carried; wants vigorous rocking yet remains unappeased.',
                    'Quiet ONLY when carried continuously over the shoulder and soothed; screams immediately when put down.',
                  ],
                  [
                    'Pain Sensitivity',
                    'Irritability arises chiefly from constant internal worm/nervous irritation and obstinacy.',
                    'Extreme oversensitiveness to pain—pain feels unbearable, driving the child frantic/furious.',
                  ],
                  [
                    'Face & Nose Signs',
                    'Sickly pale face with dark bluish rings around eyes and pallor around mouth; constantly bores/picks at nose until it bleeds.',
                    'One cheek bright red and hot, the other pale and cold; profuse hot sweat on scalp.',
                  ],
                  [
                    'Appetite & Stool',
                    'Canine ravenous hunger even immediately after a full meal; craves sweets; grinds teeth at night.',
                    'Thirsty for cold water; teething diarrhoea—green, watery, hot stools smelling like rotten eggs (chopped eggs and spinach).',
                  ],
                  [
                    'Sleep & Urine',
                    'Sleeps better on abdomen or knee-elbow position; urine turns milky white on standing.',
                    'Sleepless from pain/earache; uncovers feet at night (burning soles); worse around 9 P.M.',
                  ],
                ],
              },
            },
          ],
        },
      ],
    },
    sectionC: {
      heading: 'Section- C',
      subheading: 'Long Answer Question',
      instruction: 'All questions are compulsory: Each question carries 10 Makrs.',
      questions: [
        {
          number: 19,
          question:
            'Describe the Pen Picture of Lycopodium clavatum under the following head -',
          subLines: [
            'Common name and family',
            'Constitution and Thermal relation',
            'Guiding key symptoms- Mental and Physical',
            'Modalities',
            'Drug relationship',
          ],
          marks: 10,
          answerSections: [
            {
              heading: '1. Common Name and Family',
              bullets: [
                'Scientific Name: Lycopodium clavatum (prepared from the spores of the plant).',
                'Common Names: Club Moss, Wolf’s Claw, Vegetable Sulphur.',
                'Family: Lycopodiaceae | Prover: Dr. Samuel Hahnemann (The Chronic Diseases).',
                'Miasmatic Background: Deep-acting tri-miasmatic polychrest (predominantly Psoric and Sycotic).',
              ],
            },
            {
              heading: '2. Constitution and Thermal Relation',
              bullets: [
                'Constitution: Intellectually keen and sharp, but physically frail and weak; upper part of body emaciated while lower part is semi-dropsical/heavy. Prematurely aged face with deep forehead furrows, sallow complexion, premature greying, and brownish spots on temples. Predisposed to lithic (uric) acid diathesis, hepatic/gastric weakness, and renal calculi.',
                'Thermal Relation: Predominantly chilly (sensitive to cold air, desires warm food and warm drinks), yet displays warm local features—desires cool open air for headache, cannot bear stuffy rooms, burning palms/soles, or one foot hot and the other cold.',
              ],
            },
            {
              heading: '3. Guiding Key Symptoms — Mental',
              bullets: [
                'Lack of Self-Confidence & Anticipatory Anxiety: Intense dread of undertaking new tasks, exams, or public speaking, fearing failure; yet performs capably once started.',
                'Dictatorial at Home, Timid Outside: Domineering, haughty, intolerant of contradiction with family/subordinates, yet polite and yielding with superiors.',
                'Fear of Being Alone (Yet Averse to Company): Wants someone present in the next room for reassurance, but dislikes active conversation.',
                'Weeping from Gratitude: Easily moved to tears when thanked or praised.',
                'Intellectual Confusion: Failing memory, uses wrong words or syllables, misplaces letters while writing.',
              ],
            },
            {
              heading: '4. Guiding Key Symptoms — Physical',
              bullets: [
                'Right-Sidedness & Direction: Complaints begin on the right side and extend to the left (tonsillitis, hernia, renal/ovarian pain, pneumonia).',
                'Characteristic Time Aggravation: Marked worsening of complaints between 4:00 P.M. and 8:00 P.M.',
                'Gastrointestinal & Hepatic: Canine hunger yet early satiety after a few mouthfuls; excessive lower-abdominal flatulence with loud rumbling and intolerance of tight clothing around waist; strong craving for sweets and hot drinks.',
                'Urinary (Lithic Acid Diathesis): Red sand (brick-dust sediment) in clear urine; child cries before urinating with relief once flow starts; right-sided renal colic.',
                'Respiratory & Generalities: Fan-like motion of alae nasi in pneumonia/dyspnoea; one foot hot and the other cold; sleeps with half-open eyes and wakes cross/unrefreshed.',
              ],
            },
            {
              heading: '5. Modalities',
              bullets: [
                'Aggravation (<): 4:00 P.M. to 8:00 P.M.; lying on right/painful side; warm/stuffy room; tight waistband; oysters, cabbage, beans, onions, cold food/drinks; waking from sleep; contradiction.',
                'Amelioration (>): Warm food and hot drinks; cool open air; uncovering the head; gentle walking/motion; eructations and passing flatus; after midnight.',
              ],
            },
            {
              heading: '6. Drug Relationship',
              bullets: [
                'Complementary: Iodium (deeply complementary), Chelidonium (hepatic), Lachesis.',
                'Classical Antipsoric Trio: Calcarea carb. → Lycopodium → Sulphur (follows Calcarea and Sulphur well).',
                'Inimical: Coffea cruda (classical note: avoid following Lycopodium directly with Sulphur without an intermediate remedy).',
                'Antidotes: Camphora, Pulsatilla, Causticum, Aconite, Graphites.',
                'Compare: Carbo veg. & China (flatulence); Chelidonium & Nux vomica (liver); Silicea & Gelsemium (anticipatory anxiety); Sarsaparilla & Berberis (renal sand).',
              ],
            },
          ],
        },
        {
          number: 20,
          question:
            'Describe the characteristic indications, headache, paralysis and modalities of Gelsemium semipervirens in detail.',
          marks: 10,
          editorialNote:
            'Printed as “Gelsemium semipervirens” on the paper; standard botanical name is Gelsemium sempervirens (Yellow Jasmine, Family: Loganiaceae).',
          answerSections: [
            {
              heading: '1. Introduction & Sphere of Action',
              paragraphs: [
                'Gelsemium sempervirens acts principally upon the central nervous system (motor spinal cord & cranial nerves) and vasomotor centers, producing muscular prostration, motor paralysis, trembling, mental apathy, and passive venous congestion.',
              ],
            },
            {
              heading: '2. Characteristic Indications',
              bullets: [
                'The Four “D’s”: Dizziness (occipital vertigo with dim vision), Drowsiness (heavy soporific sleepiness), Dullness (mental stupor/apathy, wants to be left alone), and Drooping/Trembling (heavy ptosis and trembling of hands, tongue, and limbs).',
                'Ailments from Emotions & Anticipation: Bad effects of fright, fear, sudden bad news, stage fright, or anticipating an ordeal (church, theatre, exams, engagements) bringing on trembling, weakness, and painless diarrhoea.',
                'Complete Muscular Prostration: Muscles refuse to obey the will; great heaviness of limbs and body.',
                'Thirstless Influenza / Fever: Complete thirstlessness, bruised aching, dullness, and chills running up and down the back; wants to be held still because he shakes so violently.',
                'Cardiac Keynote: Fears that unless on the move, the heart will stop beating (opposite of Digitalis).',
                'Obstetric & Urinary: Rigid os uteri during labour with pains shooting upward/backward; profuse clear watery urination relieving headache.',
              ],
            },
            {
              heading: '3. Headache of Gelsemium',
              bullets: [
                'Location & Extension: Begins in the cervical spine/occiput and extends upward over the head to settle heavily over the eyes and forehead.',
                'Sensation: Tight band or hoop sensation around the head above the ears; dull, heavy passive congestive ache; scalp sore to touch.',
                'Visual Prodrome & Concomitants: Preceded by blindness, dim vision, or diplopia (vision often clears as headache sets in); accompanied by drooping eyelids (ptosis), flushed dusky face, vertigo, and dullness.',
                'Characteristic Relief: Markedly relieved by profuse, clear, watery urination, lying quietly with head raised high, compression, and sweating; worse from motion, sun heat, smoking, or lying with head low.',
              ],
            },
            {
              heading: '4. Paralysis of Gelsemium',
              bullets: [
                'Ocular Motor Paralysis: Ptosis (drooping upper eyelids), diplopia (double vision), strabismus, and paralysis of accommodation (CN III & VI involvement).',
                'Bulbar, Pharyngeal & Laryngeal Paresis: Post-diphtheritic paralysis of swallowing and voice (liquids regurgitate through nose, aphonia, heavy trembling tongue).',
                'Limb & Occupational Paresis: Loss of muscular coordination, locomotor ataxia, writer’s and violinist’s cramp.',
                'Sphincter & Visceral Paresis: Bladder paralysis (retention or dribbling in elderly/post-partum), rectal sphincter weakness, and threatened cardiac/diaphragmatic paresis with slow soft pulse.',
                'Post-Emotional / Post-Infectious Paralysis: Sudden motor weakness after fright, grief, influenza, diphtheria, or poliomyelitis.',
              ],
            },
            {
              heading: '5. Modalities',
              bullets: [
                'Aggravation (<): Damp, foggy, humid weather; before thunderstorms; sudden warm/spring weather; emotional excitement, fright, bad news, anticipation; 10:00 A.M.; sun heat; tobacco smoking.',
                'Amelioration (>): Profuse watery urination (signature modality); profuse sweating; bending forward; continued gentle motion (for heart fear); open air; lying with head elevated; stimulants.',
              ],
            },
          ],
        },
        {
          number: 21,
          question: 'Describe the types of Homoeopathic materia medica in detail with examples.',
          marks: 10,
          answerSections: [
            {
              heading: '1. Introduction',
              paragraphs: [
                'Because Homoeopathic Materia Medica encompasses vast proving, clinical, and comparative knowledge, masters organized it into distinct literary types to meet research, academic, and bedside prescribing needs.',
              ],
            },
            {
              heading: '2. Major Types of Homoeopathic Materia Medica',
              bullets: [
                '1. Pure / Schema-Type Materia Medica: Unadulterated healthy-human proving symptoms arranged strictly in anatomical head-to-foot schema without speculation. Examples: Materia Medica Pura & The Chronic Diseases (S. Hahnemann); Encyclopaedia of Pure Materia Medica (T.F. Allen); Cyclopaedia of Drug Pathogenesy (R. Hughes & J.P. Dake).',
                '2. Clinical Materia Medica: Emphasizes clinically verified symptoms and bedside therapeutic indications alongside provings. Examples: A Clinical Materia Medica (E.A. Farrington); The Guiding Symptoms of Our Materia Medica (C. Hering); Pocket Manual of Homoeopathic Materia Medica (W. Boericke); Dictionary of Practical Materia Medica (J.H. Clarke).',
                '3. Keynote Materia Medica: Highlights peculiar, rare, uncommon, and characteristic symptoms (Organon Aph. 153) for rapid differentiation. Examples: Keynotes and Characteristics with Comparisons (H.C. Allen); Keynotes to the Materia Medica (H.N. Guernsey); Condensed Materia Medica (C. Hering); Leaders in Homoeopathic Therapeutics (E.B. Nash).',
                '4. Comparative Materia Medica: Contrasts closely related remedies side by side across similarities, nuances, and modalities. Examples: Comparative Materia Medica (E.A. Farrington); Comparative Materia Medica (H. Gross, ed. Hering); Pointers to the Common Remedies (M. Tyler).',
                '5. Picture / Portrait / Lecture-Style Materia Medica: Weaves symptoms into a vivid, holistic human personality (“pen picture”) from mind to particulars. Examples: Lectures on Homoeopathic Materia Medica (J.T. Kent); Homoeopathic Drug Pictures (M. Tyler); Portraits of Homoeopathic Medicines (C. Coulter).',
                '6. Physiological / Pharmacodynamic Materia Medica: Correlates drug action with anatomy, physiology, tissue affinity, and pathology. Examples: Manual of Pharmacodynamics (R. Hughes); Physiological Materia Medica (W.H. Burt); Textbook of Materia Medica and Therapeutics (A.C. Cowperthwaite).',
                '7. Regional / Therapeutic / Specialised Materia Medica: Organizes remedies around specific diseases, organ systems, or special groups. Examples: Therapeutics of Diarrhoea (J.B. Bell); The Twelve Tissue Remedies of Schüssler (Boericke & Dewey); Materia Medica of Nosodes (H.C. Allen).',
                '8. Group-Study Materia Medica: Studies remedies by natural kingdoms, botanical families, or chemical elements to understand shared group traits. Examples: Clinical Materia Medica (Farrington); Studies of Homoeopathic Remedies (D.M. Gibson); Group Study in Homoeopathic Materia Medica (J.D. Patil).',
              ],
            },
            {
              heading: '3. Conclusion',
              paragraphs: [
                'Mastery of Homoeopathy requires integrating Pure Materia Medica for proving authenticity, Picture/Lecture styles for holistic grasp, Keynote/Comparative guides for differentiation, and Clinical works for bedside application.',
              ],
            },
          ],
        },
        {
          number: 22,
          question:
            'Describe the symptomatology of biochemic salt Magnesia Phosphorica. Justify its anti-spasmodic character in correlation with its physiologico-chemical action.',
          marks: 10,
          answerSections: [
            {
              heading: '1. Introduction',
              bullets: [
                'Chemical Name: Phosphate of Magnesia / Magnesium Hydrogen Phosphate (MgHPO₄·7H₂O).',
                'Title: The Great Anti-Spasmodic Remedy of Dr. Schüssler’s Biochemic System (proved by H.C. Allen; Boericke & Dewey).',
              ],
            },
            {
              heading: '2. Physiologico-Chemical Action & Justification of Anti-Spasmodic Character',
              bullets: [
                'Anatomical Distribution: Essential inorganic constituent of white nerve fibers (sensory & motor), brain, spinal cord, skeletal and smooth muscles, blood corpuscles, bones, and teeth.',
                'Normal Physiological Role: Stabilizes excitability and conductivity of white nerve fibers and regulates rhythmic contraction and relaxation of muscle fibers (working alongside Kali phos. in grey nerve matter).',
                'Pathophysiology of Deficiency: Molecular deficiency/disturbance in white nerve fibers causes uncontrolled irritation and contraction. In motor nerves this produces spasms, cramps, convulsions, hiccough, and hollow-organ colic; in sensory nerves it triggers sharp, darting, lightning-like neuralgic pains.',
                'Anti-Spasmodic Justification: Administering triturated micro-doses (commonly 6X in hot water) restores molecular equilibrium in nerve and muscle fibers, quieting nerve irritability and relaxing muscular spasm—directly explaining its rapid anti-spasmodic and neuralgic relief.',
              ],
            },
            {
              heading: '3. Symptomatology of Magnesia Phosphorica',
              bullets: [
                'Constitution & Pain Character: Suited to lean, thin, emaciated, highly nervous, sensitive, exhausted individuals. Pains are sharp, shooting, cutting, lightning-like, darting, cramping, radiating along nerves, coming and going suddenly; predominantly right-sided.',
                'Head & Face Neuralgia: Right-sided supra-orbital and trigeminal neuralgia with excruciating lightning-like shooting pains, worse from cold air/draught/light touch, relieved by hot applications and firm pressure.',
                'Teeth & Dentition: Toothache worse from cold drinks/air and relieved by hot liquids; teething convulsions/spasms without fever.',
                'Gastrointestinal (Colic): Severe flatulent, griping, cramping colic forcing patient to bend double, press hard on abdomen, and apply heat; eructations/belching give NO relief; obstinate spasmodic hiccough.',
                'Female (Dysmenorrhoea): Spasmodic and membranous dysmenorrhoea with severe cramping before the flow, relieved as soon as menstrual flow begins, and better from hot water bottle and bending double; right ovarian neuralgia; vaginismus.',
                'Respiratory: Spasmodic paroxysmal cough (pertussis) with choking; spasmodic asthma worse in cold air.',
                'Neuromuscular & Extremities: Writer’s, violinist’s, and pianist’s cramps; calf/sole cramps; right-sided sciatica with darting pains; chorea and localized muscular spasms.',
              ],
            },
            {
              heading: '4. Modalities',
              bullets: [
                'Aggravation (<): Cold air, cold draughts, cold washing, uncovering, light touch, night, right side, mental/physical exhaustion.',
                'Amelioration (>): Warmth and hot applications/drinks, hard/firm pressure, bending double, rubbing/friction.',
              ],
            },
          ],
        },
        {
          number: 23,
          question:
            'Define ‘Materia Medica’. List the various sources of Homoeopathic materia medica.',
          marks: 10,
          answerSections: [
            {
              heading: '1. Definition of ‘Materia Medica’',
              bullets: [
                'Etymology: From Latin Materia (material/substance) + Medica (medical/healing) — literally “medical materials.”',
                'General Medical Definition: The branch of medical science dealing with the origin, preparation, properties, physiological actions, and therapeutic uses of medicinal substances.',
                'Homoeopathic Definition: The systematically arranged, authentic record of the pure pathogenetic (symptom-producing) effects of drugs obtained primarily through drug provings on healthy human beings of both sexes and varying ages, supplemented by toxicological observations and clinically verified symptoms, used to select the curative simillimum under Similia Similibus Curentur.',
              ],
            },
            {
              heading: '2. Primary Source (Foundational Gold Standard)',
              bullets: [
                'Drug Proving on Healthy Human Beings (Pathogenetic Source): Established by Dr. Samuel Hahnemann (Organon, Aphorisms 105–145). Healthy volunteers take regulated doses/potencies and record all subjective and objective mental, general, and particular symptoms with exact modalities (e.g., Hahnemann’s Cinchona proving in 1790, Fragmenta 1805, Materia Medica Pura).',
              ],
            },
            {
              heading: '3. Secondary & Auxiliary Sources',
              bullets: [
                'Clinical Source (Clinical Verification & Cured Symptoms): Reconfirms proving symptoms when they repeatedly disappear in cured patients, and records repeatedly verified clinical symptoms cured on totality (e.g., Hering’s Guiding Symptoms). Never replaces proving.',
                'Toxicological Source (Accidental / Occupational Poisonings): Supplies objective structural and organic tissue pathology (e.g., fatty liver in Phosphorus, wrist-drop in Plumbum) that cannot ethically be provoked in healthy provers; lacks subtle subjective modalities.',
                'Empirical / Traditional Uses: Historical folk remedies (e.g., Arnica for bruises, Calendula for wounds) serve only as leads for systematic human proving.',
                'Chemical, Botanical & Natural-Group Knowledge: Offers supplementary context on constituents, botanical families, and group affinities (used by Farrington & Clarke), subordinate to human proving.',
                'Animal Experimentation: Occasionally provides gross organ-toxicity pathology, but animals cannot express subjective mental/sensory symptoms—Hahnemann emphasized it can never substitute for human proving.',
                'Doctrine of Signature: Historical/mnemonic curiosity only; explicitly rejected by Hahnemann as a scientific source of symptomatology.',
              ],
            },
            {
              heading: '4. Summary Overview Table',
              table: {
                headers: ['Category', 'Source', 'Contribution', 'Homoeopathic Reliability'],
                rows: [
                  [
                    'Primary',
                    'Healthy Human Drug Proving',
                    'Complete mental, general, particular symptoms & modalities',
                    'Highest (Gold Standard)',
                  ],
                  [
                    'Secondary',
                    'Clinical Verification',
                    'Confirms curative value & clinical indications',
                    'High (when repeatedly verified)',
                  ],
                  [
                    'Secondary',
                    'Toxicology / Poisoning',
                    'Objective tissue pathology & organ affinity',
                    'Moderate–High (objective data only)',
                  ],
                  [
                    'Auxiliary',
                    'Empirical / Traditional Uses',
                    'Historical leads for new drug provings',
                    'Low (must be proved)',
                  ],
                  [
                    'Auxiliary',
                    'Animal Studies / Chemistry',
                    'Gross toxicity & group context',
                    'Limited (no subjective symptoms)',
                  ],
                  [
                    'Historical',
                    'Doctrine of Signature',
                    'Mnemonic study aid only',
                    'Not a scientific source',
                  ],
                ],
              },
            },
          ],
        },
      ],
    },
    verbatimPlainText: MGGAU_2026_HMM1_VERBATIM,
  },
  [MGGAU_2026_PB1_PAPER.id]: MGGAU_2026_PB1_SOLUTION,
  [MGGAU_2026_PB2_PAPER.id]: MGGAU_2026_PB2_SOLUTION,
  [MGGAU_2026_HP_PAPER.id]: MGGAU_2026_HP_SOLUTION,
  [MGGAU_2026_OM1_PAPER.id]: MGGAU_2026_OM1_SOLUTION,
  [MGGAU_2026_ANATOMY_P2_PAPER.id]: MGGAU_2026_ANATOMY_P2_SOLUTION,
  ...SPM_2017_2020_SOLUTIONS,
  ...SPM_2013_2016_SOLUTIONS,
  ...SPM_2010_2012_SOLUTIONS,
};
