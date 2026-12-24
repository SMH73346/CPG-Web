import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import { LEGAL } from '@/data/legal';

/* Static export writes this to /404.html, which Cloudflare Pages serves for any missing URL.
   Simple version (21 Dec 2026): the error in cyber-speak, its plain-English translation, and the way out. */
export const metadata: Metadata = {
  title: 'Page not found | Cyber Protection Group',
  description: 'This page doesn’t exist. Head back to the home page, see our packages or get in touch.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteShell pageClass="page-404">
      <main id="main" className="nf">
        <div className="wrap nf__inner" data-reveal="">
          <p className="nf__code">HTTP 404: Not Found</p>
          <h1 className="nf__title">This page doesn’t exist.</h1>
          <p className="nf__text">
            The link may be out of date, or there’s a typo in the address. Don’t worry, nothing’s been hacked.
          </p>
          <div className="nf__actions">
            <Link className="btn btn--marker" href="/">
              Take me to the home page
            </Link>
            <Link className="btn btn--ghost-light" href="/#packages">
              See our packages
            </Link>
          </div>
          <p className="nf__help">
            Got here from a link in an email you weren’t expecting? Call our 24-hour helpline on{' '}
            <a className="text-link" href={LEGAL.helplineHref}>
              {LEGAL.helpline}
            </a>
            .
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
