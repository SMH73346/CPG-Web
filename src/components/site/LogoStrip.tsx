/* "Trusted by": white logos gliding along one ruled line on a navy band, the same
   language as the hero stage. Two copies of the set make a seamless loop (the copy is
   hidden from screen readers). Pauses on hover and on keyboard focus; with reduced
   motion the logos sit still in a row. */

import Image from 'next/image';

export interface Logo {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export default function LogoStrip({ logos }: { logos: Logo[] }) {
  return (
    <section className="trusted" aria-labelledby="trusted-heading">
      <div className="wrap trusted__grid">
        <div className="trusted__intro" data-reveal="">
          <h2 className="trusted__title" id="trusted-heading">
            Trusted by leading businesses
          </h2>
        </div>

        <div className="rail" data-reveal="">
          <ul className="rail__track">
            {[0, 1].map((copy) =>
              logos.map((l) => (
                <li key={`${copy}-${l.src}`} aria-hidden={copy === 1 ? true : undefined} className="rail__item">
                  <Image
                    src={`/images/Bussiness/${l.src}`}
                    alt={copy === 1 ? '' : l.alt}
                    width={l.w}
                    height={l.h}
                    sizes="160px"
                  />
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
