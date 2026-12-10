/* The CPG accreditation certificate, drawn in SVG so it is sharp at any size.
   [CONFIRM with client: the "You have..." wording, and Matthew Bell as the signatory] */

const SEAL = Array.from({ length: 97 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2;
  const r = 41 + 2.6 * Math.cos(a * 24);
  return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
}).join('');

/* one tile of the engraved border: fine waves crossing, as on banknotes */
const WAVES = [9, 6, 3].flatMap((a) => [`M0 9 Q6 ${9 - 2 * a} 12 9 T24 9`, `M0 9 Q6 ${9 + 2 * a} 12 9 T24 9`]);

function Waves({ id, turn }: { id: string; turn?: boolean }) {
  return (
    <pattern id={id} width="24" height="18" patternUnits="userSpaceOnUse" patternTransform={turn ? 'translate(18 18) rotate(90)' : 'translate(18 18)'}>
      {WAVES.map((d) => (
        <path key={d} d={d} className="cert__wave" />
      ))}
    </pattern>
  );
}

export default function Certificate() {
  return (
    <div className="cert" data-tilt="">
      <svg
        viewBox="0 0 420 560"
        role="img"
        aria-label="A CPG Accreditation certificate, with a space for your name, signed by Matthew Bell of Cyber Protection Group"
      >
        <defs>
          <Waves id="cert-h" />
          <Waves id="cert-v" turn />
        </defs>
        <rect width="420" height="560" className="cert__paper" />
        {/* engraved rosette, very faint */}
        <g className="cert__rosette">
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse key={i} cx="210" cy="290" rx="168" ry="26" transform={`rotate(${i * 7.5} 210 290)`} />
          ))}
        </g>
        {/* border */}
        <rect x="18" y="18" width="384" height="18" fill="url(#cert-h)" />
        <rect x="18" y="522" width="384" height="18" fill="url(#cert-h)" />
        <rect x="18" y="36" width="18" height="486" fill="url(#cert-v)" />
        <rect x="384" y="36" width="18" height="486" fill="url(#cert-v)" />
        <rect x="18" y="18" width="384" height="522" className="cert__line" />
        <rect x="36" y="36" width="348" height="486" className="cert__line" />

        <image href="/images/cpg-logo-on-light.png" x="135" y="62" width="150" height="45" />
        <text x="210" y="172" className="cert__title">
          CPG
        </text>
        <text x="210" y="217" className="cert__title cert__title--2">
          Accreditation
        </text>

        <text x="210" y="289" className="cert__name">
          Your name here
        </text>
        <line x1="90" x2="330" y1="301" y2="301" className="cert__rule" />

        <text x="210" y="340" className="cert__text">
          You have successfully completed
        </text>
        <text x="210" y="361" className="cert__text">
          the CPG cyber training course.
        </text>

        <text x="64" y="462" className="cert__sign">
          Matthew Bell
        </text>
        <line x1="64" x2="226" y1="474" y2="474" className="cert__rule" />
        <text x="64" y="492" className="cert__small">
          Cyber Protection Group
        </text>

        {/* seal: the castle from the logo */}
        <g transform="translate(316 446)">
          <path d="M-20 26 L-28 66 L-12 58 L-4 70 L4 30 Z M20 26 L28 66 L12 58 L4 70 L-4 30 Z" className="cert__ribbon" />
          <path d={`${SEAL}Z`} className="cert__seal" />
          <circle r="32" className="cert__seal-in" />
          <svg x="-21" y="-22" width="42" height="42" viewBox="8 2 130 130">
            <image href="/images/cpg-logo-on-light.png" width="570" height="171" />
          </svg>
        </g>
      </svg>
      <span className="cert__sheen" aria-hidden="true" />
    </div>
  );
}
