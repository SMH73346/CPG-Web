import type { Metadata } from 'next';
import META from './meta.json';

export type PageKey = keyof typeof META;

/** Per-page <head> tags, copied from the original pages. */
export function pageMetadata(key: PageKey): Metadata {
  const m = META[key] as (typeof META)[PageKey] & { twitter?: string };
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.canonical },
    openGraph: {
      type: 'website',
      siteName: 'Cyber Protection Group',
      title: m.ogTitle,
      description: m.ogDescription,
      url: m.canonical,
      images: ['https://www.cyberprotection.co.uk/images/CPG_Logo_Black.png'],
      locale: 'en_GB',
    },
    ...(m.twitter ? { twitter: { card: m.twitter as 'summary_large_image' } } : {}),
  };
}
