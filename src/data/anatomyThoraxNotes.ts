import type { StudyNote } from '../types/academy';

export const THORAX_ANATOMY_NOTE_ID = 'note_an_thorax_complete';

export type ThoraxDiagramId = 'mediastinum-sagittal' | 'lung-roots' | 'heart-blood-flow';

export type ThoraxContentBlock =
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'ordered'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'flow'; steps: string[] }
  | {
      type: 'callout';
      variant: 'mnemonic' | 'high-yield' | 'clinical';
      entries: Array<{ title: string; body: string }>;
    }
  | {
      type: 'diagram';
      diagramId: ThoraxDiagramId;
      ariaLabel: string;
      caption: string;
    };

export interface ThoraxNoteSection {
  id: string;
  navLabel: string;
  heading: string;
  blocks: ThoraxContentBlock[];
}

export const THORAX_ANATOMY_HEADER = {
  breadcrumb: 'AYUSH Universe / Notes / BHMS Anatomy',
  title: 'Thorax: Detailed Notes',
  subtitle: 'BHMS 1st Professional Anatomy | AIAPGET Homoeopathy | Exam-oriented',
  howToUse:
    'Yellow boxes are mnemonics, green boxes are high-yield exam points, red boxes are clinical correlations. Read the quick revision table (section 17) the night before an exam.',
  footerNote:
    'AYUSH Universe. These notes are for study. Left lung segments (8) and the heart surface marking points were cross-checked against Kenhub and Radiopaedia; all other details should still be verified against your prescribed textbook before exams.',
};

export const THORAX_ANATOMY_SECTIONS: ThoraxNoteSection[] = [
  {
    id: 'wall',
    navLabel: '1 Thoracic wall',
    heading: '1. Thoracic wall',
    blocks: [
      { type: 'subheading', text: 'Boundaries and skeleton' },
      {
        type: 'bullets',
        items: [
          '**Inlet:** T1 vertebra, 1st ribs, upper border of manubrium. **Outlet:** T12, 12th ribs, costal margins, xiphisternal joint.',
          '**Sternum:** manubrium, body, xiphoid process. Jugular notch is at the T2/T3 level, sternal angle at T4/T5, xiphisternal joint at T9.',
          '**Ribs (12 pairs):** true 1-7, false 8-10, floating 11-12. Typical ribs 3-9 have head, neck, tubercle, angle and shaft with a costal groove. Atypical ribs: 1, 2, 10, 11, 12.',
          '**1st rib:** shortest, broadest, flattest. Scalene tubercle for scalenus anterior, with the subclavian vein in front of it and subclavian artery behind it.',
        ],
      },
      { type: 'subheading', text: 'Intercostal space' },
      {
        type: 'bullets',
        items: [
          'Muscles: external, internal and innermost intercostals. The neurovascular bundle runs between the internal and innermost layers.',
          'Nerves: T1-T11 intercostal nerves; T12 is the subcostal nerve.',
          'Arteries: posterior intercostals from the thoracic aorta (3rd-11th spaces) and anterior intercostals from the internal thoracic artery (a branch of the subclavian). The internal thoracic divides into the superior epigastric and musculophrenic arteries.',
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: VAN',
            body: 'In the costal groove, from top to bottom: **V**ein, **A**rtery, **N**erve. Insert needles just above the lower rib, along its upper border, so the bundle is avoided.',
          },
        ],
      },
      { type: 'subheading', text: "Thoracic inlet: contents and Sibson's fascia" },
      {
        type: 'bullets',
        items: [
          '**Contents:** trachea, oesophagus, thoracic duct, brachiocephalic trunk, left common carotid and left subclavian arteries, brachiocephalic veins, vagus and phrenic nerves, recurrent laryngeal nerves, sympathetic trunks and the apices of both lungs with the cervical pleura.',
          "**Sibson's fascia (suprapleural membrane):** a fascial dome over the cervical pleura, attached to the inner border of the 1st rib and the transverse process of C7. It resists changes of pressure at the lung apex.",
          'The **stellate ganglion** (fused inferior cervical and first thoracic ganglia) lies at the neck of the 1st rib behind the subclavian artery.',
        ],
      },
      { type: 'subheading', text: 'Sternal angle (Angle of Louis)' },
      {
        type: 'paragraph',
        text: 'Junction of manubrium and body, at the **T4/T5 disc**, opposite the **2nd costal cartilage**.',
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: ABCD',
            body: '**A**rch of aorta (begins and ends here) | **B**ifurcation of trachea (carina) | **C**ostal cartilage, 2nd | **D**isc T4/T5, which is also the plane dividing the superior and inferior mediastinum. The thoracic duct crossing and the azygos arch are at about the same level.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Flail chest (multiple adjacent rib fractures, paradoxical movement). Cervical rib can compress the lower trunk of the brachial plexus and the subclavian artery. In coarctation of the aorta, enlarged intercostal arteries erode the lower rib borders (rib notching).',
          },
        ],
      },
    ],
  },
  {
    id: 'joints',
    navLabel: '2 Vertebrae and joints',
    heading: '2. Thoracic vertebrae, joints and breathing',
    blocks: [
      { type: 'subheading', text: 'Thoracic vertebrae' },
      {
        type: 'bullets',
        items: [
          '**Typical (T2-T8):** heart-shaped body with superior and inferior costal demifacets, small circular vertebral foramen, long spinous process sloping downward, costal facets on the transverse processes (T1-T10), and articular facets in the coronal plane (allowing rotation).',
          '**Atypical:** T1 (a full facet above, demifacet below), T9 (only an upper demifacet), T10 (one full facet), T11 and T12 (one full facet, no transverse facet; T12 resembles a lumbar vertebra).',
        ],
      },
      { type: 'subheading', text: 'Joints of the thoracic cage' },
      {
        type: 'table',
        headers: ['Joint', 'Type'],
        rows: [
          ['Costovertebral, costotransverse (T1-T10)', 'Synovial, plane'],
          [
            'Manubriosternal (sternal angle), xiphisternal',
            'Secondary cartilaginous (symphysis); the manubriosternal joint may ossify with age',
          ],
          ['Costochondral', 'Primary cartilaginous, immobile'],
          ['1st sternocostal', 'Primary cartilaginous (synchondrosis)'],
          ['2nd-7th sternocostal, interchondral 6-9', 'Synovial'],
        ],
      },
      { type: 'subheading', text: 'Mechanics of breathing' },
      {
        type: 'bullets',
        items: [
          '**Pump-handle movement** (upper ribs 1-6): raises the sternum and increases the **anteroposterior** diameter.',
          '**Bucket-handle movement** (lower ribs 7-10): increases the **transverse** diameter.',
          'Diaphragm descent increases the **vertical** diameter.',
          'Quiet inspiration: diaphragm and external intercostals. Forced inspiration adds sternocleidomastoid, scalenes, pectorals and serratus anterior. Quiet expiration is passive (elastic recoil); forced expiration uses abdominal muscles and internal intercostals.',
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: Pump and Bucket',
            body: '**P**ump handle = **P**ost-to-ant (AP) diameter. **B**ucket handle = **B**readth (transverse) diameter.',
          },
        ],
      },
    ],
  },
  {
    id: 'diaphragm',
    navLabel: '3 Diaphragm',
    heading: '3. Diaphragm',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Origin:** sternal (xiphoid), costal (lower 6 ribs) and vertebral parts. Right crus arises from L1-L3, left crus from L1-L2.',
          '**Insertion:** central tendon. **Nerve supply:** motor from the phrenic nerve only (C3, C4, C5); sensory centrally from phrenic, peripherally from lower intercostals.',
        ],
      },
      {
        type: 'table',
        headers: ['Level', 'Opening', 'Contents'],
        rows: [
          ['T8', 'Caval (in central tendon)', 'IVC, branches of right phrenic nerve'],
          [
            'T10',
            'Oesophageal (right crus fibres)',
            'Oesophagus, anterior and posterior vagal trunks, oesophageal branches of left gastric vessels',
          ],
          ['T12', 'Aortic (behind median arcuate ligament)', 'Aorta, thoracic duct, azygos vein'],
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: "I 8 10 Eggs At 12"',
            body: '**I**VC = T8, **Eggs** = oesophagus = T10, **A**orta at T12. Aortic opening carries **A-T-A**: Aorta, Thoracic duct, Azygos.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'high-yield',
        entries: [
          {
            title: 'High-yield',
            body: '"C3, 4, 5 keeps the diaphragm alive." The sympathetic trunk passes behind the medial arcuate ligament and the splanchnic nerves pierce the crura. Referred pain from diaphragmatic irritation appears at the shoulder tip (C3-C5 dermatomes).',
          },
        ],
      },
    ],
  },
  {
    id: 'mediastinum',
    navLabel: '4 Mediastinum',
    heading: '4. Mediastinum',
    blocks: [
      {
        type: 'paragraph',
        text: 'The region between the two pleural sacs. A plane from the sternal angle to the T4/T5 disc divides it into **superior** and **inferior** parts. The inferior part is subdivided by the pericardium into anterior, middle and posterior parts.',
      },
      {
        type: 'diagram',
        diagramId: 'mediastinum-sagittal',
        ariaLabel: 'Sagittal diagram of mediastinum divisions',
        caption: 'Schematic sagittal view: divisions of the mediastinum (front on the left)',
      },
      {
        type: 'table',
        headers: ['Part', 'Contents'],
        rows: [
          [
            'Superior',
            'Thymus, brachiocephalic veins, SVC, arch of aorta with its 3 branches, trachea, oesophagus, thoracic duct, vagus, phrenic and left recurrent laryngeal nerves',
          ],
          ['Anterior', 'Fat, lymph nodes, thymic remnants, sternopericardial ligaments'],
          [
            'Middle',
            'Heart, pericardium, roots of great vessels, phrenic nerves, bifurcation of trachea, lymph nodes',
          ],
          [
            'Posterior',
            'Oesophagus, descending aorta, thoracic duct, azygos system, vagus, sympathetic trunks, splanchnic nerves',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: DATES (posterior mediastinum)',
            body: '**D**escending aorta | **A**zygos vein | **T**horacic duct | **E**sophagus | **S**ympathetic trunk',
          },
        ],
      },
      { type: 'subheading', text: 'Thymus' },
      {
        type: 'bullets',
        items: [
          'Lies in the superior and anterior mediastinum. Two lobes; derived from the 3rd pharyngeal pouch.',
          'Maximum size in childhood; involutes after puberty and is replaced by fat. Site of T-lymphocyte maturation.',
          'Blood supply: inferior thyroid and internal thoracic arteries.',
        ],
      },
    ],
  },
  {
    id: 'pleura',
    navLabel: '5 Pleura',
    heading: '5. Pleura',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Parietal pleura:** costal, diaphragmatic, mediastinal and cervical (cupola, rises about 2.5 cm above the medial third of the clavicle). **Visceral pleura:** adherent to the lung.',
          '**Recesses:** costodiaphragmatic (the lowest, where fluid collects first) and costomediastinal.',
          '**Nerve supply:** parietal pleura is pain-sensitive (intercostal and phrenic nerves). Visceral pleura is pain-insensitive (autonomic).',
          '**Lines of pleural reflection:** sternal (behind the sternum, both sides converge near the sternal angle; the left deviates at the 4th costal cartilage because of the cardiac notch), costal and vertebral.',
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: surface marking by ribs',
            body: '**Lung 6-8-10** and **Pleura 8-10-12** at the midclavicular, midaxillary and paravertebral lines. The pleura is always about 2 ribs lower than the lung.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Pleural effusion is tapped (thoracocentesis) in the 6th-8th intercostal space at the midaxillary line, above the rib. Pneumothorax is air in the pleural cavity; a tension pneumothorax is a surgical emergency.',
          },
        ],
      },
    ],
  },
  {
    id: 'lungs',
    navLabel: '6 Lungs and airway',
    heading: '6. Lungs and airway',
    blocks: [
      { type: 'subheading', text: 'Trachea and bronchi' },
      {
        type: 'flow',
        steps: [
          'Larynx (C6)',
          'Trachea: 10-12 cm, 16-20 C-shaped rings',
          'Carina (T4/T5)',
          'Principal bronchi',
          'Lobar',
          'Segmental',
          'Terminal bronchioles',
        ],
      },
      {
        type: 'bullets',
        items: [
          'Right principal bronchus: about 2.5 cm, wider, shorter and more vertical. It gives off the eparterial (upper lobe) branch before entering the hilum. Left principal bronchus: about 5 cm, narrower and more horizontal.',
          'Trachealis muscle closes the gap of the C-shaped rings posteriorly.',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Inhaled foreign bodies usually enter the right bronchus, most often the right lower lobe.',
          },
        ],
      },
      { type: 'subheading', text: 'Right vs left lung' },
      {
        type: 'table',
        headers: ['', 'Right', 'Left'],
        rows: [
          ['Lobes', '3: upper, middle, lower', '2: upper, lower'],
          ['Fissures', 'Oblique and horizontal', 'Oblique only'],
          ['Features', 'Wider, shorter, heavier', 'Cardiac notch, lingula'],
          [
            'Bronchopulmonary segments',
            '10',
            '8 (some texts say 9-10 when fused segments are counted separately)',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Each lung has an apex, base, costal, medial and diaphragmatic surfaces, and anterior, posterior and inferior borders. A **bronchopulmonary segment** is a pyramid-shaped unit with its apex at the hilum, supplied by a segmental bronchus and a branch of the pulmonary artery; veins run in the intersegmental planes. It is the surgically removable unit.',
      },
      {
        type: 'table',
        headers: ['Lobe', 'Right segments', 'Left segments'],
        rows: [
          [
            'Upper',
            'Apical, posterior, anterior',
            'Apicoposterior (apical + posterior fused), anterior, superior lingular, inferior lingular',
          ],
          ['Middle', 'Lateral, medial', 'None (lingula is part of the upper lobe)'],
          [
            'Lower',
            'Superior (apical), medial basal, anterior basal, lateral basal, posterior basal',
            'Superior, anteromedial basal (medial + anterior fused), lateral basal, posterior basal',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: right lung segments in order',
            body: '"**A PALM Seed Makes Another Little Palm**": Apical, Posterior, Anterior (upper) | Lateral, Medial (middle) | Superior, Medial basal, Anterior basal, Lateral basal, Posterior basal (lower).',
          },
        ],
      },
      { type: 'subheading', text: 'Root of the lung' },
      {
        type: 'diagram',
        diagramId: 'lung-roots',
        ariaLabel: 'Arrangement of structures in the right and left lung roots from above downward',
        caption: 'From above downward: Right = B, A, V. Left = A, B, V.',
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: VAB and ABV',
            body: 'Front to back on both sides: **V-A-B** (Vein, Artery, Bronchus). From above downward: **Right = BAV**, **Left = ABV** (think "alcohol by volume" for left). The phrenic nerve lies in front of the root and the vagus behind it.',
          },
        ],
      },
      { type: 'subheading', text: 'Blood supply and lymph' },
      {
        type: 'bullets',
        items: [
          'Pulmonary arteries carry deoxygenated blood to the alveoli. **Bronchial arteries** (from the descending aorta) nourish the lung tissue.',
          'Lymph: superficial (subpleural) and deep plexuses drain to pulmonary, then bronchopulmonary (hilar) nodes, then tracheobronchial nodes, then the bronchomediastinal trunk.',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: "Apical lung tumour (Pancoast) can involve the C8-T1 roots and sympathetic chain, causing Horner's syndrome and hand weakness.",
          },
        ],
      },
    ],
  },
  {
    id: 'histo',
    navLabel: '7 Histology',
    heading: '7. Histology of the respiratory tract',
    blocks: [
      {
        type: 'table',
        headers: ['Part', 'Key features'],
        rows: [
          [
            'Trachea',
            'Pseudostratified ciliated columnar epithelium with goblet cells, seromucous glands in the submucosa, C-shaped hyaline cartilage, trachealis muscle, adventitia',
          ],
          [
            'Bronchus',
            'Cartilage in plates (not rings); smooth muscle lies between the mucosa and the cartilage',
          ],
          [
            'Bronchiole',
            'No cartilage and no glands; ciliated simple columnar to cuboidal epithelium; prominent smooth muscle; Clara (club) cells',
          ],
          ['Respiratory zone', 'Respiratory bronchiole, alveolar duct, alveolar sac, alveolus'],
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Type I pneumocytes:** thin, cover about 95% of the alveolar surface, and are the site of gas exchange.',
          '**Type II pneumocytes:** secrete surfactant and can divide to replace type I cells.',
          '**Alveolar macrophages** (dust cells) engulf particles; "heart failure cells" are macrophages carrying haemosiderin.',
          '**Blood-air barrier:** type I cell, fused basal laminae, capillary endothelium.',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Premature infants lack surfactant, so alveoli collapse: respiratory distress syndrome (hyaline membrane disease).',
          },
        ],
      },
    ],
  },
  {
    id: 'heart',
    navLabel: '8 Heart',
    heading: '8. Heart and pericardium',
    blocks: [
      { type: 'subheading', text: 'Blood flow' },
      {
        type: 'diagram',
        diagramId: 'heart-blood-flow',
        ariaLabel: 'Schematic of blood flow through the heart',
        caption:
          'Blue = deoxygenated, red = oxygenated. Right side of the heart is on the left of the picture.',
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: "Try Pulling My Aorta"',
            body: 'Order of valves along the flow: **T**ricuspid, **P**ulmonary, **M**itral, **A**ortic. **LAB RAT:** Left Atrium = Bicuspid (mitral), Right Atrium = Tricuspid.',
          },
        ],
      },
      { type: 'subheading', text: 'Surfaces, borders and surface marking' },
      {
        type: 'table',
        headers: ['Feature', 'Formed by'],
        rows: [
          ['Sternocostal (anterior) surface', 'Mainly right ventricle'],
          ['Diaphragmatic (inferior) surface', 'Left ventricle (left two-thirds) and right ventricle'],
          ['Base (posterior surface)', 'Mainly left atrium'],
          ['Right border', 'Right atrium (and SVC above)'],
          ['Left border', 'Left ventricle and left auricle'],
          ['Inferior border', 'Right ventricle, with the apex formed by left ventricle'],
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Surface marking points:** (1) 2nd left costal cartilage, (2) 3rd right costal cartilage, (3) 6th right costal cartilage, (4) apex in the 5th left intercostal space, about 9 cm from the midline (midclavicular line). Joining them draws the heart outline; points 1-2 give the upper border.',
          'Apex beat is felt at the 5th left intercostal space in the midclavicular line.',
        ],
      },
      { type: 'subheading', text: 'Chambers' },
      {
        type: 'table',
        headers: ['Chamber', 'Key features'],
        rows: [
          [
            'Right atrium',
            "Smooth part (sinus venarum) and rough part (pectinate muscles), separated by the **crista terminalis**. Fossa ovalis on the interatrial septum. Openings of SVC, IVC (with Eustachian valve) and coronary sinus (with Thebesian valve). SA node near the SVC opening; AV node in Koch's triangle.",
          ],
          [
            'Right ventricle',
            'Trabeculae carneae, 3 papillary muscles (anterior, posterior, septal), **moderator band** carrying the right bundle branch. Supraventricular crest separates the inflow from the smooth outflow (infundibulum).',
          ],
          ['Left atrium', '4 pulmonary veins open into it. Mostly smooth walled; forms most of the base.'],
          [
            'Left ventricle',
            'Thickest wall (3x the right). 2 papillary muscles (anterior, posterior). Smooth outflow = aortic vestibule.',
          ],
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Interventricular septum:** mostly muscular; the small **membranous part** is the commonest site of ventricular septal defect.',
          '**Valves:** tricuspid (3 cusps), mitral (2 cusps), aortic and pulmonary (3 semilunar cusps each). Chordae tendineae and papillary muscles prevent eversion of AV valves.',
        ],
      },
      { type: 'subheading', text: 'Conducting system' },
      {
        type: 'flow',
        steps: [
          'SA node',
          'Atrial muscle, internodal pathways',
          'AV node',
          'Bundle of His',
          'Right and left bundle branches',
          'Purkinje fibres',
        ],
      },
      { type: 'subheading', text: 'Coronary circulation' },
      {
        type: 'flow',
        steps: [
          'Ascending aorta',
          '**RCA** (right aortic sinus)',
          'SA nodal (about 60%), right marginal, AV nodal, posterior interventricular',
        ],
      },
      {
        type: 'flow',
        steps: [
          'Ascending aorta',
          '**LCA** (left posterior aortic sinus)',
          'LAD (anterior interventricular) and circumflex',
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Dominance** is decided by which artery gives the posterior interventricular branch: right dominant in about 70%.',
          '**Veins:** great cardiac (with LAD), middle cardiac (with posterior IV artery) and small cardiac (with right marginal) all drain into the **coronary sinus**, which opens into the right atrium. Anterior cardiac veins and venae cordis minimae (Thebesian) open directly into the chambers.',
        ],
      },
      {
        type: 'callout',
        variant: 'high-yield',
        entries: [
          {
            title: 'High-yield',
            body: 'LAD supplies the anterior two-thirds of the interventricular septum and the anterior LV wall, and is the commonest site of infarction ("widow maker"). Heart nerve supply: sympathetic (T1-T4/5) accelerates and carries pain; vagus slows.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: "Angina pain is referred to the medial left arm and chest (T1-T4 segments). Auscultation areas: **A**ortic (2nd right space), **P**ulmonary (2nd left space), **E**rb's point (3rd left), **T**ricuspid (lower left sternal border), **M**itral (apex). Mnemonic: *All People Enjoy Time Magazine*.",
          },
        ],
      },
      { type: 'subheading', text: 'Pericardium' },
      {
        type: 'bullets',
        items: [
          '**Fibrous pericardium** (outer, tough) and **serous pericardium** (parietal and visceral layers; the visceral layer is the epicardium). Nerve supply: phrenic nerve.',
          '**Transverse sinus:** between the arterial end (aorta, pulmonary trunk) and the venous end of the heart; surgeons clamp the aorta here. **Oblique sinus:** behind the left atrium.',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Cardiac tamponade: fluid or blood in the pericardial cavity compresses the heart. Pericardiocentesis is done at the left 5th/6th intercostal space near the sternum or the xiphisternal angle.',
          },
        ],
      },
    ],
  },
  {
    id: 'fetal',
    navLabel: '9 Fetal circulation',
    heading: '9. Fetal circulation',
    blocks: [
      {
        type: 'flow',
        steps: [
          'Placenta',
          'Umbilical vein (oxygenated)',
          'Ductus venosus',
          'IVC',
          'Right atrium',
          'Foramen ovale',
          'Left atrium',
          'Left ventricle',
          'Aorta',
        ],
      },
      {
        type: 'flow',
        steps: [
          'SVC blood',
          'Right atrium',
          'Right ventricle',
          'Pulmonary trunk',
          'Ductus arteriosus',
          'Aorta',
          '2 umbilical arteries (from internal iliac)',
          'Placenta',
        ],
      },
      {
        type: 'table',
        headers: ['Fetal structure', 'Adult remnant'],
        rows: [
          ['Umbilical vein', 'Ligamentum teres hepatis (round ligament of liver)'],
          ['Ductus venosus', 'Ligamentum venosum'],
          ['Foramen ovale', 'Fossa ovalis'],
          ['Ductus arteriosus', 'Ligamentum arteriosum'],
          [
            'Umbilical arteries',
            'Medial umbilical ligaments (distal parts); proximal parts become superior vesical arteries',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: shunts',
            body: 'Three shunts: **V-O-A** = Ductus **V**enosus (liver bypass), Foramen **O**vale (lung bypass, atria), Ductus **A**rteriosus (lung bypass, great vessels).',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Patent ductus arteriosus, atrial septal defect (patent foramen ovale) and ventricular septal defect are among the commonest congenital heart anomalies.',
          },
        ],
      },
    ],
  },
  {
    id: 'vessels',
    navLabel: '10 Great vessels',
    heading: '10. Great vessels',
    blocks: [
      { type: 'subheading', text: 'Aorta' },
      {
        type: 'bullets',
        items: [
          '**Ascending aorta** (about 5 cm) gives the two coronary arteries from its sinuses. **Arch** begins and ends at the sternal angle level, arching over the left lung root. **Ligamentum arteriosum** connects the arch to the left pulmonary artery.',
          '**Descending thoracic aorta** branches: posterior intercostals (9 pairs), subcostal, bronchial, oesophageal, pericardial, mediastinal and superior phrenic.',
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: branches of the arch (right to left)',
            body: '**B-L-S**: **B**rachiocephalic trunk, **L**eft common carotid, **L**eft **S**ubclavian.',
          },
        ],
      },
      { type: 'subheading', text: 'Veins' },
      {
        type: 'bullets',
        items: [
          '**Brachiocephalic veins:** formed by the internal jugular and subclavian veins behind the sternoclavicular joint. The left is longer and crosses to the right.',
          '**SVC:** about 7 cm, formed behind the 1st right costal cartilage, ends in the right atrium at the 3rd costal cartilage. It has no valves; the azygos vein joins it from behind.',
          '**Azygos system:** azygos (right side), hemiazygos (left lower 4 intercostal veins, crosses to azygos at T8/T9) and accessory hemiazygos (left 4th-8th). The azygos arches over the right lung root at T4. It forms a valveless collateral channel between the SVC and IVC.',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'SVC obstruction (for example by a mediastinal tumour) dilates the azygos system and causes facial swelling and distended neck veins.',
          },
        ],
      },
    ],
  },
  {
    id: 'duct',
    navLabel: '11 Thoracic duct',
    heading: '11. Thoracic duct',
    blocks: [
      {
        type: 'flow',
        steps: [
          'Cisterna chyli (L1/L2)',
          'Aortic opening (T12)',
          'Posterior mediastinum, between aorta and azygos',
          'Crosses right to left at about T5',
          'Left venous angle: left subclavian + left internal jugular',
        ],
      },
      {
        type: 'bullets',
        items: [
          'Length about 38-45 cm. It receives the left jugular, left subclavian and left bronchomediastinal trunks near its end.',
          'The **right lymphatic duct** drains the right upper limb, right side of head and neck, and right thorax into the right venous angle.',
        ],
      },
      {
        type: 'callout',
        variant: 'high-yield',
        entries: [
          {
            title: 'High-yield (AIAPGET favourite)',
            body: 'The thoracic duct drains the whole body **except** the right upper quadrant: right upper limb, right side of head and neck, right side of thorax. In "all EXCEPT" questions, the answer is usually the **right upper limb**.',
          },
        ],
      },
    ],
  },
  {
    id: 'oes',
    navLabel: '12 Oesophagus',
    heading: '12. Oesophagus',
    blocks: [
      {
        type: 'paragraph',
        text: 'About 25 cm long; starts at the cricoid (C6), pierces the diaphragm at T10 and ends at the cardia (T11).',
      },
      {
        type: 'table',
        headers: ['Constriction', 'Cause', 'Distance from incisors'],
        rows: [
          ['1', 'Cricoid cartilage (cricopharyngeus)', '15 cm'],
          ['2', 'Aortic arch', '22.5 cm'],
          ['3', 'Left principal bronchus', '27.5 cm'],
          ['4', 'Diaphragm', '40 cm'],
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: "CABD"',
            body: '**C**ricoid, **A**ortic arch, **B**ronchus, **D**iaphragm.',
          },
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Arteries:** inferior thyroid (upper), oesophageal branches of the aorta (middle), left gastric (lower).',
          '**Relations:** in front are the trachea, left bronchus and left atrium (an enlarged left atrium can cause dysphagia).',
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'The lower oesophagus is a porto-systemic anastomosis: oesophageal veins (to the azygos, systemic) meet the left gastric vein (portal). In portal hypertension this dilates as oesophageal varices.',
          },
        ],
      },
    ],
  },
  {
    id: 'nerves',
    navLabel: '13 Nerves',
    heading: '13. Thoracic nerves',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Phrenic (C3-C5):** motor to the diaphragm; sensory to the pericardium, mediastinal pleura and diaphragmatic pleura. Passes in front of the lung root. The right phrenic goes through the caval opening; the left pierces the muscle.',
          '**Vagus:** passes behind the lung root and forms the pulmonary and oesophageal plexuses. The right recurrent laryngeal nerve hooks under the **right subclavian artery**; the left hooks under the **aortic arch** beside the ligamentum arteriosum.',
          '**Sympathetic trunk:** 11-12 thoracic ganglia lie on the heads of the ribs.',
        ],
      },
      {
        type: 'callout',
        variant: 'mnemonic',
        entries: [
          {
            title: 'Mnemonic: splanchnic nerves',
            body: '**Greater T5-T9**, **Lesser T10-T11**, **Least T12**.',
          },
          {
            title: 'Mnemonic: vagal trunks',
            body: '**LARP**: Left vagus becomes the Anterior trunk, Right vagus becomes the Posterior trunk.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: 'Aneurysm of the aortic arch can stretch the left recurrent laryngeal nerve, causing hoarseness of voice.',
          },
        ],
      },
    ],
  },
  {
    id: 'breast',
    navLabel: '14 Breast',
    heading: '14. Breast',
    blocks: [
      {
        type: 'bullets',
        items: [
          '**Position:** in the superficial fascia of the anterior chest wall, from the 2nd to the 6th rib and from the sternal edge to the midaxillary line. Rests on the pectoral fascia over pectoralis major and serratus anterior, separated by the retromammary space. The **axillary tail (of Spence)** extends into the axilla.',
          "**Structure:** 15-20 lobes, each drained by a lactiferous duct opening at the nipple, with a dilated lactiferous sinus beneath the areola. **Cooper's (suspensory) ligaments** bind the gland to the skin. Montgomery glands lie on the areola.",
          '**Nipple:** in the 4th intercostal space in males and in young nulliparous women.',
          '**Arteries:** internal thoracic (perforating branches, medial part), lateral thoracic and thoracoacromial (from the axillary artery), and posterior intercostals.',
          '**Nerves:** 4th-6th intercostal nerves.',
        ],
      },
      {
        type: 'table',
        headers: ['Lymph drainage', 'Share'],
        rows: [
          ['Axillary nodes (mainly the anterior or pectoral group first)', 'About 75%'],
          ['Parasternal (internal thoracic) nodes, from the medial part', 'About 20%'],
          ['Posterior intercostal nodes, opposite breast and abdominal route', 'Remainder'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Axillary node groups: anterior (pectoral), posterior (subscapular), lateral (humeral), central and apical (infraclavicular).',
      },
      {
        type: 'callout',
        variant: 'clinical',
        entries: [
          {
            title: 'Clinical correlation',
            body: "Carcinoma of the breast: obstruction of cutaneous lymphatics gives **peau d'orange**; involvement of Cooper's ligaments causes skin dimpling; shortening of lactiferous ducts retracts the nipple.",
          },
        ],
      },
    ],
  },
  {
    id: 'surface',
    navLabel: '15 Surface anatomy',
    heading: '15. Surface anatomy and valve projections',
    blocks: [
      {
        type: 'table',
        headers: ['Landmark', 'Level or position'],
        rows: [
          ['Jugular notch', 'T2/T3'],
          ['Sternal angle', 'T4/T5, 2nd costal cartilage'],
          ['Xiphisternal joint', 'T9'],
          ['Root of spine of scapula; inferior angle of scapula', 'T3 spine; T7 spine (7th rib)'],
          ['Apex of lung and cervical pleura', 'About 2.5-3 cm above the medial third of the clavicle'],
          ['Trachea', 'C6 to T4/T5 (carina)'],
          [
            'Arch of aorta',
            'Begins at the right 2nd costal cartilage, ends at the left 2nd costal cartilage level; top is midway between jugular notch and sternal angle',
          ],
          [
            'Heart: upper border',
            'Lower border of left 2nd costal cartilage to upper border of right 3rd costal cartilage',
          ],
          [
            'Heart: right border',
            'Right 3rd to right 6th costal cartilage, convex to the right (right atrium)',
          ],
          ['Heart: inferior border', 'Right 6th costal cartilage to the apex (right ventricle)'],
          [
            'Heart: left border / apex',
            'Left 2nd costal cartilage to the apex in the 5th left space, midclavicular line (about 9 cm from midline)',
          ],
        ],
      },
      { type: 'subheading', text: 'Valves: projection versus auscultation' },
      {
        type: 'table',
        headers: ['Valve', 'Surface projection', 'Best heard at'],
        rows: [
          ['Aortic', 'Behind the left half of the sternum, 3rd space', '2nd right space, parasternal'],
          ['Pulmonary', 'Left 3rd costal cartilage at the sternal edge', '2nd left space, parasternal'],
          [
            'Mitral',
            'Behind the left half of the sternum at the 4th costal cartilage',
            'Apex (5th left space, midclavicular line)',
          ],
          ['Tricuspid', 'Behind the sternum, around the 4th space', 'Lower left sternal border'],
        ],
      },
      {
        type: 'callout',
        variant: 'high-yield',
        entries: [
          {
            title: 'High-yield',
            body: 'Valves are heard away from where they lie because sound travels with the blood flow, so exam questions often ask the difference between **projection** and **auscultation** sites.',
          },
        ],
      },
    ],
  },
  {
    id: 'viva',
    navLabel: '16 Viva questions',
    heading: '16. Likely short-answer and viva questions',
    blocks: [
      {
        type: 'ordered',
        items: [
          'What is the sternal angle and what lies at its level?',
          'Name the openings of the diaphragm with their vertebral levels.',
          'Describe the divisions and contents of the mediastinum.',
          'Differences between the right and left lung.',
          'What is a bronchopulmonary segment? Why is it clinically important?',
          'Describe the arrangement of structures in the root of the lung.',
          'Describe the internal features of the right atrium and right ventricle.',
          'Describe the coronary arteries and the venous drainage of the heart.',
          'Describe the course and tributaries of the thoracic duct. What does it not drain?',
          'Name the constrictions of the oesophagus. What is the clinical significance of its lower end?',
          'Describe fetal circulation and the adult remnants.',
          'Compare pump-handle and bucket-handle movements.',
          'Describe the breast: position, blood supply and lymphatic drainage.',
          'Differentiate the surface projection from the auscultation site of each heart valve.',
        ],
      },
    ],
  },
  {
    id: 'rev',
    navLabel: '17 Revision',
    heading: '17. Quick revision table',
    blocks: [
      {
        type: 'table',
        headers: ['Topic', 'Remember'],
        rows: [
          ['Costal groove', 'VAN: Vein, Artery, Nerve (top to bottom)'],
          ['Sternal angle', 'ABCD: Arch of aorta, Bifurcation of trachea, 2nd Costal cartilage, Disc T4/T5'],
          ['Diaphragm openings', 'I 8 10 Eggs At 12: IVC T8, oesophagus T10, aorta T12'],
          ['Phrenic nerve', 'C3, C4, C5'],
          ['Posterior mediastinum', 'DATES'],
          ['Surface marking', 'Lung 6-8-10; pleura 8-10-12'],
          ['Lung root', 'Front to back VAB; right BAV, left ABV from above'],
          ['Valves in order', 'Try Pulling My Aorta; LAB RAT'],
          ['Auscultation', 'All People Enjoy Time Magazine'],
          ['Fetal shunts', 'V-O-A: ductus venosus, foramen ovale, ductus arteriosus'],
          ['Arch of aorta', 'B-L-S'],
          ['Thoracic duct', 'Cisterna chyli L1/L2 to left venous angle; misses the right upper quadrant'],
          ['Oesophagus', 'CABD: 15, 22.5, 27.5, 40 cm'],
          ['Splanchnic nerves', 'Greater T5-9, lesser T10-11, least T12'],
          ['Vagal trunks', 'LARP'],
          ['Right lung segments', 'A PALM Seed Makes Another Little Palm'],
          ['Left lung segments', '8 in total: 4 upper (incl. 2 lingular), 4 lower'],
          ['Breast lymph', '75% axillary, 20% parasternal'],
          ['Sibson’s fascia', '1st rib to C7 transverse process, covers the pleural dome'],
        ],
      },
    ],
  },
];

function serializeSectionsToMarkdown(sections: ThoraxNoteSection[]): string {
  const clean = (s: string) => s.replace(/\*\*/g, '').replace(/\*/g, '');
  const lines: string[] = [];
  for (const sec of sections) {
    lines.push(sec.heading);
    for (const block of sec.blocks) {
      if (block.type === 'subheading') {
        lines.push(block.text);
      } else if (block.type === 'paragraph') {
        lines.push(clean(block.text));
      } else if (block.type === 'bullets') {
        for (const item of block.items) lines.push(clean(item));
      } else if (block.type === 'ordered') {
        block.items.forEach((item, idx) => lines.push(`${idx + 1}. ${clean(item)}`));
      } else if (block.type === 'flow') {
        lines.push(block.steps.map(clean).join(' > '));
      } else if (block.type === 'callout') {
        for (const entry of block.entries) {
          lines.push(`${entry.title}: ${clean(entry.body)}`);
        }
      } else if (block.type === 'diagram') {
        lines.push(block.caption);
      } else if (block.type === 'table') {
        const hdr = block.headers.filter(Boolean).join('|');
        if (hdr) lines.push(hdr);
        for (const row of block.rows) {
          lines.push(row.map(clean).join('|'));
        }
      }
    }
  }
  lines.push(THORAX_ANATOMY_HEADER.footerNote);
  return lines.join('\n').trim();
}

export const THORAX_ANATOMY_STUDY_NOTE: StudyNote = {
  id: THORAX_ANATOMY_NOTE_ID,
  streamId: 'homoeopathy',
  profYear: 'first_prof',
  subjectCode: 'HomUG-AN',
  subjectName: 'Human Anatomy, Histology & Embryology',
  unit: 'Unit III — Thorax Gross Anatomy',
  chapter: 'Thorax',
  topic: 'Thorax: Detailed Notes — Wall, Diaphragm, Mediastinum, Pleura, Lungs, Heart, Vessels, Nerves, Breast & Surface Anatomy',
  competencyCode: 'HomUG-AN-THX',
  title: 'Thorax: Detailed Notes',
  category: 'Detailed Notes',
  format: 'typed',
  accessTier: 'free',
  summary:
    'Detailed, structured thorax anatomy notes for BHMS 1st Professional and AIAPGET Homoeopathy with mnemonics, flowcharts, diagrams, viva questions, quick revision table, and clinical correlations.',
  content: serializeSectionsToMarkdown(THORAX_ANATOMY_SECTIONS),
  handwrittenRef: '',
  bibliography:
    'AYUSH Universe Study Notes; cross-checked left lung segments (8) and heart surface marking points against Kenhub and Radiopaedia. Verify all details against your prescribed textbook before exams.',
  version: 'v4 (Complete Thorax)',
  allowPrint: true,
  approvalStatus: 'published',
  authorUid: 'academy_editorial',
  authorName: 'AYUSH Universe Academic Editorial Board',
  updatedLabel: '2026-12-11',
};

/**
 * Identifies any previously uploaded/legacy Anatomy Thorax note from Firestore so it is
 * cleanly removed from display and replaced without duplication by THORAX_ANATOMY_STUDY_NOTE.
 */
export function isLegacyAnatomyThoraxNote(note: StudyNote): boolean {
  const isAnatomy =
    note.subjectCode === 'HomUG-AN' ||
    note.subjectName.toLowerCase().includes('anatomy');
  if (!isAnatomy) return false;
  if (note.id === THORAX_ANATOMY_NOTE_ID) return true;
  const target = `${note.title} ${note.unit} ${note.chapter} ${note.topic}`.toLowerCase();
  return /\b(thorax|thoracic|mediastinum|pleura|diaphragm|pericardium|sternal angle|bronchopulmonary)\b/i.test(
    target
  );
}
