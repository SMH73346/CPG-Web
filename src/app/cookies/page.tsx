import Link from 'next/link';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';
import { LEGAL } from '@/data/legal';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('cookies');

/* Cookies, written for PECR as amended by the Data (Use and Access) Act 2025. Today the site sets no cookies
   of its own (fonts and video are self-hosted; there are no analytics). Update this page, and add a consent
   banner where needed, before adding any analytics, adverts or chat tools. */

const SECTIONS: LegalSection[] = [
  {
    id: 'what-are-cookies',
    title: 'What cookies are',
    body: (
      <p>
        Cookies are small files that websites save in your browser. Some are needed for a site to work. Others track
        what you do, often for advertising. The law also covers similar tools, such as browser storage, so we
        explain those here too.
      </p>
    ),
  },
  {
    id: 'what-we-use',
    title: 'What our website uses',
    body: (
      <>
        <p>
          <strong>Our website doesn’t set any tracking, analytics or advertising cookies.</strong> That’s why you
          won’t see a cookie banner. It also loads its fonts and video from our own site, so your visit isn’t shared
          with font or video companies.
        </p>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">What our website stores in your browser</caption>
            <thead>
              <tr>
                <th scope="col">What</th>
                <th scope="col">Why</th>
                <th scope="col">How long</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">A note in your browser’s session storage (cpg-hack-seen)</th>
                <td>
                  Remembers that you’ve already seen our “Been hacked?” pop-up, so we don’t show it again. Only used
                  when the pop-up is switched on.
                </td>
                <td>Deleted when you close the tab</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'other-websites',
    title: 'Other websites',
    body: (
      <p>
        When you pay for the course or log in to it, you use our payment provider’s website and the Elephant Training
        Management system. They set their own cookies, which their own cookie policies explain.
      </p>
    ),
  },
  {
    id: 'control',
    title: 'Controlling cookies',
    body: (
      <p>
        You can see, delete and block cookies in your browser’s settings.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes',
    body: (
      <p>
        If we ever add cookies that need your consent, such as analytics, we’ll update this page and ask you first.
        Questions? Email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>, or read our{' '}
        <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookies"
      intro="What our website stores in your browser, and why."
      summary={[
        'We don’t use cookies to track you or show you adverts, so there’s no cookie banner.',
        'You can delete or block cookies in your browser’s settings.',
      ]}
      sections={SECTIONS}
    />
  );
}
