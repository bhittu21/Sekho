// ALL demo content for the Round 1 static prototype lives here.
// Nothing is fetched or generated: every "AI" result below is pre-filled.
// Facts shown on the site (stats, SDG figures) carry their source next to them.
// Videos are real public YouTube videos; start/end come from each video's own chapter markers (checked Dec 4, 2026).
// The learner (Rafi), his answers, progress and exam result are a fictional demo persona.

export type MCQ = {
  id: string
  question: string
  code?: string
  options: string[]
  answer: number
  explain: string
}

export type Lesson = {
  id: string
  week: number
  day: number
  topic: string
  channel: string
  videoId: string
  start: number // seconds into the full video
  end: number // seconds into the full video
  segmentMinutes: number
  fullVideoMinutes: number
  whyThisVideo: string
  quiz: MCQ[]
  remedial?: boolean
}

export const persona = {
  name: 'Rafi',
  fullName: 'Rafi Ahmed',
  initials: 'RA',
  about: '2nd-year EEE student, Dhaka',
  goal: 'Learn C++ for an internship',
  deadlineWeeks: 6,
  minutesPerDay: 60,
  knows: 'Basic syntax',
  weakOn: ['Pointers', 'OOP'],
  level: 'Advanced Beginner',
  streakDays: 9,
}

export const course = {
  title: 'C++ for Your Internship',
  subtitle: 'Pointers and OOP first, in 6 weeks at 1 hour a day',
  totalLessons: 12,
  channels: 9,
  videosSearched: 1240,
  totalWeeks: 6,
}

type Video = Pick<Lesson, 'channel' | 'videoId' | 'start' | 'end' | 'segmentMinutes' | 'fullVideoMinutes'>
const video = (channel: string, videoId: string, start: number, end: number, fullSeconds: number): Video => ({
  channel, videoId, start, end,
  segmentMinutes: Math.round((end - start) / 60),
  fullVideoMinutes: Math.round(fullSeconds / 60),
})

export const lessons: Lesson[] = [
  {
    id: 'l1', week: 1, day: 1, topic: 'Setup & first program',
    ...video('Programming with Mosh', 'ZzaPdXTrSb8', 371, 961, 4975),
    whyThisVideo: 'You already know basic syntax, so we skip the course intro and IDE tour and start at "Your First C++ Program", then compiling and running it.',
    quiz: [
      { id: 'q1a', question: 'Which line prints text to the console in C++?', options: ['print("Hi");', 'std::cout << "Hi";', 'console.log("Hi");', 'echo "Hi";'], answer: 1, explain: 'std::cout with << writes to standard output.' },
    ],
  },
  {
    id: 'l2', week: 1, day: 2, topic: 'Variables & types',
    ...video('Bro Code', '-TkoO8Z07hI', 810, 1454, 21600),
    whyThisVideo: 'Chapter 2 of a 6-hour course: variables and basic data types in 11 minutes, with short examples you can type along with.',
    quiz: [
      { id: 'q2a', question: 'What is stored in x after: int x = 7 / 2;', options: ['3.5', '3', '4', 'Compile error'], answer: 1, explain: 'Integer division drops the fractional part, so 7 / 2 is 3.' },
    ],
  },
  {
    id: 'l3', week: 2, day: 1, topic: 'Control flow',
    ...video('freeCodeCamp.org', 'vLnPwxZdW4Y', 5722, 6435, 14478),
    whyThisVideo: 'The "If Statements" chapter of a 4-hour course. It builds conditions step by step, which you need before loops make sense.',
    quiz: [
      { id: 'q3a', question: 'How many times does this loop run?', code: 'for (int i = 0; i < 5; i += 2) { }', options: ['2', '3', '5', '6'], answer: 1, explain: 'i takes the values 0, 2 and 4, so it runs 3 times.' },
    ],
  },
  {
    id: 'l4', week: 2, day: 2, topic: 'Functions',
    ...video('Tech With Tim', 'C83tPpvxIJA', 28, 990, 1573),
    whyThisVideo: 'From "What are functions?" through default parameters. We stop before pass-by-reference, because your references lesson in week 4 covers it.',
    quiz: [
      { id: 'q4a', question: "A function declared as void f(int n) changes n inside. What happens to the caller's variable?", options: ['It changes too', 'Nothing, f got a copy', 'The program crashes', 'It becomes 0'], answer: 1, explain: 'Arguments are passed by value by default, so f works on a copy.' },
    ],
  },
  {
    id: 'l5', week: 3, day: 1, topic: 'Arrays & strings',
    ...video('The Cherno', 'ENDaJi08jCU', 110, 814, 1111),
    whyThisVideo: 'Shows how arrays sit in memory, including pointer arithmetic on an array. That is the bridge into your pointers lesson next.',
    quiz: [
      { id: 'q5a', question: 'For int a[5], which index is the last valid element?', options: ['a[5]', 'a[4]', 'a[6]', 'a[-1]'], answer: 1, explain: 'Indexes run from 0 to size minus 1, so the last one is a[4].' },
    ],
  },
  {
    id: 'l6', week: 3, day: 2, topic: 'Pointers basics',
    ...video('CodeBeauty', 'kiUGf_Z08RQ', 181, 836, 9194),
    whyThisVideo: 'Your diagnostic showed pointers as your biggest gap. These 11 minutes are the "Introduction to C++ pointers" chapter of a 2.5-hour pointers course: & and * only.',
    quiz: [
      { id: 'q6a', question: 'What does p store after: int x = 10; int* p = &x;', options: ['The value 10', 'The address of x', 'A copy of x', 'Nothing yet'], answer: 1, explain: '&x is the address of x, and p holds that address.' },
      { id: 'q6b', question: 'What is printed?', code: 'int x = 10;\nint* p = &x;\n*p = 20;\nstd::cout << x;', options: ['10', '20', 'An address', 'Compile error'], answer: 1, explain: '*p is x itself, so writing 20 through p changes x.' },
    ],
  },
  {
    id: 'l7', week: 4, day: 1, topic: 'References vs pointers',
    ...video('Caleb Curry', 'KHZU1dnK4n0', 57, 573, 573),
    whyThisVideo: 'Pass by value, by reference and by pointer side by side in one short video, which is the comparison interviewers ask about.',
    quiz: [
      { id: 'q7a', question: 'Which is true about a C++ reference?', options: ['It can be null', 'It can be re-pointed later', 'It must be bound when created', 'It needs * to read'], answer: 2, explain: 'A reference must be initialised and always refers to the same object.' },
    ],
  },
  {
    id: 'l8', week: 4, day: 2, topic: 'Dynamic memory',
    ...video('CodeBeauty', 'kiUGf_Z08RQ', 3413, 4226, 9194),
    whyThisVideo: 'Same course as your pointers lesson, so the teacher and diagrams carry over. This chapter creates and resizes arrays at runtime with new and delete[].',
    quiz: [
      { id: 'q8a', question: 'Memory from new int[10] should be released with:', options: ['delete p;', 'delete[] p;', 'free(p);', 'Nothing, it is automatic'], answer: 1, explain: 'Arrays allocated with new[] are released with delete[].' },
    ],
  },
  {
    id: 'l9', week: 5, day: 1, topic: 'Classes & objects',
    ...video('Neso Academy', '8f3dslwjcvQ', 94, 1097, 1097),
    whyThisVideo: 'OOP is your second gap. This lecture defines a class, creates objects and accesses members, slowly and with a diagram for each step.',
    quiz: [
      { id: 'q9a', question: 'By default, members of a class are:', options: ['public', 'private', 'protected', 'static'], answer: 1, explain: 'class members are private unless you say otherwise; struct members are public.' },
    ],
  },
  {
    id: 'l10', week: 5, day: 2, topic: 'Constructors & destructors',
    ...video('Apna College', 'mlIUKyZIUUU', 1750, 2468, 7462),
    whyThisVideo: 'The "Constructor" chapter of a 2-hour OOP one-shot. The same video covers destructors at 69:07 if you want 5 more minutes.',
    quiz: [
      { id: 'q10a', question: 'When does a destructor run for a local object?', options: ['When it is declared', 'When it goes out of scope', 'Only when you call it', 'Never'], answer: 1, explain: 'A local object is destroyed when its scope ends.' },
    ],
  },
  {
    id: 'l11', week: 6, day: 1, topic: 'Inheritance & polymorphism',
    ...video('Apna College', 'mlIUKyZIUUU', 5710, 6505, 7462),
    whyThisVideo: 'Same teacher as your constructors lesson. Polymorphism, function overriding and virtual functions in one 13-minute stretch.',
    quiz: [
      { id: 'q11a', question: 'Which keyword lets a derived class override a base method at runtime?', options: ['static', 'virtual', 'const', 'inline'], answer: 1, explain: 'virtual enables dynamic dispatch through a base pointer or reference.' },
    ],
  },
  {
    id: 'l12', week: 6, day: 2, topic: 'STL vectors & maps',
    ...video('The Cherno', 'KiB0vRi2wlc', 220, 1271, 1800),
    whyThisVideo: 'You met std::vector in the dynamic memory lesson. This covers std::map in practice: why to use it, the [] operator, .at(), checking keys and iterating.',
    quiz: [
      { id: 'q12a', question: 'Which container stores key-value pairs sorted by key?', options: ['std::vector', 'std::map', 'std::array', 'std::queue'], answer: 1, explain: 'std::map keeps its keys in sorted order.' },
    ],
  },
]

// Inserted after the pointers lesson when the learner gets a pointers question wrong.
export const remedialLesson: Lesson = {
  id: 'l6r', week: 3, day: 2, topic: 'Catch-up: pointers in Bangla',
  ...video('Anisul Islam', '_VcY_H-5-O4', 0, 248, 248),
  whyThisVideo: 'You missed a pointers question, so we added a short Bangla explanation of what a pointer is before you move on.',
  quiz: [], remedial: true,
}
export const remedialAfterLessonId = 'l6'
export const remedialMessage = 'Pointers need a bit more time — we added a 4-min catch-up video in Bangla.'

// Demo starting state for the course player: lessons 1-5 complete, lesson 6 current.
export const demoCompletedIds = ['l1', 'l2', 'l3', 'l4', 'l5']
export const demoCurrentId = 'l6'

export const onboarding = {
  userOpening: 'I want to learn C++',
  botIntro: 'Great choice. Five quick questions so I can match the course to you. Two are about your goal, three check what you already know.',
  questions: [
    { id: 'o1', kind: 'goal', question: 'What are you learning C++ for?', options: ['An internship or job', 'University exams', 'Competitive programming', 'Just curious'], pick: 0 },
    { id: 'o2', kind: 'goal', question: 'How much time do you have?', options: ['30 min a day, no deadline', '1 hour a day, 6 weeks', '2 hours a day, 3 weeks', 'Weekends only'], pick: 1 },
    { id: 'o3', kind: 'skill', question: 'What does this print?', code: 'for (int i = 1; i <= 3; i++)\n  std::cout << i * 2 << " ";', options: ['1 2 3', '2 4 6', '0 2 4', '2 4 6 8'], pick: 1, answer: 1 },
    { id: 'o4', kind: 'skill', question: 'In int* p = &x; what does p store?', options: ['The value of x', 'The address of x', 'A copy of x', 'The type of x'], pick: 0, answer: 1 },
    { id: 'o5', kind: 'skill', question: 'What does a constructor do?', options: ['Deletes an object', 'Initialises a new object', 'Copies a file', 'Compiles the class'], pick: 2, answer: 1 },
  ],
  profile: {
    level: 'Advanced Beginner',
    goal: 'Internship-ready C++',
    gaps: ['Pointers', 'OOP (classes, constructors)'],
    strengths: ['Loops and basic syntax'],
    plan: '12 lessons over 6 weeks, 1 hour a day',
  },
}

export const pipeline = [
  { id: 'gaps', label: 'Mapping skill gaps', counterLabel: 'gaps found', counterTo: 2 },
  { id: 'search', label: 'Searching YouTube videos', counterLabel: 'videos', counterTo: 1240 },
  { id: 'score', label: 'Scoring quality: views, likes, captions, recency', counterLabel: 'scored', counterTo: 1240 },
  { id: 'transcripts', label: 'Reading transcripts', counterLabel: 'transcripts', counterTo: 86 },
  { id: 'minutes', label: 'Picking the exact minutes you need', counterLabel: 'segments', counterTo: 12 },
  { id: 'sequence', label: 'Sequencing 12 lessons across 9 channels', counterLabel: 'channels', counterTo: 9 },
  { id: 'quizzes', label: 'Building quizzes', counterLabel: 'questions', counterTo: 13 },
]

export const dashboard = {
  weeklyMinutes: [55, 62, 48, 0, 0, 0], // average minutes a day per week; current is week 3
  currentWeek: 3,
  skills: [
    { name: 'Basics', value: 86 },
    { name: 'Pointers', value: 41 },
    { name: 'OOP', value: 22 },
    { name: 'STL', value: 10 },
    { name: 'Problem Solving', value: 58 },
  ],
}

export const exam = {
  passMark: 70,
  score: 84,
  durationMinutes: 45,
  mcq: [
    { id: 'e1', question: 'What does int* p = nullptr; mean?', options: ['p points to address 0 and is safe to read', 'p points to nothing yet', 'p stores the integer 0', 'It does not compile'], answer: 1, explain: 'nullptr means the pointer does not point to any object.' },
    { id: 'e2', question: 'What is printed?', code: 'int a = 5;\nint& r = a;\nr++;\nstd::cout << a;', options: ['5', '6', 'An address', 'Compile error'], answer: 1, explain: 'r is another name for a, so r++ makes a equal 6.' },
    { id: 'e3', question: 'Which call adds 7 to the end of std::vector<int> v?', options: ['v.add(7)', 'v.push_back(7)', 'v.insert(7)', 'v[v.size()] = 7'], answer: 1, explain: 'push_back appends an element.' },
    { id: 'e4', question: 'A class with a pure virtual function is:', options: ['Final', 'Abstract', 'Static', 'A template'], answer: 1, explain: 'A pure virtual function makes the class abstract.' },
    { id: 'e5', question: 'What does this print?', code: 'std::map<std::string,int> m;\nm["b"] = 2; m["a"] = 1;\nfor (auto& [k, v] : m) std::cout << k;', options: ['ba', 'ab', '21', '12'], answer: 1, explain: 'std::map iterates keys in sorted order: a, then b.' },
  ] as MCQ[],
  shortAnswer: {
    id: 's1',
    question: 'In two or three sentences, explain the difference between a pointer and a reference.',
    demoAnswer: 'A pointer stores an address and can be changed to point somewhere else or be null. A reference is another name for an existing variable, must be set when it is created and cannot be re-bound.',
  },
  coding: {
    id: 'c1',
    question: 'Write a function int sumArray(const int* arr, int n) that returns the sum of the first n elements.',
    demoAnswer: 'int sumArray(const int* arr, int n) {\n  int total = 0;\n  for (int i = 0; i < n; i++) {\n    total += arr[i];\n  }\n  return total;\n}',
  },
  gradingSteps: ['Checking multiple choice', 'Reading your short answer', 'Running your code against 6 test cases', 'Scoring with the rubric'],
  sections: [
    { name: 'Multiple choice', score: 4, max: 5 },
    { name: 'Short answer', score: 8, max: 10 },
    { name: 'Coding task', score: 13, max: 15 },
  ],
  rubric: [
    { label: 'Correctness', note: 'All 6 test cases pass, including n = 0.', good: true },
    { label: 'Pointer understanding', note: 'Correctly explains that a pointer can be null and re-pointed.', good: true },
    { label: 'Precision', note: 'Short answer does not mention that a reference cannot be null.', good: false },
    { label: 'Code style', note: 'Clear names and a const pointer. Consider size_t for n.', good: true },
  ],
}

export const certificate = {
  id: 'SHK-2026-C0471',
  issued: '4 December 2026',
  skills: ['Pointers & references', 'Dynamic memory', 'Classes, constructors & destructors', 'Inheritance & polymorphism', 'STL vector & map'],
  hours: 14,
  note: 'Certificate of completion. Not an accredited qualification.',
}

// Landing page facts. Every figure is sourced; links are shown on the page.
export type Fact = { value: string; label: string; source: string; url: string }

export const stats: Fact[] = [
  {
    value: '13.5%',
    label: 'of university graduates in Bangladesh are unemployed',
    source: 'BBS Labour Force Survey 2024, reported by CPD',
    url: 'https://cpd.org.bd/employment-growth-remains-stalled-as-opportunities-fail-to-expand/',
  },
  {
    value: '3.13%',
    label: 'of learners finished the free online courses they joined',
    source: 'HarvardX and MITx on edX, 2017–18 (Science, 2019)',
    url: 'https://doi.org/10.1126/science.aav7958',
  },
  {
    value: '49.8M',
    label: 'people in Bangladesh already use YouTube',
    source: 'Google ad reach, late 2025 (DataReportal)',
    url: 'https://datareportal.com/reports/digital-2026-bangladesh',
  },
]

export const sdg = {
  target: '4.4',
  indicator: '4.4.1',
  title: 'Relevant skills for decent work',
  facts: [
    { value: '885,000', label: 'unemployed graduates in Bangladesh (BBS LFS 2024)', url: 'https://cpd.org.bd/employment-growth-remains-stalled-as-opportunities-fail-to-expand/' },
    { value: '52%', label: 'of online course registrants never open the course (HarvardX and MITx)', url: 'https://doi.org/10.1126/science.aav7958' },
    { value: '82.8M', label: 'internet users in Bangladesh, October 2025 (DataReportal)', url: 'https://datareportal.com/reports/digital-2026-bangladesh' },
  ] as { value: string; label: string; url: string }[],
}

export const pricing = [
  { id: 'free', name: 'Free', who: 'For every learner', price: 'BDT 0', per: 'forever', features: ['Personalised courses from YouTube', 'Quizzes after every lesson', 'Final exam', 'Certificate of completion'], cta: 'Start learning' },
  { id: 'pro', name: 'Pro', who: 'For serious learners', price: 'BDT 199', per: 'per month, planned', features: ['Unlimited courses', 'AI tutor on every lesson', 'Verified certificate', 'Priority course builds'], cta: 'Coming soon' },
  { id: 'campus', name: 'Campus licence', who: 'Universities and training centres', price: 'BDT 300', per: 'per student per year, planned', features: ['Cohort dashboards', 'Courses mapped to your syllabus', 'Exam reports per batch', 'Admin and teacher seats'], cta: 'Talk to us' },
  { id: 'employer', name: 'Employer verification', who: 'Companies hiring graduates', price: 'BDT 4,999', per: 'per month, planned', features: ['Verify any Sekho certificate', 'See skills and exam breakdown', 'Find candidates by skill', 'Bulk verification'], cta: 'Talk to us' },
]

export const contactUrl = 'https://github.com/bhittu21/Sekho'
