import { useEffect, useRef } from 'react';

export default function HeroAmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 1;
    let height = 1;

    const updateSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const COUNT = 75;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -(0.12 + Math.random() * 0.28),
      vy: (Math.random() - 0.5) * 0.22,
      size: 0.9 + Math.random() * 1.6,
      alpha: 0.18 + Math.random() * 0.45,
      isWarm: Math.random() < 0.72,
      phaseOffset: Math.random() * Math.PI * 2,
    }));

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const isSteelPhase = elapsed < 700;
      const isBurstPhase = elapsed >= 700 && elapsed < 3600;
      const speedMult = isBurstPhase ? 1.55 : 1;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx * speedMult;
        p.y += p.vy * speedMult + Math.sin(now * 0.0008 + p.phaseOffset) * 0.08;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const twinkle = 0.7 + Math.sin(now * 0.002 + p.phaseOffset) * 0.3;
        const a = p.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (isSteelPhase) {
          ctx.fillStyle = `rgba(180, 184, 194, ${(a * 0.7).toFixed(3)})`;
        } else if (p.isWarm) {
          ctx.fillStyle = `rgba(255, 78, 42, ${a.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${(a * 0.55).toFixed(3)})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
    />
  );
}
