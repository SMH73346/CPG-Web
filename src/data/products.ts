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
    deliveredBy: 'Cyber Protection Group', // everything is delivered by CPG (client, Dec 2026)
    icon: '<path d="m8 8-5 4 5 4"/><path d="m16 8 5 4-5 4"/><path d="m13.5 5-3 14"/>',
  },
];
