'use client';

/* What we sell: the full list, filterable by the company that delivers it.
   Each entry opens the plain-English pop-up. A click on a drifting chip above scrolls
   here and gives that entry a yellow glow that fades after about 3 seconds; once the glow
   has pulsed (about 1.5s) the entry's pop-up opens. */

import { useEffect, useState } from 'react';
import { SERVICES } from '@/data/sell-services';
import { useServices } from './ServiceContext';
import ServiceIcon from './ServiceIcon';

const PROVIDERS = Array.from(new Set(SERVICES.map((s) => s.provider)));

export default function ServiceDirectory() {
  const { openService, spotlight } = useServices();
  const [provider, setProvider] = useState<string>('all');
  // after the first filter change, the list re-deals its cards each time
  const [dealt, setDealt] = useState(false);
  const list = provider === 'all' ? SERVICES : SERVICES.filter((s) => s.provider === provider);
  const hidden = !!spotlight && !list.some((s) => s.id === spotlight.id);

  // a chip was clicked: show everything if a filter hides it (the next run does the rest)
  useEffect(() => {
    if (hidden) setProvider('all');
  }, [hidden]);

  // ...then scroll to the entry, highlight it and move keyboard focus to it
  useEffect(() => {
    if (!spotlight || hidden) return;
    const el = document.getElementById(`svc-${spotlight.id}`);
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.closest('li')?.classList.add('is-in'); // in case the list hasn't dealt its cards in yet
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
    el.classList.remove('is-spotlit');
    void el.offsetWidth; // restart the glow when the same chip is clicked again
    el.classList.add('is-spotlit');
    const t = window.setTimeout(() => el.classList.remove('is-spotlit'), 3000);
    // once the glow has pulsed (about 1.5s), open the service's pop-up; the glow fades behind it
    const service = SERVICES.find((s) => s.id === spotlight.id);
    const pop = window.setTimeout(() => service && openService(service), reduce ? 600 : 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(pop);
      el.classList.remove('is-spotlit');
    };
  }, [spotlight, hidden, openService]);

  return (
    <>
      {/* the filter only shows when more than one company delivers the list */}
      {PROVIDERS.length > 1 && (
      <div className="filter" role="group" aria-label="Show services from">
        {['all', ...PROVIDERS].map((p) => {
          const count = p === 'all' ? SERVICES.length : SERVICES.filter((s) => s.provider === p).length;
          return (
            <button
              key={p}
              type="button"
              className="filter__btn"
              aria-pressed={provider === p}
              onClick={() => {
                setProvider(p);
                setDealt(true);
              }}
            >
              {p === 'all' ? 'Everything' : p}
              <span className="filter__count">{count}</span>
            </button>
          );
        })}
      </div>
      )}
      <p className="visually-hidden" role="status">
        Showing {list.length} services
      </p>
      <ul
        key={provider}
        className={`directory${dealt ? ' directory--deal' : ''}`}
        data-stagger={dealt ? undefined : '35'}
      >
        {list.map((s, i) => (
          <li key={s.id} style={{ '--i': i } as React.CSSProperties}>
            <button
              id={`svc-${s.id}`}
              className="listing"
              type="button"
              aria-haspopup="dialog"
              onClick={() => openService(s)}
            >
              <span className={`avatar avatar--md avatar--tone${s.tone}`} aria-hidden="true">
                <ServiceIcon name={s.icon} />
              </span>
              <span className="listing__body">
                <span className="listing__name">{s.name}</span>
                {s.sub && <span className="listing__by">{s.sub}</span>}
                {s.line && <span className="listing__line">{s.line}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
