import Link from 'next/link';
import ContactForm from '@/components/contact/ContactForm';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/site/icons';
import SiteShell from '@/components/site/SiteShell';
import JSONLD from '@/data/jsonld/contact.json';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('contact');

export default function ContactPage() {
  return (
    <SiteShell pageClass="page-contact" active="contact" jsonLd={JSONLD}>
      <main id="main">
        {/* Hero: who to contact on the left, the enquiry form on the right (above the fold on desktop).
            On small screens: heading, form, ways to reach us, then the helpline card. */}
        <section className="contact-hero" aria-labelledby="contact-h1">
          <div className="wrap contact-hero__grid">
            <div className="contact-hero__intro" data-stagger="90">
              <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-current="page">Contact us</span>
              </nav>
              <h1 className="contact-hero__title" id="contact-h1">
                Connect with us
              </h1>
              <p className="contact-hero__lead">
                Got a question about cyber security, or want to see how it could protect your business? Get in touch.
                We&rsquo;ll answer in plain English.
              </p>
            </div>

            <div id="enquiry" className="form-card contact-hero__form" data-reveal="" style={{ '--d': '150ms' } as React.CSSProperties}>
              <h2 className="contact-form__title" id="enquiry-heading">
                Fill out the form below and we&rsquo;ll get back to you as soon as possible.
              </h2>
              <p className="contact-form__intro">
                Fields marked <span aria-hidden="true">*</span>
                <span className="visually-hidden">with an asterisk</span> are required.{' '}
                <span className="confirm">CONFIRM: where form submissions go (email inbox / CRM)</span>
              </p>
              <ContactForm />
            </div>

            <div className="contact-hero__ways" data-reveal="">
              <ul className="ways" data-stagger="110">
                <li>
                  <MailIcon />
                  <span className="ways__label">Email</span>
                  <span className="ways__note">For any enquiries, email us at:</span>
                  <a href="mailto:sales@cyberprotectiongroup.co.uk">sales@cyberprotectiongroup.co.uk</a>
                </li>
                <li>
                  <PhoneIcon />
                  <span className="ways__label">Phone</span>
                  <span className="ways__note">Call us on:</span>
                  <a href="tel:+442035976601">020 3597 6601</a>
                  <span className="ways__small">
                    <ClockIcon /> Monday to Friday, 9am&ndash;5:30pm{' '}
                    <span className="confirm">SAMPLE: CONFIRM opening hours</span>
                  </span>
                </li>
                <li>
                  <PinIcon />
                  <span className="ways__label">Address</span>
                  <address>
                    85 Great Portland Street
                    <br />
                    First Floor
                    <br />
                    London W1W 7LT
                  </address>
                  <a
                    className="ways__small ways__map"
                    href="https://www.google.com/maps/search/?api=1&query=85+Great+Portland+Street+London+W1W+7LT"
                    target="_blank"
                    rel="noopener"
                  >
                    Open in Google Maps <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="contact-hero__sos" data-reveal="">
              <aside className="sos-card" aria-labelledby="sos-heading">
                <span className="sos-card__dot" aria-hidden="true" />
                <h2 className="sos-card__title" id="sos-heading">
                  Been hacked?
                </h2>
                <p>24-hour emergency helpline:</p>
                <a className="sos-card__phone" href="tel:+442081545600">
                  0208 154 5600
                </a>
                <p className="sos-card__small">Free advice to get you out of trouble.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="section next-band" aria-labelledby="next-heading">
          <div className="wrap">
            <div className="section__head" data-reveal="">
              <h2 className="h2" id="next-heading">
                What happens next
              </h2>
            </div>
            <ol className="next__steps next__steps--row" data-stagger="140">
              <li>
                <strong>We read your message</strong>
                <span>A real person, not a robot, reads every enquiry.</span>
              </li>
              <li>
                <strong>We get back to you</strong>
                <span>
                  Usually within one working day. <span className="confirm">SAMPLE</span>
                </span>
              </li>
              <li>
                <strong>A free, friendly chat</strong>
                <span>We look at your business and explain the risks in plain English.</span>
              </li>
              <li>
                <strong>A clear recommendation</strong>
                <span>A ready-made package with a clear price. No hard sell.</span>
              </li>
            </ol>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
