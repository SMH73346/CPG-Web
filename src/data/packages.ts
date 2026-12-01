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
