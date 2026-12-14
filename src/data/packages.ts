/* Package pages, from the client's "Packages & Pricing" sheets:
   Bronze £29.99, Silver £45.99, Gold £59.99 per user per month, excluding VAT.
   Feature keys refer to data/features.ts (the "reveal the jargon" explanations). */

export type Tier = 'bronze' | 'silver' | 'gold';

export interface PackageGroup {
  /** heading above the list; none = a single plain list */
  title?: string;
  muted?: boolean;
  features: string[];
}

export interface PackageInfo {
  tier: Tier;
  name: string;
  bestFor: string;
  price: string;
  count: string;
  /** how many of the 18 protections this tier includes */
  included: number;
  groups: PackageGroup[];
  /** the client's package description (Dec 2026), word for word */
  copy: {
    tagline: string;
    question: string;
    body: string[];
    meaning: string;
  };
}

const BRONZE = ['device', 'email', 'web', 'network', 'mobile', 'ransomware'];
const SILVER_NEW = ['cloud-backup', 'identity', 'adv-email', 'dns', 'darkweb', 'monitoring', 'training'];
const GOLD_NEW = ['logs', 'ext-backup', 'saas-backup', 'auto-response', 'compliance'];

export const PACKAGES: Record<Tier, PackageInfo> = {
  bronze: {
    tier: 'bronze',
    name: 'Bronze',
    bestFor: 'Best for start-ups',
    price: '£29.99',
    count: '6 of 18',
    included: 6,
    groups: [{ features: BRONZE }],
    copy: {
      tagline: "Essential Business Protection",
      question: "Is your business protected against everyday cyber threats, or are you relying on basic security to keep your business safe?",
      body: [
        "Our Bronze package provides essential protection for your business’s computers, mobile devices, emails and network. It helps defend against viruses, ransomware, malicious websites and common online threats, while keeping your email communications and important information protected.",
        "It’s an essential starting point for smaller businesses looking to improve their cyber security, protect their staff and customers, and reduce the risk of costly cyber attacks without overcomplicating things."
      ],
      meaning: "Essential protection for the devices, communications and systems you rely on every day.",
    },
  },
  silver: {
    tier: 'silver',
    name: 'Silver',
    bestFor: 'Best for small and medium-sized businesses',
    price: '£45.99',
    count: '13 of 18',
    included: 13,
    groups: [
      { title: 'New in Silver', features: SILVER_NEW },
      { title: 'Plus everything in Bronze', muted: true, features: BRONZE },
    ],
    copy: {
      tagline: "Advanced Business Protection",
      question: "As your business grows, are your current security measures keeping up with the increasing risks and responsibilities?",
      body: [
        "Our Silver package includes everything in Bronze, with additional layers of protection to safeguard your business’s data, online identity and digital infrastructure.",
        "With secure cloud backups, identity protection, advanced email threat detection and dark web monitoring, your business benefits from more comprehensive security. You’ll also have 24/7 expert monitoring and staff cyber security training to help identify threats and reduce the risk of human error.",
        "Ideal for growing businesses with more employees, devices and valuable business information to protect."
      ],
      meaning: "Stronger protection, round-the-clock monitoring and greater confidence that your business is being looked after.",
    },
  },
  gold: {
    tier: 'gold',
    name: 'Gold',
    bestFor: 'Best for enterprises',
    price: '£59.99',
    count: '18 of 18',
    included: 18,
    groups: [
      { title: 'New in Gold', features: GOLD_NEW },
      { title: 'Plus everything in Bronze and Silver', muted: true, features: [...BRONZE, ...SILVER_NEW] },
    ],
    copy: {
      tagline: "Complete Business Protection",
      question: "Could your business afford the disruption, financial loss or reputational damage caused by a serious cyber attack or loss of critical data?",
      body: [
        "Our Gold package includes everything in Silver, with additional advanced security, backup and monitoring capabilities designed for more complex business environments.",
        "With centralised log management, extended system backups and dedicated Salesforce and Xero backups, your business benefits from greater visibility and additional protection for its critical systems and information. Automated response capabilities and compliance reporting provide further support in managing cyber threats and maintaining oversight of your security.",
        "Designed for larger organisations and enterprises where protecting business operations, customer information and critical data is essential."
      ],
      meaning: "A comprehensive approach to cyber security, with advanced protection, greater oversight and additional support to help keep your business secure and resilient.",
    },
  },
};

export const TIERS: Tier[] = ['bronze', 'silver', 'gold'];

/** all 18 protections, in ladder order */
export const ALL_FEATURES = [...BRONZE, ...SILVER_NEW, ...GOLD_NEW];

/** the tier where each protection first appears */
export function firstTier(feature: string): Tier {
  if (BRONZE.includes(feature)) return 'bronze';
  if (SILVER_NEW.includes(feature)) return 'silver';
  return 'gold';
}

/** protections that are new at this tier (Bronze: all of its own) */
export function newAt(tier: Tier): string[] {
  return tier === 'bronze' ? BRONZE : tier === 'silver' ? SILVER_NEW : GOLD_NEW;
}
