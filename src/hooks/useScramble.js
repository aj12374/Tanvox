import { useEffect } from 'react';
import { useMotion } from '../app/providers/MotionProvider';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+<>/';

export function useScramble(containerRef) {
  const { motion } = useMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !motion) return undefined;

    const els = [...container.querySelectorAll('[data-scramble]')];
    const cleanups = els.map((el) => {
      const original = el.textContent;
      let raf = null;

      const onEnter = () => {
        cancelAnimationFrame(raf);
        let frame = 0;
        const total = original.length * 2.2;
        const tick = () => {
          el.textContent = original
            .split('')
            .map((ch, i) =>
              ch === ' ' ? ' ' : i < frame / 2.2 ? original[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0]
            )
            .join('');
          frame++;
          if (frame <= total) {
            raf = requestAnimationFrame(tick);
          } else {
            el.textContent = original;
          }
        };
        tick();
      };

      el.addEventListener('mouseenter', onEnter);
      return () => {
        cancelAnimationFrame(raf);
        el.textContent = original;
        el.removeEventListener('mouseenter', onEnter);
      };
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [containerRef, motion]);
}
