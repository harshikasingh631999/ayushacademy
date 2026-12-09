import type { CurriculumNode, StudyNote } from '../types/academy';

const PHAR_SUBJECT_NAME = 'Essentials of Pharmacology';
const PHAR_VERSION = 'NCH CBDC Third BHMS (HomUG-Mod.Phar)';
const PHAR_TL = 'Lecture, Group discussion';
const PHAR_ASSESS = 'Formative: Quiz, Written test, MCQ | Summative: SAQ, MCQ, LAQ, Viva-Voce';

function pharNode(input: {
  id: string;
  unit: string;
  chapter: string;
  topic: string;
  competencyCode: string;
  description: string;
  learningObjectives: string[];
  expectedOutcomes: string;
  integration?: string;
}): CurriculumNode {
  return {
    id: input.id,
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-Mod.Phar',
    subjectName: PHAR_SUBJECT_NAME,
    unit: input.unit,
    chapter: input.chapter,
    topic: input.topic,
    competencyCode: input.competencyCode,
    description: input.description,
    learningObjectives: input.learningObjectives,
    expectedOutcomes: input.expectedOutcomes,
    millerLevel: 'Knows',
    tlMethods: PHAR_TL,
    assessmentMethods: input.integration
      ? `${PHAR_ASSESS} | Integration: ${input.integration}`
      : PHAR_ASSESS,
    curriculumVersion: PHAR_VERSION,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  };
}

/**
 * Complete official NCH CBDC Third BHMS syllabus for Essentials of Pharmacology (HomUG-Mod.Phar).
 * Source: https://nch.org.in/upload/Essentials%20of%20Pharmacology.pdf
 * Total Teaching Hours: 45 Lecture Hours (Term I: 26 hrs, Term II: 19 hrs)
 * Assessment: FUE — 1 Theory Paper (50 marks) + Viva-Voce (40 marks) + Internal Assessment (10 marks) = 100 marks
 */
export const PHARMACOLOGY_CURRICULUM_NODES: CurriculumNode[] = [
  // =========================================================================
  // MODULE 1: PHARMACOLOGY (INTRODUCTION) — 5 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_1_1',
    unit: 'Module 1: Pharmacology (Introduction) — 5 Lecture Hours · Term I',
    chapter: '1.1 Introduction to Pharmacology',
    topic: 'Introduction to Pharmacology',
    competencyCode: 'HomUG-Mod.Phar 1.1',
    description:
      'Foundational introduction to conventional pharmacology for BHMS students covering pharmacokinetics, pharmacodynamics, major drug classifications, and safe complementary clinical care.',
    learningObjectives: [
      'Explain the fundamental principles of pharmacokinetics (absorption, distribution, metabolism, excretion).',
      'Define key pharmacodynamic terms including agonists, antagonists, and therapeutic index.',
      'Recognize major drug classifications and their mechanisms of action.',
      'Participate in clinical settings by reviewing patient medications under supervision.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 (Recall) · Priority: Must Know (MK).',
  }),
  pharNode({
    id: 'node_phar_1_2',
    unit: 'Module 1: Pharmacology (Introduction) — 5 Lecture Hours · Term I',
    chapter: '1.2 Definition and Scope of Pharmacology',
    topic: 'Definition and Scope of Pharmacology',
    competencyCode: 'HomUG-Mod.Phar 1.2',
    description:
      'Core definitions, primary components, and subdivisions of pharmacology and how pharmacokinetic and pharmacodynamic principles influence therapeutic outcomes and patient safety.',
    learningObjectives: [
      'State the primary components of pharmacology (drug actions, mechanisms, therapeutic uses).',
      'List the subdivisions of pharmacology and explain their clinical relevance.',
      'Explain how pharmacokinetics and pharmacodynamics influence drug therapy.',
      'Describe how adverse drug effects or drug interactions impact patient care.',
      'Interpret drug concentration-time curves and basic pharmacokinetic data.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_1_3',
    unit: 'Module 1: Pharmacology (Introduction) — 5 Lecture Hours · Term I',
    chapter: '1.3 Drug Nomenclature and Classification Systems',
    topic: 'Drug Nomenclature and Classification Systems',
    competencyCode: 'HomUG-Mod.Phar 1.3',
    description:
      'Systematic drug naming conventions, stems, and stereochemical prefixes used across pharmacological classifications.',
    learningObjectives: [
      'Recognize stem-based nomenclature: -olol (Beta-blockers, e.g., propranolol, atenolol) and -pril (ACE inhibitors, e.g., lisinopril, enalapril).',
      'Identify stereochemical prefixes: Es- (S-enantiomer, e.g., esomeprazole) and Levo- (levorotatory isomer, e.g., levothyroxine).',
      'Identify antibiotic and lipid-lowering stems: -cillin (penicillin derivatives, e.g., ampicillin) and -statin (HMG-CoA reductase inhibitors, e.g., atorvastatin).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_1_4',
    unit: 'Module 1: Pharmacology (Introduction) — 5 Lecture Hours · Term I',
    chapter: '1.4 Routes of Drug Administration',
    topic: 'Routes of Drug Administration',
    competencyCode: 'HomUG-Mod.Phar 1.4',
    description:
      'Selection of enteral, parenteral, topical, inhalational, and specialized routes based on drug properties, patient status, and clinical urgency.',
    learningObjectives: [
      'Analyze drug-related factors: GI tract stability (oral vs IV), lipid/water solubility, bypassing first-pass hepatic metabolism (sublingual, parenteral), and rapid vs sustained release (IV vs transdermal).',
      'Assess patient-related factors: consciousness and cooperation, age (pediatric/geriatric routes), dysphagia, compliance, and vomiting/NPO contraindications to oral therapy.',
      'Determine disease/condition factors: local vs systemic site of action, emergency IV urgency, and target-organ delivery (e.g., intrathecal route across the blood-brain barrier).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
  }),

  // =========================================================================
  // MODULE 2: PHARMACOKINETICS — 5 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_2_1',
    unit: 'Module 2: Pharmacokinetics — 5 Lecture Hours · Term I',
    chapter: '2.1 Absorption, Distribution, Metabolism, and Excretion (ADME)',
    topic: 'Absorption, Distribution, Metabolism, and Excretion of Drugs (ADME)',
    competencyCode: 'HomUG-Mod.Phar 2.1',
    description:
      'Comprehensive pharmacokinetic lifecycle of drugs: membrane transport, tissue perfusion, plasma protein binding, Phase I/II hepatic biotransformation, first-pass metabolism, and renal/biliary elimination.',
    learningObjectives: [
      'Explain how physicochemical properties (lipophilicity, polarity), route, GI pH, gastric emptying, food, and formulation (enteric-coated, sustained-release) govern absorption.',
      'Describe distribution determinants: organ perfusion (brain, liver, kidneys vs fat/bone), plasma protein binding (albumin for acidic drugs, alpha-1 acid glycoprotein for basic drugs), tissue binding, and blood-brain/placental barriers.',
      'Differentiate Phase I (CYP450 oxidation, reduction, hydrolysis) and Phase II (glucuronidation, sulfation) hepatic metabolism, first-pass effect (nitroglycerin, propranolol), enzyme induction (rifampin, phenobarbital), inhibition (grapefruit juice, ketoconazole), and CYP2D6/CYP2C19 polymorphisms.',
      'Summarize renal excretion (glomerular filtration, tubular secretion, pH-dependent reabsorption) and biliary/enterohepatic excretion.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_2_2',
    unit: 'Module 2: Pharmacokinetics — 5 Lecture Hours · Term I',
    chapter: '2.2 Factors Affecting Pharmacokinetics',
    topic: 'Factors Affecting Pharmacokinetics',
    competencyCode: 'HomUG-Mod.Phar 2.2',
    description:
      'Drug-related, physiological, pathological, genetic, and lifestyle determinants modifying ADME profiles across patient populations.',
    learningObjectives: [
      'Explain drug-related absorption determinants: lipophilicity, non-ionized fraction, molecular size, dosage form speed (liquid > capsule > tablet), and chemical stability (e.g., insulin degradation in GI tract).',
      'Correlate GI factors (gastric vs intestinal pH, motility, food) and excretory mechanisms (tubular secretion of penicillin, pH-dependent urine clearance, biliary and pulmonary excretion).',
      'Identify patient-specific modifiers: neonatal/elderly renal and hepatic maturity, gender, pharmacogenetic variations (poor vs ultra-rapid metabolizers), and hepatic/renal/cardiac disease states.',
      'Recognize drug-drug interactions (enzyme/protein-binding competition) and lifestyle factors (diet, grapefruit CYP inhibition, smoking CYP1A2 induction, alcohol).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),

  // =========================================================================
  // MODULE 3: PHARMACODYNAMICS — 5 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_3_1',
    unit: 'Module 3: Pharmacodynamics — 5 Lecture Hours · Term I',
    chapter: '3.1 Mechanisms of Drug Action on Body Systems',
    topic: 'Mechanisms of Drug Action on Body Systems',
    competencyCode: 'HomUG-Mod.Phar 3.1',
    description:
      'Molecular and physiological targets by which conventional drugs exert therapeutic and adverse effects across human organ systems.',
    learningObjectives: [
      'Explain receptor interactions (agonists, antagonists such as beta-blockers and opioids) and enzyme modulation (statins, aspirin).',
      'Describe ion channel modulation (calcium and sodium channel blockers) and neurotransmitter system targets (SSRIs, MAO inhibitors).',
      'Outline hormonal system modulation (insulin, tamoxifen), immune modulation (vaccines, monoclonal antibodies like rituximab), DNA/RNA interaction (cyclophosphamide, AZT), and physical/chemical actions (mannitol, sodium bicarbonate).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_3_2',
    unit: 'Module 3: Pharmacodynamics — 5 Lecture Hours · Term I',
    chapter: '3.2 Dose-Response Relationships',
    topic: 'Dose-Response Relationships',
    competencyCode: 'HomUG-Mod.Phar 3.2',
    description:
      'Quantitative principles of receptor occupancy, agonists/antagonists/modulators, variability in response, therapeutic index, and therapeutic drug monitoring.',
    learningObjectives: [
      'Differentiate full agonists (epinephrine), partial agonists (buprenorphine), antagonists (naloxone), inverse agonists, and allosteric modulators (benzodiazepines on GABA-A receptors).',
      'Explain inter-individual variability, tachyphylaxis (nitrates), tolerance (opioids), and hypersensitivity.',
      'Define TD50, LD50, margin of safety, and clinical dose adjustments (e.g., INR-guided warfarin dosing) and therapeutic monitoring (digoxin, lithium).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_3_3',
    unit: 'Module 3: Pharmacodynamics — 5 Lecture Hours · Term I',
    chapter: '3.3 Factors Modifying Drug Action',
    topic: 'Factors Modifying Drug Action',
    competencyCode: 'HomUG-Mod.Phar 3.3',
    description:
      'Physiological, pathological, pharmacogenetic, environmental, pharmacokinetic/pharmacodynamic interaction, disease-specific, and psychological factors altering drug effects.',
    learningObjectives: [
      'Describe physiological modifiers: neonatal/elderly metabolism and clearance (chloramphenicol gray baby syndrome, digoxin accumulation), gender, and body weight/BSA dosing.',
      'Analyze pathological and pharmacogenetic factors: slow acetylators (isoniazid), hepatic/renal/cardiac/thyroid disease, CYP2D6/CYP3A4 variants (codeine), P-glycoprotein, and G6PD deficiency (sulfonamide hemolysis).',
      'Explain environmental factors (grapefruit CYP3A4, smoking CYP1A2, acute vs chronic alcohol), pharmacokinetic and pharmacodynamic drug interactions (synergism, antagonism), tolerance/dependence, route of administration, malnutrition, and placebo/nocebo effects.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),

  // =========================================================================
  // MODULE 4.1: ANS AND AUTACOIDS — 4 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_1_1',
    unit: 'Module 4.1: Major Drug Classifications — ANS & Autacoids (4 hrs · Term I)',
    chapter: '4.1.1 Cholinergic and Anticholinergic Drugs',
    topic: 'Cholinergic and Anticholinergic Drugs',
    competencyCode: 'HomUG-Mod.Phar 4.1.1',
    description:
      'Pharmacological basis, receptor subtypes, mechanisms, clinical applications, and adverse effects of parasympathomimetic and anticholinergic agents.',
    learningObjectives: [
      'Define cholinergic and anticholinergic drugs, their receptors, and physiological actions.',
      'Explain mechanisms by which drugs mimic or block acetylcholine in the parasympathetic nervous system.',
      'List clinical applications (glaucoma, myasthenia gravis, COPD, motion sickness) and recognize adverse effects (dry mouth, tachycardia vs diarrhea, bradycardia).',
      'Compare direct-acting and indirect-acting cholinergic drugs against muscarinic antagonists.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_4_1_2',
    unit: 'Module 4.1: Major Drug Classifications — ANS & Autacoids (4 hrs · Term I)',
    chapter: '4.1.2 Adrenergic and Antiadrenergic Drugs & Treatment of Glaucoma',
    topic: 'Adrenergic and Antiadrenergic Drugs, Treatment of Glaucoma',
    competencyCode: 'HomUG-Mod.Phar 4.1.2',
    description:
      'Sympathetic receptor modulation, selective alpha/beta agonists and blockers, therapeutic uses in cardiovascular/respiratory/ocular conditions, and adverse effect monitoring.',
    learningObjectives: [
      'Understand adrenergic receptor roles and explain how adrenergic agonists stimulate and antiadrenergic blockers inhibit sympathetic activity.',
      'Classify direct, indirect, and mixed-acting adrenergic agonists alongside selective and non-selective alpha/beta blockers (e.g., atenolol beta-1 selectivity).',
      'Identify therapeutic applications in asthma (beta-2 agonists), hypertension/angina/arrhythmias/heart failure (beta blockers), shock (alpha agonists), pheochromocytoma, and glaucoma.',
      'Recognize key adverse effects including tachycardia (adrenergics) and bradycardia, hypotension, bronchospasm, or fatigue (antiadrenergics).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_4_1_3',
    unit: 'Module 4.1: Major Drug Classifications — ANS & Autacoids (4 hrs · Term I)',
    chapter: '4.1.3 Autacoids: Serotonin, Serotonergic System & Migraine',
    topic: 'Autacoids: Serotonin and Drugs Acting on Serotonergic System + Treatment of Migraine',
    competencyCode: 'HomUG-Mod.Phar 4.1.3',
    description:
      'Physiological roles of 5-HT (serotonin) in CNS and periphery and pharmacological classes modulating serotonergic receptors in depression, migraine, and GI disorders.',
    learningObjectives: [
      'Describe serotonin neurotransmission and physiological functions in CNS and periphery.',
      'Classify serotonergic drugs: SSRIs, SNRIs, 5-HT1 agonists (triptans), 5-HT3 antagonists, 5-HT4 agonists, and serotonin modulators.',
      'Explain mechanisms altering serotonin signaling and match classes to clinical uses (SSRIs for depression, 5-HT1 agonists for acute migraine, 5-HT3 antagonists for emesis).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),
  pharNode({
    id: 'node_phar_4_1_4',
    unit: 'Module 4.1: Major Drug Classifications — ANS & Autacoids (4 hrs · Term I)',
    chapter: '4.1.4 Histamine, Antihistaminics & Migraine Therapeutics',
    topic: 'Histamine and Antihistaminics (with Acute & Preventive Migraine Therapies)',
    competencyCode: 'HomUG-Mod.Phar 4.1.4',
    description:
      'Histaminergic pharmacology, H1/H2 receptor antagonists, and acute vs preventive pharmacological strategies in migraine pathophysiology.',
    learningObjectives: [
      'Explain the neurovascular basis of migraine including serotonin and CGRP pathways and differentiate migraine with vs without aura.',
      'Categorize acute therapies (NSAIDs, ergot alkaloids, antiemetics, triptans) and preventive therapies (beta-blockers, anticonvulsants, calcium channel blockers, CGRP antagonists, TCAs).',
      'Outline histamine receptor actions and clinical applications of antihistaminics.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),

  // =========================================================================
  // MODULE 4.2: NSAID — DRUGS USED IN RA AND GOUT — 2 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_2_1',
    unit: 'Module 4.2: Major Drug Classifications — NSAIDs, RA & Gout (2 hrs · Term I)',
    chapter: '4.2.1 NSAIDs and Drugs Used in Rheumatoid Arthritis & Gout',
    topic: 'NSAIDs, Drugs Used in Rheumatoid Arthritis (RA) and Gout',
    competencyCode: 'HomUG-Mod.Phar 4.2.1',
    description:
      'Anti-inflammatory pharmacology covering NSAIDs, corticosteroids, DMARDs, biologics in rheumatoid arthritis, and acute vs chronic urate-lowering pharmacotherapy in gout.',
    learningObjectives: [
      'Explain the autoimmune pathophysiology of Rheumatoid Arthritis (cytokines such as TNF-alpha, IL-6) and classify NSAIDs, corticosteroids, DMARDs, and biologics.',
      'Recognize monitoring needs and major adverse effects of DMARDs (e.g., methotrexate hepatotoxicity) and biologics (infection risk).',
      'Explain hyperuricemia and urate crystal pathogenesis in gout and differentiate acute therapies (NSAIDs, colchicine) from chronic therapies (xanthine oxidase inhibitors, uricosurics) with renal/cardiovascular considerations.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),

  // =========================================================================
  // MODULE 4.3: CNS — 2 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_3_1',
    unit: 'Module 4.3: Major Drug Classifications — CNS (2 hrs · Term I)',
    chapter: '4.3.1 Anxiolytics',
    topic: 'Anxiolytics',
    competencyCode: 'HomUG-Mod.Phar 4.3.1',
    description:
      'Pharmacology of anxiolytic medications, individualized short-term prescribing principles, safety/dependence considerations, and patient education.',
    learningObjectives: [
      'Explain major classes of anxiolytics (benzodiazepines, buspirone, SSRIs/SNRIs) and their mechanisms of action.',
      'Discuss clinical principles: individualized therapy, minimizing long-term benzodiazepine use, balancing efficacy and safety, and combining non-pharmacological support.',
      'Educate patients on safe use, sedation risks, dependence, and withdrawal precautions.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Neurology, Medicine',
  }),
  pharNode({
    id: 'node_phar_4_3_2',
    unit: 'Module 4.3: Major Drug Classifications — CNS (2 hrs · Term I)',
    chapter: '4.3.2 Antiepileptics',
    topic: 'Antiepileptics (AEDs)',
    competencyCode: 'HomUG-Mod.Phar 4.3.2',
    description:
      'Pharmacological mechanisms, monotherapy selection, dose titration, drug-interaction minimization, long-term monitoring, and tapering principles of antiepileptic drugs.',
    learningObjectives: [
      'Explain mechanisms and classification of antiepileptic drugs across seizure types.',
      'Outline principles of appropriate monotherapy, dose titration, minimizing CYP drug interactions, and achieving seizure-free goals.',
      'Describe long-term monitoring, adherence counseling, and safe supervised discontinuation of AEDs.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Neurology, Medicine',
  }),
  pharNode({
    id: 'node_phar_4_3_3',
    unit: 'Module 4.3: Major Drug Classifications — CNS (2 hrs · Term I)',
    chapter: '4.3.3 Antipsychotics and Antidepressants',
    topic: 'Antipsychotics and Antidepressants',
    competencyCode: 'HomUG-Mod.Phar 4.3.3',
    description:
      'Typical and atypical antipsychotics alongside first-line SSRIs/SNRIs, TCAs, and atypical antidepressants, including adverse effect mitigation and tapering principles.',
    learningObjectives: [
      'Classify typical and atypical antipsychotics and major antidepressant classes (SSRIs, SNRIs, TCAs, MAOIs).',
      'Explain first-line use of SSRIs and SNRIs, personalized medication choice, and minimization of extrapyramidal, metabolic, and anticholinergic side effects.',
      'Identify the need for ongoing monitoring, non-pharmacological support, adherence, and gradual tapering to prevent discontinuation syndrome.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Psychiatry, Medicine',
  }),
  pharNode({
    id: 'node_phar_4_3_4',
    unit: 'Module 4.3: Major Drug Classifications — CNS (2 hrs · Term I)',
    chapter: '4.3.4 Opioid Analgesics',
    topic: 'Opioid Analgesics',
    competencyCode: 'HomUG-Mod.Phar 4.3.4',
    description:
      'Opioid receptor pharmacology, pain assessment frameworks, appropriate acute and palliative indications, adverse effects, overdose reversal, and dependence risk.',
    learningObjectives: [
      'Explain opioid receptor mechanisms and appropriate clinical indications (acute postoperative/trauma pain, cancer/palliative pain, severe pain unresponsive to non-opioids).',
      'Describe structured pain assessment tools (Numeric Pain Rating Scale, Visual Analog Scale) guiding analgesic selection.',
      'Recognize adverse effects (respiratory depression, constipation, sedation, tolerance, dependence) and opioid antagonist reversal (naloxone).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.4: RESPIRATORY SYSTEM — 3 Lecture Hours (Term I)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_4_1',
    unit: 'Module 4.4: Major Drug Classifications — Respiratory System (3 hrs · Term I)',
    chapter: '4.4.1 Drugs for Cough',
    topic: 'Drugs for Cough',
    competencyCode: 'HomUG-Mod.Phar 4.4.1',
    description:
      'Etiology-guided assessment and pharmacotherapy of cough including antitussives, expectorants, mucolytics, and pharyngeal demulcents.',
    learningObjectives: [
      'Assess the underlying cause of cough (viral/bacterial infection, asthma, post-nasal drip, COPD, heart failure) before selecting symptomatic therapy.',
      'Classify antitussives (central and peripheral), expectorants, and mucolytics with their mechanisms and clinical indications.',
      'Identify contraindications and adverse effects of cough suppressants in productive cough.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_4_2',
    unit: 'Module 4.4: Major Drug Classifications — Respiratory System (3 hrs · Term I)',
    chapter: '4.4.2 Drugs for Bronchial Asthma and COPD',
    topic: 'Bronchial Asthma and COPD Pharmacotherapy',
    competencyCode: 'HomUG-Mod.Phar 4.4.2',
    description:
      'Differentiation of reversible airway obstruction in asthma vs progressive limitation in COPD, bronchodilators, inhaled corticosteroids, leukotriene modifiers, and inhalational therapy.',
    learningObjectives: [
      'Differentiate asthma (reversible airway obstruction and inflammation) from COPD (progressive irreversible airflow limitation).',
      'Classify reliever and controller medications: SABA/LABA beta-2 agonists, anticholinergics (SAMA/LAMA), methylxanthines, inhaled/systemic corticosteroids, and leukotriene modifiers.',
      'Explain inhalational delivery advantages, adverse effects, and stepwise management principles.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.5: HORMONES — 4 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_5_1',
    unit: 'Module 4.5: Major Drug Classifications — Hormones (4 hrs · Term II)',
    chapter: '4.5.1 Insulin and Oral Hypoglycemic Drugs',
    topic: 'Insulin and Oral Hypoglycemic Drugs',
    competencyCode: 'HomUG-Mod.Phar 4.5.1',
    description:
      'Pathophysiological distinction of Type 1 vs Type 2 diabetes mellitus, insulin preparations, and major oral hypoglycemic drug classes.',
    learningObjectives: [
      'Differentiate Type 1 diabetes (autoimmune insulin deficiency) from Type 2 diabetes (insulin resistance and beta-cell dysfunction).',
      'Classify insulin formulations by onset/duration and outline major oral hypoglycemic classes (biguanides, sulfonylureas, DPP-4 inhibitors, SGLT2 inhibitors, thiazolidinediones, alpha-glucosidase inhibitors).',
      'Recognize hypoglycemia, lactic acidosis, weight/cardiovascular effects, and patient monitoring requirements.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_5_2',
    unit: 'Module 4.5: Major Drug Classifications — Hormones (4 hrs · Term II)',
    chapter: '4.5.2 Adrenocortical and Androgenic Steroids',
    topic: 'Adrenocortical Steroids (Glucocorticoids, Mineralocorticoids & Androgens)',
    competencyCode: 'HomUG-Mod.Phar 4.5.2',
    description:
      'Differentiation of glucocorticoids and mineralocorticoids, anti-inflammatory/immunosuppressive uses, HPA-axis suppression, and systemic adverse effects of chronic steroid therapy.',
    learningObjectives: [
      'Differentiate glucocorticoids (prednisone, dexamethasone) from mineralocorticoids in physiological action and therapeutic applications.',
      'Identify major indications (asthma, rheumatoid arthritis, autoimmune disorders, severe allergies) and androgenic steroid basics.',
      'Recognize long-term corticosteroid adverse effects (osteoporosis, hyperglycemia/diabetes, hypertension, Cushingoid features, infection risk, adrenal suppression) and tapering precautions.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_5_3',
    unit: 'Module 4.5: Major Drug Classifications — Hormones (4 hrs · Term II)',
    chapter: '4.5.3 Estrogens, Progesterone and Oral Contraceptive Pills (OCPs)',
    topic: 'Estrogens, Progesterone and OCPs',
    competencyCode: 'HomUG-Mod.Phar 4.5.3',
    description:
      'Physiological roles and pharmacological preparations of estrogens (estradiol, ethinyl estradiol), progestins, hormone replacement therapy, and combined/progestin-only oral contraceptives.',
    learningObjectives: [
      'Explain physiological functions of estrogens (secondary sexual characteristics, menstrual regulation, bone density) and progesterone (menstrual cycle, pregnancy maintenance).',
      'Identify common estrogen/progestin formulations and mechanisms of combined and progestin-only oral contraceptive pills (OCPs).',
      'Recognize major contraindications and adverse effects (thromboembolism, hypertension, hepatic/hormone-sensitive tumor risks).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Obstetrics & Gynaecology, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_5_4',
    unit: 'Module 4.5: Major Drug Classifications — Hormones (4 hrs · Term II)',
    chapter: '4.5.4 Vitamin D, Calcium & Drugs Affecting Calcium Balance',
    topic: 'Vitamin D, Calcium and Drugs Affecting Calcium Balance',
    competencyCode: 'HomUG-Mod.Phar 4.5.4',
    description:
      'Regulation of calcium-phosphate homeostasis, active Vitamin D forms (calcitriol, cholecalciferol), parathyroid hormone, calcitonin, and anti-osteoporotic agents such as bisphosphonates.',
    learningObjectives: [
      'Explain physiological roles of Vitamin D (calcitriol, cholecalciferol) in gut calcium/phosphate absorption and bone mineralization.',
      'Outline essential functions of calcium in bone structure, muscle contraction, nerve transmission, and coagulation.',
      'Classify drugs regulating calcium balance and bone resorption (calcium salts, Vitamin D analogues, bisphosphonates, calcitonin, PTH analogues) and their clinical uses in rickets, osteomalacia, and osteoporosis.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.6: CARDIOVASCULAR SYSTEM (CVS) — 2 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_6_1',
    unit: 'Module 4.6: Major Drug Classifications — Cardiovascular System (2 hrs · Term II)',
    chapter: '4.6.1 Treatment of Hypertension',
    topic: 'Treatment of Hypertension',
    competencyCode: 'HomUG-Mod.Phar 4.6.1',
    description:
      'Etiology of primary vs secondary hypertension and major antihypertensive drug classes including diuretics, ACE inhibitors, ARBs, calcium channel blockers, and beta-blockers.',
    learningObjectives: [
      'Differentiate primary (essential) hypertension from secondary hypertension (renal artery stenosis, endocrine disorders).',
      'Classify major antihypertensive drug classes (thiazide diuretics, ACE inhibitors, ARBs, CCBs, beta-blockers, alpha-blockers, central sympatholytics) with mechanisms of action.',
      'Recognize compelling indications, key adverse effects, and blood-pressure monitoring goals.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_6_2',
    unit: 'Module 4.6: Major Drug Classifications — Cardiovascular System (2 hrs · Term II)',
    chapter: '4.6.2 Drugs for Angina and Myocardial Infarction (MI)',
    topic: 'Angina and Myocardial Infarction (MI) Pharmacotherapy',
    competencyCode: 'HomUG-Mod.Phar 4.6.2',
    description:
      'Types of angina (stable, unstable, Prinzmetal variant), anti-anginal drugs (nitrates, beta-blockers, CCBs), and emergency/secondary-prevention pharmacotherapy in myocardial infarction.',
    learningObjectives: [
      'Differentiate stable angina, unstable angina (ACS), and Prinzmetal (vasospastic) angina and state goals of therapy.',
      'Explain mechanisms and uses of nitrates (including nitrate tolerance), beta-blockers, and calcium channel blockers in myocardial oxygen supply-demand balance.',
      'Outline core pharmacological agents in MI management (antiplatelets, anticoagulants, thrombolytics, statins, ACE inhibitors, beta-blockers).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_6_3',
    unit: 'Module 4.6: Major Drug Classifications — Cardiovascular System (2 hrs · Term II)',
    chapter: '4.6.3 Cardiac Glycosides and Drugs for Heart Failure',
    topic: 'Cardiac Glycosides and Drugs for Heart Failure',
    competencyCode: 'HomUG-Mod.Phar 4.6.3',
    description:
      'Mechanism of digoxin (Na+/K+-ATPase inhibition), digitalis toxicity monitoring, and disease-modifying drugs for heart failure (ACEi/ARBs, beta-blockers, MRAs, diuretics).',
    learningObjectives: [
      'Explain the positive inotropic mechanism of digoxin via Na+/K+-ATPase inhibition and increased intracellular calcium availability.',
      'Identify clinical features, predisposing factors (hypokalemia, renal impairment), and management of digitalis toxicity.',
      'Classify core heart failure medications (diuretics, ACE inhibitors/ARBs, beta-blockers, aldosterone antagonists, vasodilators) and their hemodynamic benefits.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_6_4',
    unit: 'Module 4.6: Major Drug Classifications — Cardiovascular System (2 hrs · Term II)',
    chapter: '4.6.4 Hypolipidemic Drugs',
    topic: 'Hypolipidemic Drugs',
    competencyCode: 'HomUG-Mod.Phar 4.6.4',
    description:
      'HMG-CoA reductase inhibitors (statins) and adjunct lipid-lowering classes (ezetimibe, fibrates, bile acid sequestrants, PCSK9 inhibitors) in dyslipidemia and cardiovascular risk reduction.',
    learningObjectives: [
      'Explain the mechanism and lipid benefits of statins (atorvastatin, rosuvastatin, simvastatin) in inhibiting HMG-CoA reductase, reducing LDL (20–60%), and stabilizing atherosclerotic plaques.',
      'Classify non-statin hypolipidemic drugs (fibrates, ezetimibe, bile acid resins, niacin, PCSK9 inhibitors) by primary lipid target.',
      'Recognize statin adverse effects (myopathy, hepatotoxicity) and CYP3A4 interactions.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.7: RENAL SYSTEM — 2 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_7_1',
    unit: 'Module 4.7: Major Drug Classifications — Renal System (2 hrs · Term II)',
    chapter: '4.7.1 Diuretics and Antidiuretics',
    topic: 'Diuretics and Antidiuretics',
    competencyCode: 'HomUG-Mod.Phar 4.7.1',
    description:
      'Site-specific nephron classification of diuretics (thiazides, loop diuretics, potassium-sparing, osmotic, carbonic anhydrase inhibitors) and antidiuretic agents (vasopressin/desmopressin).',
    learningObjectives: [
      'Classify diuretics by nephron site of action: thiazides (hydrochlorothiazide, chlorthalidone — DCT Na+/Cl- symporter), loop diuretics (furosemide — thick ascending limb), potassium-sparing diuretics, osmotic diuretics (mannitol), and acetazolamide.',
      'Explain therapeutic indications (hypertension, edema, heart failure, raised intracranial pressure) and electrolyte disturbances (hypokalemia, hyperkalemia, hyponatremia, hyperuricemia).',
      'Outline mechanisms and uses of antidiuretics (ADH/vasopressin, desmopressin) in diabetes insipidus.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.8: BLOOD — 1 Lecture Hour (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_8_1',
    unit: 'Module 4.8: Major Drug Classifications — Blood (1 hr · Term II)',
    chapter: '4.8.1 Hematinics (Iron Deficiency & Megaloblastic Anemia)',
    topic: 'Hematinics — Treatment of Iron Deficiency Anemia and Megaloblastic Anemia',
    competencyCode: 'HomUG-Mod.Phar 4.8.1',
    description:
      'Pharmacology of oral and parenteral iron preparations, Vitamin B12 (cyanocobalamin/hydroxocobalamin), folic acid, and erythropoiesis-stimulating agents in nutritional anemias.',
    learningObjectives: [
      'Describe absorption, oral vs parenteral formulations, adverse effects, and toxicity of iron preparations in iron deficiency anemia.',
      'Explain the roles of Vitamin B12 and folic acid in erythropoiesis and the critical precaution against masking B12 neuropathy with folic acid alone in megaloblastic anemia.',
      'Summarize clinical indications and monitoring of hematinic therapy.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology',
  }),

  // =========================================================================
  // MODULE 4.9: GASTROINTESTINAL TRACT (GIT) — 4 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_9_1',
    unit: 'Module 4.9: Major Drug Classifications — GIT (4 hrs · Term II)',
    chapter: '4.9.1 Drugs for Peptic Ulcer and GERD',
    topic: 'Drugs for Peptic Ulcer and GERD',
    competencyCode: 'HomUG-Mod.Phar 4.9.1',
    description:
      'Pathophysiology of mucosal acid-pepsin imbalance (H. pylori, NSAIDs) and pharmacological classes including PPIs, H2 blockers, antacids, mucosal protectants, and H. pylori eradication regimens.',
    learningObjectives: [
      'Explain aggressive vs mucosal protective factors in peptic ulcer disease (PUD) and GERD.',
      'Describe mechanisms and examples of Proton Pump Inhibitors (omeprazole, lansoprazole, esomeprazole, pantoprazole, rabeprazole — irreversible H+/K+-ATPase inhibition), H2 receptor antagonists, antacids, sucralfate, and prostaglandin analogues.',
      'Outline principles of H. pylori eradication therapy and long-term PPI safety considerations.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Gastroenterology, Medicine',
  }),
  pharNode({
    id: 'node_phar_4_9_2',
    unit: 'Module 4.9: Major Drug Classifications — GIT (4 hrs · Term II)',
    chapter: '4.9.2 Drugs for Constipation and Diarrhea',
    topic: 'Drugs for Constipation and Diarrhea',
    competencyCode: 'HomUG-Mod.Phar 4.9.2',
    description:
      'Classification of laxatives (bulk-forming, osmotic, stool softeners, stimulants) and antidiarrheal management centered on ORS rehydration plus antimotility and antisecretory agents.',
    learningObjectives: [
      'Classify laxatives: bulk-forming (psyllium, methylcellulose, polycarbophil), osmotic laxatives, stool softeners, and stimulant laxatives with indications and abuse precautions.',
      'Emphasize oral rehydration therapy (ORS) and zinc supplementation as cornerstone management in acute diarrhea.',
      'Outline indications and contraindications of antimotility agents (loperamide) in infectious vs non-infectious diarrhea.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Gastroenterology, Medicine',
  }),
  pharNode({
    id: 'node_phar_4_9_3',
    unit: 'Module 4.9: Major Drug Classifications — GIT (4 hrs · Term II)',
    chapter: '4.9.3 Antiemetics',
    topic: 'Antiemetics',
    competencyCode: 'HomUG-Mod.Phar 4.9.3',
    description:
      'Central (CTZ, medullary vomiting center, vestibular) and peripheral (GI serotonin, dopamine, substance P) emetic pathways and receptor-targeted antiemetic drug classes.',
    learningObjectives: [
      'Explain central (CTZ, vestibular, medullary vomiting center) and peripheral GI mechanisms of nausea and vomiting involving 5-HT, dopamine, histamine, acetylcholine, and substance P.',
      'Classify antiemetic drugs: 5-HT3 antagonists (ondansetron), dopamine antagonists/prokinetics (metoclopramide, domperidone), anticholinergics/antihistamines (motion sickness), and NK-1 antagonists.',
      'Match specific antiemetics to clinical etiologies (chemotherapy, motion sickness, postoperative, pregnancy) and recognize extrapyramidal or QT-prolongation risks.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Gastroenterology, Medicine',
  }),

  // =========================================================================
  // MODULE 4.10: CHEMOTHERAPY — 4 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_10_1',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.1 Sulfonamides and Cotrimoxazole',
    topic: 'Sulfonamides and Cotrimoxazole',
    competencyCode: 'HomUG-Mod.Phar 4.10.1',
    description:
      'Sequential folate-pathway blockade by sulfonamides (dihydropteroate synthase inhibition) and trimethoprim-sulfamethoxazole (cotrimoxazole) synergism, uses, and adverse reactions.',
    learningObjectives: [
      'Explain the bacteriostatic mechanism of sulfonamides as competitive inhibitors of dihydropteroate synthase blocking PABA incorporation.',
      'Describe synergistic sequential folate blockade in cotrimoxazole (trimethoprim + sulfamethoxazole) converting bacteriostatic agents into bactericidal action.',
      'Identify clinical indications (UTIs, Pneumocystis jirovecii prophylaxis/treatment) and adverse effects (crystalluria, Stevens-Johnson syndrome, kernicterus, hemolysis in G6PD deficiency).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_2',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.2 Quinolones',
    topic: 'Quinolones (Fluoroquinolones)',
    competencyCode: 'HomUG-Mod.Phar 4.10.2',
    description:
      'Synthetic bactericidal antibiotics targeting bacterial DNA gyrase (topoisomerase II) and topoisomerase IV, generation-wise classification, spectrum, and safety warnings.',
    learningObjectives: [
      'Explain bacterial DNA replication inhibition via DNA gyrase (gram-negative) and topoisomerase IV (gram-positive).',
      'Classify first- to fourth-generation quinolones (nalidixic acid, ciprofloxacin, ofloxacin, levofloxacin, moxifloxacin) with antimicrobial spectrum and therapeutic uses.',
      'Recognize characteristic adverse effects (tendinitis/tendon rupture, QT prolongation, cartilage toxicity in children/pregnancy, CNS effects) and divalent cation chelation interactions.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_3',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.3 Beta-Lactam Antibiotics',
    topic: 'Beta-Lactam Antibiotics',
    competencyCode: 'HomUG-Mod.Phar 4.10.3',
    description:
      'Cell-wall synthesis inhibitors covering natural penicillins, penicillinase-resistant penicillins, aminopenicillins, extended-spectrum penicillins, cephalosporins, carbapenems, and beta-lactamase inhibitors.',
    learningObjectives: [
      'Classify penicillins: natural (Penicillin G, V), penicillinase-resistant (methicillin, nafcillin, oxacillin), aminopenicillins (amoxicillin, ampicillin), and antipseudomonal penicillins with bacterial spectrum.',
      'Summarize cephalosporin generations, carbapenems, monobactams, and beta-lactamase inhibitor combinations (e.g., amoxicillin-clavulanate).',
      'Recognize hypersensitivity/anaphylaxis reactions, cross-reactivity considerations, and antimicrobial resistance mechanisms.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_4',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.4 Tetracyclines and Chloramphenicol',
    topic: 'Tetracyclines and Chloramphenicol',
    competencyCode: 'HomUG-Mod.Phar 4.10.4',
    description:
      'Broad-spectrum bacteriostatic protein synthesis inhibitors acting on 30S (tetracyclines) and 50S (chloramphenicol) bacterial ribosomes, duration classes, clinical uses, and characteristic toxicities.',
    learningObjectives: [
      'Explain 30S ribosomal binding by tetracyclines and classify short-acting (tetracycline), intermediate-acting (demeclocycline), and long-acting (doxycycline, minocycline) agents.',
      'Identify clinical uses (atypical respiratory infections, rickettsial/chlamydial diseases, acne) and toxicities (tooth discoloration/bone deposition in children and pregnancy, photosensitivity, chelation with calcium/antacids).',
      'Outline chloramphenicol 50S inhibition, narrow clinical indications, and severe toxicities (bone marrow suppression/aplastic anemia, neonatal gray baby syndrome).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_5',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.5 Aminoglycosides',
    topic: 'Aminoglycosides',
    competencyCode: 'HomUG-Mod.Phar 4.10.5',
    description:
      'Bactericidal 30S ribosomal inhibitors exhibiting concentration-dependent killing and post-antibiotic effect (PAE), spectrum against aerobic gram-negative bacilli, and nephro/ototoxicity monitoring.',
    learningObjectives: [
      'Explain irreversible 30S ribosomal binding causing mRNA misreading, defective proteins, and bactericidal membrane disruption.',
      'Define concentration-dependent killing and post-antibiotic effect (PAE) underlying once-daily dosing regimens.',
      'Identify common aminoglycosides (gentamicin, amikacin, streptomycin, tobramycin) and major toxicities (nephrotoxicity, vestibular/cochlear ototoxicity, neuromuscular blockade).',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_6',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.6 Antitubercular and Antileprosy Drugs',
    topic: 'Antitubercular Drugs and Antileprosy Drugs',
    competencyCode: 'HomUG-Mod.Phar 4.10.6',
    description:
      'First-line and second-line antitubercular pharmacotherapy (including MDR-TB agents) and multidrug therapy (MDT) for leprosy.',
    learningObjectives: [
      'Classify first-line antitubercular drugs (isoniazid, rifampin, pyrazinamide, ethambutol) and key adverse effects (hepatotoxicity, peripheral neuropathy, optic neuritis, orange-red secretions, CYP induction).',
      'Identify second-line drugs used in MDR-TB (levofloxacin, moxifloxacin, amikacin, kanamycin, linezolid, bedaquiline) and principles of combination therapy to prevent resistance.',
      'Outline multidrug therapy (MDT) drugs for leprosy (dapsone, rifampin, clofazimine) and management of lepra reactions.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),
  pharNode({
    id: 'node_phar_4_10_7',
    unit: 'Module 4.10: Major Drug Classifications — Chemotherapy (4 hrs · Term II)',
    chapter: '4.10.7 Antimalarial Drugs',
    topic: 'Antimalarial Drugs',
    competencyCode: 'HomUG-Mod.Phar 4.10.7',
    description:
      'Stage-specific classification of antimalarials (blood/tissue schizonticides, gametocides, sporontocides) and evidence-based regimens for P. vivax, P. ovale, and chloroquine-resistant P. falciparum.',
    learningObjectives: [
      'Classify antimalarial drugs by parasite lifecycle stage (blood schizonticides, tissue schizonticides, gametocides, sporontocides) and key agents (chloroquine, artemisinin derivatives, quinine, mefloquine, primaquine, proguanil, pyrimethamine, atovaquone).',
      'Outline standard treatment regimens: chloroquine + primaquine for uncomplicated P. vivax/P. ovale and Artemisinin-based Combination Therapy (ACT) for chloroquine-resistant P. falciparum.',
      'Recognize primaquine hemolysis risk in G6PD deficiency, cinchonism with quinine, and chemoprophylaxis principles.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Medicine, Physiology',
  }),

  // =========================================================================
  // MODULE 4.11: MISCELLANEOUS — 2 Lecture Hours (Term II)
  // =========================================================================
  pharNode({
    id: 'node_phar_4_11_1',
    unit: 'Module 4.11: Major Drug Classifications — Miscellaneous (2 hrs · Term II)',
    chapter: '4.11.1 Disinfectants',
    topic: 'Disinfectants',
    competencyCode: 'HomUG-Mod.Phar 4.11.1',
    description:
      'Mechanisms, antimicrobial spectrum, and purpose-based clinical selection of alcohols, halogens, aldehydes, oxidizing agents, and quaternary ammonium compounds.',
    learningObjectives: [
      'Identify major disinfectant classes: ethanol/isopropanol, sodium hypochlorite, glutaraldehyde, hydrogen peroxide, and quaternary ammonium compounds.',
      'Explain broad-spectrum mechanisms targeting microbial cell walls, membranes, and intracellular proteins/nucleic acids.',
      'Apply principles of high-, intermediate-, and low-level disinfection for clinical instruments, surfaces, and infection control.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Community Medicine, Microbiology',
  }),
  pharNode({
    id: 'node_phar_4_11_2',
    unit: 'Module 4.11: Major Drug Classifications — Miscellaneous (2 hrs · Term II)',
    chapter: '4.11.2 Vitamins',
    topic: 'Vitamins',
    competencyCode: 'HomUG-Mod.Phar 4.11.2',
    description:
      'Classification, dietary sources, deficiency disorders, therapeutic supplementation principles, and hypervitaminosis safety for fat-soluble and water-soluble vitamins.',
    learningObjectives: [
      'Classify fat-soluble (Vitamins A, D, E, K) and water-soluble (Vitamin C, B-complex) vitamins with physiological roles and major deficiency syndromes.',
      'Distinguish deficiency-based supplementation from high-dose therapeutic uses (e.g., Vitamin D in osteoporosis/rickets, Vitamin K in coagulopathy).',
      'Recognize safety considerations and toxicity risks of hypervitaminosis, particularly with fat-soluble vitamins A and D.',
    ],
    expectedOutcomes:
      'Domain: Knowledge and scholarship · Bloom/Guilbert: C1 · Priority: Must Know (MK).',
    integration: 'Physiology, Community Medicine',
  }),
];

/**
 * Official NCH CBDC Third BHMS curriculum nodes for the newly integrated & existing 3rd Prof subjects
 * so every one of the 9 Third BHMS subjects opens with verified syllabus content (zero dummy text).
 * Sources: https://nch.org.in/Third-bhms
 */
export const OTHER_THIRD_PROF_CURRICULUM_NODES: CurriculumNode[] = [
  // 1. Homoeopathic Materia Medica — III (HomUG-HMM-III)
  {
    id: 'node_hmm3_groups',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-HMM-III',
    subjectName: 'Homoeopathic Materia Medica',
    unit: 'Term I & II — Group Study, Remedy Relationships & Clinical Integration (150L + 50NL hrs)',
    chapter: 'Group Characters: Acids, Noble Metals, Ophidia, Spiders & Sarcodes',
    topic: 'Group Study, Remedy Relationship, Concordance & Concept of Diathesis',
    competencyCode: 'HomUG-HMM-III-1.1',
    description:
      'Integrate First and Second BHMS Materia Medica with clinical knowledge of Surgery, Gynaecology & Obstetrics, and Practice of Medicine; study group characters of Acid group, Noble metals, Natrum, Kali, Calcarea, Ophidia, Spiders, and Sarcodes.',
    learningObjectives: [
      'Recall entry behaviour of I and II BHMS Materia Medica and explain importance of group study, remedy relationship, concordance, and diathesis (7 hrs).',
      'Describe group characters of Sarcodes, Calcarea, Ophidia, Spider, Acids, Noble metals, Natrum, and Kali groups (16 hrs).',
      'Construct complete drug pictures for Term I (27 remedies incl. Argentum met., Aurum met., Conium, Graphites, Hydrastis, Iodum, Nitric acid, Platina) and Term II (incl. Actea spicata, Lachesis, Tabacum) medicines (125 hrs).',
    ],
    expectedOutcomes:
      'Student constructs clinical drug portraits integrating Surgery, ObGy, and Practice of Medicine; 150 Lecture + 50 Non-Lecture hours (35 Clinical + 15 Demonstrative).',
    millerLevel: 'Knows How',
    tlMethods: 'Interactive Lecture, Group Discussion, Drug Picture Presentation, Clinical OPD Integration',
    assessmentMethods: 'FUE: 1 Theory Paper (MCQ/SAQ/LAQ) + Practical/Viva + IA',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-HMM-III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },

  // 2. Organon of Medicine and Homoeopathic Philosophy — III (HomUG-OM-III)
  {
    id: 'node_om3_aphorisms',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-OM-III',
    subjectName: 'Organon of Medicine and Homoeopathic Philosophy',
    unit: 'Term I & II — Organon Aphorisms §146–209, §231–291 & Chronic Miasms (150L + 50NL hrs)',
    chapter: 'Actions of Medicine, Disease Management, Miasms & Susceptibility',
    topic: 'Hahnemann’s Preface/Introduction, Aphorisms §146–209, Chronic Miasms & Posology',
    competencyCode: 'HomUG-OM-III-1.1',
    description:
      'Study Hahnemann’s Preface and Introduction to Organon, Aphorisms §146–149 (actions of medicine), §150–209 (acute, chronic, surgical, one-sided, local, mental, and epidemic diseases), chronic miasmatic evolution, susceptibility, posology, and Hering’s Law of Cure.',
    learningObjectives: [
      'Correlate clinicopathological understanding with evolution of disease and chronic miasms in OPD/IPD cases (Kent Ch. 18–21, Roberts Ch. 22–31, Close Ch. 8).',
      'Apply Hahnemannian classification of disease and evaluate scope and limitations of Homoeopathy in surgical and one-sided diseases (§150–209).',
      'Apply susceptibility concepts to determine posology, interpret post-prescription remedy reactions, and differentiate palliation, suppression, and Hering’s Law of Cure.',
    ],
    expectedOutcomes:
      'Student applies Organon aphorisms and classical philosophy (Kent, Roberts, Stuart Close) to clinical case management; 150 Lecture + 50 Non-Lecture hours.',
    millerLevel: 'Knows How',
    tlMethods: 'Lecture, Classical Philosophy Seminar, Bedside Case Correlation',
    assessmentMethods: 'FUE: 1 Theory Paper + Practical/Viva + IA',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-OM-III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },

  // 3. Homoeopathic Repertory and Case Taking — III (HomUG-R-III)
  {
    id: 'node_rep3_casetaking',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-R-III',
    subjectName: 'Homoeopathic Repertory and Case Taking',
    unit: 'Term I — Case Taking & Case Processing (100L + 50NL hrs total)',
    chapter: 'Moderate Acute/Chronic Case Taking, Analysis, Evaluation & Totality',
    topic: 'Case Taking, Symptom Classification, Analysis & Evaluation (Boenninghausen, Kent, Boger)',
    competencyCode: 'HomUG-R-III-1.1',
    description:
      'Official Third BHMS Term I syllabus covering moderate acute and chronic homoeopathic case taking, classification of symptoms, case analysis, evaluation of symptoms, and construction of totality according to Dr. Boenninghausen, Dr. Kent, and Dr. Boger.',
    learningObjectives: [
      'Demonstrate structured homoeopathic case taking in moderate acute (2 hrs) and moderate chronic cases (3 hrs).',
      'Classify symptoms systematically (3 hrs) and analyze/evaluate cases according to the philosophies of Dr. Boenninghausen, Dr. Kent, and Dr. Boger.',
      'Construct the totality of symptoms under each classical school and identify the medium, method, process, and technique of repertorisation.',
    ],
    expectedOutcomes:
      'Student processes moderate clinical cases from case recording to structured repertorial totality; 100 Lecture + 50 Non-Lecture hours (35 Clinical + 15 Demonstrative).',
    millerLevel: 'Knows How',
    tlMethods: 'Lecture, Clinical Case Demonstration, Rubric Hunting Exercises, Tutorials',
    assessmentMethods: 'FUE: 1 Theory Paper + Practical/Repertorisation & Viva + IA',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-R-III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_rep3_kent_bbcr',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-R-III',
    subjectName: 'Homoeopathic Repertory and Case Taking',
    unit: 'Term II — Classical Repertories & Clinical Rubric Location',
    chapter: 'Kent’s Repertory & Boger Boenninghausen’s Characteristics and Repertory (BBCR)',
    topic: 'Philosophical Background, Construction, Scope, Limitations & Clinical Rubrics',
    competencyCode: 'HomUG-R-III-2.1',
    description:
      'In-depth Third BHMS Term II study of Kent’s Repertory of the Homoeopathic Materia Medica (15 hrs), Boger Boenninghausen’s Characteristics and Repertory — BBCR (15 hrs), and rubric localization for Gynaecology, Obstetrics, Surgery, Practice of Medicine, and miasms.',
    learningObjectives: [
      'Explain the philosophical background, plan, construction, scope, limitations, and utility of Kent’s Repertory (15 hrs).',
      'Explain the philosophical background, construction, scope, limitations, and utility of BBCR (15 hrs).',
      'Identify chapters and locate clinical rubrics related to Gynaecology, Obstetrics, Surgery, Practice of Medicine, and miasmatic expressions (5+ hrs).',
    ],
    expectedOutcomes:
      'Student accurately navigates Kent’s Repertory and BBCR during clinical postings, rubric hunting exercises, and university practical exams.',
    millerLevel: 'Shows How',
    tlMethods: 'Repertory Workshop, Rubric Hunting Practical, Case-Based Learning',
    assessmentMethods: 'FUE: Theory Paper + Practical Repertorisation Sheet + Viva + IA',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-R-III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },

  // 4. Practice of Medicine — III BHMS (HomUG-PM-II) — Separate from Pharmacology!
  {
    id: 'node_pm2_term1',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-PM-II',
    subjectName: 'Practice of Medicine',
    unit: 'Term I — Pulmonary, Urogenital & Fluid-Electrolyte Medicine (52 Lecture Hours)',
    chapter: 'Pulmonary Disorders, Kidney Diseases & Water-Electrolyte Balance',
    topic: 'Pulmonary Disorders (30h), Urogenital/Renal Diseases (15h) & Fluid-Electrolyte Balance (7h)',
    competencyCode: 'HomUG-PM-II-T1',
    description:
      'Official Third BHMS Practice of Medicine Term I systemic curriculum (120L + 100NL = 220 total hrs; IA assessed in III BHMS and carried forward to IV BHMS FUE). Covers respiratory diseases, renal/urogenital medicine, and fluid-electrolyte/acid-base disorders with homoeopathic therapeutics.',
    learningObjectives: [
      'Pulmonary Disorders (30 hrs): Asthma, COPD, pneumonia, bronchiectasis, lung abscess, pulmonary TB, occupational lung disease, sarcoidosis, pulmonary embolism, pleurisy/effusion, pneumothorax, empyema, ILD, neoplasia, SARS & homoeopathic therapeutics.',
      'Urogenital / Renal Diseases (15 hrs): Renal symptomatology & RFTs, UTIs/pyelonephritis, acute & chronic renal failure, renal vascular disease, nephrolithiasis/obstructive uropathy, tubulo-interstitial & cystic kidney diseases, tumours & therapeutics.',
      'Water & Electrolyte Balance (7 hrs): Clinical approach to hypo/hypernatremia, hypo/hyperkalemia, hypo/hyperphosphatemia, metabolic and respiratory acidosis/alkalosis & therapeutics.',
    ],
    expectedOutcomes:
      'Student correlates systemic clinical medicine with homoeopathic therapeutics; assessed in III BHMS via PA I (20m), TT I (100m Clinical/Viva), PA II (20m), TT II (100m Clinical/Viva) — carried forward as IA to IV BHMS FUE.',
    millerLevel: 'Shows How',
    tlMethods: 'Lecture (120h total), Clinical Bedside Postings (70h), Demonstrative Seminars & Spotting (30h)',
    assessmentMethods: 'Internal Assessment in III BHMS (PA I/II + TT I/II Bedside/Spotting/Viva; carried to IV BHMS FUE)',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-PM-II)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
  {
    id: 'node_pm2_term2',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-PM-II',
    subjectName: 'Practice of Medicine',
    unit: 'Term II — Digestive, Hepatobiliary-Pancreatic & Endocrine-Metabolic Medicine (68 Lecture Hours)',
    chapter: 'GIT & Peritoneum, Liver-Gallbladder-Pancreas & Endocrine-Metabolic Disorders',
    topic: 'Digestive System (23h), Hepatobiliary & Pancreas (20h) & Endocrine-Metabolic Disorders (25h)',
    competencyCode: 'HomUG-PM-II-T2',
    description:
      'Official Third BHMS Practice of Medicine Term II systemic curriculum covering gastrointestinal, hepatobiliary/pancreatic, and endocrine/metabolic medicine integrated with individualized homoeopathic therapeutics.',
    learningObjectives: [
      'Digestive System & Peritoneum (23 hrs): Hiatus hernia, GERD/esophagitis, acute/chronic gastritis, peptic ulcers, gastric carcinoma, malabsorption (coeliac, lactose intolerance), IBS, IBD (UC, Crohn’s), abdominal TB, bowel neoplasia, anorectal disorders, diverticulitis & therapeutics.',
      'Liver, Gallbladder & Pancreas (20 hrs): Clinical hepatobiliary approach, acute viral & chronic hepatitis, alcoholic liver disease, cirrhosis/portal hypertension, biliary & pancreatic disorders & therapeutics.',
      'Endocrine & Metabolic Disorders (25 hrs): Hypo/hyperthyroidism (Graves’, Hashimoto’s), simple/multinodular goitre, parathyroid & calcium disorders, adrenal disorders (Cushing’s, pheochromocytoma, Addison’s), pituitary disorders (dwarfism, acromegaly, Nelson’s), diabetes & therapeutics.',
    ],
    expectedOutcomes:
      'Student performs structured systemic GI, hepatobiliary, and endocrine history-taking, bedside examination, investigation interpretation, and homoeopathic case integration.',
    millerLevel: 'Shows How',
    tlMethods: 'Lecture, OPD/IPD Bedside Case Teaching, Clinical Spotting & Assignments',
    assessmentMethods: 'Internal Assessment in III BHMS (PA II + TT II Clinical/Practical & Viva)',
    curriculumVersion: 'NCH CBDC Third BHMS (HomUG-PM-II)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },

  // 9. Yoga for Health Promotion — III BHMS (HomUG-YOGA-III)
  {
    id: 'node_yoga3_clinical',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-YOGA-III',
    subjectName: 'Yoga for Health Promotion',
    unit: 'Third BHMS Clinical Yoga & Homoeopathic Integration — 20 Hours (Theory & Practical)',
    chapter: 'Clinical Yoga Therapy, Lifestyle Disorders, Prana & Vital Force',
    topic: '10 Official Third BHMS Topics: Yoga Therapy, Lifestyle Disorders & Integration with Homoeopathy',
    competencyCode: 'HomUG-YOGA-III-1.1',
    description:
      'Official 20-hour Third BHMS NCH CBDC curriculum emphasizing practical clinical yoga therapy, yogic management of lifestyle disorders, Indian cultural/historical context, Prana and Vital Force correlation, and integration of yoga in homoeopathic treatment.',
    learningObjectives: [
      'Advance yoga practices (2 hrs), Yoga therapy and application (2 hrs), and Teaching and practical skills (2 hrs).',
      'Yogic management of lifestyle disorders (2 hrs) and Importance of yoga in Homoeopathy (5 hrs).',
      'Indian culture and historical concept of yoga (2 hrs), Concept of Prana and Vital force (1 hr), Guided meditation sessions (1 hr), Core concepts & principles of yoga (2 hrs), and Practical application of yoga principles in homoeopathic treatment (1 hr).',
    ],
    expectedOutcomes:
      'Student becomes competent in applying practical yoga therapy and lifestyle guidance alongside homoeopathic management across disease conditions (20 hours total).',
    millerLevel: 'Shows How',
    tlMethods: 'Theory Lectures, Practical Yoga Demonstrations, Guided Meditation Sessions',
    assessmentMethods: 'Mandatory Non-Exam / Internal Practical Assessment',
    curriculumVersion: 'NCH CBDC Third BHMS (Hom UG-YOGA III)',
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
  },
];

/**
 * Official NCH Syllabus Guide Note for Essentials of Pharmacology (HomUG-Mod.Phar)
 * Strictly sourced from https://nch.org.in/upload/Essentials%20of%20Pharmacology.pdf
 */
export const PHARMACOLOGY_OFFICIAL_NOTES: StudyNote[] = [
  {
    id: 'note_phar_nch_syllabus_blueprint',
    streamId: 'homoeopathy',
    profYear: 'third_prof',
    subjectCode: 'HomUG-Mod.Phar',
    subjectName: PHAR_SUBJECT_NAME,
    unit: 'Module 1: Pharmacology (Introduction) — 5 Lecture Hours · Term I',
    chapter: '1.1 Introduction to Pharmacology',
    topic: 'Official NCH CBDC Syllabus, Teaching Hours, Assessment Blueprint & Textbooks',
    competencyCode: 'HomUG-Mod.Phar 1.1',
    title: 'Essentials of Pharmacology (HomUG-Mod.Phar): Official NCH Syllabus & Exam Blueprint',
    category: 'Exam-Oriented Notes',
    format: 'typed',
    accessTier: 'free',
    summary:
      'Verified NCH Third BHMS Professional syllabus overview for Essentials of Pharmacology including Term I & II teaching hours (45 hrs), FUE marks blueprint (100 marks), and official recommended textbooks.',
    content: `## 1. Official Course Profile (NCH CBDC — Third BHMS Professional)
- **Subject Name**: Essentials of Pharmacology
- **Official Course Code**: \`HomUG-Mod.Phar\` (FUE Paper Code: \`Hom.UG-Mod.Phar-I\`)
- **Total Teaching Hours**: **45 Lecture Hours** (Term I: 26 hours · Term II: 19 hours)
- **Official NCH Source**: [NCH Third BHMS Essentials of Pharmacology PDF](https://nch.org.in/upload/Essentials%20of%20Pharmacology.pdf)

## 2. Term-Wise Teaching Hours Division (45 Hours Total)
| Term | Module / Sub-Module | Lecture Hours |
| :--- | :--- | :---: |
| **Term I** | Module 1: Pharmacology (Introduction) | 5 |
| **Term I** | Module 2: Pharmacokinetics | 5 |
| **Term I** | Module 3: Pharmacodynamics | 5 |
| **Term I** | Module 4.1: ANS and Autacoids | 4 |
| **Term I** | Module 4.2: NSAID, Drugs used in RA and Gout | 2 |
| **Term I** | Module 4.3: CNS | 2 |
| **Term I** | Module 4.4: Respiratory System | 3 |
| **Term II** | Module 4.5: Hormones | 4 |
| **Term II** | Module 4.6: Cardiovascular System (CVS) | 2 |
| **Term II** | Module 4.7: Renal System | 2 |
| **Term II** | Module 4.8: Blood | 1 |
| **Term II** | Module 4.9: Gastrointestinal Tract (GIT) | 4 |
| **Term II** | Module 4.10: Chemotherapy | 4 |
| **Term II** | Module 4.11: Miscellaneous (Disinfectants & Vitamins) | 2 |
| **Total** | **All 4 Modules (42 Official Competencies)** | **45 Hours** |

## 3. Final University Examination (FUE) & Assessment Scheme (100 Marks)
- **Theory Paper (1 Paper — 50 Marks)**:
  - **Q.1 Multiple Choice Questions (MCQ)**: 5 compulsory questions × 1 mark = **5 marks** *(Themes A, D, F)*
  - **Q.2 Short Answer Questions (SAQ)**: 3 compulsory questions × 5 marks = **15 marks** *(Themes B, G, I)*
  - **Q.3 Long Answer Questions (LAQ)**: 3 compulsory questions × 10 marks = **30 marks** *(Themes C, E, H)*
- **Viva-Voce**: **40 Marks**
- **Internal Assessment (IA)**: **10 Marks** — calculated from PA I (5m Viva, end of 3 months) + TT I (25m Viva, end of 6 months) + PA II (5m Viva, end of 9 months): \`(PA1 + TT1 + PA2) / 35 × 10\`
- **Grand Total**: **100 Marks**

## 4. Theme-Wise Question Distribution (Theory — 50 Marks)
- **Theme A** (2m): Introduction to Pharmacology
- **Theme B** (5m): Pharmacokinetics & Pharmacodynamics
- **Theme C** (10m): ANS and Autacoids
- **Theme D** (2m): NSAID
- **Theme E** (10m): CNS & Respiratory System
- **Theme F** (1m): Renal System
- **Theme G** (5m): Blood
- **Theme H** (10m): GIT
- **Theme I** (5m): Hormones, CVS, Chemotherapy & Miscellaneous

## 5. Official NCH Recommended Textbooks
1. **Rang & Dale’s Pharmacology**
2. **Goodman & Gilman’s The Pharmacological Basis of Therapeutics**
3. **K.D. Tripathi** — *Essentials of Medical Pharmacology*
4. **Katzung’s Basic & Clinical Pharmacology**`,
    handwrittenRef: '',
    bibliography:
      'National Commission for Homoeopathy (NCH), Competency Based Dynamic Curriculum for Third BHMS Professional Course — Essentials of Pharmacology (HomUG-Mod.Phar), Ministry of AYUSH, Govt. of India.',
    version: 'v1.0 (Official NCH CBDC)',
    allowPrint: true,
    approvalStatus: 'published',
    authorUid: 'academy_editorial',
    authorName: 'AYUSH Universe Academic Editorial Board',
    updatedLabel: '2026-12-08',
  },
];
