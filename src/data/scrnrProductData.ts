export interface ScrnrFeatureModule {
  id: string;
  number: string;
  category:
    | 'Authoring & AI'
    | 'Technical & Comm'
    | 'Campus & TPO'
    | 'Proctoring & Reports'
    | 'Org & SSO/ATS';
  title: string;
  headline: string;
  bullets: string[];
  note: string;
}

export interface ScrnrLifecycleStage {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  highlights: string[];
}

export interface ScrnrFaqItem {
  question: string;
  answer: string;
}

export interface ScrnrCodeLangSample {
  id: 'python' | 'java' | 'javascript' | 'cpp' | 'c';
  label: string;
  starterCode: string;
  runtime: string;
  sampleStatus: string;
  hiddenCasesPassed: string;
}

export const SCRNR_QUESTION_TYPES: string[] = [
  'Single-Choice MCQ',
  'Multiple-Select',
  'True / False',
  'Numeric',
  'Short Text',
  'Long Text',
  'Image-Based MCQ',
  'Situational Judgment',
  'Coding',
  'SQL Query',
  'Listening (Audio)',
  'Reading Comprehension',
  'Writing Response',
  'Speaking (Audio)',
  'Read-Aloud',
];

export const SCRNR_LIFECYCLE_STAGES: ScrnrLifecycleStage[] = [
  {
    step: '01',
    title: 'Author & Structure Tests',
    subtitle: 'Sections, Timers & Pre-Publish Checks',
    detail:
      'Set title, instructions, duration, and passing score across ordered sections like Aptitude, Coding, SQL, and Communication. Mix manual selection and automated pool picking with draft, version control, candidate sample preview, and pre-publish pool checks.',
    highlights: ['Multi-Section Timers & Cutoffs', 'Manual + Pool Pick Mixing', 'Draft, Duplicate & Versioning'],
  },
  {
    step: '02',
    title: 'Organize Question Bank & AI Studio',
    subtitle: '15 Question Types & Grouped Sets',
    detail:
      'Structure questions inside nested folders and subfolders with bulk imports, images in stems/options, and shared scenario Question Sets. Generate and refine new questions by topic, skill, or role inside AI Studio before saving straight to folders.',
    highlights: ['15 Supported Question Types', 'Shared Organization Folders', 'AI Studio Prompt & Refine'],
  },
  {
    step: '03',
    title: 'Run Coding, SQL & Communication Labs',
    subtitle: 'Browser IDEs & Multimodal Prompts',
    detail:
      'Evaluate practical execution with Java, Python, JavaScript, C++, and C coding tests (sample + hidden test cases), browser SQL schema execution compared against expected outputs, and Listening, Reading, Writing, Speaking & Read-Aloud evaluations.',
    highlights: ['5 Coding Runners + Custom Input', 'Dataset Schema SQL Runner', 'Rubric & Audio Transcription Flow'],
  },
  {
    step: '04',
    title: 'Assign Invitations & Campus Drives',
    subtitle: 'TPO & HOD Multi-Department Control',
    detail:
      'Send unique time-windowed test links with delivery tracking and resend/regenerate controls—or assign directly to partner colleges. TPOs upload single or mixed Excel/CSV rosters, review HOD department tests, and delegate campus drives cleanly.',
    highlights: ['Mixed Branch/Year CSV Preview', 'HOD Draft -> TPO Approval Flow', 'Unique Delivery & Resend Logs'],
  },
  {
    step: '05',
    title: 'Proctored Candidate Exam Flow',
    subtitle: 'Checks, Autosave & Resume Recovery',
    detail:
      'Candidates complete device, camera, microphone, and fullscreen checks before timed sections begin. Navigable question palettes support review flags and answer autosave—paired with reconnect attempt resume and live proctoring flags.',
    highlights: ['Palette, Review Flags & Autosave', 'Camera, Face, Tab & Fullscreen Events', 'Policy-Based Auto-Submit Threshold'],
  },
  {
    step: '06',
    title: 'Scorecards, Grading & Enterprise SSO',
    subtitle: 'Reports, Exports & ATS Integrations',
    detail:
      'Inspect overall, section-wise, and question-wise marks separately from integrity timelines. Review submitted code, SQL queries, and manual rubric notes—plus CSV exports, PDF scorecards, Google Workspace / SAML SSO, and ATS webhooks.',
    highlights: ['CSV Export & PDF Scorecards', 'Manual Reviewer Marks & Notes', 'Google / SAML SSO & ATS Webhooks'],
  },
];

export const SCRNR_FEATURE_MODULES: ScrnrFeatureModule[] = [
  {
    id: 'test-builder',
    number: '01',
    category: 'Authoring & AI',
    title: 'Test Setup, Sections & Publishing',
    headline: 'Configure structured multi-section exams with sample paper previews',
    bullets: [
      'Set name, description, category, duration, passing score & candidate instructions',
      'Order Aptitude, Coding, SQL & Communication sections with independent timers, cutoffs & marking rules',
      'Choose manual question selection, auto-pick from pools, or hybrid mode within one section',
      'Preview candidate paper view, save drafts, clone/version & verify pool checks before publishing',
    ],
    note: 'Prevents publishing when section pools have insufficient questions.',
  },
  {
    id: 'question-bank',
    number: '02',
    category: 'Authoring & AI',
    title: 'Question Bank & 15 Question Types',
    headline: 'Nested folders, grouped Question Sets, image support & org sharing',
    bullets: [
      'Create, edit, duplicate, archive & bulk import across nested folder/subfolder hierarchies',
      'Search & filter cleanly by skill, difficulty tier & across 15 question formats',
      'Group scenario or reading passage questions inside reusable Question Sets with stem/option images',
      'Includes MCQ, Multi-Select, T/F, Numeric, Short/Long Text, Image MCQ, SJT, Coding, SQL & Communication',
    ],
    note: 'Supports sharing selected question-bank folders with partner organizations.',
  },
  {
    id: 'ai-studio',
    number: '06',
    category: 'Authoring & AI',
    title: 'AI Studio Generator & Refiner',
    headline: 'Draft and iterate assessment questions via conversational prompts',
    bullets: [
      'Generate tailored items by providing topic, skill tags, or target hiring role prompts',
      'Refine phrasing, difficulty, distractors, and grading notes directly inside chat',
      'Save vetted items straight into Question Bank folders or launch a new assessment draft',
      'Requires active AI provider configuration per organization',
    ],
    note: 'Keeps humans in full control of validation before publishing.',
  },
  {
    id: 'coding-test',
    number: '03',
    category: 'Technical & Comm',
    title: 'Browser Coding Lab (5 Languages)',
    headline: 'Java, Python, JavaScript, C++ & C evaluation with sample & hidden cases',
    bullets: [
      'Authors configure problem statements, starter templates, sample cases & hidden test suites',
      'Candidates switch languages live, test sample cases, run custom input & submit attempts',
      'Verdicts, partial test-case scoring, runtime speed & compiler diagnostics shown clearly',
      'Inspect every submission & code diff in scorecards; hidden I/O details remain protected from candidates',
    ],
    note: 'Multi-submission inspection gives hiring panels full code visibility.',
  },
  {
    id: 'sql-test',
    number: '04',
    category: 'Technical & Comm',
    title: 'Interactive SQL Schema Test',
    headline: 'Write, test & score live SQL queries directly against configured tables',
    bullets: [
      'Authors upload/configure datasets, table relationships & clean schema previews',
      'Candidates browse table schemas, write queries in the browser editor & preview live outputs',
      'Evaluator checks query results against expected tables to assign verdicts and scores',
      'Reviewers inspect exact candidate queries and output comparisons in scorecards',
    ],
    note: 'Built for Data Science, Backend, QA & BI Analyst screenings.',
  },
  {
    id: 'communication-test',
    number: '05',
    category: 'Technical & Comm',
    title: 'Multimodal Communication Evaluation',
    headline: 'Listening, Reading, Writing, Speaking & Read-Aloud in one flow',
    bullets: [
      'Listening & Reading modules test comprehension via audio prompts and passage sets',
      'Writing module captures structured written essays reviewed via clear rubric grading',
      'Speaking & Read-Aloud capture audio recordings with explicit candidate consent prompts',
      'Includes configured provider transcription pipeline plus staff manual rubric review',
    ],
    note: 'Speech transcription & AI scoring utilize configured provider settings.',
  },
  {
    id: 'invitations',
    number: '07',
    category: 'Campus & TPO',
    title: 'Invitations, Links & Drive Delegation',
    headline: 'Track delivery, resend failed links & assign assessments across colleges',
    bullets: [
      'Assign tests to individuals, bulk candidate lists, or specific college organizations',
      'Configure unique time-window links & require candidate verification pre-launch',
      'Monitor invite delivery statuses, resend failed notifications & regenerate compromised tokens',
      'Partner colleges delegate received company assessments directly to campus batches',
    ],
    note: 'Supports direct hiring and distributed campus recruitment pipelines.',
  },
  {
    id: 'tpo-hod-workspace',
    number: '08',
    category: 'Campus & TPO',
    title: 'College TPO, HOD & Mixed CSV Rosters',
    headline: 'Structured department hierarchy with pre-upload duplicate validation',
    bullets: [
      'Set up college profiles, engineering departments, batches & separate HOD logins under TPO control',
      'Single-group upload maps Department, optional Branch & Year (requires Name, Email, Roll Number)',
      'Mixed CSV/Excel/Paste uploads combine Civil Y1–Y4, Mech Y1–Y4 & CSE AI/ML or Data Science cleanly',
      'Preview invalid rows & duplicates pre-save; filter roster by dept/branch/year & inspect history',
    ],
    note: 'HODs build department tests with TPO approve/revise or direct-publish toggles.',
  },
  {
    id: 'candidate-experience',
    number: '09',
    category: 'Proctoring & Reports',
    title: 'Resilient Candidate Test Experience',
    headline: 'Guided setup, palette flags, answer autosave & reconnect resume',
    bullets: [
      'Start via email invitation link or unified student portal dashboard',
      'Complete pre-exam instruction review & required browser/hardware checks',
      'Section-timed test interface with Question Palette, Mark for Review & continuous autosave',
      'Supported network-disconnect attempt resume & post-submission candidate scorecard visibility',
    ],
    note: 'Minimizes test anxiety caused by brief connectivity drops.',
  },
  {
    id: 'proctoring',
    number: '10',
    category: 'Proctoring & Reports',
    title: 'Proctoring & Integrity Review Timeline',
    headline: 'Configurable violation escalation kept separate from candidate marks',
    bullets: [
      'Enforce camera, microphone & fullscreen lock policies per assessment configuration',
      'Logs face absence, multiple faces, mobile phone signals, audio activity, tab switches & fullscreen exits',
      'Escalates configurable warnings with policy threshold attempt auto-submit options',
      'Reviewers inspect event timelines, snapshot evidence & integrity flags separately from raw scores',
    ],
    note: 'Clean separation lets reviewers apply context rather than blind auto-rejections.',
  },
  {
    id: 'scorecards-analytics',
    number: '11',
    category: 'Proctoring & Reports',
    title: 'Scorecards, Manual Grading & Analytics',
    headline: 'Section breakdown, manual evaluator notes, CSV export & PDF reports',
    bullets: [
      'View overall score, percentage, qualification badge, section totals & question-by-question marks',
      'Inspect submitted code, test-case outputs, SQL queries, spoken audio transcripts & rubric breakdowns',
      'Authorized reviewers enter manual scores and notes for subjective questions',
      'Analyze by candidate, test, cohort, company, or college—with CSV export & PDF scorecard endpoints',
    ],
    note: 'Powers hiring shortlists and TPO batch readiness reviews.',
  },
  {
    id: 'org-integrations',
    number: '12',
    category: 'Org & SSO/ATS',
    title: 'Multi-Role Workspaces, SSO & ATS Webhooks',
    headline: 'Enterprise role separation with Google Workspace, SAML & webhook logs',
    bullets: [
      'Dedicated workspaces for Super Admin, Company Admin, Recruiter, TPO, HOD & Candidate roles',
      'Platform Super Admin approves company/college registrations & audits platform-wide activity logs',
      'Organization-level Google Workspace & SAML SSO backend routes alongside secure password reset',
      'Configure ATS webhook endpoints, run live delivery tests & inspect delivery log history',
    ],
    note: 'Includes in-app notification workflows across all roles.',
  },
];

export const SCRNR_CODING_SAMPLES: Record<ScrnrCodeLangSample['id'], ScrnrCodeLangSample> = {
  python: {
    id: 'python',
    label: 'Python 3',
    runtime: '42 ms · 14.2 MB',
    sampleStatus: '3 / 3 Sample Cases Passed',
    hiddenCasesPassed: '7 / 8 Hidden Cases Passed (Hidden I/O Masked)',
    starterCode: `def count_balanced_windows(logs: list[int], k: int) -> int:\n    prefix, seen, total = 0, {0: 1}, 0\n    for val in logs:\n        prefix += val\n        total += seen.get(prefix - k, 0)\n        seen[prefix] = seen.get(prefix, 0) + 1\n    return total`,
  },
  java: {
    id: 'java',
    label: 'Java 17',
    runtime: '68 ms · 38.4 MB',
    sampleStatus: '3 / 3 Sample Cases Passed',
    hiddenCasesPassed: '8 / 8 Hidden Cases Passed (Hidden I/O Masked)',
    starterCode: `class Solution {\n  public int countBalancedWindows(int[] logs, int k) {\n    Map<Integer, Integer> map = new HashMap<>();\n    map.put(0, 1);\n    int prefix = 0, total = 0;\n    for (int v : logs) {\n      prefix += v;\n      total += map.getOrDefault(prefix - k, 0);\n      map.put(prefix, map.getOrDefault(prefix, 0) + 1);\n    }\n    return total;\n  }\n}`,
  },
  javascript: {
    id: 'javascript',
    label: 'JavaScript (Node)',
    runtime: '51 ms · 29.1 MB',
    sampleStatus: '3 / 3 Sample Cases Passed',
    hiddenCasesPassed: '8 / 8 Hidden Cases Passed (Hidden I/O Masked)',
    starterCode: `function countBalancedWindows(logs, k) {\n  const map = new Map([[0, 1]]);\n  let prefix = 0, total = 0;\n  for (const val of logs) {\n    prefix += val;\n    total += map.get(prefix - k) || 0;\n    map.set(prefix, (map.get(prefix) || 0) + 1);\n  }\n  return total;\n}`,
  },
  cpp: {
    id: 'cpp',
    label: 'C++ 20',
    runtime: '12 ms · 8.6 MB',
    sampleStatus: '3 / 3 Sample Cases Passed',
    hiddenCasesPassed: '8 / 8 Hidden Cases Passed (Hidden I/O Masked)',
    starterCode: `int countBalancedWindows(vector<int>& logs, int k) {\n  unordered_map<int, int> seen = {{0, 1}};\n  int prefix = 0, total = 0;\n  for (int v : logs) {\n    prefix += v;\n    total += seen[prefix - k];\n    seen[prefix]++;\n  }\n  return total;\n}`,
  },
  c: {
    id: 'c',
    label: 'C (GCC)',
    runtime: '9 ms · 5.4 MB',
    sampleStatus: '3 / 3 Sample Cases Passed',
    hiddenCasesPassed: '6 / 8 Hidden Cases Passed (Partial Score)',
    starterCode: `int countBalancedWindows(int* logs, int n, int k) {\n  int total = 0;\n  for (int i = 0; i < n; i++) {\n    int sum = 0;\n    for (int j = i; j < n; j++) {\n      sum += logs[j];\n      if (sum == k) total++;\n    }\n  }\n  return total;\n}`,
  },
};

export const SCRNR_MIXED_ROSTER_ROWS = [
  { name: 'Aarav Kulkarni', email: 'aarav.k@college.edu', roll: 'CSE-AI-104', dept: 'CSE · AI/ML', year: 'Year 4', status: 'Valid' },
  { name: 'Riya Sharma', email: 'riya.s@college.edu', roll: 'CSE-DS-082', dept: 'CSE · Data Science', year: 'Year 3', status: 'Valid' },
  { name: 'Omkar Patil', email: 'omkar.p@college.edu', roll: 'MECH-219', dept: 'Mechanical', year: 'Year 2', status: 'Valid' },
  { name: 'Neha Joshi', email: 'neha.j@college.edu', roll: 'CIV-108', dept: 'Civil', year: 'Year 1', status: 'Valid' },
  { name: 'Duplicate Row', email: 'aarav.k@college.edu', roll: 'CSE-AI-104', dept: 'CSE · AI/ML', year: 'Year 4', status: 'Duplicate Skipped' },
];

export const SCRNR_PROCTORING_EVENTS = [
  { time: '10:02:14', event: 'Pre-Check Passed', detail: 'Camera, Microphone & Fullscreen Lock verified', severity: 'Info' },
  { time: '10:18:42', event: 'Tab Switch Logged', detail: 'Switched focus away from exam window (Warning 1 / 3)', severity: 'Warning' },
  { time: '10:29:05', event: 'Multiple Faces Flag', detail: 'Secondary face detected momentarily in frame · Snapshot saved', severity: 'Flagged' },
  { time: '10:44:10', event: 'Attempt Submitted cleanly', detail: 'All Coding, SQL & Communication sections autosaved', severity: 'Verified' },
];

export const SCRNR_ROLE_CARDS = [
  {
    role: 'Company Admin & Recruiters',
    badge: 'Technical & Hiring Teams',
    summary:
      'Build multi-section skills tests across coding, SQL, aptitude, and communication—invite candidates, assign college drives, review code/SQL submissions & inspect proctored scorecards.',
    tags: ['Coding & SQL IDEs', 'ATS Webhooks & SSO', 'Candidate Scorecards'],
  },
  {
    role: 'College TPO & Campus Cells',
    badge: 'Campus Placement Ops',
    summary:
      'Manage single-group or mixed Excel/CSV student uploads across branches/years with duplicate validation, review/approve HOD tests, and delegate incoming company drives cleanly.',
    tags: ['Mixed Roster Pre-Check', 'TPO Approval Queue', 'Drive Delegation'],
  },
  {
    role: 'Department HODs & Faculty',
    badge: 'Academic Departments',
    summary:
      'Create department question banks, author technical or communication tests (for TPO approval or direct publish), filter department students, and review subjective rubrics.',
    tags: ['HOD Test Authoring', 'Rubric Grading Notes', 'Batch Analytics'],
  },
  {
    role: 'Platform Super Admin & IT Security',
    badge: 'Enterprise Governance',
    summary:
      'Approve new company and college tenants, manage platform-wide organizations and users, inspect audit logs, and configure Google Workspace SSO or SAML authentication.',
    tags: ['Org Approvals', 'Google & SAML Routes', 'Audit Trail'],
  },
];

export const SCRNR_FAQS: ScrnrFaqItem[] = [
  {
    question: 'Which question formats and evaluation modes are built into Scrnr?',
    answer:
      'Scrnr supports 15 question formats: Single-choice MCQ, Multiple-select, True/False, Numeric, Short Text, Long Text, Image-based MCQ, Situational Judgment, Coding (Java, Python, JS, C++, C), SQL query against live schema, Listening, Reading Comprehension, Writing, Speaking, and Read-Aloud.',
  },
  {
    question: 'How does the Mixed CSV / Excel college roster upload work for TPOs?',
    answer:
      'TPOs can import students via Excel, CSV, or pasted spreadsheet rows containing Name, Email, and Roll Number. Mixed uploads allow combining multiple departments and academic years (e.g., Civil Year 1–4, Mechanical Year 1–4, and CSE AI/ML & Data Science branches) in one sheet while previewing invalid rows and duplicates before saving.',
  },
  {
    question: 'Do candidates see hidden coding test cases or how are partial scores handled?',
    answer:
      'While candidates test code using sample cases or custom input in the browser editor, hidden test inputs and expected outputs stay masked. Evaluation awards verdicts and partial marks based on passed cases, while reviewers inspect the full submitted code and per-case results in the scorecard.',
  },
  {
    question: 'How does proctoring handle warnings vs raw exam scores?',
    answer:
      'Proctoring monitors policy-enabled camera, microphone, fullscreen, face presence, multi-face signals, phone detection, audio activity, and tab switches with configurable warning thresholds and optional auto-submit. Integrity flags and snapshot timelines remain separate from scores so reviewers retain final judgment.',
  },
  {
    question: 'Does AI Studio or Speech transcription work out of the box?',
    answer:
      'AI Studio question drafting/chat refinement and automated speech transcription / rubric flows connect through organization-configured AI & speech providers, verified with your credentials during onboarding setup.',
  },
  {
    question: 'Does Scrnr support College SSO, ATS webhooks, and PDF/CSV scorecard exports?',
    answer:
      'Yes. Backend routes are built for organization-level Google Workspace and SAML sign-in, ATS webhook setup with live delivery testing and logs, bulk CSV exports, and individual candidate PDF scorecard generation.',
  },
];

