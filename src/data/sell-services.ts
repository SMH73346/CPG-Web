// Generated from the original static site data files. Content is verbatim.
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
    "id": "bronze",
    "name": "Bronze Package",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "shield",
    "line": "The bare minimum we think you should have to protect your business and your data.",
    "price": "£29.99 per user, per month, ex VAT",
    "href": "/packages/bronze/",
    "hrefLabel": "See package",
    "placeholder": false
  },
  {
    "id": "risk-management",
    "name": "Risk Management",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "target",
    "sub": "Mitigate Pro",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=risk-management",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-backup",
    "name": "Cyber Backup",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "backup",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-backup",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "outsourced-accountants",
    "name": "Outsourced Accountants",
    "provider": "GD&D Ltd",
    "tone": 3,
    "icon": "people",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=outsourced-accountants",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "silver",
    "name": "Silver Package",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "shield",
    "line": "Everything a growing business needs: backup, identity protection, round-the-clock monitoring and staff training.",
    "price": "£45.99 per user, per month, ex VAT",
    "href": "/packages/silver/",
    "hrefLabel": "See package",
    "placeholder": false
  },
  {
    "id": "software-development",
    "name": "Software Development",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "code",
    "dialog": "prod-software-development"
  },
  {
    "id": "cyber-essentials",
    "name": "Cyber Essentials",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "badge",
    "dialog": "prod-cyber-essentials"
  },
  {
    "id": "data-analytics",
    "name": "Data Analytics",
    "provider": "GD&D Ltd",
    "tone": 3,
    "icon": "chart",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=data-analytics",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "gold",
    "name": "Gold Package",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "shield",
    "line": "Every protection we offer, for larger businesses that probably have their own IT director or department.",
    "price": "£59.99 per user, per month, ex VAT",
    "href": "/packages/gold/",
    "hrefLabel": "See package",
    "placeholder": false
  },
  {
    "id": "ai-solutions",
    "name": "AI Solutions",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "spark",
    "dialog": "prod-ai-solutions"
  },
  {
    "id": "website-construction",
    "name": "Website Construction",
    "provider": "Bell ICT",
    "tone": 4,
    "icon": "web",
    "dialog": "prod-website-construction"
  },
  {
    "id": "elephant-training",
    "name": "Elephant Staff Training",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "cap",
    "dialog": "prod-elephant-staff-training"
  },
  {
    "id": "cyber-connect",
    "name": "Cyber Connect",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "network",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-connect",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "outsourced-paralegals",
    "name": "Outsourced Paralegals",
    "provider": "GD&D Ltd",
    "tone": 3,
    "icon": "people",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=outsourced-paralegals",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "strategic-planning",
    "name": "Strategic Planning",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "check",
    "sub": "Organize",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=strategic-planning",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-scan",
    "name": "Cyber Scan",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "search",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-scan",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "data-entry",
    "name": "Data Entry",
    "provider": "GD&D Ltd",
    "tone": 3,
    "icon": "data",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=data-entry",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "data-science-ai",
    "name": "Data Science & AI",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "spark",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=data-science-ai",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-app",
    "name": "Cyber App",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "phone",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-app",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "data-scraping",
    "name": "Data Scraping",
    "provider": "GD&D Ltd",
    "tone": 3,
    "icon": "data",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=data-scraping",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "product-design",
    "name": "Product Design",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "pen",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=product-design",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-defence",
    "name": "Cyber Defence",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "laptop",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-defence",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "product-support",
    "name": "Product Support",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "tool",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=product-support",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "cyber-assure",
    "name": "Cyber Assure",
    "provider": "Cyber Protection Group",
    "tone": 2,
    "icon": "check",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=cyber-assure",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  },
  {
    "id": "third-party-support",
    "name": "Third Party Support",
    "provider": "Ghost Digital & Data",
    "tone": 1,
    "icon": "tool",
    "line": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "href": "/contact/?service=third-party-support",
    "hrefLabel": "Book a free consultation",
    "placeholder": true
  }
];
