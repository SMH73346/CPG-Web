/* Cyber training, from the client's sketch: words on the left, the CPG accreditation certificate on
   the right, then three boxes: the Elephant login, a lesson and a multiple-choice question. The words are the client's (Dec 2026). */

import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/cyber-training.json';
import '@/styles/training.css';
import Certificate from './Certificate';
import TrainingScreens from './TrainingScreens';

/* Where "Click to pay" goes: the Elephant page, where people pay and then get into the course.
   [CONFIRM: this is Elephant's dev address; swap for the live one before launch] */
const PAY_HREF = 'https://dev.elephant-tms.com/register/0dJTgkvjVu_QtN7p3lRNSQ';

export default function TrainingPage() {
  return (
    <SiteShell pageClass="page-training" active="training" jsonLd={JSONLD}>
      <main id="main">
        <section className="training-hero" aria-labelledby="training-h1">
          <div className="wrap training-hero__grid">
            <div className="training-hero__words">
              <div data-stagger="90">
                <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-current="page">Cyber training</span>
                </nav>
                <h1 className="training-hero__title" id="training-h1">
                  <span>Take an online course </span>
                  <span>and learn about Cybersecurity</span>
                </h1>
              </div>
              <div className="training-hero__body" data-stagger="90">
                <p className="training-hero__lead">
                  <span>Rather than us talking in Plain English </span>
                  <span>
                    You could learn some cyber-speak for just £70
                    <a className="training-hero__star" href="#cancel-note" aria-label="(see the note on cancelling)">
                      *
                    </a>
                    .
                  </span>
                </p>
                <p>
                  This is an online course using our CPG Training Management system. The course is divided into
                  modules, and each module has several multiple-choice questions for you to answer. If you get 70% of the
                  questions correct, we will send you a certificate of accreditation. If not, you can access the course
                  and try again. You only have to pay once.
                </p>
                <p>
                  If you have any difficulty, we can guide you as needed. Just <a href="tel:+442035976601">call us</a>.
                </p>
                <p>
                  Click the link below to pay by credit card, or if you are a
                  company, we can send you an invoice. Once paid, you will receive a link by email so that you have
                  access to the course.
                </p>
                <div className="prose__actions">
                  <a className="btn btn--marker" href={PAY_HREF} target="_blank" rel="noopener noreferrer">
                    <span className="not-phone">Click to pay</span>
                    <span className="only-phone">Press the link to pay</span>
                  </a>
                </div>
              </div>
            </div>

            <figure className="training-hero__cert" id="certificate" data-reveal="">
              <Certificate />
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
