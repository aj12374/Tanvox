import { useEffect, useRef } from 'react';
import { useMotion } from '../../../../app/providers/MotionProvider';

export function GlobeCanvas() {
  const canvasRef = useRef(null);
  const { reduce, finePointer } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const N = window.innerWidth < 700 ? 750 : 1500;
    const GA = Math.PI * (3 - Math.sqrt(5));
    const pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * GA;
      pts.push({
        x: Math.cos(th) * r,
        y,
        z: Math.sin(th) * r,
        hot: Math.random() < 0.035,
        ph: Math.random() * 6.28,
      });
    }

    const hot = pts.filter((p) => p.hot);
    const pairs = [];
    for (let i = 0; i < hot.length; i++) {
      for (let j = i + 1; j < hot.length; j++) {
        const a = hot[i];
        const b = hot[j];
        if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.55) {
          pairs.push([a, b]);
        }
      }
    }

    let w = 0;
    let h = 0;
    let rotY = 0;
    let tiltX = -0.32;
    let tx = -0.32;
    let extraY = 0;
    let ty = 0;
    let visible = true;
    let t = 0;
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      tx = -0.32 + (e.clientY / window.innerHeight - 0.5) * 0.5;
      ty = (e.clientX / window.innerWidth - 0.5) * 0.9;
    };

    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    function project(p, cy, sy, cx, sx) {
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      return { x: x1, y: p.y * cx - z1 * sx, z: p.y * sx + z1 * cx };
    }

    function frame() {
      if (visible && w > 0 && h > 0) {
        t += 0.016;
        rotY += reduce ? 0 : 0.0016;
        tiltX += (tx - tiltX) * 0.04;
        extraY += (ty - extraY) * 0.04;
        const a = rotY + extraY;
        const cy = Math.cos(a);
        const sy = Math.sin(a);
        const cx = Math.cos(tiltX);
        const sx = Math.sin(tiltX);
        const R = Math.min(w, h) * 0.4;
        const ox = w / 2;
        const oy = h / 2;
        ctx.clearRect(0, 0, w, h);

        const g = ctx.createRadialGradient(ox, oy, R * 0.6, ox, oy, R * 1.25);
        g.addColorStop(0, 'rgba(227,38,59,0)');
        g.addColorStop(0.75, 'rgba(227,38,59,0.07)');
        g.addColorStop(1, 'rgba(227,38,59,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, R * 1.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(-0.35);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 1.28, R * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        const oa = t * 0.5;
        ctx.fillStyle = '#ff4d5e';
        ctx.shadowColor = '#ff4d5e';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(Math.cos(oa) * R * 1.28, Math.sin(oa) * R * 0.32, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        for (let i = 0; i < N; i++) {
          if (pts[i].hot) continue;
          const p = project(pts[i], cy, sy, cx, sx);
          const depth = (p.z + 1) / 2;
          const size = 0.5 + depth * 1.3;
          ctx.fillStyle = `rgba(214,220,236,${0.06 + depth * depth * 0.6})`;
          ctx.fillRect(ox + p.x * R - size / 2, oy + p.y * R - size / 2, size, size);
        }

        ctx.lineWidth = 0.8;
        for (const [A, B] of pairs) {
          const pa = project(A, cy, sy, cx, sx);
          const pb = project(B, cy, sy, cx, sx);
          const d = Math.min(pa.z, pb.z);
          if (d < -0.1) continue;
          ctx.strokeStyle = `rgba(255,77,94,${0.08 + d * 0.32})`;
          ctx.beginPath();
          ctx.moveTo(ox + pa.x * R, oy + pa.y * R);
          ctx.lineTo(ox + pb.x * R, oy + pb.y * R);
          ctx.stroke();
        }

        for (const H of hot) {
          const p = project(H, cy, sy, cx, sx);
          const depth = (p.z + 1) / 2;
          if (depth < 0.35) continue;
          const pulse = 1 + Math.sin(t * 2.4 + H.ph) * 0.35;
          ctx.fillStyle = `rgba(255,77,94,${0.25 * depth})`;
          ctx.beginPath();
          ctx.arc(ox + p.x * R, oy + p.y * R, 5.5 * pulse * depth, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255,120,130,${0.5 + depth * 0.5})`;
          ctx.beginPath();
          ctx.arc(ox + p.x * R, oy + p.y * R, 1.9 * depth + 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      if (finePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [reduce, finePointer]);

  return <canvas ref={canvasRef} className="tanvox-home-hero-globe" aria-hidden="true" />;
}
