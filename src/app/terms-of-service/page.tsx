import Link from 'next/link';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';
import { LEGAL } from '@/data/legal';
import { pageMetadata } from '@/data/metadata';

export const metadata = pageMetadata('terms');

/* Terms of Service: using the website, and buying the £70 online course. Protection packages and other
   services are covered by a separate written agreement. Written with the Consumer Rights Act 2015, the
   Consumer Contracts Regulations 2013 and the Electronic Commerce Regulations 2002 in mind.
   Not legal advice: have it checked before launch. */

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;
const phone = <a href={LEGAL.phoneHref}>{LEGAL.phone}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'About us and these terms',
    body: (
      <>
        <p>
          This website is run by {LEGAL.name} (“CPG”, “we”, “us”), a company registered in England and Wales with
          company number {LEGAL.number}. Our registered office is {LEGAL.registeredOffice}, and our trading office is {LEGAL.office}. Our VAT
          number is {LEGAL.vat}.
        </p>
        <p>
          You can reach us by email at {mail} or by phone on {phone}.
        </p>
        <p>These terms cover two things:</p>
        <ul>
          <li>using our website; and</li>
          <li>buying our online cyber security course.</li>
        </ul>
        <p>
          Our protection packages and other services are provided under a separate written agreement, which we’ll
          give you before you sign up. If that agreement and these terms disagree, the agreement wins.
        </p>
        <p>
          By using our website, you accept these terms. If you don’t agree with them, please don’t use the site.
        </p>
      </>
    ),
  },
  {
    id: 'using-the-site',
    title: 'Using our website',
    body: (
      <>
        <p>
          Our website is free to use. We work hard to keep it running, but we can’t promise it will always be
          available or free of errors, and we may change or remove parts of it.
        </p>
        <p>When you use our website, please don’t:</p>
        <ul>
          <li>break the law, or help anyone else to;</li>
          <li>try to hack, overload or get unauthorised access to the site or the systems behind it;</li>
          <li>upload or send viruses or any other harmful code;</li>
          <li>test the site’s security without our written permission;</li>
          <li>copy large parts of the site automatically (for example, with scrapers or bots).</li>
        </ul>
        <p>If you do, we may block your access and report it to the authorities.</p>
      </>
    ),
  },
  {
    id: 'information',
    title: 'The information on our website',
    body: (
      <>
        <p>
          Everything on our website, including the cyber dictionary and the plain-English explanations, is general
          information to help you understand cyber security. It isn’t advice for your particular business, so please
          don’t rely on it alone.
        </p>
        <p>
          For advice that fits your business,{' '}
          <Link href="/contact/">book a free consultation</Link>. If you think you’ve been hacked, call our helpline
          straight away.
        </p>
      </>
    ),
  },
  {
    id: 'our-content',
    title: 'Our content',
    body: (
      <>
        <p>
          The words, designs, pictures, course material and the cyber dictionary on our website belong to us or the
          people who license them to us, and are protected by copyright and other laws.
        </p>
        <p>
          You may view, print and download them for your own use or your business’s internal use. Please don’t sell,
          republish or change them without our written permission. Other companies’ names and logos belong to those
          companies.
        </p>
      </>
    ),
  },
  {
    id: 'other-websites',
    title: 'Links to other websites',
    body: (
      <p>
        Our website links to other websites, such as our payment provider. We don’t control them and aren’t
        responsible for their content. Their own terms and privacy policies apply.
      </p>
    ),
  },
  {
    id: 'the-course',
    title: 'Buying our online course',
    body: (
      <>
        <h3 className="legal__h3">What you get</h3>
        <p>
          An online cyber security course, on our Elephant Training Management system. The course is divided into
          modules, and each module has multiple-choice questions for you to answer. If you get 70% of the questions
          correct, we’ll send you a certificate of accreditation. If not, you can go back through the course and try
          again. You only pay once.
        </p>
        <p>
          You’ll have access to the course until you pass it.
        </p>
        <p>
          The certificate is CPG’s own accreditation. It shows you’ve passed our course. It isn’t a government
          certification, such as Cyber Essentials.
        </p>

        <h3 className="legal__h3">Price and payment</h3>
        <p>
          The cybersecurity course costs £70 plus VAT. To take the course, you can pay by credit or debit card as an
          individual. If you want several members of a company to take the course, you have the option to pay by
          invoice, following which each member will receive a link by email to take the course. You will have to
          provide their email addresses. The course(s) will not be available until funds have cleared.
        </p>

        <h3 className="legal__h3">When we have a contract</h3>
        <p>
          Our contract starts when we confirm your payment by email. We’ll then email you a link to the course.
        </p>

        <h3 className="legal__h3">Using the course</h3>
        <p>
          Your login is for you alone. Please don’t share it or copy the course material. If you do, we may close your
          access.
        </p>
      </>
    ),
  },
  {
    id: 'cancelling',
    title: 'Your right to cancel',
    body: (
      <>
        <p>
          If you buy the course as a consumer (for yourself, not for a business), the law gives you 14 days from the
          day you buy it to change your mind and get a full refund.
        </p>
        <p>
          But if you ask to start the course within those 14 days, and you confirm that you understand you’ll lose
          this right, you can no longer cancel once your access begins.
        </p>
        <p>
          To cancel, email {mail} or call {phone}, telling us your name and when you bought the course. We’ll refund
          you within 14 days, using the same payment method you used.
        </p>
        <p>This right to cancel doesn’t apply to purchases by businesses.</p>
      </>
    ),
  },
  {
    id: 'if-something-goes-wrong',
    title: 'If something goes wrong',
    body: (
      <>
        <p>
          If you’re a consumer, the course must match its description, be of satisfactory quality and be fit for
          purpose. If it isn’t, contact us: you can ask us to fix the problem, and if we can’t, you may be entitled to
          some or all of your money back. Nothing in these terms affects your legal rights. For more on your rights,
          visit{' '}
          <a href="https://www.citizensadvice.org.uk/consumer/" target="_blank" rel="noopener noreferrer">
            Citizens Advice<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          .
        </p>
        <p>If you’re buying for a business, we’ll provide the course with reasonable care and skill.</p>
      </>
    ),
  },
  {
    id: 'our-responsibility',
    title: 'Our responsibility to you',
    body: (
      <>
        <p>
          No security measure, training or advice can guarantee that you’ll never be attacked. Completing our course
          makes you better prepared. It doesn’t make you immune.
        </p>
        <p>
          <strong>Whoever you are,</strong> nothing in these terms limits our responsibility for death or personal
          injury caused by our negligence, for fraud, or for anything else the law doesn’t allow us to limit.
        </p>
      </>
    ),
  },
  {
    id: 'outside-our-control',
    title: 'Events outside our control',
    body: (
      <p>
        We aren’t responsible for delays or problems caused by events outside our reasonable control, such as a
        widespread internet outage or a failure at one of our providers. If this happens, we’ll let you know and do
        what we can to keep any disruption short.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows when they were last updated. If you’ve
        bought the course, the terms in place when you bought it apply to that purchase.
      </p>
    ),
  },
  {
    id: 'general',
    title: 'Other important terms',
    body: (
      <ul>
        <li>
          <strong>Your information:</strong> we use it as our <Link href="/privacy-policy/">Privacy Policy</Link>{' '}
          explains.
        </li>
        <li>
          <strong>Transfers:</strong> we may pass our rights and duties under these terms to another organisation.
          Your rights under them won’t be reduced.
        </li>
        <li>
          <strong>No one else:</strong> these terms are between you and us. Nobody else can enforce them.
        </li>
        <li>
          <strong>If part of these terms isn’t valid,</strong> the rest still applies.
        </li>
        <li>
          <strong>If we don’t act straight away</strong> when you break these terms, we can still act later.
        </li>
      </ul>
    ),
  },
  {
    id: 'law',
    title: 'Which laws apply',
    body: (
      <p>
        These terms are governed by the law of England and Wales, and the courts of England and Wales can deal with any
        dispute. If you’re a consumer living in Scotland or Northern Ireland, you can also bring a claim in your own
        courts.
      </p>
    ),
  },
  {
    id: 'complaints',
    title: 'Questions and complaints',
    body: (
      <p>
        If you have a question or a complaint, please email {mail} or call {phone}. We’ll try to put things right
        quickly.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The rules for using our website and buying our online course. We’ve kept them as plain as the law allows."
      summary={[
        'Our website is free to use. Please don’t misuse it or test its security without our permission.',
        'Our website gives general information. For advice that fits your business, book a free consultation.',
        'If you buy the course as a consumer, you can usually cancel within 14 days for a full refund.',
        'Our protection packages and other services come with their own written agreement.',
        'English law applies, and your legal rights as a consumer are never affected.',
      ]}
      sections={SECTIONS}
      updated="15 December 2026"
    />
  );
}
