// Products: names and short descriptors from the client's change list (CPG_Changes.xlsx, Dec 2026),
// in the client's order. Descriptions: client copy from What_we_sell.docx (Dec 2026) where supplied,
// otherwise placeholders until the client supplies them.
import type { Service } from './types';

export const SERVICE_ICONS: Record<string, string> = {
  "shield": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/><path d=\"m9 12 2 2 4-4\"/>",
  "badge": "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14.5-1.5 7.5 5-3 5 3-1.5-7.5\"/>",
  "web": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18\"/>",
  "code": "<path d=\"m8 8-5 4 5 4\"/><path d=\"m16 8 5 4-5 4\"/><path d=\"m13.5 5-3 14\"/>",
  "spark": "<path d=\"M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z\"/>",
  "cap": "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c3 2.5 9 2.5 12 0v-5\"/>",
  "backup": "<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/>",
  "network": "<circle cx=\"12\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><circle cx=\"19\" cy=\"19\" r=\"2\"/><path d=\"M12 7v5M12 12l-6 5M12 12l6 5\"/>",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>",
  "phone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
  "laptop": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/>",
  "check": "<path d=\"M9 11l3 3 8-8\"/><path d=\"M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9\"/>",
  "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>",
  "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
  "pen": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>",
  "tool": "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z\"/>",
  "people": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6\"/>",
  "data": "<ellipse cx=\"12\" cy=\"5\" rx=\"8\" ry=\"3\"/><path d=\"M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5\"/><path d=\"M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>"
};

export const SERVICES: Service[] = [
  {
    "id": "cyber-packages",
    "name": "Cyber Packages",
    "provider": "Cyber Protection Group",
    "tone": 1,
    "icon": "shield",
    "sub": "Pre-packaged and bespoke",
    "line": "Pre-selected digital bronze, silver and gold protection packages for start-ups, companies with 20+ employees, or enterprises.",
    "text": "We can also provide a free business assessment and build a bespoke package to meet your specific requirements. All explained to you in simple plain English by a member of our staff.",
    "href": "/#packages",
    "hrefLabel": "See the packages",
    "placeholder": true
  },
  {
    "id": "cyber-essentials",
    "name": "Cyber Essentials",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "badge",
    "sub": "Accreditation",
    "dialog": "prod-cyber-essentials",
    "line": "This UK government-backed certification covers the basics of protecting your digital business.",
    "text": "You can add it to your email signatures and website, giving customers confidence to share their confidential information with you. It costs only a few hundred pounds to become accredited, and we will guide you every step of the way."
  },
  {
    "id": "cyber-essentials-plus",
    "name": "Cyber Essentials Plus",
    "provider": "Cyber Protection Group",
    "tone": 3,
    "icon": "badge",
    "sub": "Accreditation",
    "line": "In addition to the Cyber Essentials requirements, your company is independently scanned for vulnerabilities, and you can fix any gaps in your security posture.",
    "text": "This is often required for smaller businesses that are handling personal or confidential data for an enterprise. We’ll be the interpreter between you and the accreditation company.",
    "href": "/contact/?service=cyber-essentials-plus",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-infosec-training",
    "name": "Cyber and Infosec training",
    "provider": "Cyber Protection Group",
    "tone": 4,
    "icon": "cap",
    "sub": "In-house training",
    "line": "Instead of us interpreting cyber-speak for you, why not take the CPG course remotely using our online e-learning platform?",
    "text": "If you pass by answering sufficient multiple-choice questions at the end of each module, we will send you a CPG accreditation certificate. If you struggle, we are always here to help.",
    "href": "/contact/?service=cyber-infosec-training",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "software-development",
    "name": "Software Development",
    "provider": "Cyber Protection Group",
    "tone": 1,
    "icon": "code",
    "sub": "Latest technologies",
    "dialog": "prod-software-development",
    "line": "Software development is changing week by week, with ever-improving AI tools such as Gemini, ChatGPT, and Claude doing the heavy lifting, helping developers write new apps or improve existing ones in a fraction of the time.",
    "text": "This streamlined process comes at a lower cost, and CPG will support the software throughout its lifetime."
  },
  {
    "id": "software-support",
    "name": "Software Support",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "tool",
    "sub": "Third party apps",
    "line": "If you have a legacy software system that runs your business and, for some reason, the original people who supported it are no longer available or affordable, we are happy to review the software and take over support for a monthly fee.",
    "text": "Because part of our company is in Asia, we pass the cost savings on to you with no compromise on quality.",
    "href": "/contact/?service=software-support",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "website-design",
    "name": "Website Design",
    "provider": "Cyber Protection Group",
    "tone": 3,
    "icon": "web",
    "sub": "Original and creative",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=website-design",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "website-content-creation",
    "name": "Website Content Creation",
    "provider": "Cyber Protection Group",
    "tone": 4,
    "icon": "pen",
    "sub": "Copywriting",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=website-content-creation",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "outsourced-it",
    "name": "Outsourced IT Department",
    "provider": "Cyber Protection Group",
    "tone": 1,
    "icon": "laptop",
    "sub": "For smaller companies",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=outsourced-it",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "e-commerce-websites",
    "name": "E-Commerce websites",
    "provider": "Cyber Protection Group",
    "sub": "From Shopify to WooCommerce",
    "tone": 2,
    "icon": "web",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=e-commerce-websites",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "website-hosting",
    "name": "Website Hosting",
    "provider": "Cyber Protection Group",
    "tone": 3,
    "icon": "network",
    "sub": "Secure first and foremost",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=website-hosting",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  }
];
