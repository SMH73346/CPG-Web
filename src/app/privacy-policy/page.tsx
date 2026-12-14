import Link from 'next/link';
import LegalPage, { Confirm, type LegalSection } from '@/components/legal/LegalPage';
import { LEGAL } from '@/data/legal';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('privacy');

/* Privacy Policy, written for UK GDPR, the Data Protection Act 2018 and PECR, as amended by the
   Data (Use and Access) Act 2025 (including the data protection complaints duty in force from
   19 June 2026). Not legal advice: have it checked before launch. */

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          This website is run by {LEGAL.name} (“CPG”, “we”, “us”), a company registered in England and Wales with
          company number {LEGAL.number}. Our registered office is {LEGAL.registeredOffice}, and our office is at{' '}
          {LEGAL.office}.
        </p>
        <p>
          We decide how and why your personal information is used, which makes us its “controller” under UK data
          protection law. We are registered with the Information Commissioner’s Office (ICO), registration number{' '}
          <Confirm>ICO registration number</Confirm>.
        </p>
        <p>
          Questions about this policy or your information? Email {mail}, call{' '}
          <a href={LEGAL.phoneHref}>{LEGAL.phone}</a>, or write to us at our office.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    body: (
      <>
        <p>We only collect what we need. Most of it comes straight from you.</p>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">The information we collect, and where it comes from</caption>
            <thead>
              <tr>
                <th scope="col">When you…</th>
                <th scope="col">We collect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Send us a message or book a free consultation</th>
                <td>
                  Your name, email address and message, the service you’re asking about, and (if you give them) your
                  business name and phone number.
                </td>
              </tr>
              <tr>
                <th scope="row">Download the Cyber dictionary</th>
                <td>Your company name, your name, phone number and email address.</td>
              </tr>
              <tr>
                <th scope="row">Sign up for our emails</th>
                <td>Your email address.</td>
              </tr>
              <tr>
                <th scope="row">Buy our online course</th>
                <td>
                  Your name, email address and billing details, and, for companies, the details we need to send an
                  invoice. Card payments are taken by our payment provider: we don’t see or store your full card
                  number.
                </td>
              </tr>
              <tr>
                <th scope="row">Take the course</th>
                <td>
                  Your login, your progress, your answers and results, and the details printed on your certificate
                  (your name, the course and the date you passed).
                </td>
              </tr>
              <tr>
                <th scope="row">Call or email us</th>
                <td>Whatever you choose to tell us, and our notes of the conversation.</td>
              </tr>
              <tr>
                <th scope="row">Visit our website</th>
                <td>
                  Basic technical details, such as your IP address, browser type and the pages you asked for. Our
                  hosting provider records these to deliver the site and keep it secure.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Please don’t send us passwords, bank details or other sensitive information through our forms. If you’ve
          been hacked, call our helpline and we’ll tell you what to share and how.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: 'How we use it, and why we’re allowed to',
    body: (
      <>
        <p>
          The law says we need a valid reason (a “lawful basis”) for each way we use your information. Here are ours.
        </p>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">What we use your information for, and our lawful basis</caption>
            <thead>
              <tr>
                <th scope="col">What we do</th>
                <th scope="col">Our lawful basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Reply to your message and arrange your free consultation</th>
                <td>
                  <strong>Legitimate interests:</strong> answering people who contact us. Where you’re asking about a
                  service, it’s also a step you’ve asked us to take before a contract.
                </td>
              </tr>
              <tr>
                <th scope="row">Send you the Cyber dictionary and tell you when it’s updated</th>
                <td>
                  <strong>Legitimate interests:</strong> giving you what you asked for and keeping it current. You can
                  tell us to stop at any time.
                </td>
              </tr>
              <tr>
                <th scope="row">Send our cyber tips and news emails</th>
                <td>
                  <strong>Consent.</strong> You can unsubscribe at any time, using the link in every email.
                </td>
              </tr>
              <tr>
                <th scope="row">Tell existing customers about similar services</th>
                <td>
                  <strong>Legitimate interests</strong>, as the law allows for existing customers. You can opt out
                  when you buy and in every email.
                </td>
              </tr>
              <tr>
                <th scope="row">Sell you the course, give you access and send your certificate</th>
                <td>
                  <strong>Contract:</strong> we need it to provide what you paid for.
                </td>
              </tr>
              <tr>
                <th scope="row">Keep invoices and accounting records</th>
                <td>
                  <strong>Legal obligation.</strong>
                </td>
              </tr>
              <tr>
                <th scope="row">Keep our website and systems secure, and stop misuse</th>
                <td>
                  <strong>Legitimate interests:</strong> protecting our site, our customers and you.
                </td>
              </tr>
              <tr>
                <th scope="row">Deal with complaints and legal claims</th>
                <td>
                  <strong>Legitimate interests</strong>, or a legal obligation where one applies.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Course answers are marked automatically, and you need 70% to pass. No other decisions about you are made
          automatically. If you think a result is wrong, contact us and a person will check it.
        </p>
      </>
    ),
  },
  {
    id: 'who-we-share-with',
    title: 'Who we share it with',
    body: (
      <>
        <p>
          <strong>We never sell your information.</strong> We only share it with people who help us run our business,
          and only what they need:
        </p>
        <ul>
          <li>
            <strong>Our website host</strong>, Cloudflare, which delivers this site and protects it from attacks.
          </li>
          <li>
            <strong>Our email and forms provider</strong>, which receives the messages you send through our website:{' '}
            <Confirm>name of the email, forms or customer-records provider</Confirm>.
          </li>
          <li>
            <strong>Our payment provider</strong>, which takes card payments for the course:{' '}
            <Confirm>name of the payment provider</Confirm>.
          </li>
          <li>
            <strong>The Elephant Training Management system</strong>, which we use to run the online course:{' '}
            <Confirm>who operates Elephant, and its role</Confirm>.
          </li>
          <li>
            <strong>Professional advisers</strong>, such as our accountants, lawyers and insurers.
          </li>
          <li>
            <strong>The police, regulators or courts</strong>, if the law requires it.
          </li>
          <li>
            <strong>A buyer</strong>, if our business or part of it is ever sold. They would have to treat your
            information as this policy describes.
          </li>
        </ul>
        <p>
          The companies that handle information for us must keep it secure and may only use it to provide their
          service to us.
        </p>
      </>
    ),
  },
  {
    id: 'outside-uk',
    title: 'Information sent outside the UK',
    body: (
      <p>
        Some of our providers, including Cloudflare, may handle your information outside the UK. When they do, we
        make sure it stays protected: either the UK government has recognised that country’s protection as adequate,
        or the provider has signed the UK’s approved data transfer terms. You can ask us for details.{' '}
        <Confirm>which providers transfer data abroad, and how</Confirm>
      </p>
    ),
  },
  {
    id: 'how-long',
    title: 'How long we keep it',
    body: (
      <>
        <p>We keep your information only for as long as we need it:</p>
        <ul>
          <li>
            <strong>Enquiries</strong> that don’t lead to anything: <Confirm>e.g. 2 years after we last hear from you</Confirm>.
          </li>
          <li>
            <strong>Emails you’ve signed up for:</strong> until you unsubscribe. We then keep your email address on a
            “do not contact” list, so we don’t email you by mistake.
          </li>
          <li>
            <strong>Course and certificate records:</strong> <Confirm>e.g. 6 years, so we can confirm a certificate is genuine</Confirm>.
          </li>
          <li>
            <strong>Invoices and accounting records:</strong> as long as the law requires, usually six years.
          </li>
          <li>
            <strong>Website security logs:</strong> a short time, as set by our hosting provider.
          </li>
        </ul>
        <p>After that, we delete it or make it anonymous.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Keeping it safe',
    body: (
      <p>
        Protecting information is our job, so we take it seriously. Our website uses an encrypted connection (HTTPS),
        and only the people who need your information can see it. No system is ever 100% secure, but if something
        does go wrong, we’ll tell you and the ICO where the law requires it.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>You have the right to:</p>
        <ul>
          <li>
            <strong>see</strong> the information we hold about you, and get a copy;
          </li>
          <li>
            <strong>correct</strong> anything that’s wrong or incomplete;
          </li>
          <li>
            <strong>delete</strong> your information, in some situations;
          </li>
          <li>
            <strong>limit</strong> how we use it, in some situations;
          </li>
          <li>
            <strong>object</strong> to how we use it when we rely on legitimate interests, and to marketing at any
            time;
          </li>
          <li>
            <strong>move</strong> information you gave us to another organisation;
          </li>
          <li>
            <strong>withdraw your consent</strong> at any time, where we rely on it.
          </li>
        </ul>
        <p>
          To use any of these rights, email {mail}. It’s free. We may ask you to prove who you are, and we’ll reply
          within one month. For complicated requests, the law allows us up to two more months, and we’ll tell you if we
          need it.
        </p>
      </>
    ),
  },
  {
    id: 'complaints',
    title: 'Complaints',
    body: (
      <>
        <p>
          If you’re unhappy with how we’ve used your information, please tell us first, by email at {mail}, by phone
          on <a href={LEGAL.phoneHref}>{LEGAL.phone}</a> or by post. We will:
        </p>
        <ol>
          <li>let you know we’ve received your complaint within 30 days;</li>
          <li>look into it without delay, and keep you updated;</li>
          <li>tell you the outcome.</li>
        </ol>
        <p>
          You can also complain to the Information Commissioner’s Office (ICO), the UK’s data protection regulator,
          at{' '}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint<span className="visually-hidden"> (opens in a new tab)</span>
          </a>{' '}
          or on 0303 123 1113. The ICO usually expects you to have complained to us first.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Our website and services are for businesses and adults. We don’t knowingly collect information from
        children.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <p>
        Our website doesn’t use cookies to track you or show you adverts. Our{' '}
        <Link href="/cookies/">Cookies page</Link> explains the little it does store, and why.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We’ll update this policy when the way we use information or the law changes. The date at the top shows when
        it was last updated. If a change affects you significantly, we’ll tell you.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we collect about you, why, and what you can do about it. In plain English, of course."
      summary={[
        'We only collect what you give us, plus the basic technical details every website needs.',
        'We use it to answer you, run your course and keep our website secure.',
        'We never sell your information.',
        'Our website doesn’t use tracking or advertising cookies.',
        <>
          You can ask to see, correct or delete your information at any time: email {mail}.
        </>,
      ]}
      sections={SECTIONS}
    />
  );
}
