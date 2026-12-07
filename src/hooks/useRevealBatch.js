import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '../app/providers/MotionProvider';

export function cardReveal(selector, scope, extra) {
  const root = scope || document;
  const els = [...root.querySelectorAll(selector)];
  if (!els.length) return;
  gsap.set(els, { opacity: 0, y: 48 });
  ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.09,
        ease: 'power3.out',
        overwrite: true,
      });
      if (extra) extra(batch);
    },
  });
}

export function useRevealBatch(containerRef, deps = []) {
  const { motion } = useMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!motion || !el) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch(el.querySelectorAll('[class*="-reveal"]'), {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: true,
          }),
      });
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion, containerRef, ...deps]);
}
