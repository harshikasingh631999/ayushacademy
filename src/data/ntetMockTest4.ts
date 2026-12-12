import type { NtetQuestion, NtetTest } from '../types/ntet.ts';

type MockTest4Item = readonly [
  subject: string,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
];

const NTET_MOCK_TEST_4_INSTRUCTIONS = `1. Examination Duration: 120 Minutes (02:00 Hours). The live countdown timer begins only when you click "Start Test" below.
2. Total Questions & Maximum Marks: 100 Multiple Choice Questions (MCQs) carrying +1 mark each (Total: 100 Marks), written on the NTET 2025 and 2026 pattern — covering direct MCQs, 'NOT' questions, arrange-in-sequence, Match List I with List II, and statement-combination questions.
3. Official NTA Marking Scheme: +1 mark is awarded for each correct answer. There is NO negative marking (0 marks) for incorrect or unattempted questions.
4. Instant Answer Feedback Mode: Selecting an option immediately highlights whether your answer is correct (green) or incorrect (red), highlights the verified correct option in green, and displays the short explanation below.
5. Navigation & Review: Use Previous, Next, Save & Next, Mark for Review & Next, and the 1–100 Question Navigation Palette to track Answered, Not Answered, Not Visited, and Marked for Review questions.
6. Submission & Post-Test Review: Click "Submit Test" at any time (with confirmation summary) or allow auto-submit when the timer reaches 00:00:00. Full score breakdown, accuracy metrics, domain-wise analytics, and detailed answer review are shown immediately upon submission.`;

const NTET_MOCK_TEST_4_ITEMS: readonly MockTest4Item[] = [
  // Q1
  [
    'Classroom Management',
    'Which of the following is NOT a feature of an inclusive classroom?',
    [
      'Differentiated instruction',
      'Segregating slow learners',
      'Valuing diversity',
      'Collaborative learning',
    ],
    1,
    'Inclusion means no segregation.',
  ],
  // Q2
  [
    'Educational Psychology',
    "Object permanence develops during which stage of Piaget's theory?",
    [
      'Sensorimotor stage',
      'Preoperational stage',
      'Formal operational stage',
      'Concrete operational stage',
    ],
    0,
    'Object permanence is the hallmark of the sensorimotor stage (0-2 years).',
  ],
  // Q3
  [
    'Learning and Pedagogy',
    "The 'hidden curriculum' refers to:",
    [
      'Curriculum for gifted children',
      'Syllabus not yet published',
      'Secret examination papers',
      'Unintended values and lessons learned in school',
    ],
    3,
    'It is the unwritten, unofficial learning in schools.',
  ],
  // Q4
  [
    'Educational Technologies',
    'Arrange the units of data storage in increasing order of size:\nA. Kilobyte\nB. Gigabyte\nC. Megabyte\nD. Terabyte\nE. Petabyte',
    ['A, C, B, D, E', 'C, A, B, D, E', 'A, C, D, B, E', 'A, B, C, D, E'],
    0,
    'KB < MB < GB < TB < PB.',
  ],
  // Q5
  [
    'Assessment Methods',
    'The reliability of a test refers to:',
    [
      'Ease of its administration',
      'Consistency of the results it gives',
      'Whether it measures what it intends to measure',
      'Cost of its preparation',
    ],
    1,
    'Reliability = consistency; validity = measuring what is intended.',
  ],
  // Q6
  [
    'Classroom Management',
    "Kounin's concept of 'withitness' refers to:",
    [
      'Seating arrangement of learners',
      'Speed of lesson delivery',
      "The teacher's awareness of what is happening in all parts of the classroom",
      'Strict punishment of misbehaviour',
    ],
    2,
    "Withitness is the teacher's constant awareness of classroom events.",
  ],
  // Q7
  [
    'Teaching & Training Methods',
    'Which of the following are principles of teaching?\nA. Principle of motivation\nB. Principle of activity\nC. Principle of feedback\nD. Principle of fear and punishment\nE. Principle of planning',
    ['A, C, D and E only', 'A, B, D and E only', 'A, B, C and E only', 'B, C and D only'],
    2,
    'Fear and punishment is not a principle of good teaching.',
  ],
  // Q8
  [
    'Educational Psychology',
    'Forgetting due to the passage of time without use of the learned material is explained by the:',
    [
      'Cue-dependent theory',
      'Interference theory',
      'Decay (disuse) theory',
      'Repression theory',
    ],
    2,
    'Decay theory attributes forgetting to fading of memory traces.',
  ],
  // Q9
  [
    'Classroom Management',
    'Which of the following are part of positive discipline?\nA. Reinforcing good behaviour\nB. Public humiliation\nC. Natural consequences\nD. Clear expectations\nE. Corporal punishment',
    ['A, C and D only', 'A, B and E only', 'C, D and E only', 'B, C and E only'],
    0,
    'Humiliation and corporal punishment are not positive discipline.',
  ],
  // Q10
  [
    'Educational Psychology',
    "According to Erikson, 'Industry versus Inferiority' is the crisis of:",
    [
      'School age (about 6 to 12 years)',
      'Infancy',
      'Early childhood',
      'Adolescence',
    ],
    0,
    'Industry vs Inferiority is the 4th stage.',
  ],
  // Q11
  [
    'Assessment Methods',
    'In a normal distribution, the mean, median and mode are:',
    ['Mean is greatest', 'Different from one another', 'Equal', 'Unrelated'],
    2,
    'The normal curve is symmetrical with all three coinciding.',
  ],
  // Q12
  [
    'Classroom Management',
    'A student repeatedly talks during the lecture. What is the most appropriate first step?',
    [
      'Ridicule the student publicly',
      'Use proximity or a quiet private word with the student',
      'Expel the student immediately',
      'Ignore the behaviour permanently',
    ],
    1,
    'Minor disruption is best handled quietly and non-punitively.',
  ],
  // Q13
  [
    'Learning and Pedagogy',
    "The 'spiral curriculum' is associated with:",
    ['Skinner', 'Bruner', 'Thorndike', 'Pavlov'],
    1,
    'Bruner proposed revisiting concepts at increasing complexity.',
  ],
  // Q14
  [
    'Assessment Methods',
    'In an OSCE, each candidate:',
    [
      'Rotates through multiple timed stations assessing different skills',
      'Writes one essay',
      'Answers one long unstructured case',
      'Gives a single viva only',
    ],
    0,
    'OSCE = Objective Structured Clinical Examination with timed stations.',
  ],
  // Q15
  [
    'Communication',
    'Which of the following are features of effective listening?\nA. Maintaining eye contact\nB. Interrupting frequently\nC. Paraphrasing to confirm understanding\nD. Avoiding distractions\nE. Prejudging the speaker',
    ['A, D and E only', 'B, C and E only', 'A, B and D only', 'A, C and D only'],
    3,
    'Interrupting and prejudging obstruct listening.',
  ],
  // Q16
  [
    'Communication',
    'Which of the following is an example of non-verbal communication?',
    ['A written memo', 'Body language', 'A telephonic conversation', 'An email'],
    1,
    'Gestures, posture and facial expression are non-verbal.',
  ],
  // Q17
  [
    'Educational Psychology',
    'According to Gardner, a person who is sensitive to nature and classifies plants and animals easily has which intelligence?',
    [
      'Logical-mathematical intelligence',
      'Interpersonal intelligence',
      'Linguistic intelligence',
      'Naturalistic intelligence',
    ],
    3,
    'Naturalistic intelligence relates to understanding nature.',
  ],
  // Q18
  [
    'Educational Psychology',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Cognitivism | I. Stimulus-response bonds |\n| B. Constructivism | II. Self-actualisation |\n| C. Humanism | III. Information processing |\n| D. Behaviourism | IV. Learner constructs knowledge |',
    [
      'A-IV, B-III, C-I, D-II',
      'A-III, B-II, C-IV, D-I',
      'A-III, B-IV, C-II, D-I',
      'A-I, B-IV, C-II, D-III',
    ],
    2,
    'Match each learning theory with its core idea.',
  ],
  // Q19
  [
    'Educational Technologies',
    'SWAYAM is:',
    [
      'A search engine',
      'A computer hardware device',
      'A social networking site',
      'A national platform of the Government of India hosting MOOCs',
    ],
    3,
    'SWAYAM offers free online courses from school to higher education.',
  ],
  // Q20
  [
    'Communication',
    'Which one does NOT belong to the principles of effective communication (7 Cs)?',
    ['Confusion', 'Concreteness', 'Clarity', 'Conciseness'],
    0,
    'Clarity, conciseness and concreteness are Cs; confusion is a barrier.',
  ],
  // Q21
  [
    'Learning and Pedagogy',
    "Which verb in a learning objective belongs to the 'Create' level of the Revised Bloom's Taxonomy?",
    ['List', 'Identify', 'Define', 'Design'],
    3,
    'Design, compose and construct are Create-level verbs.',
  ],
  // Q22
  [
    'Teaching & Training Methods',
    'Which of the following is a sound principle of clinical teaching?',
    [
      'Discuss unfavourable prognosis loudly at the bedside',
      "Obtain the patient's consent and maintain the patient's dignity",
      'Examine patients without explanation',
      'Ignore the patient while teaching',
    ],
    1,
    'Patient-centred, ethical clinical teaching.',
  ],
  // Q23
  [
    'Educational Technologies',
    'Which of the following are advantages of ICT in education?\nA. Access to a wide range of resources\nB. Anytime, anywhere learning\nC. Complete replacement of the teacher\nD. Personalised learning\nE. Automatic removal of the digital divide',
    ['B, C and D only', 'A, B and D only', 'A, C and E only', 'A, D and E only'],
    1,
    'ICT supports, but does not replace, teachers and does not remove the digital divide by itself.',
  ],
  // Q24
  [
    'Assessment Methods',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Blueprint | I. Collection of work showing growth over time |\n| B. Rubric | II. Scoring guide with criteria and performance levels |\n| C. Portfolio | III. Plan showing weightage of content and objectives |\n| D. Checklist | IV. List of behaviours marked as present or absent |',
    [
      'A-III, B-II, C-I, D-IV',
      'A-I, B-II, C-III, D-IV',
      'A-III, B-I, C-II, D-IV',
      'A-II, B-III, C-I, D-IV',
    ],
    0,
    'Match each assessment tool with its description.',
  ],
  // Q25
  [
    'Assessment Methods',
    'Which of the following are characteristics of a good test?\nA. Validity\nB. Reliability\nC. Subjectivity\nD. Objectivity\nE. Usability',
    ['B, C and E only', 'A, B, C and D only', 'A, C, D and E only', 'A, B, D and E only'],
    3,
    'Subjectivity is not a quality of a good test.',
  ],
  // Q26
  [
    'Learning and Pedagogy',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Evaluate | I. Recall the definition of a term |\n| B. Analyse | II. Use a rule in a new situation |\n| C. Remember | III. Break material into parts to see relationships |\n| D. Apply | IV. Justify a decision on the basis of criteria |',
    [
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-IV, B-III, C-I, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    2,
    "Match Bloom's levels with typical tasks.",
  ],
  // Q27
  [
    'Educational Policies',
    'The Academic Bank of Credits is meant for:',
    [
      'Distributing scholarships only',
      'Digitally storing and transferring the credits earned by learners',
      'Providing educational loans',
      'Collecting fees',
    ],
    1,
    'ABC enables credit accumulation and transfer.',
  ],
  // Q28
  [
    'Assessment Methods',
    'Ranking learners in comparison with one another is a feature of:',
    [
      'Norm-referenced assessment',
      'Diagnostic assessment',
      'Self-referenced assessment',
      'Criterion-referenced assessment',
    ],
    0,
    'Norm-referenced tests compare learners with a group.',
  ],
  // Q29
  [
    'Teaching & Training Methods',
    'Teaching is best described as:',
    [
      'Only lecturing in a classroom',
      "Testing the learner's memory",
      'A one-way transfer of facts from teacher to learner',
      "An interactive process intended to bring desirable change in the learner's behaviour",
    ],
    3,
    'Teaching is a purposeful, interactive process aimed at desirable behavioural change.',
  ],
  // Q30
  [
    'Educational Technologies',
    'Among the following Creative Commons licences, the least restrictive is:',
    ['CC-BY-ND', 'CC-BY-NC-SA', 'CC-BY', 'CC-BY-NC-ND'],
    2,
    'CC-BY only requires attribution.',
  ],
  // Q31
  [
    'Learning and Pedagogy',
    "Arrange the stages of Kolb's experiential learning cycle:\nA. Reflective observation\nB. Concrete experience\nC. Active experimentation\nD. Abstract conceptualisation",
    ['A, B, C, D', 'D, A, B, C', 'B, A, D, C', 'B, D, A, C'],
    2,
    'Experience, reflect, conceptualise, experiment.',
  ],
  // Q32
  [
    'Teaching & Training Methods',
    "The first of Gagne's nine events of instruction is:",
    [
      'Providing feedback',
      'Gaining attention',
      'Assessing performance',
      'Presenting the content',
    ],
    1,
    'Gaining attention is followed by informing learners of the objective.',
  ],
  // Q33
  [
    'Educational Technologies',
    'In a flipped classroom:',
    [
      'Teachers sit at the back of the room',
      'Content is viewed before class and class time is used for activities and discussion',
      'Only practicals are taught',
      'Exams are conducted before teaching',
    ],
    1,
    'Flipping reverses the usual lecture and homework sequence.',
  ],
  // Q34
  [
    'Assessment Methods',
    'Which of the following are characteristics of good feedback?\nA. Timely\nB. Specific\nC. Judgemental labels\nD. Actionable\nE. Delayed until the end of the year',
    ['B, C and D only', 'A, C and E only', 'A, B and D only', 'A, B and C only'],
    2,
    'Good feedback is timely, specific and actionable.',
  ],
  // Q35
  [
    'Classroom Management',
    'Arrange the steps of establishing classroom rules:\nA. Discuss why rules are needed\nB. Frame rules together with learners\nC. Display and communicate rules clearly\nD. Apply rules consistently\nE. Review and revise rules periodically',
    ['A, B, C, D, E', 'B, A, C, D, E', 'A, C, B, E, D', 'C, A, B, D, E'],
    0,
    'Need, co-creation, communication, consistent use, periodic review.',
  ],
  // Q36
  [
    'Educational Psychology',
    "Bandura's Bobo doll experiment supports which concept?",
    ['Insight learning', 'Observational learning', 'Classical conditioning', 'Trial and error'],
    1,
    'Children imitated aggressive models.',
  ],
  // Q37
  [
    'Assessment Methods',
    "In Miller's pyramid, assessment of actual performance in the workplace corresponds to:",
    ['Shows how', 'Knows how', 'Knows', 'Does'],
    3,
    "Miller's levels: Knows, Knows how, Shows how, Does.",
  ],
  // Q38
  [
    'Educational Psychology',
    'Learners who learn best through hands-on activity are called:',
    ['Kinaesthetic learners', 'Read/write learners', 'Visual learners', 'Auditory learners'],
    0,
    'K in VARK is kinaesthetic.',
  ],
  // Q39
  [
    'Educational Psychology',
    "Kohlberg's theory deals with:",
    [
      'Cognitive development',
      'Moral development',
      'Psychosexual development',
      'Language development',
    ],
    1,
    'Kohlberg proposed three levels and six stages of moral reasoning.',
  ],
  // Q40
  [
    'Communication',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Physical barrier | I. Use of ambiguous or technical words |\n| B. Semantic barrier | II. Rigid hierarchy and complex reporting channels |\n| C. Psychological barrier | III. Noise or poor lighting |\n| D. Organizational barrier | IV. Fear, anxiety and bias |',
    [
      'A-II, B-I, C-IV, D-III',
      'A-I, B-III, C-II, D-IV',
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
    ],
    2,
    'Match each barrier to its typical feature.',
  ],
  // Q41
  [
    'Teaching & Training Methods',
    'Which of the following is a learner-centred method of teaching?',
    ['Dictation of notes', 'Lecture', 'Project work', 'Teacher-only demonstration'],
    2,
    'Project work places the learner at the centre of activity.',
  ],
  // Q42
  [
    'Communication',
    'Pausing after asking a question to give learners time to think is called:',
    ['Probing', 'Prompting', 'Cueing', 'Wait time'],
    3,
    'Wait time improves the quality and quantity of responses.',
  ],
  // Q43
  [
    'Classroom Management',
    'The principle of inclusive education is that:',
    [
      'All learners learn together in the same classroom with necessary support',
      'Children study at home only',
      'Only gifted children are admitted',
      'Special schools are the only option',
    ],
    0,
    'Inclusion means educating all together with support.',
  ],
  // Q44
  [
    'Communication',
    "In the Shannon-Weaver model of communication, 'noise' refers to:",
    [
      'Only loud sound in the classroom',
      'Any disturbance that interferes with accurate reception of the message',
      'The feedback given by the receiver',
      'The medium carrying the message',
    ],
    1,
    'Noise is any interference, physical or psychological, distorting the message.',
  ],
  // Q45
  [
    'Educational Policies',
    'The school structure proposed by the National Education Policy 2020 is:',
    ['10+2', '5+3+3+4', '6+3+3', '8+4'],
    1,
    'Foundational, preparatory, middle and secondary stages.',
  ],
  // Q46
  [
    'Educational Psychology',
    "Arrange Bronfenbrenner's environmental systems from innermost to outermost:\nA. Macrosystem\nB. Microsystem\nC. Exosystem\nD. Mesosystem",
    ['D, B, C, A', 'B, D, C, A', 'A, C, D, B', 'B, C, D, A'],
    1,
    'Micro, Meso, Exo, Macro.',
  ],
  // Q47
  [
    'Assessment Methods',
    'Which of the following tools is most suitable for assessing attitudes (affective domain)?',
    ['Intelligence test', 'Achievement test', 'Aptitude test', 'Attitude scale'],
    3,
    'Attitudes are measured with attitude scales.',
  ],
  // Q48
  [
    'Educational Psychology',
    'Studying a subject because one finds it interesting is an example of:',
    ['Intrinsic motivation', 'Social motivation', 'Negative motivation', 'Extrinsic motivation'],
    0,
    'Intrinsic motivation comes from within.',
  ],
  // Q49
  [
    'Educational Psychology',
    'The Laws of Readiness, Exercise and Effect are associated with:',
    ['Pavlov', 'Bruner', 'Piaget', 'Thorndike'],
    3,
    "Thorndike's connectionism.",
  ],
  // Q50
  [
    'Communication',
    "In Berlo's SMCR model of communication, 'C' stands for:",
    ['Context', 'Content', 'Code', 'Channel'],
    3,
    'SMCR = Source, Message, Channel, Receiver.',
  ],
  // Q51
  [
    'Educational Psychology',
    'A child who can reason logically about hypothetical and abstract problems is in which Piagetian stage?',
    [
      'Preoperational stage',
      'Sensorimotor stage',
      'Concrete operational stage',
      'Formal operational stage',
    ],
    3,
    'Abstract and hypothetical thinking appears in the formal operational stage (11 years and above).',
  ],
  // Q52
  [
    'Teaching & Training Methods',
    'Which of the following is NOT a characteristic of a good learning objective?',
    ['Vague and general', 'Learner-centred', 'Measurable', 'Specific'],
    0,
    'Good objectives are specific, measurable and learner-centred, never vague.',
  ],
  // Q53
  [
    'Educational Policies',
    'NEP 2020 advocates which of the following for higher education?',
    [
      'Only rote-based examinations',
      'Multiple entry and exit options',
      'A rigid single-stream system',
      'Removal of credits',
    ],
    1,
    'NEP 2020 promotes flexibility with multiple entry and exit.',
  ],
  // Q54
  [
    'Communication',
    'Arrange the elements of the basic communication process in sequence:\nA. Sender\nB. Encoding\nC. Channel\nD. Decoding\nE. Receiver',
    ['A, B, D, C, E', 'B, A, C, D, E', 'A, B, C, D, E', 'A, C, B, E, D'],
    2,
    'Sender encodes, sends via channel, receiver decodes and receives.',
  ],
  // Q55
  [
    'Educational Technologies',
    'Artificial Intelligence can support personalised learning mainly by:',
    [
      'Restricting access to resources',
      'Removing teachers from classrooms',
      'Eliminating all assessment',
      'Adapting content and pace to each learner',
    ],
    3,
    'Adaptive learning is a key AI application.',
  ],
  // Q56
  [
    'Educational Psychology',
    'Carl Rogers is best known in education for:',
    [
      'Student-centred, experiential learning',
      'Trial and error learning',
      'Operant conditioning',
      'Insight learning',
    ],
    0,
    'Rogers advocated humanistic, learner-centred education.',
  ],
  // Q57
  [
    'Teaching & Training Methods',
    "The concepts of 'reflection-in-action' and 'reflection-on-action' are associated with:",
    ['B. F. Skinner', 'Ivan Pavlov', 'Donald Schon', 'Abraham Maslow'],
    2,
    'Schon described the reflective practitioner.',
  ],
  // Q58
  [
    'Assessment Methods',
    'The percentage of examinees who answer an item correctly is called its:',
    ['Reliability coefficient', 'Difficulty index', 'Discrimination index', 'Validity coefficient'],
    1,
    'Difficulty index reflects the proportion answering correctly.',
  ],
  // Q59
  [
    'Learning and Pedagogy',
    'A defining element of cooperative learning is:',
    [
      'Competition for ranks',
      'Silent individual work',
      'Teacher monologue',
      'Positive interdependence among group members',
    ],
    3,
    'Members sink or swim together.',
  ],
  // Q60
  [
    'Assessment Methods',
    'The Mini-CEX is:',
    [
      'A community survey',
      'A computer-based multiple-choice test',
      'Observation of a real clinical encounter followed by structured feedback',
      'A large-group lecture',
    ],
    2,
    'Mini Clinical Evaluation Exercise is workplace-based assessment.',
  ],
  // Q61
  [
    'Educational Psychology',
    'Removing an unpleasant stimulus to increase the probability of a behaviour is called:',
    ['Positive reinforcement', 'Punishment', 'Extinction', 'Negative reinforcement'],
    3,
    'Negative reinforcement strengthens behaviour by removing an aversive stimulus.',
  ],
  // Q62
  [
    'Andragogy in Education',
    'Heutagogy is concerned with:',
    [
      'Teacher-determined learning',
      'Rote memorisation',
      'Self-determined learning',
      'Education of young children only',
    ],
    2,
    'Heutagogy (Hase and Kenyon) is the study of self-determined learning.',
  ],
  // Q63
  [
    'Educational Technologies',
    'Which of the following is a Learning Management System (LMS)?',
    ['Adobe Photoshop', 'Notepad', 'Moodle', 'Microsoft Excel'],
    2,
    'Moodle is an open-source LMS.',
  ],
  // Q64
  [
    'Teaching & Training Methods',
    'Microteaching was first developed at:',
    ['Oxford University', 'Stanford University', 'Harvard University', 'Columbia University'],
    1,
    'Dwight Allen and colleagues, 1963.',
  ],
  // Q65
  [
    'Educational Policies',
    'Which Act in India prohibits physical punishment and mental harassment of children in schools?',
    [
      'Right of Children to Free and Compulsory Education Act, 2009',
      'Factories Act',
      'Consumer Protection Act',
      'Right to Information Act',
    ],
    0,
    'Section 17 of the RTE Act 2009 prohibits physical punishment and mental harassment.',
  ],
  // Q66
  [
    'Learning and Pedagogy',
    "The 'banking concept of education' was criticised by:",
    ['J. F. Herbart', 'B. F. Skinner', 'Paulo Freire', 'Jean Piaget'],
    2,
    'Freire criticised it in Pedagogy of the Oppressed.',
  ],
  // Q67
  [
    'Assessment Methods',
    'The type of validity judged by subject experts examining the test items is:',
    ['Content validity', 'Predictive validity', 'Construct validity', 'Concurrent validity'],
    0,
    'Expert scrutiny of coverage of content = content validity.',
  ],
  // Q68
  [
    'Teaching & Training Methods',
    'In learner-centred teaching, the teacher mainly acts as a:',
    ['Passive observer', 'Sole source of knowledge', 'Dictator', 'Facilitator'],
    3,
    'The teacher guides and supports the learner.',
  ],
  // Q69
  [
    'Assessment Methods',
    'Arrange the steps of constructing an achievement test:\nA. Preparing the blueprint\nB. Writing the items\nC. Try-out of the test\nD. Final revision and standardisation\nE. Deciding the purpose of the test',
    ['A, E, B, C, D', 'E, A, B, C, D', 'E, B, A, C, D', 'E, A, B, D, C'],
    1,
    'Purpose, blueprint, items, try-out, standardisation.',
  ],
  // Q70
  [
    'Educational Technologies',
    'Materials that are freely available for use, adaptation and sharing under open licences are called:',
    [
      'Local Area Networks',
      'Open Educational Resources (OER)',
      'Closed Digital Libraries',
      'Computer-Based Tests',
    ],
    1,
    'OER are openly licensed teaching-learning materials.',
  ],
  // Q71
  [
    'Educational Technologies',
    'Computer-Assisted Instruction evolved mainly from:',
    ['The project method', 'The Dalton plan', 'The lecture method', 'Programmed learning'],
    3,
    'CAI builds on programmed instruction principles of Skinner.',
  ],
  // Q72
  [
    'Educational Psychology',
    'A self-regulated learner will most likely:',
    [
      'Wait for the teacher to instruct every step',
      'Set goals and monitor his or her own progress',
      'Avoid feedback',
      'Rely only on memorisation',
    ],
    1,
    'Goal setting, monitoring and reflection characterise self-regulation.',
  ],
  // Q73
  [
    'Teaching & Training Methods',
    'Problem-Based Learning originated in medical education at:',
    [
      'Yale University',
      'Cambridge University',
      'Banaras Hindu University',
      'McMaster University',
    ],
    3,
    'PBL began at McMaster University, Canada, in the 1960s.',
  ],
  // Q74
  [
    'Teaching & Training Methods',
    'The project method of teaching is credited to:',
    ['B. F. Skinner', 'W. H. Kilpatrick', 'Pestalozzi', 'Friedrich Froebel'],
    1,
    "Kilpatrick popularised the project method based on Dewey's ideas.",
  ],
  // Q75
  [
    'Educational Psychology',
    "The interaction between a child's home and school belongs to which system of Bronfenbrenner?",
    ['Exosystem', 'Mesosystem', 'Microsystem', 'Macrosystem'],
    1,
    'Links between microsystems form the mesosystem.',
  ],
  // Q76
  [
    'Teaching & Training Methods',
    'Teaching at the level that emphasises critical thinking and problem solving is the:',
    ['Rote level', 'Understanding level', 'Reflective level', 'Memory level'],
    2,
    "Hunt's reflective level of teaching focuses on problem solving and critical thinking.",
  ],
  // Q77
  [
    'Assessment Methods',
    "The evaluation conducted at the start of instruction to know the learner's entry behaviour is:",
    [
      'Placement evaluation',
      'Summative evaluation',
      'Term-end evaluation',
      'Formative evaluation',
    ],
    0,
    'Placement evaluation identifies readiness and entry behaviour.',
  ],
  // Q78
  [
    'Teaching & Training Methods',
    "The teaching skill of 'stimulus variation' is mainly used to:",
    [
      'Evaluate learning',
      'Provide reinforcement only',
      'Close the lesson',
      "Maintain the learners' attention",
    ],
    3,
    'Varying voice, gestures and movement holds attention.',
  ],
  // Q79
  [
    'Educational Technologies',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. LAN | I. Covers a city |\n| B. WAN | II. Small area such as one building |\n| C. PAN | III. Very large geographical area |\n| D. MAN | IV. Personal devices within a few metres |',
    [
      'A-III, B-II, C-I, D-IV',
      'A-I, B-III, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-IV, C-III, D-I',
    ],
    2,
    'LAN: building; WAN: large area; PAN: personal; MAN: city.',
  ],
  // Q80
  [
    'Educational Psychology',
    'When learning of one task helps in learning another task, it is called:',
    ['Zero transfer', 'Negative transfer', 'Positive transfer', 'Interference'],
    2,
    'Positive transfer facilitates new learning.',
  ],
  // Q81
  [
    'Communication',
    "The 'grapevine' is an example of:",
    [
      'Informal communication',
      'Formal communication',
      'Downward communication',
      'Mass communication',
    ],
    0,
    'Grapevine is an informal, unofficial network.',
  ],
  // Q82
  [
    'Educational Psychology',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Pavlov | I. Social learning |\n| B. Skinner | II. Insight learning |\n| C. Bandura | III. Operant conditioning |\n| D. Kohler | IV. Classical conditioning |',
    [
      'A-IV, B-III, C-II, D-I',
      'A-I, B-II, C-III, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-I, D-II',
    ],
    3,
    'Pavlov - classical; Skinner - operant; Bandura - social learning; Kohler - insight learning.',
  ],
  // Q83
  [
    'Learning and Pedagogy',
    "The lowest level of the affective domain in Krathwohl's taxonomy is:",
    ['Organization', 'Valuing', 'Characterization', 'Receiving'],
    3,
    'Receiving, Responding, Valuing, Organization, Characterization.',
  ],
  // Q84
  [
    'Educational Psychology',
    "Arrange the stages of Piaget's cognitive development in order:\nA. Concrete operational\nB. Sensorimotor\nC. Formal operational\nD. Preoperational",
    ['B, D, A, C', 'D, B, A, C', 'B, A, D, C', 'B, D, C, A'],
    0,
    'Sensorimotor, Preoperational, Concrete operational, Formal operational.',
  ],
  // Q85
  [
    'Teaching & Training Methods',
    'Which of the following are features of Problem-Based Learning?\nA. Starts with a real-life problem\nB. Works in small groups\nC. Teacher supplies all the answers\nD. Promotes self-directed learning\nE. Teacher acts as a facilitator',
    ['A, B, D and E only', 'A, C and D only', 'B, C and E only', 'A, B, C and D only'],
    0,
    'In PBL the teacher facilitates; learners search for answers.',
  ],
  // Q86
  [
    'Classroom Management',
    'Which seating arrangement best supports group discussion?',
    ['Straight rows facing the board', 'Single file', 'Circle or U-shape', 'Back-to-back'],
    2,
    'Face-to-face arrangements promote interaction.',
  ],
  // Q87
  [
    'Communication',
    'A key feature of mass communication is that:',
    [
      'It uses only written words',
      'Feedback is immediate and personal',
      'It is always face-to-face',
      'The message reaches a large, heterogeneous audience simultaneously',
    ],
    3,
    'Radio, TV and newspapers address large audiences at once.',
  ],
  // Q88
  [
    'Teaching & Training Methods',
    "'Proceed from simple to complex' and 'known to unknown' are examples of:",
    ['Maxims of teaching', 'Teaching aids', 'Evaluation tools', 'Learning outcomes'],
    0,
    'These are classical maxims of teaching.',
  ],
  // Q89
  [
    'Andragogy in Education',
    "Which of the following are assumptions of Knowles' andragogy?\nA. Self-concept moves toward self-direction\nB. Experience is a rich resource for learning\nC. Readiness to learn is linked to social roles\nD. Learning orientation is always subject-centred\nE. Learners are problem-centred",
    ['B, C, D and E only', 'A, B, C and E only', 'A, B, D and E only', 'A, C, D and E only'],
    1,
    'Adult learners are problem-centred, not always subject-centred.',
  ],
  // Q90
  [
    'Assessment Methods',
    "'Assessment of learning' is mainly associated with which type of assessment?",
    [
      'Placement assessment',
      'Summative assessment',
      'Formative assessment',
      'Diagnostic assessment',
    ],
    1,
    'Assessment of learning is summative; assessment for learning is formative.',
  ],
  // Q91
  [
    'Educational Technologies',
    'Combining online learning with face-to-face classroom teaching is called:',
    ['Rote learning', 'Blended learning', 'Programmed learning', 'Incidental learning'],
    1,
    'Blended learning merges online and face-to-face modes.',
  ],
  // Q92
  [
    'Educational Psychology',
    'The IQ range generally taken for gifted children is:',
    ['130 and above', '90 to 110', '70 to 85', '50 to 70'],
    0,
    'IQ of 130 or above is generally considered gifted.',
  ],
  // Q93
  [
    'Teaching & Training Methods',
    "Arrange the steps of Morrison's teaching cycle in the correct sequence:\nA. Presentation\nB. Exploration\nC. Recitation\nD. Assimilation\nE. Organization",
    ['B, A, D, E, C', 'A, B, D, E, C', 'B, A, E, D, C', 'B, D, A, E, C'],
    0,
    "Morrison's steps: Exploration, Presentation, Assimilation, Organization, Recitation.",
  ],
  // Q94
  [
    'Teaching & Training Methods',
    "In the 5E instructional model, the 'Elaborate' phase involves:",
    [
      'Applying the learned concepts to new situations',
      'Capturing interest with a hook',
      'Final testing of learners',
      'Teacher lecturing on the concept',
    ],
    0,
    'Elaborate extends and applies understanding.',
  ],
  // Q95
  [
    'Educational Technologies',
    'NPTEL is a joint initiative of:',
    ['UGC and AICTE only', 'NIOS and IGNOU', 'IITs and IISc', 'NCERT and CBSE'],
    2,
    'National Programme on Technology Enhanced Learning by IITs and IISc.',
  ],
  // Q96
  [
    'Educational Psychology',
    'The gap between what a learner can do alone and what he or she can do with guidance is called:',
    ['Schema', 'Zone of Proximal Development', 'Equilibration', 'Assimilation'],
    1,
    "ZPD is Vygotsky's key concept.",
  ],
  // Q97
  [
    'Assessment Methods',
    'Multisource feedback is also known as:',
    ['Microteaching', 'Blueprinting', 'Item banking', '360-degree feedback'],
    3,
    'Feedback is collected from peers, seniors, juniors, patients and self.',
  ],
  // Q98
  [
    'Communication',
    'Classroom communication is effective mainly when:',
    [
      'The message is understood by the learner as the teacher intended',
      'The teacher speaks continuously',
      'Students remain silent',
      'Notes are dictated',
    ],
    0,
    'Effectiveness is judged by shared understanding.',
  ],
  // Q99
  [
    'Learning and Pedagogy',
    'Match List I with List II:\n| List I | List II |\n| --- | --- |\n| A. Froebel | I. Learning by doing |\n| B. Montessori | II. Nai Talim (Basic Education) |\n| C. Dewey | III. Kindergarten |\n| D. Gandhi | IV. Prepared environment with didactic material |',
    [
      'A-IV, B-III, C-II, D-I',
      'A-III, B-II, C-I, D-IV',
      'A-I, B-IV, C-III, D-II',
      'A-III, B-IV, C-I, D-II',
    ],
    3,
    'Match each educator with the associated idea.',
  ],
  // Q100
  [
    'Assessment Methods',
    'Which of the following is a non-testing tool of evaluation?',
    ['Multiple-choice test', 'Anecdotal record', 'Short-answer test', 'Essay test'],
    1,
    'Records, observation and checklists are non-testing tools.',
  ],
];

const mock4Questions: NtetQuestion[] = NTET_MOCK_TEST_4_ITEMS.map(
  ([subject, prompt, options, correctIndex, explanation], idx) => ({
    id: `ntet_m4_q${String(idx + 1).padStart(3, '0')}`,
    questionNumber: idx + 1,
    subject,
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation,
    verified: true,
  })
);

export const NTET_MOCK_TEST_4: NtetTest = {
  id: 'ntet_mock_test_4',
  title: 'NTET Homoeopathy – MOCK TEST 04',
  description:
    '100-question full-length NTET practice mock test written on the NTET 2025 & 2026 pattern — featuring direct MCQs, NOT questions, arrange-in-sequence, Match List I with List II, and statement-combination items with instant feedback, verified answer key, and concise explanations.',
  category: 'full_mock',
  examYear: 2026,
  status: 'published',
  durationMins: 120,
  marksPerQuestion: 1,
  negativeMarks: 0,
  allowRetake: true,
  allowAnswerReview: true,
  instantFeedback: true,
  instructions: NTET_MOCK_TEST_4_INSTRUCTIONS,
  totalQuestions: mock4Questions.length,
  totalMarks: mock4Questions.length,
  allVerified: true,
  sourceNote:
    'NTET Mock Test 04 (100 Fresh Practice MCQs based on NTET 2025 & 2026 Pattern · Verified Answer Key & Explanations)',
  isSeed: true,
  createdAt: '2026-04-20T00:00:00.000Z',
  updatedAt: '2026-04-20T00:00:00.000Z',
  questions: mock4Questions,
};
