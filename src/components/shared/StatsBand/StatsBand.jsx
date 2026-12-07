import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { countUpElement, formatCount, useMotion } from '../../../app/providers/MotionProvider';
import './StatsBand.css';

export function StatsBand({ items }) {
  const bandRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return undefined;

    const counters = [...band.querySelectorAll('[data-count]')];
    if (!motion) {
      counters.forEach((el) => {
        el.textContent = formatCount(el, parseFloat(el.dataset.count || '0'));
      });
      return undefined;
    }

    const triggers = counters.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => countUpElement(el),
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
      counters.forEach((el) => {
        el._counted = false;
      });
    };
  }, [motion]);

  return (
    <div ref={bandRef} className="tanvox-shared-stats-band-stats-band">
      {items.map((stat) => (
        <div key={stat.label} className="tanvox-shared-stats-band-stat tanvox-shared-stats-band-reveal">
          <strong>
            <span data-count={stat.count} data-decimals={stat.decimals}>
              0
            </span>
            {stat.suffix}
          </strong>
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
