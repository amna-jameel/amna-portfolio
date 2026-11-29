import React, { useEffect, useRef } from 'react';

/**
 * Highly Realistic Smoke & Dust Dispersion Reveal
 * Tuned to Dark Burgundy (#130D12), Rose (#A85D78, #D9A7B8),
 * and Electric Lime (#B6FF59) accent sparks.
 */
export default function SmokeDispersionTransition({ onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Realistic volumetric smoke clouds in Burgundy + Rose tones
    const clouds = [];
    const numClouds = 28;
    const colors = [
      { r: 168, g: 93, b: 120, a: 0.35 },  // Primary Rose (#A85D78)
      { r: 217, g: 167, b: 184, a: 0.38 }, // Secondary Rose (#D9A7B8)
      { r: 41, g: 25, b: 35, a: 0.45 },    // Deep Burgundy (#291923)
      { r: 245, g: 239, b: 242, a: 0.25 }, // Soft Off-White
      { r: 182, g: 255, b: 89, a: 0.18 }   // Lime accent
    ];

    for (let i = 0; i < numClouds; i++) {
      const c = colors[i % colors.length];
      clouds.push({
        x: width * 0.5 + (Math.random() - 0.5) * (width * 0.35),
        y: height * 0.5 + (Math.random() - 0.5) * (height * 0.28),
        radius: Math.random() * 150 + 120,
        maxRadius: Math.random() * 520 + 400,
        vx: (Math.random() - 0.5) * 3.4,
        vy: (Math.random() - 0.5) * 2.6 - 0.4,
        growth: Math.random() * 4 + 3,
        opacity: c.a,
        r: c.r,
        g: c.g,
        b: c.b
      });
    }

    // Floating glowing dust particles
    const dusts = [];
    const numDust = 45;
    for (let i = 0; i < numDust; i++) {
      dusts.push({
        x: width * 0.5 + (Math.random() - 0.5) * (width * 0.5),
        y: height * 0.5 + (Math.random() - 0.5) * (height * 0.4),
        size: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 4.2,
        vy: (Math.random() - 0.5) * 3.8 - 0.6,
        opacity: Math.random() * 0.85 + 0.15,
        decay: Math.random() * 0.015 + 0.008,
        isLime: Math.random() > 0.6
      });
    }

    let frame = 0;
    const maxFrames = 72; // ~1.2s total duration for a crisp, punchy reveal

    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // 1. Dark Burgundy curtain dissipation: reveals the website cleanly underneath
      if (frame < 28) {
        const blackAlpha = Math.max(0, 1 - Math.pow(frame / 24, 1.2));
        ctx.fillStyle = `rgba(19, 13, 18, ${blackAlpha})`;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Volumetric smoke puffs
      clouds.forEach((cloud) => {
        cloud.x += cloud.vx;
        cloud.y += cloud.vy;
        cloud.radius = Math.min(cloud.maxRadius, cloud.radius + cloud.growth);

        if (frame > 14) {
          cloud.opacity = Math.max(0, cloud.opacity - 0.013);
        }

        if (cloud.opacity > 0.005) {
          const grad = ctx.createRadialGradient(
            cloud.x,
            cloud.y,
            cloud.radius * 0.08,
            cloud.x,
            cloud.y,
            cloud.radius
          );
          grad.addColorStop(0, `rgba(${cloud.r}, ${cloud.g}, ${cloud.b}, ${cloud.opacity})`);
          grad.addColorStop(0.5, `rgba(${cloud.r}, ${cloud.g}, ${cloud.b}, ${cloud.opacity * 0.4})`);
          grad.addColorStop(1, `rgba(${cloud.r}, ${cloud.g}, ${cloud.b}, 0)`);

          ctx.beginPath();
          ctx.fillStyle = grad;
          ctx.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 3. Floating dust sparks
      dusts.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.98;
        d.vy *= 0.98;

        if (frame > 18) {
          d.opacity = Math.max(0, d.opacity - d.decay);
        }

        if (d.opacity > 0.01) {
          ctx.beginPath();
          if (d.isLime) {
            ctx.fillStyle = `rgba(182, 255, 89, ${d.opacity})`;
            ctx.shadowColor = 'rgba(182, 255, 89, 0.9)';
          } else {
            ctx.fillStyle = `rgba(217, 167, 184, ${d.opacity})`;
            ctx.shadowColor = 'rgba(168, 93, 120, 0.8)';
          }
          ctx.shadowBlur = 5;
          ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (frame < maxFrames) {
        animId = requestAnimationFrame(loop);
      } else {
        if (onComplete) onComplete();
      }
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
