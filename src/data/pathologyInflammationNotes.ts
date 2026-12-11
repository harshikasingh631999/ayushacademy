import type { StudyNote } from '../types/academy';

export const PATHOLOGY_INFLAMMATION_NOTE_ID = 'note_pat_inflammation_complete';

export type PathologyDiagramId =
  | 'acute-inflammation-flowchart'
  | 'leukocyte-recruitment'
  | 'arachidonic-acid-pathway'
  | 'know-your-cells'
  | 'granuloma-schematic'
  | 'acute-vs-chronic-microscope';

export type PathologyContentBlock =
  | { type: 'subheading'; text: string }
  | { type: 'minorHeading'; text: string }
  | { type: 'paragraph'; text: string; italic?: boolean }
  | { type: 'bullets'; items: string[] }
  | { type: 'ordered'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; variant: 'info' | 'trick' | 'mnemonic'; title?: string; body: string }
  | { type: 'mnemonics'; items: Array<{ title: string; body: string }> }
  | {
      type: 'diagram';
      diagramId: PathologyDiagramId;
      ariaLabel: string;
      caption?: string;
    }
  | {
      type: 'mcqs';
      items: Array<{
        number: number;
        question: string;
        options: [string, string, string, string];
      }>;
      answersText: string;
    };

export interface PathologyNoteSection {
  id: string;
  navLabel: string;
  heading: string;
  blocks: PathologyContentBlock[];
}

export const PATHOLOGY_INFLAMMATION_HEADER = {
  title: 'Acute and Chronic Inflammation',
  subtitle:
    'Complete pathology notes in easy English: diagrams, tricks, mnemonics, short answers, viva and 30 MCQs',
  whatYouWillLearn:
    'what inflammation is; the vascular and cellular events of acute inflammation; chemical mediators; types and outcomes; systemic effects; chronic and granulomatous inflammation; differences between acute and chronic; mnemonics; solved practice questions.',
  summaryTable: {
    heading: '30-second summary',
    headers: ['', 'Acute inflammation', 'Chronic inflammation'],
    rows: [
      ['**Time**', 'Minutes to days', 'Weeks to years'],
      ['**Cell**', 'Neutrophil', 'Macrophage + lymphocyte + plasma cell'],
      [
        '**Key events**',
        'Vasodilation, leak, white cells enter',
        'Cells infiltrate, tissue breaks down, repair (fibrosis)',
      ],
      ['**Signs**', 'Red, hot, swollen, painful', 'Subtle; scarring'],
      ['**Special form**', 'Abscess, pseudomembrane', 'Granuloma (TB, sarcoid)'],
    ],
  },
  disclaimer:
    'Prepared as exam-oriented revision notes. Please cross-check details with your prescribed textbook (for example Robbins Basic Pathology or Harsh Mohan) before using them for teaching.',
};

export const PATHOLOGY_INFLAMMATION_SECTIONS: PathologyNoteSection[] = [
  {
    id: 'introduction',
    navLabel: '1 Introduction',
    heading: '1. Introduction',
    blocks: [
      {
        type: 'paragraph',
        text: "**Inflammation** is the body's protective response to injury or infection. Its job is to (1) get rid of the cause (germs, toxins, dead cells) and (2) start repairing the damaged tissue. It brings blood, plasma proteins and white blood cells (leukocytes) from the blood to the injured site.",
      },
      { type: 'subheading', text: 'Causes of inflammation' },
      {
        type: 'bullets',
        items: [
          '**Infections:** bacteria, viruses, fungi, parasites',
          '**Tissue necrosis:** for example, myocardial infarction (dead tissue itself triggers inflammation)',
          '**Trauma and physical agents:** cuts, burns, frostbite, radiation',
          '**Chemical agents:** acids, alkalis, environmental toxins',
          '**Foreign bodies:** splinters, sutures, talc, dirt',
          '**Immune reactions:** allergies and autoimmune diseases (hypersensitivity)',
        ],
      },
      { type: 'subheading', text: 'Main players' },
      {
        type: 'paragraph',
        text: 'Blood vessels (venules and capillaries), circulating cells (neutrophils, monocytes, lymphocytes, eosinophils, platelets), plasma proteins (complement, kinins, clotting factors), tissue cells (mast cells, macrophages, endothelium, fibroblasts) and the extracellular matrix.',
      },
      { type: 'subheading', text: 'Types' },
      {
        type: 'table',
        headers: ['Type', 'Onset and duration', 'Main cells'],
        rows: [
          ['**Acute**', 'Starts within minutes; lasts hours to a few days', 'Neutrophils (later monocytes)'],
          [
            '**Chronic**',
            'Slow onset; lasts weeks to months or years',
            'Macrophages, lymphocytes, plasma cells',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Inflammation is usually helpful. But when it is excessive, prolonged or misdirected, it causes disease (for example rheumatoid arthritis, asthma, atherosclerosis).',
      },
    ],
  },
  {
    id: 'acute-inflammation',
    navLabel: '2 Acute inflammation',
    heading: '2. Acute inflammation',
    blocks: [
      {
        type: 'paragraph',
        text: '**Definition:** a rapid, short-lived response to injury, with **exudation of fluid and plasma proteins** and **emigration of leukocytes**, mainly neutrophils.',
      },
      { type: 'subheading', text: 'Three major components' },
      {
        type: 'ordered',
        items: [
          '**Vasodilation:** more blood flow to the area.',
          '**Increased vascular permeability:** protein-rich fluid leaks out.',
          '**Leukocyte emigration and activation:** white cells reach the site, then kill and clear the cause.',
        ],
      },
      { type: 'subheading', text: 'The five cardinal signs' },
      {
        type: 'table',
        headers: ['Sign', 'Meaning', 'Why it happens'],
        rows: [
          ['**Rubor**', 'Redness', 'Vasodilation; more blood in the area'],
          ['**Calor**', 'Heat', 'Increased blood flow (and fever in systemic cases)'],
          ['**Tumor**', 'Swelling', 'Edema: fluid leaks out of vessels (exudate)'],
          ['**Dolor**', 'Pain', 'Bradykinin, prostaglandin E2 and pressure of edema on nerves'],
          [
            '**Functio laesa**',
            'Loss of function',
            'Pain plus swelling. Added by Virchow; the first four are by Celsus',
          ],
        ],
      },
      { type: 'subheading', text: 'Triple response of Lewis (a favourite question)' },
      {
        type: 'paragraph',
        text: 'Scratch the skin firmly with a blunt object. Within minutes three changes appear, caused by **histamine**:',
      },
      {
        type: 'table',
        headers: ['Part', 'What you see', 'Cause'],
        rows: [
          ['**1. Red line**', 'A thin red line within seconds', 'Dilation of capillaries (and venules)'],
          ['**2. Flare**', 'A bright red, spreading halo around the line', 'Axon reflex: dilation of nearby arterioles'],
          ['**3. Wheal**', 'A raised, pale swelling', 'Edema: leaky venules push fluid into tissue'],
        ],
      },
      {
        type: 'callout',
        variant: 'trick',
        body: '**Trick:** go along the vessel tree. **Line = capillary, Flare = arteriole (reflex), Wheal = venule (leak).** Remember L-F-W: "Little Flames Warm".',
      },
      { type: 'subheading', text: 'A. Vascular changes' },
      {
        type: 'ordered',
        items: [
          '**Brief vasoconstriction:** lasts only seconds after mild injury. It is transient and not always seen.',
          '**Vasodilation:** arterioles widen first, then the capillary beds open. Blood flow rises, causing redness and heat. Mediators: histamine and nitric oxide.',
          "**Increased permeability:** the vessel wall becomes leaky, so protein-rich fluid (**exudate**) moves into the tissue. Protein loss from plasma lowers the blood's osmotic pull and raises it in the tissue, so even more water enters the tissue. This is **edema**.",
          '**Stasis (slowing of blood):** fluid loss makes blood thicker (more viscous) and red cells pack together. Flow slows, so white cells move to the vessel edge (**margination**).',
        ],
      },
      { type: 'subheading', text: 'Mechanisms of increased vascular permeability' },
      {
        type: 'table',
        headers: ['Mechanism', 'What happens', 'Mediators / examples', 'Timing'],
        rows: [
          [
            '**Endothelial contraction**',
            'Endothelial cells shrink and open gaps in venules',
            'Histamine, bradykinin, leukotrienes C4/D4/E4, substance P',
            'Immediate, short (15-30 min). Most common',
          ],
          [
            '**Endothelial injury**',
            'Endothelial cells die and detach (direct damage or by neutrophils)',
            'Burns, toxins, infections; neutrophil damage',
            'Immediate and sustained, or delayed (sunburn, radiation)',
          ],
          ['**Increased transcytosis**', 'More channels carry fluid across the cell', 'VEGF', 'Slower'],
          [
            '**Leaky new vessels**',
            'New vessels (angiogenesis) are immature and leaky',
            'VEGF; seen in repair',
            'Later',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Lymphatics also react: they drain the extra fluid and carry germs. This can cause **lymphangitis** (red streaks) and **lymphadenitis** (swollen tender nodes).',
      },
      { type: 'subheading', text: 'Exudate vs transudate' },
      {
        type: 'table',
        headers: ['Feature', 'Exudate', 'Transudate'],
        rows: [
          [
            'Cause',
            'Inflammation (increased permeability)',
            'Pressure imbalance (heart failure, nephrotic syndrome, cirrhosis)',
          ],
          ['Protein', 'High (more than 3 g/dL)', 'Low (less than 3 g/dL)'],
          ['Specific gravity', 'More than 1.020', 'Less than 1.012'],
          ['Cells', 'Many (neutrophils)', 'Few'],
          ['Appearance', 'Cloudy', 'Clear'],
          ['Rivalta test', 'Positive', 'Negative'],
        ],
      },
      { type: 'subheading', text: 'Flowchart: events of acute inflammation' },
      {
        type: 'diagram',
        diagramId: 'acute-inflammation-flowchart',
        ariaLabel: 'Flowchart of vascular and cellular events of acute inflammation and outcomes',
      },
      { type: 'subheading', text: 'B. Cellular events: leukocyte recruitment' },
      {
        type: 'paragraph',
        text: 'White cells must leave the blood and reach the injured tissue. This happens in **post-capillary venules** (in the lungs it happens in capillaries) in these steps.',
      },
      {
        type: 'diagram',
        diagramId: 'leukocyte-recruitment',
        ariaLabel: 'Diagram of leukocyte recruitment steps from margination to chemotaxis',
      },
      {
        type: 'table',
        headers: ['Step', 'What happens', 'Key molecules'],
        rows: [
          [
            '**1. Margination**',
            'Blood slows, and leukocytes move from the centre of the flow to the wall of the vessel',
            'Stasis',
          ],
          [
            '**2. Rolling**',
            'Weak, quickly broken bonds make cells tumble along the wall',
            '**Selectins:** E-selectin (endothelium, made after TNF and IL-1), P-selectin (stored in Weibel-Palade bodies, released by histamine and thrombin), L-selectin (on leukocytes). They bind sialyl-Lewis X',
          ],
          [
            '**3. Firm adhesion**',
            'Strong bonds stop the cell completely',
            '**Integrins** on leukocytes (LFA-1, Mac-1) bind **ICAM-1** on endothelium; VLA-4 binds VCAM-1. Chemokines switch integrins to the high-affinity state; TNF and IL-1 raise ICAM-1 and VCAM-1',
          ],
          [
            '**4. Transmigration**',
            'Cells squeeze between endothelial cells (diapedesis) and cross the basement membrane using collagenases',
            '**PECAM-1 (CD31)**, CD99',
          ],
          [
            '**5. Chemotaxis**',
            'Cells crawl along a chemical gradient to the injury site',
            '**Exogenous:** bacterial products (N-formyl peptides). **Endogenous:** C5a, LTB4, IL-8 (CXCL8), PAF',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        body: '**Which cell comes first?** Neutrophils dominate in the first 6-24 hours. **Monocytes** (which become macrophages) take over at 24-48 hours. Reasons: neutrophils are more numerous in blood, respond faster to chemokines, bind adhesion molecules more firmly, and die by apoptosis within 24-48 hours, while monocytes survive longer. **Exceptions:** Pseudomonas infection (neutrophils for longer), viral infection (lymphocytes), allergy and parasites (eosinophils).',
      },
      { type: 'subheading', text: 'C. Leukocyte activation, phagocytosis and killing' },
      {
        type: 'paragraph',
        text: 'Leukocytes recognise microbes and dead cells through receptors: Toll-like receptors (TLRs), mannose and scavenger receptors, and receptors for **opsonins** (antibody IgG and complement C3b). Once activated, they perform phagocytosis, kill microbes, and release mediators.',
      },
      { type: 'minorHeading', text: 'How the body spots danger: TLRs and the inflammasome' },
      {
        type: 'bullets',
        items: [
          '**PAMPs** are patterns on microbes (for example bacterial LPS). **DAMPs** are signals from dead or stressed cells (for example ATP, uric acid, DNA).',
          '**Toll-like receptors (TLRs)** sit on cell surfaces and inside cells. When they bind PAMPs or DAMPs they switch on **NF-kB**, which turns on genes for TNF, IL-1, IL-6 and chemokines.',
          '**Inflammasome** is a protein complex inside the cell that senses crystals (uric acid in gout, cholesterol) and falling ATP. It activates **caspase-1**, which cuts pro-IL-1 into active **IL-1**. That is why gout and some auto-inflammatory fevers respond to IL-1 blockers.',
        ],
      },
      { type: 'minorHeading', text: 'Phagocytosis in three steps' },
      {
        type: 'ordered',
        items: [
          '**Recognition and attachment:** the cell sticks to the particle. Opsonins (IgG, C3b, collectins) coat the particle and make this much more efficient.',
          '**Engulfment:** the cell wraps around the particle, forming a **phagosome**. This fuses with a lysosome to form a **phagolysosome**.',
          '**Killing and degradation:** oxygen-dependent and oxygen-independent mechanisms (below).',
        ],
      },
      {
        type: 'table',
        headers: ['Killing mechanism', 'How it works'],
        rows: [
          [
            '**Reactive oxygen species (ROS)**',
            'NADPH oxidase makes superoxide; this becomes hydrogen peroxide (H2O2); myeloperoxidase (MPO) with chloride turns it into **hypochlorous acid (HOCl, like bleach)**, the strongest killer',
          ],
          [
            '**Nitric oxide (NO)**',
            'Made by inducible NOS (iNOS) in macrophages. Forms reactive nitrogen species that kill microbes',
          ],
          [
            '**Granule enzymes and proteins**',
            'Lysozyme, elastase, acid hydrolases, defensins, lactoferrin, bactericidal permeability-increasing protein (BPI)',
          ],
          [
            '**NETs (neutrophil extracellular traps)**',
            'Neutrophils release nets of chromatin with antimicrobial proteins to trap and kill microbes outside the cell',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Leukocyte-induced tissue injury: the same enzymes and ROS can damage normal tissue if they leak out. This is how inflammation causes harm in diseases such as arthritis and asthma.',
      },
      { type: 'subheading', text: 'Defects of leukocyte function' },
      {
        type: 'table',
        headers: ['Disease', 'Defect', 'Clinical features'],
        rows: [
          [
            '**Leukocyte adhesion deficiency 1 (LAD-1)**',
            'Defect in the beta-2 chain (CD18) of integrins',
            'Recurrent bacterial infections, delayed separation of the umbilical cord, high neutrophil count but no pus',
          ],
          ['**LAD-2**', 'Defective fucose metabolism; no sialyl-Lewis X', 'Similar to LAD-1; rolling fails'],
          [
            '**Chronic granulomatous disease (CGD)**',
            'NADPH oxidase defect (X-linked in most), so no ROS',
            'Recurrent infections with catalase-positive organisms (Staph aureus, Serratia, Burkholderia, Nocardia, Aspergillus); granulomas; NBT test negative',
          ],
          [
            '**Chediak-Higashi syndrome**',
            'LYST gene defect; faulty phagosome-lysosome fusion',
            'Giant granules in cells, recurrent infections, partial albinism, nerve problems, bleeding tendency',
          ],
          ['**Myeloperoxidase deficiency**', 'No MPO, so no HOCl', 'Usually mild; Candida infections may occur'],
        ],
      },
      { type: 'subheading', text: 'D. Ending (resolution) of acute inflammation' },
      {
        type: 'paragraph',
        text: 'Inflammation must stop, otherwise it damages the body. It ends because mediators are short-lived, neutrophils die by apoptosis, and the body switches on anti-inflammatory signals: **lipoxins, resolvins, protectins**, and cytokines such as **IL-10 and TGF-beta**.',
      },
    ],
  },
  {
    id: 'chemical-mediators',
    navLabel: '3 Chemical mediators',
    heading: '3. Chemical mediators of inflammation',
    blocks: [
      {
        type: 'paragraph',
        text: 'Mediators are the chemical messengers that run the whole process. They are produced by cells or come from plasma proteins. They act briefly, are tightly controlled, and many have more than one action.',
      },
      {
        type: 'table',
        headers: ['Mediator', 'Source', 'Main actions'],
        rows: [
          [
            '**Histamine**',
            'Mast cells, basophils, platelets (stored ready-made). Released by trauma, IgE, C3a and C5a, substance P',
            'Vasodilation; contraction of endothelium (via H1 receptor) so venules leak. First and immediate mediator',
          ],
          [
            '**Serotonin**',
            'Platelets, enterochromaffin cells',
            'Like histamine: raises permeability; can cause vasoconstriction',
          ],
          [
            '**Prostaglandins**',
            'Mast cells, macrophages, endothelium (COX pathway)',
            'PGE2: vasodilation, pain, fever. PGI2: vasodilation, stops platelets. TXA2: constriction, platelet clumping',
          ],
          [
            '**Leukotrienes**',
            'Leukocytes (5-lipoxygenase)',
            'LTB4: chemotaxis. LTC4, D4, E4: bronchospasm, vasoconstriction, leakage (SRS-A)',
          ],
          [
            '**Lipoxins**',
            'Platelets and leukocytes (cell-to-cell)',
            'Anti-inflammatory; block neutrophil recruitment',
          ],
          [
            '**PAF (platelet-activating factor)**',
            'Platelets, leukocytes, endothelium',
            'Platelet clumping, bronchoconstriction, leakage, adhesion',
          ],
          [
            '**Nitric oxide (NO)**',
            'Endothelium (eNOS), macrophages (iNOS)',
            'Vasodilation; kills microbes',
          ],
          [
            '**TNF and IL-1**',
            'Macrophages, mast cells, endothelium',
            'Activate endothelium (E-selectin, ICAM-1, VCAM-1); fever; acute phase response; lethargy, loss of appetite',
          ],
          ['**IL-6**', 'Macrophages', 'Drives acute-phase proteins in the liver'],
          [
            '**Chemokines**',
            'Many cells',
            'CXC (IL-8) for neutrophils; CC (MCP-1, eotaxin) for monocytes and eosinophils',
          ],
          [
            '**Complement (C3a, C5a, C3b, MAC)**',
            'Plasma proteins',
            'C3a and C5a: release histamine (anaphylatoxins); C5a: chemotaxis; C3b: opsonin; C5b-9 (MAC): kills microbes',
          ],
          [
            '**Kinins (bradykinin)**',
            'Plasma (made through Hageman factor XII and kallikrein)',
            'Leakage, vasodilation, **pain**, smooth-muscle contraction',
          ],
        ],
      },
      { type: 'subheading', text: 'Arachidonic acid (AA) pathway' },
      {
        type: 'paragraph',
        text: 'When a cell is injured, **phospholipase A2** frees arachidonic acid from the cell membrane. It then goes down two main roads (COX and LOX).',
      },
      {
        type: 'diagram',
        diagramId: 'arachidonic-acid-pathway',
        ariaLabel: 'Arachidonic acid pathway showing COX, 5-LOX, and 15-LOX branches and drug blockers',
      },
      {
        type: 'table',
        headers: ['Drug', 'Blocks', 'Result'],
        rows: [
          [
            'Corticosteroids',
            'Phospholipase A2 (and gene expression of many mediators)',
            'Stops both COX and LOX products',
          ],
          ['Aspirin, NSAIDs', 'Cyclooxygenase (COX)', 'Less pain, fever, swelling'],
          ['Zileuton', '5-Lipoxygenase', 'Fewer leukotrienes (asthma)'],
          ['Montelukast, zafirlukast', 'Leukotriene (CysLT1) receptor', 'Less bronchospasm (asthma)'],
        ],
      },
      { type: 'minorHeading', text: 'The three complement pathways' },
      {
        type: 'bullets',
        items: [
          '**Classical:** triggered by antigen-antibody complexes (IgG, IgM)',
          '**Alternative:** triggered directly by microbial surfaces',
          '**Lectin:** triggered when mannose-binding lectin binds microbial sugars',
          'All three make C3 convertase, which splits C3 into C3a and C3b, and lead to C5 convertase and the MAC (C5b-9).',
        ],
      },
    ],
  },
  {
    id: 'morphological-patterns',
    navLabel: '4 Morphological patterns',
    heading: '4. Morphological patterns of acute inflammation',
    blocks: [
      {
        type: 'table',
        headers: ['Pattern', 'Features', 'Examples'],
        rows: [
          ['**Serous**', 'Thin watery fluid, few cells, little protein', 'Skin blister, pleural effusion'],
          [
            '**Fibrinous**',
            'Large leaks let fibrin out; may resolve or organise into scars/adhesions',
            'Fibrinous pericarditis ("bread and butter" look)',
          ],
          [
            '**Suppurative (purulent)**',
            'Pus: dead neutrophils, necrotic tissue, fluid, microbes. Caused by pyogenic bacteria',
            'Appendicitis, abscess (localised pus), empyema (pus in a body cavity)',
          ],
          [
            '**Membranous (pseudomembranous)**',
            'A false membrane of fibrin, dead cells and leukocytes covers the surface',
            'Diphtheria, C. difficile colitis',
          ],
          ['**Catarrhal**', 'Excess mucus from mucous membranes', 'Common cold'],
          [
            '**Ulcer**',
            'A local defect on a surface from sloughing of inflamed dead tissue',
            'Peptic ulcer, aphthous ulcer',
          ],
        ],
      },
      { type: 'minorHeading', text: 'Useful terms' },
      {
        type: 'bullets',
        items: [
          '**Abscess:** localised collection of pus with a necrotic centre, surrounded by a wall of granulation tissue (pyogenic membrane).',
          '**Cellulitis:** diffuse spreading inflammation through tissue spaces, commonly by Streptococcus pyogenes.',
          '**Sinus:** blind tract from an abscess to the surface. **Fistula:** abnormal tract joining two epithelial-lined surfaces.',
          '**Erosion:** a shallow loss of the surface only. **Ulcer:** deeper defect.',
        ],
      },
    ],
  },
  {
    id: 'outcomes',
    navLabel: '5 Outcomes',
    heading: '5. Outcomes of acute inflammation',
    blocks: [
      {
        type: 'ordered',
        items: [
          '**Complete resolution:** injury was limited, tissue regenerates, and the cause and exudate are cleared. Normal structure returns.',
          '**Healing by fibrosis (scar):** when tissue destruction is large, or the tissue cannot regenerate, or there is a lot of fibrin that cannot clear.',
          '**Abscess formation:** with pyogenic bacteria.',
          '**Progression to chronic inflammation:** when the cause persists.',
        ],
      },
    ],
  },
  {
    id: 'systemic-effects',
    navLabel: '6 Systemic effects',
    heading: '6. Systemic effects of inflammation',
    blocks: [
      {
        type: 'table',
        headers: ['Effect', 'Details'],
        rows: [
          [
            '**Fever**',
            'Pyrogens (bacterial LPS, or IL-1, IL-6, TNF) stimulate prostaglandin E2 in the hypothalamus. Aspirin and paracetamol lower it by blocking COX',
          ],
          [
            '**Acute-phase proteins**',
            'Made by the liver (driven by IL-6, IL-1, TNF): C-reactive protein (CRP), fibrinogen, serum amyloid A, hepcidin. Fibrinogen causes red cells to stack (rouleaux), so the **ESR rises. CRP** is a quick marker of inflammation. Hepcidin lowers iron availability (anemia of chronic disease). **Negative acute-phase proteins fall: albumin, transferrin**',
          ],
          [
            '**Leukocytosis**',
            'Raised white cell count. **Bacterial:** neutrophilia. **Viral:** lymphocytosis. **Parasites and allergy:** eosinophilia. **Leukopenia** is seen in typhoid and some viral infections. **Left shift** means more immature (band) neutrophils',
          ],
          ['**Other**', 'Sleepiness, loss of appetite, fast pulse, low blood pressure in severe cases (septic shock)'],
        ],
      },
      { type: 'subheading', text: 'Sepsis, SIRS and related terms' },
      {
        type: 'table',
        headers: ['Term', 'Meaning'],
        rows: [
          ['**Bacteraemia**', 'Bacteria present in blood (often brief, may cause no illness)'],
          ['**Septicaemia**', 'Bacteria multiplying in the blood with toxins and clinical illness'],
          [
            '**Pyaemia**',
            'Pus-forming organisms in blood that lodge in organs and cause **multiple abscesses** (for example, infected emboli)',
          ],
          ['**Toxaemia**', 'Toxins in blood, without bacteria in blood (for example, diphtheria, tetanus)'],
          [
            '**SIRS**',
            'Systemic inflammatory response: 2 or more of **T**emperature (above 38 or below 36 C), **H**eart rate above 90, **R**espiratory rate above 20, **W**BC above 12,000 or below 4,000 (**"THRW"**)',
          ],
          [
            '**Sepsis**',
            'SIRS due to infection. Newer (Sepsis-3) definition: life-threatening organ dysfunction caused by a dysregulated response to infection',
          ],
          [
            '**Septic shock**',
            'Sepsis with low blood pressure that persists despite fluids. Driven by TNF, IL-1, IL-6, nitric oxide. Can lead to **DIC** (clotting everywhere, then bleeding) and ARDS',
          ],
        ],
      },
    ],
  },
  {
    id: 'chronic-inflammation',
    navLabel: '7 Chronic inflammation',
    heading: '7. Chronic inflammation',
    blocks: [
      {
        type: 'paragraph',
        text: '**Definition:** inflammation of long duration (weeks to months) in which **inflammation, tissue destruction and attempts at repair (fibrosis, new blood vessels)** all happen together. It is dominated by **mononuclear cells:** macrophages, lymphocytes and plasma cells.',
      },
      { type: 'subheading', text: 'Causes' },
      {
        type: 'bullets',
        items: [
          '**Persistent infections** that are hard to clear: TB, leprosy, syphilis, fungi, some viruses',
          '**Prolonged exposure to toxic agents:** silica (silicosis), asbestos, and lipids in atherosclerosis',
          '**Autoimmune diseases:** rheumatoid arthritis, SLE, inflammatory bowel disease',
          '**Failed acute inflammation** (for example, an unresolved abscess)',
        ],
      },
      { type: 'subheading', text: 'Know your cells (identification sheet)' },
      {
        type: 'diagram',
        diagramId: 'know-your-cells',
        ariaLabel: 'Simplified identification sheet of neutrophil, eosinophil, lymphocyte, plasma cell, macrophage and mast cell',
      },
      {
        type: 'callout',
        variant: 'info',
        body: '**Normal WBC order (most to least):** Neutrophils > Lymphocytes > Monocytes > Eosinophils > Basophils. **"Never Let Monkeys Eat Bananas"**. The drawings above are simplified, so also look at real slides.',
      },
      { type: 'subheading', text: 'Non-specific vs specific (granulomatous) chronic inflammation' },
      {
        type: 'table',
        headers: ['Type', 'Features', 'Examples'],
        rows: [
          [
            '**Non-specific**',
            'Diffuse infiltrate of lymphocytes, plasma cells and macrophages, with fibrosis. No granuloma',
            'Chronic cholecystitis, chronic gastritis (H. pylori), chronic osteomyelitis, chronic pyelonephritis, chronic ulcer',
          ],
          [
            '**Specific (granulomatous)**',
            'Granulomas with epithelioid cells and giant cells',
            "TB, leprosy, sarcoidosis, Crohn's disease, syphilis",
          ],
        ],
      },
      { type: 'subheading', text: 'Cells of chronic inflammation' },
      {
        type: 'table',
        headers: ['Cell', 'Role'],
        rows: [
          [
            '**Macrophage** (the dominant cell)',
            'Comes from blood monocytes. Engulfs microbes and debris, presents antigen, and releases ROS, NO, proteases, cytokines (TNF, IL-1) and growth factors (PDGF, FGF, TGF-beta)',
          ],
          [
            '**Lymphocytes**',
            'T cells: Th1 (IFN-gamma activates macrophages), Th2 (IL-4, IL-5, IL-13: eosinophils and alternative macrophages), Th17 (IL-17: brings neutrophils). B cells become plasma cells',
          ],
          ['**Plasma cells**', 'Make antibodies against the antigen or altered tissue'],
          ['**Eosinophils**', 'Parasites and allergy (IgE). Attracted by eotaxin; major basic protein kills parasites'],
          ['**Mast cells**', 'Allergy and some chronic reactions; release histamine, prostaglandins'],
          ['**Neutrophils**', 'Present in some long-standing infections (for example, chronic osteomyelitis)'],
        ],
      },
      { type: 'minorHeading', text: 'Macrophage types' },
      {
        type: 'table',
        headers: ['Type', 'Activated by', 'Function'],
        rows: [
          ['**M1 (classical)**', 'Microbial products, IFN-gamma', 'Kills microbes; pro-inflammatory'],
          ['**M2 (alternative)**', 'IL-4, IL-13', 'Anti-inflammatory; tissue repair, fibrosis, new vessels (TGF-beta)'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Tissue macrophages have special names: **Kupffer cells** (liver), **alveolar macrophages** (lung), **microglia** (brain), **osteoclasts** (bone), **histiocytes** (connective tissue).',
      },
      {
        type: 'paragraph',
        text: '**The vicious cycle:** macrophages activate T cells, and T cells release cytokines (IFN-gamma) that activate more macrophages. This keeps chronic inflammation going.',
      },
    ],
  },
  {
    id: 'granulomatous-inflammation',
    navLabel: '8 Granulomatous',
    heading: '8. Granulomatous inflammation',
    blocks: [
      {
        type: 'paragraph',
        text: 'A distinctive pattern of chronic inflammation. A **granuloma** is a small collection of **epithelioid cells** (activated macrophages with pink cytoplasm that look like epithelium), usually with **giant cells** and a rim of lymphocytes.',
      },
      {
        type: 'diagram',
        diagramId: 'granuloma-schematic',
        ariaLabel: 'Schematic cross-section of a tuberculous granuloma showing central caseous necrosis, epithelioid cells, Langhans giant cell, lymphocyte rim and outer fibroblasts',
      },
      {
        type: 'table',
        headers: ['Type', 'Cause', 'Example'],
        rows: [
          [
            '**Immune granuloma**',
            'T-cell-mediated (type IV hypersensitivity) to a persistent antigen. Th1 cells release IFN-gamma',
            "TB, leprosy, sarcoidosis, Crohn's disease",
          ],
          ['**Foreign body granuloma**', 'Inert foreign material (no T-cell reaction)', 'Talc, sutures, splinters'],
        ],
      },
      { type: 'minorHeading', text: 'Giant cells' },
      {
        type: 'bullets',
        items: [
          '**Langhans giant cell:** nuclei arranged in a horseshoe at the periphery. Typical of TB.',
          '**Foreign body giant cell:** nuclei scattered randomly.',
          '**Touton giant cell:** ring of nuclei with foamy (fatty) cytoplasm.',
        ],
      },
      { type: 'minorHeading', text: 'Granulomatous diseases at a glance' },
      {
        type: 'table',
        headers: ['Disease', 'Granuloma features'],
        rows: [
          [
            '**Tuberculosis**',
            'Tubercle with **caseous necrosis** (cheesy), epithelioid cells, Langhans cells, lymphocytes',
          ],
          [
            '**Leprosy**',
            'Tuberculoid form: well-formed granulomas. Lepromatous form: foamy macrophages full of bacilli (Virchow cells)',
          ],
          ['**Sarcoidosis**', '**Non-caseating** granulomas; Schaumann and asteroid bodies'],
          ["**Crohn's disease**", 'Non-caseating granulomas in the gut wall'],
          ['**Syphilis**', 'Gumma: coagulative necrosis with plasma cells and endarteritis'],
          ['**Cat-scratch disease**', 'Stellate (star-shaped) necrotising granulomas'],
          ['**Rheumatoid nodule**', 'Palisading granuloma around necrosis'],
        ],
      },
    ],
  },
  {
    id: 'consequences',
    navLabel: '9 Consequences',
    heading: '9. Consequences of chronic inflammation',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Tissue destruction and loss of function**',
          '**Fibrosis and scarring** (for example cirrhosis, strictures, lung fibrosis)',
          '**Secondary (AA) amyloidosis** from long-term raised serum amyloid A',
          '**Cancer risk:** for example H. pylori and gastric cancer; ulcerative colitis and colon cancer; hepatitis B/C and liver cancer',
          '**Systemic:** weight loss, fever, anemia of chronic disease',
        ],
      },
    ],
  },
  {
    id: 'acute-vs-chronic',
    navLabel: '10 Acute vs chronic',
    heading: '10. Acute vs chronic inflammation',
    blocks: [
      {
        type: 'table',
        headers: ['Feature', 'Acute', 'Chronic'],
        rows: [
          ['Onset', 'Fast (minutes to hours)', 'Slow, often silent'],
          ['Duration', 'Hours to days', 'Weeks to years'],
          ['Main cells', 'Neutrophils', 'Macrophages, lymphocytes, plasma cells'],
          [
            'Main events',
            'Vascular change, exudation, neutrophil emigration',
            'Mononuclear infiltration, tissue destruction, repair',
          ],
          [
            'Mediators',
            'Histamine, prostaglandins, complement, kinins',
            'Cytokines (IFN-gamma, TNF, IL-1), growth factors',
          ],
          ['Tissue injury', 'Usually mild', 'More severe'],
          ['Fibrosis', 'Minimal', 'Prominent'],
          ['Signs', 'Obvious (five cardinal signs)', 'Often subtle'],
          ['Outcome', 'Resolution, abscess, fibrosis or chronicity', 'Fibrosis, destruction, amyloidosis, cancer'],
        ],
      },
      { type: 'subheading', text: 'Acute vs chronic under the microscope (schematic)' },
      {
        type: 'diagram',
        diagramId: 'acute-vs-chronic-microscope',
        ariaLabel: 'Schematic histological comparison of acute inflammation with neutrophils, edema and congested vessel versus chronic inflammation with lymphocytes, plasma cells and fibrosis',
        caption: 'Schematic drawing, not a real photograph',
      },
      { type: 'subheading', text: 'Inflammation in real diseases' },
      {
        type: 'table',
        headers: ['Disease', 'Pattern', 'What to remember'],
        rows: [
          [
            '**Lobar pneumonia** (Strep. pneumoniae)',
            'Acute suppurative / exudative',
            '4 stages: **Congestion** (day 1-2), **Red hepatisation** (2-4), **Grey hepatisation** (4-8), **Resolution** (8-10+). Trick: "Cool Red Grey Recovery"',
          ],
          [
            '**Acute appendicitis**',
            'Acute suppurative',
            'Neutrophils in the muscularis propria. Can progress to gangrene or perforation',
          ],
          ['**Acute pyogenic meningitis**', 'Acute suppurative', 'Neutrophils in the subarachnoid space; turbid CSF'],
          ['**Fibrinous pericarditis**', 'Fibrinous', '"Bread and butter" look; friction rub'],
          [
            '**Diphtheria, C. difficile colitis**',
            'Pseudomembranous',
            'False membrane on the surface (C. difficile: "volcano" lesions)',
          ],
          ['**Tuberculosis**', 'Chronic granulomatous', 'Caseous necrosis, Langhans cells'],
          ['**Chronic gastritis**', 'Chronic non-specific', 'Lymphocytes and plasma cells; H. pylori'],
          [
            '**Rheumatoid arthritis**',
            'Chronic (autoimmune)',
            'Chronic synovitis with pannus; rheumatoid nodule is a palisading granuloma',
          ],
        ],
      },
      { type: 'subheading', text: 'Where to see real pictures (photo checklist)' },
      {
        type: 'paragraph',
        text: 'Search these exact phrases in Google Images, PathologyOutlines.com or Libre Pathology (a free wiki). Look at what the trick says.',
      },
      {
        type: 'table',
        headers: ['Search for', 'What to spot'],
        rows: [
          ['Caseating granuloma H&E;', 'Pink cheesy centre, ring of epithelioid cells, giant cells, lymphocyte rim'],
          ['Langhans giant cell', 'Nuclei in a horseshoe at the edge'],
          ['Foreign body giant cell', 'Nuclei scattered, with foreign material nearby'],
          ['Acute appendicitis H&E;', 'Sheets of neutrophils in the wall, congested vessels'],
          ['Plasma cell clock-face nucleus', 'Eccentric nucleus, clock-face chromatin, pale halo'],
          ['Fibrinous pericarditis gross', 'Shaggy, "bread and butter" surface'],
          ['Lobar pneumonia gross (red and grey hepatisation)', 'Solid, liver-like lung'],
          ['Pseudomembranous colitis', 'Yellow-white plaques; "volcano" eruption on histology'],
          ['Sarcoidosis non-caseating granuloma', 'Compact granulomas without necrosis'],
        ],
      },
    ],
  },
  {
    id: 'mnemonics',
    navLabel: '11 Mnemonics',
    heading: '11. Mnemonics',
    blocks: [
      {
        type: 'mnemonics',
        items: [
          {
            title: 'Cardinal signs (R-C-T-D-F)',
            body: '"**R**ed **C**at **T**umbles **D**own, **F**ails to walk" = Rubor, Calor, Tumor, Dolor, Functio laesa (sound-alike words).',
          },
          {
            title: 'Triple response (L-F-W)',
            body: '**L**ine = capillary, **F**lare = arteriole reflex, **W**heal = venule leak. "Little Flames Warm".',
          },
          {
            title: 'Leukocyte steps (M-R-A-T-C-P)',
            body: '"**M**any **R**abbits **A**lways **T**ake **C**arrot **P**ie" = Margination, Rolling, Adhesion, Transmigration, Chemotaxis, Phagocytosis.',
          },
          {
            title: 'Selectins vs integrins',
            body: '**S**electins **S**low the cell. **I**ntegrins **I**mmobilise it (they bind ICAM-1). PECAM-1 = the "gate" for transmigration.',
          },
          {
            title: 'Chemotactic agents (CLIB)',
            body: '**C**5a, **L**TB4, **I**L-8, **B**acterial peptides. The cells **CLIMB** to the infection. (Histamine is NOT chemotactic.)',
          },
          {
            title: 'Who arrives first',
            body: '**N**eutrophils are **N**imble newcomers (6-24 h). **M**onocytes **M**op up later (24-48 h).',
          },
          {
            title: 'Leaky vessels (HBLS)',
            body: '**H**istamine, **B**radykinin, **L**eukotrienes (C4, D4, E4), **S**ubstance P. "**HBLS** leak".',
          },
          {
            title: 'Arachidonic acid',
            body: '**COX** -> Prostaglandins + Thromboxane (aspirin blocks). **LOX** -> Leukotrienes + Lipoxins. **Steroids** block the very first step (phospholipase A2).',
          },
          {
            title: 'Killing with oxygen',
            body: 'Oxygen -> **S**uperoxide -> **P**eroxide -> **H**ypochlorite (bleach): "**S**uper **P**erson **H**ates bacteria". The MPO step makes the bleach.',
          },
          {
            title: 'Giant cells',
            body: '**L**anghans = **L**ateral horseshoe. **F**oreign body = **F**ree-floating nuclei. **T**outon = fat ("**T**outon = **T**riglyceride").',
          },
          {
            title: 'Normal WBC order',
            body: '**N**ever **L**et **M**onkeys **E**at **B**ananas = Neutrophil, Lymphocyte, Monocyte, Eosinophil, Basophil.',
          },
          {
            title: 'Chronic cells (MPLEM)',
            body: '**M**acrophage leads; **P**lasma cells, **L**ymphocytes, **E**osinophils, **M**ast cells follow.',
          },
          {
            title: 'Granuloma causes',
            body: '"**S**ome **L**azy **C**ats **F**ind **C**ute **T**B **S**nacks" = Sarcoid, Leprosy, Crohn\'s, Foreign body, Cat-scratch, TB, Syphilis.',
          },
          {
            title: 'Lobar pneumonia stages',
            body: '"**C**ool **R**ed **G**rey **R**ecovery" = Congestion, Red hepatisation, Grey hepatisation, Resolution.',
          },
          {
            title: 'SIRS criteria (THRW)',
            body: '**T**emperature, **H**eart rate, **R**espiratory rate, **W**BC. Two or more = SIRS.',
          },
          {
            title: 'Positive acute-phase proteins',
            body: '"**C**ats **F**ear **S**udden **H**ot **F**ire" = CRP, Fibrinogen, Serum amyloid A, Hepcidin, Ferritin. Albumin and transferrin fall.',
          },
        ],
      },
    ],
  },
  {
    id: 'high-yield',
    navLabel: '12 High-yield points',
    heading: '12. High-yield exam points',
    blocks: [
      {
        type: 'bullets',
        items: [
          'The most common mechanism of increased permeability is **endothelial contraction in venules**, caused by histamine, bradykinin and leukotrienes.',
          '**Rolling = selectins; firm adhesion = integrins + ICAM-1; transmigration = PECAM-1.**',
          'Neutrophils come first; macrophages dominate chronic inflammation.',
          '**HOCl (from MPO)** is the strongest microbicidal product. **CGD** = NADPH oxidase defect; NBT negative.',
          '**Chediak-Higashi** = LYST defect, giant granules, albinism. **LAD-1** = CD18 defect, delayed cord separation.',
          '**C5a** is the key complement chemotactic factor; C3a and C5a are anaphylatoxins; C3b is the opsonin.',
          '**Bradykinin** is the main mediator of pain from kinins; **PGE2** mediates pain and fever.',
          '**Langhans giant cell** and **caseous necrosis** point to tuberculosis; **non-caseating** granulomas suggest sarcoidosis or Crohn\'s.',
          'CRP and ESR rise in acute inflammation. **Fibrinogen** is why the ESR goes up.',
        ],
      },
    ],
  },
  {
    id: 'sample-answers-viva',
    navLabel: '13 Long, Short & Viva',
    heading: '13. Sample long answer (10 marks)',
    blocks: [
      {
        type: 'paragraph',
        text: '**Q. Describe the vascular and cellular events of acute inflammation.**',
      },
      {
        type: 'ordered',
        items: [
          '**Define** acute inflammation and list causes (1 mark).',
          'Write the **cardinal signs** with their causes (1 mark).',
          '**Vascular events:** vasodilation, increased permeability with its mechanisms, stasis (2-3 marks). Add a small diagram.',
          '**Cellular events:** margination, rolling (selectins), adhesion (integrins/ICAM-1), transmigration (PECAM-1), chemotaxis (C5a, IL-8, LTB4), phagocytosis and killing (3-4 marks). Draw the leukocyte recruitment diagram.',
          'Name **key mediators** in one line each (1 mark).',
          'End with **outcomes:** resolution, fibrosis, abscess, chronic inflammation.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Other frequently asked short notes: exudate vs transudate; chemical mediators; arachidonic acid metabolites; granulomatous inflammation; chronic inflammation cells; systemic effects of inflammation; phagocytosis; defects of leukocyte function.',
      },
      { type: 'subheading', text: 'Common traps (read before the exam)' },
      {
        type: 'table',
        headers: ['Trap', 'Correct idea'],
        rows: [
          ['Macrophages come first', 'No. **Neutrophils** come first; macrophages later and dominate chronic inflammation'],
          ['Histamine is chemotactic', 'No. It makes vessels leak. Chemotaxis: **C5a, LTB4, IL-8, bacterial peptides**'],
          ['Selectins give firm adhesion', 'No. **Selectins = rolling; integrins = firm adhesion**'],
          ['All granulomas are caseating', "No. **TB** caseates; sarcoidosis and Crohn's do not"],
          ['Transudate has many cells', 'No. **Exudate** is protein-rich with many cells; transudate is clear and poor'],
          ['Aspirin blocks leukotrienes', 'No. Aspirin blocks **COX**. Zileuton blocks 5-LOX; montelukast blocks the receptor'],
          ['Fever is caused by histamine', 'No. Fever is caused by **IL-1, IL-6, TNF acting through PGE2**'],
        ],
      },
      { type: 'subheading', text: 'Short answers you can write (3 and 5 marks)' },
      {
        type: 'paragraph',
        text: '**Cardinal signs (3 marks):** Rubor (redness, vasodilation), Calor (heat, increased blood flow), Tumor (swelling, exudate), Dolor (pain, bradykinin and PGE2), Functio laesa (loss of function, added by Virchow).',
      },
      {
        type: 'paragraph',
        text: '**Exudate vs transudate (3 marks):** Exudate has high protein (above 3 g/dL), high specific gravity, many cells, cloudy, and is caused by inflammation. Transudate has low protein, few cells, is clear, and is caused by pressure imbalance (heart failure).',
      },
      {
        type: 'paragraph',
        text: '**Phagocytosis (5 marks):** (1) Recognition and attachment, helped by opsonins IgG and C3b. (2) Engulfment into a phagosome, which fuses with a lysosome to form a phagolysosome. (3) Killing by ROS (NADPH oxidase, then H2O2, then HOCl by MPO), nitric oxide and granule enzymes. Defects: CGD, Chediak-Higashi.',
      },
      {
        type: 'paragraph',
        text: '**Granulomatous inflammation (5 marks):** Define granuloma (collection of epithelioid cells with giant cells and lymphocytes). Types: immune (TB, leprosy, sarcoid) and foreign body. Mechanism: T-cell mediated, IFN-gamma activates macrophages. Features: epithelioid cells, Langhans giant cells, caseation in TB. Examples.',
      },
      {
        type: 'paragraph',
        text: '**Cells of chronic inflammation (3 marks):** Macrophages (main), lymphocytes (T and B), plasma cells (antibodies), eosinophils (allergy, parasites), mast cells.',
      },
      {
        type: 'paragraph',
        text: '**Chemical mediators (5 marks):** Cell-derived: histamine, serotonin, prostaglandins, leukotrienes, PAF, NO, cytokines (TNF, IL-1), chemokines. Plasma-derived: complement (C3a, C5a, C3b), kinins (bradykinin), clotting system. Give one action for each.',
      },
      { type: 'subheading', text: 'Viva questions' },
      {
        type: 'table',
        headers: ['Question', 'Short answer'],
        rows: [
          ['Who gave the first four cardinal signs?', 'Celsus. Virchow added loss of function'],
          ['What is the earliest mediator released?', 'Histamine (from mast cells)'],
          ['Which cell comes first in acute inflammation?', 'Neutrophil'],
          ['Which molecules help rolling?', 'Selectins (E, P, L)'],
          ['What does PECAM-1 do?', 'Helps cells squeeze through the vessel wall (transmigration)'],
          ['What is opsonin?', 'A coating (IgG, C3b) that makes microbes easier to eat'],
          ['What is the NBT test?', 'A test for the oxidative burst; negative in CGD'],
          ['What is a granuloma?', 'Collection of epithelioid cells with giant cells and lymphocytes'],
          ['Name a disease with non-caseating granuloma', "Sarcoidosis (also Crohn's)"],
          ['What does CRP do?', 'Acute-phase protein; opsonin and marker of inflammation'],
          ['Difference between abscess and empyema?', 'Abscess is localised pus in tissue; empyema is pus in a body cavity'],
          ['What causes the high ESR?', 'Fibrinogen makes red cells stack (rouleaux)'],
        ],
      },
    ],
  },
  {
    id: 'practice-mcqs',
    navLabel: '14 Practice MCQs (30)',
    heading: '14. Practice MCQs (30)',
    blocks: [
      {
        type: 'mcqs',
        items: [
          {
            number: 1,
            question: 'Which mediator causes the immediate, short increase in vascular permeability of venules?',
            options: ['A. Histamine', 'B. TNF', 'C. IL-8', 'D. Lipoxin'],
          },
          {
            number: 2,
            question: 'Rolling of leukocytes on endothelium is mediated by:',
            options: ['A. Integrins', 'B. Selectins', 'C. PECAM-1', 'D. ICAM-1'],
          },
          {
            number: 3,
            question: 'Firm adhesion of neutrophils occurs by binding of integrins to:',
            options: ['A. ICAM-1', 'B. E-selectin', 'C. Sialyl-Lewis X', 'D. CD99'],
          },
          {
            number: 4,
            question: 'Which is NOT a chemotactic agent for neutrophils?',
            options: ['A. C5a', 'B. LTB4', 'C. IL-8', 'D. Histamine'],
          },
          {
            number: 5,
            question: 'The first leukocytes to arrive in acute inflammation (first 24 hours) are:',
            options: ['A. Lymphocytes', 'B. Eosinophils', 'C. Neutrophils', 'D. Plasma cells'],
          },
          {
            number: 6,
            question: 'The defect in chronic granulomatous disease is in:',
            options: ['A. CD18', 'B. NADPH oxidase', 'C. LYST', 'D. Myeloperoxidase'],
          },
          {
            number: 7,
            question: 'Aspirin acts by inhibiting:',
            options: ['A. Phospholipase A2', 'B. 5-Lipoxygenase', 'C. Cyclooxygenase', 'D. Complement'],
          },
          {
            number: 8,
            question: 'The dominant cell of chronic inflammation is:',
            options: ['A. Neutrophil', 'B. Macrophage', 'C. Eosinophil', 'D. Basophil'],
          },
          {
            number: 9,
            question: 'Nuclei arranged in a horseshoe at the periphery are seen in:',
            options: [
              'A. Foreign body giant cell',
              'B. Touton giant cell',
              'C. Langhans giant cell',
              'D. Reed-Sternberg cell',
            ],
          },
          {
            number: 10,
            question: 'Which complement fragment acts as an opsonin?',
            options: ['A. C3a', 'B. C5a', 'C. C3b', 'D. C5b-9'],
          },
          {
            number: 11,
            question: 'The wheal of the triple response is due to:',
            options: [
              'A. Arteriolar dilation',
              'B. Increased permeability of venules',
              'C. Capillary dilation',
              'D. Axon reflex',
            ],
          },
          {
            number: 12,
            question: 'The flare in the triple response is due to:',
            options: [
              'A. Edema',
              'B. Axon reflex arteriolar dilation',
              'C. Capillary dilation',
              'D. Platelet aggregation',
            ],
          },
          {
            number: 13,
            question: 'A cell with an eccentric nucleus and clock-face chromatin is a:',
            options: ['A. Plasma cell', 'B. Lymphocyte', 'C. Eosinophil', 'D. Mast cell'],
          },
          {
            number: 14,
            question: 'Myeloperoxidase converts hydrogen peroxide and chloride into:',
            options: ['A. Superoxide', 'B. Hypochlorous acid', 'C. Nitric oxide', 'D. Water'],
          },
          {
            number: 15,
            question: 'Delayed separation of the umbilical cord with high neutrophil count suggests:',
            options: ['A. CGD', 'B. Chediak-Higashi', 'C. LAD-1', 'D. MPO deficiency'],
          },
          {
            number: 16,
            question: 'Giant cytoplasmic granules, albinism and recurrent infections are seen in:',
            options: ['A. CGD', 'B. Chediak-Higashi syndrome', 'C. LAD-2', 'D. Job syndrome'],
          },
          {
            number: 17,
            question: 'Bradykinin is generated by the:',
            options: [
              'A. Complement system',
              'B. Kinin system (Hageman factor, kallikrein)',
              'C. COX pathway',
              'D. LOX pathway',
            ],
          },
          {
            number: 18,
            question: 'Anaphylatoxins are:',
            options: ['A. C3b and C5b', 'B. C3a and C5a', 'C. C1q and C4', 'D. The MAC'],
          },
          {
            number: 19,
            question: 'Lungs red, firm and airless with RBCs, neutrophils and fibrin in alveoli represent:',
            options: ['A. Congestion', 'B. Red hepatisation', 'C. Grey hepatisation', 'D. Resolution'],
          },
          {
            number: 20,
            question: 'Caseous necrosis within a granuloma is characteristic of:',
            options: ['A. Sarcoidosis', "B. Crohn's disease", 'C. Tuberculosis', 'D. Foreign body reaction'],
          },
          {
            number: 21,
            question: 'Fever in inflammation is mediated mainly by:',
            options: ['A. PGE2', 'B. Histamine', 'C. LTB4', 'D. C3a'],
          },
          {
            number: 22,
            question: 'Which falls (negative acute-phase protein) during inflammation?',
            options: ['A. CRP', 'B. Fibrinogen', 'C. Albumin', 'D. Serum amyloid A'],
          },
          {
            number: 23,
            question: 'Corticosteroids reduce inflammation partly by inhibiting:',
            options: [
              'A. Cyclooxygenase only',
              'B. Phospholipase A2',
              'C. Complement C3',
              'D. Selectins only',
            ],
          },
          {
            number: 24,
            question: 'Eosinophils are attracted by:',
            options: ['A. IL-8', 'B. Eotaxin', 'C. LTB4', 'D. MCP-1'],
          },
          {
            number: 25,
            question: 'Macrophages in a granuloma are activated by:',
            options: ['A. IL-4', 'B. IFN-gamma', 'C. IL-8', 'D. TGF-beta'],
          },
          {
            number: 26,
            question: 'A positive Rivalta test suggests:',
            options: ['A. Transudate', 'B. Exudate', 'C. Normal fluid', 'D. Chyle'],
          },
          {
            number: 27,
            question: 'M2 (alternative) macrophages are induced by:',
            options: ['A. IFN-gamma', 'B. LPS', 'C. IL-4 and IL-13', 'D. TNF'],
          },
          {
            number: 28,
            question: 'Empyema means:',
            options: [
              'A. Pus in a body cavity',
              'B. Localised pus in tissue',
              'C. Spreading inflammation of tissue',
              'D. Blood in a cavity',
            ],
          },
          {
            number: 29,
            question: 'The wall (pyogenic membrane) of an abscess is made of:',
            options: ['A. Granulation tissue', 'B. Caseous material', 'C. Fibrin only', 'D. Bone'],
          },
          {
            number: 30,
            question: 'Margination of leukocytes occurs mainly because of:',
            options: [
              'A. Slowing of blood flow (stasis)',
              'B. Vasoconstriction',
              'C. High blood pressure',
              'D. Low protein',
            ],
          },
        ],
        answersText:
          'Q1 - A, Q2 - B, Q3 - A, Q4 - D, Q5 - C, Q6 - B, Q7 - C, Q8 - B, Q9 - C, Q10 - C, Q11 - B, Q12 - B, Q13 - A, Q14 - B, Q15 - C, Q16 - B, Q17 - B, Q18 - B, Q19 - B, Q20 - C, Q21 - A, Q22 - C, Q23 - B, Q24 - B, Q25 - B, Q26 - B, Q27 - C, Q28 - A, Q29 - A, Q30 - A',
      },
    ],
  },
];

function serializePathologySections(sections: PathologyNoteSection[]): string {
  const clean = (s: string) => s.replace(/\*\*/g, '').replace(/\*/g, '');
  const lines: string[] = [
    PATHOLOGY_INFLAMMATION_HEADER.title,
    PATHOLOGY_INFLAMMATION_HEADER.subtitle,
    PATHOLOGY_INFLAMMATION_HEADER.whatYouWillLearn,
    PATHOLOGY_INFLAMMATION_HEADER.summaryTable.heading,
    ...PATHOLOGY_INFLAMMATION_HEADER.summaryTable.rows.map((r) => r.map(clean).join('|')),
    PATHOLOGY_INFLAMMATION_HEADER.disclaimer,
  ];
  for (const sec of sections) {
    lines.push(sec.heading);
    for (const block of sec.blocks) {
      if (block.type === 'subheading' || block.type === 'minorHeading') {
        lines.push(block.text);
      } else if (block.type === 'paragraph') {
        lines.push(clean(block.text));
      } else if (block.type === 'bullets') {
        for (const item of block.items) lines.push(clean(item));
      } else if (block.type === 'ordered') {
        block.items.forEach((item, idx) => lines.push(`${idx + 1}. ${clean(item)}`));
      } else if (block.type === 'callout') {
        if (block.title) lines.push(block.title);
        lines.push(clean(block.body));
      } else if (block.type === 'mnemonics') {
        for (const item of block.items) {
          lines.push(`${item.title}: ${clean(item.body)}`);
        }
      } else if (block.type === 'table') {
        const hdr = block.headers.filter(Boolean).join('|');
        if (hdr) lines.push(hdr);
        for (const row of block.rows) lines.push(row.map(clean).join('|'));
      } else if (block.type === 'diagram') {
        if (block.caption) lines.push(block.caption);
      } else if (block.type === 'mcqs') {
        for (const q of block.items) {
          lines.push(`Q${q.number}. ${q.question} ${q.options.join(' ')}`);
        }
        lines.push(`Answers: ${block.answersText}`);
      }
    }
  }
  return lines.join('\n').trim();
}

export const PATHOLOGY_INFLAMMATION_FULL_SEARCH_TEXT = serializePathologySections(
  PATHOLOGY_INFLAMMATION_SECTIONS
);

export const PATHOLOGY_INFLAMMATION_STUDY_NOTE: StudyNote = {
  id: PATHOLOGY_INFLAMMATION_NOTE_ID,
  streamId: 'homoeopathy',
  profYear: 'second_prof',
  subjectCode: 'HomUG-PAT',
  subjectName: 'Pathology & Microbiology',
  unit: 'Unit I — General Pathology',
  chapter: 'Acute & Chronic Inflammation',
  topic: 'Acute and Chronic Inflammation: Complete Notes, Diagrams, Mnemonics, Viva & 30 MCQs',
  competencyCode: 'HomUG-PAT-INF',
  title: 'Acute and Chronic Inflammation',
  category: 'Detailed Notes',
  format: 'typed',
  accessTier: 'free',
  summary:
    'Complete pathology notes in easy English: diagrams, tricks, mnemonics, short answers, viva and 30 MCQs covering acute, chronic and granulomatous inflammation.',
  // Keep StudyNote.content within Firestore 25,000-char rule bound; full structured 14-section view renders 100% verbatim from PATHOLOGY_INFLAMMATION_SECTIONS.
  content: PATHOLOGY_INFLAMMATION_FULL_SEARCH_TEXT.slice(0, 24500),
  handwrittenRef: '',
  bibliography:
    'Prepared as exam-oriented revision notes. Cross-check details with Robbins Basic Pathology or Harsh Mohan Textbook of Pathology.',
  version: 'v3 (Complete Notes)',
  allowPrint: true,
  approvalStatus: 'published',
  authorUid: 'academy_editorial',
  authorName: 'AYUSH Universe Academic Editorial Board',
  updatedLabel: '2026-12-11',
};

/**
 * Identifies any previously uploaded/legacy Pathology note from Firestore so it is
 * cleanly removed from display and replaced without duplication by PATHOLOGY_INFLAMMATION_STUDY_NOTE.
 */
export function isLegacyPathologyNote(note: StudyNote): boolean {
  if (note.id === PATHOLOGY_INFLAMMATION_NOTE_ID) return false;
  return (
    note.subjectCode === 'HomUG-PAT' ||
    note.subjectName.toLowerCase().includes('pathology')
  );
}
