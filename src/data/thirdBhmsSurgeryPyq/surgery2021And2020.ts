import type { ThirdBhmsSurgeryPyqQuestion } from './types';

export const SURGERY_PYQ_2021_AND_2020: ThirdBhmsSurgeryPyqQuestion[] = [
  // =========================================================================
  // PAPER 1: JUNE 2021 [HELD IN MARCH 2022] · CODE P-493 · PAPER I (NEW COURSE)
  // =========================================================================
  {
    id: 'sur-2021-q1',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'wounds_ulcers',
    topicName: 'Wounds, Healing & Ulcers',
    question: 'Define "WOUND" its type and wound healing, management of open wounds.',
    keywords: [
      'Wound Classification',
      'Rank & Wakefield',
      'Primary & Secondary Intention',
      'Phases of Wound Healing',
      'Debridement',
      'Tetanus Prophylaxis',
    ],
    answer: {
      definition:
        'A **wound** is defined as a break in the normal anatomical continuity of the skin, mucous membrane, or underlying soft tissues, with or without loss of tissue, caused by mechanical, thermal, chemical, electrical, or radiation trauma.',
      etiology: [
        '**Mechanical injury**: Sharp objects (knives, glass), blunt trauma, crush injuries, road traffic accidents, bites, and missile/gunshot trauma.',
        '**Thermal & electrical injury**: Scalds, flame burns, frostbite, and high-voltage electric currents.',
        '**Chemical & radiation injury**: Strong acids, alkalis, and ionizing radiation.',
        '**Iatrogenic / Surgical**: Planned operative incisions created under aseptic precautions.',
      ],
      classification: {
        summary: 'Clinically, wounds are classified by skin integrity, contamination, and tissue tidiness (Rank & Wakefield):',
        table: {
          caption: 'Standard Surgical Classification of Wounds',
          headers: ['Basis', 'Types', 'Key Characteristics'],
          rows: [
            [
              '**Skin Integrity**',
              '1. **Closed Wounds**\n2. **Open Wounds**',
              'Closed: Contusion, abrasion, haematoma (skin intact).\nOpen: Incised, lacerated, punctured/penetrating, avulsed, crush, gunshot wounds.',
            ],
            [
              '**Rank & Wakefield (1960)**',
              '1. **Tidy Wounds**\n2. **Untidy Wounds**',
              'Tidy: Clean incised, healthy tissues, minimal devitalisation — suitable for **primary closure**.\nUntidy: Crushed, avulsed, contaminated, devitalised — requires **debridement & delayed closure**.',
            ],
            [
              '**Contamination (CDC)**',
              'I. Clean (<2% infection)\nII. Clean-contaminated (3–5%)\nIII. Contaminated (10–15%)\nIV. Dirty / Infected (>30%)',
              'Guides prophylactic vs. therapeutic antibiotic choice and primary vs. delayed wound closure.',
            ],
            [
              '**Duration**',
              'Acute vs. Chronic (>6 weeks)',
              'Acute wounds progress orderly through healing phases; chronic wounds arrest in the inflammatory phase (e.g., venous/diabetic ulcers).',
            ],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          '**Wound Healing** is the complex, orderly biological process by which damaged tissues restore anatomical integrity and tensile strength through four overlapping phases: **Haemostasis**, **Inflammation**, **Proliferation**, and **Remodelling (Maturation)**.',
        ],
        bullets: [
          '**Local signs of open wounds**: Pain, bleeding (capillary ooze, venous dark steady flow, or arterial bright pulsatile spurting), gaping of wound edges, loss of function of distal structures (tendon/nerve injury), and visible foreign bodies or contamination.',
          '**Healing by Primary Intention (First Intention)**: Occurs in clean, tidy, incised wounds with apposed margins; heals rapidly with minimal granulation tissue and a fine linear scar.',
          '**Healing by Secondary Intention**: Occurs in untidy, contaminated, or wide tissue-loss wounds left open; heals slowly from base upward by **granulation tissue**, **myofibroblast-mediated wound contraction**, and **epithelialisation**, leaving a broader scar.',
          '**Healing by Tertiary Intention (Delayed Primary Closure)**: Contaminated wounds are initially debrided and dressed open for 4–6 days; once infection-free and healthy pink granulation appears, margins are sutured.',
        ],
        table: {
          caption: 'Four Sequential Phases of Wound Healing',
          headers: ['Phase', 'Timeline', 'Key Cells & Biological Events'],
          rows: [
            ['**1. Haemostasis**', 'Immediate – first few hours', 'Vasoconstriction, platelet aggregation, fibrin clot plug, release of **PDGF** & **TGF-β**.'],
            ['**2. Inflammatory**', 'Day 1 – Day 4', 'Vasodilation & increased permeability; **Neutrophils** (first 24–48 hrs) clear bacteria; **Macrophages** (peak 48–72 hrs) orchestrate repair and phagocytose debris.'],
            ['**3. Proliferative**', 'Day 4 – Week 3', '**Fibroblasts** deposit Type III collagen; **Angiogenesis** forms pink granulation tissue; **Myofibroblasts** contract wound; basal keratinocytes migrate (**epithelialisation**).'],
            ['**4. Remodelling / Maturation**', 'Week 3 – 12+ months', 'Type III collagen replaced by stronger **Type I collagen** along stress lines; vascularity decreases; scar reaches ~80% of normal skin tensile strength.'],
          ],
        },
      },
      investigations: [
        '**Wound swab for Gram stain, culture & sensitivity** (only if purulent exudate or clinical infection is suspected).',
        '**Complete Blood Count (CBC)**, **Blood Glucose (FBS/HbA1c)** to screen for anaemia or undiagnosed diabetes impeding healing, and **Serum Albumin** for nutritional status.',
        '**Plain X-ray** of the injured part to rule out retained radio-opaque foreign bodies (glass, metal) or associated underlying fractures.',
        '**Doppler ultrasound / ABI** if vascular compromise of the extremity is suspected.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Tidy vs. Untidy open wound**: Distinguishing clean laceration suitable for immediate closure from crushed/contaminated wound requiring staged debridement.',
          '**Superficial laceration vs. Deep structural injury**: Always differentiate isolated cutaneous wounds from wounds concealing **tendon, nerve, joint capsule, or major arterial transection**.',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'Stepwise Management of Open Wounds (ATLS & Surgical Principles)',
          bullets: [
            '**1. Initial Assessment & Resuscitation (ABCDE)**: Control active haemorrhage by direct sterile pressure, elevation, or pressure points; secure airway and restore circulating volume with IV crystalloids if hypovolaemic.',
            '**2. Neurovascular & Tendon Examination**: Document distal pulses, capillary refill, sensory integrity, and active tendon movements distal to the wound BEFORE administering local anaesthesia.',
            '**3. Analgesia & Anaesthesia**: Infiltrate local anaesthetic (1%–2% lignocaine) or provide regional block / general anaesthesia for extensive or contaminated wounds.',
            '**4. Wound Toilet & Copious Irrigation**: Clean surrounding skin with chlorhexidine/povidone-iodine. Irrigate the wound cavity generously with **normal saline (0.9% NaCl)** to mechanically reduce bacterial load (<10⁵ organisms/g tissue) and flush debris.',
            '**5. Surgical Debridement (Excision of Devitalised Tissue)**: Excise all dead, crushed, non-bleeding skin edges, devitalised muscle (4 Cs of muscle viability: **Colour, Consistency, Contractility, Capacity to bleed**), and foreign bodies.',
            '**6. Repair of Deep Structures**: Repair transected nerves, major vessels, and tendons (primary repair in tidy wounds; delayed repair in dirty wounds).',
            '**7. Decision on Wound Closure**:\n   - *Tidy wound (<6 hours, clean)* → **Primary Closure** using tension-free interrupted sutures.\n   - *Untidy / contaminated / bite / >6–8 hours old wound* → Leave open with sterile moist dressings for **Delayed Primary Closure (Day 4–6)** or **Secondary Intention / Split-Skin Graft (SSG)**.',
            '**8. Tetanus & Antibiotic Prophylaxis**: Administer **Tetanus Toxoid (TT 0.5 mL IM)** ± **Human Tetanus Immunoglobulin (HTIG 250–500 IU)** for tetanus-prone wounds based on immunisation history. Give targeted broad-spectrum antibiotics for contaminated, crushed, or bite wounds.',
            '**9. Dressing, Immobilisation & Follow-up**: Apply non-adherent sterile dressing, splint/elevate the limb to minimise oedema, and inspect at 48 hours for signs of infection. Remove sutures on schedule (Face: 3–5 days; Scalp/Trunk: 7–10 days; Limbs/Joints: 10–14 days).',
          ],
          diagram: {
            title: 'Decision Flowchart — Management of an Open Wound',
            ascii: `            [ OPEN WOUND PRESENTATION ]
                         |
         Assess ABCDE + Control Bleeding
         Check Distal Pulse / Nerve / Tendon
                         |
         Copious Normal Saline Irrigation
         + Surgical Debridement of Dead Tissue
                         |
            +------------+------------+
            |                         |
     [ TIDY / CLEAN ]         [ UNTIDY / DIRTY / >6-8 hrs ]
     (Minimal tissue loss)    (Crushed, Bites, Foreign body)
            |                         |
      Primary Closure          Leave Open + Moist Dressing
     (Tension-free suture)     + Antibiotics + TT / HTIG
            |                         |
     Suture Removal           Re-evaluate at Day 4-6
     (Face 5d / Limb 10-14d)          |
                          +-----------+-----------+
                          |                       |
                  Clean Granulation        Large Tissue Loss
                          |                       |
                Delayed Primary Closure   Secondary Intention /
                                          Skin Graft or Flap`,
            caption: 'Clinical algorithm distinguishing tidy vs. untidy open wound closure.',
          },
        },
        {
          heading: 'Homoeopathic Adjuncts in Open Wounds',
          bullets: [
            '**Calendula officinalis**: Best homoeopathic vulnerary for open, ragged, lacerated wounds; promotes healthy granulation, prevents suppuration, and minimises scarring (internally and as sterile diluted lotion).',
            '**Staphysagria**: Clean-cut incised surgical wounds with sharp stinging pain.',
            '**Hypericum perforatum**: Crushed or punctured wounds involving nerve-rich areas (fingertips, toes, spine) with shooting pains along nerve tracts.',
            '**Ledum palustre**: Puncture wounds (nails, needles, bites) where the part feels cold yet is better by cold applications.',
          ],
        },
      ],
      complications: [
        '**Early**: Primary or reactionary haemorrhage, wound haematoma/seroma, **surgical site infection (SSI)**, cellulitis, wound dehiscence, and missed nerve/tendon injury.',
        '**Late**: **Hypertrophic scar**, **keloid** formation, scar contracture across joints, chronic non-healing sinus/ulcer, **tetanus**, **gas gangrene**, and **Marjolin’s ulcer** (malignant squamous change in chronic unstable scars).',
      ],
      conclusion:
        'Effective open wound management hinges on timely haemostasis, meticulous debridement, preservation of neurovascular structures, tetanus prophylaxis, and choosing the correct timing of closure to achieve rapid, infection-free healing.',
    },
  },
  {
    id: 'sur-2021-q2',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '20',
    topicId: 'hernia_anorectal',
    topicName: 'Hernia, Sinus & Anorectal Surgery',
    question: 'Describe "INGUINAL HERNIA" its causes and clinical feature and surgical management.',
    keywords: [
      'Inguinal Canal',
      'Direct vs Indirect Hernia',
      'Hesselbach Triangle',
      'Deep Ring Occlusion Test',
      'Lichtenstein Mesh Repair',
      'Herniotomy',
    ],
    answer: {
      definition:
        'An **inguinal hernia** is the abnormal protrusion of a viscus or part of a viscus (most commonly **omentum** or **small intestine**) through a congenital or acquired weakness in the **inguinal canal** (above and medial to the pubic tubercle). It is the commonest type of abdominal wall hernia (~75% of all hernias).',
      etiology: [
        '**1. Predisposing Factors (Anatomical Weakness)**:\n   - **Patent processus vaginalis** (congenital sac — main cause of indirect hernia in infants and young males).\n   - Weakness of the **posterior wall of the inguinal canal** (fascia transversalis in Hesselbach’s triangle — main cause of direct hernia in elderly males).\n   - Collagen synthesis defects (altered Type I : Type III collagen ratio, smoking, Ehlers-Danlos syndrome).\n   - Prior lower abdominal surgery (e.g., McBurney’s gridiron incision injuring the **ilioinguinal nerve**).',
        '**2. Precipitating Factors (Chronically Raised Intra-Abdominal Pressure)**:\n   - Chronic cough (COPD, chronic bronchitis, smoking).\n   - Straining at micturition (benign prostatic hyperplasia, urethral stricture).\n   - Chronic constipation or colonic malignancy.\n   - Heavy weight lifting, obesity, pregnancy, and ascites.',
      ],
      classification: {
        summary: 'Inguinal hernias are anatomically classified as **Indirect (Oblique)** and **Direct** based on their relation to the **inferior epigastric artery**, and clinically as reducible, irreducible, obstructed, strangulated, or sliding.',
        table: {
          caption: 'Key Differences Between Indirect and Direct Inguinal Hernia',
          headers: ['Feature', 'Indirect Inguinal Hernia', 'Direct Inguinal Hernia'],
          rows: [
            ['**Age Group**', 'Infants, children, and young adults', 'Elderly men (>50 years)'],
            ['**Pathogenesis**', 'Congenital **patent processus vaginalis**', 'Acquired weakness of **fascia transversalis**'],
            ['**Site of Herniation**', 'Enters via **deep inguinal ring** (lateral to inferior epigastric artery)', 'Bulges directly through **Hesselbach’s triangle** (medial to inferior epigastric artery)'],
            ['**Descent into Scrotum**', 'Common (bubonocele → funicular → complete scrotal)', 'Rare (stays as a globular medial swelling)'],
            ['**Deep Ring Occlusion Test**', '**Negative** (swelling does NOT appear on coughing when deep ring is occluded)', '**Positive** (swelling bulges medially despite occluding deep ring)'],
            ['**Risk of Strangulation**', 'High (narrow neck at deep ring)', 'Rare (wide neck)'],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          'Patients characteristically present with a **groin swelling** that appears on standing, coughing, or straining, and disappears or reduces on lying down.',
        ],
        bullets: [
          '**Symptoms**: Dragging or dull aching pain in the groin (especially towards evening), progressive enlargement into the scrotum (indirect), and severe colicky abdominal pain with vomiting/obstipation if obstructed or strangulated.',
          '**Inspection**: Visible pyriform or globular swelling **above and medial to the pubic tubercle**; visible **expansile cough impulse**.',
          '**Palpation**:\n   - **Cannot get above the swelling** (distinguishes inguinoscrotal hernia from pure scrotal hydrocele).\n   - **Expansile impulse on coughing** (absent in strangulated hernia).\n   - **Reducibility**: Reduces with a gurgle (enterocele — resonant on percussion) or doughy feel without gurgle (omentocele — dull on percussion).\n   - **Deep Ring Occlusion Test**: After reducing the hernia, press 1.25 cm above the mid-inguinal point and ask the patient to cough. Controlled = Indirect; bulges medially = Direct.\n   - **Zieman’s Three-Finger Test**: Index finger over deep ring (indirect), middle finger over superficial ring (direct), ring finger over saphenous opening (femoral).',
        ],
      },
      investigations: [
        '**Clinical diagnosis** is sufficient in >90% of uncomplicated cases.',
        '**High-resolution Ultrasonography (USG) of the groin** (dynamic Valsalva): Confirms occult hernias, contents, and vascularity in strangulation.',
        '**Pre-operative work-up & precipitating-cause screening**: CBC, FBS/HbA1c, RFT, ECG, Chest X-ray (COPD), **USG KUB with post-void residual volume** (to rule out BPH in men >50 years) before surgery.',
      ],
      differentialDiagnosis: {
        table: {
          caption: 'Differential Diagnosis of Inguinal Swelling',
          headers: ['Condition', 'Distinguishing Clinical Feature'],
          rows: [
            ['**Femoral Hernia**', 'Located **below and lateral** to the pubic tubercle; more common in multiparous women; high strangulation risk.'],
            ['**Vaginal Hydrocele**', 'Can **get above the swelling**, brilliantly **transilluminant**, no cough impulse, irreducible.'],
            ['**Encysted Hydrocele of Cord**', 'Moves downward on traction test of the testis; transilluminant; no cough impulse.'],
            ['**Undescended Testis**', 'Ipsilateral hemiscrotum is empty; tender ovoid lump in inguinal canal.'],
            ['**Saphena Varix / Inguinal Lymphadenitis**', 'Saphena varix has fluid thrill and disappears instantly on lying flat; lymph nodes are firm, discrete, without cough impulse.'],
          ],
        },
      },
      managementAndTreatment: [
        {
          heading: 'Principles of Surgical Management',
          bullets: [
            '**Pre-operative Preparation**: Treat precipitating factors FIRST (smoking cessation, COPD bronchodilators, BPH treatment, laxatives for constipation) to prevent post-operative recurrence.',
            '**1. Herniotomy (Children & Infants)**: Excision and high ligation of the hernial sac at the deep inguinal ring **without** posterior wall reinforcement (since muscles are healthy).',
            '**2. Hernioplasty — Lichtenstein Tension-Free Mesh Repair (Gold Standard for Adults)**:\n   - Oblique inguinal incision 2.5 cm above and parallel to the medial two-thirds of the inguinal ligament.\n   - Open external oblique aponeurosis, safeguard **ilioinguinal** and **iliohypogastric nerves**, mobilise spermatic cord.\n   - Identify sac (anteromedial to cord in indirect; medial posterior bulge in direct); perform herniotomy or invaginate direct sac.\n   - Fix a **polypropylene (Prolene) mesh** to the pubic tubercle (overlapping 1–2 cm), inguinal ligament inferiorly, and conjoint tendon medially, creating a lateral slit around the spermatic cord at the deep ring.',
            '**3. Tissue Repairs (Herniorrhaphy — when mesh is contraindicated, e.g., strangulation with gangrene/contamination)**:\n   - **Modified Bassini Repair**: Suturing conjoint tendon to inguinal ligament.\n   - **Shouldice Repair**: Four-layer imbricated repair of fascia transversalis and conjoint tendon (lowest recurrence among tissue repairs).',
            '**4. Laparoscopic Mesh Repair (Ideal for Bilateral & Recurrent Hernias)**:\n   - **TEP (Totally Extraperitoneal)** — stays strictly in preperitoneal space (avoids peritoneal entry).\n   - **TAPP (Transabdominal Preperitoneal)** — enters peritoneal cavity, places preperitoneal mesh, closes peritoneum.',
            '**5. Emergency Surgery for Strangulated Hernia**: Nasogastric decompression, IV fluid resuscitation, broad-spectrum IV antibiotics, urgent exploration, assess bowel viability (colour, peristalsis, mesenteric pulsation), **resect gangrenous bowel + end-to-end anastomosis**, and perform tissue repair (avoid mesh in frank sepsis).',
          ],
          diagram: {
            title: 'Anatomical Relations of Hesselbach’s Triangle & Deep Inguinal Ring',
            ascii: `        Lateral                         Medial
   [ Deep Inguinal Ring ]       |   [ Rectus Abdominis ]
   (Indirect Hernia Entry)      |    (Lateral Border)
             |                  |          |
             |      Inferior    |          |
             |     Epigastric   |   HESSELBACH'S
             |       Vessels    |     TRIANGLE
             |         /        |  (Direct Hernia)
             |        /         |          |
   ==========+=======/==========+==========+==========
             Inguinal Ligament (Poupart's Ligament)
                                      [Pubic Tubercle]`,
            caption: 'Inferior epigastric artery separates indirect (lateral) from direct (medial) inguinal hernias.',
          },
        },
        {
          heading: 'Conservative / Homoeopathic Supportive Role',
          bullets: [
            'Surgery is the definitive cure for adult inguinal hernia. **Truss** is reserved only for frail patients unfit for anaesthesia with fully reducible hernias.',
            'Homoeopathic remedies such as **Nux vomica** (weak abdominal walls with straining/constipation), **Lycopodium** (right-sided inguinal hernia), and **Calcarea carbonica** (children with lax tissues) assist pre-/post-operative symptom relief and bowel regularity.',
          ],
        },
      ],
      complications: [
        '**Of the Hernia itself**: Irreducibility, **intestinal obstruction**, **strangulation** (ischaemia → gangrene → perforation → peritonitis), and inflammation.',
        '**Post-operative Complications**: Scrotal haematoma/seroma, wound/mesh infection, **chronic groin pain (inguinodynia)** from ilioinguinal/genitofemoral nerve entrapment, **ischaemic orchitis / testicular atrophy**, urinary retention, and **recurrence** (<1–2% after Lichtenstein/laparoscopic repair).',
      ],
      conclusion:
        'Inguinal hernia requires accurate differentiation between direct and indirect types, correction of raised intra-abdominal pressure causes, and timely **Lichtenstein tension-free mesh hernioplasty** (or laparoscopic TEP/TAPP for bilateral/recurrent cases) to prevent life-threatening strangulation.',
    },
  },
  {
    id: 'sur-2021-q3',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '10',
    topicId: 'hernia_anorectal',
    topicName: 'Hernia, Sinus & Anorectal Surgery',
    question: 'Describe "FISTULA IN ANO" Aetiology, Clinical feature and its surgical management.',
    keywords: [
      'Cryptoglandular Infection',
      'Parks Classification',
      'Goodsall Rule',
      'MRI Fistulogram',
      'Fistulotomy',
      'Seton',
    ],
    answer: {
      definition:
        'A **fistula-in-ano** is an abnormal chronic **granulation-tissue-lined track** connecting two epithelial surfaces — an **internal opening** inside the anal canal or lower rectum and one or more **external openings** in the perianal skin.',
      etiology: [
        '**1. Non-Specific Cryptoglandular Infection (~90% of cases)**: Obstruction and infection of anal glands lying in the intersphincteric plane at the dentate line → anorectal abscess → spontaneous rupture or inadequate drainage leaving a persistent fistulous track.',
        '**2. Specific Causes (~10% of cases)**:\n   - **Tuberculosis** (multiple external openings with undermined bluish margins and watery discharge).\n   - **Crohn’s disease** and Ulcerative colitis (complex, multiple, recurring fistulae).\n   - **Carcinoma of the rectum / anal canal** and colloid carcinoma.\n   - **Lymphogranuloma venereum (LGV)**, actinomycosis, foreign bodies, prior anorectal surgery, and pelvic radiotherapy.',
      ],
      classification: {
        summary: 'Clinically divided into **Low-level** (below anorectal ring) and **High-level** (above/involving anorectal ring), and anatomically by **Parks Classification (1976)** relative to the external anal sphincter:',
        items: [
          '**Intersphincteric (45%)**: Track runs in the plane between internal and external sphincters to the perianal skin (commonest).',
          '**Trans-sphincteric (30%)**: Track pierces the external anal sphincter into the ischiorectal fossa.',
          '**Suprasphincteric (20%)**: Track ascends above the puborectalis/anorectal ring, then descends through levator ani.',
          '**Extrasphincteric (5%)**: Track runs directly from rectum through levator ani completely outside the sphincter complex.',
        ],
      },
      clinicalFeatures: {
        bullets: [
          '**History**: Previous perianal abscess that burst or was drained, followed by **chronic intermittent seropurulent or blood-stained discharge** soiling undergarments.',
          '**Recurrent Pain**: Pain builds up when the external opening temporarily seals over and is relieved once pus discharges again.',
          '**Perianal Pruritus & Excoriation**: Chronic moisture irritates perianal skin.',
          '**Local Examination**:\n   - **External opening**: Elevated granulation papule (cryptoglandular) or indurated cord-like track palpated radially toward the anus.\n   - **Digital Rectal Examination (DRE)**: Palpable induration at the internal opening near the dentate line; assess sphincter tone and relation to the **anorectal ring**.\n   - **Goodsall’s Rule**: Helps predict the course of the track and location of the internal opening (see diagram).',
        ],
      },
      investigations: [
        '**Proctoscopy & Sigmoidoscopy**: Identify internal opening, rule out Crohn’s colitis or rectal carcinoma.',
        '**MRI Pelvis / MR Fistulogram (Gold Standard)**: Precisely maps primary track, secondary extensions, horseshoe abscesses, and sphincter involvement.',
        '**Endoanal Ultrasound (EAUS)** with hydrogen peroxide enhancement for sphincter anatomy.',
        '**Conventional X-ray Fistulogram** (if MRI unavailable), **Chest X-ray, ESR, Mantoux / CBNAAT**, and **histopathology of excised track** to exclude tuberculosis or malignancy.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Pilonidal Sinus**: Midline natal cleft posterior to anus, hair tufts present, no communication with anal canal.',
          '**Hidradenitis Suppurativa**: Multiple chronic subcutaneous apocrine abscesses/sinuses in perianal/gluteal skin without internal anal opening.',
          '**Bartholin’s Abscess / Fistula** (in females) and **Perianal Sebaceous Cyst / Furuncle**.',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'Surgical Management (Guided by Relation to Anorectal Ring)',
          bullets: [
            '**Golden Rule**: **Never divide the anorectal ring (puborectalis)** in one stage, as doing so causes permanent **faecal incontinence**.',
            '**1. Low-Level Simple Fistula (Intersphincteric / Low Trans-sphincteric)**:\n   - **Fistulotomy (Laying open the track)**: Probe the track gently, incise along its entire length, curette granulation tissue, saucerise edges, and allow healing by secondary intention from the base up.\n   - **Fistulectomy**: Complete coring/excision of the entire fibrous track (sent for biopsy to exclude TB/cancer); higher healing time than fistulotomy.',
            '**2. High-Level / Complex Fistula (High Trans-sphincteric, Suprasphincteric, Horseshoe)**:\n   - **Seton Placement**: Passing a braided silk, nylon, or silicone thread through the track:\n     * *Draining (Loose) Seton*: Controls sepsis in Crohn’s or complex tracks.\n     * *Cutting Seton*: Tightened serially every 2–3 weeks to slowly divide sphincter fibres while fibrosis behind it prevents incontinence.\n   - **LIFT Procedure (Ligation of Intersphincteric Fistula Tract)**: Sphincter-preserving ligation and division of the track in the intersphincteric space.\n   - **Endorectal Advancement Flap**, **VAAFT (Video-Assisted Anal Fistula Treatment)**, **FiLaC (Laser closure)**, or **Fibrin Glue / Anal Fistula Plug**.',
            '**3. Post-Operative Care**: Daily **warm sitz baths** (after every bowel movement), high-fibre diet + stool softeners, sterile dressings ensuring healing from depth outward to prevent bridging/recurrence.',
            '**4. Specific Etiological Therapy**: Full **ATT (Anti-Tubercular Therapy)** for tuberculous fistula; biologics/immunosuppressants for Crohn’s disease.',
          ],
          diagram: {
            title: 'Goodsall’s Rule (Patient in Lithotomy Position)',
            ascii: `                    ANTERIOR (Perineum)
                     o   o   (Short, STRAIGHT radial track
                      \\ /     to nearest anterior crypt)
                       |
   -------------------[O]------------------- Transverse Anal Line
                     (Anus)
                       |
                   /---+---\\  (Curved track opening into
                  o         o  POSTERIOR MIDLINE crypt at 6 o'clock)
                   POSTERIOR (Coccyx)
   *Exception: Anterior openings >3 cm from anal verge often curve posteriorly.`,
            caption: 'Goodsall’s rule predicts internal opening position from the external opening site.',
          },
        },
        {
          heading: 'Homoeopathic Adjuncts in Fistula-in-Ano',
          bullets: [
            '**Silicea**: Chronic painless fistulae with thin, offensive, watery pus and indurated edges in chilly, sweaty patients.',
            '**Berberis vulgaris**: Fistula-in-ano with stitching/shooting pains around the anus, especially when associated with bilious or chest complaints.',
            '**Causticum & Nitric acid**: Chronic anal fistula with raw, splinter-like pains and tendency to bleeding fissures.',
          ],
        },
      ],
      complications: [
        '**Recurrence** (commonest surgical complication due to missed internal opening or secondary branch).',
        '**Faecal / Flatus Incontinence** (from excessive external sphincter or puborectalis division).',
        '**Anal stenosis**, delayed wound healing, bleeding, and **mucinous adenocarcinoma** in very long-standing untreated fistulae.',
      ],
      conclusion:
        'Accurate pre-operative mapping by MRI fistulogram, identification of the internal opening, and sphincter-preserving surgery (fistulotomy for low tracks; seton/LIFT for high tracks) ensure cure while safeguarding anal continence.',
    },
  },
  {
    id: 'sur-2021-q4',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Discuss Homoeopathic therapeutics of Renal stone, minimum four drugs and their clinical indications.',
    keywords: [
      'Nephrolithiasis',
      'Berberis vulgaris',
      'Lycopodium clavatum',
      'Cantharis',
      'Sarsaparilla',
      'Hydrangea arborescens',
    ],
    answer: {
      definition:
        '**Renal stone (Nephrolithiasis / Urolithiasis)** is the formation of crystalline mineral concretions (calcium oxalate, calcium phosphate, uric acid, struvite, or cystine) within the renal calyces, pelvis, or ureters. **Homoeopathic therapeutics** aims to relieve acute ureteric colic, facilitate expulsion of small passable calculi (<6–7 mm), prevent urinary infection, and correct the underlying **lithic diathesis** constitutionally.',
      etiology: [
        '**Supersaturation of urine** with stone-forming salts due to dehydration, low fluid intake, and hot climates.',
        '**Metabolic & dietary factors**: Hypercalciuria, hyperoxaluria, hyperuricaemia (gout), hypocitraturia, high dietary sodium/animal protein.',
        '**Urinary stasis & infection**: Urea-splitting organisms (*Proteus*, *Klebsiella*) forming **struvite (staghorn) calculi**; anatomical anomalies (PUJ obstruction, horseshoe kidney).',
        '**Miasmatic background (Homoeopathic view)**: Predominantly **Syco-Psoric** (metabolic derangement with tendency to mineral deposition/concretion).',
      ],
      clinicalFeatures: {
        bullets: [
          '**Renal / Ureteric Colic**: Sudden, excruciating, spasmodic loin-to-groin pain radiating down the ureter to the iliac fossa, testis, or labia majora, accompanied by restlessness, nausea, vomiting, and profuse sweating.',
          '**Haematuria**: Gross or microscopic painless/painful haematuria due to mucosal abrasion.',
          '**Lower Urinary Tract Symptoms (LUTS)**: Frequency, urgency, burning dysuria, strangury, and passage of sandy gravel (red or white sediment) when the stone reaches the vesicoureteric junction (VUJ).',
        ],
      },
      investigations: [
        '**Non-Contrast CT KUB (NCCT-KUB)**: Gold standard for detecting stone size, site, number, density (Hounsfield units), and hydronephrosis.',
        '**USG KUB & X-ray KUB**: First-line screening (radio-opaque calcium stones visible; uric acid stones radiolucent on X-ray).',
        '**Urine Routine & Microscopy + Culture**: RBCs, crystals (oxalate/urate), pus cells, urine pH; **Serum Creatinine, Uric Acid, Calcium**.',
      ],
      differentialDiagnosis: {
        bullets: [
          'Acute appendicitis, acute cholecystitis / biliary colic, ruptured ectopic pregnancy, acute pyelonephritis, testicular torsion, and leaking abdominal aortic aneurysm.',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'General & Surgical Triage Principles',
          bullets: [
            '**Hydration**: 2.5–3.5 litres of water/day to maintain dilute urine (>2 L/day); low-salt, balanced-calcium, oxalate-moderated diet.',
            '**Red-Flag Surgical Referral**: Immediate urological intervention (DJ stenting, PCNL, URSL, or ESWL) is mandatory for **obstructed infected kidney (pyonephrosis/urosepsis)**, **anuria / solitary kidney obstruction**, intractable pain, or large impacted stones (>8–10 mm) causing progressive hydronephrosis.',
          ],
        },
        {
          heading: 'Detailed Clinical Indications of Key Homoeopathic Remedies (6 Drugs)',
          table: {
            caption: 'Comparative Homoeopathic Therapeutics of Renal Calculi',
            headers: ['Remedy & Laterality', 'Characteristic Pain & Urinary Indications', 'Modalities & Concomitants'],
            rows: [
              [
                '**1. Berberis vulgaris**\n*(Left-sided predominance)*',
                '• **Radiating, stitching, tearing, bubbling pains** starting in the left renal region, radiating in all directions — down ureters to bladder, thighs, and hips.\n• **Bubbling sensation** in kidney region.\n• Urine thick, greenish/blood-red, with **slimy mucus and reddish-yellow mealy sediment**.\n• Pain in thighs and loins on urinating.',
                '**Aggravation (<)**: Motion, jarring, stepping hard, standing.\n**Amelioration (>)**: Rest.\n*Dose*: Q (mother tincture) or 30C in acute colic.',
              ],
              [
                '**2. Lycopodium clavatum**\n*(Right-sided predominance)*',
                '• Right renal colic extending from right kidney down to bladder.\n• **Red sand (brick-dust uric acid sediment)** in clear urine (stains diaper/vessel).\n• **Child cries before urinating**, relieved as soon as urine flows.\n• Must wait a long time for urine to start; polyuria at night.',
                '**Aggravation (<)**: **4 PM – 8 PM**, lying on right side.\n**Amelioration (>)**: Warm drinks, after passing urine.\n*Constitutional*: Intellectual, gaseous flatulence, craving for sweets.',
              ],
              [
                '**3. Sarsaparilla officinalis**\n*(Right-sided / Vesical gravel)*',
                '• **Severe, unbearable pain at the CONCLUSION of urination** (keynote).\n• **Urine dribbles while sitting**, passes freely only while **standing**.\n• Urine scanty, slimy, bloody, containing **white sand/gravel**.\n• Child screams before and during micturition; sand found on diaper.',
                '**Aggravation (<)**: At the close of urination, damp weather.\n**Amelioration (>)**: Standing up to urinate.\n*Affinity*: Right renal calculi and chronic cystitis.',
              ],
              [
                '**4. Cantharis vesicatoria**\n*(Intense Inflammatory Colic)*',
                '• **Violent, intolerable burning, cutting, scalding pains** before, during, and after urination — every drop feels like **molten lead**.\n• Constant, frantic tenesmus and **strangury** (passes only a few bloody drops at a time).\n• Cutting pain in loins and kidneys with acute haematuria.',
                '**Aggravation (<)**: Drinking even small amounts of cold water, urinating, sight/sound of water.\n**Amelioration (>)**: Warmth, gentle rubbing.',
              ],
              [
                '**5. Ocimum canum**\n*(Right-sided with Nausea/Vomiting)*',
                '• Violent right renal colic accompanied by **profuse vomiting** (patient moans, wrings hands, cries in agony).\n• Thick, purulent, bloody urine with **brick-dust red or white sediment** and **musky odour**.\n• Swelling of inguinal glands or right testis during colic.',
                '**Aggravation (<)**: Right side, during paroxysms of pain.\n*Keynote*: Specific for uric acid diathesis with violent vomiting.',
              ],
              [
                '**6. Hydrangea arborescens**\n*(The "Stone Breaker")*',
                '• Profuse deposit of **white amorphous salts** in urine; sharp pain in loins (especially left).\n• Gravelly sediment, haematuria, and renal colic with great thirst and enlarged prostate.',
                'Commonly used clinically in **Q (Mother Tincture)** for persistent gravelly deposits and recurrent calculi.',
              ],
            ],
          },
        },
      ],
      complications: [
        '**Hydronephrosis** and progressive renal parenchymal atrophy, **acute pyelonephritis / pyonephrosis / urosepsis**, **acute kidney injury (obstructive uropathy)**, and **squamous cell carcinoma of the renal pelvis** (rare, in long-standing staghorn stones).',
      ],
      conclusion:
        'Individualised selection among **Berberis vulgaris**, **Lycopodium**, **Sarsaparilla**, **Cantharis**, **Ocimum canum**, and **Hydrangea** — paired with proper hydration, NCCT-KUB monitoring, and timely urological referral for obstructive red flags — provides safe, effective management of renal calculi.',
    },
  },
  {
    id: 'sur-2021-q5',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Clinical indication of following drugs in a case of "Liver Abscess" –',
    subQuestions: [
      '(a) Hepar Sulph',
      '(b) Lycopodium',
      '(c) Nux Vomica',
      '(d) Phosphorus',
    ],
    keywords: [
      'Liver Abscess',
      'Hepar Sulphuris',
      'Lycopodium',
      'Nux Vomica',
      'Phosphorus',
      'Suppurative Hepatitis',
    ],
    answer: {
      definition:
        '**Liver abscess** is a localised collection of pus within the hepatic parenchyma, classified primarily into **Amoebic liver abscess** (*Entamoeba histolytica*, solitary right lobe, anchovy-sauce pus) and **Pyogenic liver abscess** (polymicrobial: *E. coli*, *Klebsiella*, *Streptococcus*, often multiple). In homoeopathic clinical practice, remedies are selected by the stage of inflammation, suppuration, constitutional state, and surgical monitoring.',
      etiology: [
        '**Amoebic**: Portal venous spread of *Entamoeba histolytica* trophozoites from colonic amoebiasis (common in tropical regions, chronic alcoholics).',
        '**Pyogenic**: Ascending cholangitis (biliary obstruction/stones), portal pyaemia (appendicitis, diverticulitis), hepatic artery bacteraemia, or direct trauma.',
      ],
      clinicalFeatures: {
        bullets: [
          'High swinging **fever with chills and rigors**, right upper quadrant (RUQ) pain radiating to the right shoulder (phrenic nerve irritation), **tender hepatomegaly**, intercostal tenderness, anorexia, weight loss, and mild jaundice.',
        ],
      },
      investigations: [
        '**USG Abdomen / CECT Abdomen**: Localises cavity size, liquefaction, impending rupture into pleura/pericardium/peritoneum.',
        '**CBC** (polymorphonuclear leukocytosis), **LFT** (elevated ALP, mild bilirubin rise), **Amoebic serology (ELISA)**, and **USG-guided diagnostic aspiration** (pus culture & microscopy).',
      ],
      managementAndTreatment: [
        {
          heading: 'Clinical Safety & Surgical Coordination',
          bullets: [
            'Large abscesses (>5 cm), left-lobe abscesses (risk of **pericardial rupture**), or abscesses with impending rupture require **USG-guided percutaneous needle aspiration or pigtail catheter drainage** plus supportive IV fluids and antimicrobial cover alongside homoeopathic care.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Hepar Sulphuris Calcareum in Liver Abscess',
          definition:
            'Principal homoeopathic remedy in the **suppurative stage** of hepatic abscess when throbbing pain, chills, and extreme local tenderness indicate pus formation.',
          clinicalFeatures: [
            '**Characteristic Pain**: Intense **stitching, throbbing, splinter-like pains** in the right hypochondrium, worse from the **slightest touch, pressure, or jar**.',
            '**Suppurative Signs**: Marked **chilliness**, shivering, hectic fever, and **profuse sour-smelling sweats** that afford no relief.',
            '**Hypersensitivity**: Extreme physical and mental oversensitivity — patient cannot bear the weight of bedclothes over the liver or the slightest draft of cold air; intensely **irritable, hasty, and angry** over trifles.',
            '**Gastric/Hepatic**: Craving for **sour/acidic foods and vinegar**, clay-coloured or sour stools, hepatitis threatening or progressing to frank abscess.',
          ],
          managementAndTreatment: [
            '**Potency Principle**: High potencies (200C/1M) are classically used early to **abort impending suppuration**, while low potencies (3X–6C) are used cautiously to **hasten maturation/drainage** (only when drainage pathway/surgical aspiration is safe).',
            '**Modalities**: **<** Cold air, uncovering, slightest touch, lying on painful right side, night. **>** Warmth, wrapping up warmly, warm moist applications.',
          ],
        },
        {
          label: '(b)',
          title: 'Lycopodium Clavatum in Liver Abscess',
          definition:
            'Deep-acting right-sided **hepato-biliary constitutional remedy** suited to chronic, subacute, or resolving liver abscess with marked flatulence, emaciation, and metabolic exhaustion.',
          clinicalFeatures: [
            '**Hepatic Region**: Sore, aching, bruised fullness and **tension in the right hypochondrium** as if bound by a hoop; **cannot lie on the right side** (or pain aggravated lying on right side).',
            '**Characteristic Digestive Triad**: **Ravenous hunger with rapid satiety** (full after a few mouthfuls), **excessive flatulence and rumbling in the lower abdomen** (especially left iliac fossa), and inability to tolerate tight clothing around the waist.',
            '**Time Modality**: Distinct afternoon/evening exacerbation of fever, pain, and abdominal distension between **4:00 PM and 8:00 PM**.',
            '**General Appearance**: Sallow, earthy, **yellowish-grey complexion** with deep facial furrows, emaciation of upper body, **craving for sweets and warm drinks**, and **red sand** in urine.',
          ],
          managementAndTreatment: [
            'Indicated especially in chronic or convalescent hepatic abscess, atrophic/cirrhotic hepatic background, or post-drainage hepatic recovery.',
            '**Modalities**: **<** 4–8 PM, warm room, tight clothes, cold food/drinks. **>** Warm drinks, uncovering head, motion, passing flatus.',
          ],
        },
        {
          label: '(c)',
          title: 'Nux Vomica in Liver Abscess',
          definition:
            'Premier remedy for **congestive and early inflammatory hepatic abscess** developing in **chronic alcoholics**, sedentary individuals, or patients with a history of rich/spicy diet, purgative abuse, or suppressed dysentery.',
          clinicalFeatures: [
            '**Aetiological Keynote**: Liver enlargement and abscess secondary to **chronic alcohol intake**, high living, or poorly treated amoebic dysentery.',
            '**Hepatic Pain**: **Stitching, throbbing, bruised pressure** in the right hypochondrium; liver swollen, hard, and intensely sensitive to pressure of clothing.',
            '**Gastrointestinal Concomitants**: **Frequent, ineffectual urging to stool** (passes small quantities with temporary relief — classic amoebic colitis link), sour/bitter taste in mouth on waking, morning nausea and retching, and **feeling of a stone in the stomach 1–2 hours after eating**.',
            '**Mental & Thermal State**: **Chilly**, oversensitive to noise/light/odours, **zealous, impatient, fault-finding, fiery temperament**; waking at **3–4 AM** with anxious thoughts.',
          ],
          managementAndTreatment: [
            'Best administered in the **evening** in early congestive hepatic inflammation or alcoholic liver abscess alongside strict alcohol abstinence and metronidazole/drainage as clinically required.',
            '**Modalities**: **<** Early morning (3–4 AM), mental exertion, cold open air, alcohol, spices, uncovering. **>** Warmth, hot drinks, undisturbed nap, evening.',
          ],
        },
        {
          label: '(d)',
          title: 'Phosphorus in Liver Abscess',
          definition:
            'Deep parenchymal remedy indicated in **severe, destructive, suppurative liver abscess** with **fatty degeneration**, **jaundice**, **haemorrhagic tendency**, and profound nervous prostration.',
          clinicalFeatures: [
            '**Hepatic Pathology**: Acute hepatitis progressing rapidly to **suppuration, jaundice, and parenchymal necrosis**; liver hard, enlarged, with **burning, sharp pains** in right hypochondrium.',
            '**Haemorrhagic & Toxic Picture**: Dark, offensive, or bloody discharges, petechiae, epistaxis, **deep jaundice**, and tendency to sepsis/toxaemia.',
            '**Characteristic Thirst & Stomach**: **Unquenchable thirst for ice-cold water**, which is **vomited as soon as it becomes warm in the stomach**; empty, all-gone sensation in the abdomen.',
            '**Generalities & Mind**: Tall, slender, anxious patient fearful of **being alone, dark, or thunderstorms**; **burning palms and soles**; **cannot lie on the LEFT side** (aggravates hepatic pulling/palpitations).',
          ],
          managementAndTreatment: [
            'Indicated in grave parenchymal suppuration, jaundiced or bleeding liver abscess, and post-aspiration hepatic parenchymal repair; prescribe cautiously (avoid reckless high-potency repetition in advanced tissue destruction).',
            '**Modalities**: **<** Lying on **left side**, warm food/drinks, twilight, thunderstorms, physical exertion. **>** Cold food/drinks, lying on right side, sleep, open air.',
          ],
        },
      ],
      complications: [
        'Intraperitoneal rupture (acute peritonitis), **pleuropulmonary rupture** (right empyema, hepatobronchial fistula with anchovy-sauce sputum), **pericardial rupture** (cardiac tamponade from left-lobe abscess), and septicaemia.',
      ],
      conclusion:
        'Differentiating **Hepar sulph** (hypersensitive suppuration), **Lycopodium** (4–8 PM flatulent chronicity), **Nux vomica** (alcoholic/dysenteric congestion), and **Phosphorus** (jaundice, burning, bleeding, cold-water vomiting) enables targeted homoeopathic management coordinated with ultrasound monitoring and drainage.',
    },
  },
  {
    id: 'sur-2021-q6',
    year: 2021,
    examSession: 'June 2021 (Held in March 2022)',
    paperCode: 'P-493',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main Examination',
    questionNumber: 'Q. 6',
    questionOrder: 6,
    marks: '10',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Homoeopathic therapeutics for lipoma only two constitutional medicine.',
    keywords: [
      'Lipoma',
      'Universal Tumour',
      'Calcarea carbonica',
      'Baryta carbonica',
      'Constitutional Prescribing',
    ],
    answer: {
      definition:
        'A **lipoma** is the commonest benign mesenchymal tumour composed of mature adipose tissue enclosed in a thin fibrous capsule, classically called the **"Universal Tumour"** because it can arise wherever fat exists (subcutaneous, intermuscular, retroperitoneal, submucous). Homoeopathically, lipomas represent a **sycotic-psoric constitutional overgrowth** requiring deep constitutional remedies.',
      etiology: [
        'Exact aetiology unknown; genetic predisposition (familial multiple lipomatosis, chromosomal 12q13–15 rearrangements), metabolic obesity, and post-traumatic fat herniation.',
        '**Homoeopathic miasm**: Predominantly **Sycotic** (benign tissue proliferation/overgrowth) on a **Psoric** metabolic base.',
      ],
      clinicalFeatures: {
        bullets: [
          'Slow-growing, painless, well-defined, **soft lobulated subcutaneous swelling** (common on nape of neck, shoulders, back, arms, thighs).',
          '**Slip Sign (Positive)**: Edges slip away from beneath the palpating finger.',
          'Overlying skin is free (not attached), mobile over deeper structures, pseudo-fluctuant, and rarely shows true transillumination.',
        ],
      },
      investigations: [
        '**Clinical examination** suffices for typical subcutaneous lipoma; **High-resolution USG** confirms homogenous hyperechoic encapsulated fat mass; **MRI / Core biopsy** only if >5 cm, deep subfascial, rapidly growing, or suspicious for **liposarcoma**.',
      ],
      differentialDiagnosis: {
        bullets: [
          '**Sebaceous cyst** (attached to skin, punctum present), **Neurofibroma** (firm, along nerve course, Tinel’s sign), **Cold abscess** (true fluctuation, cross-fluctuation), and **Liposarcoma** (rapid growth, firm, deep-seated).',
        ],
      },
      managementAndTreatment: [
        {
          heading: 'Two Principal Constitutional Homoeopathic Medicines for Lipoma',
          table: {
            caption: 'Constitutional Comparison: Calcarea Carbonica vs. Baryta Carbonica in Lipoma',
            headers: ['Clinical Feature', '1. Calcarea Carbonica', '2. Baryta Carbonica'],
            rows: [
              [
                '**Constitution & Build**',
                '**"Fair, fat, and flabby"** constitution; tendency to obesity, sluggish lymphatic circulation, poor muscle tone, and sluggish metabolism.',
                'Dwarfish, weak-minded children or **prematurely aged, obese, senile elderly** with chronic glandular induration and atherosclerotic tendencies.',
              ],
              [
                '**Specific Lipoma Indication**',
                '• **Top-grade remedy for soft, fatty, painless subcutaneous tumours (lipomas)** especially on the trunk, shoulders, and neck.\n• Tendency to polypi, steatomas, and benign fatty deposits.',
                '• **Specifically indicated for fatty tumours (lipomas) about the NECK and nape of neck** (Boericke & Clarke keynote).\n• Hard, indurated swellings alongside enlarged, stony-hard cervical glands.',
              ],
              [
                '**Mental Generals**',
                'Anxious, fearful of disease/misfortune/darkness, obstinate, slow and methodical, easily overwhelmed by mental or physical work.',
                'Shy, timid, bashful, **lacks self-confidence**, indecisive, childish or forgetful behaviour, hides behind furniture (children) or fears strangers.',
              ],
              [
                '**Physical Generals & Thermal**',
                '• **Chilly patient**; cold, damp feet ("as if wearing damp stockings").\n• **Profuse sour sweat on head/occiput during sleep**.\n• Craving for **boiled eggs, sweets, chalk/indigestible things**; aversion to meat/fat.\n• Constipation (feels better when constipated).',
                '• **Extremely chilly**, very sensitive to cold drafts (catches cold easily leading to recurrent tonsillitis).\n• **Offensive, fetid foot sweat** causing soreness between toes.\n• General weakness, worse after eating or lying on painful side.',
              ],
              [
                '**Modalities & Posology**',
                '**<** Cold damp weather, exertion, ascending stairs, full moon.\n**>** Dry warm weather, lying on painful side.\n*Dose*: 200C or 1M given infrequently on strict constitutional totality.',
                '**<** Cold air, dampness, thinking of complaints, company.\n**>** Walking in open air (moderate), warmth.\n*Dose*: 30C or 200C spaced over weeks with periodic size measurement.',
              ],
            ],
          },
        },
        {
          heading: 'Surgical Indication',
          bullets: [
            '**Excision (Enucleation)** under local or general anaesthesia is indicated if the lipoma causes cosmetic disfigurement, nerve compression pain, rapid enlargement, or suspicion of sarcomatous change.',
          ],
        },
      ],
      complications: [
        'Cosmetic deformity, pressure symptoms (nerve compression), myxomatous degeneration, calcification, saponification, and extremely rare **liposarcoma** transformation (mostly in deep retroperitoneal lipomas).',
      ],
      conclusion:
        '**Calcarea carbonica** (fatty, chilly, sweaty constitutional lipomas) and **Baryta carbonica** (lipomas especially around the neck with glandular induration and timid constitution) are the two premier constitutional remedies for lipoma.',
    },
  },

  // =========================================================================
  // PAPER 2: MAY 2020 (HELD IN OCTOBER 2020) · CODE P-542 · PAPER I (NEW COURSE)
  // =========================================================================
  {
    id: 'sur-2020-q1',
    year: 2020,
    examSession: 'May 2020 (Held in October 2020)',
    paperCode: 'P-542',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    section: 'Section A',
    questionNumber: 'Q. 1',
    questionOrder: 1,
    marks: '20',
    topicId: 'burns',
    topicName: 'Burns & Thermal Injuries',
    question: 'Discuss the type, clinical features, Management and treatment of Burn.',
    keywords: [
      'Wallace Rule of Nines',
      'Jackson Zones',
      'Superficial vs Full Thickness',
      'Parkland Formula',
      'Escharotomy',
      'Silver Sulfadiazine',
    ],
    answer: {
      definition:
        'A **burn** is a coagulative tissue injury to the skin and/or deeper anatomical structures caused by **thermal heat** (dry flame, hot objects), **moist heat (scalds)**, **chemicals**, **electricity**, **friction**, or **ionizing radiation**.',
      etiology: [
        '**Thermal Burns (~80%)**: Flame burns (LPG/kerosene/fire accidents), **scalds** (hot water, tea, oil — commonest in children), and contact burns.',
        '**Electrical Burns**: High-voltage (>1000 V) deep myonecrosis ("iceberg injury" with small entry/exit wounds) and low-voltage domestic flash burns.',
        '**Chemical Burns**: Strong acids (coagulative necrosis) and strong alkalis (liquefactive necrosis — deeper penetration).',
        '**Radiation & Inhalational Burns**: UV/radiotherapy burns and hot toxic smoke inhalation causing upper airway oedema and CO/cyanide poisoning.',
      ],
      classification: {
        summary: 'Burns are classified by **Depth (Degree)**, **Extent (% TBSA — Wallace’s Rule of Nines)**, and **Severity**:',
        table: {
          caption: 'Classification of Burns by Depth & Clinical Features',
          headers: ['Depth / Degree', 'Layer Involved', 'Appearance & Sensation', 'Healing & Outcome'],
          rows: [
            [
              '**1st Degree**\n*(Superficial Epidermal)*',
              'Epidermis only',
              'Red, dry, **no blisters**, blanches on pressure, **painful** (e.g., sunburn).',
              'Heals in **5–7 days** without scarring.',
            ],
            [
              '**2nd Degree Superficial**\n*(Superficial Partial-Thickness)*',
              'Epidermis + Papillary (superficial) dermis',
              'Bright pink/red, **moist weeping blisters**, blanches on pressure, **extremely painful** (pinprick intact).',
              'Heals in **10–14 days** from hair follicles/sweat glands with minimal/no scar.',
            ],
            [
              '**2nd Degree Deep**\n*(Deep Partial-Thickness)*',
              'Epidermis + Reticular (deep) dermis',
              'Mottled cherry-red/pale white, broken blisters, sluggish capillary refill, **blunted pain** (pressure intact).',
              'Heals slowly (**3–6 weeks**) with **hypertrophic scarring/contracture**; often requires grafting.',
            ],
            [
              '**3rd Degree**\n*(Full-Thickness)*',
              'Entire epidermis + dermis into subcutis',
              'Dry, **leathery charred white/brown eschar**, thrombosed dermal veins, **PAINLESS (anaesthetic)** to pinprick.',
              'Does NOT heal spontaneously (except tiny areas); requires **tangential excision & split-skin grafting**.',
            ],
            [
              '**4th Degree**',
              'Subcutaneous fat, fascia, muscle, and bone',
              'Charred, mummified deep tissue destruction (high-voltage electrical / prolonged flame).',
              'Requires radical debridement, flap cover, or amputation.',
            ],
          ],
        },
      },
      clinicalFeatures: {
        paragraphs: [
          '**Jackson’s Burn Wound Model (3 Concentric Zones)**: (1) Central **Zone of Coagulation** (irreversible necrosis), (2) Intermediate **Zone of Stasis** (sluggish circulation — salvageable with prompt fluid resuscitation!), and (3) Outer **Zone of Hyperaemia** (vasodilation, always recovers).',
        ],
        bullets: [
          '**Extent Estimation — Wallace’s Rule of Nines (Adults)**: Head & neck = **9%**, Each upper limb = **9%**, Anterior trunk = **18%**, Posterior trunk = **18%**, Each lower limb = **18%**, Perineum = **1%** (Total = 100%). For small scattered burns, the **patient’s palm with fingers ≈ 1% TBSA**; in children, use the **Lund & Browder chart**.',
          '**Inhalational Injury Red Flags**: Facial burns, singed nasal hairs/eyebrows, carbonaceous sputum, hoarseness, stridor, and enclosed-space fire history.',
          '**Systemic Features (Major Burns >15% adults / >10% children)**: **Hypovolaemic burn shock** (tachycardia, cold clammy extremities, oliguria, haemoconcentration), severe pain, anxiety, paralytic ileus, and later hypermetabolic catabolic state.',
        ],
      },
      investigations: [
        '**Blood**: CBC & **Haematocrit** (tracks haemoconcentration), Blood grouping & cross-matching, Serum Electrolytes (Na⁺, K⁺ — early hyperkalaemia from cell lysis), RFT (urea/creatinine), LFT, Blood glucose, and **Arterial Blood Gas (ABG) + Carboxyhaemoglobin (COHb)** in smoke inhalation.',
        '**Urine**: **Hourly urine output** via Foley catheter (best monitor of resuscitation), urine myoglobin (in electrical/deep burns).',
        '**Imaging & Microbiology**: Chest X-ray, ECG (mandatory in electrical burns), and wound swab cultures if sepsis is suspected.',
      ],
      differentialDiagnosis: {
        bullets: [
          'Differentiating **partial-thickness vs. full-thickness burns** (pinprick test & capillary blanching) and **non-accidental burns (abuse)** in children (glove-and-stocking immersion pattern).',
        ],
      },
      managementAndTreatment: [
        {
          heading: '1. First Aid & Emergency Primary Survey (ATLS)',
          bullets: [
            '**Stop the Burning Process**: Remove patient from source, extinguish flames ("Stop, Drop, Roll"), remove smouldering clothes and **constricting jewellery/rings** immediately before oedema develops.',
            '**Cool the Burn**: Run cool tap water (15–20°C) over the wound for **15–20 minutes** within the first 3 hours (NEVER apply ice, toothpaste, or raw oils — ice worsens ischaemia and causes hypothermia).',
            '**Airway & Breathing**: Give **100% humidified oxygen**; perform **early endotracheal intubation** before progressive oedema closes the airway if inhalational injury is present.',
          ],
        },
        {
          heading: '2. Fluid Resuscitation (Parkland / Baxter Formula — First 24 Hours)',
          bullets: [
            '**Indicated in**: Adults with **>15% TBSA** burns; Children with **>10% TBSA** burns.',
            '**Formula**: **Total Ringer’s Lactate (mL) in first 24 hours = 4 mL × Body Weight (kg) × % TBSA burned**.',
            '**Schedule (Calculated from TIME OF BURN, not hospital arrival)**: Give **Half (50%) in the first 8 hours** and the **remaining Half (50%) over the next 16 hours**.',
            '**Resuscitation Endpoint (Urine Output)**: Titrate IV rate to maintain **0.5–1 mL/kg/hr in adults** (30–50 mL/hr) and **1–1.5 mL/kg/hr in children** (2 mL/kg/hr in electrical burns with myoglobinuria).',
          ],
          diagram: {
            title: 'Wallace’s Rule of Nines (Adult % TBSA) & Parkland Schedule',
            ascii: `            [ Head & Neck: 9% ]
                   |
       [R Arm: 9%] + [L Arm: 9%]
           [ Ant Trunk: 18% ]
           [ Post Trunk: 18% ]
             [ Perineum: 1% ]
        [R Leg: 18%] [L Leg: 18%]
   ----------------------------------------
   Parkland (24h RL) = 4 mL x kg x %TBSA
   |-- First 8 hrs (50%) --|-- Next 16 hrs (50%) --|`,
            caption: 'Standard adult burn surface area estimation and crystalloid resuscitation schedule.',
          },
        },
        {
          heading: '3. Analgesia, Infection Prevention, Wound Care & Surgery',
          bullets: [
            '**Analgesia**: Titrated **IV morphine / fentanyl** (avoid IM route due to erratic absorption in shock).',
            '**Tetanus & Stress Ulcer Prophylaxis**: **TT 0.5 mL IM** ± HTIG; **IV PPI (Pantoprazole)** to prevent **Curling’s ulcer**; Nasogastric tube if >20% TBSA (gastric ileus).',
            '**Topical Antimicrobials & Dressings**: **1% Silver Sulfadiazine** (broad spectrum, avoid in G6PD deficiency/pregnancy), **Mafenide acetate** (penetrates eschar/ear cartilage), **Silver nitrate 0.5%**, or nanocrystalline silver dressings. Avoid prophylactic systemic antibiotics unless invasive sepsis is documented.',
            '**Escharotomy**: Urgent longitudinal incisions through tight circumferential full-thickness eschar on limbs (prevents compartment ischaemia) or chest (restores ventilation).',
            '**Definitive Surgery**: **Early tangential excision and Split-Thickness Skin Grafting (SSG)** for deep dermal and full-thickness burns to cut sepsis, hospital stay, and contractures.',
            '**Nutrition & Rehabilitation**: Early high-protein, high-calorie enteral feeding (**Curreri formula**: 25 kcal/kg + 40 kcal/%TBSA), Vitamin C & Zinc, splinting in anti-deformity position, physiotherapy, and pressure garments.',
            '**Homoeopathic Adjuncts (Minor/Supportive Care)**: **Cantharis** (intense burning blisters, prevents vesication), **Urtica urens** (superficial 1st-degree stinging burns), **Causticum** (deep burns slow to heal and scar contractures).',
          ],
        },
      ],
      complications: [
        '**Immediate/Early**: **Hypovolaemic burn shock**, acute airway obstruction / ARDS, **acute kidney injury (ATN)**, hypothermia, electrolyte imbalance, and compartment syndrome.',
        '**Intermediate**: **Burn wound sepsis** (*Pseudomonas aeruginosa*, MRSA, *Candida*), **Curling’s gastric/duodenal stress ulcer**, paralytic ileus, DVT, and severe catabolic malnutrition.',
        '**Late**: **Hypertrophic scars & keloids**, **burn contractures** (neck, axilla, elbow, hand), pigmentary changes, and **Marjolin’s ulcer** (squamous cell carcinoma in old burn scars).',
      ],
      conclusion:
        'Successful burn care demands immediate cooling, early airway protection, accurate Parkland crystalloid resuscitation guided by hourly urine output, aseptic topical therapy, nutritional support, and early excision with skin grafting for deep burns.',
    },
  },
  {
    id: 'sur-2020-q2',
    year: 2020,
    examSession: 'May 2020 (Held in October 2020)',
    paperCode: 'P-542',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    section: 'Section A',
    questionNumber: 'Q. 2',
    questionOrder: 2,
    marks: '5 × 4 = 20',
    topicId: 'infections_swellings',
    topicName: 'Infections, Abscesses, Cysts & Swellings',
    question: 'Elaborate on (any four) :',
    subQuestions: [
      '(a) Extradural Hematoma',
      '(b) Systemic Inflammatory Response Syndrome (SIRS)',
      '(c) Cold Abscess',
      '(d) Dibetic Foot',
      '(e) Curling Ulcer',
    ],
    keywords: [
      'Lucid Interval',
      'Middle Meningeal Artery',
      'SIRS Criteria',
      'Tuberculous Cold Abscess',
      'Wagner Classification',
      'Curling Stress Ulcer',
    ],
    answer: {
      definition:
        'This 20-mark structured short-essay question covers five high-yield surgical pathologies spanning **neurotrauma (Extradural Haematoma)**, **surgical critical care (SIRS)**, **specific surgical infection (Cold Abscess)**, **vascular-neuropathic ulceration (Diabetic Foot)**, and **burn complications (Curling’s Ulcer)**. All five sub-questions are solved completely below.',
      managementAndTreatment: [
        {
          heading: 'Exam Strategy Note',
          paragraphs: [
            'Although the university paper instructs answering **any four** (5 marks each), complete textbook model answers for **all five** parts (a)–(e) are presented below so you can revise every topic thoroughly.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Extradural Hematoma (EDH / Epidural Haematoma)',
          definition:
            'An **extradural haematoma** is a rapid accumulation of arterial (rarely venous) blood in the potential space between the **inner table of the skull** and the **periosteal layer of the dura mater**, representing a true neurosurgical emergency.',
          etiology: [
            'Blunt head trauma causing a **temporal bone fracture at the pterion** with laceration of the **anterior branch of the middle meningeal artery** (~85% of cases).',
            'Less commonly caused by torn dural venous sinuses (transverse/sagittal) or diploic veins.',
          ],
          clinicalFeatures: [
            '**Classic Lucid Interval (~20–30%)**: Brief initial loss of consciousness (concussion) → period of apparent neurological recovery (**lucid interval**) → rapid progressive deterioration into drowsiness, confusion, and coma as the clot expands.',
            '**Ipsilateral dilated, fixed pupil** (CN III compression from uncal herniation) + **contralateral hemiparesis** (cerebral peduncle compression).',
            '**Cushing’s Triad** (late raised ICP): **Hypertension, bradycardia, and irregular respiration**.',
          ],
          investigations: [
            '**Non-Contrast CT Head (Investigation of Choice)**: Classic **biconvex (lentiform / lemon-shaped) hyperdense collection** that **does NOT cross cranial suture lines** (dura is firmly adherent at sutures), often with midline shift and temporal fracture.',
          ],
          managementAndTreatment: [
            '**Emergency Resuscitation**: ABCDE, elevate head end 30°, IV **mannitol** (0.5–1 g/kg) or hypertonic saline to lower ICP, avoid hypoxia/hypotension.',
            '**Definitive Surgery**: Immediate **craniotomy** (or emergency **burr hole** at the pterion if herniating), clot evacuation, and coagulation/ligation of the bleeding middle meningeal artery. Prognosis is excellent if evacuated promptly before brainstem herniation.',
          ],
          complications: ['Uncal/tonsillar brain herniation, permanent neurological deficit, respiratory arrest, and death if delayed.'],
        },
        {
          label: '(b)',
          title: 'Systemic Inflammatory Response Syndrome (SIRS)',
          definition:
            '**SIRS** is a widespread, non-specific systemic inflammatory host response triggered by infectious or non-infectious severe insults (trauma, burns, pancreatitis, ischaemia, surgery), mediated by massive release of pro-inflammatory cytokines (**TNF-α, IL-1, IL-6**).',
          etiology: [
            '**Infectious causes** (when SIRS + confirmed/suspected infection = **Sepsis**): Peritonitis, pneumonia, UTI, cholangitis, burn wound sepsis.',
            '**Non-infectious causes**: Major burns, acute pancreatitis, polytrauma, haemorrhagic shock, ischaemia-reperfusion injury, major surgery.',
          ],
          clinicalFeatures: [
            '**Diagnostic Criteria (Requires ≥ 2 of the following 4 criteria)**:\n   1. **Body Temperature**: > **38°C** (fever) or < **36°C** (hypothermia).\n   2. **Heart Rate**: > **90 beats/minute** (tachycardia).\n   3. **Respiratory Rate**: > **20 breaths/minute** or PaCO₂ < **32 mmHg** (tachypnoea).\n   4. **WBC Count**: > **12,000/mm³**, < **4,000/mm³**, or > **10% immature band forms**.',
          ],
          investigations: [
            'CBC with differential, **Serum Lactate** (tissue hypoperfusion marker), CRP, **Procalcitonin**, Blood/urine/wound cultures, ABG, RFT, LFT, and Coagulation profile (screen for DIC).',
          ],
          managementAndTreatment: [
            '**Identify & Control Source**: Early surgical drainage of abscess, debridement of necrotic tissue, or relief of obstruction.',
            '**Haemodynamic Resuscitation**: IV crystalloids (30 mL/kg if hypotensive/lactate elevated), vasopressors (**Noradrenaline**) if refractory hypotension (MAP target ≥65 mmHg).',
            '**Targeted Antimicrobials**: Broad-spectrum IV antibiotics within 1 hour if infection/sepsis is suspected; de-escalate per culture.',
            '**Organ Support**: Supplemental oxygen / ventilation, glycaemic control, stress ulcer & DVT prophylaxis.',
          ],
          complications: ['Progression along continuum: **SIRS → Sepsis → Septic Shock → Multiple Organ Dysfunction Syndrome (MODS) → Death**.'],
        },
        {
          label: '(c)',
          title: 'Cold Abscess',
          definition:
            'A **cold abscess** is a chronic collection of **caseous pus** caused by **Mycobacterium tuberculosis**, termed "cold" because it lacks the acute cardinal signs of inflammation (**no redness, no local warmth, minimal/no tenderness**).',
          etiology: [
            'Tuberculous caseating lymphadenitis (most commonly **cervical lymph nodes** — forming a **collar-stud abscess**), **Pott’s spine** (thoracolumbar vertebral TB tracking along psoas sheath to form a **psoas abscess**), or tuberculous osteomyelitis of ribs/sternum.',
          ],
          clinicalFeatures: [
            'Slowly enlarging, **painless, soft, fluctuant swelling** with **normal overlying skin temperature and colour** (later thinned bluish skin if subcutaneous).',
            'Associated constitutional TB symptoms: Low-grade evening fever, night sweats, anorexia, and weight loss.',
            'Specific sites: Anterior/posterior triangles of neck, groin/lumbar triangle (psoas abscess with cross-fluctuation above and below inguinal ligament), or chest wall.',
          ],
          investigations: [
            '**USG / MRI** (especially spine MRI in psoas abscess), **ESR** (markedly raised), **Mantoux test**, **Chest X-ray**, and **FNAC / Ziehl-Neelsen AFB staining + CBNAAT (GeneXpert)** of aspirated caseous material.',
          ],
          managementAndTreatment: [
            '**1. Systemic Anti-Tubercular Therapy (ATT — Cornerstone)**: Standard 4-drug regimen (**HRZE** — Isoniazid, Rifampicin, Pyrazinamide, Ethambutol) for minimum 6–9 months.',
            '**2. Non-Dependent Aspiration (Anti-Gravity Aspiration)**: If tense or threatening to burst, aspirate pus with a wide-bore needle inserted obliquely through **healthy normal skin** (zig-zag track) from a **non-dependent site** — **NEVER perform simple incision & drainage**, as it causes a chronic non-healing tuberculous sinus and secondary pyogenic infection.',
            '**3. Surgical Evacuation**: If caseous debris is too thick to aspirate, perform incision, curettage of necrotic lining, and **primary closure without a drain** under full ATT cover.',
          ],
          complications: ['Spontaneous rupture → **chronic tuberculous sinus**, secondary pyogenic infection, amyloidosis (rare), and paraplegia (in Pott’s spine).'],
        },
        {
          label: '(d)',
          title: 'Diabetic Foot (Original Paper Print: "Dibetic Foot")',
          definition:
            '**Diabetic foot** encompasses a spectrum of foot pathologies in patients with diabetes mellitus — including **neuropathic/ischaemic ulcers, deep soft-tissue infections, osteomyelitis, Charcot neuroarthropathy, and wet/dry gangrene** — resulting from the triad of **neuropathy, angiopathy, and impaired immunity**.',
          etiology: [
            '**1. Peripheral Neuropathy (Key Driver)**:\n   - *Sensory*: Loss of protective pain/temperature sensation ("glove & stocking") → unnoticed trauma from tight footwear or pebbles.\n   - *Motor*: Intrinsic foot muscle wasting → claw toes, high arch, abnormal plantar pressure points (metatarsal heads).\n   - *Autonomic*: Loss of sweating → dry, fissured skin prone to bacterial entry.',
            '**2. Peripheral Arterial Disease (Micro- & Macroangiopathy)**: Accelerated atherosclerosis of tibial/peroneal arteries → ischaemia and poor wound healing.',
            '**3. Infection & Hyperglycaemia**: Impaired neutrophil chemotaxis/phagocytosis; polymicrobial infection (*Staph. aureus*, *Streptococcus*, *Pseudomonas*, anaerobes).',
          ],
          clinicalFeatures: [
            'Painless punched-out **plantar ulcer** surrounded by thick hyperkeratotic **callus** (neuropathic) OR painful pale/cyanotic cold foot with absent **dorsalis pedis / posterior tibial pulses** (ischaemic/neuro-ischaemic).',
            'Spreading cellulitis, foul-smelling discharge, deep plantar space abscess, bone visible on **probe-to-bone test** (osteomyelitis), and **wet gangrene of toes**.',
          ],
          investigations: [
            '**Glycaemic & Lab**: FBS, PPBS, **HbA1c**, CBC, RFT, Wound tissue culture & sensitivity.',
            '**Vascular & Neurological**: **10-g Semmes-Weinstein monofilament test** (loss of protective sensation), **Ankle-Brachial Pressure Index (ABPI)**, Arterial Colour Doppler / CT Angiography.',
            '**Imaging**: **Foot X-ray** (gas in soft tissues, cortical erosion/osteomyelitis, Charcot joint); MRI foot for deep abscess/osteomyelitis.',
          ],
          managementAndTreatment: [
            '**1. Strict Glycaemic Control**: Switch to **subcutaneous or IV Insulin** during active ulcer/infection.',
            '**2. Infection & Debridement**: Empirical broad-spectrum IV antibiotics adjusted by deep culture; **aggressive surgical debridement** of callus, slough, and necrotic tissue + drainage of plantar pus pockets.',
            '**3. Off-loading Pressure**: Total contact cast (TCC), therapeutic diabetic footwear, or bed rest.',
            '**4. Revascularisation**: Angioplasty / vascular bypass if significant arterial occlusion is confirmed.',
            '**5. Amputation (Salvage)**: Ray/toe, transmetatarsal, or below-knee amputation for spreading wet gangrene or life-threatening sepsis. Daily foot inspection and footwear education prevent recurrence.',
          ],
          table: {
            caption: 'Meggit-Wagner Classification of Diabetic Foot',
            headers: ['Grade', 'Clinical Description'],
            rows: [
              ['**Grade 0**', 'Intact skin with bony deformity / high-risk foot (pre-ulcerative callus)'],
              ['**Grade 1**', 'Superficial ulcer (skin only, no deep tissue involvement)'],
              ['**Grade 2**', 'Deep ulcer penetrating to tendon, bone, or joint capsule (no abscess)'],
              ['**Grade 3**', 'Deep ulcer with **abscess, osteomyelitis, or joint sepsis**'],
              ['**Grade 4**', 'Localised gangrene (forefoot or heel)'],
              ['**Grade 5**', 'Extensive gangrene involving the entire foot'],
            ],
          },
          complications: ['Osteomyelitis, necrotising fasciitis, spreading wet gangrene, septicaemia, and limb amputation.'],
        },
        {
          label: '(e)',
          title: 'Curling’s Ulcer',
          definition:
            '**Curling’s ulcer** is an **acute stress-induced peptic ulcer** of the **proximal duodenum or stomach** occurring as a serious gastrointestinal complication in patients with **extensive major burns** (typically >30% TBSA). *(Contrast with Cushing’s ulcer seen after head injury/raised ICP.)*',
          etiology: [
            '**Splanchnic vasoconstriction & mucosal ischaemia** secondary to burn hypovolaemic shock, causing breakdown of the gastric mucosal barrier.',
            'Back-diffusion of **H⁺ ions**, pepsin digestion of ischaemic mucosa, and superimposed sepsis or corticosteroid release.',
          ],
          clinicalFeatures: [
            'Classically presents **1–2 weeks post-burn** (can appear within 72 hours) with **painless upper GI bleeding**: **haematemesis** (coffee-ground or bright red), **melaena**, unexplained drop in haemoglobin, or sudden severe abdominal pain/rigidity if **perforation** occurs.',
          ],
          investigations: [
            '**Upper GI Endoscopy (OGD-scopy)**: Gold standard to visualise multiple superficial/deep duodenal or gastric mucosal erosions/ulcers and deliver haemostasis; serial Hb/haematocrit; erect chest/abdominal X-ray if perforation is suspected.',
          ],
          managementAndTreatment: [
            '**1. Prevention (Most Effective)**: Aggressive burn fluid resuscitation (prevents mucosal ischaemia), **early enteral feeding**, and prophylactic **IV Proton Pump Inhibitors (Pantoprazole / Omeprazole)** or H₂ blockers + Sucralfate in all major burns (>20% TBSA).',
            '**2. Active Bleeding**: Resuscitate with blood transfusion, IV PPI infusion, and **endoscopic haemostasis** (adrenaline injection, heater probe, haemoclips).',
            '**3. Surgery**: Reserved for uncontrolled haemorrhage (underrunning bleeding vessel / vagotomy) or **perforation** (Graham omental patch repair).',
          ],
          complications: ['Massive upper GI haemorrhage, shock, **duodenal perforation → peritonitis**, and high mortality if unrecognised.'],
        },
      ],
      conclusion:
        'Prompt recognition of these five classic surgical conditions — especially neurosurgical evacuation of EDH, early SIRS/sepsis resuscitation, anti-gravity aspiration + ATT in cold abscess, offloading + debridement in diabetic foot, and PPI prophylaxis against Curling’s ulcer — dramatically reduces surgical morbidity and mortality.',
    },
  },
  {
    id: 'sur-2020-q3',
    year: 2020,
    examSession: 'May 2020 (Held in October 2020)',
    paperCode: 'P-542',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    section: 'Section A',
    questionNumber: 'Q. 3',
    questionOrder: 3,
    marks: '5 × 4 = 20',
    topicId: 'wounds_ulcers',
    topicName: 'Wounds, Healing & Ulcers',
    question: 'Write short notes on (any four) :',
    subQuestions: [
      "(a) Cock's Peculiar tumor",
      '(b) Cardiogenic Shock',
      '(c) Healing by Primary Intention',
      '(d) Trophic Ulcer',
      "(e) Marjolin's Ulcer",
    ],
    keywords: [
      "Cock's Peculiar Tumour",
      'Cardiogenic Shock',
      'Primary Intention Healing',
      'Trophic Ulcer',
      "Marjolin's Ulcer",
    ],
    answer: {
      definition:
        'This 20-mark short-note question tests five foundational general surgery topics covering **ulcerating scalp cysts**, **pump-failure shock**, **primary wound healing**, **neuropathic ulcers**, and **scar-associated squamous malignancy**. All five sub-questions are provided below.',
      managementAndTreatment: [
        {
          heading: 'Exam Strategy Note',
          paragraphs: [
            'All five short notes (a)–(e) are answered completely in structured exam format (Definition, Etiology/Pathology, Clinical Features, Investigations, Management) so students can prepare every option.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: "Cock's Peculiar Tumour",
          definition:
            "**Cock's peculiar tumour** is an **infected, ulcerated, and proliferating sebaceous (pilar) cyst**, most commonly occurring on the **scalp**, whose exuberant fungating granulation tissue closely mimics a **squamous cell carcinoma (epithelioma)**.",
          etiology: [
            'Neglected **scalp sebaceous/trichilemmal cyst** → repeated trauma (combing) → secondary bacterial infection → rupture of cyst wall → intense chronic proliferation of granulation tissue and sebaceous epithelium.',
          ],
          clinicalFeatures: [
            'Open, **foul-smelling, fungating, ulcerated swelling on the scalp** with **rolled/everted-looking edges**, purulent discharge, and bleeding on touch.',
            '**Key Differentiator from Squamous Cell Carcinoma**: Despite its malignant appearance, the base is **NOT deeply indurated**, it remains mobile over the galea/pericranium, and **regional cervical lymph nodes are NOT hard or metastatically enlarged** (at most soft, tender reactive nodes).',
          ],
          investigations: [
            '**Wedge / Excisional Biopsy** (mandatory to definitively exclude squamous cell carcinoma); wound swab culture.',
          ],
          managementAndTreatment: [
            'Control acute infection with **antibiotics and antiseptic dressings**.',
            '**Complete surgical excision of the entire cyst wall** with a small margin of skin under local/general anaesthesia, followed by histopathology to confirm benign pathology.',
          ],
          complications: ['Recurrence if cyst wall is left behind, chronic sepsis, and misdiagnosis as carcinoma leading to unnecessary radical surgery.'],
        },
        {
          label: '(b)',
          title: 'Cardiogenic Shock',
          definition:
            '**Cardiogenic shock** is a life-threatening state of **end-organ tissue hypoperfusion** caused by **primary failure of the heart as a pump**, resulting in severely reduced **cardiac output** despite adequate or elevated intravascular filling pressures (high CVP/PCWP).',
          etiology: [
            '**Myopathic (Commonest — ~80%)**: **Acute Myocardial Infarction (AMI)** involving >40% of the left ventricular myocardium, acute myocarditis, end-stage cardiomyopathy.',
            '**Mechanical**: Acute papillary muscle rupture (severe MR), ventricular septal rupture, free-wall rupture, severe aortic/mitral stenosis.',
            '**Arrhythmic**: Sustained ventricular tachycardia, complete heart block, rapid atrial fibrillation.',
          ],
          clinicalFeatures: [
            '**Hypotension** (SBP < 90 mmHg for >30 min), **tachycardia** with weak thready pulse, **cold clammy mottled skin**, **oliguria** (<0.5 mL/kg/hr), and altered sensorium.',
            '**Distinguishing Signs of Pump Failure (Unlike Hypovolaemic Shock)**: **Elevated Jugular Venous Pressure (JVP)**, **pulmonary oedema** (dyspnoea, basal crepitations, pink frothy sputum), and S₃ gallop rhythm.',
          ],
          investigations: [
            '**12-Lead ECG** (ST-elevation/arrhythmia), **Cardiac Troponin I/T**, **Bedside Echocardiography** (LVEF, wall motion, mechanical defects), **Chest X-ray** (pulmonary oedema/cardiomegaly), **ABG & Serum Lactate**.',
          ],
          managementAndTreatment: [
            '**Immediate ICU Resuscitation**: High-flow O₂ / non-invasive or mechanical ventilation; cautious fluid challenge ONLY if no pulmonary oedema.',
            '**Inotropes & Vasopressors**: **Dobutamine** (improves contractility) + **Noradrenaline** (maintains perfusion pressure, MAP ≥65 mmHg); IV loop diuretics (**Furosemide**) once BP allows for pulmonary oedema.',
            '**Definitive Reperfusion**: Urgent **Primary PCI (coronary angioplasty)** or **CABG** in AMI; **Intra-Aortic Balloon Pump (IABP)** or ECMO for refractory shock; surgical repair of mechanical ruptures.',
          ],
          complications: ['Acute pulmonary oedema, malignant arrhythmias, acute kidney injury, hepatic ischaemia, MODS, and high mortality (40–50%).'],
        },
        {
          label: '(c)',
          title: 'Healing by Primary Intention (First Intention)',
          definition:
            '**Healing by primary intention** is the rapid, clean, orderly union of a **tidy, aseptic, incised wound** whose edges are accurately apposed (by sutures, staples, or adhesive strips) with minimal tissue loss and negligible bacterial contamination.',
          etiology: [
            'Occurs in clean elective **surgical incisions** and tidy accidental incised wounds closed within the golden period (<6 hours).',
          ],
          clinicalFeatures: [
            '**Day 1**: Narrow incision space fills with **fibrin-blood clot**; acute neutrophil influx at margins; basal epithelial cells begin migrating across the thin cleft.',
            '**Day 2–3**: **Epithelial bridge** seals the surface within **24–48 hours** (waterproof barrier against bacteria); macrophages replace neutrophils and clear clot.',
            '**Day 4–7**: **Fibroblasts** proliferate, laying down Type III collagen; minimal neovascularisation (scant granulation tissue); sutures typically removed by Day 5–10.',
            '**Weeks to Months**: Collagen remodels into **Type I collagen** along Langer’s skin tension lines, leaving a **fine, hair-thin, cosmetically acceptable linear scar** with ~80% of normal tensile strength.',
          ],
          managementAndTreatment: [
            'Aseptic surgical technique, gentle tissue handling, strict haemostasis, obliteration of dead space, **tension-free eversion of skin edges**, sterile dressing for 48 hours, and timely suture removal.',
          ],
          complications: ['Wound haematoma/seroma, surgical site infection (converting to secondary intention), wound dehiscence, or hypertrophic scar if closed under tension.'],
        },
        {
          label: '(d)',
          title: 'Trophic Ulcer (Neuropathic / Perforating Ulcer)',
          definition:
            'A **trophic ulcer** is a chronic, deep, **painless, punched-out ulcer** occurring over **weight-bearing pressure points** due to **loss of protective sensory innervation (neuropathy)** combined with repeated mechanical trauma and impaired tissue nutrition.',
          etiology: [
            '**Neurological causes**: **Diabetes mellitus** (commonest), **Leprosy (Hansen’s disease)**, **Tabes dorsalis** (neurosyphilis), **Spina bifida / spinal cord injury**, peripheral nerve trauma (sciatic/tibial nerve), and **Syringomyelia**.',
            '**Sites**: Heel, ball of foot (under 1st and 5th metatarsal heads), tips of toes, and **ischial tuberosity / sacrum** in paraplegic patients (pressure sores).',
          ],
          clinicalFeatures: [
            '**Characteristic Appearance**: Circular, **deep punched-out edges** surrounded by thick hyperkeratotic **callus**; pale unhealthy granulation floor often exposing deeper tendon or bone.',
            '**Keynote**: **Completely PAINLESS** (loss of pain & temperature sensation); adjacent pulses are usually **palpable** (unless concomitant diabetes angiopathy exists).',
          ],
          investigations: [
            'Blood glucose/HbA1c, slit-skin smear (leprosy), VDRL (tabes), neurological exam (10-g monofilament, ankle jerk), **X-ray of foot** (exclude osteomyelitis), and swab culture.',
          ],
          managementAndTreatment: [
            '**1. Treat Underlying Cause**: Glycaemic control (diabetes), MDT (leprosy).',
            '**2. Pressure Off-Loading (Crucial)**: Bed rest, total contact cast, MCR (microcellular rubber) footwear, frequent 2-hourly turning on water/air mattress for bedsores.',
            '**3. Local Wound Care**: Pare away surrounding thick callus, debride slough, moist aseptic dressings, targeted antibiotics for secondary infection, and local flap cover if bone is exposed.',
          ],
          complications: ['Chronic osteomyelitis, septic arthritis, spreading plantar abscess, and amputation.'],
        },
        {
          label: '(e)',
          title: "Marjolin's Ulcer",
          definition:
            "**Marjolin's ulcer** is a well-differentiated **squamous cell carcinoma (epithelioma)** arising secondarily within a **long-standing chronic unstable scar** (especially an old **burn scar**) or chronic non-healing wound/sinus after a latent period of 10–30+ years.",
          etiology: [
            '**Old burn scars** (commonest cause), chronic **venous ulcers**, **chronic osteomyelitis sinuses**, lupus vulgaris scars, radiation dermatitis, and chronic trophic ulcers.',
            'Pathogenesis: Chronic repetitive irritation, poor vascularity, and continuous cellular regeneration in dense scar tissue induce malignant epithelial mutation.',
          ],
          clinicalFeatures: [
            'Previously stable chronic scar/ulcer develops **rapid non-healing breakdown**, **raised everted (rolled-out) edges**, **indurated base**, foul-smelling discharge, and contact bleeding.',
            '**Characteristic Clinical Features**: Relatively **painless** (scar tissue lacks nerve endings), **slow-growing**, and **LATE lymphatic metastasis** because dense scar fibrosis obliterates local lymphatic channels — however, once it invades normal surrounding tissue beyond the scar, spread becomes aggressive.',
          ],
          investigations: [
            '**Multiple-site Wedge Biopsy** (including ulcer edge and base — diagnostic), **X-ray / MRI** of underlying bone to assess cortical invasion, and **USG/FNAC of regional lymph nodes**.',
          ],
          managementAndTreatment: [
            '**Wide Local Excision (WLE)** with a clear **2–3 cm surgical margin** including deep fascia, followed by **Split-Skin Grafting (SSG)** or flap reconstruction.',
            '**Amputation**: Required if underlying bone, joint, or major neurovascular bundle is invaded.',
            '**Regional Lymph Node Dissection**: Performed if nodes are clinically/cytologically positive. *(Radiotherapy is generally ineffective due to avascular scar tissue.)*',
          ],
          complications: ['Deep bone invasion, local recurrence, distant metastasis (once beyond scar barrier), and limb loss.'],
        },
      ],
      conclusion:
        'Each of these five surgical entities carries a classic clinical hallmark — non-indurated scalp lesion in Cock’s tumour, high JVP + pulmonary oedema in cardiogenic shock, rapid linear union in primary intention, painless punched-out callus ulcer in trophic ulcer, and late-metastasising scar SCC in Marjolin’s ulcer.',
    },
  },
  {
    id: 'sur-2020-q4',
    year: 2020,
    examSession: 'May 2020 (Held in October 2020)',
    paperCode: 'P-542',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    section: 'Section B',
    questionNumber: 'Q. 4',
    questionOrder: 4,
    marks: '5 × 4 = 20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Write Indication of the following Homoeopathic Medicine.',
    subQuestions: [
      '(a) Hepar Sulphur and Silicea in Abscess',
      '(b) Acetic Acid in post operative care.',
      '(c) Hypericum in injury',
      '(d) Camphor in shock',
    ],
    keywords: [
      'Hepar Sulphur',
      'Silicea',
      'Acetic Acid',
      'Hypericum',
      'Camphor',
      'Surgical Therapeutics',
    ],
    answer: {
      definition:
        'Homoeopathic surgical therapeutics provides targeted clinical support across four vital surgical situations: **abscess maturation and healing (Hepar sulph & Silicea)**, **post-anaesthetic & post-operative recovery (Acetic acid)**, **nerve-rich trauma (Hypericum)**, and **acute collapse/shock (Camphor)**.',
      managementAndTreatment: [
        {
          heading: 'Clinical Principle',
          paragraphs: [
            'In all surgical emergencies (spreading abscess, deep trauma, haemorrhagic/cardiogenic shock), homoeopathic medicines are integrated safely alongside appropriate surgical drainage, antisepsis, airway support, and IV fluid resuscitation.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Hepar Sulphur and Silicea in Abscess',
          definition:
            '**Hepar sulphuris** and **Silicea** are the two most important complementary remedies governing the **acute suppurative stage** and the **chronic draining/fistulous stage** of an abscess respectively.',
          clinicalFeatures: [
            '**Hepar Sulphuris Calcareum (Acute / Early Suppuration)**:\n   - Abscess is intensely **red, hot, swollen, throbbing**, with **sharp splinter-like/sticking pains**.\n   - **Extreme hypersensitivity to touch and cold drafts** (cannot bear slightest palpation or uncovering).\n   - Chills, shivering, profuse sour sweats, irritable/angry disposition.\n   - *Potency rule*: **High potency (200C)** early to abort pus formation; **low potency (3X–6C)** to hasten pointing/suppuration.',
            '**Silicea Terra (Mature, Indolent, or Chronic Fistulous Abscess)**:\n   - Indicated **after pus has formed or been drained**, when the abscess refuses to heal, leaving **indurated margins**, chronic draining **sinuses/fistulae**, or thin, watery, offensive pus.\n   - **Less acute pain and redness** than Hepar sulph; promotes **expulsion of foreign bodies** (splinters, retained sutures, bone sequestra) and stimulates tissue closure.\n   - Chilly patient with **offensive foot sweat**, sweaty head, timid yet obstinate yielding constitution.',
          ],
          managementAndTreatment: [
            'Sequence clinically: **Belladonna** (hyperaemic pre-pus stage) → **Hepar sulph** (acute painful suppuration) → **Silicea** (chronic draining/indurated stage, closing the cavity). Coordinate with surgical I&D when fluctuation is established.',
          ],
          table: {
            caption: 'Hepar Sulph vs. Silicea in Abscess',
            headers: ['Feature', 'Hepar Sulphuris', 'Silicea Terra'],
            rows: [
              ['**Stage**', 'Acute painful onset of suppuration', 'Mature, slow-healing, chronic sinus/fistula'],
              ['**Pain & Touch**', 'Violent splinter-like throbbing; **intolerant of touch**', 'Dull/mild; less hypersensitive than Hepar'],
              ['**Pus Character**', 'Thick, creamy, sour/cheesy, blood-streaked', 'Thin, watery, ichorous, offensive pus'],
              ['**Mind**', 'Violently irritable, hasty, impulsive', 'Timid, yielding, anxious, lacks stamina'],
            ],
          },
        },
        {
          label: '(b)',
          title: 'Acetic Acid in Post-Operative Care',
          definition:
            '**Aceticum acidum** is a valuable post-operative homoeopathic remedy specifically indicated to **counteract the toxic after-effects of general anaesthetics (chloroform/ether/volatile agents)**, post-operative nausea/vomiting, anaemia, and profound debility.',
          clinicalFeatures: [
            '**Post-Anaesthetic Sickness & Fumes**: Relieves persistent **post-operative nausea, sour belching, violent retching, and burning vomiting** after general anaesthesia; classically antidotes anaesthetic stupor and respiratory depression.',
            '**Haemorrhage & Post-Op Pallor**: Pale, waxy, emaciated face with dark circles under eyes following blood loss or prolonged surgical debility.',
            '**Characteristic Thirst**: **Intense, burning, insatiable thirst** for large quantities of cold water (except in fever stages where thirst may be absent).',
            '**General Prostration**: Extreme faintness, **profuse cold night sweats**, **cannot lie on the back** (dyspnoea relieved by lying on the abdomen), and post-operative oedematous swelling/dropsy.',
          ],
          managementAndTreatment: [
            'Administered in **6C–30C** post-operatively for anaesthetic vomiting, prostration, and secondary anaemia alongside standard post-operative IV fluid/electrolyte monitoring.',
            '**Modalities**: **<** Cold, lying on back, after anaesthesia; **>** Lying on abdomen, warmth.',
          ],
        },
        {
          label: '(c)',
          title: 'Hypericum Perforatum in Injury',
          definition:
            '**Hypericum perforatum** ("The **Arnica of the Nerves**") is the foremost homoeopathic remedy for **mechanical injuries to parts rich in sentient nerves** — fingertips, toes, nail-beds, palms, soles, coccyx, spinal cord, and brain.',
          clinicalFeatures: [
            '**Type of Injuries**: **Crushed, smashed, lacerated, and punctured wounds** (hammered fingers, slammed doors, dental extractions, nail/needle punctures, gunshot/nerve lacerations, **coccyx fall injuries**, and post-amputation **phantom limb / neuroma pain**).',
            '**Characteristic Pain**: **Intolerable, sharp, shooting, lancinating pains** radiating **UPWARD along the course of the injured nerve** — pain is markedly **disproportionate to the visible wound size**.',
            '**Spinal & Head Trauma**: Concussion of brain or spine; extreme sensitiveness of spine to touch; post-injury **prevention of tetanus** (spasms, twitching, lockjaw after puncture wounds).',
          ],
          managementAndTreatment: [
            'Prescribe **30C–200C** internally for acute nerve trauma and lacerated wounds; diluted **Hypericum Q** externally on clean open nerve-rich wounds.',
            '**Modalities**: **<** Cold damp air, fog, slightest touch, motion/jar; **>** Bending head backward, lying quietly.',
          ],
        },
        {
          label: '(d)',
          title: 'Camphora Officinalis in Shock',
          definition:
            '**Camphora** is a premier acute remedy for the **initial state of sudden, profound surgical or traumatic shock and collapse**, characterised by **icy coldness of the entire body** yet a paradoxical **aversion to being covered**.',
          clinicalFeatures: [
            '**Icy Coldness (Keynote)**: Whole body, nose, tongue, breath, and extremities become **icy cold**, pale, bluish/cyanosed, with sunken Hippocratic face and pinched features.',
            '**Paradoxical Modality**: Despite being **icy cold to touch**, the patient **throws off all blankets/covers** and cannot bear warmth on the body (in contrast to Arsenicum or Veratrum).',
            '**Cardiovascular Collapse**: Rapid, **scarcely perceptible thready pulse**, fainting, sudden sinking of vital strength immediately after trauma, burns, surgery, or severe pain.',
            '**Mental & Associated State**: Extreme anguish, cold clammy sweat (or cold dry skin), trembling, weak hoarse voice, and retention of urine.',
          ],
          managementAndTreatment: [
            'Administer **Camphora Q (1–2 drops on sugar)** or **6C/30C** at frequent short intervals during acute emergency resuscitation — strictly alongside **IV crystalloids/blood, oxygen, and surgical haemostasis**.',
            '*Note*: Keep Camphor stored separately from other homoeopathic medicines as it antidotes most vegetable remedies.',
          ],
        },
      ],
      conclusion:
        'Precise stage-based prescribing — Hepar sulph/Silicea for abscess evolution, Acetic acid for anaesthetic recovery, Hypericum for nerve-rich trauma, and Camphora for icy collapse — demonstrates the clinical precision of homoeopathic surgical therapeutics.',
    },
  },
  {
    id: 'sur-2020-q5',
    year: 2020,
    examSession: 'May 2020 (Held in October 2020)',
    paperCode: 'P-542',
    paperLabel: 'Paper I (New Course)',
    examType: 'Main & Supple. Examination',
    section: 'Section B',
    questionNumber: 'Q. 5',
    questionOrder: 5,
    marks: '10 × 2 = 20',
    topicId: 'homoeopathic_therapeutics',
    topicName: 'Homoeopathic Surgical Therapeutics',
    question: 'Compare following therapeutic effect of following medicine :',
    subQuestions: [
      '(a) Arnica & Sulphur in Boil',
      '(b) Carbo-veg & Hamamelis in Hemorrhage',
    ],
    keywords: [
      'Arnica montana',
      'Sulphur',
      'Furunculosis',
      'Carbo vegetabilis',
      'Hamamelis virginiana',
      'Haemorrhage',
    ],
    answer: {
      definition:
        'Comparative homoeopathic surgical therapeutics differentiates closely indicated remedies by **lesion morphology, stage, blood character, constitutional state, and modalities** — here comparing **Arnica vs. Sulphur in Boils (Furunculosis)** and **Carbo veg vs. Hamamelis in Haemorrhage**.',
      managementAndTreatment: [
        {
          heading: 'Clinical Differentiation Principle',
          paragraphs: [
            'In university exams, structured **head-to-head comparison tables** backed by keynote clinical features and modalities fetch maximum marks.',
          ],
        },
      ],
      subAnswers: [
        {
          label: '(a)',
          title: 'Comparison: Arnica Montana vs. Sulphur in Boil (Furuncle)',
          definition:
            'A **boil (furuncle)** is an acute suppurative staphylococcal infection of a hair follicle and its perifollicular tissue. **Arnica** treats **acute crops of small, extraordinarily sore, symmetrical boils**, whereas **Sulphur** cures **chronic, recurrent, unhealthy, deeply suppurating boils** driven by psoric constitutional dyscrasia.',
          clinicalFeatures: [
            '**Arnica Montana**: Classic for **successive crops of small, extremely painful, bruised-sore boils** — one dries up as another appears; patient **fears being touched or approached** because of intense soreness; bruised feeling throughout the body (bed feels too hard); boils often appear **symmetrically** or after physical strain/trauma.',
            '**Sulphur**: Classic for **chronic, recurrent furunculosis** occurring in **crops on unhealthy, dirty-looking, itchy skin** (especially on buttocks, back, axillae, face); boils are large, slow to heal, **itch and burn intensely** (especially at night in warm bed and after washing); offensive purulent discharge; clears the underlying **psoric tendency to recurrence**.',
          ],
          managementAndTreatment: [
            'Use **Arnica 30C/200C** in acute crops of bruised, tender small boils (especially when not maturing well); follow or treat recurrent chronic furunculosis constitutionally with **Sulphur 200C** (check blood sugar to exclude diabetes mellitus in all recurrent boils!).',
          ],
          table: {
            caption: 'Arnica Montana vs. Sulphur in Boils (Furunculosis)',
            headers: ['Point of Comparison', 'Arnica Montana', 'Sulphur'],
            rows: [
              ['**Size & Pattern**', '**Small boils** appearing in **successive crops** (one fades, another erupts), often symmetrical', '**Large, recurrent, unhealthy boils** in periodic crops; slow, sluggish healing'],
              ['**Dominant Sensation**', '**Extreme bruised soreness**; intense **fear of being touched** or bumped', '**Intense burning and voluptuous itching**, worse scratching and warmth of bed'],
              ['**Appearance & Pus**', 'Bluish-red, ecchymotic, tender nodules; often **abort without much pus** or scant bloody pus', 'Reddish, inflamed, unhealthy skin; **thick, yellow, offensive pus**; every scratch suppurates'],
              ['**Constitutional State**', 'Otherwise healthy patient following trauma, exertion, or sepsis; says "I am well"', '**Psoric, lean, stoop-shouldered, hot-blooded** patient; aversion to bathing; burning palms/soles; 11 AM empty stomach'],
              ['**Thermal & Modalities**', '**<** Touch, jar, motion, damp cold.\n**>** Lying down with head low.', '**<** **Warmth of bed, night, bathing/washing**, standing.\n**>** Dry warm weather, open air, uncovering feet.'],
              ['**Clinical Role**', 'Acute painful crop of small sore boils', 'Deep constitutional eradication of **recurrent furunculosis**'],
            ],
          },
        },
        {
          label: '(b)',
          title: 'Comparison: Carbo Vegetabilis vs. Hamamelis Virginiana in Haemorrhage',
          definition:
            'Both **Carbo vegetabilis** and **Hamamelis** are premier remedies for **dark, passive, venous haemorrhage** — **Carbo veg** is indicated when haemorrhage produces **life-threatening vital collapse and air hunger**, while **Hamamelis** specifically addresses **venous congestion, varicosity, and slow passive oozing with bruised soreness**.',
          clinicalFeatures: [
            '**Carbo Vegetabilis (The "Corpse Reviver")**: Indicated in **passive, oozing, dark, non-coagulable venous haemorrhage** from any orifice (epistaxis, GI bleed, post-operative oozing, uterine bleed) accompanied by **profound collapse**: **icy cold breath, cold nose/knees/extremities, bluish pale skin, cold sweat, weak/absent pulse, and intense AIR HUNGER ("wants to be fanned hard")**.',
            '**Hamamelis Virginiana (The "Venous Aconite")**: Acts directly on the **tunica media of veins** causing venous engorgement and **passive, dark, steady venous bleeding** from **haemorrhoids, varicose ulcers, epistaxis, haematuria, or post-operative/traumatic venous oozing**; marked **bruised, sore, hammered feeling** in the affected part and **prostration out of proportion to the amount of blood lost**.',
          ],
          managementAndTreatment: [
            '**Emergency Priority**: Active major haemorrhage ALWAYS requires simultaneous surgical haemostasis (pressure, ligature, cautery, packing) and IV fluid/blood transfusion.',
            'Prescribe **Carbo veg 30C/200C** when collapse, cold breath, and air hunger dominate; prescribe **Hamamelis 30C** (and diluted Q locally on intact bruised varicosities/non-arterial oozing) for dark passive venous bleeding with soreness.',
          ],
          table: {
            caption: 'Carbo Vegetabilis vs. Hamamelis Virginiana in Haemorrhage',
            headers: ['Point of Comparison', 'Carbo Vegetabilis', 'Hamamelis Virginiana'],
            rows: [
              ['**Character of Blood**', '**Dark, fluid, passive oozing**, often thin/non-coagulable, continuous slow seepage', '**Dark, venous, passive steady flow**, clotted or unclotted, slow to stop'],
              ['**Primary Sphere**', 'Capillary/venous oozing in **exhausted, debilitated, or collapsed patients** (epistaxis, GI, gums, post-op)', '**Venous system & varices** — bleeding piles, varicose veins/ulcers, epistaxis, trauma, metrorrhagia'],
              ['**Keynote General State**', '**Extreme vital collapse**: icy cold breath & knees, cyanosis, cold sweat, **intense craving to be fanned rapidly**', '**Marked bruised, battered soreness** of affected parts; **prostration disproportionate to blood lost** (without cold-breath collapse)'],
              ['**Local Sensation**', 'Burning internally with external icy coldness; flatulent abdominal distension', 'Fullness, bursting, **soreness as if beaten** along veins and bleeding site'],
              ['**Modalities**', '**<** Warm damp room, evening, loss of vital fluids.\n**>** **Cool air, fanning**, belching.', '**<** Warm moist air, touch, pressure, jar.\n**>** Rest, quiet, open air.'],
            ],
          },
        },
      ],
      conclusion:
        'Accurate differentiation between **Arnica** (acute bruised crops) and **Sulphur** (chronic psoric recurrent boils), and between **Carbo veg** (venous bleed + air-hunger collapse) and **Hamamelis** (passive venous oozing + bruised soreness), is fundamental to clinical homoeopathic surgery.',
    },
  },
];
