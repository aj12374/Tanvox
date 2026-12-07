import { Fragment } from 'react';
import { Marquee } from './Marquee';
import './MarqueeBand.css';

export function MarqueeBand({ items, ariaLabel, speed = 1 }) {
  return (
    <section className="tanvox-shared-marquee-band-band" aria-label={ariaLabel}>
      <Marquee speed={speed}>
        {items.map((item, idx) => (
          <Fragment key={`${item.text}-${idx}`}>
            <span className={item.serif ? 'tanvox-shared-marquee-band-serif' : undefined}>{item.text}</span>
            <i>✦</i>
          </Fragment>
        ))}
      </Marquee>
    </section>
  );
}
