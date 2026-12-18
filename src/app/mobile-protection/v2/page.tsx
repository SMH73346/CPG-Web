/* Mobile phone protection, v2: v1 plus the page's own animation (glitching "WELL AND TRULY HACKED.",
   a red interception scan sweeping down the stage). For the client to compare; not for search engines. */

import type { Metadata } from 'next';
import MobilePage from '@/components/mobile/MobilePage';
import { pageMetadata } from '@/data/metadata';

export const metadata: Metadata = { ...pageMetadata('mobile'), robots: { index: false, follow: true } };

export default function MobileProtectionV2Page() {
  return <MobilePage effect />;
}
