import type { NtetQuestion, NtetTest } from '../types/ntet.ts';

type OriginalPaperItem = readonly [
  ntaQuestionId: number,
  subject: string,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
];

const NTET_2026_INSTRUCTIONS = `1. Examination Duration: 120 Minutes (02:00 Hours). The live countdown timer begins only when you click "Start Test" below.
2. Total Questions & Maximum Marks: 100 Multiple Choice Questions (MCQs) carrying +1 mark each (Total: 100 Marks), arranged across all 8 NCH & NCISM syllabus domains.
3. Official NTA Marking Scheme: +1 mark is awarded for each correct answer. There is NO negative marking (0 marks) for incorrect or unattempted questions. Minimum 50% marks is required to qualify as per NTA NTET norms.
4. Saving & Changing Responses: Select one option (A, B, C, or D) and click "Save & Next" to record your response and proceed. All responses auto-save, and you may revisit any question via the Question Navigation Palette to modify your answer before final submission.
5. Mark for Review & Clear Response: Click "Mark for Review & Next" to flag questions for later revision, or "Clear Response" to deselect an option. Questions that are both answered and marked for review are evaluated unless cleared.
6. Automatic Submission: The test automatically submits when the countdown timer reaches 00:00:00, and your complete score report, domain-wise analysis, and answer key review appear immediately.`;

const NTET_2026_ORIGINAL_ITEMS: readonly OriginalPaperItem[] = [
  // =========================================================================
  // Domain 1: Teaching & Training Methods (Q1–Q20 | NTA IDs 2001–2020)
  // =========================================================================
  [
    2001,
    'Teaching & Training Methods',
    'Clinical Teaching method does NOT include:',
    [
      'Logical Course of Action',
      'Practical Educational Goals',
      'Designing an Environment',
      'Imposing learning on students',
    ],
    3,
  ],
  [
    2002,
    'Teaching & Training Methods',
    'Which is NOT a psychological principle of teaching?',
    [
      'Principle of motivation and interest',
      'Principle of Change, Rest and Recreation',
      'Principle of Effective strategies and instructional material',
      'Principle of Feedback and Reinforcement',
    ],
    2,
  ],
  [
    2003,
    'Teaching & Training Methods',
    'A good definition of teaching is NOT accomplishing the objective like:',
    [
      'It should tell whether teaching is a process or product.',
      'It should clearly indicate its constitutional elements or factors.',
      "It should reveal teacher's subjectivity.",
      'It should say something about its organizational or structural aspects.',
    ],
    2,
  ],
  [
    2004,
    'Teaching & Training Methods',
    'Which study analyses the nursing problems related to the diagnosis vis-à-vis the physical and mental condition, medical treatment, diet, rehabilitation, etc.?',
    ['The nursing care', 'The bedside clinic', 'The pathology', 'The nursing rounds'],
    0,
  ],
  [
    2005,
    'Teaching & Training Methods',
    'Which factor does NOT affect teaching – learning process in a logical pedagogical system?',
    [
      'Arrangement of instructional facilities',
      'Creation of learning environment',
      'Selection of support materials',
      'Air conditional atmosphere of the classroom',
    ],
    3,
  ],
  [
    2006,
    'Teaching & Training Methods',
    'Which among the following is NOT an institutional factor influencing teaching?',
    [
      'Availability of infrastructure',
      'Administrative support',
      'Appointment of teacher support system',
      'Setting instructional objectives',
    ],
    3,
  ],
  [
    2007,
    'Teaching & Training Methods',
    'Clinical Teaching is a three-way dynamic between:',
    [
      'Institution, Student and Discipline in Classroom',
      'Teacher, Student and Patient',
      'Doctor, Patient and Methods of teaching',
      'Teacher, Curriculum and Assessment',
    ],
    1,
  ],
  [
    2008,
    'Teaching & Training Methods',
    'Which approach of teaching is focused on the small interactive groups of students exploring the problem in a structured manner and subsequently sharing knowledge and understanding?',
    [
      'Problem – Based Learning',
      'Activity – Based Learning',
      'Problem Demonstration',
      'Problem Scenario Learning',
    ],
    0,
  ],
  [
    2009,
    'Teaching & Training Methods',
    'Which one of the following elements represents Reflective Teaching?',
    ['Critical Thinking', 'Recalling', 'Rote Learning', 'Memorization'],
    0,
  ],
  [
    2010,
    'Teaching & Training Methods',
    'Which one of the following elements is discussed most in the Bedside clinic discussions ?',
    [
      "a patient's economical condition",
      "a patient's relatives' profession",
      "patient's medical history and their problems",
      "a patient's knowledge of disease",
    ],
    2,
  ],
  [
    2011,
    'Teaching & Training Methods',
    `Arrange the following steps of 'Seven-Jump Model' of the University of Maastricht Version of Project Based Learning in the correct sequence:
A. Synthesize and test the information
B. Collect Information
C. Make inventory and Formulate Learning Questions
D. Define and Analyze the Problem
E. Clarify terms and Concepts in the problem
Choose the correct answer from the options given below:`,
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    1,
  ],
  [
    2012,
    'Teaching & Training Methods',
    `Arrange the stages of Peyton (1998) known as the 'four stage approach', in the correct sequence :
A. Repetition of the skill full explanation, encouraging the learner to ask questions.
B. Demonstration of the skill at normal speed with little or no explanation.
C. Repetition until the demonstrator is satisfied that the learner fully understands the skill.
D. Completion of the achievement of the skill under the supervision of demonstrator.
Choose the correct answer from the options given below:`,
    ['B, A, C, D', 'D, A, C, B', 'A, B, C, D', 'B, C, A, D'],
    0,
  ],
  [
    2013,
    'Teaching & Training Methods',
    `Arrange the following teacher related actions in the effective teaching sequence.
A. Understanding learner difference
B. Setting instructional objectives
C. Selecting teaching aids
D. Delivering instructions
E. Evaluating learning
Choose the correct answer from the options given below:`,
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    2,
  ],
  [
    2014,
    'Teaching & Training Methods',
    `Arrange the following steps in a sequence, which are involved in the administration of group discussion as a teaching strategy.
A. Planning of the group
B. Setting the proper stage discussion
C. Evaluating the outcomes of the discussion in the light of the realization of objectives
D. Ensuring active, democratic and useful participation of the group members
Choose the correct answer from the options given below:`,
    ['A, B, C, D', 'D, C, B, A', 'A, B, D, C', 'C, A, B, D'],
    2,
  ],
  [
    2015,
    'Teaching & Training Methods',
    `Which of the following points need to be considered by a teacher when teaching in a patient-centred environment?
A. Introduction of students to the clinical environment
B. Skills acquisition, practices, feedback and assessment
C. Observation and practices of professional behaviour
D. Herbart's stages for lesson planning
E. Safety of patient, student and teacher
Choose the correct answer from the options given below:`,
    ['D only', 'A, B, C and E only', 'A, B and C only', 'C and E only'],
    1,
  ],
  [
    2016,
    'Teaching & Training Methods',
    `Which of the following are learner – related factors that affect teaching?
A. Intelligence
B. Motivation
C. Teaching Method
D. Previous Knowledge
E. Attitude
Choose the correct answer from the options given below:`,
    ['A, B, D and E only', 'A, C and D only', 'A, B and C only', 'B, C and E only'],
    0,
  ],
  [
    2017,
    'Teaching & Training Methods',
    `Which of the following are related to memory level of teaching?
A. Emphasis on rote learning
B. Focus on instrumental understanding
C. Teacher centeredness
D. Encourages reflection
E. Recall of facts
Choose the correct answer from the options given below:`,
    ['D and A only', 'A, B, C and E only', 'A, B and E only', 'C and E only'],
    2,
  ],
  [
    2018,
    'Teaching & Training Methods',
    `Match List I with List II
| List I (Year) | List II (Instructional Design Model) |
| A. 1950 | I. Dick and Carey Model |
| B. 1965 | II. B.F. Skinner's Programmed Instructional Model |
| C. 1970 | III. Gagne's Eight stages of Learning |
| D. 1978 | IV. ADDIE Model |
Choose the correct answer from the options given below:`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
    ],
    1,
  ],
  [
    2019,
    'Teaching & Training Methods',
    `Match List I with List II
| List I (Levels of Teaching) | List II (Main Characteristics) |
| A. Memory Level | I. Critical Thinking |
| B. Understanding Level | II. Recall of facts |
| C. Reflective Level | III. Problem solving |
| D. Teaching Objectives | IV. Desired Learning outcomes |
Choose the correct answer from the options given below:`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-III, C-I, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    2,
  ],
  [
    2020,
    'Teaching & Training Methods',
    `Match List I with List II
| List I | List II |
| A. Teaching | I. Behavioral changes |
| B. Learning | II. Experience based changes |
| C. Instruction | III. Direction based activity |
| D. Training | IV. Skill development |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-IV, C-I, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-I, B-II, C-III, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    2,
  ],

  // =========================================================================
  // Domain 2: Communication (Q21–Q30 | NTA IDs 2021–2030)
  // =========================================================================
  [
    2021,
    'Communication',
    'Who said "communication has as its central interest those behavioral situations in which a source transmits a message to (a) receiver, (b) with conscious intent to affect better behavior"?',
    ['Gerald Miller (1968)', 'Robert Goyer (1967)', 'Hortman (1966)', 'Brooker (1949)'],
    0,
  ],
  [
    2022,
    'Communication',
    'Which are the three key points in effective communication?',
    [
      'Paper, Pencil and Projection',
      'Expression, Interpretation and Response',
      'Creator, Sender and Receiver',
      'Preparation, Action and Implementation',
    ],
    1,
  ],
  [
    2023,
    'Communication',
    'Which is NOT a function of Communication?',
    [
      'Command or instructive function',
      'Influence of persuasive function',
      'Integrative function',
      'Designing function',
    ],
    3,
  ],
  [
    2024,
    'Communication',
    'Which model of communication is extensively practiced in mass media like radio, television and newspaper, etc.?',
    [
      "Laswell's Linear Model",
      'Shannon-Weaver Model',
      'Osgood-Schramm Model',
      'Wesley-Maclean Model',
    ],
    1,
  ],
  [
    2025,
    'Communication',
    'The formal, semi-formal and informal are integral part of:',
    [
      'Verbal Communication',
      'Non-verbal Communication',
      'Presentational Communication',
      'Sign-language Communication',
    ],
    0,
  ],
  [
    2026,
    'Communication',
    `Arrange the stages of Laswell's Linear Model of Communication.
A. Sender
B. Message
C. Medium
D. Receiver
E. Result
Choose the correct answer from the options given below:`,
    ['D, E, A, B, C', 'E, D, C, B, A', 'A, B, C, D, E', 'C, A, B, D, E'],
    2,
  ],
  [
    2027,
    'Communication',
    `Arrange the different communication models as per the period of development year.
A. Laswell's Linear Model
B. Shannon-Weaver Model
C. Osgood-Schramm Model
D. Wesley-Maclean Model
Choose the correct answer from the options given below:`,
    ['B, A, C, D', 'D, A, C, B', 'A, B, C, D', 'B, C, A, D'],
    2,
  ],
  [
    2028,
    'Communication',
    `Non-verbal Communication includes:
A. Facial Expressions
B. Gestures and Postures
C. Eye Contact
D. Wit and Humour
E. Movement
Choose the correct answer from the options given below:`,
    ['D only', 'A, B, C and E only', 'A, B and C only', 'C and E only'],
    1,
  ],
  [
    2029,
    'Communication',
    `Which are NOT correct with regard to communication process?
A. Transmission
B. Transaction
C. Interpretation
D. Feedback
E. Translation
Choose the correct answer from the options given below:`,
    ['A, B, D and E only', 'B and E only', 'A, B and C only', 'C and E only'],
    1,
  ],
  [
    2030,
    'Communication',
    `Match List I with List II
| List I (Components) | List II (Classroom) |
| A. Communicators | I. Combination of Verbal and Non-verbal |
| B. Message | II. Both Teachers and Students |
| C. Channel | III. Content of Learning Materials |
| D. Receiver | IV. Learner |
Choose the correct answer from the options given below:`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-III, C-I, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
    ],
    1,
  ],

  // =========================================================================
  // Domain 3: Classroom Management (Q31–Q40 | NTA IDs 2031–2040)
  // =========================================================================
  [
    2031,
    'Classroom Management',
    'Which is considered the father of modern management?',
    ['Ernest Dale', 'B.F. Skinner', 'Henri Fayol', 'Peter F. Drucker'],
    3,
  ],
  [
    2032,
    'Classroom Management',
    'Psychology in the classroom management mainly helps teachers to -',
    [
      'Punish students tactfully',
      "Understand student's behavior and needs properly",
      'Reduce course',
      'Implement harsh discipline in the classroom settings',
    ],
    1,
  ],
  [
    2033,
    'Classroom Management',
    'Which of the following describes the positive learning environment?',
    [
      'A classroom where everyone performs well in tests',
      'A classroom where everyone feels the sense of belongingness',
      'A classroom where everyone is always happy',
      'A classroom where maximum students are silent',
    ],
    1,
  ],
  [
    2034,
    'Classroom Management',
    'In an inclusive and positive learning setting, the diversity of the learner is',
    ['Valued.', 'Ignored.', 'Unaddressed.', 'Disregarded.'],
    0,
  ],
  [
    2035,
    'Classroom Management',
    `Arrange the basic stages of Maslow's Hierarchy of needs Theory in an appropriate sequence -
A. Esteem needs
B. Affiliation or Acceptance needs
C. Needs for self-actualization
D. Physiological needs
E. Security or Safety needs
Choose the correct answer from the options given below:`,
    ['D, A, C, B, E', 'B, D, E, A, C', 'D, E, B, A, C', 'E, C, D, B, A'],
    2,
  ],
  [
    2036,
    'Classroom Management',
    `Arrange the procedural areas in an appropriate sequence which must be considered for effective classroom management?
A. Material and equipment
B. Large-group Instruction
C. End of period
D. Entering Classroom
E. Individual/Small instruction
Choose the correct answer from the options given below:`,
    ['D, B, E, A, C', 'B, D, A, E, C', 'D, E, B, A, C', 'E, C, D, B, A'],
    0,
  ],
  [
    2037,
    'Classroom Management',
    `Which of the following classroom practices help to establish a positive learning environment?
A. Providing feedback on student's work every seven weeks
B. Having daily routines for students to follow
C. Calling your favorite students by their names
D. Providing a warm welcome for every student as they arrive in class
E. Encouraging students to ask and answer questions
Choose the correct answer from the options given below:`,
    ['A and E only', 'B, D and E only', 'B and C only', 'A, D and E only'],
    1,
  ],
  [
    2038,
    'Classroom Management',
    `By ensuring equity in classroom, we can reap many benefits for student community and for society as well. Which of the following benefits are most common?
A. Enhancing the quality of classroom environment
B. Distressing mental health conditions
C. Opportunity for every child to try and succeed
D. Decreasing cooperation and collaboration among students
E. Contributing to economic growth
Choose the correct answer from the options given below:`,
    ['A and E only', 'B, D and E only', 'B and C only', 'A, C and E only'],
    3,
  ],
  [
    2039,
    'Classroom Management',
    `Match List I with List II
| List I | List II |
| A. Dominator Management Approach | I. My Class |
| B. Conductor Management Approach | II. The students |
| C. Enabler Management Approach | III. Our class |
| D. Facilitator Management Approach | IV. Those students |
Choose the correct answer from the options given below:`,
    [
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-I, C-II, D-III',
      'A-IV, B-II, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
    ],
    1,
  ],
  [
    2040,
    'Classroom Management',
    `Match List I with List II
| List I | List II |
| A. Accommodating | I. I win, you win |
| B. Collaborating | II. No winners, no losers |
| C. Competing | III. I lose, you win |
| D. Avoiding | IV. I win, you lose |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-II, C-IV, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
    ],
    0,
  ],

  // =========================================================================
  // Domain 4: Assessment Methods (Q41–Q55 | NTA IDs 2041–2055)
  // =========================================================================
  [
    2041,
    'Assessment Methods',
    'The central focus of Assessment for Learning is:',
    [
      'encourage students to take responsibility for their own learning',
      'requires students to ask questions about their learning',
      'provide ways for students to use informal feedback',
      'reflect a view of learning in which assessment helps students learn better',
    ],
    3,
  ],
  [
    2042,
    'Assessment Methods',
    'The evaluation that starts from the very beginning of designing instruction and it continues till the end of the course, is termed as:',
    [
      'Summative Evaluation',
      'Placement Evaluation',
      'Formative Evaluation',
      'Term-end Evaluation',
    ],
    2,
  ],
  [
    2043,
    'Assessment Methods',
    'The system that enables the students to earn credit across department and provide flexibility in duration to complete a programme of study is a feature of ...',
    ['Hidden Curriculum', 'Choice Based Credit system', 'Semester System', 'Annual System'],
    1,
  ],
  [
    2044,
    'Assessment Methods',
    'The core purpose of the Computer Based Testing is -',
    [
      'Programmed Instruction',
      'Minimum use of technology in education',
      'Cloud Computing',
      'Standardization',
    ],
    3,
  ],
  [
    2045,
    'Assessment Methods',
    'Feedback should be an integral part of learning because it is considered essential for ...',
    [
      'Positive effect on learning',
      'Sustainable assessment practices',
      'Transacting the content',
      'Both (1) and (2)',
    ],
    3,
  ],
  [
    2046,
    'Assessment Methods',
    'Objective Structured clinical Examination (OSCE) assessment technique was originated in',
    ['USA', 'Canada', 'United Kingdom', 'India'],
    2,
  ],
  [
    2047,
    'Assessment Methods',
    'A student performs well in theory but fails to demonstrate patient handing skills. Which assessment should be strengthened?',
    [
      'Home Assignment',
      'Multiple Choice Questions',
      'Objective Structured Clinical Examination',
      'Online Quiz',
    ],
    2,
  ],
  [
    2048,
    'Assessment Methods',
    `Arrange the basic steps of Millers Hierarchical Framework for Clinical Competence as per theoretical framework?
A. Know how
B. Do
C. Show how
D. Know
Choose the correct answer from the options given below:`,
    ['D, A, C, B', 'B, D, C, A', 'D, A, B, C', 'A, C, D, B'],
    0,
  ],
  [
    2049,
    'Assessment Methods',
    'Which one of the following is NOT related to formative Evaluation?',
    [
      'Its purpose is to know the progress of learning',
      'It is aimed to provide feedback to the learners for further study',
      'It provides remediation for further development',
      'Its objectives are related to the topics taught',
    ],
    1,
  ],
  [
    2050,
    'Assessment Methods',
    `Which of the following assessment practices best illustrate the principles of both, Formative and Summative assessment?
A. Providing continuous feedback during the lecturing sessions
B. Conducting of final examination at the end of the course
C. Using assessment only for grading purposes without feedback
D. Discussing learning gaps and modifying instruction accordingly
E. Assessing grades without sharing performance criteria
Choose the correct answer from the options given below:`,
    ['A and E only', 'A, B and D only', 'B and C only', 'A, D and E only'],
    1,
  ],
  [
    2051,
    'Assessment Methods',
    `Which of the following characteristics are associated with Objective Structured clinical Examination?
A. Multiple stations assessing different skills
B. High subjectivity in scoring
C. Standardized checklist for evaluation.
D. Long unstructured practical case discussion
E. Focus on practical and clinical skills
Choose the correct answer from the options given below:`,
    ['A and D only', 'A, B and D only', 'B and C only', 'A, C and E only'],
    3,
  ],
  [
    2052,
    'Assessment Methods',
    `Which of the following assessment practices demonstrate the effective use the feedback in the assessment?
A. Providing timely and specific feedback
B. Giving only marks only without comments
C. Encouraging self-reflection among learners
D. Delaying feedback until course completion
E. Using feedback to improve learning
Choose the correct answer from the options given below:`,
    ['A, C and E only', 'A, B and D only', 'B and C only', 'A, D and E only'],
    0,
  ],
  [
    2053,
    'Assessment Methods',
    `Match List I with List II
| List I | List II |
| A. Placement evaluation | I. to certify the learner |
| B. Diagnostic evaluation | II. to know mastery in content |
| C. Formative evaluation | III. identify learning difficulties |
| D. Summative evaluation | IV. to know entry behavior |
Choose the correct answer from the options given below:`,
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-III, C-II, D-I',
    ],
    3,
  ],
  [
    2054,
    'Assessment Methods',
    `Match List I with List II
| List I | List II |
| A. Micro Teaching | I. To fit the mini lesson in the real teaching programme |
| B. Multisource feedback (MSF) | II. Scaled down teaching encounter |
| C. Mini Teaching | III. Process of assessment Planning |
| D. Blueprinting | IV. 360 degree feedback |
Choose the correct answer from the options given below:`,
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-II, C-I, D-IV',
      'A-II, B-I, C-III, D-IV',
      'A-IV, B-II, C-I, D-III',
    ],
    0,
  ],
  [
    2055,
    'Assessment Methods',
    `Match List I with List II
| List I | List II |
| A. Validity | I. It is accepted as being credible to relevant stakeholders |
| B. Educational effect | II. A body of evidence that supports the use of assessment results for a particular purpose |
| C. Acceptability | III. The assessment provides feedback to support, enhance and drive future learning |
| D. Catalytic effect | IV. It motivates in a way that is academically beneficial |
Choose the correct answer from the options given below:`,
    [
      'A-II, B-IV, C-III, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-IV, B-I, C-II, D-III',
      'A-III, B-I, C-IV, D-II',
    ],
    1,
  ],

  // =========================================================================
  // Domain 5: Educational Technologies (Q56–Q65 | NTA IDs 2056–2065)
  // =========================================================================
  [
    2056,
    'Educational Technologies',
    'What is the central concern of Educational Technology?',
    [
      'Enhancing Media Literary',
      'Enhancing Pedagogical Effectiveness',
      "Restricting students' autonomy",
      'Developing Content Literacy',
    ],
    1,
  ],
  [
    2057,
    'Educational Technologies',
    'The TPACK stands for ...',
    [
      'Teaching-Pedagogy and Curriculum Knowledge',
      'Teaching-Pedagogy and Content Knowledge',
      'Technology-Pedagogy and Curriculum Knowledge',
      'Technological Pedagogical and Content Knowledge',
    ],
    3,
  ],
  [
    2058,
    'Educational Technologies',
    'Which technology allows machines-computers or robotics systems-to process information the way humans would?',
    ['Cloud Computing', 'Artificial Intelligence', 'Big data', 'Blockchain'],
    1,
  ],
  [
    2059,
    'Educational Technologies',
    'The National Repository of Open Educational Resources (NROER) was developed by ...',
    ['NCERT', 'NIEPA', 'NITTTR', 'NPTEL'],
    0,
  ],
  [
    2060,
    'Educational Technologies',
    'Network that connects the computers spread in very large area is called ...',
    ['LAN', 'WAN', 'PAN', 'INTERNET'],
    1,
  ],
  [
    2061,
    'Educational Technologies',
    `Arrange the following licensing pattern for Open Educational Resources (OER) from most restricted to most accommodating under Creative Commons.
A. CC-BY-NC-ND
B. CC-BY-ND
C. CC-BY-NC
D. CC-BY-NC-SA
E. CC-BY-SA
Choose the correct answer from the options given below:`,
    ['B, A, C, D, E', 'A, D, B, C, E', 'A, B, C, D, E', 'D, A, B, E, C'],
    2,
  ],
  [
    2062,
    'Educational Technologies',
    `Arrange the following according to increasing its size.
A. Tera Byte
B. Exa Byte
C. Peta Byte
D. Zeta Byte
E. Giga Byte
Choose the correct answer from the options given below:`,
    ['E, A, C, D, B', 'A, E, B, C, D', 'E, A, C, B, D', 'D, A, B, E, C'],
    2,
  ],
  [
    2063,
    'Educational Technologies',
    `Which of the following are NOT Learner-Centered Methods?
A. Project Work
B. Lecture
C. Field Visit
D. Teacher's Demonstration
E. Self-Learning Packages
Choose the correct answer from the options given below:`,
    ['A and D only', 'B and E only', 'A, C and E only', 'B and D only'],
    3,
  ],
  [
    2064,
    'Educational Technologies',
    `Which educational initiatives are developed by IIT, Bombay?
A. OSCAR
B. NROER
C. FOSSEE
D. A-VIEW
E. SWAYAM
Choose the correct answer from the options given below:`,
    ['A and E only', 'A and C only', 'A, B and E only', 'B and D only'],
    1,
  ],
  [
    2065,
    'Educational Technologies',
    `Match List I with List II
| List I | List II |
| A. 1900-1959 | I. The Information Age and Internet Boom |
| B. 1960-1979 | II. The Great Wars and the Proto-Internet Era |
| C. 1980-1989 | III. The Space Age and the Early Internet |
| D. 1990-1999 | IV. The Computer Age and Modern Internet |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-IV, C-I, D-III',
      'A-II, B-III, C-IV, D-I',
    ],
    3,
  ],

  // =========================================================================
  // Domain 6: Educational Psychology (Q66–Q80 | NTA IDs 2066–2080)
  // =========================================================================
  [
    2066,
    'Educational Psychology',
    'Educational Psychology is best described as:',
    [
      'Study of Curriculum Design',
      'Application of psychological principles to improve teaching and learning',
      'Study of student behavior without teaching context',
      'Use of psychological principle to manage educational technology',
    ],
    1,
  ],
  [
    2067,
    'Educational Psychology',
    'Which is NOT correct in terms of distinctive features of learning?',
    [
      'It is an ability to bring relatively permanent changes in behaviour',
      'It is a universal phenomenon and limited to time process',
      'It is purposive and goal-directed',
      'It transfers ability from one situation to another',
    ],
    1,
  ],
  [
    2068,
    'Educational Psychology',
    'Who propagates the Theory of Operant Conditioning?',
    ['J. B. Watson', 'E. L. Thorndike', 'Ivan Pavlov', 'B. F. Skinner'],
    3,
  ],
  [
    2069,
    'Educational Psychology',
    'Cognitive Development primarily involves:',
    [
      'Physical growth and motor skills',
      'Emotional regulation only',
      'Mental processes such as thinking, understanding and memory',
      'Social interaction only',
    ],
    2,
  ],
  [
    2070,
    'Educational Psychology',
    'The primary role of educational psychology in modern classroom is to:',
    [
      'Replace teachers with technology',
      'Understand learners to improve teaching effectiveness',
      'Focus only on assessment systems',
      'Standardized curriculum across learners',
    ],
    1,
  ],
  [
    2071,
    'Educational Psychology',
    "Bronfenbrenner's theory emphasizes that development is:",
    [
      'Independent of environment',
      'Determined only by biological factors',
      'Result of interaction between individual and multiple environmental systems',
      'Fixed and unchangeable',
    ],
    2,
  ],
  [
    2072,
    'Educational Psychology',
    "According to Piaget, a 'Schema' refers to:",
    [
      'A fixed pattern of behaviour for obtaining knowledge',
      'A mental structure used to organize knowledge',
      'A biological reflex',
      'A teaching strategy',
    ],
    1,
  ],
  [
    2073,
    'Educational Psychology',
    `Arrange the following Cognitive processes in correct order of information processing as described in cognitive development:
A. Attention
B. Perception
C. Retrieval
D. Encoding
Choose the correct answer from the options given below:`,
    ['C, A, B, D', 'B, A, D, C', 'B, A, C, D', 'D, A, B, C'],
    1,
  ],
  [
    2074,
    'Educational Psychology',
    `Arrange the following components reflecting the scope of educational psychology in correct sequence from theoretical foundation to classroom application.
A. Understanding learner behaviour
B. Scientific research on learning
C. Application of psychological principles
D. Enhancement of teaching- learning process
Choose the correct answer from the options given below:`,
    ['A, B, C, D', 'B, A, C, D', 'C, A, B, D', 'C, D, A, B'],
    1,
  ],
  [
    2075,
    'Educational Psychology',
    `Arrange the components of Bronfenbrenner's biological model in correct logical order of developmental influence:
A. Person
B. Process
C. Context
D. Time
Choose the correct answer from the options given below:`,
    ['B, A, C, D', 'A, D, B, C', 'C, B, D, A', 'D, A, B, C'],
    0,
  ],
  [
    2076,
    'Educational Psychology',
    `Which of the following statements correctly describes Vygotsky's views about cognitive and socio-cultural development?
A. Cognitive development and social development are closely related
B. Attention, sensation, participation and memory are the four tools of intellectual or cognitive adaptation
C. Children make use of culturally determined tools for intellectual adaptation
D. Child's cognitive development is influence by his social interaction and culture
E. Every child is born with certain motor reflexes and sensory abilities
Choose the correct answer from the options given below:`,
    ['A, D and E only', 'A, C and D only', 'A, C and E only', 'A, B, C and D only'],
    2,
  ],
  [
    2077,
    'Educational Psychology',
    `Which of the following are core components of cognition?
A. Perception
B. Attention
C. Understanding
D. Height Growth
E. Memory
Choose the correct answer from the options given below:`,
    ['A, B and D only', 'B, C, D and E only', 'A, B, C and E only', 'B, C and E only'],
    2,
  ],
  [
    2078,
    'Educational Psychology',
    `Which of the following statements correctly reflect Bronfenbrenner's Theory?
A. Development depends on interaction between person and environment
B. Only family influences development
C. Contexts interact with each other
D. Time influences development
E. Development is independent of environment
Choose the correct answer from the options given below:`,
    ['A, C and E only', 'A, B, C and E only', 'A, C and D only', 'B and D only'],
    2,
  ],
  [
    2079,
    'Educational Psychology',
    `Match List I with List II
| List I (Factor) | List II (Description) |
| A. Maturation | I. Learning through exploration |
| B. Activity | II. Balancing new and existing knowledge |
| C. Social Interaction | III. Biological development of brain |
| D. Equilibration | IV. Interaction with Peers |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-IV, C-I, D-II',
    ],
    0,
  ],
  [
    2080,
    'Educational Psychology',
    `Match List I with List II
| List I (Concept) | List II (Meaning) |
| A. Development is relational | I. Environment shapes growth |
| B. Development is influenced by context | II. Domains influence each other |
| C. Development is influenced by child | III. Differences across individuals |
| D. Development is variable | IV. Active role of learner |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-III, B-IV, C-I, D-II',
      'A-II, B-I, C-IV, D-III',
      'A-II, B-III, C-IV, D-I',
    ],
    2,
  ],

  // =========================================================================
  // Domain 7: Andragogy in Education (Q81–Q90 | NTA IDs 2081–2090)
  // =========================================================================
  [
    2081,
    'Andragogy in Education',
    'Incidental learning is a type of .........',
    [
      'Preconscious knowledge learning',
      'Non-reflective learning',
      'Contemplation learning',
      'Outcome based learning',
    ],
    0,
  ],
  [
    2082,
    'Andragogy in Education',
    "'An adult learning programme emphasizes learner's prior experiences by incorporating peer discussions, case analysis and reflective activities.' Which characteristic feature of andragogy is prominently reflected here?",
    ['Readiness to learn', "Learner's self-respect", 'Role of experience', 'Need to learn'],
    2,
  ],
  [
    2083,
    'Andragogy in Education',
    'Suppose an educational institution plans to redesign its curriculum based on giving importance to heutagogy approaches. Which of the following strategies would be most appropriate?',
    [
      'Prescribing detailed theory and fixed assessments',
      'Encouraging learners to co-create, learning materials and assessment methods',
      'Introducing standardized teaching approaches',
      'Emphasizing technology-based lecturing in classrooms',
    ],
    1,
  ],
  [
    2084,
    'Andragogy in Education',
    'The most significant focus of self-directed learning in higher education should be -',
    [
      'Preparing learners to attend the summative examinations',
      'Lessening teaching tasks in education centers',
      "Promoting learners' capacity and efficacy to engage in learning tasks",
      "Lessening learners' responsibility in designed learning tasks",
    ],
    2,
  ],
  [
    2085,
    'Andragogy in Education',
    'SWAYAM platform is an example of -',
    [
      'Reducing the teacher efforts in higher education',
      'Withdrawal of teaching from the universities and discouraging learners to visit for learning',
      'Attempts to promote self-paced learning competencies of learners',
      'A programme for online school education in India',
    ],
    2,
  ],
  [
    2086,
    'Andragogy in Education',
    `Arrange properly the order of steps suggested by J.F. Herbart that are designed to prepare instructional plan for classroom teaching -
A. Preparation
B. Association
C. Presentation
D. Application
E. Generalization
Choose the correct answer from the options given below:`,
    ['A, C, B, E, D', 'A, B, C, D, E', 'A, B, C, E, D', 'A, C, D, E, B'],
    0,
  ],
  [
    2087,
    'Andragogy in Education',
    `What is the most appropriate sequence of the stages of learning process as per heutagogical principles?
A. Reflection of learning
B. Identification of learning needs
C. Application of learning in real life situations
D. Exploration of resources
E. Self-evaluation and capability development
Choose the correct answer from the options given below:`,
    ['A, B, D, E, C', 'B, D, C, A, E', 'A, B, C, E, D', 'B, C, D, E, A'],
    1,
  ],
  [
    2088,
    'Andragogy in Education',
    `What are the features of adaptive learning systems and instructional decisions to be considered while designing the adult learning goals?
A. Sequence the instructions
B. Looking for and collecting resources
C. Organizing and coordinating resources
D. Eliminate the task of setting learning goals
E. Make decisions regarding the resources to be used to support learning goals or tasks
Choose the correct answer from the options given below:`,
    ['A and D only', 'A, B, C and E only', 'D and E only', 'A, B, D and E only'],
    1,
  ],
  [
    2089,
    'Andragogy in Education',
    `Gagne (1977) developed a model for learning and instruction and that are applicable for adult learning also. As per Gagne' concept, the phases of adult learning and instruction should include -
A. Gaining attention and informing the learner about the objectives
B. Focusing content transaction and assessment rather than readiness to learn
C. Stimulating recall of prerequisite learning
D. Providing feedback and do performance correctness
E. Stimulate learner to aloof from retention and transfer of scholarly content
Choose the correct answer from the options given below:`,
    ['E only', 'A, B, C and E only', 'A, C and D only', 'A and E only'],
    2,
  ],
  [
    2090,
    'Andragogy in Education',
    `Match List I with List II
| List I (Principles of learning) | List II (Feature of each principle) |
| A. Sensory Motor | I. Children classify external objects |
| B. Pre-Operational | II. Infant learn to differentiate between themselves and object |
| C. Formal Operational | III. Children begin to think using logical operations |
| D. Concrete Operational | IV. Children take steps in abstract conceptual thought |
Choose the correct answer from the options given below:`,
    [
      'A-II, B-I, C-IV, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-I, C-II, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
  ],

  // =========================================================================
  // Domain 8: Learning and Pedagogy (Q91–Q100 | NTA IDs 2091–2100)
  // =========================================================================
  [
    2091,
    'Learning and Pedagogy',
    "The principle of learning, 'readiness, which relates to the circumstances under which the learner is satisfied, annoyed, etc' is mostly applicable to the learning theory type-",
    ['Cognitive learning', 'Behaviourist learning', 'Humanist learning', 'Social learning'],
    1,
  ],
  [
    2092,
    'Learning and Pedagogy',
    'Who is the author of "Pedagogy of the Oppressed"?',
    ['J. S. Bruner', 'J. B. Williams', 'Paulo Freire', 'Paulo Coelho'],
    2,
  ],
  [
    2093,
    'Learning and Pedagogy',
    'The innovative pedagogy propagated by Gloria Ladson Billing and Geneva Gay is ...',
    [
      'Critical Pedagogy',
      'Culturally Responsive Pedagogy',
      'Microlearning method',
      'Problem posed pedagogy',
    ],
    1,
  ],
  [
    2094,
    'Learning and Pedagogy',
    'Which is NOT a characteristic of critical pedagogy?',
    [
      "Learner's involvement in learning must be product oriented",
      'Previous knowledge has a role in determining learning task',
      'Consider the uniqueness of learner of learner in interpreting and analyzing learning materials',
      'Promote the critical awareness and involvement of learners',
    ],
    0,
  ],
  [
    2095,
    'Learning and Pedagogy',
    'Identify the non-behavioural learning theory from the following-',
    [
      'Trial and error learning',
      'Discovery learning',
      'Operant conditioning',
      'Contiguous conditioning',
    ],
    1,
  ],
  [
    2096,
    'Learning and Pedagogy',
    `What are the process levels from lower to higher order in cognitive domain as per Revised Blooms Taxonomy, after commencing with the level 'remember'?
A. Evaluate
B. Understand
C. Create
D. Analyze
E. Apply
Choose the correct answer from the options given below:`,
    ['A, C, D, E, B', 'A, B, C, D, E', 'B, C, E, D, A', 'B, E, D, A, C'],
    3,
  ],
  [
    2097,
    'Learning and Pedagogy',
    `Choose the appropriately designed process order of a microteaching session –
A. Plan
B. Teach/Practice
C. Transfer the skill to actual classroom
D. Feedback
E. Replan, reteach, and re-feed back
Choose the correct answer from the options given below:`,
    ['A, B, D, C, E', 'A, B, D, E, C', 'A, B, C, D, E', 'C, A, B, D, E'],
    1,
  ],
  [
    2098,
    'Learning and Pedagogy',
    `Characteristics of a gifted and extrovert learner are :
A. May find difficult to know and hesitate to join in group works
B. Actively participate in group works
C. Looks to others and outside for ideas and inspiration
D. Participate in learning tasks with effective plans and actions
E. Prefer to learn in solitude and spend more time alone to take a decision
Choose the correct answer from the options given below:`,
    ['A and E only', 'B, C and D only', 'A, B and E only', 'B, D and E only'],
    1,
  ],
  [
    2099,
    'Learning and Pedagogy',
    `What are, according to the educationists David Merril, Anderson and Krathwhol, the components of content knowledge?
A. Factual
B. Conceptual
C. Procedural
D. Principles
E. Metacognitive
Choose the correct answer from the options given below:`,
    ['A, B, C, D, E', 'A, B, C and E only', 'A, C, D and E only', 'A and E only'],
    0,
  ],
  [
    2100,
    'Learning and Pedagogy',
    `Match List I with List II
| List I (Definition) | List II (Name of instructional approach) |
| A. Two or more teachers plan and teach a topic to same group in same period | I. Blended Learning |
| B. Merge the online learning through online platforms and face-to-face classroom situations | II. Interactive Instruction |
| C. Instructional design according to specific learning principles of a learning theory | III. Team Teaching |
| D. Instructional context for blending of comment, counter comments, questions, answers, discussion and problem solving | IV. Teaching Model |
Choose the correct answer from the options given below:`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-II, B-III, C-IV, D-I',
      'A-IV, B-I, C-III, D-II',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
  ],
];

const ntet2026Questions: NtetQuestion[] = NTET_2026_ORIGINAL_ITEMS.map(
  ([ntaQuestionId, subject, prompt, options, correctIndex], idx) => ({
    id: `ntet_2026_orig_q${String(idx + 1).padStart(3, '0')}`,
    questionNumber: idx + 1,
    subject,
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation: `NTA Question ID: ${ntaQuestionId} · Official NTA NTET 2026 Provisional Answer Key (Exam Date: 28 Apr 2026, Slot 1).`,
    verified: true,
  })
);

export const NTET_2026_ORIGINAL_PAPER: NtetTest = {
  id: 'ntet_2026_original_paper',
  title: 'NTET 2026 – Original Question Paper',
  description:
    'Official NTET 2026 Homoeopathy Previous Year Original Paper (Exam Date: 28 Apr 2026, Slot 1 · 100 verbatim MCQs, NTA IDs 2001–2100) across all 8 NCH & NCISM syllabus domains, including all 14 Match List-I / List-II tables and official NTA provisional answer keys.',
  category: 'previous_year',
  examYear: 2026,
  status: 'published',
  durationMins: 120,
  marksPerQuestion: 1,
  negativeMarks: 0,
  allowRetake: true,
  allowAnswerReview: true,
  instructions: NTET_2026_INSTRUCTIONS,
  totalQuestions: ntet2026Questions.length,
  totalMarks: ntet2026Questions.length,
  allVerified: true,
  sourceNote:
    'NTA NTET 2026 Original Question Paper (28 Apr 2026, Slot 1 · Question IDs 2001–2100 · Keyed from NTA Provisional Answer Key — Admin may update any key after final NTA release)',
  isSeed: true,
  createdAt: '2026-04-28T09:00:00.000Z',
  updatedAt: '2026-04-28T09:00:00.000Z',
  questions: ntet2026Questions,
};
