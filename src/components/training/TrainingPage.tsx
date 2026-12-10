/* Cyber training, from the client's sketch: words on the left, the CPG accreditation certificate on
   the right, then three boxes: the Elephant login, a lesson and a multiple-choice question. Heading and text are Lorem for now. */

import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/cyber-training.json';
import '@/styles/training.css';
import Certificate from './Certificate';
import TrainingScreens from './TrainingScreens';

export default function TrainingPage() {
  return (
    <SiteShell pageClass="page-training" active="training" jsonLd={JSONLD}>
      <main id="main">
        <section className="training-hero" aria-labelledby="training-h1">
          <div className="wrap training-hero__grid">
            <div className="training-hero__words" data-stagger="90">
              <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-current="page">Cyber training</span>
              </nav>
              <h1 className="training-hero__title" id="training-h1">
                Lorem ipsum dolor sit amet
              </h1>
              <p className="training-hero__lead">
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation.
              </p>
              <p>
                Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo
                pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh
                euismod gravida.
              </p>
              <p>
                Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod
                turpis, id tincidunt sapien risus a quam.
              </p>
              <div className="prose__actions">
                <Link className="btn btn--marker" href="/contact/?service=cyber-infosec-training">
                  Get a free consultation
                </Link>
              </div>
            </div>

            <figure className="training-hero__cert" id="certificate" data-reveal="">
              <Certificate />
              {/* the client's own words, from What we sell */}
              <figcaption>
                If you pass by answering sufficient multiple-choice questions at the end of each module, we will send
                you a CPG accreditation certificate. If you struggle, we are always here to help.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="training-steps" aria-labelledby="training-steps-heading">
          <div className="wrap">
            <h2 className="visually-hidden" id="training-steps-heading">
              How the training works
            </h2>
            <TrainingScreens />
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
