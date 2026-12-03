/* Who we are: the team. Names and roles come from the client's change list (CPG_Changes.xlsx,
   Dec 2026), in the client's order. Bios, topics and most photos are still placeholders. */

export interface TeamMember {
  id: string;
  name: string;
  /** short role shown on the drifting chip */
  chipRole: string;
  role: string;
  /** group company, only where confirmed */
  company?: string;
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
    chipRole: 'CEO sales/technical',
    role: 'CEO sales/technical',
    company: 'Cyber Protection Group',
    tone: 1,
    photo: '/images/team/matthew-bell.jpg',
    bio: 'Matthew leads Cyber Protection Group and keeps it focused on one mission: making cyber security make sense for every business, whatever its size.',
    topics: ['Business risk', 'Strategy', 'Plain-English security'],
    confirm: 'SAMPLE: CONFIRM photo and bio',
  },
  'faisal-sandhu': {
    id: 'faisal-sandhu',
    name: 'Faisal Sandhu',
    chipRole: 'IT Operations',
    role: 'IT Operations',
    tone: 3,
    photo: '/images/team/faisal-sandhu.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'nina-patel': {
    id: 'nina-patel',
    name: 'Nina Patel',
    chipRole: 'Customer service',
    role: 'Customer service',
    tone: 2,
    photo: '/images/team/nina-patel.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'marshall-sherman': {
    id: 'marshall-sherman',
    name: 'Marshall Sherman',
    chipRole: 'AI and software sales',
    role: 'AI and software sales',
    tone: 2,
    photo: '/images/team/marshall-sherman.webp',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'qasim-abbas': {
    id: 'qasim-abbas',
    name: 'Qasim Abbas',
    chipRole: 'Enterprise Technical Specialist',
    role: 'Enterprise Technical Specialist',
    tone: 4,
    photo: '/images/team/qasim-abbas.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'gurmail-singh': {
    id: 'gurmail-singh',
    name: 'Gurmail Singh',
    chipRole: 'Installation and support',
    role: 'Installation and support',
    tone: 3,
    initials: 'GS',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'yatti-chipeta': {
    id: 'yatti-chipeta',
    name: 'Yatti Chipeta',
    chipRole: 'Accounts',
    role: 'Accounts',
    tone: 1,
    photo: '/images/team/yatty-chipeta.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'phillip-bell': {
    id: 'phillip-bell',
    name: 'Phillip Bell',
    chipRole: 'Customer care',
    role: 'Customer care',
    tone: 3,
    photo: '/images/team/phillip-bell.jpg',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
  'raj-singh': {
    id: 'raj-singh',
    name: 'Raj Singh',
    chipRole: 'Accountant',
    role: 'Accountant',
    tone: 4,
    initials: 'RS',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: PLACEHOLDER,
  },
};

/** Chips on the hero: five rows, up to two per row (.dup = second chip, half a lap behind). */
export const TEAM_CHIPS: { id: string; cls: string }[] = [
  { id: 'matthew-bell', cls: 'r1' },
  { id: 'faisal-sandhu', cls: 'r2' },
  { id: 'nina-patel', cls: 'r3' },
  { id: 'marshall-sherman', cls: 'r4' },
  { id: 'qasim-abbas', cls: 'r5' },
  { id: 'gurmail-singh', cls: 'r1 dup' },
  { id: 'yatti-chipeta', cls: 'r2 dup' },
  { id: 'phillip-bell', cls: 'r3 dup' },
  { id: 'raj-singh', cls: 'r4 dup' },
];

/** Order of the profile dialogs and the team grid: the client's order. */
export const TEAM_DIALOG_ORDER = [
  'matthew-bell',
  'faisal-sandhu',
  'nina-patel',
  'marshall-sherman',
  'qasim-abbas',
  'gurmail-singh',
  'yatti-chipeta',
  'phillip-bell',
  'raj-singh',
];
