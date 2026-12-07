import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../app/providers/MotionProvider';
import './CtaTitle.css';

export function CtaSection({ id, className = '', children }) {
  const sectionRef = useRef(null);
  const { motion } = useMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      const title = el.querySelector('.tanvox-shared-cta-title-cta-title');
      const aura = el.querySelector('.tanvox-shared-cta-title-cta-aura');
      if (title) {
        gsap.fromTo(
          el.querySelectorAll('.tanvox-shared-cta-title-cta-line'),
          { yPercent: 70, opacity: 0, scale: 0.92 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
            stagger: 0.15,
            scrollTrigger: {
              trigger: title,
              start: 'top 95%',
              end: 'top 45%',
              scrub: 0.8,
            },
          }
        );
      }
      if (aura) {
        gsap.fromTo(
          aura,
          { scale: 0.6, opacity: 0.3 },
          {
            scale: 1.1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'center center',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [motion]);

  return (
    <section
      ref={sectionRef}
      className={`tanvox-shared-cta-title-cta tanvox-shared-cta-title-section ${className}`.trim()}
      id={id}
    >
      <div className="tanvox-shared-cta-title-cta-aura" aria-hidden="true" />
      <div className="tanvox-shared-cta-title-container">
        <h2 className="tanvox-shared-cta-title-cta-title">
          <span className="tanvox-shared-cta-title-cta-line">Let&apos;s build</span>
          <span className="tanvox-shared-cta-title-cta-line">
            <em className="tanvox-shared-cta-title-serif">what&apos;s next.</em>
          </span>
        </h2>
        {children}
      </div>
    </section>
  );
}
