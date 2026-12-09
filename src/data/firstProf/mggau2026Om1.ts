import type { UniversityPyqPaper } from '../../types/academy';
import type { UniversityPyqSolutionRecord } from '../verifiedUniversityPapers';

export const MGGAU_2026_OM1_PAPER: UniversityPyqPaper = {
  id: 'mggau-2026-bhms-1st-homug-om-1',
  streamId: 'homoeopathy',
  course: 'BHMS',
  profYear: 'first_prof',
  universityName: 'Mahayogi Guru Gorakhnath AYUSH University, Gorakhpur',
  examYear: 2026,
  examSession: 'Not Specified on Paper',
  examType: 'Not Specified',
  paperNumber: 'HomUG-OM-1',
  subjectCode: 'HomUG-OM-I',
  subjectName: 'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology',
  title:
    'Organon of Medicine, Homoeopathic Philosophy & Fundamentals of Psychology (HomUG-OM-1) — B.H.M.S. Ist Professional Examination 2026',
  pdfUrl: '',
  pdfFileName: 'MGGAU-BHMS-1st-Prof-2026-HomUG-OM-1-Organon-of-Medicine-and-Psychology.pdf',
  fileSizeBytes: 0,
  notes:
    'Pipri, Bhathat, Gorakhpur · Time: 3 Hours · Min Marks: 50, Max Marks: 100 · Subject Code: HomUG-OM-1 · 10 MCQs + 13 Subjective Questions (8 SAQ + 5 LAQ)',
  approvalStatus: 'published',
  authorUid: 'verified-university-upload',
};

const MGGAU_2026_OM1_VERBATIM = `MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY
Pipri, Bhathat, Gorakhpur.
B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026
Subject Code – HomUG-OM-1
Paper Name– Organon of Medicine
Time : 3 Hours]                                                [Minimum Marks : 50, Maximum Marks : 100

Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.

Section-A
(Multiple Choice Questions)
This section consists of 10 questions. All questions are compulsory. Each question carries 01 mark.

1. Who is father of Homoeopathy in India:-
a. Hahnemann
b. Hering
c. R.L. Dutta
d. M.L. Sircar

2. Causa occasional is discussed in which aphorism:-
a. 9
b. 7
c. 4
d. 6

3. In which year Homoeopathy was discovered:-
a. 1790
b. 1792
c. 1796
d. 1810

4. 5th Edition of Organon was Published in which year:-
a. 1830
b. 1842
c. 1833
d. 1831

5. Theory of Drug dynamization was introduced in which edition of Organon:-
a. 2nd edition
b. 3rd edition
c. 4th edition
d. 5th edition

6. First laboratory of experimental psychology was established at:-
a. Leipzig
b. Munich
c. Zurich
d. Saxony

7. Psychology is the scientific study of _____ and _____.
a. Behaviour, mental processes
b. Mental illness, Mental health
c. Physical states, mental states
d. Thoughts, behaviour

8. Which part of the brain transfers short-term memory to long-term memory:-
a. Cerebellum
b. Hippocampus
c. Amygdala
d. Thalamus

9. Growth primarily refers to:-
a. Cognitive Skills
b. Social- emotional changes
c. Moral understanding
d. Measurable physical [changes — line-wrapped below option b on original print; Needs Verification]

10. What is key difference between growth and development?
a. Growth is continuous and development is static
b. Growth is static and development is continuous
c. Growth stops and development continues
d. Both are same

Section – B
Short Answer Question
All questions are compulsory. Each question carries 05 marks.

11. Logic in Homoeopathy.
12. Dark ages of medicine.
13. Diet and regimen during drug proving.
14. Schools of Psychology.
15. Describe behavior and its types.
16. What is motivation. Differentiate between intrinsic and extrinsic motivation.
17. What is stress. Describe different coping mechanism from. [Needs Verification — sentence ends abruptly on original print]
18. Role of Psychology in Healthcare system.

Section- C
Long Answer Question
All questions are compulsory. Each question carries 10 Makrs.

19. Discuss the Theory of Drug Dynamization in detail.
20. What is Vital force? Discuss the role of Vital force in health and diseases.
21. What is Emotion? Discuss its types, characteristics and changes in physiology in different emotional states.
22. How does developmental psychology play an integral role on various stages of Individual's life? [Needs Verification — partial handwritten pen overlay on original scan]
23. Role of Psychology in Healthcare system [Needs Verification — printed twice consecutively on original sheet and repeats Q.18 topic]

*****`;

export const MGGAU_2026_OM1_SOLUTION: UniversityPyqSolutionRecord = {
  paperId: MGGAU_2026_OM1_PAPER.id,
  header: {
    universityLine: 'MAHAYOGI GURU GORAKHNATH AYUSH UNIVERSITY',
    locationLine: 'Pipri, Bhathat, Gorakhpur.',
    examLine: 'B.H.M.S. Ist PROFESSIONAL EXAMINATION-2026',
    subjectCodeLine: 'Subject Code – HomUG-OM-1',
    paperNameLine: 'Paper Name– Organon of Medicine',
    timeLine: 'Time : 3 Hours]',
    marksLine: '[Minimum Marks : 50, Maximum Marks : 100',
    generalNote:
      'Note : This paper contains 3 Sections : A, B & C. Read the instructions carefully given before each section.',
  },
  originalPageImages: [
    {
      label: 'Original Question Paper — Page 1 (Header & Section A: Q1–Q8)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.00_2b0a0c71.jpeg',
    },
    {
      label: 'Original Question Paper — Page 2 (Section A: Q9–Q10, Section B & Section C)',
      url: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_22.40.00__1__24de7b32.jpeg',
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
        question: 'Who is father of Homoeopathy in India:-',
        options: [
          { key: 'a', text: 'Hahnemann' },
          { key: 'b', text: 'Hering' },
          { key: 'c', text: 'R.L. Dutta' },
          { key: 'd', text: 'M.L. Sircar' },
        ],
        correctOption: 'd',
        correctAnswer: 'M.L. Sircar',
        explanation:
          'Dr. Mahendra Lal Sircar (1833–1904) is revered as the Father of Homoeopathy in India. An eminent allopathic physician (second MD of Calcutta Medical College), he publicly embraced Homoeopathy in 1867, founded the Calcutta Journal of Medicine (1868), and established the Indian Association for the Cultivation of Science (1876).',
        reference: 'History of Homoeopathy in India — Dr. B.K. Sarkar / Dr. A.K. Das',
      },
      {
        number: 2,
        question: 'Causa occasional is discussed in which aphorism:-',
        options: [
          { key: 'a', text: '9' },
          { key: 'b', text: '7' },
          { key: 'c', text: '4' },
          { key: 'd', text: '6' },
        ],
        correctOption: 'b',
        correctAnswer: '7',
        explanation:
          'In Aphorism 7 (and its famous footnote) of Organon of Medicine, Dr. Samuel Hahnemann discusses causa occasionalis — obvious exciting or maintaining causes (e.g., strong-smelling flowers causing fainting, foreign body in cornea, tight bandage, calculus) which a judicious physician must first remove before medicinal prescribing.',
        reference: 'S. Hahnemann — Organon of Medicine, Aphorism 7 & Footnote',
      },
      {
        number: 3,
        question: 'In which year Homoeopathy was discovered:-',
        options: [
          { key: 'a', text: '1790' },
          { key: 'b', text: '1792' },
          { key: 'c', text: '1796' },
          { key: 'd', text: '1810' },
        ],
        correctOption: 'c',
        correctAnswer: '1796',
        explanation:
          'While Hahnemann performed his landmark Cinchona bark self-experiment in 1790 while translating Cullen’s Materia Medica, 1796 is officially recognized as the birth/discovery year of Homoeopathy — the year Hahnemann published “Essay on a New Principle for Ascertaining the Curative Powers of Drugs” in Hufeland’s Journal. (1810 marks the 1st edition of Organon.)',
        reference: 'Organon of Medicine — Historical Milestones (B.K. Sarkar)',
      },
      {
        number: 4,
        question: '5th Edition of Organon was Published in which year:-',
        options: [
          { key: 'a', text: '1830' },
          { key: 'b', text: '1842' },
          { key: 'c', text: '1833' },
          { key: 'd', text: '1831' },
        ],
        correctOption: 'c',
        correctAnswer: '1833',
        explanation:
          'The 5th Edition of Organon of Medicine was published in 1833 (294 aphorisms). Key editions for BHMS exams: 1st (1810), 2nd (1819), 3rd (1824), 4th (1829), 5th (1833), and 6th (completed 1842, published posthumously in 1921).',
        reference: 'R.E. Dudgeon / Boericke — Editions of Organon of Medicine',
      },
      {
        number: 5,
        question: 'Theory of Drug dynamization was introduced in which edition of Organon:-',
        options: [
          { key: 'a', text: '2nd edition' },
          { key: 'b', text: '3rd edition' },
          { key: 'c', text: '4th edition' },
          { key: 'd', text: '5th edition' },
        ],
        correctOption: 'd',
        correctAnswer: '5th edition',
        explanation:
          'The formal Doctrine/Theory of Drug Dynamization (alongside the Doctrine of Vital Force) was introduced in the 5th Edition of Organon of Medicine (1833, Aphorism 269). Note: Hahnemann had used potentized dilutions earlier and later refined the 50-millesimal (LM) scale in the 6th edition (1842/1921).',
        reference: 'S. Hahnemann — Organon of Medicine, 5th Edition (1833), Aph. 269',
      },
      {
        number: 6,
        question: 'First laboratory of experimental psychology was established at:-',
        options: [
          { key: 'a', text: 'Leipzig' },
          { key: 'b', text: 'Munich' },
          { key: 'c', text: 'Zurich' },
          { key: 'd', text: 'Saxony' },
        ],
        correctOption: 'a',
        correctAnswer: 'Leipzig',
        explanation:
          'Wilhelm Wundt (Father of Experimental Psychology) established the world’s first formal laboratory of experimental psychology in 1879 at the University of Leipzig, Germany, marking the birth of psychology as an independent scientific discipline.',
        reference: 'Morgan & King — Introduction to Psychology (NCH HomUG-OM-I Syllabus)',
      },
      {
        number: 7,
        question: 'Psychology is the scientific study of _____ and _____.',
        options: [
          { key: 'a', text: 'Behaviour, mental processes' },
          { key: 'b', text: 'Mental illness, Mental health' },
          { key: 'c', text: 'Physical states, mental states' },
          { key: 'd', text: 'Thoughts, behaviour' },
        ],
        correctOption: 'a',
        correctAnswer: 'Behaviour, mental processes',
        explanation:
          'Modern psychology is universally defined as the scientific study of overt behaviour (observable actions and reactions) and covert mental processes (cognition, perception, memory, emotions, and motivation).',
        reference: 'Ciccarelli & White / Baron — Introduction to Psychology',
      },
      {
        number: 8,
        question: 'Which part of the brain transfers short-term memory to long-term memory:-',
        options: [
          { key: 'a', text: 'Cerebellum' },
          { key: 'b', text: 'Hippocampus' },
          { key: 'c', text: 'Amygdala' },
          { key: 'd', text: 'Thalamus' },
        ],
        correctOption: 'b',
        correctAnswer: 'Hippocampus',
        explanation:
          'The hippocampus (located in the medial temporal lobe of the limbic system) is essential for memory consolidation — transferring newly encoded short-term declarative memories into stable long-term cortical storage. Bilateral hippocampal damage produces severe anterograde amnesia.',
        reference: 'Guyton & Hall / Ciccarelli — Biological Bases of Memory',
      },
      {
        number: 9,
        question: 'Growth primarily refers to:-',
        options: [
          { key: 'a', text: 'Cognitive Skills' },
          { key: 'b', text: 'Social- emotional changes' },
          { key: 'c', text: 'Moral understanding' },
          { key: 'd', text: 'Measurable physical changes' },
        ],
        correctOption: 'd',
        correctAnswer: 'Measurable physical changes',
        needsVerificationNote:
          'On the printed question paper, the word “changes” of option (d) “Measurable physical changes” wrapped awkwardly underneath option (b). Restored cleanly to option (d) for readability while preserving original meaning.',
        explanation:
          'In developmental psychology, growth denotes quantitative, measurable structural and physical increases in body size, height, weight, and organ dimensions, whereas development encompasses broader qualitative functional, cognitive, emotional, and social maturation.',
        reference: 'Hurlock — Developmental Psychology (NCH 1st BHMS Psychology)',
      },
      {
        number: 10,
        question: 'What is key difference between growth and development?',
        options: [
          { key: 'a', text: 'Growth is continuous and development is static' },
          { key: 'b', text: 'Growth is static and development is continuous' },
          { key: 'c', text: 'Growth stops and development continues' },
          { key: 'd', text: 'Both are same' },
        ],
        correctOption: 'c',
        correctAnswer: 'Growth stops and development continues',
        explanation:
          'Physical growth is finite and stops once structural maturity is reached (late adolescence/early adulthood), whereas psychological, emotional, cognitive, and social development is a lifelong, continuous process from conception to death.',
        reference: 'Hurlock — Developmental Psychology',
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
        question: 'Logic in Homoeopathy.',
        marks: 5,
        questionType: 'short_note',
        answerSections: [
          {
            heading: 'Introduction',
            paragraphs: [
              'Logic is the science of valid reasoning and correct inference. Dr. Samuel Hahnemann built Homoeopathy upon strict scientific logic—rejecting blind speculation and grounding medical practice on repeatable observation and experimental reasoning (Organon of Medicine & Stuart Close’s The Genius of Homoeopathy).',
            ],
          },
          {
            heading: 'Types of Logic Applied in Homoeopathy',
            table: {
              headers: ['Type of Logic', 'Definition', 'Application in Homoeopathy'],
              rows: [
                [
                  'Inductive Logic (Francis Bacon / J.S. Mill)',
                  'Reasoning from specific verified observations to formulate a universal general law.',
                  'Used by Hahnemann in discovering Similia Similibus Curentur: starting from his Cinchona experiment (1790), systematically proving dozens of drugs on healthy humans, and inducing the universal Law of Similars.',
                ],
                [
                  'Deductive Logic (Aristotle)',
                  'Applying a known universal law or general principle to solve a specific individual case.',
                  'Used daily at the bedside: applying the established Law of Similars, Susceptibility, and Individualization to select one specific remedy (simillimum) for an individual patient’s totality of symptoms.',
                ],
                [
                  'Inductive-Deductive Synthesis',
                  'Continuous interplay of observation, hypothesis, clinical verification, and deduction.',
                  'Used in Case Taking, Evaluation of Symptoms, Repertorization, and Second Prescription follow-up.',
                ],
              ],
            },
          },
          {
            heading: 'Four Pillars of Inductive Method (Stuart Close)',
            bullets: [
              'Exact Observation: Unprejudiced perception of every mental and physical symptom (Aph. 6, 83).',
              'Correct Interpretation: Distinguishing characteristic/peculiar symptoms (Aph. 153) from common disease symptoms.',
              'Rational Explanation: Understanding dynamic derangement of the Vital Force and underlying miasms.',
              'Scientific Construction: Organizing verified provings into Materia Medica and Repertory for reliable bedside deduction.',
            ],
          },
        ],
      },
      {
        number: 12,
        question: 'Dark ages of medicine.',
        marks: 5,
        questionType: 'short_note',
        answerSections: [
          {
            heading: 'Definition & Historical Period',
            paragraphs: [
              'The Dark Ages of Medicine refers broadly to the Medieval period (approx. 5th to 14th century CE, following the fall of the Western Roman Empire in 476 CE) and in Homoeopathic history also highlights the pre-Hahnemannian era of heroic polypharmacy prior to 1796, when rational inquiry gave way to dogma, superstition, and harsh empirical practices.',
            ],
          },
          {
            heading: 'Key Features of the Dark Ages of Medicine',
            bullets: [
              'Decline of Scientific Observation: Hippocratic bedside clinical observation was replaced by unquestioned reliance on Galenic authority and scholastic speculation.',
              'Superstition & Demonology: Diseases and epidemics (such as the Black Death/Plague) were widely attributed to evil spirits, divine punishment, or planetary alignment rather than natural causes.',
              'Monastic Medicine: Medical care became largely confined to monasteries; dissection of the human body and anatomical experimentation were discouraged or prohibited.',
              'Heroic & Harmful Practices (Pre-Hahnemannian Era): Excessive bloodletting (venesection), leeching, blistering, violent purgatives, emetics, mercurial salivation, and complex polypharmacy (“shotgun prescriptions”) frequently weakened or killed patients.',
              'Preservation by Arab Physicians: Amid European stagnation, Islamic Golden Age scholars (Rhazes, Avicenna/Ibn Sina’s Canon of Medicine) preserved and enriched classical Greek medical manuscripts.',
            ],
          },
          {
            heading: 'Transition & Significance to Homoeopathy',
            bullets: [
              'The Renaissance revived anatomy (Vesalius) and physiology (Harvey), yet therapeutics remained chaotic and brutal in the late 18th century.',
              'Disillusioned by this “dark age of therapeutics,” Dr. Samuel Hahnemann abandoned harsh allopathic practice and discovered Homoeopathy (1796)—introducing gentle, rational, evidence-based healing through healthy human drug provings and the Law of Similars.',
            ],
          },
        ],
      },
      {
        number: 13,
        question: 'Diet and regimen during drug proving.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Reference in Organon of Medicine',
            paragraphs: [
              'Dr. Samuel Hahnemann lays down strict guidelines for the prover’s diet and regimen in Aphorisms 125 and 126 (5th & 6th Editions) so that every symptom observed during proving arises purely from the tested medicine and not from dietary stimulants or lifestyle interference.',
            ],
          },
          {
            heading: 'Dietary Rules During Drug Proving (Aphorism 125)',
            bullets: [
              'Simple, Nutritious, Non-Medicinal Food: Diet must be strictly regulated, plain, and wholly devoid of medicinal spices or active substances.',
              'Permitted Foods: Plain nutritious soups, simple cooked vegetables (non-aromatic), bread, milk, fresh water, mild fruits, and modest quantities of plain meat if habitual.',
              'Strictly Prohibited Foods & Beverages: Coffee, green/black tea, wine, brandy, beer, and other intoxicating liquors; spices (pepper, ginger, cloves, cinnamon, nutmeg); aromatic herbs, raw onions, garlic, celery, parsley, mustard, vinegar, and aged cheese.',
              'Reason for Restriction: Stimulants and medicinal herbs produce their own physiological symptoms or antidote the proving drug, contaminating the pure pathogenetic record.',
            ],
          },
          {
            heading: 'Regimen & Lifestyle Guidelines (Aphorism 126)',
            bullets: [
              'Mental Tranquillity: Prover must avoid intense mental strain, excessive reading/study, emotional excitement, anger, grief, or distressing news.',
              'Physical Moderation: Avoid exhausting bodily labour, excesses, late nights, debauchery, or sudden exposure to extreme weather.',
              'No Concurrent Medications: All other medicines, medicated toothpastes, strong perfumes, or herbal remedies must be strictly avoided.',
              'Truthful Self-Observation: Prover should remain calm, attentive, and record symptoms faithfully in a proving diary with exact time, location, sensation, and modalities (Aph. 139).',
            ],
          },
        ],
      },
      {
        number: 14,
        question: 'Schools of Psychology.',
        marks: 5,
        questionType: 'short_note',
        answerSections: [
          {
            heading: 'Introduction',
            paragraphs: [
              'As psychology evolved from philosophy into an empirical science after 1879, distinct theoretical perspectives—known as Schools of Psychology—emerged to explain human mind and behaviour.',
            ],
          },
          {
            heading: 'Major Classical & Modern Schools of Psychology',
            table: {
              headers: ['School', 'Key Founders', 'Core Focus & Method'],
              rows: [
                [
                  'Structuralism',
                  'Wilhelm Wundt, E.B. Titchener',
                  'Analyses the basic building blocks/structure of conscious experience (sensations, images, feelings) via trained introspection.',
                ],
                [
                  'Functionalism',
                  'William James, John Dewey',
                  'Studies how mental processes and behaviour help an organism adapt and survive in its environment (influenced by Darwin).',
                ],
                [
                  'Psychoanalysis',
                  'Sigmund Freud',
                  'Emphasizes unconscious motives, childhood conflicts, Id–Ego–Superego dynamics, defence mechanisms, and dream analysis.',
                ],
                [
                  'Behaviourism',
                  'J.B. Watson, I. Pavlov, B.F. Skinner',
                  'Focuses strictly on observable, measurable stimulus–response (S–R) behaviour shaped by classical and operant conditioning.',
                ],
                [
                  'Gestalt Psychology',
                  'Max Wertheimer, Köhler, Koffka',
                  'Studies perception and insight holistically: “The whole is greater than the sum of its parts.” (Strong resonance with Homoeopathic totality.)',
                ],
                [
                  'Humanistic Psychology',
                  'Abraham Maslow, Carl Rogers',
                  'Highlights free will, personal growth, empathy, unconditional positive regard, and self-actualization.',
                ],
                [
                  'Cognitive Psychology',
                  'Ulric Neisser, Jean Piaget, Aaron Beck',
                  'Examines internal mental processes—attention, perception, memory, language, reasoning, and problem solving.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 15,
        question: 'Describe behavior and its types.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Definition of Behaviour',
            paragraphs: [
              'Behaviour is the aggregate of observable actions, reactions, and internal mental responses exhibited by a living organism in response to internal (physiological/psychological) or external (environmental/social) stimuli.',
            ],
          },
          {
            heading: 'Classification / Types of Behaviour',
            bullets: [
              '1. Overt vs. Covert Behaviour: Overt behaviour is directly observable and measurable by others (speaking, walking, crying, facial expressions). Covert behaviour occurs internally and is not directly visible (thinking, daydreaming, anxiety, memory recall).',
              '2. Conscious vs. Unconscious Behaviour: Conscious behaviour is deliberate and performed with full awareness (writing an exam). Unconscious behaviour is driven by automatic habits or repressed motives (Freudian slips, defence mechanisms).',
              '3. Voluntary vs. Involuntary Behaviour: Voluntary behaviour is under conscious cortical control (choosing to study). Involuntary behaviour occurs automatically via reflexes or the autonomic nervous system (pupillary constriction, knee-jerk reflex, sweating in fear).',
              '4. Innate (Instinctive) vs. Learned (Acquired) Behaviour: Innate behaviour is genetically programmed (sucking reflex in newborns). Learned behaviour is acquired via experience, conditioning, and observation (driving, clinical interviewing).',
              '5. Normal (Adaptive) vs. Abnormal (Maladaptive) Behaviour: Adaptive behaviour promotes social harmony and coping; maladaptive behaviour causes persistent distress or functional impairment.',
              '6. Verbal vs. Non-Verbal Behaviour: Verbal uses spoken/written language; non-verbal uses posture, eye contact, tone, and gestures—vital during Homoeopathic case taking (Aph. 84–90).',
            ],
          },
        ],
      },
      {
        number: 16,
        question: 'What is motivation. Differentiate between intrinsic and extrinsic motivation.',
        marks: 5,
        questionType: 'differentiate',
        answerSections: [
          {
            heading: 'Definition of Motivation',
            paragraphs: [
              'Motivation (from Latin movere, “to move”) is the internal psychological and physiological state that initiates, directs, energizes, and sustains goal-directed behaviour. The Motivation Cycle flows: Need → Drive → Arousal → Goal-Directed Behaviour → Achievement → Reduction of Arousal.',
            ],
          },
          {
            heading: 'Differentiation: Intrinsic vs. Extrinsic Motivation',
            table: {
              headers: ['Parameter', 'Intrinsic Motivation', 'Extrinsic Motivation'],
              rows: [
                [
                  'Source of Drive',
                  'Originates from within the individual (personal interest, curiosity, inner satisfaction).',
                  'Originates from external environmental factors (rewards, grades, praise, money, avoiding punishment).',
                ],
                [
                  'Nature of Reward',
                  'The activity itself is inherently rewarding and enjoyable.',
                  'Activity is performed as a means to obtain an external outcome or avoid a penalty.',
                ],
                [
                  'Sustainability',
                  'Long-lasting, self-sustaining, and resilient even when external incentives disappear.',
                  'Often temporary; behaviour may decline once the external reward or threat is removed.',
                ],
                [
                  'Quality of Learning',
                  'Promotes deep conceptual mastery, creativity, and genuine clinical passion.',
                  'Tends to encourage surface compliance or minimum effort needed to earn the reward.',
                ],
                [
                  'Locus of Control',
                  'Internal locus of control (autonomy and self-determination).',
                  'External locus of control (contingent on others’ approval or rules).',
                ],
                [
                  'Examples (Medical Student)',
                  'Studying Organon and Materia Medica out of sincere passion to heal patients.',
                  'Studying solely to win a gold medal, avoid failing, or satisfy parental pressure.',
                ],
              ],
            },
          },
        ],
      },
      {
        number: 17,
        question: 'What is stress. Describe different coping mechanism from.',
        marks: 5,
        questionType: 'short_answer',
        needsVerificationNote:
          'Printed verbatim as “Describe different coping mechanism from.” on the original paper (ending abruptly after “from.”). Model answer comprehensively covers definition of stress and coping mechanisms.',
        answerSections: [
          {
            heading: 'Definition of Stress',
            paragraphs: [
              'Stress (pioneered by Hans Selye) is the non-specific physiological and psychological response of the body to any internal or external demand (stressor) that challenges or exceeds an individual’s perceived coping resources. It may be positive/motivating (Eustress) or harmful/overwhelming (Distress).',
            ],
          },
          {
            heading: 'Major Stress Coping Mechanisms (Lazarus & Folkman)',
            bullets: [
              '1. Problem-Focused Coping: Directly targets and resolves the root cause of the stressor (e.g., time management, creating a study timetable before BHMS exams, seeking mentorship, problem-solving). Most effective when the stressor is controllable.',
              '2. Emotion-Focused Coping: Manages and regulates the emotional distress triggered by the stressor when the situation cannot be immediately altered (e.g., mindfulness, deep breathing, positive reframing, journaling, prayer, talking to a trusted friend).',
              '3. Appraisal-Focused (Cognitive) Coping: Modifying how one interprets the stressor—challenging catastrophic thoughts and viewing challenges as learning opportunities.',
              '4. Social Support Coping: Seeking emotional empathy, practical help, or professional counselling from family, peers, teachers, or therapists.',
              '5. Adaptive vs. Maladaptive Coping: Adaptive strategies include regular exercise, adequate sleep, yoga/meditation, and assertiveness. Maladaptive strategies (substance abuse, denial, chronic avoidance, self-blame) provide brief escape but worsen long-term health.',
            ],
          },
        ],
      },
      {
        number: 18,
        question: 'Role of Psychology in Healthcare system.',
        marks: 5,
        questionType: 'short_answer',
        answerSections: [
          {
            heading: 'Introduction',
            paragraphs: [
              'Health is a state of complete physical, mental, and social well-being (WHO). Psychology is integral to modern healthcare—and especially to Homoeopathy, where mental generals occupy the highest rank in individualization (Organon Aph. 210–213).',
            ],
          },
          {
            heading: 'Key Roles of Psychology in Healthcare',
            bullets: [
              '1. Effective Doctor–Patient Communication & Empathy: Trains clinicians in active listening, rapport-building, non-verbal observation, and breaking bad news compassionately, improving diagnostic accuracy.',
              '2. Understanding Psychosomatic Illness: Explains how chronic stress, grief, anxiety, and emotional trauma manifest as physical disorders (peptic ulcer, hypertension, asthma, irritable bowel syndrome).',
              '3. Treatment Adherence & Health Behaviour Change: Applies behavioural psychology to encourage medication compliance, smoking cessation, healthy diet, vaccination, and lifestyle modification.',
              '4. Pain, Stress & Chronic Disease Management: Integrates cognitive-behavioural therapy (CBT), relaxation techniques, and counselling to reduce pre-surgical anxiety, chronic pain perception, and caregiver burnout.',
              '5. Holistic Homoeopathic Case Taking: Helps the homoeopathic physician perceive subtle emotional dispositions, unconscious conflicts, and mental causation needed to select the true constitutional simillimum.',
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
        question: 'Discuss the Theory of Drug Dynamization in detail.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition & Origin (Organon, Aphorisms 269–271)',
            paragraphs: [
              'Drug Dynamization (also called Potentization) is the unique mathematico-mechanical process discovered by Dr. Samuel Hahnemann by which the latent, dormant dynamic medicinal power hidden within crude natural substances is aroused, liberated, and enhanced to an extraordinary degree through systematic serial dilution combined with vigorous mechanical friction (trituration) or rhythmic succussion.',
              'Formally introduced in the 5th Edition of Organon of Medicine (1833, Aph. 269) and perfected with the 50-Millesimal (LM/Q) scale in the 6th Edition (1842/1921).',
            ],
          },
          {
            heading: '2. Why Hahnemann Developed Drug Dynamization',
            bullets: [
              'Eliminating Crude Toxicity & Severe Aggravation: Early crude doses of similar medicines produced violent homoeopathic aggravations or toxic side effects (e.g., Arsenic, Mercury, Belladonna).',
              'Unlocking Inert Substances: Substances chemically inert in crude state—such as Natrum muriaticum (common salt), Silicea (flint), Lycopodium spores, Carbo vegetabilis, and Aurum metallicum (gold)—become powerful deep-acting polychrests only after dynamization.',
              'Matching the Dynamic Nature of Disease: Because disease is a dynamic derangement of the immaterial Vital Force (Aph. 11–16), the curative medicine must also be rendered dynamic so it can act deeply, gently, and rapidly without material burden.',
            ],
          },
          {
            heading: '3. Two Fundamental Methods of Dynamization',
            table: {
              headers: ['Method', 'Substances Used', 'Process & Instrument'],
              rows: [
                [
                  'Trituration',
                  'Insoluble solid drugs (metals, minerals, salts — e.g., Silicea, Graphites, Calcarea carb., Aurum).',
                  'Systematic grinding of drug with Sugar of Milk (Saccharum lactis) in a porcelain mortar and pestle in timed stages (typically 1 hour per potency up to 3C or 6X, after which it becomes soluble).',
                ],
                [
                  'Succussion',
                  'Soluble drugs (mother tinctures, soluble salts, and liquid potencies derived from 3C/6X triturations).',
                  'Serial dilution with dispensing alcohol/distilled water in clean glass phials followed by forceful, rhythmic downward strokes against a firm elastic surface (e.g., leather-bound book).',
                ],
              ],
            },
          },
          {
            heading: '4. Three Scales of Potentization',
            table: {
              headers: ['Scale', 'Introduced By', 'Drug : Vehicle Ratio', 'Notation & Key Feature'],
              rows: [
                [
                  'Decimal Scale',
                  'Dr. Constantine Hering (1830s)',
                  '1 : 9 (Total 10 parts)',
                  '1X, 2X, 3X, 6X, 12X — Gentler step-wise dilution; widely used for biochemic tissue salts and low potencies.',
                ],
                [
                  'Centesimal Scale',
                  'Dr. Samuel Hahnemann (5th Ed.)',
                  '1 : 99 (Total 100 parts)',
                  '1C, 6C, 30C, 200C, 1M — Standard scale of classical Homoeopathy (10–100 succussions per step).',
                ],
                [
                  '50-Millesimal (LM / Q) Scale',
                  'Dr. Samuel Hahnemann (6th Ed., Aph. 270)',
                  '1 : 50,000 per degree (from 3C trituration)',
                  '0/1 (LM1), 0/2 (LM2), 0/3… — Highest development of medicinal power with gentlest, almost aggravation-free action; permits frequent repetition in solution.',
                ],
              ],
            },
          },
          {
            heading: '5. Dynamic Transformation Flow',
            diagram: {
              title: 'Hahnemannian Drug Dynamization Pipeline',
              ascii: `  CRUDE DRUG SUBSTANCE (Material / Potentially Toxic or Inert)
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
  [Insoluble Solid]       [Soluble / Mother Tincture (Q)]
        │                       │
   TRITURATION             SUCCUSSION
   (Mortar + Pestle        (Serial Dilution +
    + Sac. lactis)          Forceful Strokes)
        │                       │
  Up to 3C / 6X                 │
  (Becomes Soluble) ────────────┘
                    │
                    ▼
   DYNAMIZED / POTENTIZED MEDICINE (Decimal / Centesimal / LM)
   • Quantitative material mass ↓   • Qualitative dynamic curative power ↑
   • Acts directly on the deranged Vital Force (Aph. 16, 269)`,
              caption: 'Dynamization decreases crude mass while progressively awakening latent medicinal energy.',
            },
          },
          {
            heading: '6. Scientific Significance & Merits',
            bullets: [
              'Renders lethal poisons (Lachesis, Arsenicum, Nux vomica) completely safe for clinical use.',
              'Expands the therapeutic armamentarium by turning inert minerals into deep constitutional remedies.',
              'Reduces aggravation risk while allowing individualized potency selection according to patient susceptibility.',
            ],
          },
        ],
      },
      {
        number: 20,
        question: 'What is Vital force? Discuss the role of Vital force in health and diseases.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Vital Force (Organon, Aphorisms 9–16)',
            paragraphs: [
              'According to Dr. Samuel Hahnemann (Organon, Aphorism 9), the Vital Force (called Vital Principle / Lebenskraft in the 6th Edition) is the spiritual, autocratic, dynamic life-energy that animates the material human organism, maintaining all its parts in admirable, harmonious, vital operation—both in sensations and functions—so that our indwelling rational mind can freely employ this living, healthy instrument for the higher purposes of our existence.',
            ],
          },
          {
            heading: '2. Essential Attributes of the Vital Force (Aphorisms 9–15)',
            bullets: [
              'Spiritual / Immaterial & Dynamic: Not visible as a gross anatomical organ, yet unmistakably known through its living manifestations.',
              'Autocratic (Self-Governing): Rules the organism autonomously without requiring conscious voluntary direction.',
              'Automatic & Instinctive (Unintelligent): Reacts instinctively to inimical influences; it cannot reason or cure chronic disease intelligently on its own without a dynamic similar medicine.',
              'Indivisible Unity with Organism (Aph. 15): The affection of the morbidly deranged Vital Force and the totality of outwardly perceptible symptoms constitute an indivisible whole—one and the same.',
              'Preserver of Life (Aph. 10): Without the Vital Force, the material organism is dead, incapable of sensation, function, or self-preservation, and immediately yields to physical/chemical decomposition.',
            ],
          },
          {
            heading: '3. Role of Vital Force in Health (Aphorism 9)',
            bullets: [
              'Harmonious Physiological Equilibrium: Coordinates digestion, circulation, respiration, immunity, metabolism, and neuro-endocrine balance seamlessly.',
              'Mental Clarity & Emotional Balance: Keeps sensations, intellect, and emotions balanced so the individual fulfils higher creative and moral purposes.',
              'Homeostasis & Resistance: Protects the organism against ordinary environmental fluctuations, temperature changes, and mild pathogens.',
              'Effortless Healing & Repair: Governs routine cellular renewal, wound healing, and recovery from minor fatigue.',
            ],
          },
          {
            heading: '4. Role of Vital Force in Disease (Aphorisms 11–16)',
            bullets: [
              'Primary Dynamic Derangement (Aph. 11): When a person falls ill, it is ONLY this spiritual, self-acting Vital Force—everywhere present in the organism—that is primarily deranged by the dynamic influence of a morbific agent inimical to life.',
              'Production of Signs & Symptoms (Aph. 12 & 14): Only the Vital Force, once deranged, can produce the disagreeable sensations and irregular functions we call disease. Every curable disease makes itself known through outward signs and symptoms.',
              'Secondary Tissue Pathology: Gross structural changes, secretions, and tissue lesions are downstream products (ultimates) of prior dynamic vital derangement—not the primary cause of disease.',
              'Inability to Self-Cure Deep Diseases: Although the Vital Force tries to defend the body via acute crisis/discharge, its instinctive efforts in chronic miasmatic disease are crude and insufficient, often causing further distress until guided by the simillimum.',
            ],
          },
          {
            heading: '5. Role of Vital Force in Cure (Aphorisms 16, 26, 29)',
            diagram: {
              title: 'Vital Force in Health, Disease & Homoeopathic Cure',
              ascii: `  [HEALTH: Aph. 9]
  Harmonious Vital Force ──► Normal Sensations & Functions (No Symptoms)
           │
           ▼  (Dynamic Morbific Agent / Miasm)
  [DISEASE: Aph. 11–12]
  Deranged Vital Force ────► Totality of Signs & Symptoms (Natural Disease)
           │
           ▼  (Dynamic Similar Medicine — Simillimum: Aph. 16, 26, 29)
  [ARTIFICIAL MEDICINAL DISEASE]
  Stronger, similar artificial impression extinguishes weaker natural disease
           │
           ▼  (Short-lived medicinal force subsides)
  [CURE: Aph. 29]
  Vital Force rebounds with intact energy ──► Complete Restoration of Health`,
              caption: 'Hahnemann’s dynamic concept of health, pathogenesis, and gentle permanent cure.',
            },
          },
        ],
      },
      {
        number: 21,
        question:
          'What is Emotion? Discuss its types, characteristics and changes in physiology in different emotional states.',
        marks: 10,
        questionType: 'long_answer',
        answerSections: [
          {
            heading: '1. Definition of Emotion',
            paragraphs: [
              'Emotion (from Latin emovere, “to stir up / agitate”) is a complex, stirred-up psycho-physiological state triggered by a significant personal event or appraisal. It comprises three integrated components: (1) Subjective Conscious Experience (feeling), (2) Physiological / Autonomic Arousal, and (3) Expressive Behaviour (facial expression, posture, vocal tone).',
            ],
          },
          {
            heading: '2. Types of Emotions',
            bullets: [
              'Primary / Basic Universal Emotions (Paul Ekman): Six cross-culturally recognized emotions with distinct facial expressions — Happiness (Joy), Sadness, Fear, Anger, Surprise, and Disgust.',
              'Secondary / Complex (Social) Emotions: Blends of primary emotions shaped by cognition and culture — Guilt, Shame, Pride, Jealousy, Envy, Gratitude, Empathy, Nostalgia, and Love.',
              'Positive vs. Negative Emotions: Positive emotions (joy, contentment, hope, compassion) broaden thought-action repertoires and support immunity; negative emotions (rage, panic, chronic grief, despair) signal threat and trigger defensive stress physiology.',
              'Robert Plutchik’s Wheel of Emotions: Organizes 8 primary bipolar emotions (Joy–Sadness, Trust–Disgust, Fear–Anger, Surprise–Anticipation) that combine into dyads.',
            ],
          },
          {
            heading: '3. Key Characteristics of Emotions',
            bullets: [
              'Triggered by Perception & Cognitive Appraisal: How an event is interpreted determines the emotional response.',
              'Accompanied by Bodily Arousal: Always involves autonomic, endocrine, and neuromuscular changes.',
              'Subjective & Individualized: The same stimulus may evoke fear in one person and excitement in another.',
              'Motivational & Adaptive Value: Prepares the organism for survival action (fear → escape; anger → defence; disgust → toxin avoidance).',
              'Communicative Function: Facial and vocal expressions rapidly convey internal states to others.',
              'Dynamic & Transient (vs. Mood): Emotions are relatively intense and short-lived compared to prolonged background moods.',
            ],
          },
          {
            heading: '4. Physiological Changes in Different Emotional States',
            paragraphs: [
              'Emotional physiology is orchestrated by the Limbic System (amygdala, hippocampus, cingulate cortex), Hypothalamus, Autonomic Nervous System (Sympathetic & Parasympathetic divisions), and HPA Axis (adrenaline, noradrenaline, cortisol).',
            ],
            table: {
              headers: ['Emotional State', 'Dominant ANS / Endocrine Pathway', 'Key Physiological Changes'],
              rows: [
                [
                  'Fear / Panic / Anxiety',
                  'Sympathetic surge (Adrenaline + HPA Cortisol)',
                  'Marked tachycardia, elevated BP, pupillary dilation (mydriasis), dry mouth, rapid shallow breathing (tachypnoea), pallor/cold clammy sweat, trembling, slowed GI motility, urinary urgency.',
                ],
                [
                  'Anger / Rage',
                  'Sympathetic surge (Noradrenaline predominant)',
                  'Increased heart rate & diastolic BP, facial flushing/heat, dilated bronchi, clenched jaw/fists (high skeletal muscle tension), raised blood glucose for “fight” readiness.',
                ],
                [
                  'Sadness / Grief',
                  'Parasympathetic / withdrawal & HPA dysregulation',
                  'Lacrimal secretion (weeping), lump-in-throat sensation, slumped posture, slower psychomotor activity, sighing respiration, reduced appetite/sleep disturbance, immune suppression if chronic.',
                ],
                [
                  'Joy / Happiness / Contentment',
                  'Balanced Parasympathetic tone + Dopamine, Serotonin, Endorphins',
                  'Relaxed cardiovascular tone, warm peripheral circulation, smiling (zygomaticus major & orbicularis oculi activation), deepened easy breathing, improved digestion and immune markers.',
                ],
                [
                  'Disgust',
                  'Parasympathetic / Vagal reflex',
                  'Mild heart-rate deceleration, nausea/gagging reflex, wrinkled nose & raised upper lip, increased salivation prior to retching.',
                ],
              ],
            },
          },
          {
            heading: '5. Clinical & Homoeopathic Relevance',
            bullets: [
              'Unresolved emotional shocks (grief → Ignatia/Natrum mur.; fright → Aconite/Opium/Gelsemium; suppressed anger → Staphysagria/Colocynthis) are primary exciting causes of psychosomatic illness in Homoeopathy.',
            ],
          },
        ],
      },
      {
        number: 22,
        question:
          "How does developmental psychology play an integral role on various stages of Individual's life?",
        marks: 10,
        questionType: 'long_answer',
        needsVerificationNote:
          'Handwritten pen markings partially overlap words of Q.22 on the original scanned sheet; wording verified carefully from clear strokes (“How does developmental psychology play an integral role on various stages of Individual\'s life?”).',
        answerSections: [
          {
            heading: '1. Introduction to Developmental Psychology',
            paragraphs: [
              'Developmental psychology is the scientific study of systematic physical, cognitive, emotional, moral, and social changes that occur across the entire human lifespan—from conception to old age. Integrating frameworks of Erik Erikson (Psychosocial Stages), Jean Piaget (Cognitive Development), and Lawrence Kohlberg (Moral Development), it explains how early experiences shape lifelong health, personality, and coping.',
            ],
          },
          {
            heading: '2. Integral Role Across Lifespan Stages',
            table: {
              headers: ['Life Stage', 'Key Developmental Tasks (Erikson / Piaget)', 'Integral Role in Health & Clinical Care'],
              rows: [
                [
                  'Prenatal & Infancy (0–2 yrs)',
                  'Trust vs. Mistrust; Sensorimotor stage; Secure Attachment (Bowlby).',
                  'Maternal nutrition/stress affects foetal neurodevelopment. Responsive caregiving builds emotional security, brain myelination, and stress-regulation circuits.',
                ],
                [
                  'Early Childhood (2–6 yrs)',
                  'Autonomy vs. Shame & Doubt; Initiative vs. Guilt; Preoperational stage.',
                  'Rapid language acquisition, toilet training, play, and imagination. Early detection of autism, speech delay, or attachment insecurity enables timely intervention.',
                ],
                [
                  'Middle Childhood (6–12 yrs)',
                  'Industry vs. Inferiority; Concrete Operational stage.',
                  'Logical thinking, school mastery, peer friendships, and self-esteem formation. Prevents learning burnout, bullying trauma, and childhood anxiety.',
                ],
                [
                  'Adolescence (12–18 yrs)',
                  'Identity vs. Role Confusion; Formal Operational (abstract) thinking.',
                  'Pubertal hormonal surge, identity formation, peer pressure, and emotional volatility. Crucial for addressing academic stress, body image, depression, and substance prevention.',
                ],
                [
                  'Young Adulthood (19–40 yrs)',
                  'Intimacy vs. Isolation.',
                  'Career establishment, meaningful relationships, parenthood, and stress management. Establishes preventive lifestyle habits protecting against metabolic and mental disorders.',
                ],
                [
                  'Middle Adulthood (40–65 yrs)',
                  'Generativity vs. Stagnation.',
                  'Mentoring next generation, balancing family/career transitions, menopause/andropause adjustment, and preventing mid-life burnout or chronic lifestyle disease.',
                ],
                [
                  'Late Adulthood (65+ yrs)',
                  'Ego Integrity vs. Despair.',
                  'Coping with retirement, bereavement, sensory/cognitive decline, and chronic illness. Fosters dignity, social connectedness, and healthy ageing.',
                ],
              ],
            },
          },
          {
            heading: '3. Practical Value in Healthcare & Homoeopathy',
            bullets: [
              'Age-Appropriate Communication: Enables physicians to interview toddlers via play, adolescents with confidentiality and respect, and elderly patients with patience and clarity.',
              'Identifying Developmental Milestones & Red Flags: Distinguishes normal stage-appropriate behaviour (e.g., stranger anxiety at 8 months, adolescent autonomy) from true psychopathology.',
              'Understanding Predisposition & Case History: In Homoeopathic constitutional case taking, tracing childhood milestones, fears, parenting environment, and life transitions reveals deep susceptibility and emotional causation.',
              'Guiding Families & Preventive Education: Empowers parents, educators, and caregivers to nurture resilience at every life transition.',
            ],
          },
        ],
      },
      {
        number: 23,
        question: 'Role of Psychology in Healthcare system',
        marks: 10,
        questionType: 'long_answer',
        needsVerificationNote:
          'On the original question paper, Q.23 was printed twice back-to-back (“Role of Psychology in Healthcare systemRole of Psychology in Healthcare system”) and repeats the topic of Q.18 (5 marks). Below is a comprehensive 10-mark Long Answer structured for full exam credit.',
        answerSections: [
          {
            heading: '1. Introduction: The Biopsychosocial Model of Health',
            paragraphs: [
              'Modern healthcare has evolved beyond the narrow biomedical model (“disease = purely physical defect”) toward George Engel’s Biopsychosocial Model, which recognizes that every illness arises from dynamic interactions between Biological (genetics, infection, organs), Psychological (stress, beliefs, emotions, coping), and Social (family, culture, socio-economic support) factors. Psychology is therefore foundational to every level of clinical practice and public health.',
            ],
          },
          {
            heading: '2. Clinical Roles of Psychology in Patient Care',
            bullets: [
              '1. Therapeutic Doctor–Patient Relationship: Active listening, empathy, non-judgmental acceptance, and clear verbal/non-verbal communication build trust, lower patient anxiety, and yield far more accurate clinical histories.',
              '2. Assessment & Management of Psychosomatic Disorders: Explains how chronic emotional stress activates the HPA axis and autonomic nervous system, precipitating or aggravating hypertension, peptic ulcer, migraine, bronchial asthma, eczema, IBS, and autoimmune flares.',
              '3. Improving Treatment Compliance & Adherence: Up to half of chronic-disease treatment failures stem from poor adherence. Health psychologists identify psychological barriers (denial, fear of side effects, low self-efficacy) and use motivational interviewing to sustain compliance.',
              '4. Acute & Chronic Pain Management: Pain perception is powerfully modulated by attention, fear, and expectation (Gate Control Theory). Psychological interventions—CBT, guided imagery, mindfulness, and biofeedback—reduce pain intensity and analgesic dependence.',
              '5. Coping with Terminal Illness, Surgery & Grief: Pre-operative psychological preparation accelerates recovery and shortens hospital stay; grief counselling and palliative psychology support patients and families facing cancer or bereavement.',
            ],
          },
          {
            heading: '3. Public Health & Preventive Healthcare Roles',
            bullets: [
              'Health Promotion & Behaviour Change: Designing effective campaigns for smoking/alcohol cessation, balanced nutrition, physical exercise, safe practices, and immunization using behavioural change models (Health Belief Model, Stages of Change).',
              'Early Screening & De-Stigmatization of Mental Illness: Integrating primary-care screening for depression, anxiety, adolescent distress, and dementia to ensure timely referral.',
              'Preventing Healthcare Worker Burnout: Supporting doctors, nurses, and medical students against compassion fatigue, night-shift stress, and emotional exhaustion—directly improving patient safety.',
            ],
          },
          {
            heading: '4. Unique Integration with Homoeopathic Healthcare',
            table: {
              headers: ['Homoeopathic Principle', 'Psychological Contribution'],
              rows: [
                [
                  'Unprejudiced Observer (Aph. 6, 83)',
                  'Cultivates emotional self-awareness and eliminates clinician bias during case taking.',
                ],
                [
                  'Primacy of Mental Symptoms (Aph. 210–213)',
                  'Provides structured vocabulary for affect, temperament, delusions, fears, and grief needed for accurate individualization.',
                ],
                [
                  'Accessory & Maintaining Causes (Aph. 5, 7)',
                  'Identifies ongoing psychological stressors (toxic workplace, unresolved trauma) that must be addressed alongside the remedy.',
                ],
                [
                  'Holistic Follow-Up',
                  'Monitors emotional resilience, sleep quality, and social functioning alongside physical symptom resolution.',
                ],
              ],
            },
          },
          {
            heading: '5. Conclusion',
            paragraphs: [
              'Integrating psychology into the healthcare system transforms clinical care from mere symptom suppression into compassionate, evidence-based, whole-person healing—benefiting patients, families, clinicians, and communities alike.',
            ],
          },
        ],
      },
    ],
  },
  verbatimPlainText: MGGAU_2026_OM1_VERBATIM,
};
