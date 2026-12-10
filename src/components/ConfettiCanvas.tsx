import { useCallback, useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  trigger: number;
  variant?: 'pastel' | 'hearts';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
  age: number;
  shape: 'circle' | 'ribbon' | 'heart';
}

const GOLD_PALETTE = [
  '#D4AF37', // Classic metallic gold
  '#F5DC8E', // Luminous champagne gold
  '#FFF5D6', // Warm ivory shimmer
  '#C4963B', // Antique bronze gold
  '#E8BE82', // Rose-champagne gold
  '#F7EFE2', // Soft pearl cream
];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.15, 0, size);
  ctx.bezierCurveTo(
    0,
    (size + topCurveHeight) / 1.15,
    size / 2,
    (size + topCurveHeight) / 2,
    size / 2,
    topCurveHeight
  );
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

export function ConfettiCanvas({
  trigger,
  variant = 'pastel',
  className = '',
}: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = Math.max(Math.round(rect.width * dpr), 1);
      const targetHeight = Math.max(Math.round(rect.height * dpr), 1);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const width = rect.width || window.innerWidth;
      const height = rect.height || window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      const remaining: Particle[] = [];
      for (const p of particlesRef.current) {
        p.age += 1;
        p.vx *= 0.988;
        p.vy += variant === 'hearts' ? 0.08 : 0.11;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.age > 85) {
          p.alpha = Math.max(0, p.alpha - 0.012);
        }

        if (p.alpha > 0.02 && p.y < height + 50) {
          remaining.push(p);
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'heart') {
            ctx.translate(0, -p.size / 2);
            drawHeart(ctx, p.size);
          } else if (p.shape === 'ribbon') {
            ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.5);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      particlesRef.current = remaining;

      if (remaining.length > 0) {
        rafRef.current = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(render);
  }, [variant]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (trigger <= 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight;

    const count = variant === 'hearts' ? 76 : 110;
    const newParticles: Particle[] = Array.from({ length: count }, (_, idx) => {
      // Spawn across center + subtle left/right cannons for rich coverage on mobile & desktop
      const originGroup = idx % 3;
      const originX =
        variant === 'hearts'
          ? width * 0.5
          : originGroup === 0
            ? width * 0.5
            : originGroup === 1
              ? width * 0.22
              : width * 0.78;
      const originY = variant === 'hearts' ? height * 0.46 : height * 0.36;

      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.55;
      const speed = 3.2 + Math.random() * 7.2;

      return {
        x: originX + (Math.random() - 0.5) * 36,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (variant === 'hearts' ? 3.8 : 4.2),
        size: variant === 'hearts' ? 11 + Math.random() * 10 : 7 + Math.random() * 7,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        age: 0,
        shape:
          variant === 'hearts'
            ? Math.random() > 0.18
              ? 'heart'
              : 'circle'
            : Math.random() > 0.38
              ? 'ribbon'
              : 'circle',
      };
    });

    particlesRef.current = [...particlesRef.current, ...newParticles];
    startLoop();
  }, [startLoop, trigger, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${className}`}
    />
  );
}
