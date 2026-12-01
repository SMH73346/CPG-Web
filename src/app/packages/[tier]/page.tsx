import { notFound } from 'next/navigation';
import PackageDetail from '@/components/packages/PackageDetail';
import SiteShell from '@/components/site/SiteShell';
import { FEATURES, FEATURE_LABELS } from '@/data/features';
import bronzeLd from '@/data/jsonld/bronze.json';
import goldLd from '@/data/jsonld/gold.json';
import silverLd from '@/data/jsonld/silver.json';
import { pageMetadata } from '@/data/metadata';
import { PACKAGES, type Tier } from '@/data/packages';

const JSONLD: Record<Tier, object[]> = { bronze: bronzeLd, silver: silverLd, gold: goldLd };

// only /packages/bronze/, /packages/silver/ and /packages/gold/ exist
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(PACKAGES) as Tier[]).map((tier) => ({ tier }));
}

function tierOf(value: string): Tier {
  if (!(value in PACKAGES)) notFound();
  return value as Tier;
}

export async function generateMetadata({ params }: PageProps<'/packages/[tier]'>) {
  return pageMetadata(tierOf((await params).tier));
}

export default async function PackagePage({ params }: PageProps<'/packages/[tier]'>) {
  const tier = tierOf((await params).tier);
  return (
    <SiteShell
      pageClass={`page-package page-package--${tier}`}
      active="packages"
      jsonLd={JSONLD[tier]}
      chips={FEATURES}
      chipLabels={FEATURE_LABELS}
    >
      <PackageDetail pkg={PACKAGES[tier]} />
    </SiteShell>
  );
}
