/* Mobile phone protection, v1: the heading animates like Home (blue cyber-speak decodes, white plain English).
   v2 (/mobile-protection/v2/) adds the page's own animation. All content lives in MobilePage. */

import MobilePage from '@/components/mobile/MobilePage';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('mobile');

export default function MobileProtectionPage() {
  return <MobilePage />;
}
