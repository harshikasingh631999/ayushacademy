import type { AnswerRegistry } from '../paperTypes';

export const PRACTICE_OF_MEDICINE_ANSWERS_C2: AnswerRegistry = {
  pm_p3_edema: {
    title: 'Edema — General Management & Homoeopathic Therapeutics',
    sections: [
      {
        heading: 'General Management & Five Leading Homoeopathic Remedies',
        bullets: [
          'General: Identify & treat underlying cause (cardiac, renal, hepatic, nutritional, myxedematous, venous); salt restriction (<2 g/day), daily weight chart, leg elevation, fluid balance monitoring.',
          'Apis mellifica: Waxy, pale, translucent, puffy edema especially under LOWER eyelids (bags), scanty urine, stinging pains, THIRSTLESS, markedly worse heat.',
          'Arsenicum album: Generalized anasarca (cardiac/renal) with pale waxy skin, profound weakness, midnight restlessness, dyspnea on lying down, thirst for small sips.',
          'Apocynum cannabinum: Severe dropsy/ascites/hydrothorax with intense unquenchable thirst (water disagrees/vomited), sinking at epigastrium, slow pulse.',
          'Digitalis purpurea: Cardiac dropsy with extremely slow weak intermittent pulse, cyanosis, sensation heart would stop if he moved.',
          'Acetic acid / Kali carb: Acetic acid for waxy anasarca with intense burning thirst & debility; Kali carb for characteristic bag-like puffiness of UPPER eyelids (between brow & lid).',
        ],
      },
    ],
  },

  pm_p3_liver_therapeutics: {
    title: 'Comparative Homoeopathic Therapeutics of Liver Disorders',
    sections: [
      {
        heading: 'Comparative Table of Leading Hepatic Remedies',
        table: {
          headers: ['Remedy', 'Pathological Sphere', 'Pain & Key Modalities', 'Stool, Tongue & Concomitants'],
          rows: [
            ['Chelidonium majus', 'Hepatitis, gallstones, jaundice, cirrhosis', 'Constant dull/stitching pain in RUQ radiating to INFERIOR ANGLE OF RIGHT SCAPULA; better hot drinks & eating', 'Clay-colored or bright yellow stools; yellow tongue with tooth imprints'],
            ['Carduus marianus', 'Alcoholic cirrhosis, portal HTN, gallstones', 'Fullness & tenderness especially over LEFT LOBE of liver; worse lying on left side', 'Hard knotty clay stools alternating with diarrhea; varicose veins & ascites'],
            ['Lycopodium', 'Atrophic cirrhosis, fatty liver, dyspepsia', 'Sore pressing pain in right hypochondrium; cannot bear tight clothes; worse 4–8 PM', 'Ravenous hunger yet full after few mouthfuls; massive lower abdominal bloating; red sand urine'],
            ['Natrum sulphuricum', 'Biliary colic, chronic hepatitis, post-malarial liver', 'Sharp stitching pain in liver worse lying on LEFT side and damp weather', 'Bitter taste, dirty greenish-brown tongue coat, explosive morning diarrhea on rising'],
            ['Phosphorus', 'Fatty/acute yellow atrophy, hemorrhagic hepatitis', 'Severe jaundice with bleeding tendency (epistaxis, petechiae), worse lying on LEFT side', 'Craving ice-cold water (vomited once warm); tall slender sensitive constitution'],
          ],
        },
      },
    ],
  },

  pm_p3_ra_oa_gout: {
    title: 'Homoeopathic Therapeutics Sketch of Rheumatoid Arthritis (RA), Osteoarthritis (OA) & Gout',
    sections: [
      {
        heading: 'Comparative Homoeopathic Therapeutic Sketch',
        table: {
          headers: ['Condition', 'Leading Remedies', 'Keynote Indications & Modalities'],
          rows: [
            ['Rheumatoid Arthritis (RA)', 'Rhus tox, Bryonia, Caulophyllum, Actaea spicata, Causticum', 'Rhus tox: stiffness < first motion & damp, > continued motion. Bryonia: hot swollen joints < slightest motion, > rest. Caulophyllum / Actaea spicata: small finger/wrist joints. Causticum: deformities & contractures.'],
            ['Osteoarthritis (OA)', 'Calcarea fluorica, Ruta, Rhus tox, Kali carb, Natrum sulph', 'Calcarea fluor: bony osteophytes, cracking joints, > heat & motion. Ruta: cartilage & periosteal bruised soreness. Rhus tox: morning & post-rest stiffness. Kali carb: weak knees, stitching pains.'],
            ['Gout', 'Colchicum, Ledum, Benzoic acid, Urtica urens, Lithium carb', 'Colchicum: shiny red 1st MTP intolerably sensitive to touch + nausea from food odor. Ledum: ascending gout, cold joints > ice-cold water. Benzoic acid: tophi + offensive dark horse-like urine. Urtica urens: clears uric acid.'],
          ],
        },
      },
    ],
  },

  pm_p3_ind_cactus: {
    title: 'Cactus grandiflorus — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Characteristic constriction: Sensation of an IRON BAND tightly constricting the heart, chest, throat, bladder, or uterus.',
          'Angina pectoris & cardiac hypertrophy: Pain radiates to left arm with numbness and edema of left hand; worse lying on left side & 11 AM / 11 PM.',
          'Hemorrhages with black tarry clots that cease on lying down.',
        ],
      },
    ],
  },

  pm_p3_ind_baryta_mur: {
    title: 'Baryta muriatica — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Hypertension & Arteriosclerosis in elderly: High SYSTOLIC blood pressure with comparatively low diastolic pressure, loud vascular pulsations, cerebral/aortic aneurysm.',
          'Hard, stony induration of cervical/mesenteric glands and hypertrophied tonsils; chronic suppurative otitis media.',
          'Marked muscular weakness/paresis with mental dullness and sclerosis.',
        ],
      },
    ],
  },

  pm_p3_ind_allium_cepa: {
    title: 'Allium cepa — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Acute Coryza & Hay Fever: Profuse, watery, intensely ACRID nasal discharge that excoriates nostrils & upper lip, accompanied by profuse BLAND tears.',
          'Worse in a warm room and evening; markedly better in cool open air.',
          'Traumatic neuritis & phantom limb thread-like shooting pains after amputation; laryngitis with feeling as if larynx would split on coughing.',
        ],
      },
    ],
  },

  pm_p3_ind_euphrasia: {
    title: 'Euphrasia officinalis — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Acute Conjunctivitis & Measles catarrh: Profuse, hot, ACRID, burning tears that scald the cheeks with BLAND watery nasal discharge (exact opposite of Allium cepa).',
          'Photophobia, frequent blinking, thick sticky mucus on cornea relieved by winking; worse evening, indoors, sunlight.',
          'Daytime cough only (absent at night on lying down).',
        ],
      },
    ],
  },

  pm_p3_ind_merc_cor: {
    title: 'Mercurius corrosivus — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Acute Bacillary Dysentery: Scanty, hot, bloody, slimy shreds of mucus with violent, agonizing, incessant TENESMUS ("never-get-done" feeling) NOT relieved by stool, plus concurrent vesical tenesmus.',
          'Acute Nephritis / Albuminuria of pregnancy: Scanty burning bloody urine with intense strangury.',
          'Phagedenic throat/oral ulcers with extreme burning and violent swelling; worse night.',
        ],
      },
    ],
  },

  pm_p3_ind_calc_fluor: {
    title: 'Calcarea fluorica — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Acts on elastic fibers, periosteum & connective tissue: Stony-hard indurated glands, bony exostoses/osteophytes, ganglion cysts, uterine fibroids.',
          'Relaxed elastic tissue: Varicose veins, hemorrhoids, vascular dilatations, habitual joint sprains/subluxations, dental enamel deficiency.',
          'Modalities: Worse rest, damp cold, beginning motion; better warmth and continued motion.',
        ],
      },
    ],
  },

  pm_p3_ind_colocynth: {
    title: 'Colocynthis — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Violent, agonizing, cutting, griping abdominal colic after anger, indignation, or chagrin — relieved ONLY by bending double, hard pressure, and heat.',
          'Left-sided sciatica: Shooting cramp-like pain from hip down posterior thigh as if screwed in a vise, better hard pressure & warmth, worse motion & cold.',
          'Ovarian neuralgia/dysmenorrhea relieved by flexing thighs tightly onto abdomen.',
        ],
      },
    ],
  },

  pm_p3_ind_drosera: {
    title: 'Drosera rotundifolia — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Pertussis (Whooping Cough) & Laryngeal TB: Deep, hoarse, barking, violent spasmodic paroxysms of cough following each other so rapidly patient can scarcely catch breath.',
          'Markedly WORSE immediately after lying down and AFTER MIDNIGHT; ends in retching, vomiting of food/mucus, or epistaxis; holds chest tightly while coughing.',
        ],
      },
    ],
  },

  pm_p3_ind_hepar_sulph: {
    title: 'Hepar sulphuris calcareum — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          'Extreme hypersensitivity to cold air, touch, and pain ("cannot bear uncovering even a hand"); intensely chilly and irritable.',
          'Suppuration: Abscesses, boils, tonsillitis/quinsy with sharp "fish-bone / splinter" throat pain radiating to ears; foul cheesy pus. (Low potencies hasten suppuration; high potencies abort it).',
          'Croupy barking choking cough worse cold dry wind and early morning.',
        ],
      },
    ],
  },

  pm_p3_ind_hypericum: {
    title: 'Hypericum perforatum — Clinical Indications',
    sections: [
      {
        heading: 'Keynote Indications',
        bullets: [
          '"Arnica of the Nerves": Principal remedy for injuries to nerve-rich areas (crushed fingertips/toes, coccyx falls, spinal concussion, dental extractions, puncture wounds).',
          'Intolerable, violent, lancinating, shooting pains radiating UPWARD along the course of injured nerves.',
          'Prevents tetanus (lockjaw) from lacerated/punctured wounds; relieves phantom limb neuralgia and post-operative nerve pain.',
        ],
      },
    ],
  },

  pm_p3_digitalis_edema: {
    title: 'Edema of Digitalis purpurea',
    sections: [
      {
        heading: 'Clinical Indications',
        bullets: [
          'Cardiac dropsy (anasarca, ascites, hydrothorax, scrotal edema) secondary to myocardial weakness, valvular failure, or post-scarlatinal nephritis.',
          'Hallmark Pulse: Extremely SLOW, weak, irregular, intermittent pulse (often dropping every 3rd/5th/7th beat); slightest movement accelerates pulse and induces faintness.',
          'Cardiac Sensation: Terrifying sensation "as if the heart would STOP beating if he moved" — must hold breath and lie absolutely still.',
          'Concomitants: Bluish cyanotic lips/eyelids/nails, cold sweat, scanty dark turbid urine, sinking deathly faintness at stomach, white chalky/ash-colored stools.',
        ],
      },
    ],
  },

  pm_p3_ferrum_breathlessness: {
    title: 'Breathlessness of Ferrum metallicum',
    sections: [
      {
        heading: 'Clinical Indications',
        bullets: [
          'Anemic dyspnea & cardiac asthma in pale, debilitated, chlorotic patients who exhibit FALSE PLETHORA (face flushes fiery red on slightest emotion or exertion, turning deathly pale afterward).',
          'Oppressed, suffocative breathing with heaviness on chest, palpitations, and bellows-like hemic murmurs.',
          'Characteristic Modality: Breathlessness & restlessness WORSE at night (after midnight), sitting completely still, or rapid exertion; RELIEVED by walking about SLOWLY and gently.',
        ],
      },
    ],
  },

  pm_p3_petroleum_fingers: {
    title: 'Finger Swelling & Skin Cracks of Petroleum',
    sections: [
      {
        heading: 'Clinical Indications',
        bullets: [
          'Classic winter eczema/psoriasis of hands and fingertips: Tips of fingers become rough, thickened, dry, leathery, swollen, and deeply CRACKED/FISSURED.',
          'Deep bleeding rhagades/fissures bleed easily, burn, and itch intolerably; pain worse touching anything cold.',
          'Characteristic Seasonal Modality: Skin complaints ALWAYS aggravate severely in WINTER (cold dry weather) and heal/disappear spontaneously in SUMMER.',
        ],
      },
    ],
  },

  pm_p3_veratrum_diarrhea: {
    title: 'Diarrhea of Veratrum album',
    sections: [
      {
        heading: 'Clinical Indications',
        bullets: [
          'Cholera & Acute Profuse Gastroenteritis: Violent, profuse, gushing, watery ("rice-water") diarrhea accompanied by simultaneous forceful projectile vomiting and agonizing cutting abdominal colic.',
          'Rapid Collapse: Extreme prostration immediately after stool, icy coldness of entire body, cyanotic pinched Hippocratic face, painful calf cramps.',
          'Keynote Concomitants: Profuse COLD SWEAT ON THE FOREHEAD ("beads of cold sweat on brow") + intense craving for ice-cold water (which is vomited as soon as swallowed).',
        ],
      },
    ],
  },

  pm_p3_rhus_muscular: {
    title: 'Muscular Pain of Rhus toxicodendron',
    sections: [
      {
        heading: 'Clinical Indications',
        bullets: [
          'Aetiology: Muscular strains from heavy lifting/over-exertion, getting drenched in rain while overheated, sleeping on damp ground.',
          'Character: Tearing, drawing, bruised stiffness and lameness of muscles, tendons, and ligaments (especially lumbar back, neck, shoulders).',
          'Classic Modality ("Rusty-Gate Phenomenon"): Markedly WORSE on FIRST MOTION after rest, lying still, at night, and in cold damp/rainy weather; RELIEVED by CONTINUED MOTION, warm applications, rubbing, and stretching.',
          'Accompanied by intense physical restlessness forcing constant change of position.',
        ],
      },
    ],
  },

  pm_p3_depression_table: {
    title: 'Comparison of Endogenous, Bipolar & Marked (Reactive/Major) Depression — Tabular Form',
    sections: [
      {
        heading: 'Comparative Table: Endogenous vs Bipolar vs Marked/Major Depression',
        table: {
          headers: ['Parameter', 'Endogenous (Melancholic) Depression', 'Bipolar Depression', 'Marked / Major (Exogenous / Severe) Depression'],
          rows: [
            ['Aetiology & Responsible Factors', 'Predominantly biological/genetic neurochemical deficit (5-HT, NE, DA); arises WITHOUT obvious external trigger', 'Strong genetic/hereditary bipolar spectrum; cyclic alternating episodes of Mania/Hypomania & Depression', 'Severe psychosocial stressor/grief/loss + biological vulnerability; persistent ≥2 weeks causing marked impairment'],
            ['Clinical Features', 'Pervasive anhedonia, profound early-morning waking, diurnal variation (WORSE in morning), psychomotor retardation/agitation, deep guilt, weight loss', 'Depressive episodes (hypersomnia, hyperphagia, leaden paralysis, fatigue) alternating with manic phases (elevated mood, grandiosity, decreased sleep, flight of ideas)', 'Severe pervasive sadness, hopelessness, worthlessness, crying spells, insomnia/anorexia, poor concentration, recurrent suicidal ideation'],
            ['General Management', 'Suicide risk assessment, structured daily routine, CBT/psychotherapy, exercise, sleep hygiene, psychiatric care when severe/psychotic', 'Strict sleep-wake regularity, mood charting, trigger/substance avoidance, family education, specialist mood-stabilizer care during manic/suicidal crises', 'Empathetic counseling, CBT, social/family support, remove stressors, safety plan for suicidal risk, nutrition & sunlight exposure'],
            ['Homoeopathic Treatment', 'Aurum metallicum (deep suicidal despair, worse night), Arsenicum alb, Sepia, Psorinum (hopeless despair), Syphilinum', 'Lachesis (loquacious mania alternating with gloom), Ignatia / Crocus sativus (rapid mood swings), Hyoscyamus, Stramonium, Veratrum alb', 'Natrum muriaticum (silent chronic grief, < consolation), Ignatia amara (acute bereavement/shock), Pulsatilla (weepy > consolation), Kali phos, Phosphoric acid'],
          ],
        },
      },
    ],
  },

  pm_p3_comp_cupr_ars_bronchiectasis: {
    title: 'Compare Cuprum metallicum and Arsenicum album in Bronchiectasis',
    sections: [
      {
        heading: 'Cuprum metallicum vs Arsenicum album in Bronchiectasis',
        table: {
          headers: ['Feature', 'Cuprum metallicum', 'Arsenicum album'],
          rows: [
            ['Nature of Cough', 'Violent, long, uninterrupted SPASMODIC paroxysms with cyanosis, constriction of chest, and muscle cramps', 'Suffocative wheezing cough with extreme burning in chest and intense dyspnea; CANNOT lie down'],
            ['Sputum & Odor', 'Tough, gelatinous mucus raised after violent suffocative spasms', 'Scanty or frothy, offensive, sometimes blood-streaked putrid expectoration'],
            ['Key Modality', 'Remarkably RELIEVED by swallowing a sip of COLD WATER; worse 3 AM & touch', 'Worse 12:00–2:00 AM, cold air & lying flat; RELIEVED by sitting propped up and WARM drinks'],
            ['Mental & General', 'Spasmodic exhaustion, clenched thumbs, metallic taste, bluish face', 'Extreme anguish, fear of death, restless tossing, profound prostration disproportionate to illness'],
          ],
        },
      },
    ],
  },

  pm_p3_comp_spong_iod_croup: {
    title: 'Compare Spongia tosta and Iodum in Croup',
    sections: [
      {
        heading: 'Spongia tosta vs Iodum in Croup',
        table: {
          headers: ['Feature', 'Spongia tosta', 'Iodum'],
          rows: [
            ['Constitution', 'Fair complexion, light hair, lax fiber, blue eyes', 'Dark hair, dark eyes, thin emaciated, intensely HOT patient'],
            ['Sound of Cough', 'Classic DRY, barking, hollow cough sounding "like a SAW DRIVEN THROUGH A PINE BOARD"; NO mucus rattle', 'Dry, hoarse, croupy barking cough with pain in larynx; child grasps throat tightly in suffocation'],
            ['Time & Thermal Modality', 'Awakens suddenly in terror BEFORE MIDNIGHT (around 11 PM) with suffocation; better WARM drinks/eating', 'Worse in WARM ROOM, indoors, and damp weather; markedly BETTER in COOL OPEN AIR'],
            ['Progression', 'Follows Aconite well when dry barking persists after midnight; followed by Hepar sulph when cough loosens', 'Indicated in membranous/severe croup with swollen glands, ravenous hunger, and restless heat'],
          ],
        },
      },
    ],
  },

  pm_p3_comp_lyc_chel_cholecystitis: {
    title: 'Compare Lycopodium clavatum and Chelidonium majus in Cholecystitis',
    sections: [
      {
        heading: 'Lycopodium vs Chelidonium in Cholecystitis',
        table: {
          headers: ['Feature', 'Lycopodium clavatum', 'Chelidonium majus'],
          rows: [
            ['Pain Location & Radiation', 'Sore pressing pain in right hypochondrium & gallbladder; cannot bear tight waistband; bloating predominates', 'Constant dull/acute stitching pain in RUQ shooting directly to INFERIOR ANGLE OF RIGHT SCAPULA'],
            ['Time & Thermal Modality', 'Classic 4:00–8:00 PM aggravation; craves warm food/drinks & sweets; worse oysters/cabbage', 'Worse 4:00 AM & 4:00 PM, motion, touch; RELIEVED temporarily by EATING and VERY HOT drinks/milk'],
            ['GIT & Stool', 'Immediate satiety after a few bites, massive lower abdominal flatulence/rumbling, red sandy sediment in urine', 'Deep jaundice, bitter taste, yellow flabby indented tongue, pale clay-colored or bright yellow stools'],
            ['Mental Picture', 'Lack of self-confidence, anticipatory anxiety, irritable/dictatorial at home', 'Lethargic, domineering, practical, averse to mental exertion'],
          ],
        },
      },
    ],
  },

  pm_p3_comp_merc_sulph_ascariasis: {
    title: 'Compare Mercurius solubilis and Sulphur in Ascariasis (Roundworms)',
    sections: [
      {
        heading: 'Mercurius solubilis vs Sulphur in Ascariasis',
        table: {
          headers: ['Feature', 'Mercurius solubilis', 'Sulphur'],
          rows: [
            ['Key GIT / Worm Signs', 'Slimy greenish stools with tenesmus, profuse offensive nocturnal salivation wetting pillow, swollen tender abdomen', 'Intense perianal itching/crawling, voracious hunger at 11 AM, early-morning (5 AM) painless diarrhea driving child out of bed'],
            ['Oral & Tongue', 'Large, flabby, moist tongue with distinct dental imprints & foul metallic breath', 'White tongue with bright RED tip and borders; red lips, ears, and orifices'],
            ['Modalities & Sweat', 'WORSE at NIGHT, warmth of bed, and damp weather; profuse oily sweat gives NO relief', 'Hot child, kicks off covers at night, burning soles, aversion to bathing, hungry/faint at 11 AM'],
            ['Role in Treatment', 'Subacute/active enteritis with worms, nocturnal restlessness & glandular swelling', 'Deep anti-psoric constitutional remedy eradicating chronic recurrent worm susceptibility'],
          ],
        },
      },
    ],
  },

  pm_p3_2018_a: {
    title: 'Benzoic acid in Gout',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Gouty concretions (tophi) & painful swelling of great toe, knees, and wrists; tearing stitching pains worse at night and open air.',
          'Pathognomonic Concomitant: Scanty, dark brown, intensely OFFENSIVE urine smelling like strong "HORSE URINE" (ammoniacal/putrid).',
          'Metastasis of gout to heart when urinary odor suddenly decreases.',
        ],
      },
    ],
  },

  pm_p3_2018_b: {
    title: 'Antimonium tartaricum in Respiratory Diseases',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Capillary bronchitis, bronchopneumonia, and COPD in infants & elderly: Loud, coarse RATTLING of abundant mucus in chest yet patient is TOO WEAK to expectorate.',
          'Threatening asphyxia/CO2 narcosis: Profound drowsiness, cyanosis, cold sweat, rapid flapping of alae nasi, white pasty coated tongue.',
        ],
      },
    ],
  },

  pm_p3_2018_c: {
    title: 'Hydrangea arborescens in Urinary Disorder',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          '"Stone-breaker" remedy for renal calculi, gravel, and enlarged prostate: Profuse deposit of WHITE amorphous salts/sand in urine.',
          'Sharp pain in loins (especially left), burning in urethra, frequent urging, bloody urine with thick mucus.',
        ],
      },
    ],
  },

  pm_p3_2018_d: {
    title: 'Acetic acid in Ascites',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Massive abdominal ascites & generalized anasarca (cirrhotic/nephrotic) in pale, waxy, emaciated, profoundly debilitated patients.',
          'Keynotes: Intense, unquenchable BURNING THIRST for large quantities of cold water (distinguishes from thirstless Apis), cannot sleep lying on back (must lie on abdomen), sour belching & profuse night sweats.',
        ],
      },
    ],
  },

  pm_p3_2018_e: {
    title: 'Kali iodatum in Locomotor Ataxy (Tabes Dorsalis)',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Tertiary neurosyphilitic tabes dorsalis with violent nocturnal boring/lightning pains in legs and spine.',
          'Modalities: Markedly WORSE at night, warmth of bed, and rest; RELIEVED by motion and cool open air (hot patient).',
        ],
      },
    ],
  },

  pm_p3_2018_f: {
    title: 'Abrotanum in Rheumatism',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Metastatic rheumatism: Violent joint pain and swelling occurring immediately AFTER sudden suppression of diarrhea or hemorrhoidal flow.',
          'Pains shift from joints to heart (rheumatic carditis); wrists and ankles lame, stiff, sore, worse cold damp air and night.',
        ],
      },
    ],
  },

  pm_p3_2018_g: {
    title: 'Agaricus muscarius in Mental Disorder',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Delirium tremens & ecstatic mania: Sings, talks incoherently, makes verses/prophecies, jumps out of bed, fearless/frenzied strength alternating with morose taciturn indifference.',
          'Accompanied by involuntary facial/eyelid twitching, chorea-like jerking (ceases during sleep), and sensation of icy cold needles piercing skin.',
        ],
      },
    ],
  },

  pm_p3_2018_h: {
    title: 'Lactic acid in Diabetes Mellitus',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Diabetes mellitus with rheumatic diathesis: Profuse frequent urination of sugar-laden urine, voracious hunger, intense thirst, dry parched skin and tongue.',
          'Keynote Concomitants: Persistent morning nausea (better eating), sour waterbrash, and rheumatic swelling/stiffness of joints.',
        ],
      },
    ],
  },

  pm_p3_2018_i: {
    title: 'Baptisia tinctoria in Typhoid Fever',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Septic typhoid state with rapid prostration: Dark red, besotted, drunken facial expression; falls asleep in the middle of answering a question.',
          'Classic Delusion: Feels his body is SCATTERED ABOUT in pieces in bed and tosses restlessly trying to gather them together; bed feels too hard (bruised soreness); all discharges (breath, sweat, stool, urine) are intensely putrid/offensive.',
        ],
      },
    ],
  },

  pm_p3_2018_j: {
    title: 'Lobelia inflata in Mitral Stenosis',
    sections: [
      {
        heading: 'Homoeopathic Indications',
        bullets: [
          'Cardiac dyspnea & pulmonary congestion in mitral stenosis: Extreme constriction and crushing weight in center of chest ("as if heart would stop"), profound faintness and sinking at epigastrium.',
          'Concomitants: Intense continuous nausea with cold sweat, inability to take a deep breath, worse slightest exertion and cold.',
        ],
      },
    ],
  },
};
