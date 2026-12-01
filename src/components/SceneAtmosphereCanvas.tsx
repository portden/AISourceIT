import { useEffect, useRef } from 'react';

interface SceneAtmosphereCanvasProps {
  courseId: string;
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

export function SceneAtmosphereCanvas({
  courseId,
  reducedMotion,
}: SceneAtmosphereCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 0.173) % 1,
      y: (i * 0.291) % 1,
      vx:
        courseId === 'prompt-creative'
          ? -0.012 - (i % 4) * 0.004
          : 0.008 + (i % 5) * 0.003,
      vy:
        courseId === 'ai-engineering'
          ? -0.014 - (i % 3) * 0.005
          : 0.005 + (i % 4) * 0.003,
      r: 1.4 + (i % 4) * 1.1,
      alpha: 0.14 + (i % 5) * 0.06,
      phase: i * 0.85,
      warm: i % 3 === 0,
    }));

    let isVisible = false;
    let disposed = false;
    let rafId = 0;
    const startTime = performance.now();

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(Math.round(rect.width * dpr), 240);
      const h = Math.max(Math.round(rect.height * dpr), 150);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        const nextVisible = entries[0]?.isIntersecting ?? false;
        if (nextVisible && !isVisible && !disposed) {
          isVisible = true;
          rafId = requestAnimationFrame(draw);
        } else {
          isVisible = nextVisible;
          if (!nextVisible && rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const draw = () => {
      if (disposed) return;
      if (isVisible) {
        const t = (performance.now() - startTime) / 1000;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        if (courseId === 'prompt-creative') {
          // Warm afternoon sunbeams sweeping gently from upper-right loft window
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          for (let b = 0; b < 3; b++) {
            const shift = Math.sin(t * 0.45 + b * 1.4) * w * 0.035;
            const x0 = w * (0.68 + b * 0.14) + shift;
            const grad = ctx.createLinearGradient(x0, 0, x0 - w * 0.42, h);
            grad.addColorStop(0, 'rgba(255, 236, 198, 0.16)');
            grad.addColorStop(0.55, 'rgba(255, 224, 172, 0.06)');
            grad.addColorStop(1, 'rgba(255, 224, 172, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(x0, 0);
            ctx.lineTo(x0 + w * 0.11, 0);
            ctx.lineTo(x0 - w * 0.28, h);
            ctx.lineTo(x0 - w * 0.44, h);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        } else if (courseId === 'ai-automation') {
          // Crisp architectural glass reflection sweep across glass corridor partition
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const cycle = (t * 0.22) % 1.8;
          const xStart = w * (-0.3 + cycle);
          const grad = ctx.createLinearGradient(xStart, 0, xStart + w * 0.24, h);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.5, 'rgba(186, 236, 255, 0.2)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(xStart + w * 0.14, 0);
          ctx.lineTo(xStart + w * 0.3, 0);
          ctx.lineTo(xStart + w * 0.08, h);
          ctx.lineTo(xStart - w * 0.08, h);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else if (courseId === 'ai-engineering') {
          // Warm amber desk-lamp volumetric flicker + cool cyan dual-monitor bounce
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const lampPulse = 0.26 + 0.08 * Math.sin(t * 2.1) + 0.03 * Math.sin(t * 5.7);
          const lx = w * 0.085;
          const ly = h * 0.21;
          const lampGrad = ctx.createRadialGradient(lx, ly, 2, lx, ly, w * 0.26);
          lampGrad.addColorStop(0, `rgba(255, 178, 86, ${lampPulse})`);
          lampGrad.addColorStop(0.45, `rgba(245, 130, 32, ${lampPulse * 0.35})`);
          lampGrad.addColorStop(1, 'rgba(245, 130, 32, 0)');
          ctx.fillStyle = lampGrad;
          ctx.fillRect(0, 0, w * 0.45, h * 0.65);

          const monPulse = 0.14 + 0.06 * Math.sin(t * 1.4 + 1.0);
          const mx = w * 0.32;
          const my = h * 0.48;
          const monGrad = ctx.createRadialGradient(mx, my, 4, mx, my, w * 0.3);
          monGrad.addColorStop(0, `rgba(56, 189, 248, ${monPulse})`);
          monGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = monGrad;
          ctx.fillRect(0, h * 0.12, w * 0.68, h * 0.85);
          ctx.restore();
        } else {
          // Executive penthouse skyline daylight reflection sweep
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const sweepX = w * (0.1 + ((t * 0.14) % 1) * 0.7);
          const skyGrad = ctx.createRadialGradient(sweepX, h * 0.25, 10, sweepX, h * 0.25, w * 0.45);
          skyGrad.addColorStop(0, 'rgba(224, 246, 255, 0.15)');
          skyGrad.addColorStop(1, 'rgba(224, 246, 255, 0)');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w * 0.72, h * 0.72);
          ctx.restore();
        }

        // Subtle floating ambient dust/light motes
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (const p of particles) {
          const px = (((p.x + p.vx * t) % 1) + 1) % 1;
          const py = (((p.y + p.vy * t) % 1) + 1) % 1;
          const fade = 0.45 + 0.55 * Math.sin(t * 1.6 + p.phase);
          const color =
            courseId === 'prompt-creative'
              ? `rgba(255, 232, 184, ${p.alpha * fade})`
              : p.warm
              ? `rgba(245, 130, 32, ${p.alpha * fade * 0.85})`
              : `rgba(107, 214, 255, ${p.alpha * fade})`;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px * w, py * h, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (isVisible && !disposed) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    // Wait for IntersectionObserver before starting 60fps loop

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [courseId, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
