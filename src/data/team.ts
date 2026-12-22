/* Who we are: the team. Names and roles come from the client's change list (CPG_Changes.xlsx,
   Dec 2026), in the client's order. Bios and photos: client email, 22 Dec 2026 (bios tidied for
   grammar only; topics are picked from each bio). Still waiting for: Raj's bio, Yatti's photo, and Faisal's,
   Marshall's and Qasim's bios. */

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
  /** one entry per paragraph */
  bio: string[];
  credentials?: string[];
  topics: string[];
  /** what we still need from the client, if anything */
  confirm?: string;
}

const LOREM_BIO = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
];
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
    photo: '/images/team/matthew-bell.webp',
    bio: [
      'With over 40 years of personal experience in the computer industry, Matthew Bell has built a distinguished career that spans both the SME and corporate sectors.',
      'As well as being the founder of the Cyber Protection Group, Matthew has forged a unique online solution in partnership with leading and cutting-edge cyber protection organisations in the world, drawing on over 250 years of intelligence agencies and special forces experience.',
      'Matthew’s extensive experience as CEO of Cyber Protection Group brings real-world experience to the stage, helping businesses understand the evolving cyber threats they face and, importantly, how to defend against them.',
    ],
    credentials: [
      'CEO – Cyber Protection Group',
      'Former Vice President of IT Systems – International Petroleum Exchange',
      'Former IT Systems Analyst – BSB (now Sky)',
      'Cybersecurity Speaker – UK Cyber Week, Olympia',
      'Cybersecurity Speaker – HSBC Bank',
      'Cybersecurity Speaker – Federation of Small Businesses',
      'Cyber Security Presenter – London Business School of Management',
      'London Chamber of Commerce representative – Dubai Business Forum UK',
      'Board Member – Redbridge Chamber of Commerce, Head of Digital & Online Technology',
      'Education Debate Panel Speaker – UK Cyber Week, Olympia',
    ],
    topics: ['Evolving cyber threats', 'How to defend your business', 'Cyber security talks'],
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
    chipRole: 'IT Customer Services Manager',
    role: 'IT Customer Services Manager',
    tone: 2,
    photo: '/images/team/nina-patel.webp',
    bio: [
      'I am a detailed Customer Service delivery professional, ensuring services provided are installed and supported. This involves aftersales, installations, support, supplier management and effective documentation systems.',
      'My passion is to get work done right, and do it once. Customer support is a very important part of this, in which I ensure that customer communication is maintained as a vital part of Customer Services.',
    ],
    credentials: [
      'B.Sc. Hons in Computer Science and Mathematics',
      'MCSE courses achieved',
      'Computer Software Engineer',
    ],
    topics: ['Aftersales', 'Installations', 'Customer support'],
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
    photo: '/images/team/gurmail-singh.webp',
    bio: [
      'Gurmail Singh is a technical leader and Cyber Security Consultant with over 25 years of experience in cybersecurity, cloud infrastructure and enterprise IT operations.',
      'He has directed the secure deployment of transaction platforms processing over £15M under strict PCI-DSS and GDPR standards for major UK broadcasters and national charities.',
      'Gurmail combines hands-on threat detection, vulnerability auditing, and endpoint/network hardening with regulatory audit readiness and incident response to keep enterprise environments resilient.',
    ],
    topics: ['Threat detection', 'Cloud infrastructure', 'Incident response'],
  },
  'yatti-chipeta': {
    id: 'yatti-chipeta',
    name: 'Yatti Chipeta',
    chipRole: 'Company Project Analyst',
    role: 'Company Project Analyst',
    tone: 1,
    photo: '/images/team/yatty-chipeta.jpg',
    bio: [
      'I am a dedicated finance professional with a strong passion for numbers, problem-solving and supporting business success. I oversee customer expectations and help ensure projects are successfully delivered from initial conception through to completion, while supporting the effective management of internal business operations.',
      'I have a passion for building strong relationships with both customers and internal teams, using effective collaboration and organisational skills, alongside my knowledge and experience of accounting principles, to support smooth project delivery and positive business outcomes.',
    ],
    credentials: [
      'CIMA – Part Qualified',
      'ABE – Associate Diploma',
      'AAT – Certificate',
    ],
    topics: ['Project delivery', 'Customer expectations', 'Accounting principles'],
    confirm: 'CONFIRM photo (stock picture for now)',
  },
  'phillip-bell': {
    id: 'phillip-bell',
    name: 'Phillip Bell',
    chipRole: 'Marketing & Sales Consultant',
    role: 'Marketing & Sales Consultant',
    tone: 3,
    photo: '/images/team/phillip-bell.webp',
    bio: [
      'I am responsible for driving CPG’s marketing, sales and sales consultancy, helping businesses understand the importance of cybersecurity and find the right solutions to protect their operations.',
      'My role includes managing social media, developing marketing strategies, building client relationships and identifying new business opportunities to support CPG’s growth.',
    ],
    credentials: [
      'BA (Hons) Degree',
      'CompTIA Course',
    ],
    topics: ['Finding the right solution', 'Marketing', 'Working with CPG'],
  },
  'jag-singh': {
    id: 'jag-singh',
    name: 'Jag Singh',
    chipRole: 'Co-Founder & Director',
    role: 'Co-Founder & Director',
    company: 'Cyber Protection Group',
    tone: 2,
    photo: '/images/team/jag-singh.webp',
    bio: [
      'I am an experienced business leader with a strong background in business development, strategic growth, operational management and building long-term commercial relationships.',
      'As Co-Founder of Cyber Protection Group (CPG), I am passionate about helping businesses protect their operations, reputation and digital assets against an increasingly complex cyber threat landscape.',
      'Working alongside cybersecurity specialists, our mission is to deliver practical, reliable and proactive cybersecurity solutions, including ransomware protection, penetration testing, phishing prevention, identity protection and Cyber Essentials certification support.',
      'My approach is built on integrity, trust, accountability and delivering genuine value to our clients. I believe cybersecurity should be a fundamental part of every organisation’s business strategy, regardless of its size or industry.',
      'My vision for Cyber Protection Group is to build a trusted cybersecurity partner that empowers businesses to operate securely, confidently and with peace of mind.',
      'Protecting businesses today. Securing their future tomorrow.',
    ],
    topics: ['Business strategy', 'Ransomware protection', 'Cyber Essentials'],
  },
  'raj-singh': {
    id: 'raj-singh',
    name: 'Raj Singh',
    chipRole: 'Accountant',
    role: 'Accountant',
    tone: 4,
    photo: '/images/team/raj-singh.webp',
    bio: LOREM_BIO,
    topics: LOREM_TOPICS,
    confirm: 'PLACEHOLDER: CONFIRM bio and topics',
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
  { id: 'jag-singh', cls: 'r4 dup' },
  { id: 'raj-singh', cls: 'r5 dup' },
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
  'jag-singh',
  'raj-singh',
];
