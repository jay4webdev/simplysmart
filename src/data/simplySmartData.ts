export interface NavLink {
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  title: string;
  subtitle: string;
  icon: string;
  accentBg: string;
  accentText: string;
  valueColor: string;
}

export interface CoreValue {
  title: string;
  icon: string;
  iconColor: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  region: 'Tamil Nadu' | 'Puducherry';
  coverageFocus: string;
}

export interface ServiceItem {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  icon: string;
  checkIconColor: string;
  points: string[];
}

export interface OperationFeature {
  title: string;
  icon: string;
}

export interface AnalyticsIndicator {
  title: string;
  description: string;
  icon: string;
  iconColor: string;
}

export interface WhyChooseCard {
  title: string;
  description: string;
  icon: string;
  iconColor: string;
}

export interface StrategicPillar {
  title: string;
  description: string;
  icon: string;
}

export const IMAGES = {
  heroFlame: {
    stitchSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrCewjveIwoadi-enxuSZnGdc3ReQpkJZXY50r3ttb_HDi3NPBaNkUUSgvgBkmufkJ-fZdv49kr6xYZ662NSmTTnBAbcWl59pOzkd9uvSu0m_N-Avl8UXHkGD3ajWKHhlj0EQrGtQLeyqJzXl4bVV2jgNq9S2nxdIOr-EYdV1BLg6mHR_SMk7X7k-6F1HgKnhS00Fq4bOSyQtXe2JV_0yMghU2xovHe618ZWTmaMyaH9-S02__TeuPEI8Q',
    localSrc: '/src/assets/images/hero_lpg_flame_1795592831479.jpg',
  },
  safetyInspection: {
    stitchSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrD6n9AYYTVcDPWr6ehwLTyhXIRsghSUJRlgqI4S-KukVtfo69xlWdBWxODWTtbT3M271ozv-X74SRapAdsdi45E-U647QObRqm3wqnSY2tIo2fjCflkdHVeolwfaDHth3UGBf6EVrSBCHa8Dnag7cmSBVCS6YmGnnYqM6Y7jtMqIV9FrRqcC1XfgXlmd-70XQJnWqLZ718X1dkzFV1yLlLNw11keZ8s2Iyvn2dENyc--ouWfrE9ANS0KI_VGA',
    localSrc: '/src/assets/images/safety_inspection_1795592831156.jpg',
  },
  operationsAnalytics: {
    stitchSrc:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwevnJ_QUu_3d9MpWNxAYVfR-d2QxzuCqxTbsWqilM-w8gDe_W_aGdcCmXpvKLNpfi8wOHmqRF7ivLkP2e56eT1l0nSu_FxeLP2p1yqLwDM6AMUZExTW5Kmg9zzK9_Bi5_Z5vxaRIZX3LLUaZUfcIVONcnAxBvzAD8szQUiIgl1rHIZ4MJKLoS3H4_6aN9ZsqfXldOWnNWQzRQaJyBATzrJ4pTaTzs54w0LCkBcyNzj_ZUTX6HeaPrTmvfpB7lCA',
    localSrc: '/src/assets/images/operations_analytics_1795592830457.jpg',
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: 'About Us', href: '#about' },
  { label: 'Branches', href: '#branches' },
  { label: 'Services', href: '#services' },
  { label: 'Operations', href: '#operations' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Why Us', href: '#why-us' },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '10',
    title: 'Active Operational Branches',
    subtitle: '9 across Tamil Nadu & 1 in Puducherry',
    icon: 'hub',
    accentBg: 'bg-light-primary',
    accentText: 'text-light-on-primary',
    valueColor: 'text-light-primary',
  },
  {
    value: '~70%',
    title: 'Assigned List Coverage',
    subtitle: 'Target-based field operations & follow-ups',
    icon: 'task_alt',
    accentBg: 'bg-light-secondary',
    accentText: 'text-light-on-secondary',
    valueColor: 'text-light-secondary',
  },
  {
    value: '5',
    title: 'Core Agency Solutions',
    subtitle: 'Inspections, hoses, conversions & eKYC',
    icon: 'shield_with_heart',
    accentBg: 'bg-light-tertiary',
    accentText: 'text-light-on-tertiary',
    valueColor: 'text-light-tertiary',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Safety First',
    icon: 'health_and_safety',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Customer Satisfaction',
    icon: 'sentiment_satisfied',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Operational Excellence',
    icon: 'workspace_premium',
    iconColor: 'text-light-tertiary',
  },
];

export const TAMIL_NADU_BRANCHES: BranchInfo[] = [
  {
    id: 'chennai',
    name: 'Chennai',
    region: 'Tamil Nadu',
    coverageFocus: 'Metropolitan LPG agency safety inspections, hose replacements & eKYC follow-ups.',
  },
  {
    id: 'chengalpattu',
    name: 'Chengalpattu',
    region: 'Tamil Nadu',
    coverageFocus: 'Suburban & residential LPG inspection drives and double-cylinder conversions.',
  },
  {
    id: 'kanchipuram',
    name: 'Kanchipuram',
    region: 'Tamil Nadu',
    coverageFocus: 'Scheduled consumer safety audits, awareness outreach & PMUY data updates.',
  },
  {
    id: 'arakkonam',
    name: 'Arakkonam',
    region: 'Tamil Nadu',
    coverageFocus: 'Supervised household inspections and certified LPG tube replacement support.',
  },
  {
    id: 'tiruttani',
    name: 'Tiruttani',
    region: 'Tamil Nadu',
    coverageFocus: 'Doorstep customer safety education, eKYC verification & agency target execution.',
  },
  {
    id: 'vellore',
    name: 'Vellore',
    region: 'Tamil Nadu',
    coverageFocus: 'District-wide field operations, inspection reporting & consumer data updates.',
  },
  {
    id: 'madurai',
    name: 'Madurai',
    region: 'Tamil Nadu',
    coverageFocus: 'Southern regional hub for mandatory safety inspections & customer engagement.',
  },
  {
    id: 'theni',
    name: 'Theni',
    region: 'Tamil Nadu',
    coverageFocus: 'Target-based consumer list coverage, hose sales & PMUY support services.',
  },
  {
    id: 'sivaganga',
    name: 'Sivaganga',
    region: 'Tamil Nadu',
    coverageFocus: 'Rural and semi-urban LPG safety audits, awareness campaigns & eKYC updates.',
  },
];

export const PUDUCHERRY_BRANCH: BranchInfo = {
  id: 'puducherry',
  name: 'Puducherry',
  region: 'Puducherry',
  coverageFocus: 'Full LPG safety inspection & agency support coverage across Puducherry.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-a',
    tabLabel: 'Mandatory Safety Inspection',
    title: 'LPG Mandatory Safety Inspection',
    description:
      'We conduct systematic LPG safety inspections at customer premises under management supervision to ensure safe domestic LPG usage.',
    icon: 'verified_user',
    checkIconColor: 'text-light-primary',
    points: [
      'LPG Gas Stove Inspection',
      'LPG Rubber Hose Inspection',
      'LPG Regulator Inspection',
      'Checking LPG Connection Safety',
      'Identifying Safety-Related Issues',
      'Customer Safety Awareness',
      'Inspection Documentation and Reporting',
    ],
  },
  {
    id: 'svc-b',
    tabLabel: 'Hose & Tube Sales',
    title: 'LPG Hose / Tube Sales',
    description:
      'We facilitate the sale and timely replacement of certified LPG safety hoses to eliminate leak hazards in household kitchens.',
    icon: 'plumbing',
    checkIconColor: 'text-light-secondary',
    points: [
      'Supplying quality LPG hoses',
      'Identifying damaged or outdated hoses',
      'Encouraging timely replacement',
      'Promoting safe LPG usage among customers',
    ],
  },
  {
    id: 'svc-c',
    tabLabel: 'Customer Awareness',
    title: 'Customer Marketing & Awareness',
    description:
      'We strengthen LPG agency outreach through structured doorstep engagement and safety education campaigns.',
    icon: 'campaign',
    checkIconColor: 'text-light-primary',
    points: [
      'Customer Awareness Campaigns',
      'Direct Customer Interaction',
      'LPG Safety Awareness',
      'Service Promotion',
      'Customer Relationship Development',
      'Increasing Customer Engagement',
    ],
  },
  {
    id: 'svc-d',
    tabLabel: 'Double Cylinder Conversion',
    title: 'Single to Double Cylinder Conversion',
    description:
      'We assist LPG agencies in educating eligible households and facilitating smooth upgrades to double-cylinder connections.',
    icon: 'propane_tank',
    checkIconColor: 'text-light-tertiary',
    points: [
      'Identifying potential customers',
      'Creating customer awareness',
      'Explaining double-cylinder benefits',
      'Generating customer interest',
      'Supporting conversion through the respective LPG agency',
    ],
  },
  {
    id: 'svc-e',
    tabLabel: 'eKYC & Data Updates',
    title: 'eKYC & Customer Data Updates',
    description:
      'We support LPG agencies with accurate consumer data verification, PMUY support, and pending eKYC follow-ups.',
    icon: 'badge',
    checkIconColor: 'text-light-primary',
    points: [
      'Customer eKYC Awareness',
      'Pending eKYC Follow-ups',
      'PMUY Customer Support',
      'Customer Information Updates',
      'Consumer Data Verification Support',
    ],
  },
];

export const OPERATION_FEATURES: OperationFeature[] = [
  { title: 'Daily Employee Performance Monitoring', icon: 'monitoring' },
  { title: 'Customer Visit Tracking', icon: 'pin_drop' },
  { title: 'Inspection Completion Monitoring', icon: 'fact_check' },
  { title: 'Attendance Management', icon: 'event_available' },
  { title: 'Daily Collection Tracking', icon: 'payments' },
  { title: 'Employee Productivity Analysis', icon: 'trending_up' },
  { title: 'Branch-Wise Performance Reports', icon: 'summarize' },
  { title: 'Monthly Performance Rankings', icon: 'leaderboard' },
];

export const ANALYTICS_INDICATORS: AnalyticsIndicator[] = [
  {
    title: 'Employee Productivity',
    description: 'Daily output benchmarked per field executive.',
    icon: 'speed',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Daily Customer Calls',
    description: 'Structured pre-visit outreach and follow-up logs.',
    icon: 'call',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Inspection Completion %',
    description: 'Progress against assigned consumer lists.',
    icon: 'percent',
    iconColor: 'text-light-tertiary',
  },
  {
    title: 'Successful Inspection Rate',
    description: 'Verified household audits completed on schedule.',
    icon: 'verified',
    iconColor: 'text-light-tertiary',
  },
  {
    title: 'Total Collection Performance',
    description: 'Transparent daily reconciliation and tracking.',
    icon: 'account_balance_wallet',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Attendance Consistency',
    description: 'Reliable daily field deployment across branches.',
    icon: 'calendar_month',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Daily Reporting Status',
    description: 'End-of-day digital submission compliance.',
    icon: 'assignment_turned_in',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Employee Performance Rankings',
    description: 'Merit-based monthly recognition and coaching.',
    icon: 'military_tech',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Branch-Wise Operational Performance',
    description: 'District-level visibility across all 10 locations.',
    icon: 'apartment',
    iconColor: 'text-light-tertiary',
  },
];

export const WHY_CHOOSE_CARDS: WhyChooseCard[] = [
  {
    title: 'Reliable Service Delivery',
    description: 'We focus on providing consistent and dependable operational support to LPG agencies.',
    icon: 'verified_user',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Dedicated Workforce',
    description: 'Our field teams work with commitment and responsibility to deliver effective customer services.',
    icon: 'groups',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Strong Management Supervision',
    description: 'Our management team continuously monitors field activities and employee performance.',
    icon: 'supervisor_account',
    iconColor: 'text-light-primary',
  },
  {
    title: 'Expanding Service Network',
    description: 'Our presence across multiple districts enables us to support a wider customer base.',
    icon: 'share_location',
    iconColor: 'text-light-tertiary',
  },
  {
    title: 'Performance-Driven Approach',
    description: 'We emphasize measurable targets, employee productivity, and continuous improvement.',
    icon: 'analytics',
    iconColor: 'text-light-secondary',
  },
  {
    title: 'Customer-Centric Operations',
    description: 'Customer satisfaction, safety awareness, and service quality remain our priorities.',
    icon: 'handshake',
    iconColor: 'text-light-primary',
  },
];

export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    title: 'Our Vision',
    description:
      'To become one of the leading LPG service management and safety inspection companies in South India by building a strong operational network, developing skilled manpower, and delivering technology-driven customer services.',
    icon: 'visibility',
  },
  {
    title: 'Our Mission',
    description:
      'Our mission is to provide reliable LPG safety inspection services, strengthen customer engagement, support LPG agencies through efficient manpower management, and continuously improve service quality through innovation and performance excellence.',
    icon: 'flag',
  },
  {
    title: 'Our Future Growth',
    description:
      'We aim to expand our geographical presence, strengthen our workforce, establish new operational branches, and develop long-term partnerships with LPG agencies across South India.',
    icon: 'trending_up',
  },
];
