import Link from 'next/link';
import LegalPage, { Confirm, type LegalSection } from '@/components/legal/LegalPage';
import { LEGAL } from '@/data/legal';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('data-protection');

/* Data Protection (GDPR) Policy: how CPG looks after the personal information it holds about its clients,
   their staff and everyone else it deals with. Written for UK GDPR and the Data Protection Act 2018, as amended
   by the Data (Use and Access) Act 2025. The Privacy Policy is the notice for website visitors; this page is the
   wider policy. Not legal advice: have it checked before launch. Gaps for the client are shown with <Confirm>. */

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'What this policy is for',
    body: (
      <>
        <p>
          Our job is protecting businesses, so we hold ourselves to the same standard. This policy explains how{' '}
          {LEGAL.name} (“CPG”, “we”, “us”) looks after personal information: what we hold, why, how we keep it safe
          and what happens if something goes wrong.
        </p>
        <p>It covers personal information about:</p>
        <ul>
          <li>our clients, and the people who work for them;</li>
          <li>people who contact us, book a consultation or take our training;</li>
          <li>our suppliers and partners;</li>
          <li>everyone who works for us, or on our behalf.</li>
        </ul>
        <p>
          Everyone at CPG, and anyone working for us, must follow it. If you just want to know what happens to the
          details you give us on this website, our <Link href="/privacy-policy/">Privacy Policy</Link> is the shorter
          read.
        </p>
      </>
    ),
  },
  {
    id: 'our-role',
    title: 'Our role: controller and processor',
    body: (
      <>
        <p>The law gives organisations two possible roles, depending on who decides how information is used.</p>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">When we are a controller and when we are a processor</caption>
            <thead>
              <tr>
                <th scope="col">Our role</th>
                <th scope="col">In plain English</th>
                <th scope="col">Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Controller</th>
                <td>We decide why and how the information is used, so we’re responsible for it.</td>
                <td>
                  Your contact details, your account with us, contracts, invoices, support requests, consultation notes
                  and training records.
                </td>
              </tr>
              <tr>
                <th scope="row">Processor</th>
                <td>
                  We handle information for you, on your instructions, to provide our service. You stay in charge of
                  it.
                </td>
                <td>
                  Alerts and details from the phones, laptops and systems we protect for you, the copies of your data
                  we back up, and the user accounts we manage for you.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We’re registered with the Information Commissioner’s Office (ICO) as a controller, registration number
          ZB534659. When we act as a processor, our contract with you includes a data processing agreement that sets
          out exactly what we may do with your information. <Confirm>is there a standard data processing agreement
          we can link to?</Confirm>
        </p>
      </>
    ),
  },
  {
    id: 'principles',
    title: 'The rules we follow',
    body: (
      <>
        <p>UK data protection law is built on seven principles. Here’s what each one means for us.</p>
        <ol>
          <li>
            <strong>Fair, lawful and open.</strong> We have a valid reason for everything we do with your
            information, and we tell you about it.
          </li>
          <li>
            <strong>Only for the reason we gave.</strong> We don’t collect information for one thing and quietly use
            it for another.
          </li>
          <li>
            <strong>No more than we need.</strong> If we don’t need it, we don’t ask for it.
          </li>
          <li>
            <strong>Accurate.</strong> We keep it up to date, and fix it when it’s wrong.
          </li>
          <li>
            <strong>Not kept for ever.</strong> We delete it when we no longer need it (see section 8).
          </li>
          <li>
            <strong>Kept safe.</strong> We protect it from hackers, loss and mistakes (see section 6).
          </li>
          <li>
            <strong>We can prove it.</strong> We keep records that show we follow these rules.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'what-we-hold',
    title: 'What we hold, and why we’re allowed to',
    body: (
      <>
        <p>
          The law says we need a valid reason (a “lawful basis”) for each use of personal information. Where we’re the
          controller, these are ours.
        </p>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">The information we hold as a controller, and our lawful basis</caption>
            <thead>
              <tr>
                <th scope="col">Information</th>
                <th scope="col">What we use it for</th>
                <th scope="col">Our lawful basis</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Names, job titles, email addresses and phone numbers of our clients’ contacts</th>
                <td>Running your account, talking to you and providing support</td>
                <td>
                  <strong>Contract</strong>, or <strong>legitimate interests</strong> where the contract is with your
                  employer
                </td>
              </tr>
              <tr>
                <th scope="row">Billing details and invoices</th>
                <td>Charging for our services and keeping accounts</td>
                <td>
                  <strong>Contract</strong> and <strong>legal obligation</strong>
                </td>
              </tr>
              <tr>
                <th scope="row">Notes from consultations and assessments</th>
                <td>Recommending the right protection for your business</td>
                <td>
                  <strong>Legitimate interests</strong>, and steps you’ve asked us to take before a contract
                </td>
              </tr>
              <tr>
                <th scope="row">Helpline calls and incident notes</th>
                <td>Helping you when you’ve been hacked, and keeping a record of what we did</td>
                <td>
                  <strong>Legitimate interests</strong>, or <strong>contract</strong> for existing clients
                </td>
              </tr>
              <tr>
                <th scope="row">Training logins, progress, results and certificates</th>
                <td>Running the course and proving you passed</td>
                <td>
                  <strong>Contract</strong>
                </td>
              </tr>
              <tr>
                <th scope="row">Marketing preferences</th>
                <td>Sending cyber tips and news, only if you want them</td>
                <td>
                  <strong>Consent</strong>, or <strong>legitimate interests</strong> for existing clients, who can opt
                  out at any time
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Sensitive information.</strong> We don’t ask for information about health, ethnicity, religion,
          beliefs or criminal records. Some may be inside files we back up or protect for you. When it is, we treat it
          as yours, don’t look at it, and protect it in the same way as everything else.
        </p>
        <Confirm>does CPG hold any other kinds of client information, such as staff or HR records?</Confirm>
      </>
    ),
  },
  {
    id: 'protecting-your-systems',
    title: 'Information from the systems we protect',
    body: (
      <>
        <p>
          To protect your phones, computers, email and cloud services, our security tools need to see some information
          about them. Depending on your package, this can include:
        </p>
        <ul>
          <li>device details, such as the make, model, operating system and who the device belongs to;</li>
          <li>the apps installed, and whether any of them are risky;</li>
          <li>the networks a device connects to, such as Wi-Fi names;</li>
          <li>suspicious links, emails, files and sign-ins that our tools flag;</li>
          <li>security alerts, and the steps taken to deal with them.</li>
        </ul>
        <p>
          We use this information only to protect you, investigate threats and report back to you. We don’t read your
          staff’s personal messages, photos or browsing history, and we never use this information for marketing.{' '}
          <Confirm>check this matches what the Cynet tools collect for each package</Confirm>
        </p>
        <p>
          As the employer, you need to tell your staff that their work devices are protected and monitored. We can
          help you with the wording.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'How we keep it safe',
    body: (
      <>
        <p>We protect personal information with the same tools and habits we recommend to our clients:</p>
        <ul>
          <li>
            <strong>Encryption</strong> (scrambling information so only the right people can read it), when it’s
            stored and when it’s sent.
          </li>
          <li>
            <strong>Two-step sign-in</strong> (multi-factor authentication) on all our systems.
          </li>
          <li>
            <strong>Need-to-know access:</strong> staff only see the information they need for their job, and we
            remove access as soon as someone leaves.
          </li>
          <li>
            <strong>Round-the-clock monitoring</strong> of our own devices and systems.
          </li>
          <li>
            <strong>Up-to-date software</strong>, with security fixes installed promptly.
          </li>
          <li>
            <strong>Backups</strong>, so information isn’t lost if something goes wrong.
          </li>
          <li>
            <strong>Training:</strong> everyone who works for us is trained in data protection when they join, and
            every year after that.
          </li>
          <li>
            <strong>Confidentiality:</strong> staff and contractors sign confidentiality agreements.
          </li>
        </ul>
        <Confirm>certifications to mention, e.g. Cyber Essentials or ISO 27001?</Confirm>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>
          <strong>We never sell personal information.</strong> We only share it with companies that help us provide
          our services, and only what they need. These are our “sub-processors”:
        </p>
        <ul>
          <li>
            <strong>Cynet</strong>, whose security platform protects the devices and systems we look after.
          </li>
          <li>
            <strong>Microsoft</strong>, for email, documents and the cloud services we manage.
          </li>
          <li>
            <strong>Pax8</strong>, the marketplace we buy software licences through.
          </li>
          <li>
            <strong>Cloudflare</strong>, which hosts our website.
          </li>
          <li>
            <strong>GoDaddy</strong>, our email and website forms provider.
          </li>
          <li>
            <strong>Stripe</strong>, which takes card payments.
          </li>
          <li>
            <strong>Ghost Digital &amp; Data Ltd</strong>, which operates the Elephant Training Management system we
            use for our courses.
          </li>
        </ul>
        <Confirm>is this list complete? Add any backup, accounts or CRM providers</Confirm>
        <p>
          Every one of them must have a written contract with us, keep the information secure and only use it to
          provide their service. Before we start using a new provider, we check they protect information properly. If
          we act as your processor, we’ll tell you before we add or replace a sub-processor, so you can object.
        </p>
        <p>
          We may also share information with professional advisers, such as our accountants and lawyers, and with the
          police, regulators or courts when the law requires it.
        </p>
        <h3 className="legal__h3">Information sent outside the UK</h3>
        <p>
          Some providers may handle information outside the UK. When they do, we make sure it stays protected: either
          the UK government has recognised that country’s protection as adequate, or the provider has signed the UK’s
          approved data transfer terms.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <>
        <div className="legal__table-wrap">
          <table className="legal__table">
            <caption className="visually-hidden">How long we keep each kind of information</caption>
            <thead>
              <tr>
                <th scope="col">Information</th>
                <th scope="col">How long</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Client contracts and account records</th>
                <td>While you’re a client, then 6 years</td>
              </tr>
              <tr>
                <th scope="row">Invoices and accounting records</th>
                <td>6 years, as the law requires</td>
              </tr>
              <tr>
                <th scope="row">Enquiries that don’t lead to anything</th>
                <td>2 years</td>
              </tr>
              <tr>
                <th scope="row">Course and certificate records</th>
                <td>6 years</td>
              </tr>
              <tr>
                <th scope="row">Security alerts and incident records</th>
                <td>
                  <Confirm>how long?</Confirm>
                </td>
              </tr>
              <tr>
                <th scope="row">Backups we hold for you</th>
                <td>As agreed in your contract, then deleted when the contract ends</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          When we no longer need information, we delete it securely or anonymise it. When a client leaves, we return
          or delete the information we hold for them, as our contract says.
        </p>
      </>
    ),
  },
  {
    id: 'breaches',
    title: 'If something goes wrong',
    body: (
      <>
        <p>
          A “data breach” is when personal information is lost, stolen, seen by the wrong person or changed without
          permission. If it happens:
        </p>
        <ol>
          <li>
            <strong>We act straight away</strong> to stop it and limit the damage.
          </li>
          <li>
            <strong>We work out the risk</strong> to the people affected.
          </li>
          <li>
            <strong>We tell the ICO within 72 hours</strong> of finding out, unless the breach is unlikely to put
            anyone at risk.
          </li>
          <li>
            <strong>We tell the people affected without delay</strong> if the risk to them is high, and explain what
            they should do.
          </li>
          <li>
            <strong>We record every breach</strong>, even small ones, and what we learned from it.
          </li>
        </ol>
        <p>
          If the breach affects information we handle for you as a processor, we tell you without delay and give you
          everything you need to meet your own legal duties.
        </p>
        <p>
          Everyone who works for us must report a suspected breach to our data protection lead immediately. If you
          think one of our clients’ information is at risk, call us on <a href={LEGAL.phoneHref}>{LEGAL.phone}</a>,
          day or night.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Everyone we hold information about has the right to:</p>
        <ul>
          <li>
            <strong>see</strong> it, and get a copy;
          </li>
          <li>
            <strong>correct</strong> anything that’s wrong;
          </li>
          <li>
            <strong>delete</strong> it, in some situations;
          </li>
          <li>
            <strong>limit</strong> how we use it, in some situations;
          </li>
          <li>
            <strong>object</strong> to how we use it, and to marketing at any time;
          </li>
          <li>
            <strong>move</strong> it to another organisation;
          </li>
          <li>
            <strong>withdraw consent</strong> at any time, where we rely on it.
          </li>
        </ul>
        <p>
          To use any of these rights, email {mail}. It’s free. We may ask you to prove who you are, and we’ll reply
          within one month. For complicated requests, the law allows us up to two more months, and we’ll tell you if we
          need it.
        </p>
        <p>
          <strong>If we hold your information for your employer</strong> (as their processor), we’ll pass your request
          to them, because they decide what happens to it, and we’ll help them answer it.
        </p>
      </>
    ),
  },
  {
    id: 'by-design',
    title: 'Privacy built in from the start',
    body: (
      <>
        <p>
          Before we start using a new system, supplier or way of working, we ask what it means for people’s privacy.
          Where there’s a high risk, we carry out a formal check (a “data protection impact assessment”) and fix any
          problems before we go ahead.
        </p>
        <p>
          We keep a record of what personal information we hold, where it is, why we have it and who we share it with.
        </p>
      </>
    ),
  },
  {
    id: 'responsibility',
    title: 'Who’s responsible',
    body: (
      <>
        <p>
          Our directors are responsible for this policy. Day to day, our data protection lead makes sure we follow it:{' '}
          <Confirm>name and job title of the data protection lead</Confirm>
        </p>
        <p>Everyone who works for us, or on our behalf, must:</p>
        <ul>
          <li>follow this policy, and complete their data protection training;</li>
          <li>only access the information they need for their job;</li>
          <li>keep passwords private, and never share accounts;</li>
          <li>report a suspected breach, or a request from someone about their information, straight away.</li>
        </ul>
        <p>Breaking this policy may lead to disciplinary action.</p>
      </>
    ),
  },
  {
    id: 'complaints',
    title: 'Complaints',
    body: (
      <>
        <p>
          If you’re unhappy with how we’ve handled your information, please tell us first, by email at {mail}, by
          phone on <a href={LEGAL.phoneHref}>{LEGAL.phone}</a> or by post to {LEGAL.office}. We’ll let you know we’ve
          received your complaint within 30 days, look into it without delay and tell you the outcome.
        </p>
        <p>
          You can also complain to the Information Commissioner’s Office (ICO), the UK’s data protection regulator,
          at{' '}
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint<span className="visually-hidden"> (opens in a new tab)</span>
          </a>{' '}
          or on 0303 123 1113.
        </p>
      </>
    ),
  },
  {
    id: 'review',
    title: 'Keeping this policy up to date',
    body: (
      <p>
        We review this policy at least once a year, and whenever the law or the way we work changes. The date at the
        top shows when it was last updated.
      </p>
    ),
  },
];

export default function DataProtectionPolicyPage() {
  return (
    <LegalPage
      title="Data Protection Policy"
      intro="How we look after the personal information we hold about our clients, their staff and everyone else we deal with. In plain English, of course."
      summary={[
        'We hold personal information to run our business and to protect yours, and we follow UK data protection law (UK GDPR).',
        'For your account, contracts and invoices, we decide how information is used. For the devices and systems we protect, we handle it for you, on your instructions.',
        'We protect it with the same tools we recommend to you, and never sell it.',
        'If something goes wrong, we act straight away and tell the right people quickly.',
        <>
          You can ask to see, correct or delete your information at any time: email {mail}.
        </>,
      ]}
      sections={SECTIONS}
      updated="18 December 2026"
    />
  );
}
