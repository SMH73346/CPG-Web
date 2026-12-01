/* What we sell: services with their own rich pop-up. SAMPLE CONTENT, marked CONFIRM. */

export interface Product {
  id: string;
  /** contact form ?service= value */
  service: string;
  category: string;
  title: string;
  line: string;
  text: string;
  included: string[];
  goodFor: string;
  price: string;
  deliveredBy: string;
  /** inner SVG markup of the icon */
  icon: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-cyber-essentials',
    service: 'cyber-essentials',
    category: 'Certification',
    title: 'Cyber Essentials',
    line: 'Get the UK government-backed certificate that shows you’ve got the basics covered.',
    text: 'Cyber Essentials is a UK government-backed scheme that checks your business has five basic security controls in place: firewalls, secure settings, controlled user access, malware protection and up-to-date software. Many public-sector and larger clients ask their suppliers to have it.',
    included: [
      'A readiness check against the five controls',
      'Help fixing any gaps we find',
      'Support through the assessment',
      'The option to step up to Cyber Essentials Plus',
    ],
    goodFor:
      'Businesses that want to win contracts that ask for Cyber Essentials, or simply prove they’ve got the basics right.',
    price: 'Price on request',
    deliveredBy: 'Cyber Protection Group',
    icon: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14.5-1.5 7.5 5-3 5 3-1.5-7.5"/><path d="m9.5 9 1.8 1.8L14.5 7.6"/>',
  },
  {
    id: 'prod-website-construction',
    service: 'website-construction',
    category: 'Build',
    title: 'Website Construction',
    line: 'A professional website, built secure from day one and looked after once it’s live.',
    text: 'We design and build your website with security built in from the start, then keep it updated, backed up and watched over, so it doesn’t become a way in for hackers.',
    included: [
      'Design and build, mobile-first',
      'Secure hosting with backups',
      'Security updates and monitoring',
      'Built to be found on Google',
    ],
    goodFor: 'New businesses, or anyone whose current website is old, slow or hard to update.',
    price: 'Price on request',
    deliveredBy: 'Bell ICT',
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M7 6.5h.01M10 6.5h.01"/>',
  },
  {
    id: 'prod-software-development',
    service: 'software-development',
    category: 'Build',
    title: 'Software Development',
    line: 'Custom software built around how your business works, with security baked in.',
    text: 'When off-the-shelf software doesn’t fit, we build something that does, and test its security before it goes anywhere near your customers or your data.',
    included: [
      'A discovery workshop to understand what you need',
      'Design and development',
      'Security testing before launch',
      'Ongoing support and updates',
    ],
    goodFor: 'Businesses with processes that spreadsheets and standard apps can’t handle.',
    price: 'Price on request',
    deliveredBy: 'Ghost Digital & Data',
    icon: '<path d="m8 8-5 4 5 4"/><path d="m16 8 5 4-5 4"/><path d="m13.5 5-3 14"/>',
  },
  {
    id: 'prod-ai-solutions',
    service: 'ai-solutions',
    category: 'Build',
    title: 'AI Solutions',
    line: 'Practical AI that saves your team time, set up safely and sensibly.',
    text: 'From helpful chat assistants to automating repetitive paperwork, we help you use artificial intelligence where it genuinely helps, without putting your data at risk.',
    included: [
      'An AI readiness review',
      'A small proof of concept to test the idea',
      'Safe handling of your business data',
      'Guidance for your team on using AI safely',
    ],
    goodFor: 'Teams spending too much time on repetitive admin, or curious about AI but worried about data.',
    price: 'Price on request',
    deliveredBy: 'Ghost Digital & Data',
    icon: '<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  },
  {
    id: 'prod-elephant-staff-training',
    service: 'elephant-staff-training',
    category: 'Training',
    title: 'Elephant Staff Training',
    line: 'Turn your team into your first line of defence.',
    text: 'Short, practical cyber security and compliance training on the Elephant platform, designed so anyone can run it. Your team learns to spot scams and avoid costly mistakes.',
    included: [
      'Online courses your team can do at their own pace',
      'Spotting phishing and scam emails',
      'Progress tracking for managers',
      'Certificates on completion',
    ],
    goodFor: 'Any business whose staff use email and the internet, which is every business.',
    price: '£70 per person',
    deliveredBy: 'Ghost Digital & Data',
    icon: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
  },
];
