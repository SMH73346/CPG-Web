/* About page: "Meet our team". The team is mock data apart from Matthew Bell (CEO)
   and Marshall Sherman; profiles are marked SAMPLE / PLACEHOLDER. */

export interface TeamMember {
  id: string;
  name: string;
  /** short role shown on the drifting chip */
  chipRole: string;
  role: string;
  company: string;
  /** avatar colour: 1 acid, 2 blue, 3 magenta, 4 dark */
  tone: number;
  photo?: string;
  initials?: string;
  bio: string;
  topics: string[];
  confirm: string;
}

const LOREM_BIO =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const LOREM_TOPICS = ['Lorem ipsum', 'Dolor sit', 'Amet consectetur'];
const PLACEHOLDER = 'PLACEHOLDER: CONFIRM photo, bio and topics';

export const TEAM: Record<string, TeamMember> = {
  'matthew-bell': {
    id: 'matthew-bell',
    name: 'Matthew Bell',
    chipRole: 'CEO, Cyber Protection Group',
    role: 'Chief Executive Officer (CEO)',
    company: 'Cyber Protection Group',
    tone: 1,
    photo: '/images/team/matthew-bell.jpg',
    bio: 'Matthew leads Cyber Protection Group and keeps it focused on one mission: making cyber security make sense for every business, whatever its size.',
    topics: ['Business risk', 'Strategy', 'Plain-English security'],
    confirm: 'SAMPLE: CONFIRM photo and bio',
  },
  'marshall-sherman': {
    id: 'marshall-sherman',
    name: 'Marshall Sherman',
    chipRole: 'CEO, Ghost Digital & Data',
    role: 'Chief Executive Officer (CEO)',
    company: 'Ghost Digital & Data',
    tone: 2,
    photo: '/images/team/marshall-sherman.webp',
    bio: 'Marshall leads Ghost Digital & Data, the group company behind our custom software, risk management and Elephant staff training.',
    topics: ['Software development', 'Risk management', 'Elephant training'],
    confirm: 'SAMPLE: CONFIRM photo and bio',
  },
  'phillip-bell': {
    id: 'phillip-bell',
    name: 'Phillip Bell',
    chipRole: 'Head of Cyber Security',
    role: 'Head of Cyber Security',
    company: 'Cyber Protection Group',
    tone: 3,
    photo: '/images/team/phillip-bell.jpg',
    bio: 'Phillip looks after the protection behind every package, from device security to 24/7 monitoring, and makes sure it keeps up with new threats.',
    topics: ['Threat monitoring', 'Ransomware', 'Incident response'],
    confirm: 'SAMPLE PROFILE: CONFIRM name, role, photo and bio',
  },
  'qasim-abbas': {
    id: 'qasim-abbas',
    name: 'Qasim Abbas',
    chipRole: 'Cybersecurity Consultant',
    role: 'Cybersecurity Consultant',
    company: 'Ghost Digital & Data',
    tone: 4,
    photo: '/images/team/qasim-abbas.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'nina-patel': {
    id: 'nina-patel',
    name: 'Nina Patel',
    chipRole: 'IT Service Manager',
    role: 'IT Service Manager',
    company: 'Bell ICT',
    tone: 2,
    photo: '/images/team/nina-patel.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'yatty-chipeta': {
    id: 'yatty-chipeta',
    name: 'Yatty Chipeta',
    chipRole: 'Finance Manager',
    role: 'Finance Manager',
    company: 'Bell ICT',
    tone: 1,
    photo: '/images/team/yatty-chipeta.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'farid-khan': {
    id: 'farid-khan',
    name: 'Farid Khan',
    chipRole: 'System Administrator',
    role: 'System Administrator',
    company: 'Bell ICT',
    tone: 3,
    photo: '/images/team/farid-khan.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'faisal-sandhu': {
    id: 'faisal-sandhu',
    name: 'Faisal Sandhu',
    chipRole: 'IT Operations Manager',
    role: 'IT Operations Manager',
    company: 'Bell ICT',
    tone: 4,
    photo: '/images/team/faisal-sandhu.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'kalpana-patel': {
    id: 'kalpana-patel',
    name: 'Kalpana Patel',
    chipRole: 'Customer Service and Audit Control Manager',
    role: 'Customer Service and Audit Control Manager',
    company: 'Bell ICT',
    tone: 1,
    photo: '/images/team/kalpana-patel.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'joanne-gordon': {
    id: 'joanne-gordon',
    name: 'Joanne Gordon',
    chipRole: 'Sales Director',
    role: 'Sales Director',
    company: 'Bell ICT',
    tone: 2,
    initials: 'JG',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
};

/** Chips on the hero: five rows, two per row (.dup = second chip, half a lap behind). */
export const TEAM_CHIPS: { id: string; cls: string }[] = [
  { id: 'matthew-bell', cls: 'r1' },
  { id: 'nina-patel', cls: 'r2' },
  { id: 'qasim-abbas', cls: 'r3' },
  { id: 'yatty-chipeta', cls: 'r4' },
  { id: 'joanne-gordon', cls: 'r5' },
  { id: 'faisal-sandhu', cls: 'r1 dup' },
  { id: 'marshall-sherman', cls: 'r2 dup' },
  { id: 'kalpana-patel', cls: 'r3 dup' },
  { id: 'phillip-bell', cls: 'r4 dup' },
  { id: 'farid-khan', cls: 'r5 dup' },
];

/** Order of the profile dialogs in the page (as in the original). */
export const TEAM_DIALOG_ORDER = [
  'matthew-bell',
  'marshall-sherman',
  'phillip-bell',
  'qasim-abbas',
  'nina-patel',
  'yatty-chipeta',
  'farid-khan',
  'faisal-sandhu',
  'kalpana-patel',
  'joanne-gordon',
];
