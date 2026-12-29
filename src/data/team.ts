/* Who we are: the team, in the client's order. Job titles and bios: the client's "People short bio" (22 Dec 2026),
   tidied for grammar only; topics are picked from each bio. Photos: client emails, 22 and 29 Dec 2026.
   Chip colours: chosen by the client, 29 Dec 2026. */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** group company, only where confirmed */
  company?: string;
  /** avatar colour: 1 acid, 2 blue, 3 magenta, 4 dark */
  tone: number;
  /** colour of the drifting chip: green, blue, pink, white */
  chip: 'acid' | 'blue' | 'magenta' | 'cloud';
  photo?: string;
  initials?: string;
  bio: string;
  topics: string[];
}

/** In the client's order: the chips and the pop-ups follow it. */
export const TEAM: TeamMember[] = [
  {
    id: 'matthew-bell',
    name: 'Matthew Bell',
    role: 'CEO',
    company: 'Cyber Protection Group',
    tone: 1,
    chip: 'acid',
    photo: '/images/team/matthew-bell.webp',
    bio: 'Matthew anticipated the need for cyber protection two years ago while running a successful IT business. So “Cyber Protection Group” was created. This more modern approach also includes the IT business, but we wanted to be first to market with products to protect against AI intruders. The CPG umbrella reflects his 40 years of experience in the computer industry.',
    topics: ['Cyber protection', 'AI intruders', 'IT for your business'],
  },
  {
    id: 'faisal-sandhu',
    name: 'Faisal Sandhu',
    role: 'Support Engineer',
    tone: 3,
    chip: 'blue',
    photo: '/images/team/faisal-sandhu.webp',
    bio: 'Once a project has been implemented, that’s when Faisal comes into his own. He has many years of IT experience and can often be found on a customer’s site when that problem cannot be fixed remotely.',
    topics: ['IT support', 'On-site visits', 'After your project goes live'],
  },
  {
    id: 'nina-patel',
    name: 'Nina Patel',
    role: 'IT Customer Services',
    tone: 2,
    chip: 'cloud',
    photo: '/images/team/nina-patel.webp',
    bio: 'With a B.Sc. (Hons) in Computer Science and Mathematics and many years working with Matthew, Nina is involved with aftersales, installations, support and supplier management.',
    topics: ['Aftersales', 'Installations', 'Support'],
  },
  {
    id: 'marshall-sherman',
    name: 'Marshall Sherman',
    role: 'AI and software development',
    tone: 2,
    chip: 'cloud',
    photo: '/images/team/marshall-sherman.webp',
    bio: 'Marshall’s job is to run our offshore resources and to liaise between East and West. This helps us become more competitive in the UK without losing quality. Marshall is not directly involved in cybersecurity, but oversees software development and support, as well as website content and construction.',
    topics: ['Software development', 'Software support', 'Websites'],
  },
  {
    id: 'qasim-abbas',
    name: 'Qasim Abbas',
    role: 'Enterprise IT Manager',
    tone: 4,
    chip: 'cloud',
    photo: '/images/team/qasim-abbas.jpg',
    bio: 'Qasim specialises in cybersecurity for large enterprises, where plain English is often unnecessary but compliance with several ISO standards and advanced corporate security requirements comes into play.',
    topics: ['Enterprise security', 'ISO standards', 'Compliance'],
  },
  {
    id: 'gurmail-singh',
    name: 'Gurmail Singh',
    role: 'Technical Lead and Installation',
    tone: 3,
    chip: 'magenta',
    photo: '/images/team/gurmail-singh.webp',
    bio: 'Gurmail is usually the technical leader and cybersecurity guru whom the salespeople call on when they need help or a deeper understanding of the products they are recommending to new and existing clients. He has 25 years of experience in IT and cybersecurity.',
    topics: ['Technical questions', 'How the products work', 'Installation'],
  },
  {
    id: 'yatty-chipeta',
    name: 'Yatty Chipeta',
    role: 'Project Manager',
    tone: 1,
    chip: 'blue',
    photo: '/images/team/yatty-chipeta.webp',
    bio: 'Yatty has a difficult job, having to persuade people internally and externally. She has to ensure projects are on time, speak with clients, and make sure the accounts department knows when to invoice. If projects are late, she has to bring them back on schedule.',
    topics: ['Your project', 'Timescales', 'Invoicing'],
  },
  {
    id: 'phillip-bell',
    name: 'Phillip Bell',
    role: 'Marketing and Sales',
    tone: 3,
    chip: 'magenta',
    photo: '/images/team/phillip-bell.webp',
    bio: 'Phillip is one of the youngest in the team, specialising in social media, in-house website maintenance and general marketing. He is also responsible for sales and lead generation, and often speaks to potential clients directly.',
    topics: ['Becoming a client', 'Marketing', 'Social media'],
  },
  {
    id: 'jag-singh',
    name: 'Jag Singh',
    role: 'Co-Founder and Business Development',
    company: 'Cyber Protection Group',
    tone: 2,
    chip: 'acid',
    photo: '/images/team/jag-singh.webp',
    bio: 'Jag has interests in many companies and is perfect for developing business, drawing on experience from the many companies he is or has been involved with. He knows what works and what doesn’t, and works on the business rather than in the business.',
    topics: ['Business development', 'What works, and what doesn’t'],
  },
  {
    id: 'raj-singh',
    name: 'Raj Singh',
    role: 'Accountant',
    tone: 4,
    chip: 'blue',
    photo: '/images/team/raj-singh.webp',
    bio: 'Raj is our in-house accountant. He keeps the books, generates management reports and is the bridge between CPG and its auditors.',
    topics: ['Accounts', 'Management reports', 'Audits'],
  },
];
