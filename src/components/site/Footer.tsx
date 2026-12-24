import Link from 'next/link';
import { MailIcon, PhoneIcon, PinIcon } from './icons';
import SubscribeForm from './SubscribeForm';
import { LEGAL } from '@/data/legal';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__motto">
          <span className="footer__speak">
            <span className="visually-hidden">Turning cyber-speak</span>
            <span aria-hidden="true" data-decode="view" data-decode-ms="1000" data-decode-repeat="4500">
              Turning cyber-speak
            </span>
          </span>{' '}
          <span className="footer__plain">into plain English.</span>
        </p>

        <div className="footer__grid" data-stagger="90">
          <div className="footer__col">
            <h2 className="footer__title">Get in touch</h2>
            <ul className="footer__contact">
              <li>
                <PinIcon />
                <span>167-169 Great Portland Street, 5th Floor, London W1W 5PF</span>
              </li>
              <li>
                <MailIcon />
                <a href="mailto:sales@cyberprotectiongroup.co.uk">sales@cyberprotectiongroup.co.uk</a>
              </li>
              <li>
                <PhoneIcon />
                <a href="tel:+442035976601">020 3597 6601</a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__title">Explore</h2>
            {/* the same menu as the header */}
            <ul className="footer__links">
              <li>
                <Link href="/what-we-sell/">What we sell</Link>
              </li>
              <li>
                <Link href="/who-we-are/">Who we are</Link>
              </li>
              <li>
                <Link href="/#packages">Cyber packages</Link>
              </li>
              <li>
                <Link href="/cyber-training/">Cyber training</Link>
              </li>
              <li>
                <Link href="/mobile-protection/">Mobile protection</Link>
              </li>
              <li>
                <Link href="/contact/">Contact us</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col footer__col--sub">
            <h2 className="footer__title">Subscribe</h2>
            <p>Plain-English cyber tips and news, now and then. No spam.</p>
            <SubscribeForm />
          </div>

          <div className="footer__col footer__sos">
            <h2 className="footer__title">Been hacked?</h2>
            <p>24-hour emergency helpline. Free advice to get you out of trouble.</p>
            <a className="footer__sos-phone" href={LEGAL.helplineHref}>
              {LEGAL.helpline}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; 2026 Cyber Protection Group</span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/data-protection-policy/">Data Protection Policy</Link>
            <Link href="/terms-of-service/">Terms of Service</Link>
            <Link href="/cookies/">Cookies</Link>
            <a href="#">Accessibility</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
