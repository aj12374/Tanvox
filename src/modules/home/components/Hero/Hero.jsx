import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../../app/providers/MotionProvider';
import { Button } from '../../../../components/common/Button/Button';
import { HERO_TRUST_ITEMS } from '../../data/homeData';
import { GlobeCanvas } from './GlobeCanvas';
import './Hero.css';

export function Hero() {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const globeEl = el.querySelector('.tanvox-home-hero-globe');
      const heroInner = el.querySelector('.tanvox-home-hero-hero-inner');
      if (globeEl && heroInner) {
        gsap.to(heroInner, {
          yPercent: -14,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to(globeEl, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section ref={sectionRef} className="tanvox-home-hero-hero" id="home">
      <GlobeCanvas />
      <div className="tanvox-home-hero-hero-aura" aria-hidden="true" />
      <div className="tanvox-home-hero-hero-gridlines" aria-hidden="true" />

      <div className="tanvox-home-hero-container tanvox-home-hero-hero-inner">
        <div className="tanvox-home-hero-hero-main">
          <h1 className="tanvox-home-hero-hero-title">
            <span className="tanvox-home-hero-line">
              <span className="tanvox-home-hero-line-in">We engineer</span>
            </span>
            <span className="tanvox-home-hero-line">
              <span className="tanvox-home-hero-line-in">
                <em className="tanvox-home-hero-serif">secure</em> digital
              </span>
            </span>
            <span className="tanvox-home-hero-line">
              <span className="tanvox-home-hero-line-in">
                products<span className="tanvox-home-hero-dot">.</span>
              </span>
            </span>
          </h1>

          <div className="tanvox-home-hero-hero-bottom">
            <p className="tanvox-home-hero-hero-copy">
              Tanvox Technologies designs and builds web platforms, mobile apps, AI systems and
              business software — with security designed in from the first line of code.
            </p>
            <div className="tanvox-home-hero-hero-ctas">
              <Button to="/#contact" variant="primary" arrow>
                Start a project
              </Button>
              <Button to="/#services" variant="ghost">
                Explore services
              </Button>
            </div>
          </div>
        </div>

        <div className="tanvox-home-hero-hero-meta">
          <div className="tanvox-home-hero-scroll-cue">
            <span className="tanvox-home-hero-scroll-line">
              <i />
            </span>{' '}
            Scroll to explore
          </div>
          <ul className="tanvox-home-hero-hero-trust">
            {HERO_TRUST_ITEMS.map((item) => (
              <li key={item.label}>
                <strong data-count={item.count} data-suffix={item.suffix}>
                  0
                </strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Floating glass chips */}
      <div className="tanvox-home-hero-hero-chip tanvox-home-hero-chip-1" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <div>
          <b>Threats blocked</b>
          <small>Realtime · 0 incidents</small>
        </div>
      </div>
      <div className="tanvox-home-hero-hero-chip tanvox-home-hero-chip-2" aria-hidden="true">
        <span className="tanvox-home-hero-chip-spark" />
        <div>
          <b>AI pipeline</b>
          <small>Deploy ready ✓</small>
        </div>
      </div>
    </section>
  );
}
