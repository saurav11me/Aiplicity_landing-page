export const YATRASATHI_LIVE_DISCOVERY_URL = 'https://yatrasathi-web.vercel.app';

export interface YatraDualComparisonRow {
  traveller: string;
  business: string;
}

export const YATRA_DUAL_PLATFORM_ROWS: YatraDualComparisonRow[] = [
  {
    traveller: 'Discover places and experiences',
    business: 'Publish and manage experiences',
  },
  {
    traveller: 'Understand timings, facilities and visit requirements',
    business: 'Set prices, dates and capacity',
  },
  {
    traveller: 'Plan outings around time and budget',
    business: 'Manage online and counter bookings',
  },
  {
    traveller: 'Book available experiences',
    business: 'Issue and validate digital tickets',
  },
  {
    traveller: 'Keep bookings and tickets together',
    business: 'Track sales, staff activity and settlements',
  },
];

export const YATRA_TRAVELLER_FEATURES: {
  title: string;
  description: string;
  tag: string;
  status?: 'Live Concept' | 'Product preview';
}[] = [
  {
    title: 'Discover your destination',
    description:
      'Browse attractions, heritage sites, temples, nature spots and activities by city.',
    tag: 'City Discovery',
    status: 'Live Concept',
  },
  {
    title: 'Know before you go',
    description:
      'See visit information, facilities, activity restrictions and available ticket options.',
    tag: 'Visit Clarity',
    status: 'Live Concept',
  },
  {
    title: 'Plan around your group',
    description:
      'Find options suited to your time, budget and family’s needs.',
    tag: 'Trip Fit',
    status: 'Product preview',
  },
  {
    title: 'Book your experience',
    description:
      'Select available dates and slots, review the price and complete your booking.',
    tag: 'Slot Checkout',
    status: 'Product preview',
  },
  {
    title: 'Keep your tickets handy',
    description:
      'Access booking details and digital entry passes in one place.',
    tag: 'Digital Pass',
    status: 'Product preview',
  },
  {
    title: 'Explore more nearby',
    description:
      'Find nearby attractions and suggested combinations for your day.',
    tag: 'Day Combinations',
    status: 'Product preview',
  },
];

export const YATRA_BUSINESS_FEATURES: {
  number: string;
  title: string;
  description: string;
  statusLabel: string;
  points: string[];
}[] = [
  {
    number: '01',
    title: 'Listing management',
    description:
      'Update experience descriptions, photos, visitor information and policies.',
    statusLabel: 'Core Workflow',
    points: [
      'Structured experience details, photos & facility notes',
      'Visitor rules, entry requirements & safety policies',
      'Central edits reflected cleanly for listed venues',
    ],
  },
  {
    number: '02',
    title: 'Slots and capacity',
    description:
      'Set date-wise availability and manage capacity across connected sales channels.',
    statusLabel: 'Core Workflow',
    points: [
      'Date-wise and time-slot capacity rules per experience',
      'Shared availability updated across online & counter sales',
      'Pause dates or cap visitor volume cleanly',
    ],
  },
  {
    number: '03',
    title: 'Online + counter bookings',
    description:
      'Keep app, website and recorded counter sales in one booking system.',
    statusLabel: 'Core Workflow',
    points: [
      'Unified booking ledger across web/app & ticket counter',
      'Avoid double-booking across walk-in and digital traffic',
      'Search bookings by reference, date, or visitor name',
    ],
  },
  {
    number: '04',
    title: 'Digital tickets and QR entry',
    description:
      'Issue tickets and let authorised staff validate entry.',
    statusLabel: 'Product preview',
    points: [
      'Digital entry pass issued cleanly per confirmed booking',
      'Gate-staff QR validation marks ticket usage in real time',
      'Attendance log per venue and entry time slot',
    ],
  },
  {
    number: '05',
    title: 'Staff permissions',
    description:
      'Give owners, managers, accountants and gate staff access suited to their work.',
    statusLabel: 'Role-Based Access',
    points: [
      'Owner & manager controls for pricing, listings & refunds',
      'Accountant scope for booking ledgers & settlement views',
      'Gate staff scoped strictly to entry validation & check-in',
    ],
  },
  {
    number: '06',
    title: 'Cancellations and refunds',
    description:
      'Track requests and refund progress against your booking policies.',
    statusLabel: 'Policy Driven',
    points: [
      'Track cancellation requests against configured policy rules',
      'Release cancelled slot capacity cleanly back to inventory',
      'Maintain transparent refund status records for staff',
    ],
  },
  {
    number: '07',
    title: 'Sales and settlement reports',
    description:
      'Understand bookings, deductions, payable balances and settlement history.',
    statusLabel: 'Financial Clarity',
    points: [
      'Breakdown of gross bookings, deductions & net payable balance',
      'Historical settlement statements per venue or timeframe',
      'Export clean operational records for accounting teams',
    ],
  },
  {
    number: '08',
    title: 'Customer communication',
    description:
      'Send booking confirmations and relevant visit updates through supported channels.',
    statusLabel: 'Planned / Channel Dep.',
    points: [
      'Automated booking confirmations & digital ticket delivery',
      'Relevant schedule, weather, or venue-entry alerts to visitors',
      'Channel scope expands as WhatsApp/SMS connectors go live',
    ],
  },
];

export const YATRA_AUDIENCE_CORE = [
  {
    title: 'Tourist attractions & heritage venues',
    detail:
      'Manage timed-slot entry tickets, visitor guidelines, counter sales and gate validation without paper registers.',
    tag: 'Primary Launch Focus',
  },
  {
    title: 'Safari parks & nature experiences',
    detail:
      'Control zone capacity, morning/afternoon slot quotas, seasonal dates and multi-counter visitor check-in.',
    tag: 'Primary Launch Focus',
  },
  {
    title: 'Adventure & activity operators',
    detail:
      'Publish activity rules, safety restrictions, group pricing and slot availability while tracking daily attendance.',
    tag: 'Primary Launch Focus',
  },
  {
    title: 'Guided tours & local experience providers',
    detail:
      'Turn heritage walks, cultural circuits and local day experiences into bookable digital slots with QR check-in.',
    tag: 'Primary Launch Focus',
  },
];

export const YATRA_FUTURE_EXPANSION = [
  {
    title: 'Hotels & Stays',
    status: 'Planned (Future Expansion)',
    detail: 'Room-night inventory, check-in/out calendars and multi-rate property rules will be added in a dedicated roadmap phase.',
  },
  {
    title: 'Cab Fleets & Transfers',
    status: 'Planned (Future Expansion)',
    detail: 'Vehicle dispatch, driver scheduling and point-to-point transport workflows are scoped for future expansion once core attraction workflows mature.',
  },
];

export const YATRA_HOW_IT_WORKS = [
  {
    step: '01',
    shortTitle: 'Business Setup',
    title: 'Set up your business',
    subtitle: 'Onboarding & Verification',
    detail:
      'Complete operator onboarding and venue verification, configure your organization profile, and invite managers, accountants, or gate staff with role-appropriate access.',
    highlights: [
      'Operator profile & venue verification workflow',
      'Separate views for owners, managers, finance & gate staff',
      'Ready for single attractions or multi-venue tourism operators',
    ],
  },
  {
    step: '02',
    shortTitle: 'Publish Listings',
    title: 'Publish your experiences',
    subtitle: 'Details · Prices · Availability',
    detail:
      'Create rich experience pages with descriptions, photos, visit timings, safety/facility rules, slot capacities, and date-wise pricing across channels.',
    highlights: [
      'Experience descriptions, photos & visitor policy rules',
      'Date-wise pricing & shared slot capacity limits',
      'Clean listing layout ready for traveller discovery',
    ],
  },
  {
    step: '03',
    shortTitle: 'Receive Bookings',
    title: 'Receive bookings',
    subtitle: 'Online + Counter Unified Ledger',
    detail:
      'Accept traveller bookings online and record walk-in ticket counter sales inside one shared inventory system—keeping capacity synced across channels.',
    highlights: [
      'Online app/web bookings + walk-in counter sales together',
      'Shared slot capacity updates immediately after booking',
      'Booking lookup and digital ticket issuance in one place',
    ],
  },
  {
    step: '04',
    shortTitle: 'Validate Entry',
    title: 'Welcome visitors',
    subtitle: 'Digital Tickets & Gate QR Check-In',
    detail:
      'Travellers arrive with their digital entry pass ready on their phone. Authorised gate staff scan or validate tickets to log attendance and prevent duplicate entry.',
    highlights: [
      'Digital ticket access for travellers before arrival',
      'Authorised gate staff QR validation flow (Product preview)',
      'Real-time slot attendance counts at venue entry',
    ],
  },
  {
    step: '05',
    shortTitle: 'Reports & Payouts',
    title: 'Review performance',
    subtitle: 'Bookings & Settlement Clarity',
    detail:
      'Inspect total bookings across online and counter channels, track cancellations and refund status against your policy, and reconcile sales, deductions, and settlements.',
    highlights: [
      'Online vs counter booking breakdowns & venue attendance',
      'Cancellation & refund progress tracked against policies',
      'Clear sales, deductions, payable balance & settlement history',
    ],
  },
];

export const YATRA_RAJGIR_STEPS = [
  {
    id: 'book',
    step: '01 · App (Product preview)',
    actor: 'Traveller — YatraSathi Travel',
    headline: 'A traveller books a Rajgir experience through YatraSathi.',
    detail:
      'Checks Rajgir ropeway & heritage circuit timings, facility notes, selects Morning Slot (10:00 AM · 3 Passes) and completes booking.',
    metric: 'Booking #YS-RJG-408 · 3 Visitors',
  },
  {
    id: 'sync',
    step: '02 · Dashboard (Product preview)',
    actor: 'Operator — YatraSathi Business',
    headline: 'The booking appears in the operator’s dashboard.',
    detail:
      'Venue managers see the new booking immediately alongside walk-in counter records, visitor count, and ticket status.',
    metric: '10:00 AM Slot · Synced Instantly',
  },
  {
    id: 'capacity',
    step: '03 · Shared Inventory',
    actor: 'Shared Slot Capacity Engine',
    headline: 'Available capacity updates in the shared system.',
    detail:
      'Remaining seats for the 10:00 AM Rajgir slot automatically decrement across web bookings and counter POS (24 -> 21 left).',
    metric: '21 / 40 Slots Remaining',
  },
  {
    id: 'entry',
    step: '04 · QR Gate Scan (Product preview)',
    actor: 'Authorised Gate Staff',
    headline: 'Authorised gate staff validate the visitor’s ticket.',
    detail:
      'Staff scans the traveller’s digital QR ticket at the Rajgir entry gate, logging verified attendance cleanly.',
    metric: 'Entry Validated · 3 Checked In',
  },
];

export const YATRA_COMMERCIAL_ITEMS = [
  {
    title: 'Software subscription',
    detail: 'Structured around active venues, staff seats & ongoing workspace operations (final tiers announced at commercial launch).',
  },
  {
    title: 'Booking commission',
    detail: 'Transparent per-booking commercial rate when transactions flow through connected YatraSathi discovery channels.',
  },
  {
    title: 'Payment charges',
    detail: 'Clear pass-through or standardized payment gateway charges itemized cleanly inside settlement reports.',
  },
  {
    title: 'Optional services',
    detail: 'Listing photography/onboarding assistance, custom API integration scoping, or dedicated hardware evaluation.',
  },
];

export const YATRA_FAQS = [
  {
    question: 'What is YatraSathi?',
    answer:
      'YatraSathi is a travel technology platform combining two connected products: YatraSathi Travel for travellers to discover places, plan outings and book experiences, and YatraSathi Business—ongoing SaaS software helping tourism businesses manage listings, slot capacity, online/counter bookings, digital tickets, visitor entry and operational reports.',
  },
  {
    question: 'Is YatraSathi for travellers or businesses?',
    answer:
      'Both work together. Travellers use YatraSathi Travel to explore destinations, understand visit timings/requirements and keep digital tickets handy, while attraction operators, safari parks, adventure providers and tour guides run their operations on YatraSathi Business SaaS.',
  },
  {
    question: 'Can I manage multiple venues?',
    answer:
      'Yes—the YatraSathi Business workspace is designed for single-site venues as well as multi-venue tourism operators, with centralized listings, shared or venue-specific schedules, staff permissions, and consolidated settlement reporting.',
  },
  {
    question: 'Can my staff scan tickets?',
    answer:
      'Yes. Owners and managers can assign gate staff permissions specifically for scanning and validating digital QR entry tickets and tracking real-time venue attendance without exposing full financial or pricing controls (currently shown as Product preview while active workflows finalize).',
  },
  {
    question: 'Can I record counter bookings?',
    answer:
      'Yes. Keeping walk-in counter sales and connected online bookings inside the same booking system is a core YatraSathi Business workflow so available slot capacity stays accurate across every sales channel.',
  },
  {
    question: 'Can YatraSathi connect with my existing software?',
    answer:
      'Integration paths and custom webhook/API connectors with existing ticketing or accounting software are evaluated during onboarding depending on your venue stack (listed as Planned / scoping per business setup).',
  },
  {
    question: 'How do payments, cancellations and settlements work?',
    answer:
      'Cancellations and refunds are tracked against your venue’s configured booking policies. Sales and settlement reports itemize gross bookings, deductions, payable balances and settlement history transparently once commercial terms are finalized for your account.',
  },
  {
    question: 'Is the Android/iOS app available?',
    answer:
      'Native Android and iOS mobile apps are Planned / Coming soon and download links will go live once published to app stores. Today, travellers can explore the live web experience on YatraSathi and teams/users can request early waitlist access.',
  },
];

