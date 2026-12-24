/* Top strip on every page: the 24-hour "Been hacked?" helpline. */
import { LEGAL } from '@/data/legal';

export default function HelplineBar() {
  return (
    <div className="helpline" role="region" aria-label="Emergency helpline" style={{ viewTransitionName: 'site-helpline' }}>
      <div className="wrap helpline__inner">
        <span className="helpline__dot" aria-hidden="true" />
        <span className="helpline__text">
          <strong>Been hacked?</strong> <span className="helpline__long">24-hour emergency helpline:</span>
          <span className="helpline__short">24/7 helpline:</span>
        </span>
        <a className="helpline__phone" href={LEGAL.helplineHref}>
          {LEGAL.helpline}
        </a>
      </div>
    </div>
  );
}
