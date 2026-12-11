import type { NtetQuestion, NtetTest } from '../types/ntet.ts';

type OriginalPaper2024Item = readonly [
  ntaQuestionId: number,
  prompt: string,
  options: readonly [string, string, string, string],
  correctIndex: -1 | 0 | 1 | 2 | 3,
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

const NTET_2024_INSTRUCTIONS = `1. Examination Duration: 120 Minutes (02:00 Hours). The live countdown timer begins only when you click "Start Test" below.
2. Total Questions & Maximum Marks: 100 Multiple Choice Questions (MCQs) carrying +1 mark each (Total: 100 Marks), preserving the exact NTA NTET 2024 (19-Nov-2024, Batch 11:00–13:00) question sequence across all 8 NCH & NCISM syllabus domains. Note: Question No. 62 (NTA Question ID 1065) was officially marked DROPPED in the NTA Provisional Answer Key — +1 bonus mark is awarded automatically to all candidates as per NTA norms.
3. Official NTA Marking Scheme: +1 mark is awarded for each correct answer (and +1 bonus mark for officially dropped Q62). There is NO negative marking (0 marks) for incorrect or unattempted questions. Minimum 50% marks is required to qualify as per NTA NTET norms.
4. Instant Answer Feedback Mode: Upon selecting an option (A, B, C, or D), your response is automatically saved and locked with immediate correctness feedback (green for correct, red for incorrect with the verified correct option highlighted in green).
5. Question Palette & Review: Use the NTA-style Question Navigation Palette to jump to any question, or click "Mark for Review & Next" to flag questions before final submission.
6. Automatic Submission: The test automatically submits when the countdown timer reaches 00:00:00, and your complete score report, domain-wise analysis, and answer key review appear immediately.`;

const NTET_2024_ORIGINAL_ITEMS: readonly OriginalPaper2024Item[] = [
  // Q1
  [
    1002,
    'Which is not learner centered method ?',
    ['Role Play', 'Discussion', 'Lecture', 'Inquiry or discovery'],
    2,
  ],
  // Q2
  [
    1055,
    `Match List - I with List - II.
| List - I | List - II |
| (A) Factual questions | (I) Reflection |
| (B) Practical based questions | (II) Analysis |
| (C) Questioning ones own practices | (III) Memory |
| (D) Comparing and Contrasting | (IV) Application |
Choose the correct answer from the options given below :`,
    [
      '(A)-(II), (B)-(IV), (C)-(III), (D)-(I)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
    ],
    3,
  ],
  // Q3
  [
    1016,
    `Which of the following is characteristics of learner centered approach :
(A) Teacher's philosophy
(B) Large number of students in class
(C) Learner needs
(D) Cooperative determination of subject matter
Choose the correct answer from the options given below :`,
    ['(A) and (B) Only', '(B) and (C) Only', '(C) and (D) Only', '(B) and (D) Only'],
    2,
  ],
  // Q4
  [
    1025,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).
Assertion (A) : Highlight the skills that a medical student needs to acquire to be a communicator is the most important step of including communication skills.
Reason (R) : Didactic sessions supplemented by small group discussions are the major barriers in providing competencies.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    2,
  ],
  // Q5
  [
    1030,
    `Match List - I with List - II :
| List - I | List - II |
| (A) Important unit of mass media | (I) Socialising people |
| (B) Barrier of communication | (II) Promotes disturbances |
| (C) Function of mass media | (III) All India Radio/Television |
| (D) Negative effect of mass media | (IV) Incomplete message |
Choose the correct answer from the options given below :`,
    [
      '(A) - (III), (B) - (II), (C) - (IV), (D) - (I)',
      '(A) - (I), (B) - (III), (C) - (II), (D) - (IV)',
      '(A) - (IV), (B) - (II), (C) - (I), (D) - (III)',
      '(A) - (III), (B) - (IV), (C) - (I), (D) - (II)',
    ],
    3,
  ],
  // Q6
  [
    1082,
    'Which of the following is a characteristic of adolescent learners ?',
    [
      'Tendency towards social conformity',
      'High emotional stability',
      'Strong desire for independence',
      'Highly development intellectual abilities',
    ],
    2,
  ],
  // Q7
  [
    1073,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Activity based teaching is promoted for students' cognitive development.
Reason (R) : Cognitive development requires both physical and social stimulation.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q8
  [
    1039,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Culture is very important as it influences day-today classroom activities.
Reason (R) : Understanding the cultural environment of your institute is an on going effort.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q9
  [
    1068,
    `Vimal and Sarita are learning together to solve a problem. Later on Vimal used what he learned with Sarita to solve additional problems when he was alone.
Which of the following statement has more probability of being wrong :`,
    [
      'This is an example of internalization process.',
      'It shows intrapsychological to interpsychological learning.',
      'It shows interpsychological to intrapsychological learning.',
      'It shows collaborative learning.',
    ],
    1,
  ],
  // Q10
  [
    1094,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Pedagogy is any conscious activity by one person designed to enhance learning in another.
Reason (R) : Learning from each other involves activities that evoke changes in the learner.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q11
  [
    1077,
    `According to Vygotsky :
(A) Learning is individualistic in nature.
(B) Origin of higher mental operations is in the social - interactions.
(C) Learning proceeds from intra psychological to interpsychological.
(D) Collaborative learning is an implication of Vygotsky's theory.
(E) Self-speech was considered as ego-centric act.
Choose the correct answer from the options given below :`,
    ['(C) and (D) Only', '(B) and (D) Only', '(A) and (B) Only', '(B) and (C) Only'],
    1,
  ],
  // Q12
  [
    1011,
    `Given below are two statements :
Statement I : Learner centred teaching is evident when the teacher directs all classroom activities and encourages every learner to participate.
Statement II : Regular evaluation like unit tests and other sessional exams indicate learner centered practices.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    1,
  ],
  // Q13
  [
    1061,
    `E-learning is an example for :
(A) Collaborative learning
(B) Individual learning
(C) Individual and collaborative learning
(D) Skill performance learning
Choose the correct answer from the options given below :`,
    ['(A) and (D) Only', '(B) and (C) Only', '(A) Only', '(D) Only'],
    3,
  ],
  // Q14
  [
    1063,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Teacher confidence with ICT remains an important issue.
Reason (R) : ICT will not become mainstream practice in institutions, if it punishes creativity and independence.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q15
  [
    1007,
    'Which of the following are essential skills for an effective teacher ?',
    [
      'Interpersonal skills and creativity',
      'Interpersonal skills and willingness to learn',
      'Professional skills and willingness to learn',
      'Professional skills and creativity',
    ],
    2,
  ],
  // Q16
  [
    1059,
    'Screen recording and editing for digital teaching can be done by :',
    ['Edmodo', 'Caintasia', 'Storm board', 'Flip Grid'],
    1,
  ],
  // Q17
  [
    1083,
    'According to Legans, which is not a characteristic of adult trainer :',
    [
      'Respect for individual who are to be helped in learning.',
      'Actively engaging people in the learning process.',
      'Providing opportunities for practical application of what has been learnt.',
      'Teaching by ways of forceful pressure in learning or by fear.',
    ],
    3,
  ],
  // Q18
  [
    1091,
    'The ultimate goal of pedagogy is __________.',
    [
      "to develop students' learning with creative, emotional and social development.",
      "to develop students' wealth.",
      "to develop students' personal Life.",
      'to develop classroom infrastructure.',
    ],
    0,
  ],
  // Q19
  [
    1069,
    'Intelligence is represented by an Intelligence Quotient (IQ). Hence, Intelligence Quotient is __________.',
    [
      'Ratio of Mental Age and Chronological Age times 100.',
      'Ratio of Mental Age and Chronological Age times 10.',
      'Mental Age times 100.',
      'Chronological Age divided by Mental Age.',
    ],
    0,
  ],
  // Q20
  [
    1054,
    `Which of the following represents innovation in higher education ?
(A) Paper and pencil exams
(B) On demand exams
(C) Collaborative assessments
(D) Annual exams
(E) Semester - end exams
Choose the correct answer from the options given below :`,
    ['(A) and (D) Only', '(A) and (C) Only', '(E) and (A) Only', '(B) and (C) Only'],
    3,
  ],
  // Q21
  [
    1064,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : The most striking innovation in the field of education technology is the use of computers.
Reason (R) : The main objective of the computer assisted instructions is to provide the needed flexibility for individualising the education process.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q22
  [
    1097,
    `Given below are two statements :
Statement (I) : The use of technology in teaching and learning is increasing all the time.
Statement (II) : There is still same resistance to embedding the use of technology into the curriculum.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    0,
  ],
  // Q23
  [
    1062,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Characteristic of Audio-visual Aids is to provide reinforcement to the learners.
Reason (R) : It aids in positive transfer of learning and training.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q24
  [
    1084,
    'Which of the following is not true in context of characteristics of adults learns :',
    [
      'They prefer to learn by participation.',
      'They are voluntary learners.',
      'They have their own pattern of learning.',
      'They prefer theoretical learning by traditional methods.',
    ],
    3,
  ],
  // Q25
  [
    1019,
    `Match List - I with List - II :
| List - I | List - II |
| (A) Hands-on-learning | (I) Learning a new skill |
| (B) Visual learning | (II) Doing well in comfort zone |
| (C) Growth mindset | (III) A learning style |
| (D) Fixed mindset | (IV) Happens in clinical setting |
Choose the correct answer from the options given below :`,
    [
      '(A) - (IV), (B) - (I), (C) - (III), (D) - (II)',
      '(A) - (IV), (B) - (III), (C) - (I), (D) - (II)',
      '(A) - (I), (B) - (II), (C) - (III), (D) - (IV)',
      '(A) - (IV), (B) - (II), (C) - (III), (D) - (I)',
    ],
    1,
  ],
  // Q26
  [
    1034,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : There may be some students who always ask you to repeat what you said or go slower, as they come from a different language background.
Reason (R) : Such students typically enjoy harassing the teacher.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    2,
  ],
  // Q27
  [
    1029,
    `Match List - I with List - II of following communication process :
| List - I | List - II |
| (A) Sender | (I) Audience |
| (B) Receiver | (II) Source |
| (C) Message | (III) Medium |
| (D) Channels | (IV) Contents |
Choose the correct answer from the options given below :`,
    [
      '(A) - (II), (B) - (I), (C) - (IV), (D) - (III)',
      '(A) - (I), (B) - (II), (C) - (III), (D) - (IV)',
      '(A) - (IV), (B) - (II), (C) - (I), (D) - (III)',
      '(A) - (III), (B) - (IV), (C) - (II), (D) - (I)',
    ],
    0,
  ],
  // Q28
  [
    1040,
    `Match List - I with List - II.
| List - I (Types of classrooms) | List - II (Example) |
| (A) Inclusive classroom | (I) Students actively involved in teaching-learning |
| (B) Disciplined classroom | (II) Thinking/evaluating regular teaching-learning |
| (C) Technology integrated classroom | (III) Respect for every student |
| (D) Reflective practices | (IV) Using educational apps |
Choose the correct answer from the options given below :`,
    [
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
    ],
    1,
  ],
  // Q29
  [
    1037,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Getting to know your students by name is an important classroom management strategy.
Reason (R) : It helps to make students feel noticed by the teacher and, therefore, respected.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q30
  [
    1100,
    `Informal learning environment occurs in everyday life at __________.
(A) Working place and in classroom
(B) During recreational times and in families
(C) During school breaks and among peers
(D) Well structured environment
Choose the correct answer from the options given below :`,
    ['(A) and (C) Only', '(B) and (D) Only', '(A) and (B) Only', '(B) and (C) Only'],
    3,
  ],
  // Q31
  [
    1087,
    `Given below are two statements :
Statement (I) : Andragogic classes and teaching learning methods vary significantly from pedagogic methods.
Statement (II) : As Andragogy is concerned with adult learners, the teacher/trainers need NOT ensure 'hands-on-experience' for the adult learners.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    2,
  ],
  // Q32
  [
    1096,
    `Given below are two statements :
Statement (I) : In Pedagogical practices, learners are passive recipients in learning process.
Statement (II) : In Pedagogical practices, the teachers is expected to take the full responsibility for what happens in teaching learning transaction.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    0,
  ],
  // Q33
  [
    1053,
    `Arrange the following in proper sequence for test preparation :
(A) Defining the purpose of the test
(B) Finalising the test
(C) Writing the learning outcomes
(D) Writing the test item
(E) Tryout the items
Choose the correct answer from the options given below :`,
    [
      '(A), (B), (C), (D), (E)',
      '(A), (C), (D), (B), (E)',
      '(A), (C), (D), (E), (B)',
      '(E), (D), (C), (B), (A)',
    ],
    2,
  ],
  // Q34
  [
    1036,
    `Trace the movement from segregation to inclusion in the education :
(A) The host institute evolved to cater to and include the diversity of students.
(B) The different students learnt to accommodate in the alien set up.
(C) Gradually educational institutes started opening doors for "others".
(D) They were integrated with the institute.
(E) When different "types" of students studied in different "types" of schools.
Choose the correct answer from the options given below :`,
    [
      '(E), (D), (B), (C), (A)',
      '(E), (B), (C), (D), (A)',
      '(E), (C), (B), (D), (A)',
      '(A), (B), (C), (D), (E)',
    ],
    2,
  ],
  // Q35
  [
    1085,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Andragogy is a subject-centered teaching method.
Reason (R) : Practical and problem solving attitude is adopted in adult learning process.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    3,
  ],
  // Q36
  [
    1010,
    `Given below are two statements one is labelled as Assertion (A) and the other is labelled as Reason (R).
Assertion (A) : Teaching begins its journey much before it comes into action in the classroom. Whereas instruction begins only when the teacher enters the classroom.
Reason (R) : Usually teaching and instructions are used separately as there is very little but important difference between the two.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    3,
  ],
  // Q37
  [
    1093,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Holistically, pedagogy is constituting teacher's thinking including their knowledge, both content and pedagogical content knowledge (PCK).
Reason (R) : Teacher's practices and activities impact student learning outcomes.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q38
  [
    1038,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Classroom management is the way you manage student learning by organising and controlling what happens in your classroom.
Reason (R) : The classroom management choices you make play a large part in creating the classroom climate.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q39
  [
    1042,
    'Periodic Assessments are __________ assessment type.',
    ['Diagnostic', 'Formative', 'Summative', 'Both diagnostic and formative'],
    1,
  ],
  // Q40
  [
    1081,
    'Which of the following is not a characteristic of adult learners ?',
    [
      'They are highly teacher dependant.',
      'They take ownership of their learning.',
      'They are keen to apply what they learn to real life issues and problems.',
      'They are usually internally motivated.',
    ],
    0,
  ],
  // Q41
  [
    1013,
    `Arrange the following levels of affective domain in correct sequence :
(A) Value complex
(B) Receiving
(C) Valuing
(D) Organization
(E) Responding
Choose the correct from the options given below :`,
    [
      '(B), (C), (A), (D), (E)',
      '(C), (D), (A), (B), (E)',
      '(B), (E), (C), (D), (A)',
      '(D), (C), (E), (B), (A)',
    ],
    2,
  ],
  // Q42
  [
    1022,
    'In the classroom, teacher conveys information to a group of students, this is __________.',
    ['One way communication', 'Two way communication', 'No communication at all', 'Passive communication'],
    0,
  ],
  // Q43
  [
    1048,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Assessment for learning is as per the constructivist perspective of learning.
Reason (R) : Assessment for learning enhances learning abilities of the students and constituent learners' own understanding.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q44
  [
    1028,
    `The key to communication task comprises of :
(A) Data gathering
(B) Demonstration
(C) Comprehension
(D) Encoding of message
(E) Dissemination
Choose the correct answer from the options given below :`,
    ['(A), (B) Only', '(A), (C), (E) Only', '(B), (C), (D) Only', '(C), (E) Only'],
    1,
  ],
  // Q45
  [
    1095,
    `What are the aspects of pedagogy ?
(A) Learning
(B) Supervising Drill
(C) Behaviourism
(D) Investigation
(E) Examination
Choose the correct answer from the options given below :`,
    ['(A) and (B) Only', '(C) Only', '(D) and (E) Only', '(E) Only'],
    0,
  ],
  // Q46
  [
    1056,
    'Which of the following is not a benefit of online teaching platforms ?',
    [
      'Self paced learning',
      'Access to global learning communities',
      'Physical interaction with peers and teachers',
      'Access to diverse learning resources',
    ],
    2,
  ],
  // Q47
  [
    1009,
    `Given below are two statements :
Statement I : Inquiry based learning improves the reasoning and argumentation skills of the students.
Statement II : Inquiry based learning is used to achieve higher cognitive competencies and communication skills.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are true',
      'Both Statement I and Statement II are false',
      'Statement I is true but Statement II is false',
      'Statement I is false but Statement II is true',
    ],
    0,
  ],
  // Q48
  [
    1074,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : A teacher should promote peer-interaction in the class through collaborative tasks.
Reason (R) : Higher mental processes appear first between people when they exchange ideas and ways of thinking.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q49
  [
    1047,
    '__________ contains a list of questions or multiple sections to answer based on a case.',
    [
      'Modified Essay Questions (MEQs)',
      'Multiple Choice Questions (MCQs)',
      'Situational Judgement Test (SJT)',
      'Interactive Computer Marked Assessment (ICMA)',
    ],
    0,
  ],
  // Q50
  [
    1012,
    `Given below are two statements :
Statement I : Micro teaching is a device used for teaching communication skills to teachers.
Statement II : Micro teaching is an effective device for modification of teacher's behaviour and teaching practices.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    0,
  ],
  // Q51
  [
    1066,
    'Which of the following is not related to the psychological attribute of Intelligence :',
    ['Reasoning', 'Judging', 'Understanding', 'Feeling'],
    3,
  ],
  // Q52
  [
    1098,
    `Given below are two statements :
Statement (I) : Pedagogy targets teaching which prepares for future life such as social skills and cultural norms and ethical beliefs.
Statement (II) : Pedagogy is the process of teaching.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    0,
  ],
  // Q53
  [
    1014,
    `(A) Kinesthetic learner prefers hands-on and simulation tool of learning.
(B) Visual learner prefers spoken lectures and information.
(C) Auditory learner learns effectively using written documents over spoken lectures.
(D) Visual learner prefers graphs and diagrams as a tool for learning.
(E) Tactile Learner prefers print material for learning.
Choose the correct answer from the options given below :`,
    ['(A) and (D) Only', '(B), (C) and (E) Only', '(B) and (E) Only', '(A), (C) and (D) Only'],
    0,
  ],
  // Q54
  [
    1044,
    'Evaluation in Choice Based Credit System (CBCS) in Higher Education includes :',
    [
      'Formative assessment',
      'Summative assessment',
      'project and field based assessment',
      'Assessment is an inclusive practice, such as formative, summative, project and field - based practices.',
    ],
    3,
  ],
  // Q55
  [
    1005,
    'What expresses the detailed objectives of the individual subjects ?',
    [
      'Graduate Attributes (GA)',
      'Program Learning Objectives (PLO)',
      'Course Learning Objectives (CLO)',
      'Learning Objectives (LO)',
    ],
    2,
  ],
  // Q56
  [
    1049,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Lorin Anderson revised Bloom's Taxonomy to make it more relevant for students and teachers of 21st century.
Reason (R) : This revision was called Taxonomy for teaching, learning and assessment.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q57
  [
    1027,
    `Some of the barriers to effective communication are:
(A) Use of jargons and slangs
(B) Easy construction of sentence
(C) Stereotyping
(D) Emotions as hindrance
(E) Simple Language
Choose the correct answer from the options given below :`,
    ['(A), (B), (C) Only', '(B), (C), (D) Only', '(A), (C), (D) Only', '(A), (D), (E) Only'],
    2,
  ],
  // Q58
  [
    1031,
    'Which of the following best describes an inclusive classroom ?',
    [
      'High performers are recognised as role models for every student.',
      'Every student feels valued and respected.',
      'A democratic set up where rules are in place and regularly followed.',
      'The teacher is the boss.',
    ],
    1,
  ],
  // Q59
  [
    1024,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Over-reliance on written communication can lead to too much of paper work in the organisation.
Reason (R) : Non verbal communication can take place with our actions or with our body gestures.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q60
  [
    1076,
    `Given below are two statements :
Statement (I) : Application of a concept in new situation comes under cognitive domain.
Statement (II) : Recall of data or information comes under cognitive domain.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    3,
  ],
  // Q61
  [
    1033,
    'Which of the following method would be effective to reduce classroom disruption ?',
    [
      'Allowing students manage on their own.',
      'Close monitoring of student behaviour by the teacher.',
      'Establishing clear, consistent classroom behavioural expectations.',
      'Keeping parents in the loop.',
    ],
    2,
  ],
  // Q62 — Officially DROPPED in NTA Provisional Answer Key (Question ID 1065)
  [
    1065,
    `Match List - I with List - II :
| List - I (Features of New Conversational technologies) | List - II (New conversational technologies) |
| (A) Ensures Real time communication among student, groups and instructor | (I) Wikis |
| (B) Online Diaries, now gaining interest for educational purposes | (II) Podcasts |
| (C) Allows Freedom in creation and in editing and enhancement by others | (III) Instant Messenger (IM) |
| (D) An effective medium to distribute auditory and visual course material to students | (IV) Blogs |
Choose the correct answer from the options given below :`,
    [
      '(A)-(II), (B)-(I), (C)-(III), (D)-(IV)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
      '(A)-(I), (B)-(III), (C)-(IV), (D)-(II)',
    ],
    -1,
  ],
  // Q63
  [
    1004,
    `Select the option which explains the factors contributing to effectiveness of teaching :
(A) Teacher's knowledge of the subject/topic.
(B) Communication skills of the teacher.
(C) Teacher's competence in managing and monitoring the class.
(D) Teacher's personal contact with the students or on Facebook and other Social media.
Choose the correct answer from the options given below :`,
    ['(A), (B) and (C)', '(A) and (B)', '(B), (C) and (D)', '(C) and (D)'],
    0,
  ],
  // Q64
  [
    1032,
    'Which of the following helps in better management of student learning ?',
    [
      'Resources accessed and used',
      'Feedback from students',
      'Time available to teach',
      'Teacher motivation',
    ],
    1,
  ],
  // Q65
  [
    1003,
    'In a class of 25 adult learners, Mr. Mehta has low vision what arrangements can be made in the classroom so that he is benefited ?',
    [
      'He should be given an option to leave the course',
      'He should be given a seat in the front',
      'He should be made to sit as per his choice',
      'His vision should be tested',
    ],
    1,
  ],
  // Q66
  [
    1080,
    `Match List - I with List - II. According to Piaget theory of cognitive development :
| List - I | List - II |
| (A) Preoperational stage | (I) 2 - 7 years |
| (B) Concrete operational stage | (II) 7 - 11 years |
| (C) Formal operational stage | (III) 0 - 2 years |
| (D) Sensorimotor stage | (IV) 12 years and Above |
Choose the correct answer from the options given below :`,
    [
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
    ],
    1,
  ],
  // Q67
  [
    1089,
    `Match List - I with List - II :
| List - I | List - II |
| (A) Malcom Knowles | (I) Described guidelines for adult trainers. |
| (B) Stephen Lieb | (II) Described critical elements of adult learning including motivation and reinforcement. |
| (C) Liegans Paul | (III) Described responsibilities of adult trainers including Facilitator and Harmonizer. |
| (D) Hall D.M. | (IV) Introduced the concept "Andragogy". |
Choose the correct answer from the options given below :`,
    [
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
      '(A)-(II), (B)-(IV), (C)-(III), (D)-(I)',
      '(A)-(IV), (B)-(II), (C)-(I), (D)-(III)',
      '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)',
    ],
    2,
  ],
  // Q68
  [
    1092,
    'Pedagogy involves the organic relation between __________ and __________.',
    [
      'Thoughts and Action',
      'Preparation and Presentation',
      'Assessment and Evaluation',
      'Curriculum and Teaching',
    ],
    3,
  ],
  // Q69
  [
    1023,
    "Which of the following group of C's comes under effective communication :",
    [
      'Courtesy, Co-operation, Cleverness, Calmness',
      'Consideration, Causation, Co-operation, Clarity',
      'Cleverness, Clarity, Consideration, Cessation',
      'Conciseness, Clarity, Courtesy, Completeness',
    ],
    3,
  ],
  // Q70
  [
    1071,
    '"The character is the bundle of habits" who stated this :',
    ['Dumvile', 'Boevheim', 'Mc Doutall', 'Samuel Smiles'],
    3,
  ],
  // Q71
  [
    1050,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Use of ICT makes teaching-learning and assessment easy and innovative.
Reason (R) : ICT includes both hardware and software technologies.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q72
  [
    1060,
    'What is the Full Form of UDL ?',
    [
      'Unified Design of Learning',
      'Universal Document of Learning',
      'Unified Document of Learning',
      'Universal Design of Learning',
    ],
    3,
  ],
  // Q73
  [
    1041,
    'Assessment technique conducted to final certification of the students at the end of the instructional process is called as :',
    [
      'Placement evaluation',
      'Formative evaluation',
      'Diagnostic evaluation',
      'Summative evaluation',
    ],
    3,
  ],
  // Q74
  [
    1020,
    `Match List - I with List - II :
| List - I | List - II |
| (A) Facts | (I) Are based on facts |
| (B) Concepts | (II) Emanates from generalisations |
| (C) Generalisations | (III) Change with new discourses |
| (D) Theories | (IV) Are similar to definitions |
Choose the correct answer from the options given below :`,
    [
      '(A) - (I), (B) - (IV), (C) - (III), (D) - (II)',
      '(A) - (III), (B) - (IV), (C) - (I), (D) - (II)',
      '(A) - (II), (B) - (III), (C) - (I), (D) - (IV)',
      '(A) - (I), (B) - (II), (C) - (III), (D) - (IV)',
    ],
    1,
  ],
  // Q75
  [
    1090,
    `Match List - I with List - II :
| List - I | List - II |
| (A) In andragogy, learning topics are organized around. | (I) Trainer is adaptable, sincere and takes interest in learners. |
| (B) In adult learning, the learner is ... | (II) Life/work situation rather than subject matter units. |
| (C) In adult education, the pace and timing is ... | (III) Self-motivated and self-directed. |
| (D) In adult trainers, essential characteristic is ... | (IV) Influenced by adult learners, availability of time. |
Choose the correct answer from the options given below :`,
    [
      '(A)-(I), (B)-(II), (C)-(IV), (D)-(III)',
      '(A)-(II), (B)-(III), (C)-(IV), (D)-(I)',
      '(A)-(II), (B)-(III), (C)-(I), (D)-(IV)',
      '(A)-(III), (B)-(IV), (C)-(I), (D)-(II)',
    ],
    1,
  ],
  // Q76
  [
    1072,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Vygotsky assumed that every function in a child's cultural development appears twice : Interpsychological first and then intrapsychological.
Reason (R) : Because all the higher functions originate as actual relations between human individuals.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q77
  [
    1017,
    `Please indicate the appropriate sequence of teaching :
(A) Ascertaining what students already know
(B) Setting out the objectives
(C) Deciding the topic
(D) Introducing the topic to the students
(E) Deciding the materials required
Choose the correct answer from the options given below :`,
    [
      '(A), (C), (E), (D), (B)',
      '(A), (B), (C), (E), (D)',
      '(A), (B), (C), (D), (E)',
      '(C), (B), (E), (A), (D)',
    ],
    3,
  ],
  // Q78
  [
    1079,
    `Match List - I with List - II :
| List - I | List - II |
| (A) Cerebellum | (I) Critical in recalling new information |
| (B) Hippocampus | (II) Co-ordinates and orchestrates balance and movements |
| (C) Amygdala | (III) Able to learn new verbal information |
| (D) Thalamus | (IV) Directs emotions |
Choose the correct answer from the options given below :`,
    [
      '(A)-(IV), (B)-(III), (C)-(II), (D)-(I)',
      '(A)-(IV), (B)-(II), (C)-(III), (D)-(I)',
      '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
      '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
    ],
    2,
  ],
  // Q79
  [
    1078,
    `Which among the following is correct about learning ?
(A) A young child's brain can only manage to learn one language at a time.
(B) Children all over the world can and do learn two languages at a time.
(C) Damage to brain is permanent.
(D) The adolescent brain is the same as that of an adult.
Choose the correct answer from the options given below :`,
    ['(A) Only', '(A) and (C) Only', '(B) Only', '(B) and (D) Only'],
    2,
  ],
  // Q80
  [
    1099,
    `Which is not correct about learning objectives ?
(A) Learning objectives should be defined very specifically in terms of behaviour.
(B) Learning objectives should be arranged in order of simple to complex.
(C) Learning objectives should be covered by the syllabus.
(D) Learning objectives should be attainable.
Choose the correct answer from the options given below :`,
    ['(C) Only', '(A) Only', '(A) and (B) Only', '(C) and (D) Only'],
    0,
  ],
  // Q81
  [
    1018,
    `(A) Simulation (SBME) technique improves students' communication skills.
(B) Simulation improves decision making skill of students.
(C) Simulation lacks evidence based strategies.
(D) Simulation is a non-effective tool of assessment of students.
(E) Simulation is a self-directed learning strategy.
Choose the correct answer from the options given below :`,
    ['(A) and (B) Only', '(C) and (B) Only', '(A), (B), (C) and (D) Only', '(E) Only'],
    0,
  ],
  // Q82
  [
    1057,
    'Which of the following is not a video conferencing tool :',
    ['WebEx', 'Skype', 'Google Meet', 'Google Keep'],
    3,
  ],
  // Q83
  [
    1075,
    `Arrange the following stages of developing according to Piaget's theory :
(A) Pre-operational stage of development
(B) Formal Operational stage of development
(C) Birth
(D) Concrete Operational stage of development
(E) Sensory - motor stage of development
Choose the correct answer from the options given below :`,
    [
      '(C), (E), (B), (A), (D)',
      '(C), (E), (A), (D), (B)',
      '(A), (B), (C), (D), (E)',
      '(C), (E), (A), (B), (D)',
    ],
    1,
  ],
  // Q84
  [
    1043,
    'Which is not an advantage of online/e-examination system ?',
    [
      'Human errors are minimal in e-examination.',
      'Computer illiterate persons face difficulty in pursuing online/e-examination.',
      'Thousands of students can appear the examination at the same time.',
      'It uses less human resources.',
    ],
    1,
  ],
  // Q85
  [
    1067,
    'Which statement is not correct with respect to Brain development in humans :',
    [
      'The synoptic connections are dynamic.',
      'Amygdala is important in recall of new information.',
      'Axon and Dendrites are part of Neuron.',
      'Cerebellum relates with coordination.',
    ],
    1,
  ],
  // Q86
  [
    1035,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Even though you noticed that a student is inattentive in your class, you continue teaching so long as the student is not disrupting your teaching.
Reason (R) : Many times ignoring undesirable behaviour is the correct way to manage it.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q87
  [
    1058,
    'Which of the following is not an area of priority for use of ICT :',
    [
      'Monitor students progress',
      'Monitor students attendance',
      'Provide exercises to students',
      'Deliver better presentations',
    ],
    1,
  ],
  // Q88
  [
    1045,
    'One option among below is not part of critical thinking Assessment Method :',
    ['Multimedia case study', 'Cassettes', 'Interrupted Case Method', 'Literary Review'],
    3,
  ],
  // Q89
  [
    1001,
    'In teaching learning method, teacher combines online modules with offline discussion comes under which of the following method :',
    ['Brain storming', 'Blended learning', 'Group discussion', 'Lecture method'],
    1,
  ],
  // Q90
  [
    1046,
    'Which principle of learning is emphasised while using ICT for assessment ?',
    [
      'principle of own time',
      'principle of own pace',
      'both principles of own time and own pace',
      'principle of own time but not own pace',
    ],
    2,
  ],
  // Q91
  [
    1026,
    `Indicate which of the following are true with regard to communication :
(A) Communication requires at least two people.
(B) Communication is a one way process.
(C) Newspapers are an example of mass communication.
(D) Classroom discussion are not counted as "real" communication.
(E) It is important for the teacher to always lead communication in class.
Choose the correct answer from the options given below :`,
    ['(B) and (C) Only', '(E) Only', '(A) and (C) Only', '(C) and (E) Only'],
    2,
  ],
  // Q92
  [
    1070,
    "Which of the following is not true about Bronfenbrenner's theory of development ?",
    [
      'Context is very important in student learning.',
      'It is a structural theory of learning.',
      'The social contexts are seen as ecosystems.',
      'Parenting style influences learning.',
    ],
    1,
  ],
  // Q93
  [
    1051,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Clinical competence is patient care with evidence-based practice and as per need of patient on a larger extent.
Reason (R) : Because clinical competence is habitual and consistent use of knowledge, skills, clinical reasoning, communication, emotions, values and reflections in daily practice for the benefit of individual and community being served.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    0,
  ],
  // Q94
  [
    1006,
    'In which of the following teaching learning methods, a large number of ideas are generated in a classroom ?',
    ['Lecture', 'Brain storming', 'Blended Learning', 'Case study'],
    1,
  ],
  // Q95
  [
    1021,
    'Violation of ethics and professional secrecy under the doctrine of privileged communication is more prominent in the context of which of the following conditions :',
    [
      'Communicable diseases',
      'Non-communicable diseases',
      'Life style diseases',
      'Mutagenic diseases',
    ],
    0,
  ],
  // Q96
  [
    1086,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Adult learners bring prior knowledge and experiences to the learning situation.
Reason (R) : Many adult learners move laterally in their career to learn new skills / gain knowledge in an emerging field related to their current career.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q97
  [
    1052,
    `Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R) :
Assertion (A) : Formative assessment accelerates the process of learning.
Reason (R) : Summative assessment is the final outcome of learning process.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both (A) and (R) are correct and (R) is the correct explanation of (A)',
      'Both (A) and (R) are correct but (R) is not the correct explanation of (A)',
      '(A) is correct but (R) is not correct',
      '(A) is not correct but (R) is correct',
    ],
    1,
  ],
  // Q98
  [
    1008,
    "Which factor has the greatest influence on or teacher's ability to teach effectively ?",
    [
      'The number of learners in the classroom',
      "Teacher's subject knowledge and pedagogical skills",
      'Availability of online resources and knowledge new to access and use them',
      "Support and cooperation from the institute's administrative staff",
    ],
    1,
  ],
  // Q99
  [
    1088,
    `Given below are two statements :
Statement (I) : The major objectives of adult-education include imparting different types of literacy, generating awareness on various subject matters and promoting functionality for societal transformation.
Statement (II) : The major goals of adult education include educational strategies to increase quality of life of an individual, to raise the standard of living of families, and promote communal harmony as a whole.
In the light of the above statements, choose the most appropriate answer from the options given below :`,
    [
      'Both Statement I and Statement II are correct',
      'Both Statement I and Statement II are incorrect',
      'Statement I is correct but Statement II is incorrect',
      'Statement I is incorrect but Statement II is correct',
    ],
    0,
  ],
  // Q100
  [
    1015,
    `The instructors/trainers who are appointed to train adult learners/students should have following characteristics :
(A) Thorough knowledge of subject matter
(B) No favouritism and considerate nature
(C) Partial to cultural backgrounds and religions beliefs
(D) Control the class by fear
(E) Follow strict curriculum with no flexibility in content
Choose the correct answer from the options given below :`,
    ['(A) and (B) Only', '(C) and (D) Only', '(D) and (E) Only', '(A) and (C) Only'],
    0,
  ],
];

const ntet2024Questions: NtetQuestion[] = NTET_2024_ORIGINAL_ITEMS.map(
  ([ntaQuestionId, prompt, options, correctIndex], idx) => ({
    id: `ntet_2024_orig_q${String(idx + 1).padStart(3, '0')}`,
    questionNumber: idx + 1,
    subject: resolveNtetDomain(ntaQuestionId),
    prompt,
    options: [options[0], options[1], options[2], options[3]],
    correctIndex,
    explanation:
      correctIndex === -1
        ? `NTA Question ID: ${ntaQuestionId} · Officially marked DROPPED in the NTA NTET 2024 Provisional Answer Key (+1 bonus mark awarded automatically to all candidates as per NTA norms).`
        : `NTA Question ID: ${ntaQuestionId} · Official NTA NTET 2024 (19-Nov-2024) Provisional Answer Key.`,
    verified: true,
  })
);

export const NTET_2024_ORIGINAL_PAPER: NtetTest = {
  id: 'ntet_2024_original_paper',
  title: 'NTET 2024 – Original Previous Year Paper',
  description:
    'Official NTET 2024 (19-Nov-2024, Batch 11:00–13:00) Homoeopathy Previous Year Original Paper (100 verbatim MCQs, NTA Question IDs 1001–1100) across all 8 NCH & NCISM syllabus domains, including all Match List-I / List-II tables and verified NTA provisional answer keys (99 keyed + 1 officially DROPPED Q62 / ID 1065 with +1 bonus mark).',
  category: 'previous_year',
  examYear: 2024,
  status: 'published',
  durationMins: 120,
  marksPerQuestion: 1,
  negativeMarks: 0,
  allowRetake: true,
  allowAnswerReview: true,
  instructions: NTET_2024_INSTRUCTIONS,
  totalQuestions: ntet2024Questions.length,
  totalMarks: ntet2024Questions.length,
  allVerified: true,
  sourceNote:
    'NTA NTET 2024 Original Question Paper (19-Nov-2024 · Question IDs 1001–1100 · Keyed from NTA Provisional Answer Key — 99 keyed + 1 officially DROPPED Q62 / ID 1065 awarding +1 bonus mark)',
  isSeed: true,
  createdAt: '2024-11-19T11:00:00.000Z',
  updatedAt: '2024-11-19T11:00:00.000Z',
  questions: ntet2024Questions,
};
