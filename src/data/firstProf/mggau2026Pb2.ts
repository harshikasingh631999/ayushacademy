import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const MGGAU_2026_PB2_PAPER: UniversityPyqPaper = {
  id: 'mggau-2026-bhms-1st-homug-pb-2',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'first_prof',
  universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
  examYear: 2026,
  examSession: 'Not Specified on Paper',
  examType: 'Not Specified',
  paperNumber: 'HomUG-PB-2 (Paper II)',
  subjectCode: 'HomUG-PHY',
  subjectName: 'Human Physiology & Biochemistry',
  title: 'Human Physiology and Biochemistry-2 (HomUG-PB-2) — B.H.M.S. Ist Professional Examination 2026',
  pdfUrl: '',
  pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-HomUG-PB-2-Human-Physiology-and-Biochemistry-2.pdf',
  fileSizeBytes: 0,
  notes:
    'Pipri, Bhathat, Gorakhpur · Time: 3 Hours · Min Marks: 50, Max Marks: 100 · Subject Code: HomUG-PB-2 · 10 MCQs + 13 Subjective Questions (8 SAQ + 5 LAQ)',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const MGGAU_2026_PB2_VERBATIM = `MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY
Pipri, Bhathat, Gorakhpur.
B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026
Subject Code – HomUG-PB-2
Paper Name– Human Physiology and Biochemistry-2
Time : 3 Hours]                                                [Minimum Marks : 50, Maximum Marks : 100

Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.

Section-A
(Multiple Choice Questions)
This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.

1. All are components of saliva except:-
a. Blood Group antigen
b. Lysozymes
c. Platelets
d. Immunoglobin

2. Which Hormone initiates Oogenesis:-
a. F.S.H.
b. Testosteron
c. L.H.
d. DHEA-S

3. All of the following are reducing Sugar except:-
a. Sucrose
b. Fructose
c. Glucose
d. Maltose

4. Ingested Food is degraded by digestive Enzyme into:-
a. Monosaccharide
b. Amino Acid
c. Free Fatty Acid
d. Usable Nutrients

5. Paneth cell in mucosa of the small Intestine Secrete:-
a. Defensins
b. Bioactive peptides
c. Bicarboate
d. Pepsin

6. Deglutition (Swallowing) centre is situated in:-
a. Mid brain
b. Pons
c. Medulla
d. Cerbellum

7. Man is unable to digest dietary:-
a. Glycogen
b. Dextrin
c. Saccharose
d. Cellulose

8. Antibodies Against sperm Develop:-
a. After Infection
b. After vasectomy
c. After orchidectomy
d. Secondary to Antibiotic Intake

9. Destruction of dorsolateral nucleus of thalmus called:-
a. Hyperphagia
b. Aphoasia
c. Somnolence
d. Restlessness

10. What of the following in Not associated with rolling Eye movement:-
a. NERM Stage-1
b. NERM Stage-2 and 3
c. NERM Stage-4
d. Paradoxical Sleep

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. Draw Labelled diagram of human Digstive System?
12. Draw Labelled Diagram of Hypothalmic Relation with Anterior and posterior Pituitary Glands?
13. Draw Labelled Diagram of Male Reproductive Organ?
14. Draw Labelled Diagram Descending Pyramidal Tract?
15. Define and Labelled Diagram of Olfactory Pathway?
16. Draw Labelled Diagram of Internal Ear?
17. Define the Two major forms of Protein Calorie Malnutrition?
18. Define the classification of Lipid in short?

Section- C
Long Answer Question
All questions are compulsory. Each question carries 10 Makrs.

19. Define “mineralocorticoid” and give its principal action?
20. Define Composition, function and regulation of Bile?
21. Define Puberty what control its onset? Describe changes during puberty in Boys and Girls?
22. Classify Reflexes Give two examples of each type of Reflex and function?
23. Describe the Type of Neuron present in ratina? and give their function?

*****`;

export const MGGAU_2026_PB2_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: MGGAU_2026_PB2_PAPER.id,
  header: {
    universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY',
    locationLine: 'Pipri, Bhathat, Gorakhpur.',
    examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026',
    subjectCodeLine: 'Subject Code – HomUG-PB-2',
    paperNameLine: 'Paper Name– Human Physiology and Biochemistry-2',
    timeLine: 'Time : 3 Hours]',
    marksLine: '[Minimum Marks : 50, Maximum Marks : 100',
    generalNote:
      'Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.',
  },
  originalPageImages: [
    {
      label: 'Original Question Paper — Page 1 (Header & Section A: Q1–Q8)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.01__1__16950d57.jpeg',
    },
    {
      label: 'Original Question Paper — Page 2 (Q9–Q10, Section B & Section C)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.01__2__243e8917.jpeg',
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
        question: 'All are components of saliva except:-',
        options: [
          { key: 'a', text: 'Blood Group antigen' },
          { key: 'b', text: 'Lysozymes' },
          { key: 'c', text: 'Platelets' },
          { key: 'd', text: 'Immunoglobin' },
        ],
        correctOption: 'c',
        correctAnswer: 'Platelets',
        explanation:
          'Saliva contains water (~99.5%), electrolytes, salivary amylase, mucin, antibacterial lysozymes, secretory IgA (immunoglobulin), and water-soluble ABO blood group antigens (in ~80% “secretors”). Platelets are cellular fragments confined to blood.',
        reference: 'Sembulingam — Digestive System (Salivary Secretion)',
      },
      {
        number: 2,
        question: 'Which Hormone initiates Oogenesis:-',
        options: [
          { key: 'a', text: 'F.S.H.' },
          { key: 'b', text: 'Testosteron' },
          { key: 'c', text: 'L.H.' },
          { key: 'd', text: 'DHEA-S' },
        ],
        correctOption: 'a',
        correctAnswer: 'F.S.H. (Follicle Stimulating Hormone)',
        explanation:
          'Anterior pituitary FSH stimulates recruitment, follicular growth, and maturation of primary ovarian follicles into Graafian follicles during the follicular phase of the ovarian cycle (LH surge later triggers ovulation and completion of Meiosis I).',
        reference: 'Guyton & Hall — Female Physiology',
      },
      {
        number: 3,
        question: 'All of the following are reducing Sugar except:-',
        options: [
          { key: 'a', text: 'Sucrose' },
          { key: 'b', text: 'Fructose' },
          { key: 'c', text: 'Glucose' },
          { key: 'd', text: 'Maltose' },
        ],
        correctOption: 'a',
        correctAnswer: 'Sucrose',
        explanation:
          'Sucrose (α-D-glucopyranosyl-(1→2)-β-D-fructofuranoside) is a non-reducing disaccharide because the anomeric carbons of both glucose (C1) and fructose (C2) are locked in the glycosidic bond, leaving no free aldehyde or keto group.',
        reference: 'U. Satyanarayana — Chemistry of Carbohydrates',
      },
      {
        number: 4,
        question: 'Ingested Food is degraded by digestive Enzyme into:-',
        options: [
          { key: 'a', text: 'Monosaccharide' },
          { key: 'b', text: 'Amino Acid' },
          { key: 'c', text: 'Free Fatty Acid' },
          { key: 'd', text: 'Usable Nutrients' },
        ],
        correctOption: 'd',
        correctAnswer: 'Usable Nutrients',
        explanation:
          'Digestive enzymes hydrolyse carbohydrates into monosaccharides, proteins into amino acids, and lipids into free fatty acids & monoglycerides—collectively converting complex ingested food into absorbable, usable nutrients.',
        reference: 'A.K. Jain — Digestion & Absorption',
      },
      {
        number: 5,
        question: 'Paneth cell in mucosa of the small Intestine Secrete:-',
        options: [
          { key: 'a', text: 'Defensins' },
          { key: 'b', text: 'Bioactive peptides' },
          { key: 'c', text: 'Bicarboate' },
          { key: 'd', text: 'Pepsin' },
        ],
        correctOption: 'a',
        correctAnswer: 'Defensins',
        explanation:
          'Paneth cells situated at the base of the Crypts of Lieberkühn in the small intestine secrete antimicrobial peptides called α-defensins (cryptdins) and lysozyme, defending the intestinal stem cell niche against luminal microbes.',
        reference: 'Ganong’s Review of Medical Physiology',
      },
      {
        number: 6,
        question: 'Deglutition (Swallowing) centre is situated in:-',
        options: [
          { key: 'a', text: 'Mid brain' },
          { key: 'b', text: 'Pons' },
          { key: 'c', text: 'Medulla' },
          { key: 'd', text: 'Cerbellum' },
        ],
        correctOption: 'c',
        correctAnswer: 'Medulla',
        explanation:
          'The deglutition (swallowing) reflex centre resides in the medulla oblongata (nucleus tractus solitarius and nucleus ambiguus) and lower pons, coordinating the pharyngeal and oesophageal stages via CN V, IX, X, and XII.',
        reference: 'Guyton & Hall — Propulsion & Mixing of Food',
      },
      {
        number: 7,
        question: 'Man is unable to digest dietary:-',
        options: [
          { key: 'a', text: 'Glycogen' },
          { key: 'b', text: 'Dextrin' },
          { key: 'c', text: 'Saccharose' },
          { key: 'd', text: 'Cellulose' },
        ],
        correctOption: 'd',
        correctAnswer: 'Cellulose',
        explanation:
          'Cellulose consists of β(1→4)-linked D-glucose units. Humans lack the enzyme cellulase needed to hydrolyse β(1→4) glycosidic linkages, so dietary cellulose serves as insoluble roughage/fibre aiding bowel motility.',
        reference: 'U. Satyanarayana — Biochemistry',
      },
      {
        number: 8,
        question: 'Antibodies Against sperm Develop:-',
        options: [
          { key: 'a', text: 'After Infection' },
          { key: 'b', text: 'After vasectomy' },
          { key: 'c', text: 'After orchidectomy' },
          { key: 'd', text: 'Secondary to Antibiotic Intake' },
        ],
        correctOption: 'b',
        correctAnswer: 'After vasectomy',
        explanation:
          'Sperm antigens are normally sequestered from the immune system by the blood–testis barrier (Sertoli cell tight junctions). Following vasectomy (or testicular trauma), sperm leakage exposes sequestered antigens to lymphocytes, generating anti-sperm antibodies in ~50–70% of men.',
        reference: 'Ganong’s Review of Medical Physiology',
      },
      {
        number: 9,
        question: 'Destruction of dorsolateral nucleus of thalmus called:-',
        options: [
          { key: 'a', text: 'Hyperphagia' },
          { key: 'b', text: 'Aphoasia' },
          { key: 'c', text: 'Somnolence' },
          { key: 'd', text: 'Restlessness' },
        ],
        correctOption: 'b',
        correctAnswer: 'Aphoasia (Needs Verification — probable print error for Lateral Hypothalamus → Aphagia)',
        needsVerificationNote:
          'Original paper contains probable print errors: “dorsolateral nucleus of thalmus” instead of “lateral hypothalamic nucleus” (feeding centre) and “Aphoasia” instead of “Aphagia”. Lesion of the lateral hypothalamus causes aphagia (loss of appetite/starvation), whereas lesion of the ventromedial hypothalamus causes hyperphagia. Note: lesion of posterior hypothalamus causes somnolence.',
        explanation:
          'In classical hypothalamic physiology, destruction of the lateral hypothalamic area (feeding centre) produces aphagia (printed here as “Aphoasia”), while lesion of the ventromedial nucleus causes hyperphagia. Because the printed question says “dorsolateral nucleus of thalmus” and “Aphoasia”, it is flagged as Needs Verification; option (b) corresponds to the intended aphagia MCQ.',
        reference: 'Guyton & Hall — Hypothalamic Feeding & Satiety Centres (Needs Verification)',
      },
      {
        number: 10,
        question: 'What of the following in Not associated with rolling Eye movement:-',
        options: [
          { key: 'a', text: 'NERM Stage-1' },
          { key: 'b', text: 'NERM Stage-2 and 3' },
          { key: 'c', text: 'NERM Stage-4' },
          { key: 'd', text: 'Paradoxical Sleep' },
        ],
        correctOption: 'd',
        correctAnswer: 'Paradoxical Sleep (Needs Verification — ambiguous original wording)',
        needsVerificationNote:
          'Original paper prints “NERM” for NREM and asks which is NOT associated with “rolling Eye movement”. Physiologically, slow rolling eye movements (SEMs) are the hallmark of NREM Stage-1 (drowsiness/light sleep) and disappear in deeper NREM Stages 2–4, whereas Paradoxical (REM) sleep features conjugate Rapid Eye Movements (REMs), not slow rolling movements. Clarified transparently below.',
        explanation:
          'Slow rolling eye movements occur specifically during transition into NREM Stage-1 sleep. Paradoxical Sleep (REM sleep) is characterized by rapid, darting conjugate eye movements (REMs) with profound skeletal muscle atonia rather than slow rolling eye movements. Note that deeper NREM stages (Stages 2–4) also lack rolling eye movements, making this university question slightly ambiguous.',
        reference: 'Ganong’s Review of Medical Physiology — Sleep Stages (Needs Verification)',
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
        question: 'Draw Labelled diagram of human Digstive System?',
        marks: 5,
        questionType: 'short_answer',
        editorialNote: 'Printed verbatim as “Digstive” on the original paper.',
        answerSections: [
          {
            heading: 'Labelled Schematic Diagram of Human Digestive System',
            diagram: {
              title: 'Alimentary Canal & Accessory Digestive Glands',
              ascii: `               [Oral Cavity: Teeth, Tongue] ── Salivary Glands
                            │                   (Parotid, Submandibular,
                        Pharynx                  Sublingual)
                            │
                       Oesophagus (~25 cm)
                            │
        ┌──────────┐   ┌────┴────┐
        │  Liver   │   │ Stomach │ (Fundus, Body, Pylorus)
        │(Gallblad-│   └────┬────┘
        │  der)────┼────►Duodenum ◄──── Pancreas (Exocrine)
        └──────────┘        │
                       Jejunum & Ileum (Small Intestine ~6 m)
                            │ (Ileocaecal valve)
                  ┌─────────┴─────────┐
              Appendix   Caecum → Ascending Colon → Transverse Colon
                                                          │
                                                   Descending Colon
                                                          │
                                                   Sigmoid Colon
                                                          │
                                                   Rectum → Anal Canal`,
              caption: 'Include both Alimentary Tract (Mouth to Anus) and Accessory Organs (Salivary glands, Liver, Gallbladder, Pancreas) in the exam diagram.',
            },
          },
          {
            heading: 'Key Functional Highlights',
            bullets: [
              'Oral Cavity & Oesophagus: Mastication, salivary amylase starch digestion, deglutition, and peristaltic propulsion.',
              'Stomach: Storage, HCl & pepsinogen secretion (protein digestion), intrinsic factor (Vitamin B₁₂ absorption), chyme formation.',
              'Small Intestine (Duodenum, Jejunum, Ileum): Primary site of enzymatic digestion (pancreatic + bile + brush-border enzymes) and nutrient absorption via villi & microvilli.',
              'Large Intestine: Water and electrolyte absorption, Vitamin K synthesis by colonic flora, and faecal storage/defaecation.',
            ],
          },
        ],
      },
      {
        number: 12,
        question: 'Draw Labelled Diagram of Hypothalmic Relation with Anterior and posterior Pituitary Glands?',
        marks: 5,
        questionType: 'short_answer',
        editorialNote: 'Printed verbatim as “Hypothalmic” on the original paper.',
        answerSections: [
          {
            heading: 'Labelled Schematic Diagram (Vascular vs. Neural Connection)',
            diagram: {
              title: 'Hypothalamo–Pituitary Relationship',
              ascii: `                   ┌──────────────────────────────────────┐
                   │             HYPOTHALAMUS             │
                   │  [Parvocellular      [Magnocellular  │
                   │   Nuclei: Arcuate,    Nuclei: SON &  │
                   │   PVN — Releasing/    PVN — ADH &    │
                   │   Inhibiting Horm.]   Oxytocin]      │
                   └──────────┬──────────────────┬────────┘
                              │ Axons to         │ Hypothalamo-Hypophyseal
                              │ Median Eminence  │ Tract (Direct Neural)
                              ▼                  │
                   [Primary Capillary Plexus]    │
                              │                  │
                   Hypothalamo-Hypophyseal       │
                   Portal Veins (Vascular)       │
                              ▼                  ▼
              ┌───────────────────────┐   ┌───────────────────────┐
              │  ANTERIOR PITUITARY   │   │  POSTERIOR PITUITARY  │
              │  (Adenohypophysis)    │   │  (Neurohypophysis)    │
              │  Secondary Capillaries│   │  Axon Terminals       │
              │  → GH, TSH, ACTH,     │   │  (Herring Bodies)     │
              │    FSH, LH, Prolactin │   │  → Releases ADH &     │
              └───────────────────────┘   │    Oxytocin to blood  │
                                          └───────────────────────┘`,
              caption: 'Anterior pituitary is regulated via a VASCULAR link (portal system); Posterior pituitary is regulated via a DIRECT NEURAL link (hypothalamo-hypophyseal tract).',
            },
          },
          {
            heading: 'Key Points to Write Alongside the Diagram',
            bullets: [
              'Anterior Pituitary (Vascular / Neurohumoral Control): Hypothalamic releasing (TRH, CRH, GnRH, GHRH) and inhibiting (Somatostatin, Dopamine/PIH) hormones enter the primary plexus at the median eminence and travel via portal vessels to regulate adenohypophyseal cells.',
              'Posterior Pituitary (Direct Neural Control): Supraoptic nucleus (chiefly ADH/vasopressin) and Paraventricular nucleus (chiefly Oxytocin) synthesize hormones transported down axons with neurophysins to nerve terminals in the pars nervosa for exocytosis into systemic capillaries.',
            ],
          },
        ],
      },
      {
        number: 13,
        question: 'Draw Labelled Diagram of Male Reproductive Organ?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Labelled Schematic Diagram of Male Reproductive System',
            diagram: {
              title: 'Sagittal View of Male Reproductive Organs',
              ascii: `                         ┌─────────────────┐
                         │ Urinary Bladder │
                         └────────┬────────┘   ┌───────────────┐
         Vas Deferens ────────────┼────────────┤Seminal Vesicle│
        (Ductus deferens)         │            └───────┬───────┘
               │          ┌───────┴───────┐  Ejaculatory Duct
               │          │Prostate Gland │◄───────────┘
               │          └───────┬───────┘
               │     Bulbourethral (Cowper's) Gland
               │                  │
          Epididymis       Prostatic / Membranous / Penile Urethra
        (Head,Body,Tail)          │
               │           ┌──────┴──────┐
         ┌─────┴─────┐     │    Penis    │ (Corpora cavernosa,
         │  Testis   │     │(Glans penis)│  Corpus spongiosum)
         │(Scrotum)  │     └─────────────┘
         └───────────┘`,
              caption: 'Label primary sex organs (Testes), duct system (Epididymis, Vas deferens, Ejaculatory duct, Urethra), accessory glands (Seminal vesicles, Prostate, Bulbourethral glands), and external genitalia (Scrotum, Penis).',
            },
          },
          {
            heading: 'Brief Functional Summary',
            bullets: [
              'Testes (Primary Sex Organs): Seminiferous tubules produce spermatozoa (spermatogenesis); Leydig interstitial cells secrete testosterone; Sertoli cells nourish germ cells and form the blood–testis barrier.',
              'Epididymis & Vas Deferens: Site of sperm maturation, motility acquisition, storage, and transport during ejaculation.',
              'Accessory Glands: Seminal vesicles (~60% semen volume, fructose-rich alkaline fluid), Prostate (~25–30%, citrate, PSA, zinc), and Cowper’s glands (pre-ejaculatory lubricating mucus).',
            ],
          },
        ],
      },
      {
        number: 14,
        question: 'Draw Labelled Diagram Descending Pyramidal Tract?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Labelled Diagram of the Corticospinal (Pyramidal) Tract',
            diagram: {
              title: 'Origin, Course & Decussation of the Pyramidal Tract',
              ascii: `  PRIMARY MOTOR CORTEX (Area 4 — Betz Cells), Premotor (Area 6) & Somatosensory (3,1,2)
                                       │
                                 Corona Radiata
                                       │
                         Internal Capsule (Posterior Limb)
                                       │
                        Midbrain (Middle 3/5 of Crus Cerebri)
                                       │
                             Pons (Ventral / Basilar Pons)
                                       │
                           Medulla (Ventral Pyramids)
                      ┌────────────────┴────────────────┐
             ~80–85% DECUSSATE                  ~15–20% UNDECUSSATED
         (Motor Decussation — Lower Medulla)            │
                      │                                 │
        Lateral Corticospinal Tract       Anterior (Ventral) Corticospinal Tract
       (Lateral funiculus of spinal cord)  (Anterior funiculus; crosses at segment)
                      │                                 │
                      └────────────────┬────────────────┘
                                       ▼
                Anterior Horn Cells (α & γ Lower Motor Neurons)
                                       │
                     Spinal Nerve → Voluntary Skeletal Muscles`,
              caption: 'Upper Motor Neurons (UMN) descend from cortex to spinal cord; Lower Motor Neurons (LMN) exit via anterior horn to skeletal muscle.',
            },
          },
          {
            heading: 'Key Functions & Clinical Correlation',
            bullets: [
              'Function: Executes fine, discrete, skilled voluntary movements (especially of distal extremities/fingers) and facilitates flexor muscle tone.',
              'Upper Motor Neuron (UMN) Lesion (e.g., Internal Capsule stroke): Contralateral spastic hemiplegia, hyperreflexia (exaggerated DTRs), loss of superficial reflexes, and positive Babinski sign (extensor plantar response).',
            ],
          },
        ],
      },
      {
        number: 15,
        question: 'Define and Labelled Diagram of Olfactory Pathway?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'The olfactory pathway is the special visceral afferent neural pathway that detects airborne chemical odorants in the nasal cavity and transmits smell impulses directly to the cerebral cortex (notably bypassing the thalamus before reaching primary olfactory cortex).',
            ],
          },
          {
            heading: 'Labelled Diagram of Olfactory Pathway',
            diagram: {
              title: 'Course of Olfactory Pathway (CN I)',
              ascii: `  Odorant Molecules (dissolved in nasal mucus)
                     │
                     ▼
  Olfactory Epithelium (Roof of Nasal Cavity — Bipolar Olfactory Receptor Neurons)
                     │  [Unmyelinated axons = Filia Olfactoria (CN I)]
                     │  pass through Cribriform Plate of Ethmoid Bone
                     ▼
  Olfactory Bulb ──► Glomeruli (synapse on Mitral & Tufted Cells;
                     │          modulated by Periglomerular & Granule cells)
                     ▼
               Olfactory Tract
          ┌──────────┴──────────┐
   Lateral Olfactory Stria   Medial Olfactory Stria
          │                     │
  Primary Olfactory Cortex   Anterior Commissure → Contralateral Bulb
  (Piriform cortex, Amygdala,
   Entorhinal cortex — Limbic)
          │
          ▼
  Mediodorsal Thalamus ──► Orbitofrontal Cortex (Conscious smell discrimination)`,
            },
          },
          {
            heading: 'Unique Physiological Features',
            bullets: [
              'Direct Cortical Access: Only sensory pathway whose primary cortical projection reaches cortex without an obligatory thalamic relay.',
              'Rapid Adaptation & Limbic Link: Receptors adapt quickly (~50% in first second); direct projection to amygdala/hippocampus explains strong emotional and memory triggers of odours.',
              'Clinical Note: Anosmia (loss of smell) may result from upper respiratory infection, head injury shearing filia olfactoria at cribriform plate, or frontal lobe meningioma.',
            ],
          },
        ],
      },
      {
        number: 16,
        question: 'Draw Labelled Diagram of Internal Ear?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Labelled Schematic Diagram of the Internal Ear (Labyrinth)',
            diagram: {
              title: 'Bony & Membranous Labyrinth of Internal Ear',
              ascii: `            ╭─── Superior Semicircular Canal
            │╭── Posterior Semicircular Canal   (Ampullae contain Crista
            ││╭─ Lateral Semicircular Canal      Ampullaris — Angular Accel.)
            ╰┴┴──────────┐
                         ▼
                 ┌──────────────┐
      Oval Window┤  VESTIBULE   │◄── Utricle & Saccule
     (Stapes)    │ (Perilymph)  │    (Maculae — Linear Accel. & Gravity)
                 └──────┬───────┘
                        │  ──► Vestibulocochlear Nerve (CN VIII)
                        ▼
                 ╭─────────────╮  COCHLEA (2.5–2.75 turns around Modiolus)
     Round Window│  Scala      │  • Scala Vestibuli (Perilymph — Na⁺ rich)
                 │  Media      │  • Scala Media (Endolymph — K⁺ rich)
                 │  (Organ of  │    └─ Organ of Corti on Basilar Membrane
                 │   Corti)    │  • Scala Tympani (Perilymph)
                 ╰─────────────╯`,
            },
          },
          {
            heading: 'Key Functional Divisions',
            bullets: [
              'Bony vs. Membranous Labyrinth: Bony labyrinth is filled with Perilymph (ECF-like, high Na⁺); membranous labyrinth floating inside is filled with Endolymph (ICF-like, high K⁺, +80 mV endocochlear potential).',
              'Auditory Apparatus (Cochlea): Organ of Corti houses inner hair cells (chief auditory transducers) and outer hair cells (cochlear amplifier) resting on the basilar membrane under the tectorial membrane.',
              'Vestibular Apparatus (Equilibrium): Semicircular canals detect angular acceleration; Utricle (horizontal) and Saccule (vertical) detect linear acceleration and static head tilt.',
            ],
          },
        ],
      },
      {
        number: 17,
        question: 'Define the Two major forms of Protein Calorie Malnutrition?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition',
            paragraphs: [
              'Protein-Calorie Malnutrition (PCM / Protein-Energy Malnutrition, PEM) is a spectrum of nutritional deficiency syndromes occurring predominantly in infants and young children due to inadequate intake of dietary protein, calories, or both. Its two classical severe clinical forms are Kwashiorkor and Marasmus.',
            ],
          },
          {
            heading: 'Comparison of Kwashiorkor vs. Marasmus',
            table: {
              headers: ['Feature', 'Kwashiorkor', 'Marasmus'],
              rows: [
                ['Primary Deficiency', 'Predominant PROTEIN deficiency with near-adequate carbohydrate calories', 'Severe deficiency of BOTH TOTAL CALORIES (energy) and PROTEIN'],
                ['Typical Age of Onset', '1–5 years (often after abrupt weaning onto starchy gruels)', 'Infants under 1 year of age'],
                ['Oedema', 'MARKED pitting oedema (legs, face, ascites — “moon face”)', 'ABSENT (no oedema)'],
                ['Muscle & Fat Wasting', 'Subcutaneous fat relatively preserved; moderate muscle wasting', 'SEVERE emaciation — loss of both subcutaneous fat & muscle (“skin and bones”, wizened “monkey/old-man” facies)'],
                ['Liver & Abdomen', 'Enlarged fatty liver (hepatomegaly due to ↓ apolipoprotein synthesis) & pot-belly', 'No fatty liver; scaphoid or mildly distended abdomen'],
                ['Skin & Hair Changes', 'Flaky-paint dermatosis, hypopigmentation; sparse, dry, reddish/discoloured hair (“flag sign”)', 'Dry, wrinkled loose skin; hair thin/brittle without colour bands'],
                ['Behaviour & Appetite', 'Apathetic, irritable, lethargic; poor appetite (anorexia)', 'Alert, fretful, intensely hungry (voracious appetite initially)'],
                ['Serum Albumin', 'Markedly LOW (<2.5 g/dL)', 'Normal or only mildly reduced'],
              ],
            },
          },
        ],
      },
      {
        number: 18,
        question: 'Define the classification of Lipid in short?',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition of Lipids',
            paragraphs: [
              'Lipids are heterogeneous organic biomolecules (esters of fatty acids with alcohols) that are insoluble in water but soluble in non-polar organic solvents (ether, chloroform, benzene) and are utilized by living organisms for energy storage, membrane structure, and signalling.',
            ],
          },
          {
            heading: 'Bloor’s Classification of Lipids',
            table: {
              headers: ['Major Class', 'Sub-classes & Composition', 'Examples & Biological Role'],
              rows: [
                [
                  '1. Simple Lipids (Esters of fatty acids + alcohol)',
                  'a) Neutral Fats / Triacylglycerols (fatty acids + glycerol)\nb) Waxes (fatty acids + high-MW monohydric alcohol)',
                  'Triglycerides (adipose energy depot, thermal insulation); Beeswax, Lanolin, Cerumen.',
                ],
                [
                  '2. Complex / Compound Lipids (Esters + additional group)',
                  'a) Phospholipids (Glycerophospholipids & Sphingophospholipids)\nb) Glycolipids (Cerebrosides, Gangliosides)\nc) Lipoproteins (Chylomicrons, VLDL, LDL, HDL)\nd) Sulpholipids & Aminolipids',
                  'Lecithin (lung surfactant, cell membrane), Sphingomyelin (myelin sheath), Lipoproteins (plasma lipid transport).',
                ],
                [
                  '3. Derived Lipids (Hydrolysis products of simple/complex lipids)',
                  'Fatty acids (saturated, MUFA, PUFA/essential), Glycerol, Steroids/Sterols, Ketone bodies, Fat-soluble vitamins, Eicosanoids',
                  'Cholesterol (membrane fluidity, steroid hormones, bile acids), Prostaglandins, Vitamins A, D, E, K.',
                ],
                [
                  '4. Miscellaneous Lipids',
                  'Hydrocarbons, Carotenoids, Terpenes, Squalene',
                  'β-carotene (provitamin A), Squalene (cholesterol precursor).',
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
    instruction: 'All questions are compulsory. Each question carries 10 Makrs.',
    questions: [
      {
        number: 19,
        question: 'Define “mineralocorticoid” and give its principal action?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Source',
            paragraphs: [
              'Mineralocorticoids are C₂₁ steroid hormones secreted by the Zona Glomerulosa (outermost layer) of the adrenal cortex that primarily regulate extracellular fluid (ECF) volume and electrolyte homeostasis (specifically Na⁺, K⁺, and H⁺ balance). Aldosterone accounts for ~90–95% of all mineralocorticoid activity (minor contributors: 11-deoxycorticosterone [DOC] and corticosterone).',
            ],
          },
          {
            heading: '2. Cellular Mechanism of Action',
            bullets: [
              'Lipophilic aldosterone diffuses across the basolateral membrane of renal Principal cells (late DCT & cortical collecting duct) and binds intracellular Mineralocorticoid Receptors (MR).',
              'The hormone-receptor complex translocates to the nucleus, stimulating transcription of Aldosterone-Induced Proteins (AIPs): (a) Epithelial Sodium Channels (ENaC) on the luminal membrane, (b) Basolateral Na⁺-K⁺-ATPase pumps, and (c) Mitochondrial ATP-generating enzymes.',
            ],
          },
          {
            heading: '3. Principal Actions of Aldosterone',
            bullets: [
              '1. Sodium & Water Conservation (Renal): Increases active Na⁺ reabsorption in the late distal tubule and collecting duct; water follows osmotically → expands ECF volume and maintains arterial blood pressure. (Note: “Aldosterone Escape” prevents progressive oedema once ECF expands ~10–15% via pressure natriuresis and ANP.)',
              '2. Potassium Excretion: Reabsorption of Na⁺ creates a lumen-negative electrical potential that drives K⁺ secretion from principal cells into tubular urine → lowers plasma K⁺ (prevents hyperkalaemia).',
              '3. Hydrogen Ion (H⁺) Secretion: Stimulates H⁺-ATPase in α-intercalated cells of the collecting duct → promotes acid excretion (excess aldosterone causes metabolic alkalosis).',
              '4. Extrarenal Actions: Enhances Na⁺ reabsorption and K⁺ secretion in sweat glands (preventing salt depletion in hot climates), salivary glands, and colonic epithelium.',
            ],
          },
          {
            heading: '4. Regulation of Aldosterone Secretion',
            bullets: [
              'Renin–Angiotensin–Aldosterone System (RAAS — Primary): Hypovolaemia, hypotension, or low renal Na⁺ delivery releases Renin → Angiotensin II → potent stimulation of zona glomerulosa.',
              'Hyperkalaemia (Direct Effect): Even a small rise (+0.5–1 mEq/L) in plasma K⁺ directly depolarizes zona glomerulosa cells to stimulate aldosterone release.',
              'ACTH (Permissive): Required for basal maintenance; minor acute role compared to Angiotensin II and K⁺.',
              'Inhibitory Factor: Atrial Natriuretic Peptide (ANP) inhibits both renin and aldosterone secretion.',
            ],
          },
          {
            heading: '5. Applied Physiology',
            bullets: [
              'Hyperaldosteronism (Conn’s Syndrome — adrenal adenoma): Hypertension, hypokalaemia (muscle weakness/tetany), metabolic alkalosis, and suppressed plasma renin.',
              'Hypoaldosteronism (Addison’s Disease): Hyponatraemia, hyperkalaemia, metabolic acidosis, hypotension, and risk of fatal Addisonian crisis.',
            ],
          },
        ],
      },
      {
        number: 20,
        question: 'Define Composition, function and regulation of Bile?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & General Properties',
            paragraphs: [
              'Bile is a golden-yellow (hepatic) to greenish-brown (gallbladder), alkaline digestive and excretory fluid continuously synthesized by hepatocytes (500–1000 mL/day), stored and concentrated 5–10× in the gallbladder, and discharged into the second part of the duodenum via the common bile duct.',
            ],
          },
          {
            heading: '2. Composition of Hepatic vs. Gallbladder Bile',
            table: {
              headers: ['Constituent', 'Hepatic Bile', 'Gallbladder Bile (Concentrated)'],
              rows: [
                ['Water', '~97.5%', '~89–92% (water & electrolytes reabsorbed)'],
                ['Total Solids', '~2.5%', '~8–11%'],
                ['pH', '7.8 – 8.6 (alkaline)', '7.0 – 7.4 (slightly less alkaline)'],
                ['Bile Salts (Na⁺/K⁺ taurocholate & glycocholate)', '~0.7–1.1 g/dL', '~6.0 g/dL'],
                ['Bile Pigments (Conjugated Bilirubin, Biliverdin)', '~0.04–0.2 g/dL', '~0.3–1.0 g/dL'],
                ['Lipids (Cholesterol & Phospholipids/Lecithin)', 'Cholesterol ~0.06 g/dL; Lecithin ~0.04 g/dL', 'Cholesterol ~0.3–0.9 g/dL; Lecithin ~0.3–1.2 g/dL'],
                ['Inorganic Ions & Mucin', 'Na⁺, K⁺, Ca²⁺, Cl⁻, HCO₃⁻; low mucin', 'Higher Ca²⁺ & K⁺; abundant gallbladder mucin'],
              ],
            },
          },
          {
            heading: '3. Principal Functions of Bile (Note: Bile Contains NO Digestive Enzymes)',
            bullets: [
              'Emulsification of Fats: Amphipathic bile salts lower surface tension and break large dietary fat globules into tiny droplets, vastly increasing surface area for pancreatic lipase.',
              'Micelle Formation & Fat Absorption: Bile salts + phospholipids form water-soluble mixed micelles that transport fatty acids, monoglycerides, cholesterol, and fat-soluble vitamins (A, D, E, K) across the unstirred water layer to enterocytes.',
              'Activation of Pancreatic Lipase & Neutralization of Acid Chyme: Alkaline HCO₃⁻ buffers acidic gastric chyme in the duodenum, providing optimal pH for pancreatic enzymes.',
              'Excretory Route: Eliminates conjugated bilirubin, excess cholesterol, heavy metals (copper, zinc), drugs, and steroid metabolites.',
              'Prevention of Gallstones: Bile salts and lecithin keep hydrophobic cholesterol solubilized in micelles; cholesterol supersaturation precipitates gallstones (cholelithiasis).',
              'Choleretic, Laxative & Antiseptic Actions: Reabsorbed bile salts (enterohepatic circulation — ~95% recycled in terminal ileum) stimulate further bile secretion; promote colonic peristalsis and inhibit bacterial overgrowth.',
            ],
          },
          {
            heading: '4. Regulation of Bile Secretion & Gallbladder Emptying',
            bullets: [
              'Choleretics (Increase Bile Synthesis by Hepatocytes): (a) Bile salts themselves via enterohepatic circulation (most potent), (b) Secretin (stimulates HCO₃⁻- and water-rich ductular bile secretion), (c) Vagal stimulation (minor increase during cephalic/gastric phases).',
              'Cholagogues (Stimulate Gallbladder Contraction & Sphincter of Oddi Relaxation): (a) Cholecystokinin (CCK — most potent, released from duodenal I-cells in response to dietary fat and amino acids), (b) Vagal acetylcholine stimulation.',
            ],
          },
        ],
      },
      {
        number: 21,
        question: 'Define Puberty what control its onset? Describe changes during puberty in Boys and Girls?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition',
            paragraphs: [
              'Puberty is the transitional developmental period between childhood and adulthood during which the hypothalamic–pituitary–gonadal (HPG) axis matures, gonads become gametogenically and endocrinologically active, secondary sexual characteristics appear, and reproductive capability is attained (typically 9–14 years in boys; 8–13 years in girls).',
            ],
          },
          {
            heading: '2. Control of Onset of Puberty',
            bullets: [
              'Reactivation of GnRH Pulse Generator: During childhood, the hypothalamic GnRH pulse generator is suppressed by central neural inhibition (GABA) and extreme sensitivity to negative sex-steroid feedback. At puberty, Kisspeptin (KISS1 neurons) and glutamate stimulate pulsatile nocturnal GnRH release.',
              'Anterior Pituitary Gonadotropins: Pulsatile GnRH drives pulsatile LH and FSH secretion → stimulates Leydig/Sertoli cells in testes (testosterone & spermatogenesis) and theca/granulosa cells in ovaries (oestrogen, progesterone & follicular maturation).',
              'Permissive Metabolic & Genetic Factors: Critical body mass/fat threshold signalled by Leptin, genetic ethnicity, nutrition, and adrenal maturation (adrenarche — DHEA/DHEA-S).',
            ],
          },
          {
            heading: '3. Pubertal Changes in Boys vs. Girls',
            table: {
              headers: ['Domain', 'Changes in Boys (Testosterone-Driven)', 'Changes in Girls (Oestrogen & Adrenal Androgen-Driven)'],
              rows: [
                ['First Sign', 'Testicular enlargement (>4 mL volume) & scrotal thinning/pigmentation', 'Thelarche (breast bud development) followed closely by Pubarche'],
                ['Growth Spurt', 'Later & more prolonged (~12–16 yrs); broader shoulders, increased skeletal muscle mass & bone density', 'Earlier (~10–13 yrs); widening of bony pelvis/hips & characteristic gynoid subcutaneous fat distribution'],
                ['Genital & Reproductive', 'Enlargement of penis, prostate & seminal vesicles; onset of spermatogenesis & spermarche', 'Enlargement of uterus, vagina & labia; onset of cyclic ovulation and Menarche (first menstruation, typically 11–14 yrs)'],
                ['Hair & Skin', 'Facial (beard/moustache), chest, axillary & diamond-shaped pubic hair; sebaceous gland activity (acne)', 'Axillary & triangular (inverted) pubic hair (adrenal androgens); softer skin, occasional acne'],
                ['Voice & Psychological', 'Laryngeal hypertrophy & vocal cord lengthening → voice deepens (“cracking”); increased libido & identity formation', 'Minimal laryngeal change (voice stays higher-pitched); emotional maturation & reproductive cycle awareness'],
              ],
            },
          },
          {
            heading: '4. Applied Note',
            bullets: [
              'Precocious Puberty: Onset before age 8 in girls or age 9 in boys (central GnRH-dependent or peripheral gonadal/adrenal tumour).',
              'Delayed Puberty: Absence of secondary sexual signs by age 13 in girls or age 14 in boys (constitutional delay, Kallmann syndrome, Turner/Klinefelter syndrome).',
            ],
          },
        ],
      },
      {
        number: 22,
        question: 'Classify Reflexes Give two examples of each type of Reflex and function?',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Components of a Reflex Arc',
            paragraphs: [
              'A reflex is an involuntary, rapid, predictable motor or secretory response to a specific sensory stimulus mediated by a Reflex Arc comprising five essential elements: Receptor → Afferent (Sensory) Neuron → Integrating Centre (CNS Synapse) → Efferent (Motor) Neuron → Effector Organ (Muscle or Gland).',
            ],
          },
          {
            heading: '2. Comprehensive Classification of Reflexes (With Two Examples & Functions Each)',
            table: {
              headers: ['Basis of Classification', 'Sub-types', 'Two Classic Examples', 'Physiological Function'],
              rows: [
                [
                  '1. Clinical Classification',
                  'a) Superficial Reflexes\nb) Deep (Stretch/Tendon) Reflexes\nc) Visceral (Autonomic) Reflexes\nd) Pathological Reflexes',
                  'a) Plantar reflex, Abdominal reflex (also Corneal)\nb) Knee jerk (L2–L4), Ankle jerk (S1–S2)\nc) Pupillary light reflex, Baroreceptor reflex\nd) Babinski sign, Ankle clonus',
                  'a) Protective withdrawal & corticospinal integrity check\nb) Maintains muscle tone, posture & spinal segment testing\nc) Regulates light entry, BP, micturition & visceral homeostasis\nd) Diagnostic markers of Upper Motor Neuron (UMN) lesions',
                ],
                [
                  '2. Number of Synapses',
                  'a) Monosynaptic Reflex\nb) Polysynaptic Reflex',
                  'a) Knee jerk (patellar), Biceps jerk\nb) Flexor withdrawal reflex, Crossed extensor reflex',
                  'a) Instantaneous posture stabilization & stretch compensation\nb) Protective escape from painful stimuli with contralateral weight support',
                ],
                [
                  '3. Anatomical Level of Integration',
                  'a) Spinal Reflexes\nb) Medullary / Brainstem Reflexes\nc) Midbrain / Cortical Reflexes',
                  'a) Stretch reflex, Flexor withdrawal reflex\nb) Swallowing reflex, Coughing/Baroreceptor reflex\nc) Pupillary light reflex, Visual placing/conditioned reflex',
                  'a) Rapid segmental posture & protection without brain delay\nb) Vital cardiorespiratory & airway protection\nc) Ocular adaptation, righting posture & learned motor responses',
                ],
                [
                  '4. Inborn vs. Acquired',
                  'a) Unconditioned (Inborn) Reflex\nb) Conditioned (Acquired / Pavlovian) Reflex',
                  'a) Salivation on food in mouth, Suckling in newborn\nb) Salivation at sight/smell of food, Braking at a red traffic light',
                  'a) Immediate survival & innate homeostatic protection\nb) Anticipatory digestive preparation & learned adaptive behaviour',
                ],
                [
                  '5. Purpose / Physiological Type',
                  'a) Flexor (Protective) Reflex\nb) Extensor (Antigravity) Reflex',
                  'a) Withdrawal from hot object, Corneal blink reflex\nb) Knee jerk, Crossed extensor / positive supporting reflex',
                  'a) Protects body tissues from thermal/mechanical injury\nb) Maintains upright bipedal posture against gravity',
                ],
              ],
            },
          },
          {
            heading: '3. Key Reflex Properties (Sherrington)',
            bullets: [
              'One-way conduction, central synaptic delay, spatial & temporal summation, reciprocal innervation (contraction of agonist with simultaneous inhibition of antagonist), and fatigue.',
            ],
          },
        ],
      },
      {
        number: 23,
        question: 'Describe the Type of Neuron present in ratina? and give their function?',
        marks: 10,
        questionType: 'long_answer',
        editorialNote: 'Printed verbatim as “ratina” on the original paper.',
        answerSections: [
          {
            heading: '1. Introduction',
            paragraphs: [
              'The retina is the innermost light-sensitive neural coat of the eyeball (embryologically an outgrowth of the diencephalon) organized into 10 histological layers containing six major neuronal cell types arranged in a vertical signal-transmission chain and horizontal modulatory circuits.',
            ],
          },
          {
            heading: '2. Schematic Pathway of Retinal Neurons',
            diagram: {
              title: 'Vertical & Lateral Neuronal Organization of the Retina',
              ascii: `  Light ──► passes through inner layers to reach outer Photoreceptors:

  [1. Photoreceptors: RODS & CONES]  (Light → Hyperpolarizing Receptor Potential)
               │         ▲
               │   [2. Horizontal Cells]  (Lateral inhibition / contrast)
               ▼
       [3. Bipolar Cells]  (ON-centre & OFF-centre vertical relay)
               │         ▲
               │   [4. Amacrine Cells]    (Temporal/motion processing)
               ▼
       [5. Ganglion Cells] (ONLY retinal neurons generating Action Potentials!)
               │
               ▼
         Optic Nerve (CN II) ──► Lateral Geniculate Body ──► Visual Cortex`,
            },
          },
          {
            heading: '3. Types of Retinal Neurons & Their Specific Functions',
            table: {
              headers: ['Neuronal Type', 'Retinal Layer / Location', 'Key Physiological Function'],
              rows: [
                [
                  '1. Photoreceptors — Rods (~120 million)',
                  'Outer nuclear & photoreceptor layer (abundant in peripheral retina; absent in fovea)',
                  'Contain Rhodopsin pigment; high light sensitivity, low acuity; mediate SCOTOPIC (dim-light / night) and achromatic (black-and-white) vision.',
                ],
                [
                  '2. Photoreceptors — Cones (~6 million)',
                  'Concentrated densely in Fovea Centralis (macula)',
                  'Contain 3 photopsins (Red/L, Green/M, Blue/S); low sensitivity, high spatial resolution; mediate PHOTOPIC (bright daylight), sharp visual acuity, and COLOUR vision.',
                ],
                [
                  '3. Bipolar Cells',
                  'Inner nuclear layer (vertical 1st-order relay)',
                  'Transmit graded hyperpolarizing/depolarizing signals vertically from rods & cones to ganglion cells; segregate pathways into ON-centre and OFF-centre channels.',
                ],
                [
                  '4. Ganglion Cells (~1.2 million)',
                  'Ganglion cell layer (axons form Optic Nerve CN II)',
                  'Final output neurons of the retina and the ONLY retinal cells that fire true ALL-OR-NONE ACTION POTENTIALS. Subtypes: M-cells (magnocellular — movement/depth), P-cells (parvocellular — fine detail/colour), and intrinsically photosensitive melanopsin cells (ipRGCs — circadian rhythm & pupillary light reflex).',
                ],
                [
                  '5. Horizontal Cells',
                  'Outer part of inner nuclear layer (outer plexiform synapses)',
                  'Release inhibitory GABA laterally between photoreceptors and bipolar cells → create centre-surround receptive fields and sharpen visual contrast & edges (lateral inhibition).',
                ],
                [
                  '6. Amacrine Cells',
                  'Inner part of inner nuclear layer (inner plexiform synapses)',
                  'Axonless inhibitory/modulatory interneurons connecting bipolar & ganglion cells; detect directional motion, rapid illumination changes, and relay rod bipolar signals.',
                ],
              ],
            },
          },
          {
            heading: '4. Supporting Retinal Glia & Clinical Note',
            bullets: [
              'Müller Cells: Principal radial neuroglial cells providing structural scaffolding, K⁺ buffering, and metabolic support across all retinal layers.',
              'Clinical Correlation: Vitamin A deficiency impairs rhodopsin regeneration in rods causing Night Blindness (Nyctalopia); cone photopsin gene defects cause Colour Blindness; loss of ganglion cell axons occurs in Glaucoma.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: MGGAU_2026_PB2_VERBATIM,
};
