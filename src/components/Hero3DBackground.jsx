import React, { useRef, useEffect } from 'react';

/**
 * 3D Perspective Architectural Grid Background
 *
 * Renders an infinite perspective architectural grid plane extending to the horizon
 * with soft rose/burgundy lighting, subtle horizon glow, depth lines,
 * and mouse parallax / scroll movement for an immersive spatial feel.
 */
export default function Hero3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const onResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    let offsetZ = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / width - 0.5) * 50;
      mouseY = ((e.clientY - rect.top) / height - 0.5) * 20;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Horizon line position (around 42% from top)
    const horizonRatio = 0.45;

    const render = () => {
      offsetZ = (offsetZ + 0.45) % 40;

      ctx.clearRect(0, 0, width, height);

      const horizonY = height * horizonRatio + mouseY * 0.5;
      const vanishingX = width * 0.5 + mouseX;

      // 1. Soft atmospheric gradient over the horizon
      const horizonGlow = ctx.createRadialGradient(
        vanishingX,
        horizonY,
        10,
        vanishingX,
        horizonY,
        width * 0.65
      );
      horizonGlow.addColorStop(0, 'rgba(168, 93, 120, 0.22)'); // Primary Rose
      horizonGlow.addColorStop(0.35, 'rgba(41, 25, 35, 0.15)'); // Dark Burgundy
      horizonGlow.addColorStop(1, 'rgba(19, 13, 18, 0)');
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Perspective Floor Grid (Architectural plane extending into depth)
      ctx.save();
      ctx.lineWidth = 1;

      // Depth horizontal lines (spaced logarithmically for authentic 3D perspective)
      const numHorizLines = 26;
      for (let i = 1; i <= numHorizLines; i++) {
        // Perspective curve
        const progress = (i * 40 - offsetZ) / (numHorizLines * 40);
        if (progress <= 0 || progress > 1) continue;

        const y = horizonY + Math.pow(progress, 2.6) * (height - horizonY);
        const alpha = Math.min(0.38, Math.pow(progress, 1.5) * 0.45);

        ctx.strokeStyle = `rgba(217, 167, 184, ${alpha})`; // Soft Rose line
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Perspective vertical rays converging to vanishing point
      const numRays = 34;
      const spread = width * 2.2;
      for (let i = -numRays / 2; i <= numRays / 2; i++) {
        const bottomX = vanishingX + (i * (spread / numRays));
        const alpha = Math.max(0.04, 0.35 - Math.abs(i) / (numRays / 2) * 0.28);

        ctx.strokeStyle = `rgba(168, 93, 120, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(vanishingX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // 3. Subtle floating luminous dust motes along the floor plane
      const time = Date.now() * 0.001;
      for (let p = 0; p < 18; p++) {
        const px = (vanishingX + Math.sin(time + p * 2.1) * (width * 0.4)) % width;
        const py = horizonY + 30 + (Math.cos(time * 0.8 + p) * 0.5 + 0.5) * (height - horizonY - 60);
        const pAlpha = 0.25 + Math.sin(time * 2 + p) * 0.15;

        ctx.fillStyle = `rgba(217, 167, 184, ${pAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Top and bottom smooth vignette blend into Dark Burgundy background (#130D12)
      const topVignette = ctx.createLinearGradient(0, 0, 0, height * 0.3);
      topVignette.addColorStop(0, '#130D12');
      topVignette.addColorStop(1, 'rgba(19, 13, 18, 0)');
      ctx.fillStyle = topVignette;
      ctx.fillRect(0, 0, width, height * 0.3);

      const bottomVignette = ctx.createLinearGradient(0, height * 0.7, 0, height);
      bottomVignette.addColorStop(0, 'rgba(19, 13, 18, 0)');
      bottomVignette.addColorStop(1, '#130D12');
      ctx.fillStyle = bottomVignette;
      ctx.fillRect(0, height * 0.7, width, height * 0.3);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
