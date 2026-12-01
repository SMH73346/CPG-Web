import type { Metadata } from 'next';
import Link from 'next/link';
import ErrorDrift from '@/components/jargon/ErrorDrift';
import SiteShell from '@/components/site/SiteShell';
import { DICTIONARY_LABELS } from '@/data/dictionary';
import { ERROR_TERMS } from '@/data/errors';

/* Static export writes this to /404.html, which Cloudflare Pages serves for any missing URL. */
export const metadata: Metadata = {
  title: 'Page not found | Cyber Protection Group',
  description: 'This page doesn’t exist. Head back to the home page, see our packages or get in touch.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell pageClass="page-404" chips={ERROR_TERMS} chipLabels={DICTIONARY_LABELS}>
      <main id="main">
        <ErrorDrift
          intro={
            <div className="wrap hero-intro">
              <div data-reveal="">
                <p className="hero-intro__big">Don’t panic. Nothing’s been hacked.</p>
                <p className="hero-intro__problem">
                  The link you followed points to a page that isn’t here. It may have moved, been renamed, or
                  there’s a typo in the address.
                </p>
                <div className="prose__actions">
                  <Link className="btn btn--marker" href="/">
                    Take me to the home page
                  </Link>
                  <Link className="btn btn--ghost-light" href="/#packages">
                    See our packages
                  </Link>
                </div>
              </div>
              <div className="hero-intro__body" data-reveal="">
                <p>
                  While you’re here, click any of the words above. They’re what you’ll see when the web goes wrong,
                  explained in plain English.
                </p>
                <p>
                  Got here from a link in an email you weren’t expecting? That’s worth a second look. Call our
                  24-hour helpline on{' '}
                  <a className="text-link" href="tel:+442081545600">
                    0208 154 5600
                  </a>
                  .
                </p>
              </div>
            </div>
          }
        />
      </main>
    </SiteShell>
  );
}
