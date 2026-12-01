import Link from 'next/link';
import { FEATURES } from '@/data/features';
import { ALL_FEATURES, firstTier, PACKAGES, TIERS, type Tier } from '@/data/packages';
import TermButton from '../jargon/TermButton';
import { CheckIcon } from '../site/icons';

const RANK: Record<Tier, number> = { bronze: 0, silver: 1, gold: 2 };

/** All 18 protections against the three tiers; the current tier's column is highlighted. */
export default function CompareTable({ current }: { current: Tier }) {
  return (
    <div className="compare" role="region" aria-label="Package comparison" tabIndex={0}>
      <table>
        <caption className="visually-hidden">Which protections each package includes</caption>
        <thead>
          <tr>
            <th scope="col">Protection</th>
            {TIERS.map((t) => (
              <th key={t} scope="col" className={t === current ? 'is-current' : undefined}>
                {t === current ? (
                  <span className="compare__tier">
                    {PACKAGES[t].name}
                    <span className="compare__price">{PACKAGES[t].price}</span>
                  </span>
                ) : (
                  <Link className="compare__tier" href={`/packages/${t}/`}>
                    {PACKAGES[t].name}
                    <span className="compare__price">{PACKAGES[t].price}</span>
                  </Link>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody data-stagger="35">
          {ALL_FEATURES.map((k) => {
            const from = RANK[firstTier(k)];
            return (
              <tr key={k}>
                <th scope="row">
                  <TermButton term={k}>{FEATURES[k].title}</TermButton>
                </th>
                {TIERS.map((t) => (
                  <td key={t} className={t === current ? 'is-current' : undefined}>
                    {RANK[t] >= from ? (
                      <>
                        <CheckIcon />
                        <span className="visually-hidden">Included</span>
                      </>
                    ) : (
                      <span className="compare__no">
                        <span aria-hidden="true">&ndash;</span>
                        <span className="visually-hidden">Not included</span>
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
