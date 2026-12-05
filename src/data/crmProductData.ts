export interface CrmWorkflowStage {
  step: string;
  title: string;
  subtitle: string;
  modules: string[];
  detail: string;
}

export interface CrmAudienceCard {
  role: string;
  badge: string;
  primaryValue: string;
  keyModules: string[];
}

export interface CrmFeatureModule {
  id: string;
  category: 'Admissions' | 'Students & Fees' | 'Batches & LMS' | 'Placements' | 'Team Ops';
  moduleName: string;
  headline: string;
  capabilities: string[];
  workflowNote: string;
}

export interface CrmFaqItem {
  question: string;
  answer: string;
}

export interface DemoLeadRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  education: string;
  courses: string[];
  source: 'Website' | 'Meta Ads' | 'Walk-in' | 'Referral';
  stage: 'New Enquiry' | 'Counselling Done' | 'Demo Scheduled' | 'Follow-Up' | 'Enrolled';
  counsellor: string;
  intentScore: number;
  nextFollowUp: string;
  notes: string[];
  timeline: { date: string; action: string }[];
  documents: string[];
}

export interface DemoStudentFeeRecord {
  id: string;
  name: string;
  course: string;
  batch: string;
  trainer: string;
  counsellor: string;
  education: string;
  lmsStatus: 'Active' | 'Pending Activation';
  totalFee: number;
  paidFee: number;
  discount: number;
  paymentMode: 'UPI' | 'Bank Transfer' | 'Card' | 'Cash' | 'Unpaid';
  feeStatus: 'Paid' | 'Pending' | 'Zero-Paid';
  lastReceipt: string;
}

export interface DemoPlacementOpening {
  id: string;
  company: string;
  hrContact: string;
  mouStatus: 'Active Partner' | 'Outreach' | 'Drive Scheduled';
  roleTitle: string;
  vacancies: number;
  salaryRange: string;
  workMode: 'On-Site' | 'Hybrid' | 'Remote';
  deadline: string;
  passoutYear: string;
  cutoff: string;
  skills: string[];
  rounds: string[];
  pipelineStage: 'Outreach' | 'Shortlisting' | 'Interviews' | 'Closure';
  applicationsCount: number;
}

export const CRM_WORKFLOW_STAGES: CrmWorkflowStage[] = [
  {
    step: '01',
    title: 'Enquiry Capture',
    subtitle: 'Centralized Lead Intake',
    modules: ['Lead Capture Form', 'Source Tracking', 'Intent Signals'],
    detail:
      'Collect prospective student enquiries with contact details, academic background, multiple course interests, and source attribution in one queue.',
  },
  {
    step: '02',
    title: 'Counsellor Follow-Up',
    subtitle: 'Structured Pipeline Control',
    modules: ['Kanban / Table / Card', 'Lead Drawer', 'Recycle Bin'],
    detail:
      'Assign each enquiry to a counsellor with scheduled follow-up dates, notes, interaction timeline, documents, and direct admission links.',
  },
  {
    step: '03',
    title: 'Admission & Fee Ledger',
    subtitle: 'Student Records & Receipts',
    modules: ['Student Directory', 'Fee Ledger', 'Receipts & Refunds'],
    detail:
      'Maintain enrolled student profiles paired with manual collection logging, discounts, pending due filters, receipts, and CSV exports.',
  },
  {
    step: '04',
    title: 'Batches & LMS Delivery',
    subtitle: 'Classes, Content & Doubts',
    modules: ['Batch Roster', 'Chapter Videos', 'Study Material', 'Batch Codes'],
    detail:
      'Schedule shifts and venues, assign multiple trainers, mark attendance, organize chapter video links, upload 25 MB study resources, and track doubts.',
  },
  {
    step: '05',
    title: 'Placement Coordination',
    subtitle: 'Employers to Drives',
    modules: ['Placement CRM', 'Companies & HR', 'Openings', 'Alumni Directory'],
    detail:
      'Manage hiring partner directories, recruiter assignments, openings with eligibility cutoffs, job links, and structured placement pipelines.',
  },
];

export const CRM_AUDIENCE_ROLES: CrmAudienceCard[] = [
  {
    role: 'Institute Owners & Directors',
    badge: 'Primary Decision Maker',
    primaryValue:
      'Single-pane visibility across active admissions pipelines, pending fee dues, scheduled batches, counsellor targets, and placement drives.',
    keyModules: ['Executive Dashboard', 'Target Scorecards', 'Role Matrix'],
  },
  {
    role: 'IT Training Centres & Coding Academies',
    badge: 'Strongest Fit',
    primaryValue:
      'Built around cohort-based technical training: batch-wise syllabi, chapter video libraries, doubt resolution, registration codes, and employer drives.',
    keyModules: ['Master Courses', 'Batch LMS Library', 'Placement Pipeline'],
  },
  {
    role: 'Admission Managers & Counsellors',
    badge: 'Conversion Ops',
    primaryValue:
      'Keep every enquiry moving with assigned ownership, follow-up reminders, intent signals, call notes, and Kanban/table pipeline filters.',
    keyModules: ['Admissions CRM', 'Lead Drawer', 'Follow-Up Queue'],
  },
  {
    role: 'Operations & Accounts Teams',
    badge: 'Finance & Records',
    primaryValue:
      'Track complete student records alongside paid, pending, and zero-paid filters, outstanding dues, dropout losses, discounts, and receipts.',
    keyModules: ['Student Directory', 'Fee Ledger', 'Collection Exports'],
  },
  {
    role: 'Trainers & Academic Coordinators',
    badge: 'Classroom & LMS',
    primaryValue:
      'Manage batch schedules, shifts, attendance registers, chapter-wise video links, multi-format study notes, and batch student doubts.',
    keyModules: ['Batches & Attendance', 'Video & Material Library', 'Doubts'],
  },
  {
    role: 'Placement Teams & Recruiters',
    badge: 'Employer Relations',
    primaryValue:
      'Coordinate outreach to closure with structured HR directories, opening requirements (CTC, cutoff, skills, rounds), and shareable job links.',
    keyModules: ['Placement CRM', 'HR & Company Directory', 'Openings'],
  },
  {
    role: 'HR & Admin Teams',
    badge: 'Internal Governance',
    primaryValue:
      'Manage staff rosters, punch-in/regularization approvals, leave workflows, department chat channels, roles, and institute branding.',
    keyModules: ['Staff Attendance', 'Team Chat', 'Permissions & Branding'],
  },
];

export const CRM_FEATURE_INVENTORY: CrmFeatureModule[] = [
  {
    id: 'dashboard-analytics',
    category: 'Admissions',
    moduleName: 'Dashboard & Analytics',
    headline: 'Executive workspace summary across admissions, collections, batches & team activity',
    capabilities: [
      'Unified summary cards for admissions, fee collections, batches & follow-ups',
      'Lead-source breakdown across Website, Meta, Referral & Walk-in enquiries',
      'Monthly enquiry vs enrollment trend visualizations',
      'Counsellor conversion leaderboard tracking team activity',
    ],
    workflowNote: 'Reconciles consistently across dashboard metrics and CRM pipelines.',
  },
  {
    id: 'admissions-crm',
    category: 'Admissions',
    moduleName: 'Admissions CRM',
    headline: 'Searchable multi-view enquiry pipeline with Kanban, card & table modes',
    capabilities: [
      'Filter by course, source, pipeline stage & assigned counsellor',
      'Instant switching between Table, Card & Kanban pipeline views',
      'Intent score signal indicators with bulk CSV export controls',
      'Soft-delete protection with Recycle Bin recovery options',
    ],
    workflowNote: 'Gives admissions managers structured pipeline visibility.',
  },
  {
    id: 'lead-capture-drawer',
    category: 'Admissions',
    moduleName: 'Lead Capture & Follow-Up Drawer',
    headline: 'Full prospective student context inside a dedicated action drawer',
    capabilities: [
      'Capture contact details, academic background & multiple course interests',
      'Counsellor assignment, scheduled callback date/time & score signals',
      'Chronological notes, timeline history & document uploads inside drawer',
      'Direct admission-link sharing, WhatsApp click-to-chat & conversion controls',
    ],
    workflowNote: 'Manual lead creation & follow-up controls keep every enquiry actionable.',
  },
  {
    id: 'student-management',
    category: 'Students & Fees',
    moduleName: 'Student Directory & Profiles',
    headline: 'Centralized student records linking academics, batch, trainer & fees',
    capabilities: [
      'Filter full directory by course, assigned batch, enrollment status & fee status',
      'Profile overview covering educational background, counsellor, batch & trainer',
      'Dedicated student lifecycle timeline and fee-ledger profile tabs',
      'Visibility into linked LMS activation & batch participation status',
    ],
    workflowNote: 'Organized for administrative & academic coordination.',
  },
  {
    id: 'fee-management',
    category: 'Students & Fees',
    moduleName: 'Fee Ledger, Receipts & Dues',
    headline: 'Transparent balance tracking across paid, pending & zero-paid cohorts',
    capabilities: [
      'Filter student accounts by Paid, Pending Due & Zero-Paid balances',
      'Outstanding dues and dropout-loss visibility views for finance teams',
      'Manual fee collection recording across Cash, UPI, Bank Transfer & Card modes',
      'Generate receipts, apply discounts, log refunds & export structured fee reports',
    ],
    workflowNote: 'Manual collection ledger; payment gateway automation scoped separately if required.',
  },
  {
    id: 'batches-attendance',
    category: 'Batches & LMS',
    moduleName: 'Batches & Attendance Register',
    headline: 'Coordinate shifts, venues, capacity, multiple trainers & daily attendance',
    capabilities: [
      'Configure schedule timing, shift, classroom venue, seat capacity & start/end dates',
      'Assign primary & co-trainers per cohort with complete student roster view',
      'Structured attendance register and live-session link launch ("Go Live") controls',
      'Monitor active capacity directly against enrolled student counts',
    ],
    workflowNote: 'Structured batch coordination for offline and hybrid classrooms.',
  },
  {
    id: 'master-courses',
    category: 'Batches & LMS',
    moduleName: 'Master Courses & Syllabi',
    headline: 'Standardized course catalogue linked directly to active batches',
    capabilities: [
      'Central catalog with course duration, standard tuition & syllabus outlines',
      'Clean Active vs Archived status filters for seasonal curriculum updates',
      'One-to-many connection from master course definitions to running batches',
      'Track enrollment capacity across linked courses cleanly',
    ],
    workflowNote: 'Provides single source of truth for curriculum and fee structures.',
  },
  {
    id: 'video-management',
    category: 'Batches & LMS',
    moduleName: 'Chapter Video Library',
    headline: 'Batch & chapter-wise lecture organization',
    capabilities: [
      'Organize video lectures sequentially by batch and curriculum chapter',
      'Attach external YouTube / Google Drive video URLs, duration, topics & notes link',
      'Publish visibility toggle control inside the lecture upload drawer',
      'Keeps recorded sessions cleanly indexed alongside class topics',
    ],
    workflowNote: 'Supports external video URL workflows out of the box.',
  },
  {
    id: 'study-material',
    category: 'Batches & LMS',
    moduleName: 'Study Materials & Doubt Queue',
    headline: 'Multi-format batch notes & organized student doubt management',
    capabilities: [
      'Upload documents directly or link external storage resources per batch',
      'Supports PDF, DOCX, PPTX, XLSX & CSV resources (up to 25 MB per file)',
      'Dedicated batch-filtered Student Doubt Management page for trainers',
      'Batch-wise Student Registration Codes with copy, revoke & WhatsApp-share links',
    ],
    workflowNote: 'Brings notes distribution and student batch onboarding under one roof.',
  },
  {
    id: 'placement-crm',
    category: 'Placements',
    moduleName: 'Placement Pipeline & Openings',
    headline: 'Employer outreach-to-closure tracking & detailed job specifications',
    capabilities: [
      'Placement CRM with Kanban/table views, recruiter assignment & follow-up filters',
      'Detailed opening forms: Company/HR link, vacancies, salary range & work mode',
      'Specify eligibility cutoffs, passout year, required skills, deadline & interview rounds',
      'Separate Jobs & Applications tab with View Applications & Copy Job Link controls',
    ],
    workflowNote: 'Organizes employer coordination cleanly without unverified placement promises.',
  },
  {
    id: 'companies-alumni',
    category: 'Placements',
    moduleName: 'Companies, HR Directory & Alumni',
    headline: 'Structured employer database and placement record showcase controls',
    capabilities: [
      'Company & HR Contact directory tracking partner details, MOU fields & drives',
      'Alumni showcase controls supporting search, filters, grid/table views & exports',
      'Publish verified alumni outcomes only as your placement cell confirms records',
      'Tie hiring drives directly back to partner company & HR points of contact',
    ],
    workflowNote: 'Full administrative control over verified partner and alumni records.',
  },
  {
    id: 'team-operations',
    category: 'Team Ops',
    moduleName: 'Staff Attendance, Team Chat, Targets & Roles',
    headline: 'Supporting internal team coordination, goal tracking & access control',
    capabilities: [
      'Staff directory, onboarding controls, punch-in/leave & attendance regularization views',
      'Internal Announcements, department channels, groups & direct message directory',
      'Admission & revenue target scorecards with active/expired goal filters & SLA views',
      'Role-based permission matrix with account controls & institute logo branding',
    ],
    workflowNote: 'Clean supporting governance layer behind your core academic and CRM modules.',
  },
];

export const CRM_DEMO_LEADS: DemoLeadRecord[] = [
  {
    id: 'LD-1042',
    name: 'Rohan Deshmukh',
    phone: '+91 98230 41208',
    email: 'rohan.deshmukh@example.edu',
    education: 'B.E. Computer Engineering (2025)',
    courses: ['Full-Stack Web + Cloud', 'DSA Interview Prep'],
    source: 'Website',
    stage: 'Demo Scheduled',
    counsellor: 'Sneha Kulkarni',
    intentScore: 86,
    nextFollowUp: 'Today · 4:30 PM',
    notes: [
      'Interested in weekend/morning full-stack cohort; requested syllabus & placement drive structure.',
      'Sent batch schedule PDF via admission link.',
    ],
    timeline: [
      { date: '12 Dec · 10:15 AM', action: 'Demo session scheduled for Morning Full-Stack' },
      { date: '11 Dec · 03:40 PM', action: 'First counselling call completed by Sneha' },
      { date: '11 Dec · 11:05 AM', action: 'Enquiry submitted via Website Form' },
    ],
    documents: ['Resume_Rohan_2025.pdf', 'Degree_Marksheet_Sem7.pdf'],
  },
  {
    id: 'LD-1041',
    name: 'Ananya Joshi',
    phone: '+91 97654 22190',
    email: 'ananya.j@example.in',
    education: 'B.Sc. Computer Science (2024)',
    courses: ['Data Analytics & Python'],
    source: 'Meta Ads',
    stage: 'Counselling Done',
    counsellor: 'Vikram Nair',
    intentScore: 74,
    nextFollowUp: 'Tomorrow · 11:00 AM',
    notes: ['Asked about installment fee options and live project breakdown.'],
    timeline: [
      { date: '12 Dec · 12:10 PM', action: 'Fee installment summary shared on call' },
      { date: '10 Dec · 06:20 PM', action: 'Lead captured from Meta Lead Ads' },
    ],
    documents: ['ID_Verification_Pending'],
  },
  {
    id: 'LD-1039',
    name: 'Pratiksha Shinde',
    phone: '+91 98901 78542',
    email: 'pratiksha.s@example.org',
    education: 'MCA Graduate (2025)',
    courses: ['Java Microservices + React'],
    source: 'Referral',
    stage: 'Enrolled',
    counsellor: 'Sneha Kulkarni',
    intentScore: 95,
    nextFollowUp: 'Enrolled · Batch B-04',
    notes: ['First installment logged manually via UPI reference; batch registration code issued.'],
    timeline: [
      { date: '12 Dec · 09:30 AM', action: 'Converted to Student ST-408 (Batch FSD-M04)' },
      { date: '09 Dec · 05:00 PM', action: 'Attended live demo session with trainer' },
    ],
    documents: ['Aadhaar_Verified.pdf', 'Fee_Receipt_RCP204.pdf'],
  },
  {
    id: 'LD-1036',
    name: 'Karan Malhotra',
    phone: '+91 99220 14563',
    email: 'karan.m@example.net',
    education: 'B.Tech IT (3rd Year)',
    courses: ['AI Automation & Python'],
    source: 'Walk-in',
    stage: 'Follow-Up',
    counsellor: 'Aarti Verma',
    intentScore: 68,
    nextFollowUp: '14 Dec · 12:30 PM',
    notes: ['Visited Karve Nagar center with parent; comparing evening vs weekend timings.'],
    timeline: [
      { date: '11 Dec · 04:45 PM', action: 'Center walk-in counselling logged' },
    ],
    documents: ['Enquiry_Form_Signed.pdf'],
  },
];

export const CRM_DEMO_STUDENTS: DemoStudentFeeRecord[] = [
  {
    id: 'ST-408',
    name: 'Pratiksha Shinde',
    course: 'Java Microservices + React',
    batch: 'FSD-Morning-04',
    trainer: 'Kunal Phadke',
    counsellor: 'Sneha Kulkarni',
    education: 'MCA (2025)',
    lmsStatus: 'Active',
    totalFee: 45000,
    paidFee: 45000,
    discount: 3000,
    paymentMode: 'UPI',
    feeStatus: 'Paid',
    lastReceipt: 'RCP-2026-204',
  },
  {
    id: 'ST-405',
    name: 'Siddharth Kulkarni',
    course: 'Full-Stack Web + Cloud',
    batch: 'FSD-Morning-04',
    trainer: 'Kunal Phadke',
    counsellor: 'Vikram Nair',
    education: 'B.E. CS (2024)',
    lmsStatus: 'Active',
    totalFee: 48000,
    paidFee: 30000,
    discount: 0,
    paymentMode: 'Bank Transfer',
    feeStatus: 'Pending',
    lastReceipt: 'RCP-2026-191',
  },
  {
    id: 'ST-401',
    name: 'Meera Deshpande',
    course: 'Data Analytics & Python',
    batch: 'DA-Evening-02',
    trainer: 'Pallavi Joshi',
    counsellor: 'Aarti Verma',
    education: 'B.Com + PGDM',
    lmsStatus: 'Pending Activation',
    totalFee: 36000,
    paidFee: 0,
    discount: 2000,
    paymentMode: 'Unpaid',
    feeStatus: 'Zero-Paid',
    lastReceipt: 'Pending Initial Receipt',
  },
  {
    id: 'ST-398',
    name: 'Aditya Gokhale',
    course: 'Full-Stack Web + Cloud',
    batch: 'FSD-Weekend-07',
    trainer: 'Rohan Apte',
    counsellor: 'Sneha Kulkarni',
    education: 'B.Tech ENTC',
    lmsStatus: 'Active',
    totalFee: 48000,
    paidFee: 48000,
    discount: 0,
    paymentMode: 'Card',
    feeStatus: 'Paid',
    lastReceipt: 'RCP-2026-176',
  },
];

export const CRM_DEMO_PLACEMENTS: DemoPlacementOpening[] = [
  {
    id: 'JOB-312',
    company: 'Veridian Cloud Systems',
    hrContact: 'Pooja Sawant (Lead TA)',
    mouStatus: 'Drive Scheduled',
    roleTitle: 'Associate Full-Stack Engineer',
    vacancies: 6,
    salaryRange: '₹4.5 – 6.2 LPA',
    workMode: 'Hybrid',
    deadline: '22 Dec 2026',
    passoutYear: '2024 / 2025',
    cutoff: '60%+ Aggregate',
    skills: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    rounds: ['Online Coding', 'Technical Interview', 'HR Round'],
    pipelineStage: 'Interviews',
    applicationsCount: 28,
  },
  {
    id: 'JOB-309',
    company: 'FinEdge Analytics',
    hrContact: 'Rajeshwari Nair (HRBP)',
    mouStatus: 'Active Partner',
    roleTitle: 'Junior Data Analyst',
    vacancies: 4,
    salaryRange: '₹3.8 – 5.0 LPA',
    workMode: 'On-Site',
    deadline: '28 Dec 2026',
    passoutYear: '2025',
    cutoff: 'No Active Backlogs',
    skills: ['Python', 'SQL', 'PowerBI', 'Excel'],
    rounds: ['SQL Assessment', 'Case Study', 'Panel Discussion'],
    pipelineStage: 'Shortlisting',
    applicationsCount: 19,
  },
  {
    id: 'JOB-304',
    company: 'NexGen Mobility Tech',
    hrContact: 'Saurabh Menon (Engg Hiring)',
    mouStatus: 'Outreach',
    roleTitle: 'Backend Java Developer',
    vacancies: 3,
    salaryRange: '₹5.0 – 7.0 LPA',
    workMode: 'Remote',
    deadline: '30 Dec 2026',
    passoutYear: '2023 – 2025',
    cutoff: '65%+ B.E./MCA',
    skills: ['Java', 'Spring Boot', 'MySQL', 'Docker'],
    rounds: ['Machine Test', 'System Round', 'Director Fit'],
    pipelineStage: 'Outreach',
    applicationsCount: 11,
  },
];

export const CRM_SCOPE_READINESS = [
  {
    area: 'Included Core Workflows',
    tone: 'ready' as const,
    items: [
      'Admissions Kanban/Table pipeline, follow-up drawers, source tags & Recycle Bin',
      'Student directory, batch & trainer mapping, manual fee recording, receipts & dues tracking',
      'Batches, attendance register, chapter video links, multi-format study notes (up to 25 MB) & batch codes',
      'Placement openings, company/HR directories, job share links, internal chat & role permissions',
    ],
  },
  {
    area: 'Confirmed During Onboarding & Scoping',
    tone: 'scoping' as const,
    items: [
      'Commercial pricing, seat limits, hosting setup & existing spreadsheet/CRM data migration timeline',
      'Automated WhatsApp Cloud API templates vs built-in click-to-chat workflow preference',
      'Live payment gateway webhooks (Razorpay/Stripe) if moving beyond manual fee receipt logging',
      'External video hosting DRM, biometric hardware sync, payroll rules & custom multi-branch scoping',
    ],
  },
];

export const CRM_FAQS: CrmFaqItem[] = [
  {
    question: 'How quickly can we set up our institute workspace and migrate existing student data?',
    answer:
      'Workspace provisioning, institute branding, role permissions, and master course structures are configured cleanly during onboarding. Existing enquiries and student rosters stored in Excel/CSV sheets can be imported after verifying your column schema and historical fee balances.',
  },
  {
    question: 'Can admissions counsellors, trainers, accounts staff, and placement officers have separate access?',
    answer:
      'Yes. The Role & Permission Matrix lets Super Admins assign tailored access per role—so admission counsellors manage enquiries, accounts teams view fee ledgers and receipts, trainers manage batches and LMS content, and placement teams coordinate openings.',
  },
  {
    question: 'How do students join batches and access chapter videos or study materials?',
    answer:
      'Each batch includes a dedicated Student Registration Code that coordinators can copy, share via WhatsApp link, or revoke at any time. Once onboarded into their batch, materials support PDF, DOCX, PPTX, XLSX, and CSV uploads (up to 25 MB) alongside external lecture URLs.',
  },
  {
    question: 'Does the fee ledger require an online payment gateway, or can we record manual payments?',
    answer:
      'Out of the box, accounts teams can record fee installments manually across UPI, bank transfer, card, and cash, issue receipts, track discounts/refunds, and filter Paid, Pending, or Zero-Paid students. Live gateway checkout webhooks can be scoped if required.',
  },
  {
    question: 'Are YouTube or Google Drive links supported in the Video Management library?',
    answer:
      'Yes. Inside Video Management, trainers organize lectures by batch and chapter with external video URLs, duration, study notes links, covered topics, and publish controls.',
  },
  {
    question: 'How are commercial pricing, support SLA, and optional integrations finalized?',
    answer:
      'After you book a live walkthrough using the demo form below, we review your active student count, staff seats, migration needs, and optional integrations (such as automated WhatsApp API messaging, online payment gateways, or multi-branch access) to confirm clear commercial terms.',
  },
];

