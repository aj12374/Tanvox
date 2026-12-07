import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMotion } from '../../../app/providers/MotionProvider';

export function Marquee({
  children,
  speed = 1,
  pauseOnHover = false,
  className = '',
}) {
  const containerRef = useRef(null);
  const baseTrackRef = useRef(null);
  const [trackCount, setTrackCount] = useState(1);
  const { motion, finePointer, scrollVelRef } = useMotion();

  useEffect(() => {
    const el = containerRef.current;
    const base = baseTrackRef.current;
    if (!el || !base || !motion) return undefined;

    let width = 0;
    let x = 0;
    let boost = 0;
    let hover = 1;
    let hoverTarget = 1;
    let on = true;

    const fill = () => {
      const w = base.offsetWidth;
      width = w;
      if (!w) return;
      const needed = Math.min(14, Math.max(1, Math.ceil((window.innerWidth + w * 2) / w)));
      setTrackCount((prev) => (prev !== needed ? needed : prev));
    };

    fill();

    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(fill);
      ro.observe(base);
    }
    window.addEventListener('resize', fill);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fill);
    }

    const onEnter = () => {
      hoverTarget = 0;
    };
    const onLeave = () => {
      hoverTarget = 1;
    };

    if (pauseOnHover && finePointer) {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    }

    const io = new IntersectionObserver(([entry]) => {
      on = entry.isIntersecting;
    });
    io.observe(el);

    const tick = (_time, delta) => {
      if (!width || !on) return;
      const dt = Math.min(delta, 50) / 16.667;
      const vel = scrollVelRef.current || 0;
      boost += (Math.min(Math.abs(vel), 60) * 0.08 - boost) * 0.08;
      hover += (hoverTarget - hover) * 0.1;
      x -= (0.7 + boost) * speed * dt * hover;
      x = gsap.utils.wrap(-width, 0, x);
      const tf = `translate3d(${x}px,0,0)`;
      for (const tr of el.children) {
        tr.style.transform = tf;
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', fill);
      if (pauseOnHover && finePointer) {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      }
    };
  }, [motion, finePointer, pauseOnHover, speed, scrollVelRef]);

  return (
    <div
      ref={containerRef}
      className={`tanvox-shared-marquee-band-marquee ${className}`.trim()}
      data-speed={speed}
      data-pause={pauseOnHover ? '' : undefined}
    >
      <div ref={baseTrackRef} className="tanvox-shared-marquee-band-marquee-track">
        {children}
      </div>
      {Array.from({ length: Math.max(0, trackCount - 1) }).map((_, i) => (
        <div key={i} className="tanvox-shared-marquee-band-marquee-track" aria-hidden="true">
          {children}
        </div>
      ))}
    </div>
  );
}
