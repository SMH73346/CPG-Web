/* Mobile phone protection (client, Dec 2026). One version since 21 Dec 2026: yellow chips slide in, then the
   heading decodes like Home. All content lives in MobilePage. */

import MobilePage from '@/components/mobile/MobilePage';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('mobile');

export default function MobileProtectionPage() {
  return <MobilePage />;
}
