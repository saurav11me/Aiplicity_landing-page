export const EDUVERB_LIVE_SITE_URL = 'https://www.eduverb.in';

export type EduPathwayId =
  | 'young-innovators'
  | 'programming-cs'
  | 'software-web'
  | 'ai-data-science'
  | 'agentic-ai';

export interface EduProgrammeItem {
  id: string;
  name: string;
  sessions: number;
  provisional?: boolean;
  pathwayId: EduPathwayId;
  pathwayName: string;
  focus: string;
  githubIncluded: boolean;
}

export interface EduPathwayItem {
  id: EduPathwayId;
  name: string;
  tag: string;
  ageHint: string;
  summary: string;
  programmes: string[];
  accent: string;
  surface: string;
}

export const EDUVERB_PATHWAYS: EduPathwayItem[] = [
  {
    id: 'young-innovators',
    name: 'Young Innovators',
    tag: 'Visual Logic & Mobile Apps',
    ageHint: 'Beginners · Block & App Building',
    summary: 'Scratch aur mobile app creation se coding foundation aur creative logic build karna.',
    programmes: ['Scratch Programming (20)', 'MIT App Inventor (20 Proposed)'],
    accent: '#059669',
    surface: 'border-[#CFEFE4] bg-[radial-gradient(circle_at_15%_15%,#ECFDF5_0%,#F6FFFA_60%,#FFFFFF_100%)]',
  },
  {
    id: 'programming-cs',
    name: 'Programming & Computer Science',
    tag: 'Core Languages & Problem Solving',
    ageHint: 'Foundations to Competitive Logic',
    summary: 'Python, Java, C++ aur Data Structures & Algorithms ke saath strong programming base banana.',
    programmes: [
      'Python Programming (40)',
      'Java Programming (60)',
      'C++ Programming (60)',
      'Data Structures & Algorithms (20)',
    ],
    accent: '#0066FF',
    surface: 'border-[#DCE5FA] bg-[radial-gradient(circle_at_15%_15%,#EEF5FF_0%,#F6F9FF_60%,#FFFFFF_100%)]',
  },
  {
    id: 'software-web',
    name: 'Software & Web Engineering',
    tag: 'Frontend to Full-Stack Apps',
    ageHint: 'Web Builders & Teen Developers',
    summary: 'HTML/CSS, JavaScript, MERN Stack aur Java Backend se complete interactive applications banana.',
    programmes: [
      'HTML & CSS (18)',
      'JavaScript (32)',
      'MERN Stack Development (120)',
      'Java Backend Development (30 Proposed)',
    ],
    accent: '#6D28D9',
    surface: 'border-[#E6DCFF] bg-[radial-gradient(circle_at_15%_15%,#F4F0FF_0%,#F9F6FF_60%,#FFFFFF_100%)]',
  },
  {
    id: 'ai-data-science',
    name: 'AI & Data Science',
    tag: 'Applied Machine Learning & Data',
    ageHint: 'Python Learners & Young Analysts',
    summary: 'Python-based artificial intelligence fundamentals aur structured data analysis concepts seekhna.',
    programmes: [
      'Artificial Intelligence with Python (30 Proposed)',
      'Data Science (30 Proposed)',
    ],
    accent: '#0284C7',
    surface: 'border-[#BAE6FD] bg-[radial-gradient(circle_at_15%_15%,#E0F2FE_0%,#F2FAFF_60%,#FFFFFF_100%)]',
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI & Automation',
    tag: 'AI Agents & Workflows',
    ageHint: 'Modern AI Engineering',
    summary: 'AI agents aur supervised automation workflows design karke practical problem-solving project build karna.',
    programmes: ['AI Agent Development (30)'],
    accent: '#D97706',
    surface: 'border-[#FDEAD7] bg-[radial-gradient(circle_at_15%_15%,#FFF7ED_0%,#FFFAF3_60%,#FFFFFF_100%)]',
  },
];

export const EDUVERB_PROGRAMMES: EduProgrammeItem[] = [
  {
    id: 'scratch',
    name: 'Scratch Programming',
    sessions: 20,
    pathwayId: 'young-innovators',
    pathwayName: 'Young Innovators',
    focus: 'Visual logic blocks, interactive stories, animations & beginner games.',
    githubIncluded: false,
  },
  {
    id: 'mit-app-inventor',
    name: 'MIT App Inventor',
    sessions: 20,
    provisional: true,
    pathwayId: 'young-innovators',
    pathwayName: 'Young Innovators',
    focus: 'Visual mobile app creation, UI events & Android prototype flows.',
    githubIncluded: false,
  },
  {
    id: 'python',
    name: 'Python Programming',
    sessions: 40,
    pathwayId: 'programming-cs',
    pathwayName: 'Programming & Computer Science',
    focus: 'Syntax mastery, functions, data collections, problem-solving & CLI/app projects.',
    githubIncluded: true,
  },
  {
    id: 'java',
    name: 'Java Programming',
    sessions: 60,
    pathwayId: 'programming-cs',
    pathwayName: 'Programming & Computer Science',
    focus: 'Object-oriented programming, clean architecture & modular coding projects.',
    githubIncluded: true,
  },
  {
    id: 'cpp',
    name: 'C++ Programming',
    sessions: 60,
    pathwayId: 'programming-cs',
    pathwayName: 'Programming & Computer Science',
    focus: 'Memory concepts, fast execution logic, OOP & competitive foundations.',
    githubIncluded: true,
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    sessions: 20,
    pathwayId: 'programming-cs',
    pathwayName: 'Programming & Computer Science',
    focus: 'Arrays, trees, recursion, sorting & structured algorithmic problem breakdown.',
    githubIncluded: true,
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    sessions: 18,
    pathwayId: 'software-web',
    pathwayName: 'Software & Web Engineering',
    focus: 'Semantic webpage structure, responsive flexbox/grid layouts & portfolio styling.',
    githubIncluded: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    sessions: 32,
    pathwayId: 'software-web',
    pathwayName: 'Software & Web Engineering',
    focus: 'DOM manipulation, async APIs, interactive web logic & browser projects.',
    githubIncluded: true,
  },
  {
    id: 'mern',
    name: 'MERN Stack Development',
    sessions: 120,
    pathwayId: 'software-web',
    pathwayName: 'Software & Web Engineering',
    focus: 'MongoDB, Express, React & Node.js end-to-end full-stack engineering.',
    githubIncluded: true,
  },
  {
    id: 'java-backend',
    name: 'Java Backend Development',
    sessions: 30,
    provisional: true,
    pathwayId: 'software-web',
    pathwayName: 'Software & Web Engineering',
    focus: 'Server-side APIs, structured backend logic & database persistence.',
    githubIncluded: true,
  },
  {
    id: 'ai-python',
    name: 'Artificial Intelligence with Python',
    sessions: 30,
    provisional: true,
    pathwayId: 'ai-data-science',
    pathwayName: 'AI & Data Science',
    focus: 'Python AI foundations, model workflows & guided intelligent prototypes.',
    githubIncluded: true,
  },
  {
    id: 'data-science',
    name: 'Data Science',
    sessions: 30,
    provisional: true,
    pathwayId: 'ai-data-science',
    pathwayName: 'AI & Data Science',
    focus: 'Data cleaning, analysis, visual insights & practical Python notebooks.',
    githubIncluded: true,
  },
  {
    id: 'ai-agent-dev',
    name: 'AI Agent Development',
    sessions: 30,
    pathwayId: 'agentic-ai',
    pathwayName: 'Agentic AI & Automation',
    focus: 'Tool-using AI agents, prompt reasoning & supervised automation workflows.',
    githubIncluded: true,
  },
];

export const EDUVERB_METHOD_STAGES = [
  {
    step: '01',
    shortTitle: 'Think',
    title: 'Think — Understand the Problem First',
    subtitle: 'Logical Breakdown Before Typing',
    detail:
      'Before opening the code editor, the mentor guides the learner to break down what needs to happen, edge cases, and real inputs/outputs.',
    highlights: [
      'Clarify goal in plain words before syntax',
      'Spot constraints, patterns & edge cases',
      'Builds independent reasoning skills for every future project',
    ],
  },
  {
    step: '02',
    shortTitle: 'Design',
    title: 'Design — Plan Architecture & Logic Flow',
    subtitle: 'Structure · Steps · Components',
    detail:
      'Learners sketch simple components, screens, functions, or data flow so coding becomes calm step-by-step execution instead of guesswork.',
    highlights: [
      'Map screens, variables, or workflow states',
      'Choose the right pathway tools (Scratch, Python, Web, AI)',
      'Create a clean build checklist for the session',
    ],
  },
  {
    step: '03',
    shortTitle: 'Code',
    title: 'Code — Guided Live 1:1 Implementation',
    subtitle: 'Interactive Mentor Feedback',
    detail:
      'In a private live 1:1 session, the student writes every block or line themselves while their dedicated mentor adapts pacing to their comfort level.',
    highlights: [
      'Private 1:1 mentorship tailored to learner speed',
      'Student drives the keyboard—no passive video watching',
      'PDF study notes, homework & assignments included',
    ],
  },
  {
    step: '04',
    shortTitle: 'Debug',
    title: 'Debug — Inspect Errors & Fix Confidently',
    subtitle: 'Root-Cause Thinking',
    detail:
      'Instead of giving away answers, mentors teach kids how to read error messages, test small cases, and trace why a bug appeared.',
    highlights: [
      'Learn how to read warnings and compiler/console errors',
      'Verify outputs step by step across scenarios',
      'Turns mistakes into lasting confidence',
    ],
  },
  {
    step: '05',
    shortTitle: 'Build',
    title: 'Build — Ship Real Projects & Portfolio',
    subtitle: 'GitHub Repo · Certificate · PTM',
    detail:
      'Every module culminates in a working hands-on project, versioned inside a GitHub repository (for applicable programmes), backed by 10-session parent–teacher reviews.',
    highlights: [
      'GitHub repository included for applicable programmes',
      'EduVerb certificate upon fulfilling programme requirements',
      'Parent–teacher progress meeting every 10 completed sessions',
    ],
  },
];

export const EDUVERB_INCLUSIONS = [
  {
    title: 'Private 1:1 mentorship',
    detail: 'Focused personal attention matched to the learner’s pace, curiosity, and school schedule.',
  },
  {
    title: 'Hands-on coding & projects',
    detail: 'Learn by designing, writing, debugging, and shipping practical working builds every module.',
  },
  {
    title: 'PDF notes, homework & assignments',
    detail: 'Structured revision sheets and practice tasks to reinforce concepts between live sessions.',
  },
  {
    title: 'GitHub repository (applicable tracks)',
    detail: 'Real code hosting and version history across text-based programming, web & AI programmes.',
  },
  {
    title: 'EduVerb completion certificate',
    detail: 'Issued after meeting the programme’s attendance, homework & project completion requirements.',
  },
  {
    title: 'Parent–teacher meeting every 10 sessions',
    detail: 'Regular parent check-ins after every 10 completed sessions reviewing logic growth & milestones.',
  },
  {
    title: 'Flexible mentor scheduling',
    detail: 'Coordinate recurring or adjusted session timings based on mentor and student availability.',
  },
  {
    title: 'Future learning guidance',
    detail: 'Actionable advice on progressing across coding, computer science, web, AI or automation pathways.',
  },
];

export const EDUVERB_SHOWCASE_PROJECTS: {
  name: string;
  category: string;
  detail: string;
}[] = [
  {
    name: 'StudySpace',
    category: 'Learning & Productivity',
    detail: 'Organized study workspace interface built to demonstrate structured task & topic workflows.',
  },
  {
    name: 'Vendigo LA',
    category: 'Web Experience',
    detail: 'Clean multi-section product storefront showcase demonstrating responsive UI layout & state.',
  },
  {
    name: 'FoodFusion',
    category: 'Interactive Discovery',
    detail: 'Recipe and food exploration app prototype showcasing filtering, cards & visual hierarchy.',
  },
  {
    name: 'NIKIT Finance & Lending',
    category: 'FinTech Workflow',
    detail: 'Structured financial landing & calculation experience demonstrating clarity & validation.',
  },
  {
    name: 'IBPS PO Preparation Tracker',
    category: 'Exam Prep Utility',
    detail: 'Syllabus and practice progress tracker illustrating structured milestone management.',
  },
  {
    name: 'NABARD Study Planner',
    category: 'Topic Scheduler',
    detail: 'Subject planner application showing topic status tracking and revision scheduling.',
  },
  {
    name: 'Saffron Compass',
    category: 'Navigation & Curation',
    detail: 'Curated directory & discovery concept highlighting structured categorization and UX polish.',
  },
  {
    name: 'RideEasy',
    category: 'Mobility Prototype',
    detail: 'Ride planning and route flow prototype demonstrating state management & clean components.',
  },
];

export const EDUVERB_PATHWAY_QUESTIONS = [
  {
    id: 'age',
    question: '1. Learner age & schooling stage?',
    options: [
      { label: 'Ages 6–10 (Primary · Visual Start)', score: 'young-innovators' as EduPathwayId },
      { label: 'Ages 11–13 (Middle School · Logic & Web)', score: 'programming-cs' as EduPathwayId },
      { label: 'Ages 14–17+ (High School · CS / Web / AI)', score: 'software-web' as EduPathwayId },
    ],
  },
  {
    id: 'experience',
    question: '2. Prior coding experience?',
    options: [
      { label: 'Complete beginner — never coded before', score: 'young-innovators' as EduPathwayId },
      { label: 'Knows basics / Scratch, wants Python or Java', score: 'programming-cs' as EduPathwayId },
      { label: 'Comfortable in code — ready for Full-Stack or AI', score: 'ai-data-science' as EduPathwayId },
    ],
  },
  {
    id: 'interest',
    question: '3. What excites the learner most?',
    options: [
      { label: 'Games, animations & mobile apps (Scratch / App Inventor)', score: 'young-innovators' as EduPathwayId },
      { label: 'Websites & full-stack apps (HTML/CSS/JS/MERN)', score: 'software-web' as EduPathwayId },
      { label: 'AI bots, data science & automation workflows', score: 'agentic-ai' as EduPathwayId },
    ],
  },
  {
    id: 'goal',
    question: '4. Main 6–12 month learning goal?',
    options: [
      { label: 'Strong logical thinking & computer confidence', score: 'programming-cs' as EduPathwayId },
      { label: 'Live hosted portfolio & GitHub coding projects', score: 'software-web' as EduPathwayId },
      { label: 'AI Python models, data notebooks & AI agents', score: 'ai-data-science' as EduPathwayId },
    ],
  },
  {
    id: 'cadence',
    question: '5. Weekly live mentorship pace?',
    options: [
      { label: 'Gentle foundation pace (1–2 sessions / week)', score: 'young-innovators' as EduPathwayId },
      { label: 'Structured core CS / Web build (2–3 sessions / week)', score: 'programming-cs' as EduPathwayId },
      { label: 'Guided AI agent & automation project track', score: 'agentic-ai' as EduPathwayId },
    ],
  },
];

export const EDUVERB_FAQS = [
  {
    question: 'How do EduVerb 1:1 coding classes work for kids?',
    answer:
      'Every student learns inside a live private 1:1 session tailored to their logical pace and age. Mentors teach using our 5-step method (Think → Design → Code → Debug → Build), paired with PDF study materials, homework, assignments, and flexible scheduling based on mentor availability.',
  },
  {
    question: 'What does “Proposed” mean next to some of the 13 programmes?',
    answer:
      'Currently MIT App Inventor (20 proposed), Java Backend Development (30 proposed), Artificial Intelligence with Python (30 proposed), and Data Science (30 proposed) carry provisional session plans confirmed cleanly during parent counselling before enrolment.',
  },
  {
    question: 'Are the 8 showcase projects built by students?',
    answer:
      'No—to keep communication transparent, the 8 showcase projects (StudySpace, Vendigo LA, FoodFusion, NIKIT Finance & Lending, IBPS PO Preparation Tracker, NABARD Study Planner, Saffron Compass, and RideEasy) are founder and team showcase builds illustrating real project architecture rather than verified student submissions.',
  },
  {
    question: 'How do fees and the 10% first-month scholarship enquiry work?',
    answer:
      'Fees are not published as fixed flat numbers because session plans vary across the 13 programmes and pathways. After your free WhatsApp assessment/demo class, our team confirms the recommended learning plan and fee structure. A 10% scholarship enquiry on the first monthly learning payment is available subject to pre-enrolment confirmation.',
  },
  {
    question: 'How do parents stay updated on student progress?',
    answer:
      'Parents join a dedicated parent–teacher progress meeting after every 10 completed sessions, reviewing completed assignments, logical debugging progress, GitHub project repositories (for applicable programmes), certificate eligibility, and future learning guidance.',
  },
];

