import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const MGGAU_2026_ANATOMY_P2_PAPER: UniversityPyqPaper = {
  id: 'mggau-2026-bhms-1st-homug-an-page2',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'first_prof',
  universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
  examYear: 2026,
  examSession: 'Not Specified on Paper',
  examType: 'Not Specified',
  paperNumber: 'Human Anatomy (Page 2 Only — Paper Code Needs Verification)',
  subjectCode: 'HomUG-AN',
  subjectName: 'Human Anatomy',
  title:
    'Human Anatomy (Page 2 Only — Needs Verification for Page 1) — B.H.M.S. Ist Professional Examination 2026',
  pdfUrl: '',
  pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-Human-Anatomy-Page2-Only.pdf',
  fileSizeBytes: 0,
  notes:
    'Page 2 Only uploaded · Contains verified Section A Q.9–Q.10 (2 MCQs) and complete Section B (Q.11–Q.18, 5 marks each) + Section C (Q.19–Q.23, 10 marks each). Page 1 (University header & Q.1–Q.8) not included in uploaded photos.',
  incompleteNotice:
    'Page 1 Missing (Needs Verification) — University header, exact subject code, paper number (Paper I / II), and Section A Q.1–Q.8 were not included in the uploaded photos. Section A Q.9–Q.10 and ALL 13 subjective questions (Q.11–Q.23) from Page 2 are verified verbatim and included with complete model answers.',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const MGGAU_2026_ANATOMY_P2_VERBATIM = `[PAGE 1 MISSING — NEEDS VERIFICATION]
Header details (University Name, Exact Subject Code, Paper Number) and Section A Questions 1 to 8 were not present in the uploaded photographs.
The following is the complete verbatim transcription of Page 2:

9. Motor area is located in?
a. Occipital lobe
b. Frontal lobe
c. Parietal lobe
d. Temporal lobe

10. Which part of brain functions as biological clock of the body?
a. Thalamus
b. Cerebellum
c. Hypothalamus
d. Subthalamus

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. Classify endocrine glands. Give the name of secretion.
12. Describe artery - blood supply, layers and clinical anatomy.
13. Describe primitive streak.
14. Write development of liver.
15. Describe rotator cuff with diagram.
16. Write about pterygoid muscle with suitable diagram.
17. Write about lacrimal gland with diagram.
18. Describe oculomotor nerve with clinical anatomy.

Section- C
Long Answer Question
All questions are compulsory. Each question carries 10 Makrs.

19. Describe anastomosis around elbow joint with proper diagram.
20. Describe axillary artery, its branches with diagram.
21. Describe boundaries and contents of middle ear with clinical anatomy.
22. Describe muscles of mastication.
23. Describe medulla oblongata with proper diagram and clinical anatomy.

*****`;

export const MGGAU_2026_ANATOMY_P2_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: MGGAU_2026_ANATOMY_P2_PAPER.id,
  header: {
    universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY (Inferred from Batch — Needs Verification)',
    locationLine: 'Pipri, Bhathat, Gorakhpur (Page 1 Header Missing in Upload)',
    examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026 (Page 2 Only)',
    subjectCodeLine: 'Subject Code – HomUG-AN (Exact Paper No. Needs Verification)',
    paperNameLine: 'Paper Name– Human Anatomy (Page 2 Verified)',
    timeLine: 'Time : 3 Hours (Needs Verification)]',
    marksLine: '[Section A: Q.9–Q.10 · Section B: 8×5m · Section C: 5×10m',
    generalNote:
      'Incomplete Paper Notice: Page 1 (University header and Section A Q.1–Q.8) was not included in the uploaded photos. Only the verified questions present on Page 2 (Q.9–Q.23) are listed below without inventing missing questions.',
  },
  originalPageImages: [
    {
      label: 'Original Question Paper — Page 2 Only (Q9–Q10, Section B & Section C; Page 1 Missing)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.39.59_850df383.jpeg',
    },
  ],
  sectionA: {
    heading: 'Section-A',
    subheading: '(Multiple Choice Questions — Page 2: Q.9 & Q.10 Only; Q.1–Q.8 Missing on Page 1)',
    instruction:
      'Only Q.9 and Q.10 appear on the uploaded Page 2 scan. Q.1–Q.8 are marked unavailable until Page 1 is uploaded.',
    questions: [
      {
        number: 9,
        question: 'Motor area is located in?',
        options: [
          { key: 'a', text: 'Occipital lobe' },
          { key: 'b', text: 'Frontal lobe' },
          { key: 'c', text: 'Parietal lobe' },
          { key: 'd', text: 'Temporal lobe' },
        ],
        correctOption: 'b',
        correctAnswer: 'Frontal lobe',
        explanation:
          'The Primary Motor Area (Brodmann Area 4) is located in the precentral gyrus of the frontal lobe, immediately anterior to the central sulcus (of Rolando). It contains giant pyramidal cells of Betz that initiate voluntary contralateral skeletal muscle movements.',
        reference: 'Vishram Singh / B.D. Chaurasia — Human Neuroanatomy',
      },
      {
        number: 10,
        question: 'Which part of brain functions as biological clock of the body?',
        options: [
          { key: 'a', text: 'Thalamus' },
          { key: 'b', text: 'Cerebellum' },
          { key: 'c', text: 'Hypothalamus' },
          { key: 'd', text: 'Subthalamus' },
        ],
        correctOption: 'c',
        correctAnswer: 'Hypothalamus',
        explanation:
          'The Suprachiasmatic Nucleus (SCN) of the anterior hypothalamus acts as the master circadian pacemaker (“biological clock”) of the human body, receiving retinal light cues via the retinohypothalamic tract to synchronize sleep–wake cycles, body temperature, and hormone rhythms.',
        reference: 'B.D. Chaurasia — Neuroanatomy & Ganong’s Medical Physiology',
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
        question: 'Classify endocrine glands. Give the name of secretion.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'Endocrine glands are ductless glands that synthesize chemical messengers (hormones) and release them directly into the bloodstream/capillaries to regulate distant target organs.',
            ],
          },
          {
            heading: 'Classification of Endocrine Glands & Their Principal Secretions',
            table: {
              headers: ['Category', 'Endocrine Gland', 'Major Hormones Secreted'],
              rows: [
                [
                  'Pure (Classical) Endocrine Glands',
                  'Pituitary Gland (Hypophysis)',
                  'Anterior: GH, TSH, ACTH, FSH, LH, Prolactin. Posterior (stored/released): ADH (Vasopressin), Oxytocin.',
                ],
                [
                  'Pure Endocrine',
                  'Pineal Gland',
                  'Melatonin (regulates circadian rhythm).',
                ],
                [
                  'Pure Endocrine',
                  'Thyroid Gland',
                  'Triiodothyronine (T₃), Thyroxine (T₄), Calcitonin (parafollicular C-cells).',
                ],
                [
                  'Pure Endocrine',
                  'Parathyroid Glands (4)',
                  'Parathyroid Hormone (PTH / Parathormone).',
                ],
                [
                  'Pure Endocrine',
                  'Adrenal (Suprarenal) Glands',
                  'Cortex: Aldosterone, Cortisol, Androgens. Medulla: Adrenaline (Epinephrine), Noradrenaline.',
                ],
                [
                  'Mixed (Heterocrine: Exo + Endocrine)',
                  'Pancreas (Islets of Langerhans)',
                  'Insulin (β-cells), Glucagon (α-cells), Somatostatin (δ-cells), Pancreatic Polypeptide.',
                ],
                [
                  'Mixed (Gonads)',
                  'Testes & Ovaries',
                  'Testis: Testosterone, Inhibin. Ovary: Oestrogen, Progesterone, Inhibin, Relaxin.',
                ],
                [
                  'Organs with Secondary Endocrine Function',
                  'Kidney, Heart, Thymus, Placenta, GI Tract',
                  'Kidney: Erythropoietin, Renin; Heart: ANP; Thymus: Thymosin; Placenta: hCG, hPL; GI: Gastrin, Secretin, CCK.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 12,
        question: 'Describe artery - blood supply, layers and clinical anatomy.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Definition & Histological Types',
            bullets: [
              'Arteries are thick-walled, elastic/muscular blood vessels that conduct oxygenated blood away from the heart toward capillaries (exceptions: pulmonary and umbilical arteries carry deoxygenated blood).',
              'Three main types: Elastic (conducting) arteries (aorta, common carotid), Muscular (distributing) arteries (radial, femoral), and Arterioles (resistance vessels).',
            ],
          },
          {
            heading: '2. Three Microscopic Layers (Tunics) of an Artery',
            table: {
              headers: ['Layer', 'Structural Composition', 'Functional Role'],
              rows: [
                [
                  'Tunica Intima (Innermost)',
                  'Simple squamous endothelium resting on basal lamina + subendothelial connective tissue + Internal Elastic Lamina (IEL).',
                  'Provides smooth non-thrombogenic lining; regulates vascular tone via nitric oxide (NO).',
                ],
                [
                  'Tunica Media (Middle — Thickest)',
                  'Concentric layers of smooth muscle cells, elastic lamellae (rich in elastic arteries), and External Elastic Lamina (EEL).',
                  'Maintains arterial blood pressure, elastic recoil (Windkessel effect), and vasoconstriction/vasodilation.',
                ],
                [
                  'Tunica Adventitia (Outermost)',
                  'Fibroelastic connective tissue (collagen + elastic fibres), vasa vasorum, and nervi vasorum (sympathetic nerves).',
                  'Anchors artery to surrounding tissues, prevents over-distension, and nourishes outer wall.',
                ],
              ],
            },
          },
          {
            heading: '3. Blood Supply of Arterial Wall (Vasa Vasorum)',
            bullets: [
              'Inner Wall (Intima & inner media): Nourished directly by diffusion of oxygen and nutrients from luminal blood.',
              'Outer Wall (Adventitia & outer media of large arteries): Supplied by tiny nutrient vessels called Vasa Vasorum (“vessels of the vessels”) arising from adjacent branches.',
            ],
          },
          {
            heading: '4. Clinical Anatomy',
            bullets: [
              'Atherosclerosis: Lipid plaque deposition within tunica intima narrowing lumen → myocardial infarction, stroke, or peripheral vascular disease.',
              'Aneurysm: Localized pathological dilatation due to weakened tunica media (e.g., abdominal aortic aneurysm, Berry aneurysm of Circle of Willis).',
              'Arteriosclerosis & Hypertension: Loss of arterial elasticity increases systolic pressure and cardiac afterload.',
              'End Arteries: Arteries without functional anastomoses (central artery of retina, splenic, renal, coronary functional end arteries) — occlusion leads to infarction/necrosis.',
              'Arterial Pulse Palpation: Checked clinically at radial, carotid, brachial, femoral, popliteal, and dorsalis pedis arteries.',
            ],
          },
        ],
      },
      {
        number: 13,
        question: 'Describe primitive streak.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Definition & Time of Appearance',
            paragraphs: [
              'The primitive streak is a thickened linear midline band of epiblast cells appearing on the dorsal surface of the caudal half of the bilaminar embryonic disc at the beginning of the 3rd week of intrauterine life (Day 14–15). Its appearance marks the initiation of gastrulation—conversion of the bilaminar disc into a trilaminar embryonic disc.',
            ],
          },
          {
            heading: '2. Parts & Structural Features',
            bullets: [
              'Primitive Groove: Shallow longitudinal furrow running along the midline of the streak.',
              'Primitive Node (Hensen’s Node): Elevated thickened cephalic end of the primitive streak.',
              'Primitive Pit: Small central depression within Hensen’s node through which cells migrate cranially to form the notochordal process.',
              'Body Axes Established: Clearly defines the craniocaudal, dorsal–ventral, and right–left bilateral symmetry of the embryo.',
            ],
          },
          {
            heading: '3. Function (Gastrulation — Formation of 3 Germ Layers)',
            bullets: [
              'Epiblast cells migrate medially toward the primitive streak, invaginate through the primitive groove, and differentiate into:',
              '1. Intraembryonic Endoderm: Displaces original hypoblast cells.',
              '2. Intraembryonic Mesoderm: Spreads laterally and cranially between epiblast and endoderm.',
              '3. Embryonic Ectoderm: Remaining non-migrating epiblast cells form ectoderm.',
            ],
          },
          {
            heading: '4. Fate & Clinical Correlation',
            bullets: [
              'Normal Fate: Regresses caudally and completely disappears by the end of the 4th week of gestation.',
              'Sacrococcygeal Teratoma: Remnants of pluripotent primitive streak cells persisting in the sacrococcygeal region give rise to a congenital tumour containing tissues from all three germ layers (most common germ-cell tumour in newborns; 3–4× more common in females).',
            ],
          },
        ],
      },
      {
        number: 14,
        question: 'Write development of liver.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Time & Primary Embryological Source',
            paragraphs: [
              'The liver begins developing in the middle of the 3rd week (around Day 22) as a ventral endodermal outgrowth called the Hepatic Diverticulum (Liver Bud) arising from the distal end of the foregut (junction of foregut and midgut), growing into the splanchnic mesoderm of the Septum Transversum.',
            ],
          },
          {
            heading: '2. Dual Tissue Derivatives',
            table: {
              headers: ['Embryonic Source', 'Adult Liver Structures Derived'],
              rows: [
                [
                  'Endoderm of Hepatic Diverticulum (Pars Hepatica — cranial larger part)',
                  'Hepatocytes (liver parenchymal cords) and epithelial lining of intrahepatic & extrahepatic biliary ducts.',
                ],
                [
                  'Endoderm of Pars Cystica (caudal smaller bud)',
                  'Gallbladder and cystic duct.',
                ],
                [
                  'Mesoderm of Septum Transversum',
                  'Fibrous capsule (Glisson’s capsule), stroma/connective tissue, Kupffer cells (with yolk sac/monocyte contribution), and haematopoietic tissue.',
                ],
                [
                  'Vitelline & Umbilical Veins',
                  'Hepatic sinusoids (broken up by proliferating hepatic cords).',
                ],
                [
                  'Ventral Mesogastrium',
                  'Falciform ligament, lesser omentum (hepatogastric & hepatoduodenal ligaments), coronary and triangular ligaments.',
                ],
              ],
            },
          },
          {
            heading: '3. Key Developmental Milestones & Anomalies',
            bullets: [
              'Foetal Haematopoiesis: Begins around week 6 (liver accounts for ~10% of foetal body weight at week 10) and declines near birth as bone marrow takes over.',
              'Bile Production: Begins at week 12, giving meconium its dark greenish colour.',
              'Congenital Anomalies: Extrahepatic biliary atresia (failure of duct recanalization → neonatal obstructive jaundice), accessory hepatic ducts, Riedel’s lobe, and duplication/agenesis of gallbladder.',
            ],
          },
        ],
      },
      {
        number: 15,
        question: 'Describe rotator cuff with diagram.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Definition & Components (SITS Muscles)',
            paragraphs: [
              'The Rotator Cuff (Musculotendinous Cuff of the Shoulder) is a strong fibrous-muscular sheath formed by the flattened tendons of four scapulohumeral muscles that blend intimately with the fibrous capsule of the glenohumeral (shoulder) joint, providing crucial dynamic stability.',
            ],
            table: {
              headers: ['Muscle (Mnemonic: SITS)', 'Position on Capsule', 'Insertion (Humerus)', 'Nerve Supply & Chief Action'],
              rows: [
                [
                  'Supraspinatus',
                  'Superior',
                  'Upper impression of greater tubercle',
                  'Suprascapular nerve (C5, C6); initiates abduction (0°–15°).',
                ],
                [
                  'Infraspinatus',
                  'Posterior (upper)',
                  'Middle impression of greater tubercle',
                  'Suprascapular nerve (C5, C6); lateral (external) rotation.',
                ],
                [
                  'Teres Minor',
                  'Posterior (lower)',
                  'Lower impression of greater tubercle',
                  'Axillary nerve (C5, C6); lateral (external) rotation.',
                ],
                [
                  'Subscapularis',
                  'Anterior',
                  'Lesser tubercle of humerus',
                  'Upper & lower subscapular nerves (C5, C6); medial (internal) rotation.',
                ],
              ],
            },
          },
          {
            heading: '2. Labelled Schematic Diagram (Lateral View of Right Glenoid Cavity)',
            diagram: {
              title: 'Rotator Cuff Around Right Glenoid Cavity (Lateral Aspect)',
              ascii: `                        [Acromion]
                     [Subacromial Bursa]
                  ┌───────────────────────┐
                  │  SUPRASPINATUS (Top)  │
                  └───────────┬───────────┘
         Coracoid             │
        Process     ┌─────────▼─────────┐
           │        │   GLENOID CAVITY  │
   ┌───────▼──────┐ │  (Shoulder Joint  │ ┌────────────────┐
   │ SUBSCAPULARIS├─┤     Capsule)      ├─┤ INFRASPINATUS  │ (Posterior)
   │  (Anterior)  │ └─────────┬─────────┘ └────────────────┘
   └──────────────┘           │           ┌────────────────┐
                              │           │  TERES MINOR   │ (Post-Inf.)
                    [Inferiorly: WEAK     └────────────────┘
                     UNSUPPORTED AREA →
                     Site of dislocation]`,
              caption: 'Notice the rotator cuff reinforces the capsule anteriorly, superiorly, and posteriorly, leaving the inferior aspect weakest.',
            },
          },
          {
            heading: '3. Clinical Anatomy',
            bullets: [
              'Inferior Dislocation of Shoulder: Because the rotator cuff is absent inferiorly, anterior-inferior dislocation is the most common joint dislocation.',
              'Painful Arc Syndrome (60°–120°): Supraspinatus tendinitis/impingement under the coracoacromial arch causes sharp pain during mid-abduction.',
              'Rotator Cuff Tear: Supraspinatus tendon is most commonly torn due to its relative avascular “critical zone”.',
            ],
          },
        ],
      },
      {
        number: 16,
        question: 'Write about pterygoid muscle with suitable diagram.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Overview',
            paragraphs: [
              'The Lateral Pterygoid and Medial Pterygoid are two of the four muscles of mastication situated deep in the infratemporal fossa. Both develop from the first pharyngeal arch and are supplied by the mandibular nerve (V₃).',
            ],
          },
          {
            heading: '2. Comparative Anatomy of Lateral & Medial Pterygoid Muscles',
            table: {
              headers: ['Feature', 'Lateral Pterygoid', 'Medial Pterygoid'],
              rows: [
                [
                  'Origin (2 Heads)',
                  'Upper head: Infratemporal surface & crest of greater wing of sphenoid. Lower head: Lateral surface of lateral pterygoid plate.',
                  'Deep head (larger): Medial surface of lateral pterygoid plate. Superficial head: Maxillary tuberosity & pyramidal process of palatine bone.',
                ],
                [
                  'Insertion',
                  'Pterygoid fovea on anterior neck of mandible + articular disc & capsule of TMJ.',
                  'Roughened medial surface of angle and ramus of mandible (posteroinferior to mylohyoid groove).',
                ],
                [
                  'Nerve Supply',
                  'Anterior division of Mandibular nerve (V₃).',
                  'Main trunk of Mandibular nerve (V₃) via nerve to medial pterygoid.',
                ],
                [
                  'Primary Actions',
                  'Depresses mandible (ONLY muscle of mastication that opens mouth), protrudes chin, and produces side-to-side grinding movements.',
                  'Elevates mandible (closes mouth), protrudes mandible, and assists side-to-side chewing (forms mandibular sling with masseter).',
                ],
              ],
            },
          },
          {
            heading: '3. Labelled Schematic Diagram',
            diagram: {
              title: 'Lateral & Medial Pterygoid Muscles (Infratemporal Fossa — Lateral View)',
              ascii: `          [Greater Wing of Sphenoid]
                   │
      ┌────────────┴──────────────────┐
      │ Upper Head ──► TMJ Capsule &  │
      │                Articular Disc │   (LATERAL PTERYGOID
  [Lateral                            │    — Horizontal fibres)
  Pterygoid   Lower Head ──► Neck of  │
   Plate]                    Mandible │
      │                               │
      └───────┐                       │
              │  (Oblique downward    │
              │   & backward fibres)  │
              ▼                       ▼
     [MEDIAL PTERYGOID] ──► Medial Surface of Angle of Mandible
                            (Forms sling with Masseter externally)`,
              caption: 'Lateral pterygoid fibres run horizontally backward (opening/protruding TMJ); Medial pterygoid fibres run downward, backward, and laterally (closing jaw).',
            },
          },
        ],
      },
      {
        number: 17,
        question: 'Write about lacrimal gland with diagram.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Location & Gross Anatomy',
            bullets: [
              'Situation: Almond-sized exocrine serous gland lodged in the lacrimal fossa on the anterolateral part of the roof of the orbit (under the zygomatic process of frontal bone).',
              'Two Parts (incompletely divided by the lateral margin of the aponeurosis of Levator Palpebrae Superioris): (1) Orbital part — larger, superior, deep; (2) Palpebral part — smaller, inferior, extends into upper eyelid.',
              'Ducts: About 10–12 fine excretory ducts open into the superior conjunctival fornix (ducts of orbital part pass through palpebral part, so removing palpebral part functionally eliminates the whole gland).',
            ],
          },
          {
            heading: '2. Labelled Schematic Diagram of Lacrimal Apparatus',
            diagram: {
              title: 'Lacrimal Gland & Tear Drainage Pathway (Right Eye)',
              ascii: `    Lateral Orbit                               Medial Canthus
   ┌───────────────┐
   │ Orbital Part  │  (Lacrimal Gland)
   ├───────────────┤  <-- Levator Palpebrae Aponeurosis
   │ Palpebral Part│
   └───────┬───────┘
           │  10–12 Excretory Ducts
           ▼
   [Superior Conjunctival Fornix] ──► Tears wash across Cornea
                                              │
                              ┌───────────────┴──────────────┐
                              ▼                              ▼
                      Superior Punctum               Inferior Punctum
                              │                              │
                      Superior Canaliculus           Inferior Canaliculus
                              └───────────────┬──────────────┘
                                              ▼
                                       [Lacrimal Sac]
                                              │
                                    [Nasolacrimal Duct]
                                              │
                                              ▼
                                 Inferior Meatus of Nose`,
              caption: 'Tears flow inferomedially across the conjunctival sac into the puncta, canaliculi, lacrimal sac, and inferior nasal meatus.',
            },
          },
          {
            heading: '3. Blood Supply, Secretomotor Innervation & Clinical Anatomy',
            bullets: [
              'Arterial Supply: Lacrimal artery (branch of ophthalmic artery).',
              'Secretomotor Pathway (Parasympathetic): Superior salivatory nucleus (pons) → Nervus intermedius (CN VII) → Greater petrosal nerve → Nerve of pterygoid canal (Vidian nerve) → Pterygopalatine ganglion (synapse) → Zygomatic nerve (V₂) → Zygomaticotemporal branch → Lacrimal nerve (V₁) → Lacrimal gland.',
              'Clinical Anatomy: Epiphora (overflow of tears due to nasolacrimal duct obstruction), Xerophthalmia / Dry eye (Sjögren’s syndrome or CN VII lesion proximal to geniculate ganglion), Crocodile tears syndrome (aberrant regeneration of facial fibres).',
            ],
          },
        ],
      },
      {
        number: 18,
        question: 'Describe oculomotor nerve with clinical anatomy.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: '1. Functional Components & Nuclei (Cranial Nerve III)',
            bullets: [
              'Purely motor cranial nerve carrying two functional components:',
              '1. General Somatic Efferent (GSE): From Oculomotor Nucleus (midbrain, level of superior colliculus) → supplies all extraocular muscles EXCEPT Lateral Rectus (LR₆) and Superior Oblique (SO₄).',
              '2. General Visceral Efferent (GVE — Parasympathetic): From Edinger–Westphal Nucleus → relays in Ciliary Ganglion → supplies Sphincter Pupillae (pupil constriction) and Ciliaris muscle (accommodation).',
            ],
          },
          {
            heading: '2. Course & Terminal Divisions',
            bullets: [
              'Origin & Intracranial Course: Emerges from interpeduncular fossa of midbrain → passes between posterior cerebral and superior cerebellar arteries → pierces dura to run in the lateral wall of the cavernous sinus.',
              'Orbital Entry: Divides into Superior and Inferior divisions, entering the orbit through the middle compartment of the Superior Orbital Fissure (within the common tendinous ring of Zinn).',
              'Superior Division: Supplies Superior Rectus and Levator Palpebrae Superioris.',
              'Inferior Division: Supplies Medial Rectus, Inferior Rectus, Inferior Oblique, and sends the parasympathetic root to the Ciliary Ganglion.',
            ],
          },
          {
            heading: '3. Clinical Anatomy (Oculomotor Nerve Palsy)',
            bullets: [
              'Complete Ptosis: Drooping of upper eyelid due to paralysis of Levator Palpebrae Superioris.',
              '“Down and Out” Eyeball Position: Unopposed action of Lateral Rectus (CN VI) pulls eye laterally and Superior Oblique (CN IV) pulls eye downward/medially → External (divergent) strabismus & Diplopia.',
              'Dilated Fixed Pupil (Mydriasis) & Loss of Accommodation: Paralysis of sphincter pupillae and ciliaris (loss of direct & consensual light reflex on affected side).',
              'Surgical vs. Medical Cause: Superficial parasympathetic fibres are compressed early in Posterior Communicating Artery aneurysm or uncal herniation (“pupil-involving” palsy), whereas diabetic ischaemia spares the pupil (“pupil-sparing” palsy).',
              'Weber’s Syndrome: Midbrain lesion involving CN III fibres + cerebral peduncle → ipsilateral CN III palsy + contralateral hemiplegia.',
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
        question: 'Describe anastomosis around elbow joint with proper diagram.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Introduction & Functional Importance',
            paragraphs: [
              'The arterial anastomosis around the elbow joint forms a rich collateral vascular network connecting the Brachial Artery (and its Profunda Brachii branch) above with the Radial and Ulnar Arteries below. It ensures uninterrupted blood flow to the forearm and hand during full flexion of the elbow or surgical ligation/occlusion of the distal brachial artery.',
            ],
          },
          {
            heading: '2. Detailed Arrangement (4 Epicondylar Sites + Olecranon Arch)',
            table: {
              headers: ['Anastomotic Site', 'Descending Branch (From Above)', 'Ascending Recurrent Branch (From Below)'],
              rows: [
                [
                  '1. In Front of Lateral Epicondyle',
                  'Anterior descending (Radial collateral) branch of Profunda Brachii artery',
                  'Radial recurrent artery (from Radial artery)',
                ],
                [
                  '2. Behind Lateral Epicondyle',
                  'Posterior descending (Middle collateral) branch of Profunda Brachii artery',
                  'Interosseous recurrent artery (from Posterior Interosseous artery)',
                ],
                [
                  '3. In Front of Medial Epicondyle',
                  'Anterior branch of Inferior Ulnar Collateral (Supratrochlear) artery',
                  'Anterior ulnar recurrent artery (from Ulnar artery)',
                ],
                [
                  '4. Behind Medial Epicondyle',
                  'Superior Ulnar Collateral artery + Posterior branch of Inferior Ulnar Collateral artery',
                  'Posterior ulnar recurrent artery (from Ulnar artery)',
                ],
                [
                  '5. Above Olecranon Fossa (Transverse Arch)',
                  'Middle collateral branch (Profunda Brachii) joins Posterior branch of Inferior Ulnar Collateral artery transversely across back of humerus.',
                  'Forms the transverse supratrochlear arch supplying the elbow capsule and triceps.',
                ],
              ],
            },
          },
          {
            heading: '3. Labelled Schematic Diagram of Elbow Anastomosis',
            diagram: {
              title: 'Arterial Anastomosis Around Right Elbow Joint (Anterior/Schematic View)',
              ascii: `                            [BRACHIAL ARTERY]
                                    │
                ┌───────────────────┼───────────────────┐
                ▼                   │                   ▼
       [Profunda Brachii A.]        │       [Superior Ulnar Collateral A.]
          ┌─────┴──────┐            │                   │
          ▼            ▼            │                   │
   Radial Collat.  Middle Collat.   │       [Inferior Ulnar Collateral A.]
   (Ant. Desc.)    (Post. Desc.)    │             ┌─────┴─────┐
        │              │            │             ▼           ▼
        │              │            │          Ant. Br.    Post. Br.
   ═════╪══════════════╪════════════╪═════════════╪═══════════╪═════
    (Front of Lat.  (Back of Lat.   │       (Front of Med. (Back of Med.
      Epicondyle)    Epicondyle)    │         Epicondyle)    Epicondyle)
        │              │            │             │           │
        ▲              ▲            ▼             ▲           ▲
   Radial Rec. A.  Interosseous   Bifurcation  Ant. Ulnar  Post. Ulnar
        │          Recurrent A.   (Neck of     Recurrent   Recurrent
        │              │           Radius)         │           │
        │              │          ┌───┴───┐        │           │
        └──────────────┼──────────┤RADIAL │  ULNAR ├───────────┘
                       │          └───────┘  └──┬──┘
                       │                        ▼
                       └────────── Post. Interosseous A. (via Common Interosseous)`,
              caption: 'Four vertical collateral channels (front & back of medial and lateral epicondyles) link brachial branches with radial, ulnar, and interosseous recurrent arteries.',
            },
          },
          {
            heading: '4. Clinical Anatomy',
            bullets: [
              'Safe Site for Brachial Ligation: Ligation of the brachial artery DISTAL to the origin of the profunda brachii is tolerated because blood bypasses via this elbow anastomosis.',
              'Supracondylar Fracture of Humerus: Direct compression/spasm of the brachial artery can still threaten forearm muscles (Volkmann’s Ischaemic Contracture) if collateral vessels are simultaneously compressed by severe cubital swelling.',
            ],
          },
        ],
      },
      {
        number: 20,
        question: 'Describe axillary artery, its branches with diagram.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Extent, Course & Three Parts',
            bullets: [
              'Continuation: Direct continuation of the Subclavian Artery.',
              'Extent: Extends from the outer border of the First Rib to the lower border of the Teres Major muscle, where it continues downward as the Brachial Artery.',
              'Division by Pectoralis Minor: The Pectoralis Minor muscle crosses anterior to the artery and divides it into THREE anatomical parts: 1st part (proximal/superior to muscle), 2nd part (deep/posterior to muscle), and 3rd part (distal/inferior to muscle).',
              'Key Relations: Axillary vein lies medially throughout; cords of the Brachial Plexus are named according to their relation to the 2nd part (Lateral, Medial, and Posterior cords).',
            ],
          },
          {
            heading: '2. Six Branches of Axillary Artery (1 + 2 + 3 Rule)',
            table: {
              headers: ['Part of Artery', 'Number of Branches', 'Names of Branches & Distribution'],
              rows: [
                [
                  'First Part (Superior to Pectoralis Minor)',
                  '1 Branch',
                  '1. Superior Thoracic Artery — supplies upper two intercostal spaces, subclavius, and upper serratus anterior.',
                ],
                [
                  'Second Part (Deep to Pectoralis Minor)',
                  '2 Branches',
                  '2. Thoracoacromial Artery (pierces clavipectoral fascia → 4 terminal twigs: Pectoral, Acromial, Clavicular, Deltoid). 3. Lateral Thoracic Artery — descends along lateral border of pectoralis minor; supplies serratus anterior and lateral mammary gland (important in females).',
                ],
                [
                  'Third Part (Inferior to Pectoralis Minor)',
                  '3 Branches',
                  '4. Subscapular Artery (largest branch → Circumflex scapular + Thoracodorsal arteries). 5. Anterior Circumflex Humeral Artery (anastomoses around surgical neck of humerus). 6. Posterior Circumflex Humeral Artery (passes through quadrangular space with Axillary nerve; supplies deltoid & shoulder joint).',
                ],
              ],
            },
          },
          {
            heading: '3. Labelled Schematic Diagram of Axillary Artery & Branches',
            diagram: {
              title: 'Right Axillary Artery — Three Parts & Six Branches',
              ascii: `                 [Outer Border of 1st Rib]
                             │ (Subclavian A. continues as Axillary A.)
      ┌──────────────────────┼──────────────────────┐
      │ 1st PART             ├──► 1. Superior Thoracic A.
      │                      │
  ────┼──────────────────────┼────────────────────────────────
      │ 2nd PART  (Behind    ├──► 2. Thoracoacromial A. (P,A,C,D)
      │  Pectoralis Minor)   ├──► 3. Lateral Thoracic A.
  ────┼──────────────────────┼────────────────────────────────
      │ 3rd PART             ├──► 4. Subscapular A. (Largest)
      │                      │        ├─► Circumflex Scapular A.
      │                      │        └─► Thoracodorsal A.
      │                      ├──► 5. Anterior Circumflex Humeral A.
      │                      ├──► 6. Posterior Circumflex Humeral A.
      └──────────────────────┼──────────────────────┘
                 [Lower Border of Teres Major]
                             ▼
                     [BRACHIAL ARTERY]`,
              caption: 'Mnemonic for 6 branches: “She Tastes Like Sweet Apple Pie” (Superior thoracic, Thoracoacromial, Lateral thoracic, Subscapular, Anterior & Posterior circumflex humeral).',
            },
          },
          {
            heading: '4. Clinical Anatomy',
            bullets: [
              'Axillary Pulse & Compression: The 3rd part can be palpated and compressed against the medial aspect of the upper humerus to control severe upper-limb haemorrhage.',
              'Scapular Anastomosis: If the axillary artery is ligated between the thyrocervical trunk and subscapular artery, collateral circulation around the scapula (suprascapular + deep branch of transverse cervical anastomosing with circumflex scapular) preserves arm viability.',
              'Axillary Artery Aneurysm: May compress brachial plexus cords causing pain, paraesthesia, and weakness in the upper limb.',
            ],
          },
        ],
      },
      {
        number: 21,
        question: 'Describe boundaries and contents of middle ear with clinical anatomy.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Introduction',
            paragraphs: [
              'The Middle Ear (Tympanic Cavity) is a narrow, air-filled, biconcave cuboidal space housed within the petrous part of the temporal bone, interposed between the external ear (tympanic membrane) laterally and the internal ear (labyrinth) medially. It is subdivided vertically into Epitympanum (attic), Mesotympanum, and Hypotympanum.',
            ],
          },
          {
            heading: '2. Six Boundaries (Walls) of the Middle Ear',
            table: {
              headers: ['Wall', 'Key Anatomical Structures & Relations'],
              rows: [
                [
                  '1. Roof (Tegmental Wall)',
                  'Thin plate of bone called Tegmen Tympani — separates middle ear from middle cranial fossa and temporal lobe of cerebrum.',
                ],
                [
                  '2. Floor (Jugular Wall)',
                  'Thin bone separating cavity from superior bulb of Internal Jugular Vein; pierced by tympanic branch of glossopharyngeal nerve (Jacobson’s nerve).',
                ],
                [
                  '3. Anterior Wall (Carotid Wall)',
                  'Upper: Canal for Tensor Tympani muscle. Middle: Opening of Auditory (Eustachian) tube. Lower: Thin bony plate separating cavity from Internal Carotid Artery.',
                ],
                [
                  '4. Posterior Wall (Mastoid Wall)',
                  'Upper: Aditus to mastoid antrum. Middle: Pyramid (housing Stapedius muscle), Fossa incudis, and posterior canaliculus for Chorda Tympani nerve. Vertical part of Facial Nerve canal runs posteriorly.',
                ],
                [
                  '5. Lateral Wall (Membranous Wall)',
                  'Formed chiefly by the Tympanic Membrane (eardrum) and the scutum (outer attic wall) superiorly.',
                ],
                [
                  '6. Medial Wall (Labyrinthine Wall)',
                  'Promontory (basal turn of cochlea with tympanic plexus), Fenestra Vestibuli (Oval Window — closed by footplate of stapes), Fenestra Cochleae (Round Window — closed by secondary tympanic membrane), Prominence of Facial Nerve Canal, and Prominence of Lateral Semicircular Canal.',
                ],
              ],
            },
          },
          {
            heading: '3. Labelled Schematic Diagram (Six-Wall Box Diagram)',
            diagram: {
              title: 'Middle Ear Cavity — Schematic Six-Wall Orientation',
              ascii: `                   ROOF: Tegmen Tympani (Middle Cranial Fossa)
                 ┌──────────────────────────────────────────────┐
   ANTERIOR WALL │ • Canal for Tensor Tympani   Aditus to       │ POSTERIOR WALL
   (Carotid)     │ • Eustachian Tube            Mastoid Antrum  │ (Mastoid)
                 │ • Internal Carotid Artery    Pyramid         │
                 │                              (Stapedius)     │
                 │  [LATERAL: Tympanic Membrane]                │
                 │  [MEDIAL: Promontory, Oval & Round Windows,  │
                 │           Facial Canal, Lat. Semicirc. Canal]│
                 └──────────────────────────────────────────────┘
                   FLOOR: Superior Bulb of Internal Jugular Vein`,
              caption: 'Visualize the middle ear as a 6-sided matchbox: infections spread superiorly to brain, posteriorly to mastoid, inferiorly to jugular bulb, and medially to labyrinth/facial nerve.',
            },
          },
          {
            heading: '4. Contents of the Middle Ear',
            bullets: [
              '1. Three Auditory Ossicles: Malleus (hammer), Incus (anvil), and Stapes (stirrup) with their joints and ligaments — transmit and amplify sound vibrations (~17–22×).',
              '2. Two Intratympanic Muscles: Tensor Tympani (supplied by Mandibular nerve V₃) and Stapedius (supplied by Facial nerve CN VII) — dampen loud sounds (tympanic reflex).',
              '3. Two Nerves: Chorda Tympani (branch of CN VII — taste to anterior 2/3 of tongue) and Tympanic Plexus (CN IX + caroticotympanic sympathetic fibres).',
              '4. Vessels, Mucous Membrane & Air: Air maintained at atmospheric pressure via the Eustachian tube.',
            ],
          },
          {
            heading: '5. Clinical Anatomy',
            bullets: [
              'Otitis Media: Upper respiratory infections ascend through the short, wide, horizontal Eustachian tube in children into the middle ear.',
              'Complications via Adjacent Walls: Roof erosion → Temporal lobe abscess / meningitis; Posterior spread → Mastoiditis; Medial erosion → Labyrinthitis or Facial Nerve paralysis; Floor erosion → Internal jugular vein thrombosis.',
              'Myringotomy: Surgical incision to drain middle ear pus is made safely in the POSTEROINFERIOR quadrant of the tympanic membrane (avoiding ossicles and chorda tympani posterosuperiorly).',
              'Hyperacusis: Paralysis of stapedius in Bell’s palsy causes painful hypersensitivity to normal sounds.',
            ],
          },
        ],
      },
      {
        number: 22,
        question: 'Describe muscles of mastication.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Introduction & Shared Embryological Basis',
            paragraphs: [
              'The Muscles of Mastication are four paired muscles that move the mandible at the Temporomandibular Joint (TMJ) during chewing and speaking: (1) Masseter, (2) Temporalis, (3) Lateral Pterygoid, and (4) Medial Pterygoid. All four develop from the mesoderm of the First Pharyngeal (Mandibular) Arch and are motor-innervated by the Mandibular division of the Trigeminal Nerve (CN V₃).',
            ],
          },
          {
            heading: '2. Master Comparative Table of the Four Muscles of Mastication',
            table: {
              headers: ['Muscle', 'Origin', 'Insertion', 'Nerve Supply (CN V₃)', 'Principal Actions'],
              rows: [
                [
                  '1. Masseter (Superficial, Middle, Deep layers)',
                  'Zygomatic arch (lower border & medial surface).',
                  'Lateral surface of ramus and angle of mandible.',
                  'Masseteric nerve (anterior division of V₃).',
                  'Powerful elevation of mandible (biting/clenching); superficial fibres assist protrusion.',
                ],
                [
                  '2. Temporalis (Fan-shaped)',
                  'Temporal fossa (floor) and overlying temporal fascia.',
                  'Coronoid process and anterior border of ramus of mandible.',
                  'Deep temporal nerves (anterior division of V₃).',
                  'Anterior/vertical fibres elevate mandible; posterior/horizontal fibres RETRACT protruded mandible.',
                ],
                [
                  '3. Lateral Pterygoid (2 heads)',
                  'Upper: Infratemporal surface of greater wing of sphenoid. Lower: Lateral surface of lateral pterygoid plate.',
                  'Pterygoid fovea (neck of mandible) + capsule & articular disc of TMJ.',
                  'Nerve to lateral pterygoid (anterior division of V₃).',
                  'DEPRESSES mandible (opens mouth — unique among the 4), protrudes chin, side-to-side grinding.',
                ],
                [
                  '4. Medial Pterygoid (2 heads)',
                  'Deep: Medial surface of lateral pterygoid plate. Superficial: Maxillary tuberosity.',
                  'Medial surface of angle & ramus of mandible (below mandibular foramen).',
                  'Nerve to medial pterygoid (main trunk of V₃).',
                  'Elevates mandible (works as sling with masseter), protrudes mandible, side-to-side grinding.',
                ],
              ],
            },
          },
          {
            heading: '3. Summary of Mandibular Movements at TMJ',
            bullets: [
              'Elevation (Closing Mouth): Temporalis, Masseter, Medial Pterygoid.',
              'Depression (Opening Mouth): Lateral Pterygoid (primary), assisted by gravity and suprahyoid muscles (digastric, mylohyoid, geniohyoid).',
              'Protrusion (Chin Forward): Lateral & Medial Pterygoids (assisted by superficial masseter).',
              'Retraction (Chin Backward): Posterior horizontal fibres of Temporalis (assisted by deep masseter).',
              'Side-to-Side Grinding: Alternating contraction of right and left Lateral + Medial Pterygoids.',
            ],
          },
          {
            heading: '4. Clinical Anatomy',
            bullets: [
              'Testing CN V₃ Motor Integrity: Ask patient to clench teeth tightly while palpating the masseter and temporalis for symmetry.',
              'Jaw Deviation in Unilateral V₃ / Lateral Pterygoid Palsy: On opening the mouth, the chin deviates TOWARD the paralysed (weak) side due to unopposed push of the healthy contralateral lateral pterygoid.',
              'Trismus (Lockjaw): Tonic spasm of the masseter and temporalis seen in tetanus, peritonsillar abscess, or impacted third molar infection.',
              'TMJ Dislocation: Excessive forward pull of lateral pterygoid during wide yawning locks the mandibular condyle anterior to the articular tubercle.',
            ],
          },
        ],
      },
      {
        number: 23,
        question: 'Describe medulla oblongata with proper diagram and clinical anatomy.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Introduction & Extent',
            bullets: [
              'The Medulla Oblongata is the lowest conical segment of the brainstem (~3 cm long), connecting the Pons superiorly with the Spinal Cord inferiorly at the level of the foramen magnum (just above the C1 spinal nerve rootlets).',
              'Two Parts: Lower Closed Part (contains central canal) and Upper Open Part (dorsal aspect forms the lower half of the floor of the 4th ventricle).',
            ],
          },
          {
            heading: '2. External Features',
            bullets: [
              'Anterior (Ventral) Surface: Anterior median fissure flanked by two Pyramids (corticospinal tracts — decussate in lower medulla); lateral to each pyramid lies the Olive (inferior olivary nucleus). Hypoglossal nerve (CN XII) emerges from the anterolateral (pre-olivary) sulcus; Glossopharyngeal (IX), Vagus (X), and Cranial Accessory (XI) nerves emerge from the posterolateral (post-olivary) sulcus.',
              'Posterior (Dorsal) Surface: Lower closed part shows Fasciculus Gracilis (gracile tubercle) medially and Fasciculus Cuneatus (cuneate tubercle) laterally; upper open part forms the inferior triangle of the 4th ventricle showing hypoglossal trigone, vagal trigone, vestibular area, and obex.',
            ],
          },
          {
            heading: '3. Internal Structure at Three Classical Transverse Levels',
            bullets: [
              'Level 1 — Pyramidal (Motor) Decussation: ~75–85% of corticospinal fibres cross posteriorly and laterally to form the lateral corticospinal tract; nucleus gracilis, nucleus cuneatus, and spinal nucleus of trigeminal nerve appear.',
              'Level 2 — Sensory Decussation (Lemniscal Level): Internal arcuate fibres from nuclei gracilis & cuneatus cross the midline to form the Medial Lemniscus; central grey houses hypoglossal and dorsal vagal nuclei.',
              'Level 3 — Olivary Level (Open Medulla — Most Frequently Drawn): Shows prominent crumpled bag-like Inferior Olivary Nucleus, Inferior Cerebellar Peduncle, Pyramids, Medial Lemniscus, MLF, Spinothalamic tract, Nucleus Ambiguus (CN IX, X, XI), Solitary Nucleus, Vestibular & Cochlear nuclei, and Hypoglossal nucleus (CN XII).',
            ],
          },
          {
            heading: '4. Labelled Schematic Diagram (Transverse Section of Medulla at Olivary Level)',
            diagram: {
              title: 'Transverse Section of Medulla Oblongata at Mid-Olivary Level (Open Part)',
              ascii: `                        [Floor of 4th Ventricle]
              ┌────────────────────┴────────────────────┐
        Vestibular N.    Dorsal Vagal N.   Hypoglossal N. (XII)
              │          Nucleus Solitarius      │
      Inf. Cerebellar ◄───┐    MLF               │
         Peduncle         │                      │
      Spinal N. & Tract   │  Nucleus Ambiguus    │
         of V (Pain)      │   (IX, X, XI) ──► CN IX/X Exit (Post-olivary)
      Lateral             │                      │
      Spinothalamic ──────┤  MEDIAL LEMNISCUS    │
         Tract            │    (Midline band)    │
                          │                      │
                  [INFERIOR OLIVARY NUCLEUS]     │
                   (Crumpled purse shape)        ├──► CN XII Exit (Pre-olivary)
                          │                      │
                     [PYRAMID (Corticospinal)]   │
                          └──────────┬───────────┘
                           Anterior Median Fissure`,
              caption: 'Core exam cross-section: Medial zone supplied by Anterior Spinal Artery; Lateral zone supplied by PICA (Posterior Inferior Cerebellar Artery).',
            },
          },
          {
            heading: '5. Vital Centres & Clinical Anatomy',
            bullets: [
              'Vital Autonomic Centres: Houses the Respiratory, Vasomotor, Cardiac, Vomiting, Swallowing, and Coughing centres — injury or medullary coning (tonsillar herniation) is rapidly fatal.',
              'Medial Medullary Syndrome (Dejerine Syndrome — Anterior Spinal Artery occlusion): Affects Pyramid (contralateral hemiplegia), Medial Lemniscus (contralateral loss of vibration/proprioception), and CN XII rootlets (ipsilateral tongue paralysis — tongue deviates toward lesion side).',
              'Lateral Medullary Syndrome (Wallenberg Syndrome — PICA occlusion): Affects Spinothalamic tract (contralateral body pain/temp loss), Spinal nucleus of V (ipsilateral facial pain/temp loss), Nucleus Ambiguus (dysphagia, hoarseness, absent gag reflex), Vestibular nuclei (vertigo, nystagmus), Inferior cerebellar peduncle (ipsilateral ataxia), and Descending sympathetic fibres (ipsilateral Horner’s syndrome).',
              'Bulbar Palsy: Lower motor neuron degeneration of medullary cranial nerve nuclei (IX, X, XI, XII) causing slurred nasal speech, dysphagia, and wasted fasciculating tongue.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: MGGAU_2026_ANATOMY_P2_VERBATIM,
};
