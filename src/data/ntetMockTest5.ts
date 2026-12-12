import type { NtetQuestion, NtetTest } from '../types/ntet.ts';

type MockTest5Item = readonly [
  subject: string,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
];

const NTET_MOCK_TEST_5_INSTRUCTIONS = `1. Examination Duration: 100 Minutes (01:40 Hours). The live countdown timer begins only when you click "Start Test" below.
2. Total Questions & Maximum Marks: 100 Multiple Choice Questions (MCQs) carrying +1 mark each (Total: 100 Marks), compiled on the NTET 2025 (July) and NTET 2026 examination pattern.
3. Official NTA Marking Scheme: +1 mark is awarded for each correct answer. There is NO negative marking (0 marks) for incorrect or unattempted questions.
4. Instant Answer Feedback Mode: Selecting an option immediately highlights whether your answer is correct (green) or incorrect (red), highlights the verified correct option in green, and displays the short explanation below.
5. Navigation & Review: Use Previous, Next, Save & Next, Mark for Review & Next, and the 1–100 Question Navigation Palette to track Answered, Not Answered, Not Visited, and Marked for Review questions.
6. Submission & Post-Test Review: Click "Submit Test" at any time (with confirmation summary) or allow auto-submit when the timer reaches 00:00:00. Full score breakdown, accuracy metrics, domain-wise analytics, and detailed answer review are shown immediately upon submission.`;

const NTET_MOCK_TEST_5_ITEMS: readonly MockTest5Item[] = [
  // Q1
  [
    'Teaching & Training Methods',
    'Arrange the following steps of the structure model of Syntax in hierarchical order:\nA. Application\nB. Comparison\nC. Generalization\nD. Preparation\nE. Presentation',
    ['B, E, C, D, A', 'E, A, B, C, D', 'C, B, A, D, E', 'D, E, B, C, A'],
    3,
    'Herbartian syntax: Preparation, Presentation, Comparison, Generalization, Application.',
  ],
  // Q2
  [
    'Teaching & Training Methods',
    'Clinical Teaching is a three-way dynamic between:',
    [
      'Institution, Student and Discipline in Classroom',
      'Teacher, Student and Patient',
      'Doctor, Patient and Methods of teaching',
      'Teacher, Curriculum and Assessment',
    ],
    1,
    'Clinical teaching involves teacher, student and patient.',
  ],
  // Q3
  [
    'Teaching & Training Methods',
    'Which of the following are teaching skills?\nA. Black board writing\nB. Illustration\nC. Social construct\nD. Self-regulation\nE. Introduction',
    ['B, C and E Only', 'A, B and E Only', 'A, C and D Only', 'A, B, D and E Only'],
    1,
    'Social construct and self-regulation are learning/psychology concepts, not teaching skills.',
  ],
  // Q4
  [
    'Teaching & Training Methods',
    "Arrange the steps of the 'Seven-Jump Model' (Maastricht) of Project/Problem Based Learning in the correct sequence:\nA. Synthesize and test the information\nB. Collect Information\nC. Make inventory and Formulate Learning Questions\nD. Define and Analyze the Problem\nE. Clarify terms and Concepts in the problem",
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    1,
    'Clarify terms, define problem, inventory + learning questions, collect information, synthesize.',
  ],
  // Q5
  [
    'Educational Psychology',
    'Match List-I (Learning theories) with List-II (Profounder):\n| List-I | List-II |\n| --- | --- |\n| A. Trial and Error Learning | I. Skinner |\n| B. Classical Conditioning | II. Thorndike |\n| C. Operant Conditioning | III. Roger |\n| D. Experiential Learning | IV. Pavlov |',
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
    ],
    3,
    'Thorndike - trial and error; Pavlov - classical; Skinner - operant; Rogers - experiential.',
  ],
  // Q6
  [
    'Teaching & Training Methods',
    "Arrange the stages of Peyton (1998) known as the 'four stage approach' in the correct sequence:\nA. Repetition of the skill with full explanation, encouraging the learner to ask questions\nB. Demonstration of the skill at normal speed with little or no explanation\nC. Repetition until the demonstrator is satisfied that the learner fully understands the skill\nD. Completion of the achievement of the skill under supervision of the demonstrator",
    ['B, A, C, D', 'D, A, C, B', 'A, B, C, D', 'B, C, A, D'],
    0,
    'Demonstration, Deconstruction, Comprehension, Performance.',
  ],
  // Q7
  [
    'Educational Technologies',
    'Which of the following skills are necessary to use ICT for a Data Management System?\nA. Data gathering\nB. Data storing\nC. Data analysis\nD. Sending email',
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    2,
    'Sending email is communication, not a data-management skill.',
  ],
  // Q8
  [
    'Teaching & Training Methods',
    'Arrange the following teacher-related actions in the effective teaching sequence:\nA. Understanding learner difference\nB. Setting instructional objectives\nC. Selecting teaching aids\nD. Delivering instructions\nE. Evaluating learning',
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    2,
    'Understand learners, set objectives, select aids, deliver, evaluate.',
  ],
  // Q9
  [
    'Assessment Methods',
    'Arrange the following components of Computer Based Assessment in hierarchical order:\nA. Assessment generation\nB. Storage, retrieval and transmission\nC. Assessment delivery\nD. Assessment scoring and interpretation',
    ['A, C, D, B', 'B, A, D, C', 'A, D, B, C', 'A, B, D, C'],
    0,
    'Generate, deliver, score/interpret, then store/retrieve/transmit.',
  ],
  // Q10
  [
    'Educational Psychology',
    'Which of the following are learner-related factors that affect teaching?\nA. Intelligence\nB. Motivation\nC. Teaching Method\nD. Previous Knowledge\nE. Attitude',
    ['A, B, D and E only', 'A, C and D only', 'A, B and C only', 'B, C and E only'],
    0,
    'Teaching method is a teacher-related factor.',
  ],
  // Q11
  [
    'Learning and Pedagogy',
    'According to Bloom, Krathwohl and Masia (1964), arrange the five classes of the Affective domain in hierarchical order:\nA. Characterization\nB. Valuing\nC. Organization\nD. Responding\nE. Receiving',
    ['A, B, C, E, D', 'B, A, D, C, E', 'E, D, B, C, A', 'A, C, B, E, D'],
    2,
    'Receiving, Responding, Valuing, Organization, Characterization.',
  ],
  // Q12
  [
    'Teaching & Training Methods',
    "Match List-I (Year) with List-II (Instructional Design Model):\n| List-I | List-II |\n| --- | --- |\n| A. 1950 | I. Dick and Carey Model |\n| B. 1965 | II. B.F. Skinner's Programmed Instructional Model |\n| C. 1970 | III. Gagne's Eight stages of Learning |\n| D. 1978 | IV. ADDIE Model |",
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
    ],
    1,
    'Skinner (1950s), Gagne (1965), ADDIE (1970s), Dick and Carey (1978).',
  ],
  // Q13
  [
    'Educational Psychology',
    'Match List-I (Learning styles) with List-II:\n| List-I | List-II |\n| --- | --- |\n| A. Visual learners | I. Best understand new content through listening and speaking (lectures, group discussions) |\n| B. Auditory learners | II. Best understand information through tactile representation of information |\n| C. Reading/writing preference | III. Prefer images, maps and graphic organizers to understand new information |\n| D. Kinesthetic learners | IV. Learn best through words |',
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-I, C-II, D-III',
    ],
    1,
    'VARK model: Visual - images; Aural - listening; Read/write - words; Kinesthetic - tactile.',
  ],
  // Q14
  [
    'Teaching & Training Methods',
    'Match List-I (Levels of Teaching) with List-II (Main characteristics):\n| List-I | List-II |\n| --- | --- |\n| A. Memory Level | I. Critical Thinking |\n| B. Understanding Level | II. Recall of facts |\n| C. Reflective Level | III. Problem solving |\n| D. Teaching Objectives | IV. Desired Learning outcomes |',
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-III, C-I, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    2,
    'Memory = recall; Understanding = problem solving; Reflective = critical thinking.',
  ],
  // Q15
  [
    'Educational Psychology',
    'Knowing that someone grew up before mobiles existed is an example of understanding someone based on their ______.',
    ['Exosystem', 'Microsystem', 'Mesosystem', 'Chronosystem'],
    3,
    "Bronfenbrenner's chronosystem = time/historical period.",
  ],
  // Q16
  [
    'Communication',
    "Arrange the stages of Laswell's Linear Model of Communication:\nA. Sender\nB. Message\nC. Medium\nD. Receiver\nE. Result",
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    2,
    'Who - says what - in which channel - to whom - with what effect.',
  ],
  // Q17
  [
    'Teaching & Training Methods',
    'Match List-I (Levels) with List-II (Models):\n| List-I | List-II |\n| --- | --- |\n| A. Memory Level | I. Tassinari Model |\n| B. Understanding Level | II. Morrison Teaching Model |\n| C. Reflective Level | III. Bigge and Hunt Teaching Model |\n| D. Dynamic Model for Autonomy | IV. Herbartian Model |',
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-I, D-III',
    ],
    2,
    'Memory - Herbart; Understanding - Morrison; Reflective - Bigge and Hunt; Autonomy - Tassinari.',
  ],
  // Q18
  [
    'Communication',
    "Arrange the different communication models as per the period of development (year):\nA. Laswell's Linear Model\nB. Shannon-Weaver Model\nC. Osgood-Schramm Model\nD. Wesley-Maclean Model",
    ['B, A, C, D', 'D, A, C, B', 'A, B, C, D', 'B, C, A, D'],
    2,
    'Laswell 1948, Shannon-Weaver 1949, Osgood-Schramm 1954, Westley-MacLean 1957.',
  ],
  // Q19
  [
    'Learning and Pedagogy',
    'Arrange the general stages of curricular transaction in the correct sequence:\nA. Rationale (Why to teach the subject?)\nB. Evaluation (Application)\nC. Content (What to teach?)\nD. Mode (How to teach?)\nE. Objective (Why to teach the curricular element?)',
    ['E, A, B, C, D', 'D, B, C, E, A', 'C, A, D, B, E', 'A, E, C, D, B'],
    3,
    'Rationale, Objective, Content, Mode, Evaluation.',
  ],
  // Q20
  [
    'Communication',
    'Non-verbal Communication includes:\nA. Facial Expressions\nB. Gestures and Postures\nC. Eye Contact\nD. Wit and Humour\nE. Movement',
    ['D only', 'A, B, C and E only', 'A, B and C only', 'C and E only'],
    1,
    'Wit and humour are verbal.',
  ],
  // Q21
  [
    'Assessment Methods',
    'What is the correct order of the following steps in evaluation of students?\nA. Identification of Objectives\nB. Selection of Evaluation Tools\nC. Writing Objectives in terms of Behavioral change of learners\nD. Scoring and interpretation of Result\nE. Administration of Evaluation Tool',
    ['A, B, C, E, D', 'B, A, D, C, E', 'B, A, C, D, E', 'A, C, B, E, D'],
    3,
    'Objectives, behavioural wording, tools, administer, score/interpret.',
  ],
  // Q22
  [
    'Teaching & Training Methods',
    'Match List-I (Definition) with List-II (Instructional approach):\n| List-I | List-II |\n| --- | --- |\n| A. Two or more teachers plan and teach a topic to the same group in the same period | I. Blended Learning |\n| B. Merge online learning through online platforms with face-to-face classroom situations | II. Interactive Instruction |\n| C. Instructional design according to specific learning principles of a learning theory | III. Team Teaching |\n| D. Instructional context for blending of comments, counter comments, questions, answers, discussion and problem solving | IV. Teaching Model |',
    [
      'A-III, B-I, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-I, C-III, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
    'Team teaching; blended learning; teaching model; interactive instruction.',
  ],
  // Q23
  [
    'Andragogy in Education',
    'Arrange the steps of the Self-Directed Learning method in hierarchical order:\nA. Evaluate learning readiness\nB. Establish learning objectives\nC. Participate in the educational procedure\nD. Evaluate learning',
    ['B, C, A, D', 'A, B, C, D', 'C, B, A, D', 'D, C, B, A'],
    1,
    'Readiness, objectives, participation, evaluation (Knowles).',
  ],
  // Q24
  [
    'Classroom Management',
    "Which of the following classroom practices help to establish a positive learning environment?\nA. Providing feedback on student's work every seven weeks\nB. Having daily routines for students to follow\nC. Calling your favorite students by their names\nD. Providing a warm welcome for every student as they arrive in class\nE. Encouraging students to ask and answer questions",
    ['A and E only', 'B, D and E only', 'B and C only', 'A, D and E only'],
    1,
    'Feedback every seven weeks is too slow; favouring some students is unfair.',
  ],
  // Q25
  [
    'Educational Psychology',
    "Match List-I (Piaget's stages) with List-II (Age group):\n| List-I | List-II |\n| --- | --- |\n| A. Sensorimotor Stage | I. 0-2 years |\n| B. Concrete operational Stage | II. above 11 years |\n| C. Pre operational Stage | III. 2-7 years |\n| D. Formal operational Stage | IV. 7-11 years |",
    [
      'A-I, B-IV, C-III, D-II',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-I, D-III',
      'A-I, B-IV, C-II, D-III',
    ],
    0,
    'Sensorimotor 0-2, Preoperational 2-7, Concrete 7-11, Formal 11+.',
  ],
  // Q26
  [
    'Classroom Management',
    'By ensuring equity in the classroom, which of the following benefits are most common?\nA. Enhancing the quality of classroom environment\nB. Distressing mental health conditions\nC. Opportunity for every child to try and succeed\nD. Decreasing cooperation and collaboration among students\nE. Contributing to economic growth',
    ['A and E only', 'B, D and E only', 'B and C only', 'A, C and E only'],
    3,
    'B and D are negative outcomes.',
  ],
  // Q27
  [
    'Communication',
    'Select the appropriate causes of miscommunication.\nA. If receiver is receiving many messages at a time, confusion will be created.\nB. Lack of sequence in the messages also creates miscommunication.\nC. Communication is meaningful interaction among humans, means whatever we speak, it is understood by others.\nD. If speed of communicating the message is very fast, the receiver will not be able to follow it correctly.',
    ['A, B and C Only', 'A, B and D Only', 'B, C and D Only', 'A, C and D Only'],
    1,
    'C is a definition of communication, not a cause of miscommunication.',
  ],
  // Q28
  [
    'Classroom Management',
    'Match List-I (Conflict handling style) with List-II:\n| List-I | List-II |\n| --- | --- |\n| A. Accommodating | I. I win, you win |\n| B. Collaborating | II. No winners, no losers |\n| C. Competing | III. I lose, you win |\n| D. Avoiding | IV. I win, you lose |',
    [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-II, C-IV, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
    ],
    0,
    'Accommodating = lose/win; Collaborating = win/win; Competing = win/lose; Avoiding = no winners.',
  ],
  // Q29
  [
    'Teaching & Training Methods',
    'Arrange the following components of Training in a correct sequence:\nA. Motivation\nB. Opportunity to practice\nC. Goal\nD. Opportunity to learn\nE. Follow up',
    ['C, D, E, B, A', 'B, A, D, E, C', 'C, A, D, B, E', 'A, D, B, C, E'],
    2,
    'Goal, Motivation, Opportunity to learn, Opportunity to practice, Follow up.',
  ],
  // Q30
  [
    'Assessment Methods',
    'The Objective Structured Clinical Examination (OSCE) assessment technique originated in:',
    ['USA', 'Canada', 'United Kingdom', 'India'],
    2,
    'Harden introduced OSCE in Dundee, UK (1975).',
  ],
  // Q31
  [
    'Teaching & Training Methods',
    'Choose the correct sequence of the 5-E approach:\nA. Explore\nB. Evaluate\nC. Explain\nD. Engage\nE. Elaborate',
    ['B, C, A, D, E', 'E, D, C, A, B', 'A, C, D, B, E', 'D, A, C, E, B'],
    3,
    'Engage, Explore, Explain, Elaborate, Evaluate.',
  ],
  // Q32
  [
    'Assessment Methods',
    "Arrange the basic steps of Miller's Hierarchical Framework for Clinical Competence:\nA. Know how\nB. Do\nC. Show how\nD. Know",
    ['D, A, C, B', 'B, D, C, A', 'D, A, B, C', 'A, C, D, B'],
    0,
    'Knows, Knows how, Shows how, Does.',
  ],
  // Q33
  [
    'Educational Technologies',
    "Match List-I (Criteria for selecting technology) with List-II:\n| List-I | List-II |\n| --- | --- |\n| A. Instructional | I. Required equipment and specifications, ease of use, speed of use, audio/video input, flexibility |\n| B. Technical | II. Interactivity, integrative capacity, learner control, learner/teacher attitude and learners' achievement |\n| C. Ethical | III. Technical maintenance, space and time feasibility, support system, staff development and community partnership |\n| D. Organizational | IV. Technical ethics like licensing, user right, permission, open sourcing |",
    [
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    1,
    'Matches the descriptions in the list.',
  ],
  // Q34
  [
    'Assessment Methods',
    'Which of the following characteristics are associated with the Objective Structured Clinical Examination?\nA. Multiple stations assessing different skills\nB. High subjectivity in scoring\nC. Standardized checklist for evaluation\nD. Long unstructured practical case discussion\nE. Focus on practical and clinical skills',
    ['A and D only', 'A, B and D only', 'B and C only', 'A, C and E only'],
    3,
    'OSCE is objective and structured, not subjective or unstructured.',
  ],
  // Q35
  [
    'Educational Psychology',
    "Arrange the needs identified in Maslow's theory in hierarchical order (lowest to highest):\nA. Self-esteem needs\nB. Safety needs\nC. Physiological needs\nD. Self-actualization needs\nE. Belongingness and love needs",
    ['B, C, A, E, D', 'A, B, C, D, E', 'C, B, E, A, D', 'D, E, C, B, A'],
    2,
    'Physiological, Safety, Belongingness/Love, Esteem, Self-actualization.',
  ],
  // Q36
  [
    'Assessment Methods',
    'Which of the following assessment practices demonstrate effective use of feedback?\nA. Providing timely and specific feedback\nB. Giving only marks without comments\nC. Encouraging self-reflection among learners\nD. Delaying feedback until course completion\nE. Using feedback to improve learning',
    ['A, C and E only', 'A, B and D only', 'B and C only', 'A, D and E only'],
    0,
    'B and D are poor feedback practices.',
  ],
  // Q37
  [
    'Communication',
    'Identify the correct order of events used by a radio station to send the message to the public:\nA. Studio\nB. Transmitter\nC. Listener\nD. Control room',
    ['A, B, C, D', 'D, C, B, A', 'A, D, B, C', 'A, C, D, B'],
    2,
    'Studio, Control room, Transmitter, Listener.',
  ],
  // Q38
  [
    'Assessment Methods',
    'Match List-I (Evaluation) with List-II (Purpose):\n| List-I | List-II |\n| --- | --- |\n| A. Placement evaluation | I. to certify the learner |\n| B. Diagnostic evaluation | II. to know mastery in content |\n| C. Formative evaluation | III. identify learning difficulties |\n| D. Summative evaluation | IV. to know entry behavior |',
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    3,
    'Placement = entry behaviour; Diagnostic = difficulties; Formative = mastery; Summative = certification.',
  ],
  // Q39
  [
    'Communication',
    'Match List-I (Barriers of communication) with List-II (Features):\n| List-I | List-II |\n| --- | --- |\n| A. Semantic barrier | I. Lack of confidence between the sender and the receiver |\n| B. Presentation barrier | II. Lack of availability of communication equipments |\n| C. Personal barrier | III. Using highly technical words in the message |\n| D. Organizational barrier | IV. Including too many facts and information in one paragraph |',
    [
      'A-I, B-II, C-III, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    1,
    'Semantic = wording; presentation = overloaded text; personal = confidence; organizational = equipment.',
  ],
  // Q40
  [
    'Assessment Methods',
    'Match List-I with List-II:\n| List-I | List-II |\n| --- | --- |\n| A. Micro Teaching | I. To fit the mini lesson in the real teaching programme |\n| B. Multisource feedback (MSF) | II. Scaled down teaching encounter |\n| C. Mini Teaching | III. Process of assessment planning |\n| D. Blueprinting | IV. 360 degree feedback |',
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-II, C-I, D-IV',
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-II, C-I, D-III',
    ],
    0,
    'Micro = scaled down encounter; MSF = 360 degree; Mini = fit into real programme; Blueprint = planning.',
  ],
  // Q41
  [
    'Learning and Pedagogy',
    'Match List-I (Affective domain) with List-II (Development):\n| List-I | List-II |\n| --- | --- |\n| A. Receiving | I. Students participate in the learning process |\n| B. Responding | II. Student can build abstract knowledge |\n| C. Valuing | III. Students pay attention passively; it is about memory and recognition |\n| D. Characterizing | IV. Students attach and associate a value to an object, phenomenon or piece of information |',
    [
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-I, C-III, D-II',
    ],
    2,
    'Receiving = passive attention; Responding = participation; Valuing = attaching value; Characterizing = abstract/internalised.',
  ],
  // Q42
  [
    'Educational Technologies',
    'TPACK stands for:',
    [
      'Teaching-Pedagogy and Curriculum Knowledge',
      'Teaching-Pedagogy and Content Knowledge',
      'Technology-Pedagogy and Curriculum Knowledge',
      'Technological Pedagogical and Content Knowledge',
    ],
    3,
    'TPACK = Technological Pedagogical Content Knowledge (Mishra and Koehler).',
  ],
  // Q43
  [
    'Assessment Methods',
    'Which of the following are characteristics of a Good Test in evaluation?\nA. Subjectivity\nB. Reliability\nC. Validity\nD. Objectivity',
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    3,
    'A good test is reliable, valid and objective, not subjective.',
  ],
  // Q44
  [
    'Educational Technologies',
    'Arrange the following according to increasing size:\nA. Tera Byte\nB. Exa Byte\nC. Peta Byte\nD. Zeta Byte\nE. Giga Byte',
    ['E, A, C, D, B', 'A, E, B, C, D', 'E, A, C, B, D', 'D, A, B, E, C'],
    2,
    'Giga < Tera < Peta < Exa < Zeta.',
  ],
  // Q45
  [
    'Educational Psychology',
    'Schema Theory in psychology is primarily associated with which psychologists?\nA. Frederic Bartlett\nB. Vygotsky\nC. Bronfenbrenner\nD. Jean Piaget\nE. Robert Sears',
    ['C and E Only', 'A and D Only', 'D and E Only', 'B and D Only'],
    1,
    'Bartlett introduced the schema; Piaget developed it in cognitive development.',
  ],
  // Q46
  [
    'Learning and Pedagogy',
    'Which is NOT correct in terms of distinctive features of learning?',
    [
      'It is an ability to bring relatively permanent changes in behaviour',
      'It is a universal phenomenon and limited to time process',
      'It is purposive and goal-directed',
      'It transfers ability from one situation to another',
    ],
    1,
    'Learning is lifelong, not limited to a time process.',
  ],
  // Q47
  [
    'Learning and Pedagogy',
    "According to Dave's Psychomotor domain (1970), arrange the five classes by level of proficiency (lowest to highest):\nA. Imitation\nB. Precision\nC. Naturalization\nD. Articulation\nE. Manipulation",
    ['A, B, C, E, D', 'B, A, D, C, E', 'E, D, B, C, A', 'A, E, B, D, C'],
    3,
    'Imitation, Manipulation, Precision, Articulation, Naturalization.',
  ],
  // Q48
  [
    'Teaching & Training Methods',
    'Which one of the following elements represents Reflective Teaching?',
    ['Critical Thinking', 'Recalling', 'Rote Learning', 'Memorization'],
    0,
    'Reflective level of teaching is built on critical thinking; recall and rote learning belong to the memory level.',
  ],
  // Q49
  [
    'Communication',
    'Identify the correct chronological sequence of means of mass communication based on their origin:\nA. Television\nB. Newspapers\nC. Radio\nD. Internet',
    ['A, B, C, D', 'D, B, A, C', 'B, C, A, D', 'D, C, B, A'],
    2,
    'Newspapers, Radio, Television, Internet.',
  ],
  // Q50
  [
    'Educational Psychology',
    "Arrange the components of Bronfenbrenner's bioecological model in logical order:\nA. Person\nB. Process\nC. Context\nD. Time",
    ['B, A, C, D', 'A, D, B, C', 'C, B, D, A', 'D, A, B, C'],
    0,
    'PPCT model: Process, Person, Context, Time.',
  ],
  // Q51
  [
    'Learning and Pedagogy',
    'Arrange the tasks of Pedagogical Analysis in hierarchical order:\nA. Instructional objectives\nB. Content analysis\nC. Evaluation System\nD. Methodology of Teaching',
    ['B, C, A, D', 'A, B, C, D', 'B, A, D, C', 'D, C, B, A'],
    2,
    'Content analysis, objectives, methodology, evaluation.',
  ],
  // Q52
  [
    'Educational Psychology',
    "Which of the following statements correctly reflect Bronfenbrenner's Theory?\nA. Development depends on interaction between person and environment\nB. Only family influences development\nC. Contexts interact with each other\nD. Time influences development\nE. Development is independent of environment",
    ['A, C and E only', 'A, B, C and E only', 'A, C and D only', 'B and D only'],
    2,
    'B and E contradict the theory.',
  ],
  // Q53
  [
    'Educational Psychology',
    'Arrange the following definitions of Psychology in chronological order:\nA. Psychology as the science of soul\nB. Psychology as the science of mind\nC. Psychology as the science of consciousness\nD. Psychology as the science of behavior',
    ['B, C, A, D', 'A, B, C, D', 'A, B, D, C', 'B, A, C, D'],
    1,
    'Soul, Mind, Consciousness, Behaviour.',
  ],
  // Q54
  [
    'Educational Psychology',
    'Match List-I (Factor) with List-II (Description):\n| List-I | List-II |\n| --- | --- |\n| A. Maturation | I. Learning through exploration |\n| B. Activity | II. Balancing new and existing knowledge |\n| C. Social Interaction | III. Biological development of brain |\n| D. Equilibration | IV. Interaction with Peers |',
    [
      'A-III, B-I, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
    ],
    0,
    "Piaget's factors of development.",
  ],
  // Q55
  [
    'Educational Psychology',
    "Which of the following are characteristics of Vygotsky's sociocultural theory?\nA. Learning occurs through social interaction and collaboration.\nB. The Zone of Proximal Development is a crucial concept.\nC. Cognitive development is primarily determined by individual factors.\nD. Language plays a central role in thinking.",
    ['A, B and C Only', 'B, C and D Only', 'A, B and D Only', 'A and D Only'],
    2,
    'C is wrong: Vygotsky stressed social, not purely individual, factors.',
  ],
  // Q56
  [
    'Teaching & Training Methods',
    'Arrange the steps suggested by J.F. Herbart to prepare an instructional plan for classroom teaching:\nA. Preparation\nB. Association\nC. Presentation\nD. Application\nE. Generalization',
    ['A, C, B, E, D', 'A, B, C, D, E', 'A, B, C, E, D', 'A, C, D, E, B'],
    0,
    'Preparation, Presentation, Association, Generalization, Application.',
  ],
  // Q57
  [
    'Andragogy in Education',
    'Which of the following hypotheses were formulated by Knowles (1980) regarding Andragogy?\nA. Adults approach to learning as judgmental\nB. Adults approach to learning as problem-solving\nC. Adults learn most effectively when the issue is of immediate importance\nD. Adults must learn by experience\nE. Adults must understand why they must learn anything',
    ['A, B, C and E Only', 'A, B, D and E Only', 'B, C, D and E Only', 'A, B, C and D Only'],
    2,
    "'Judgmental' is not a Knowles assumption.",
  ],
  // Q58
  [
    'Learning and Pedagogy',
    "Arrange the process levels from lower to higher order in the cognitive domain (Revised Bloom's Taxonomy), after the level 'Remember':\nA. Evaluate\nB. Understand\nC. Create\nD. Analyze\nE. Apply",
    ['A, C, D, E, B', 'A, B, C, D, E', 'B, C, E, D, A', 'B, E, D, A, C'],
    3,
    'Understand, Apply, Analyze, Evaluate, Create.',
  ],
  // Q59
  [
    'Teaching & Training Methods',
    'Which of the following are forms of learning materials and resources?\nA. Books\nB. Monographs\nC. Role Play\nD. Brain storming\nE. 3-D Models',
    ['B, C and E Only', 'A, B and E Only', 'C, D and E Only', 'A, B and D Only'],
    1,
    'Role play and brainstorming are methods/techniques, not materials.',
  ],
  // Q60
  [
    'Teaching & Training Methods',
    'Choose the appropriately designed process order of a microteaching session:\nA. Plan\nB. Teach/Practice\nC. Transfer the skill to actual classroom\nD. Feedback\nE. Replan, reteach, and re-feedback',
    ['A, B, D, C, E', 'A, B, D, E, C', 'A, B, C, D, E', 'C, A, B, D, E'],
    1,
    'Plan, Teach, Feedback, Replan-Reteach-Refeedback, then Transfer.',
  ],
  // Q61
  [
    'Communication',
    'Identify the combination of correct features of written communication.\nA. This mode of communication is generally formal.\nB. Written communication is faster than oral communication.\nC. Direct contact between sender and receiver is not needed here.\nD. Written information is mostly reliable and clear.',
    ['A, C and D Only', 'A, B and C Only', 'B, C and D Only', 'A, B and D Only'],
    0,
    'Written communication is slower than oral, so B is wrong.',
  ],
  // Q62
  [
    'Teaching & Training Methods',
    'Which among the following is NOT an institutional factor influencing teaching?',
    [
      'Availability of infrastructure',
      'Administrative support',
      'Appointment of teacher support system',
      'Setting instructional objectives',
    ],
    3,
    'Setting objectives is a teacher/instructional task.',
  ],
  // Q63
  [
    'Classroom Management',
    'What is the main purpose of establishing rules and routines in the classroom?',
    [
      'To create a structured environment',
      'To discourage student engagement',
      'To create a restricted environment',
      'To create an artificial environment',
    ],
    0,
    'Rules and routines give structure and predictability.',
  ],
  // Q64
  [
    'Teaching & Training Methods',
    'Which approach of teaching is focused on small interactive groups of students exploring the problem in a structured manner and subsequently sharing knowledge and understanding?',
    [
      'Problem-Based Learning',
      'Activity-Based Learning',
      'Problem Demonstration',
      'Problem Scenario Learning',
    ],
    0,
    'Definition of PBL.',
  ],
  // Q65
  [
    'Teaching & Training Methods',
    'There are ______ levels of teaching.',
    ['Three', 'Four', 'Five', 'Six'],
    0,
    'Memory, Understanding and Reflective levels.',
  ],
  // Q66
  [
    'Teaching & Training Methods',
    'Which one of the following elements is discussed most in the Bedside clinic discussions?',
    [
      "a patient's economical condition",
      "a patient's relatives' profession",
      "patient's medical history and their problems",
      "a patient's knowledge of disease",
    ],
    2,
    'Bedside teaching centres on history and clinical problems.',
  ],
  // Q67
  [
    'Classroom Management',
    'How to handle minor disruptive behavior of students?',
    [
      'To ignore their behavior/activities.',
      'To provide them non-verbal cues or quietly address their problem.',
      'To humiliate them in public.',
      'To shout at them in front of the classmates.',
    ],
    1,
    'Minor misbehaviour is best handled quietly and respectfully.',
  ],
  // Q68
  [
    'Teaching & Training Methods',
    'Arrange the following steps involved in the administration of group discussion as a teaching strategy:\nA. Planning of the group\nB. Setting the proper stage for discussion\nC. Evaluating the outcomes of the discussion in the light of the realization of objectives\nD. Ensuring active, democratic and useful participation of the group members',
    ['A, B, C, D', 'D, C, B, A', 'A, B, D, C', 'C, A, B, D'],
    2,
    'Plan, set the stage, run the discussion, evaluate.',
  ],
  // Q69
  [
    'Educational Psychology',
    'The primary purpose of Scaffolding in teaching is:',
    [
      'To encourage learner for mistakes.',
      'To evaluate the learners performance with staff.',
      'To provide temporary support to help learners learn.',
      'To modify teaching learning process.',
    ],
    2,
    'Scaffolding (Vygotsky/Bruner) = temporary support, withdrawn as the learner gains competence.',
  ],
  // Q70
  [
    'Teaching & Training Methods',
    "Which of the following points need to be considered by a teacher when teaching in a patient-centred environment?\nA. Introduction of students to the clinical environment\nB. Skills acquisition, practices, feedback and assessment\nC. Observation and practices of professional behaviour\nD. Herbart's stages for lesson planning\nE. Safety of patient, student and teacher",
    ['D only', 'A, B, C and E only', 'A, B and C only', 'C and E only'],
    1,
    "Herbart's stages are for classroom lesson planning.",
  ],
  // Q71
  [
    'Educational Technologies',
    "Which of the following refers to expandable, on-demand services and tools that serve users via the Internet from a specialized data center and are not installed on users' devices?",
    [
      'Augmented Reality',
      'Learning Management System',
      'Cloud Computing',
      'Client Management System',
    ],
    2,
    'Definition of cloud computing.',
  ],
  // Q72
  [
    'Communication',
    'Which is NOT a function of Communication?',
    [
      'Command or instructive function',
      'Influence or persuasive function',
      'Integrative function',
      'Designing function',
    ],
    3,
    'Functions: command, influence, integrative, informative.',
  ],
  // Q73
  [
    'Educational Psychology',
    "Thorndike's theory is called:",
    ['Connectionism', 'Cognitivism', 'Realism', 'Idealism'],
    0,
    'Stimulus-response bonds (connections).',
  ],
  // Q74
  [
    'Classroom Management',
    'Psychology in classroom management mainly helps teachers to:',
    [
      'Punish students tactfully',
      "Understand student's behavior and needs properly",
      'Reduce course',
      'Implement harsh discipline in the classroom settings',
    ],
    1,
    'Psychology helps understand behaviour and needs.',
  ],
  // Q75
  [
    'Andragogy in Education',
    'The science of comprehending theory and facilitating practice of the lifelong education of adults is called:',
    ['Andragogy', 'Anthropology', 'Heutagogy', 'Pedagogy'],
    0,
    'Andragogy = adult learning (Knowles).',
  ],
  // Q76
  [
    'Classroom Management',
    'Which of the following describes the positive learning environment?',
    [
      'A classroom where everyone performs well in tests',
      'A classroom where everyone feels the sense of belongingness',
      'A classroom where everyone is always happy',
      'A classroom where maximum students are silent',
    ],
    1,
    'Belonging is the core of a positive environment.',
  ],
  // Q77
  [
    'Assessment Methods',
    'Frequency distribution for IQ scores that tends to approximate a bell-shaped curve is called:',
    ['Normal Curve', 'Distribution Curve', 'Skewed Curve', 'Line Curve'],
    0,
    'Normal (bell-shaped) curve.',
  ],
  // Q78
  [
    'Classroom Management',
    'In an inclusive and positive learning setting, the diversity of the learner is:',
    ['Valued.', 'Ignored.', 'Unaddressed.', 'Disregarded.'],
    0,
    'Inclusion values diversity.',
  ],
  // Q79
  [
    'Educational Psychology',
    'According to Gardner, the intelligences are:\nA. Interpersonal\nB. Conversational proficiency\nC. Naturalist\nD. Innovative\nE. Pragmatic',
    ['A and B Only', 'C and D Only', 'C and E Only', 'A and C Only'],
    3,
    "Interpersonal and Naturalist are among Gardner's multiple intelligences.",
  ],
  // Q80
  [
    'Assessment Methods',
    'The evaluation that starts from the very beginning of designing instruction and continues till the end of the course is termed as:',
    [
      'Summative Evaluation',
      'Placement Evaluation',
      'Formative Evaluation',
      'Term-end Evaluation',
    ],
    2,
    'Formative evaluation is continuous.',
  ],
  // Q81
  [
    'Learning and Pedagogy',
    'Which of the following thinkers are associated with critical pedagogy?\nA. Paulo Freire\nB. Henry Giroux\nC. Loughran\nD. Alexander Kapp',
    ['A and B Only', 'C and D Only', 'B and C Only', 'A and D Only'],
    0,
    'Freire and Giroux are the key critical pedagogy thinkers.',
  ],
  // Q82
  [
    'Educational Policies',
    'The system that enables students to earn credit across departments and provides flexibility in duration to complete a programme of study is a feature of:',
    [
      'Hidden Curriculum',
      'Choice Based Credit system',
      'Semester System',
      'Annual System',
    ],
    1,
    'CBCS.',
  ],
  // Q83
  [
    'Classroom Management',
    'In which of the following ways does effective classroom management help both learners and teachers?\nA. Sets up and continues a systematic environment in the classroom\nB. Increases academic learning\nC. Encourages social growth\nD. Increases negative practices',
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    2,
    'Effective management reduces, not increases, negative practices.',
  ],
  // Q84
  [
    'Educational Technologies',
    'Which technology allows machines (computers or robotic systems) to process information the way humans would?',
    ['Cloud Computing', 'Artificial Intelligence', 'Big data', 'Blockchain'],
    1,
    'AI.',
  ],
  // Q85
  [
    'Educational Psychology',
    'Which method has made educational psychology a science?',
    ['Clinical Method', 'Experimental Method', 'Inductive Method', 'Survey Method'],
    1,
    'The experimental method.',
  ],
  // Q86
  [
    'Educational Technologies',
    'A network that connects computers spread over a very large area is called:',
    ['LAN', 'WAN', 'PAN', 'INTERNET'],
    1,
    'Wide Area Network.',
  ],
  // Q87
  [
    'Andragogy in Education',
    'Which one is NOT a characteristic of Andragogy?',
    [
      'Collaboration and discussion',
      'Reflective practice',
      'Self-directed learning',
      'Standardized Assessment and Evaluation',
    ],
    3,
    'Andragogy favours self-directed, experience-based learning.',
  ],
  // Q88
  [
    'Educational Psychology',
    'Who propagated the Theory of Operant Conditioning?',
    ['J. B. Watson', 'E. L. Thorndike', 'Ivan Pavlov', 'B. F. Skinner'],
    3,
    "Operant conditioning is Skinner's theory.",
  ],
  // Q89
  [
    'Communication',
    'Identify the incorrect statement about oral communication.',
    [
      'It is an effective method of impressing the listeners.',
      'This form of communication can be formal and informal both.',
      'It is an effective mode of giving reinforcement to pupils.',
      'Oral communication is slower than written one.',
    ],
    3,
    'Oral communication is faster than written.',
  ],
  // Q90
  [
    'Educational Psychology',
    "According to Piaget, a 'Schema' refers to:",
    [
      'A fixed pattern of behaviour for obtaining knowledge',
      'A mental structure used to organize knowledge',
      'A biological reflex',
      'A teaching strategy',
    ],
    1,
    'Schema = mental structure organising knowledge.',
  ],
  // Q91
  [
    'Teaching & Training Methods',
    'Teacher-Centered Methods are:\nA. Lecture Method\nB. Inquiry Approach\nC. Demonstration Method\nD. Problem Solving',
    ['C and D Only', 'A and C Only', 'B and A Only', 'A and D Only'],
    1,
    'Inquiry and problem solving are learner-centred.',
  ],
  // Q92
  [
    'Andragogy in Education',
    'Suppose an educational institution plans to redesign its curriculum based on heutagogy approaches. Which of the following strategies would be most appropriate?',
    [
      'Prescribing detailed theory and fixed assessments',
      'Encouraging learners to co-create learning materials and assessment methods',
      'Introducing standardized teaching approaches',
      'Emphasizing technology-based lecturing in classrooms',
    ],
    1,
    'Heutagogy = self-determined learning.',
  ],
  // Q93
  [
    'Educational Technologies',
    'The advantages of using blogs as an assessment tool are:\nA. It can be used to assess critical and analytical thinking.\nB. It can promote creative, intuitive, and associational thinking.\nC. It can not promote analogical thinking.\nD. Potential for increased access and exposure to quality information.',
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    0,
    'C is a negative statement, not an advantage.',
  ],
  // Q94
  [
    'Educational Psychology',
    "The principle of learning 'readiness', which relates to the circumstances under which the learner is satisfied or annoyed, is mostly applicable to which learning theory type?",
    ['Cognitive learning', 'Behaviourist learning', 'Humanist learning', 'Social learning'],
    1,
    "Thorndike's law of readiness.",
  ],
  // Q95
  [
    'Learning and Pedagogy',
    'Match List-I (Level of Objective) with List-II (Writing Learning Objectives):\n| List-I | List-II |\n| --- | --- |\n| A. Remembering Objectives | I. The pupil will be able to recognize linear equations. |\n| B. Understanding | II. The pupil will be able to draw the graph of a linear equation choosing a proper scale. |\n| C. Applying | III. The pupil will be able to represent linear equation graphically. |\n| D. Skill Based Objectives | IV. The pupil will be able to give examples of linear equations. |',
    [
      'A-I, B-II, C-IV, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-I, B-IV, C-III, D-II',
    ],
    3,
    'Recognize = remember; examples = understand; represent = apply; draw graph = skill.',
  ],
  // Q96
  [
    'Learning and Pedagogy',
    "Who is the author of 'Pedagogy of the Oppressed'?",
    ['J. S. Bruner', 'J. B. Williams', 'Paulo Freire', 'Paulo Coelho'],
    2,
    'Paulo Freire (1968).',
  ],
  // Q97
  [
    'Communication',
    'Which one among the following principles does not belong to effective communication?',
    ['Correctness', 'Competition', 'Completeness', 'Courtesy'],
    1,
    'The 7 Cs of communication do not include competition.',
  ],
  // Q98
  [
    'Learning and Pedagogy',
    'The innovative pedagogy propagated by Gloria Ladson-Billings and Geneva Gay is:',
    [
      'Critical Pedagogy',
      'Culturally Responsive Pedagogy',
      'Microlearning method',
      'Problem posed pedagogy',
    ],
    1,
    'Culturally responsive pedagogy.',
  ],
  // Q99
  [
    'Assessment Methods',
    "Match List-I (Types of Assessment) with List-II (Characteristics):\n| List-I | List-II |\n| --- | --- |\n| A. Formative Assessment | I. Used for assigning grade or certifying student's achievement at end of the course or a unit. |\n| B. Summative Assessment | II. To know the progress of students and teachers during the instructional process. |\n| C. Diagnostic Assessment | III. It is concerned with persistent learning difficulties. |\n| D. Scholastic Assessment | IV. Purely related to academic activities, associated with different curricular subjects. |",
    [
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
    'Formative = progress; Summative = grading; Diagnostic = persistent difficulties; Scholastic = academic.',
  ],
  // Q100
  [
    'Educational Psychology',
    "Match List-I (Piaget's stages) with List-II (Feature):\n| List-I | List-II |\n| --- | --- |\n| A. Sensorimotor | I. Children classify external objects |\n| B. Pre-Operational | II. Infant learns to differentiate between themselves and objects |\n| C. Formal Operational | III. Children begin to think using logical operations |\n| D. Concrete Operational | IV. Children take steps in abstract conceptual thought |",
    [
      'A-II, B-I, C-IV, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
    'Sensorimotor - self vs object; Pre-op - classifying; Concrete - logical operations; Formal - abstract thought.',
  ],
];

const mock5Questions: NtetQuestion[] = NTET_MOCK_TEST_5_ITEMS.map(
  ([subject, prompt, options, correctIndex, explanation], idx) => ({
    id: `ntet_m5_q${String(idx + 1).padStart(3, '0')}`,
    questionNumber: idx + 1,
    subject,
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation,
    verified: true,
  })
);

export const NTET_MOCK_TEST_5: NtetTest = {
  id: 'ntet_mock_test_5',
  title: 'NTET Homoeopathy – MOCK TEST 05',
  description:
    '100-question high-yield NTET CBT mock test curated on the NTET 2025 (July) & NTET 2026 pattern — featuring Match List-I with List-II tables, hierarchical sequencing, multi-statement MCQs, instant answer feedback, verified answer key, and concise explanations.',
  category: 'full_mock',
  examYear: 2026,
  status: 'published',
  durationMins: 100,
  marksPerQuestion: 1,
  negativeMarks: 0,
  allowRetake: true,
  allowAnswerReview: true,
  instantFeedback: true,
  instructions: NTET_MOCK_TEST_5_INSTRUCTIONS,
  totalQuestions: mock5Questions.length,
  totalMarks: mock5Questions.length,
  allVerified: true,
  sourceNote:
    'NTET Mock Test 05 (100 Verified MCQs based on NTET 2025 July & NTET 2026 Pattern · Verified Answer Key & Explanations)',
  isSeed: true,
  createdAt: '2026-04-21T00:00:00.000Z',
  updatedAt: '2026-04-21T00:00:00.000Z',
  questions: mock5Questions,
};
