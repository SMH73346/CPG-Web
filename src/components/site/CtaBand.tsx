import Link from 'next/link';
import { PhoneIcon } from './icons';
import { LEGAL } from '@/data/legal';

const WORDS = Array.from({ length: 6 }, () => 'plain English');

/* A silk ribbon is many near-parallel curves whose spacing changes along the way,
   so the band twists: wide at one end, folded thin in the middle. Built once, here. */
function ribbon(count: number, y0: number, y1: number, spread0: number, spreadMid: number, spread1: number, lift: number) {
  const r = (n: number) => Math.round(n * 10) / 10;
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1) - 0.5;
    const a = y0 + t * spread0;
    const m = (y0 + y1) / 2 + t * spreadMid;
    const b = y1 + t * spread1;
    return `M -60 ${r(a)} C 260 ${r(a - lift)}, 420 ${r(m + lift * 0.6)}, 640 ${r(m)} S 1000 ${r(b + lift)}, 1260 ${r(b)}`;
  });
}

const RIBBON_A = ribbon(34, 40, 420, 120, 14, 220, 120);
const RIBBON_B = ribbon(18, 140, 300, 60, 90, 30, -80);
const BAND = 'M -60 20 C 300 -60, 420 260, 640 230 S 1000 420, 1260 300 L 1260 520 C 1000 560, 760 380, 640 300 S 260 140, -60 160 Z';

/** Closing card on inner pages: the free consultation, a call button and the helpline,
    on slowly flowing "silk", with "plain English" gliding along the bottom. */
export default function CtaBand({
  /* defaults: the client's own closing lines from the Home intro */
  title = 'So, please talk to us now.',
  text = 'We can’t say it in any plainer English than that.',
  service,
}: {
  title?: string;
  text?: string;
  service?: string;
}) {
  return (
    <section className="cta" aria-labelledby="cta-heading">
      <div className="wrap">
        <div className="cta__card" data-reveal="">
          {/* the silk ribbon: fine curves fanning and folding across the card (no video) */}
          <svg className="cta__silk" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="silk-fade" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#8fb4ff" stopOpacity="0" />
                <stop offset="0.25" stopColor="#6f97f2" stopOpacity="0.9" />
                <stop offset="0.6" stopColor="#9ec0ff" stopOpacity="0.8" />
                <stop offset="1" stopColor="#c7f0ff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="silk-band" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#c9d8ff" stopOpacity="0" />
                <stop offset="0.45" stopColor="#b3c9ff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#d8f3ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g className="cta__silk-a">
              <path d={BAND} fill="url(#silk-band)" />
              {RIBBON_A.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="url(#silk-fade)" strokeWidth={i % 5 === 0 ? 1.6 : 0.8} />
              ))}
            </g>
            <g className="cta__silk-b">
              {RIBBON_B.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="url(#silk-fade)" strokeWidth={0.7} />
              ))}
            </g>
          </svg>

          <div className="cta__grid">
            <div>
              <h2 className="cta__title" id="cta-heading">
                {title}
              </h2>
              <p className="cta__text">{text}</p>
            </div>

            <div className="cta__actions">
              <Link
                className="btn btn--primary btn--block"
                href={service ? `/contact/?service=${service}` : '/contact/'}
              >
                Get a free consultation
              </Link>
              <a className="btn btn--outline btn--block" href="tel:+442035976601">
                <PhoneIcon />
                Call 020 3597 6601
              </a>
              <p className="cta__sos">
                Been hacked? Call <a href={LEGAL.helplineHref}>{LEGAL.helpline}</a>, 24-hour emergency helpline
              </p>
            </div>
          </div>

          {/* the tagline gliding along the bottom edge */}
          <div className="cta__marquee" aria-hidden="true">
            <div className="cta__track">
              {[0, 1].map((copy) => (
                <span key={copy} className="cta__set">
                  {WORDS.map((w, i) => (
                    <span key={i} className={`cta__word cta__word--${i % 3}`}>
                      {w}
                      <i className="cta__dot" />
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
