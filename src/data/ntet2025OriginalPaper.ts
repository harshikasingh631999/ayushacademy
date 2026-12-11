import type { NtetQuestion, NtetTest } from '../types/ntet.ts';

type OriginalPaper2025Item = readonly [
  ntaQuestionId: number,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
];

function resolveNtetDomain(ntaQuestionId: number): string {
  const offset = ntaQuestionId % 100 === 0 ? 100 : ntaQuestionId % 100;
  if (offset <= 20) return 'Teaching & Training Methods';
  if (offset <= 30) return 'Communication';
  if (offset <= 40) return 'Classroom Management';
  if (offset <= 55) return 'Assessment Methods';
  if (offset <= 65) return 'Educational Technologies';
  if (offset <= 80) return 'Educational Psychology';
  if (offset <= 90) return 'Andragogy in Education';
  return 'Learning and Pedagogy';
}

const NTET_2025_INSTRUCTIONS = `1. Examination Duration: 120 Minutes (02:00 Hours). The live countdown timer begins only when you click "Start Test" below.
2. Total Questions & Maximum Marks: 100 Multiple Choice Questions (MCQs) carrying +1 mark each (Total: 100 Marks), preserving the exact NTA NTET July 2025 question sequence across all 8 NCH & NCISM syllabus domains.
3. Official NTA Marking Scheme: +1 mark is awarded for each correct answer. There is NO negative marking (0 marks) for incorrect or unattempted questions. Minimum 50% marks is required to qualify as per NTA NTET norms.
4. Instant Answer Feedback Mode: Upon selecting an option (A, B, C, or D), your response is automatically saved and locked with immediate correctness feedback (green for correct, red for incorrect with the verified correct option highlighted in green).
5. Question Palette & Review: Use the NTA-style Question Navigation Palette to jump to any question, or click "Mark for Review & Next" to flag questions before final submission.
6. Automatic Submission: The test automatically submits when the countdown timer reaches 00:00:00, and your complete score report, domain-wise analysis, and answer key review appear immediately.`;

const NTET_2025_ORIGINAL_ITEMS: readonly OriginalPaper2025Item[] = [
  [
    171028,
    `Identify the combination of correct features of written communication.
A. This mode of communication is generally formal.
B. Written communication is faster than oral communication.
C. Direct contact between sender and receiver is not needed here.
D. Written informations are mostly reliable and clear.
Choose the correct answer from the options given below :`,
    ['A, C and D Only', 'A, B and C Only', 'B, C and D Only', 'A, B and D Only'],
    0,
  ],
  [
    171089,
    `Arrange the following Steps of structure model of Syntax in hierarchical order :
A. Application
B. Comparison
C. Generalization
D. Preparation
E. Presentation
Choose the correct answer from the options given below :`,
    ['B, E, C, D, A', 'E, A, B, C, D', 'C, B, A, D, E', 'D, E, B, C, A'],
    3,
  ],
  [
    171035,
    'What is the main purpose of establishing rules and routines in the classroom ?',
    [
      'To create a structured environment',
      'To discourage student engagement',
      'To create a restricted environment',
      'To create an artificial environment',
    ],
    0,
  ],
  [
    171008,
    `Which of the following are teaching skills ?
A. Black board writing
B. Illustration
C. Social construct
D. Self-regulation
E. Introduction
Choose the correct answer from the options given below :`,
    ['B, C and E Only', 'A, B and E Only', 'A, C and D Only', 'A, B, D and E Only'],
    1,
  ],
  [
    171082,
    'Who said, the problems should be those which can be solved by the students using their intellect ?',
    ['Hunt', 'Malcolm Knowles', 'Tassinari', 'Woodworth'],
    0,
  ],
  [
    171004,
    'There are __________ levels of teaching ?',
    ['Three', 'Four', 'Five', 'Six'],
    0,
  ],
  [
    171025,
    'Which of the following is the type of verbal communication ?',
    ['Report', 'Posture', 'Gesture', 'Eye contact'],
    0,
  ],
  [
    171078,
    `Match List - I with List - II :
| List - I (Learning theories) | List - II (Profounder) |
| A. Trial and Error Learning | I. Skinner |
| B. Classical Conditioning | II. Thorndike |
| C. Operant Conditioning | III. Roger |
| D. Experiential Learning | IV. Pavlov |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-I, D-III',
      'A-II, B-IV, C-I, D-III',
    ],
    3,
  ],
  [
    171064,
    `Which of the following skills are necessary to use Information and Communication Technology for Data management System ?
A. Data gathering
B. Data storing
C. Data analysis
D. Sending email
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    2,
  ],
  [
    171033,
    'How to handle minor disruptive behavior of students ?',
    [
      'To ignore their behavior/activities.',
      'To provide them non-verbal cues or quietly address their problem.',
      'To humiliate them in public.',
      'To shout at them in front of the classmates.',
    ],
    1,
  ],
  [
    171051,
    `Arrange the following components of Computer Based Assessment in hierarchical order :
A. assessment generation
B. storage, retrieval, and transmission
C. assessment delivery
D. assessment scoring and interpretation
Choose the correct answer from the options given below :`,
    ['A, C, D, B', 'B, A, D, C', 'A, D, B, C', 'A, B, D, C'],
    0,
  ],
  [
    171071,
    'According to Piaget, the child moves from one stage to the next in a/an :',
    ['Unestablished Pattern', 'Spiral Pattern', 'Non-linear Pattern', 'Established Pattern'],
    3,
  ],
  [
    171049,
    `According to Bloom, Krathwohl, and Masia (1964), What is the hierarchical order of the following five major classes based on the level of involvement in Affective domain of Bloom Taxonomy ?
A. Characterization
B. Valuating
C. Organization
D. Responding
E. Receiving
Choose the correct answer from the options given below :`,
    ['A, B, C, E, D', 'B, A, D, C, E', 'E, D, B, C, A', 'A, C, B, E, D'],
    2,
  ],
  [
    171020,
    `Match List - I with List - II :
| List - I (Learning styles) | List - II (Learning) |
| A. Visual learners | I. Best understand new content through listening and speaking in situations such as lectures and group discussions. |
| B. Auditory learners | II. Best understand information through tactile representation of information. |
| C. Reading/writing preference | III. Prefer the use of images, maps and graphic organizers to access and understand new information. |
| D. Kinesthetic learners | IV. Learn best through words. |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-IV, C-I, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-I, C-II, D-III',
    ],
    1,
  ],
  [
    171070,
    'Knowing that someone grew up before Mobiles existed is an example of understanding someone based on their __________.',
    ['Exosystem', 'Microsystem', 'Mesosystem', 'Chronosystem'],
    3,
  ],
  [
    171074,
    'The primary Purpose of Scaffolding in teaching is :',
    [
      'To encourage learner for mistakes.',
      'To evaluate the learners performance with staff.',
      'To provide temporary support to help learners learn.',
      'To modify teaching learning process.',
    ],
    2,
  ],
  [
    171097,
    `Match List - I with List - II :
| List - I | List - II |
| A. Memory Level | I. Tassinari Model |
| B. Understanding Level | II. Morrison Teaching Model |
| C. Reflective Level | III. Bigge and Hunt Teaching Model |
| D. Dynamic Model for Autonomy | IV. Herbartian Model |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-III, D-I',
      'A-II, B-IV, C-I, D-III',
    ],
    2,
  ],
  [
    171016,
    `Arrange the following general stages of curricular transaction in a correct sequence :
A. Rationale (Why to teach the subject ?)
B. Evaluation (Application)
C. Content (What to teach ?)
D. Mode (How to teach ?)
E. Objective (Why to teach the curricular element ?)
Choose the correct answer from the options given below :`,
    ['E, A, B, C, D', 'D, B, C, E, A', 'C, A, D, B, E', 'A, E, C, D, B'],
    3,
  ],
  [
    171048,
    `What is the correct order of the following steps to be followed in evaluation of students ?
A. Identification of Objectives
B. Selection of Evaluation Tools
C. Writing Objectives in terms of Behavioral change of learners
D. Scoring and interpretation of Result
E. Administration of Evaluation Tool
Choose the correct answer from the options given below :`,
    ['A, B, C, E, D', 'B, A, D, C, E', 'B, A, C, D, E', 'A, C, B, E, D'],
    3,
  ],
  [
    171095,
    'Pedagogy does not refer to which of the following :',
    ['Art of teaching', 'Science of teaching', 'Prospect of teaching', 'craft of teaching'],
    2,
  ],
  [
    171084,
    `Arrange the steps of Self-Directed Learning method in hierarchical order :
A. Evaluate learning readiness
B. Establish learning objectives
C. Participate in the educational procedure
D. Evaluate learning
Choose the correct answer from the options given below :`,
    ['B, C, A, D', 'A, B, C, D', 'C, B, A, D', 'D, C, B, A'],
    1,
  ],
  [
    171046,
    'As suggested by Harvey and Mogey (1999), the advantages for using computer in assessment are :',
    [
      'Quick and accurate assessment of large numbers of assignment',
      'Monitoring of student responses',
      'Assessment can be stored and reused',
      'Interruptions occurred in hardware and software system may affect the continuous assessment of learners',
    ],
    0,
  ],
  [
    171058,
    "Which of the following refers to expandable, on-demand services, and tools that serves users via the Internet from a specialized data center and that are not installed on users' devices ?",
    [
      'Augmented Reality',
      'Learning Management System',
      'Cloud Computing',
      'Client Management System',
    ],
    2,
  ],
  [
    171077,
    `Match List - I with List - II :
| List - I (Piaget Stages of a Development) | List - II (Age Group) |
| A. Sensorimotor Stage | I. 0-2 years |
| B. Concrete operational Stage | II. above 11 years |
| C. Pre operational Stage | III. 2-7 year |
| D. Formal operational Stage | IV. 7-11 years |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-IV, C-III, D-II',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-II, C-I, D-III',
      'A-I, B-IV, C-II, D-III',
    ],
    0,
  ],
  [
    171090,
    `Arrange the following steps of the self-assessment process in hierarchical order :
A. Comparing perspectives
B. Evaluating one's own competences
C. Getting started
D. Selecting components and descriptors
Choose the correct answer from the options given below :`,
    ['B, C, A, D', 'A, B, C, D', 'C, B, A, D', 'C, D, B, A'],
    3,
  ],
  [
    171056,
    'Which of the following refers to the software and online devices and environment that adjust to individual needs ?',
    ['Presentation Package', 'Adaptive Learning Technologies', 'Web 2.0', 'Mobile App'],
    1,
  ],
  [
    171093,
    'The field of study concerned with the construction of thought processes, including problem solving, decision-making and remembering, is known as __________.',
    ['Social Development', 'Epistemology', 'Pedagogy', 'Cognitive Development'],
    3,
  ],
  [
    171012,
    `Advantages of Team Teaching are :
A. Optimal utilization of resources
B. Useful for bright learners
C. Explanation
D. Flexibility
E. Follow-up
Choose the correct answer from the options given below :`,
    ['B and C Only', 'E and D Only', 'A, B and D Only', 'C and E Only'],
    2,
  ],
  [
    171015,
    "Thorndike's theory is called :",
    ['Connectionism', 'Cognitivism', 'Realism', 'Idealism'],
    0,
  ],
  [
    171094,
    'A teacher should present information to the learners clearly and in a systematic way, and relate this new information or concept to the things, learners __________.',
    ['already know', "don't know", 'not willing to know', 'willing to know'],
    0,
  ],
  [
    171029,
    `Select the appropriate causes of miscommunication.
A. If receiver is receiving many messages at a time, confusion will be created.
B. Lack of sequence in the messages also creates miscommunication.
C. Communication is meaningful interaction among humans, means whatever we speak, it is understood by others.
D. If speed of communicating the message is very fast, the receiver will not be able to follow it correctly.
Choose the correct answer from the options given below :`,
    ['A, B and C Only', 'A, B and D Only', 'B, C and D Only', 'A, C and D Only'],
    1,
  ],
  [
    171091,
    'The ability of using new and creative applications of prior knowledge and skills is known as __________.',
    ['Analysis', 'Understanding', 'Remembering', 'Synthesis'],
    3,
  ],
  [
    171007,
    `Arrange the following Components of Training in a correct sequence :
A. Motivation
B. Opportunity to practice
C. Goal
D. Opportunity to learn
E. Follow up
Choose the correct answer from the options given below :`,
    ['C, D, E, B, A', 'B, A, D, E, C', 'C, A, D, B, E', 'A, D, B, C, E'],
    2,
  ],
  [
    171043,
    'Which of the following is NOT a type of Formative Assessment ?',
    ['Teacher observations', 'Student record', 'Anecdotal records', 'Term End Examination'],
    3,
  ],
  [
    171010,
    `Choose the correct sequence of 5-E approach :
A. Explore
B. Evaluate
C. Explain
D. Engage
E. Elaborate
Choose the correct answer from the options given below :`,
    ['B, C, A, D, E', 'E, D, C, A, B', 'A, C, D, B, E', 'D, A, C, E, B'],
    3,
  ],
  [
    171060,
    'According to Mayer (2009), which of the following principles for the selection of Technology for Educational highlights that Technology should be either basic or supplementary to the curriculum ?',
    [
      'Principle of Cost',
      'Principle of Authenticity',
      'Principle of Organization and Balance',
      'Principle of Appropriateness',
    ],
    3,
  ],
  [
    171044,
    'Which of the following is NOT included in Portfolio ?',
    [
      'Well stated objectives',
      'Criteria to be used',
      'Guideline for inclusion of materials',
      'Biased selection of pieces of work',
    ],
    3,
  ],
  [
    171006,
    'Which of the following approach of teaching is related to child-centered pedagogy ?',
    [
      'Illustrative approach',
      'Explanatory approach',
      'Instructive approach',
      'Constructivist approach',
    ],
    3,
  ],
  [
    171063,
    `Match List - I with List - II :
| List - I (Criteria) | List - II (What comes under it ?) |
| A. Instructional | I. Required equipment and specifications, ease of use, speed of use, audio/video input, flexibility, etc. |
| B. Technical | II. Interactivity, integrative capacity, learner control, learner/teacher attitude and learners' achievement |
| C. Ethical | III. Technical maintenance, space and time feasibility, availability of support system, staff development a community partnership |
| D. Organizational | IV. Technical ethics like licensing, user right, permission, open sourcing, etc. |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    1,
  ],
  [
    171099,
    `Which of the following are the pedagogical approach ?
A. Constructivist
B. Collaborative
C. Cognitivist
D. Non-Reflective
E. Inquiry-Based Learning
Choose the correct answer from the options given below :`,
    ['A, C and E Only', 'A, B and E Only', 'C, D and E Only', 'B, C and D Only'],
    1,
  ],
  [
    171066,
    'Frequency distribution for the IQ scores tends to approximate a bell shaped curve is called :',
    ['Normal Curve', 'Distribution Curve', 'Skewed Curve', 'Line Curve'],
    0,
  ],
  [
    171072,
    'Reading is __________ :',
    [
      'a very required skill for human activities.',
      'an artificial activity that requires explicit teaching.',
      'an artificial evolutionary adaption.',
      'an innate skill that all human beings can act upon at any time.',
    ],
    1,
  ],
  [
    171075,
    `Arrange the needs idendified in Maslow's theory in hierarchical order :
A. Self-esteem needs
B. Safety needs
C. Psychological needs
D. Self-actualization needs
E. Belongingness and love needs
Choose the correct answer from the options given below :`,
    ['B, C, A, E, D', 'A, B, C, D, E', 'C, B, E, A, D', 'D, E, C, B, A'],
    2,
  ],
  [
    171013,
    `According to Gardner native intelligences are :
A. Interpersonal
B. Conversational proficiency
C. Naturalist
D. Innovative
E. Pragmatic
Choose the correct answer from the options given below :`,
    ['A and B Only', 'C and D Only', 'C and E Only', 'A and C Only'],
    3,
  ],
  [
    171098,
    `Which of the following thinkers are associated with critical Pedagogy ?
A. Paulo Freire
B. Henry Giroux
C. Loughran
D. Alexander Kapp
Choose the correct answer from the options given below :`,
    ['A and B Only', 'C and D Only', 'B and C Only', 'A and D Only'],
    0,
  ],
  [
    171027,
    `Identify the correct order of sequence of events used by a radio station to send the message to public.
A. Studio
B. Transmitter
C. Listener
D. Control room
Choose the correct answer from the options given below :`,
    ['A, B, C, D', 'D, C, B, A', 'A, D, B, C', 'A, C, D, B'],
    2,
  ],
  [
    171030,
    `Match List - I with List - II :
| List - I (Barriers of communication) | List - II (Features) |
| A. Semantic barrier | I. Lack of confidence between the sender and the receiver |
| B. Presentation barrier | II. Lack of availability of communication equipments |
| C. Personal barrier | III. Using highly technical word in the message |
| D. Organizational barrier | IV. Including too many facts and information in one paragraph |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-II, C-III, D-IV',
      'A-III, B-IV, C-I, D-II',
      'A-IV, B-III, C-II, D-I',
      'A-II, B-I, C-IV, D-III',
    ],
    1,
  ],
  [
    171032,
    'Who said Classroom Management is "the actions and strategies teachers use to solve the problem of order in classroom" ?',
    ['Martin and Baldwin', 'Doyle', 'Walter', 'Sokal, Smith, and Mowat'],
    1,
  ],
  [
    171023,
    'Identify the fact, which is not associated with physical barrier of communication.',
    [
      'Noise at the time of oral communication.',
      'Lack of proper lighting at the time of written or non-verbal communication.',
      'Fatigue or staleness on part of the receiver.',
      'Very rigid and based on strict disciplinary rules of the institution.',
    ],
    3,
  ],
  [
    171061,
    `Based on the hierarchy of resources given by Spector (2015), what is the hierarchy of the following Educational technology components and resources ?
A. Knowledge resources - verified or confirmed information resources
B. Information resources - for data, facts, discussion, figure, videos, and other such resources
C. Instruction - learning resources plus feedback, activities and assessments
D. Learning resources - knowledge resources linked to learning goals and objectives
E. Courses - structured collection of instructional resources
Choose the correct answer from the options given below :`,
    ['A, B, C, E, D', 'B, A, D, C, E', 'B, A, C, D, E', 'C, A, D, B, E'],
    1,
  ],
  [
    171038,
    `In which of the following ways, effective classroom management helps both learners and teachers ?
A. Sets up and continues a systematic environment in the classroom
B. Increases academic learning
C. Encourages social growth
D. Increases negative practices
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    2,
  ],
  [
    171057,
    'Which among the following is not a video-conforening tool ?',
    ['Google Meet', 'Zoom', 'Moodle', 'Webex'],
    2,
  ],
  [
    171034,
    'A teacher can promote self-regulation among their pupils by taking which of the following step ?',
    [
      'Importing strict rules and constant personal monitoring.',
      'Providing restricted opportunities to pupils regarding autonomy and decision-making.',
      'Offering rewards or prizes for even minimal classroom participation.',
      'Providing opportunities for pupils to practice self-reflection and goal setting.',
    ],
    3,
  ],
  [
    171036,
    `Arrange the following tasks in hierarchical order for attaining the teaching-learning objectives :
A. Identifying the entry behavior of the learners and their performance deficiency
B. Identifying the appropriate methods and strategies for providing learning experiences
C. Identifying learning experiences to be given to the learners
D. Planning for the appropriate teaching-learning situations or environment
Choose the correct answer from the options given below :`,
    ['A, C, B, D', 'B, A, C, D', 'A, D, B, C', 'A, B, D, C'],
    0,
  ],
  [
    171037,
    `Arrange the following positive discipline techniques that instructors can use to foster positive discipline among students in a correct sequence :
A. set objectives toward the start of class
B. set the classroom rules toward the beginning of the year
C. proper conduct ought to be fortified
D. give learners various decisions
Choose the correct answer from the options given below :`,
    ['A, C, D, B', 'B, A, C, D', 'A, D, B, C', 'A, B, D, C'],
    1,
  ],
  [
    171073,
    'Which method has made educational psychology a science ?',
    ['Clinical Method', 'Experimental Method', 'Inductive Method', 'Survey Method'],
    1,
  ],
  [
    171017,
    `Arrange the following characteristics of Programmed Learning in a correct sequence :
A. Active Participation
B. Immediate Knowledge of Progress
C. Small steps
D. Terminal Behavior
E. Initial Behavior
Choose the correct answer from the options given below :`,
    ['E, C, A, D, B', 'B, D, C, E, A', 'A, D, E, C, B', 'E, B, A, D, C'],
    0,
  ],
  [
    171003,
    'What is not associated with teaching as a science ?',
    [
      'Formulating Learning outcomes',
      'Fixed Assessment Pattern',
      'Pre decided Teaching Learning Material',
      "Teacher's freedom to deliver the content",
    ],
    3,
  ],
  [
    171039,
    `Match List - I with List - II :
| List - I (Classroom Management Approach) | List - II (Explanation) |
| A. Exploratory approach | I. provides an environment of autonomy and free expression by learners where in the teacher intervenes little and the learners express themselves. |
| B. Permissive approach | II. Teachers educate by planting questions like seeds, that urge learners examine their own ways to deal with learners the material. |
| C. Authoritative approach | III. consists of teacher's role in encouraging learners to develop appropriate behavior's, preventing as well as resolving behavior related issues. |
| D. Behaviorist approach | IV. provides firm realistic boundaries in a compassionate way. In the approach the teacher focuses on maintaining high standards and projecting genuine warmth. |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-I, C-IV, D-III',
      'A-I, B-IV, C-III, D-II',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
  ],
  [
    171018,
    `Match List - I with List - II :
| List - I (Affective Domain) | List - II (Development) |
| A. Receiving | I. Students participate learning process. |
| B. Responding | II. Student can build abstract knowledge. |
| C. Valuing | III. Students pay attention passively, and it is about the students memory and recognition as well. |
| D. Characterizing | IV. Students attach and associate a value or some values to an object, phenomenon, or piece of information, and even knowledge they acquired. |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-I, D-III',
      'A-III, B-I, C-IV, D-II',
      'A-IV, B-I, C-III, D-II',
    ],
    2,
  ],
  [
    171042,
    'Which of the following in NOT a type of constructive feedback ?',
    ['Negative feedback', 'Positive feedback', 'Positive feed-forward', 'Positive feed-backward'],
    3,
  ],
  [
    171069,
    'The secondary behavior of child according to Robert Sears starts with :',
    ['Imitation', 'Molding', 'Reinforcement', 'Innate'],
    0,
  ],
  [
    171052,
    `Which of the following are the characteristics of a Good Test in evaluation ?
A. Subjectivity
B. Reliability
C. Validity
D. Objectivity
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    3,
  ],
  [
    171047,
    'Which of the following is an important component for generating required number of question papers for On-Demand Examination System ?',
    ['Question bank', 'Study Material', 'Books', 'Student Enrolment'],
    0,
  ],
  [
    171086,
    `Match List - I with List - II :
| List - I (Pedagogical Methodologies) | List - II (Strengths) |
| A. Teacher-Directed Instruction | I. Provides clear structure and guidance for children |
| B. Rote Learning | II. Helps children memorize and recall information |
| C. Uniform Instruction | III. Ensures consistent content delivery for all children |
| D. Emphasis on Academics | IV. Can help children build a foundation for future learning |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-II, C-IV, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-I, B-II, C-III, D-IV',
    ],
    3,
  ],
  [
    171067,
    'The Inkblot Test of Personality assessment was developed by :',
    ['Cattell', 'Hermann Rorschach', 'Morgan and Murray', 'Rosenzweig'],
    1,
  ],
  [
    171080,
    `Schema Theory in psychology is primarily associated with the work of which psychologist ?
A. Frederic Bartlett
B. Vygotsky
C. Bronfenbrenner
D. Jean Piaget
E. Robert Sears
Choose the correct answer from the options given below :`,
    ['C and E Only', 'A and D Only', 'D and E Only', 'B and D Only'],
    1,
  ],
  [
    171083,
    'Which one is not the characteristics of Andragogy ?',
    [
      'Collaboration and discussion',
      'Reflective practice',
      'Self-directed learning',
      'Standardized Assessment and Evaluation',
    ],
    3,
  ],
  [
    171005,
    'Pre-Active stage of Teaching is related to ?',
    ['Action and Reaction', 'Testing', 'Fixing up Goals', 'Feedback'],
    2,
  ],
  [
    171081,
    'The science of comprehending theory and facilitating practice the lifelong education of adults is called :',
    ['Andragogy', 'Anthropology', 'Heutagogy', 'Pedagogy'],
    0,
  ],
  [
    171050,
    `According to Dave's Psychomotor domain (1970), What is the hierarchical order of the following five major classes based on the level of proficiency in psychomotor domain ?
A. Imitation
B. Precision
C. Naturalization
D. Articulation
E. Manipulation
Choose the correct answer from the options given below :`,
    ['A, B, C, E, D', 'B, A, D, C, E', 'E, D, B, C, A', 'A, E, B, D, C'],
    3,
  ],
  [
    171021,
    'Identify the incorrect statement about oral communication.',
    [
      'It is an effective method of impressing the listeners.',
      'This form of communication can be formal and informal both.',
      'It is an effective mode of giving reinforcement to pupils.',
      'Oral communication is slower than written one.',
    ],
    3,
  ],
  [
    171026,
    `Identify the correct chronological sequence of means of mass communication based on their origin.
A. Television
B. Newspapers
C. Radio
D. Internet
Choose the correct answer from the options given below :`,
    ['A, B, C, D', 'D, B, A, C', 'B, C, A, D', 'D, C, B, A'],
    2,
  ],
  [
    171011,
    `Teacher-Centered Methods are :
A. Lecture Method
B. Inquiry Approach
C. Demonstration Method
D. Problem Solving
Choose the correct answer from the options given below :`,
    ['C and D Only', 'A and C Only', 'B and A Only', 'A and D Only'],
    1,
  ],
  [
    171001,
    'According to Oxford Dictionary "impart knowledge or skill, give instruction or lessons, instill and inspire with is __________".',
    ['Teaching', 'Learning', 'Training', 'Observation'],
    0,
  ],
  [
    171100,
    `Arrange the task of Pedagogical Analysis in hierarchical order :
A. Instructional objectives
B. Content analysis
C. Evaluation System
D. Methodology of Teaching
Choose the correct answer from the options given below :`,
    ['B, C, A, D', 'A, B, C, D', 'B, A, D, C', 'D, C, B, A'],
    2,
  ],
  [
    171053,
    `The adantages of using blogs as an assessment tool are :
A. It can be used to assess critical and analytical thinking.
B. It can promote creative, intuitive, and associational thinking.
C. It can not promote analogical thinking.
D. Potential for increased access and exposure to quality information.
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    0,
  ],
  [
    171085,
    `Match List - I with List - II :
| List - I (Level of Objective) | List - II (Writing Learning Objectives) |
| A. Remembering Objectives | I. The pupil will be able to recognize linear equations. |
| B. Understanding | II. The pupil will be able to draw the graph of a linear equation choosing a proper scale. |
| C. Applying | III. The pupil will be able to represent linear equation graphically. |
| D. Skill Based Objectives | IV. The pupil will be able to give examples of linear equations. |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-II, C-IV, D-III',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-I, B-IV, C-III, D-II',
    ],
    3,
  ],
  [
    171014,
    'VARK model of learning is given by :',
    ['Kahn', 'Fleming', 'Bandura', 'Piaget'],
    1,
  ],
  [
    171045,
    'Which one of the following is the a component of Rubrics ?',
    [
      'Criteria that will be assessed',
      'Descriptions of what is expected for each assignment component',
      'Performance levels indicating mastering of various components',
      'Skills to be acquired',
    ],
    3,
  ],
  [
    171019,
    `Match List - I with List - II :
| List - I (Teaching Method) | List - II (Advantage) |
| A. Lecture | I. Scientific Thinking among learners |
| B. Demonstration | II. It is based on purposeful activity |
| C. Team Teaching | III. Teacher Control |
| D. Problem Solving | IV. Need-centered |
Choose the correct answer from the options given below :`,
    [
      'A-III, B-I, C-IV, D-II',
      'A-I, B-III, C-II, D-IV',
      'A-IV, B-II, C-I, D-III',
      'A-III, B-IV, C-II, D-I',
    ],
    0,
  ],
  [
    171002,
    "'Training has been a successful method of reducing accidents, reducing waste, and increasing quality' said by -",
    ['Strauss and Sayles', 'Freedman and Yarbrough', 'Walter', 'B. D. Kolekar'],
    2,
  ],
  [
    171076,
    `Arrange the following definition of Psychology in chronological order :
A. Psychology as the science of soul
B. Psychology as the science of mind
C. Psychology as the science of consciousness
D. Psychology as the science of behavior
Choose the correct answer from the options given below :`,
    ['B, C, A, D', 'A, B, C, D', 'A, B, D, C', 'B, A, C, D'],
    1,
  ],
  [
    171024,
    'Which one among the following principles, does not belong to effective communication ?',
    ['Correctness', 'Competition', 'Completeness', 'Courtesy'],
    1,
  ],
  [
    171062,
    `Match List - I with List - II :
| List - I (Learning Theories) | List - II (Technologies) |
| A. Behaviorism | I. ARPANET, Programmed Logic for Automated Technical Operations (PLATO) |
| B. Cognitivism | II. Teaching Machine |
| C. Constructivism | III. Interactive Multimedia |
| D. Connectivism | IV. MOOC, Social Networking |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
  ],
  [
    171040,
    `Which of the following are the factors that can be considered for managing diversity in the classroom ?
A. Make efforts to know your students.
B. Maintain a working relationship with students through consistent communication.
C. Unaware of their strengths and weakness.
D. Show individual respect to each student.
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    0,
  ],
  [
    171065,
    `Which of the following are the components of Four Quadrant Approach for MOOCs on SWAYAM ?
A. E-Assessment
B. E-Content
C. DBMS
D. Discussion Forum
Choose the correct answer from the options given below :`,
    ['A, B and D Only', 'A, C and D Only', 'A, B and C Only', 'B, C and D Only'],
    0,
  ],
  [
    171096,
    `Match List - I with List - II :
| List - I (Skills) | List - II (Activities) |
| A. Gross Motor Skills | I. Spatial Awareness and Balance |
| B. Fine Motor Skills | II. Peer Interactions |
| C. Social Development Skills | III. Writing and Drawing |
| D. Emotional Development Skills | IV. Story telling, art, and discussions |
Choose the correct answer from the options given below :`,
    [
      'A-I, B-III, C-II, D-IV',
      'A-II, B-IV, C-III, D-I',
      'A-IV, B-III, C-II, D-I',
      'A-II, B-IV, C-I, D-III',
    ],
    0,
  ],
  [
    171079,
    `Which of following is/are the characteristics of Vygotsky's sociocultural Theory ?
A. Learning occurs through social interaction and collaboration.
B. The Zone of Proximal development is a crucial concept.
C. Cognitive development is primarily determined by individual factors.
D. Language plays a Central role in thinking.
Choose the correct answer from the options given below :`,
    ['A, B and C Only', 'B, C and D Only', 'A, B and D Only', 'A and D Only'],
    2,
  ],
  [
    171055,
    `Match List - I with List - II :
| List - I (Forms of Assessment) | List - II (Characteristics) |
| A. Norm-Referenced Assessment | I. Designed to assess relative performance of each individual learn on the basis of the group in which the learner belongs. |
| B. Criterion - Referenced Assessment | II. Purely related to academic activities, is associated with different curricular subjects. |
| C. Self - Referenced (Ipsative) Assessment | III. The current behavior pattern compared with the earlier behavior a learner. |
| D. Scholastic Assessment | IV. Deliberately constructed to yield measurements that are directly interpretable in terms of specified performance standards. |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-I, C-III, D-IV',
      'A-I, B-IV, C-III, D-II',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    1,
  ],
  [
    171088,
    `Which of the following hypothesis are formulated by Knowles (1980) regarding Andragogy ?
A. Adults approach to learning as judgmental
B. Adults approach to learning as problem-solving
C. Adults learn most effectively when the issue is of immediate importance
D. Adults must learn by experience
E. Adults must understand why they must learn anything
Choose the correct answer from the options given below :`,
    ['A, B, C and E Only', 'A, B, D and E Only', 'B, C, D and E Only', 'A, B, C and D Only'],
    2,
  ],
  [
    171059,
    'With reference to the emerging technologies, which of the following involves the addition of a computer-assisted contextual layer of information overlaid on a real-world context or situation ?',
    [
      'Augmented Reality (AR)',
      'Learning Management System',
      'Computer Assisted Instruction',
      'Computer Managed Instruction',
    ],
    0,
  ],
  [
    171087,
    `Which of the following are the form of learning materials and resources ?
A. Books
B. Monographs
C. Role Play
D. Brain storming
E. 3-D Models
Choose the correct answer from the options given below :`,
    ['B, C and E Only', 'A, B and E Only', 'C, D and E Only', 'A, B and D Only'],
    1,
  ],
  [
    171054,
    `Match List - I with List - II :
| List - I (Types of Assessment) | List - II (Characteristics) |
| A. Formative Assessment | I. Used for assigning grade or certifying student's achievement at end of the course or a unit. |
| B. Summative Assessment | II. To know the progress of students and teachers during the instructional process. |
| C. Diagnostic Assessment | III. It is concerned with persistent learning difficulties. |
| D. Scholastic Assessment | IV. Purely related to academic activities, is associated with different curricular subjects. |
Choose the correct answer from the options given below :`,
    [
      'A-II, B-I, C-III, D-IV',
      'A-II, B-I, C-IV, D-III',
      'A-I, B-II, C-IV, D-III',
      'A-I, B-II, C-III, D-IV',
    ],
    0,
  ],
  [
    171092,
    "The word 'Pedagogy' is derived from Greek word, which literally means __________.",
    ['To educate the child', 'To lead the child', 'To mentoring the child', 'To recognize the child'],
    1,
  ],
  [
    171068,
    'Who said, "The Educational Psychology describes and explains the learning experiences of an individual from birth through old age" ?',
    ['B. F. Skinner', 'L. D. Crow and Alice Crow', 'J. B. Watson', 'M. L. Bigge and M. P. Hunt'],
    1,
  ],
  [
    171022,
    'According to Meferland, communication is :',
    [
      'An exchange of ideas, facts, opinions or emotions by two or more persons.',
      'The sum of all those things, which a person does in order to make his ideas well understood by others.',
      'The process of meaningful interaction among human being.',
      'The process of passing information and understanding from one person to another.',
    ],
    2,
  ],
  [
    171031,
    'Classroom setting is an important __________ in classroom management.',
    ['Teaching Style', 'Learning habit', 'Variable', 'Feedback'],
    2,
  ],
  [
    171009,
    "Who defined the term self-concept as-'The totality of attitudes, judgement and values of an individual relating to his behavior, abilities and qualities may be referred to as his self-concept'.",
    ['H. J. Eysenk', 'Hurlock', 'Skinner', 'Thorndike'],
    0,
  ],
  [
    171041,
    'With reference to Curricular Structure in Higher Education, CBCS stands for :',
    [
      'Choice Based Content Security',
      'Choice Based Credit System',
      'Credit Based Content Sources',
      'Content Based Choice System',
    ],
    1,
  ],
];

const ntet2025Questions: NtetQuestion[] = NTET_2025_ORIGINAL_ITEMS.map(
  ([ntaQuestionId, prompt, options, correctIndex], idx) => ({
    id: `ntet_2025_orig_q${String(idx + 1).padStart(3, '0')}`,
    questionNumber: idx + 1,
    subject: resolveNtetDomain(ntaQuestionId),
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation: `NTA Question ID: ${ntaQuestionId} · Official NTA NTET July 2025 Provisional Answer Key.`,
    verified: true,
  })
);

export const NTET_2025_ORIGINAL_PAPER: NtetTest = {
  id: 'ntet_2025_original_paper',
  title: 'NTET 2025 – Original Previous Year Paper',
  description:
    'Official NTET 2025 (July) Homoeopathy Previous Year Original Paper (100 verbatim MCQs, NTA Question IDs 171001–171100) across all 8 NCH & NCISM syllabus domains, including all Match List-I / List-II tables and verified NTA provisional answer keys.',
  category: 'previous_year',
  examYear: 2025,
  status: 'published',
  durationMins: 120,
  marksPerQuestion: 1,
  negativeMarks: 0,
  allowRetake: true,
  allowAnswerReview: true,
  instructions: NTET_2025_INSTRUCTIONS,
  totalQuestions: ntet2025Questions.length,
  totalMarks: ntet2025Questions.length,
  allVerified: true,
  sourceNote:
    'NTA NTET July 2025 Original Question Paper (Question IDs 171001–171100 · Keyed from NTA Provisional Answer Key — 100/100 verified)',
  isSeed: true,
  createdAt: '2025-07-15T09:00:00.000Z',
  updatedAt: '2025-07-15T09:00:00.000Z',
  questions: ntet2025Questions,
};
