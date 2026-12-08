import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  angle: number;
  spin: number;
  color: string;
  alpha: number;
}

const PALETTE = [
  '#FF6B00', // Solar Amber (primary)
  '#FF6B00',
  '#F59E0B', // Warm Amber
  '#FFA043', // Light Solar
  '#10B981', // Accent Emerald
  '#38BDF8', // Telemetry Cyan
];

/**
 * Global fixed-viewport Swarm particle canvas reacting to cursor proximity and scroll velocity.
 */
export const SwarmParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 28 : 56;
    const particles: Particle[] = Array.from({ length: count }, () => {
      const speed = 0.18 + Math.random() * 0.38;
      const dir = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(dir) * speed,
        vy: Math.sin(dir) * speed,
        baseVx: Math.cos(dir) * speed,
        baseVy: Math.sin(dir) * speed,
        size: 3.5 + Math.random() * 4.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.16 + Math.random() * 0.24,
      };
    });

    const pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-18, Math.min(18, scrollVelocity + delta * 0.08));
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reducedMotion) {
          // Cursor magnetic deflection
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 150;
            if (distSq > 1 && distSq < radius * radius) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 0.45;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Smooth relax back to base drift + scroll velocity kick
          p.vx += (p.baseVx - p.vx) * 0.03;
          p.vy += (p.baseVy - scrollVelocity * 0.25 - p.vy) * 0.04;

          p.x += p.vx;
          p.y += p.vy;

          // Subtle orientation toward movement vector
          const targetAngle = Math.atan2(p.vy, p.vx);
          p.angle += (targetAngle - p.angle) * 0.06 + p.spin;

          // Seamless wrap around viewport
          const pad = 20;
          if (p.x < -pad) p.x = width + pad;
          if (p.x > width + pad) p.x = -pad;
          if (p.y < -pad) p.y = height + pad;
          if (p.y > height + pad) p.y = -pad;
        }

        // Draw crisp triangular shard matching the reference Swarm aesthetic
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(p.size * 1.4, 0);
        ctx.lineTo(-p.size * 0.9, -p.size * 0.65);
        ctx.lineTo(-p.size * 0.45, 0);
        ctx.lineTo(-p.size * 0.9, p.size * 0.65);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      scrollVelocity *= 0.9;
    };

    let rafId = 0;
    const loop = () => {
      drawParticles();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    loop();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none"
    />
  );
};

export default SwarmParticles;
