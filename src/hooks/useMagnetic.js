import { useEffect } from 'react';
import gsap from 'gsap';
import { useMotion } from '../app/providers/MotionProvider';

export function useMagnetic(ref, enabled = true, strength = 0.22) {
  const { motion, finePointer } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !motion || !finePointer) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3' });

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [ref, enabled, motion, finePointer, strength]);
}
