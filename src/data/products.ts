/* What we sell: services with their own rich pop-up. line/text: client copy (What_we_sell.docx, Dec 2026);
   the rest is SAMPLE CONTENT, marked CONFIRM. */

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
    line: "This UK government-backed certification covers the basics of protecting your digital business.",
    text: "You can add it to your email signatures and website, giving customers confidence to share their confidential information with you. It costs only a few hundred pounds to become accredited, and we will guide you every step of the way.",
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
    line: "Software development is changing week by week, with ever-improving AI tools such as Gemini, ChatGPT, and Claude doing the heavy lifting, helping developers write new apps or improve existing ones in a fraction of the time.",
    text: "This streamlined process comes at a lower cost, and CPG will support the software throughout its lifetime.",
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
