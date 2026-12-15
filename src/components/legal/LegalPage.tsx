/* Shared layout for the legal pages (Privacy Policy, Terms of Service, Cookies):
   a navy heading band, then a list of sections beside the text, which stays in view on wide screens.
   Parts still waiting for the client are shown with <Confirm>, so they can't be missed before launch. */

import Link from 'next/link';
import type { ReactNode } from 'react';
import SiteShell from '@/components/site/SiteShell';
import { LEGAL } from '@/data/legal';
import '@/styles/legal.css';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** a gap only the client can fill: shown in a yellow tag */
export function Confirm({ children }: { children: ReactNode }) {
  return <span className="confirm">CONFIRM: {children}</span>;
}

export default function LegalPage({
  title,
  intro,
  summary,
  sections,
  updated = LEGAL.updated,
}: {
  title: string;
  intro: ReactNode;
  /** "the short version": a few plain-English points above the detail */
  summary: ReactNode[];
  sections: LegalSection[];
  /** date this page was last changed (defaults to the shared date) */
  updated?: string;
}) {
  return (
    <SiteShell pageClass="page-legal">
      <main id="main">
        <section className="legal-hero" aria-labelledby="legal-h1">
          <div className="wrap">
            <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-current="page">{title}</span>
            </nav>
            <h1 className="legal-hero__title" id="legal-h1">
              {title}
            </h1>
            <p className="legal-hero__lead">{intro}</p>
            <p className="legal-hero__date">Last updated: {updated}</p>
          </div>
        </section>

        <div className="wrap legal">
          <nav className="legal__toc" aria-labelledby="legal-toc-title">
            <h2 className="legal__toc-title" id="legal-toc-title">
              On this page
            </h2>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal__body">
            <aside className="legal__short" aria-labelledby="legal-short-title">
              <h2 className="legal__short-title" id="legal-short-title">
                The short version
              </h2>
              <ul>
                {summary.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </aside>

            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-h`}>
                <h2 className="legal__h2" id={`${s.id}-h`}>
                  <span aria-hidden="true">{i + 1}.</span> {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
