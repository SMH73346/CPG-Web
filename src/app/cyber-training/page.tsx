import Link from 'next/link';
import JargonHero from '@/components/jargon/JargonHero';
import CtaBand from '@/components/site/CtaBand';
import SiteShell from '@/components/site/SiteShell';
import { DICTIONARY, DICTIONARY_LABELS } from '@/data/dictionary';
import JSONLD from '@/data/jsonld/cyber-training.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('cyber-training');

/* Cyber training: PLACEHOLDER page (Lorem) until the client sends the training content. */
export default function CyberTrainingPage() {
  return (
    <SiteShell
      pageClass="page-training"
      active="training"
      jsonLd={JSONLD}
      chips={DICTIONARY}
      chipLabels={DICTIONARY_LABELS}
    >
      <main id="main">
        <JargonHero
          intro={
            <div className="wrap hero-intro">
              <div className="hero-intro__lead" data-reveal="">
                <p className="hero-intro__big">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p className="hero-intro__problem">
                  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.{' '}
                  <strong>Ut enim ad minim veniam, quis nostrud exercitation?</strong>
                </p>
              </div>
              <div className="hero-intro__body" data-reveal="" style={{ '--d': '120ms' } as React.CSSProperties}>
                <p>
                  Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo
                  pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu
                  nibh euismod gravida.
                </p>
                <p>
                  Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod
                  turpis, id tincidunt sapien risus a quam. Maecenas fermentum consequat mi.
                </p>
                <div className="prose__actions">
                  <Link className="btn btn--marker" href="/contact/">
                    Get a free consultation
                  </Link>
                </div>
              </div>
            </div>
          }
        />

        <section className="section" id="training" aria-labelledby="training-heading">
          <div className="wrap">
            <div className="section__head section__head--wide" data-reveal="">
              <h2 className="h2" id="training-heading">
                Cyber training
              </h2>
              <p className="section__lead">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque malesuada nulla a mi.{' '}
                <span className="confirm">PLACEHOLDER: CONFIRM training courses, prices and format</span>
              </p>
            </div>
            <div className="prose" data-reveal="">
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                laborum.
              </p>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam
                rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
                explicabo.
              </p>
            </div>
          </div>
        </section>

        <CtaBand />
      </main>
    </SiteShell>
  );
}
