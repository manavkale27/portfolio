import { useEffect, useRef } from 'react';
import lighthouseImg from '../assets/lighthouse.jpg';

interface LighthouseBeaconProps {
  variant?: 'intro' | 'nav';
  className?: string;
}

interface MistMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

/**
 * Glossy circular crystal portal framing the cliffside lighthouse with serene,
 * photorealistic volumetric fog beams, soft tungsten-amber Fresnel glow, and
 * tranquil dark-peace cinema atmosphere.
 */
export function LighthouseBeacon({ variant = 'intro', className = '' }: LighthouseBeaconProps) {
  const isNav = variant === 'nav';
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isNav) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 440;
    let height = canvas.clientHeight || 600;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = canvas.clientWidth || 440;
      height = canvas.clientHeight || 600;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes: MistMote[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.14 - 0.04,
      size: 0.65 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let angle = -0.35;

    // Multi-pass soft feathered light beam so edges dissolve naturally into night fog
    const drawFeatheredBeam = (
      lx: number,
      ly: number,
      dirAngle: number,
      beamLength: number,
      spread: number,
      intensity: number
    ) => {
      if (intensity <= 0.03) return;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(dirAngle);

      const passes = [
        { lenScale: 1.08, spreadScale: 1.85, alpha: 0.14 },
        { lenScale: 0.96, spreadScale: 1.18, alpha: 0.22 },
        { lenScale: 0.8, spreadScale: 0.58, alpha: 0.38 },
      ];

      for (let p = 0; p < passes.length; p++) {
        const pass = passes[p];
        const len = beamLength * pass.lenScale;
        const halfH = len * spread * pass.spreadScale;
        const grad = ctx.createLinearGradient(0, 0, len, 0);
        grad.addColorStop(0, `rgba(255, 246, 218, ${pass.alpha * 1.45 * intensity})`);
        grad.addColorStop(0.16, `rgba(255, 206, 110, ${pass.alpha * intensity})`);
        grad.addColorStop(0.5, `rgba(176, 198, 224, ${pass.alpha * 0.38 * intensity})`);
        grad.addColorStop(1, 'rgba(130, 160, 196, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, -1.2);
        ctx.lineTo(len, -halfH);
        ctx.quadraticCurveTo(len * 1.04, 0, len, halfH);
        ctx.lineTo(0, 1.2);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const lx = width * 0.635;
      const ly = height * 0.262;

      // Slow, serene coastal lighthouse sweep speed
      angle += 0.012;
      const primaryForward = Math.max(0, Math.sin(angle));
      const secondaryForward = Math.max(0, Math.sin(angle + Math.PI));
      const cameraFlash = Math.pow(Math.max(primaryForward, secondaryForward), 3.6);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const sweepX1 = Math.cos(angle);
      const sweepY1 = Math.sin(angle) * 0.12;
      const dir1 = Math.atan2(sweepY1, sweepX1);
      const vis1 = 0.34 + 0.66 * Math.abs(sweepX1);
      drawFeatheredBeam(lx, ly, dir1, width * 0.92, 0.22, vis1);

      const sweepX2 = Math.cos(angle + Math.PI);
      const sweepY2 = Math.sin(angle + Math.PI) * 0.12;
      const dir2 = Math.atan2(sweepY2, sweepX2);
      const vis2 = 0.22 + 0.42 * Math.abs(sweepX2);
      drawFeatheredBeam(lx, ly, dir2, width * 0.78, 0.2, vis2);

      // Quiet drifting sea-mist droplets catching soft beam glow
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx;
        m.y += m.vy;
        m.phase += 0.028;
        if (m.x < 0) m.x = width;
        if (m.x > width) m.x = 0;
        if (m.y < 0) m.y = height * 0.7;

        const distFromLantern = Math.hypot(m.x - lx, m.y - ly);
        const angleToMote = Math.atan2(m.y - ly, m.x - lx);
        const aligned =
          Math.max(Math.cos(angleToMote - dir1), Math.cos(angleToMote - dir2)) > 0.91;

        const proximity = Math.max(0, 1 - distFromLantern / (width * 0.85));
        const glint = aligned
          ? 0.35 + 0.45 * Math.sin(m.phase * 1.6)
          : 0.08 + 0.1 * Math.sin(m.phase);

        ctx.globalAlpha = proximity * glint;
        ctx.fillStyle = aligned ? '#FFF5D6' : '#9EB6D2';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (aligned ? 1.2 : 0.85), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Soft warm tungsten Fresnel bulb atmospheric bloom (no harsh edges)
      const bloomR = width * (0.17 + cameraFlash * 0.11);
      const bloom = ctx.createRadialGradient(lx, ly, 1, lx, ly, bloomR);
      bloom.addColorStop(0, 'rgba(255, 252, 240, 0.96)');
      bloom.addColorStop(0.12, `rgba(255, 214, 125, ${0.65 + cameraFlash * 0.22})`);
      bloom.addColorStop(0.38, `rgba(226, 154, 42, ${0.22 + cameraFlash * 0.18})`);
      bloom.addColorStop(1, 'rgba(226, 154, 42, 0)');
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(lx, ly, bloomR, 0, Math.PI * 2);
      ctx.fill();

      // Subtle, soft cinema anamorphic lens streak
      const flareWidth = width * (0.22 + cameraFlash * 0.42);
      const anamorphic = ctx.createLinearGradient(
        lx - flareWidth,
        ly,
        lx + flareWidth,
        ly
      );
      anamorphic.addColorStop(0, 'rgba(176, 212, 255, 0)');
      anamorphic.addColorStop(0.38, `rgba(205, 224, 248, ${0.08 + cameraFlash * 0.24})`);
      anamorphic.addColorStop(0.5, `rgba(255, 246, 218, ${0.35 + cameraFlash * 0.4})`);
      anamorphic.addColorStop(0.62, `rgba(205, 224, 248, ${0.08 + cameraFlash * 0.24})`);
      anamorphic.addColorStop(1, 'rgba(176, 212, 255, 0)');
      ctx.fillStyle = anamorphic;
      ctx.beginPath();
      ctx.ellipse(lx, ly, flareWidth, 1.2 + cameraFlash * 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Delicate optical glow cross (softened so it feels photographic)
      const starSize = 10 + cameraFlash * 14;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.globalAlpha = 0.4 + cameraFlash * 0.45;
      ctx.fillStyle = '#FFF9E8';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? starSize : starSize * 0.12;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Gentle warm amber sheen kissing the misty ocean waves below
      const seaGlow = ctx.createRadialGradient(
        width * 0.24,
        height * 0.65,
        2,
        width * 0.24,
        height * 0.65,
        width * 0.3
      );
      seaGlow.addColorStop(0, `rgba(255, 198, 102, ${0.05 + cameraFlash * 0.09})`);
      seaGlow.addColorStop(1, 'rgba(255, 198, 102, 0)');
      ctx.fillStyle = seaGlow;
      ctx.beginPath();
      ctx.arc(width * 0.24, height * 0.65, width * 0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isNav]);

  return (
    <div
      className={`relative overflow-hidden rounded-full border bg-[#02050B] ${
        isNav
          ? 'border-[#B0C4DE]/35 shadow-[0_0_20px_rgba(176,196,222,0.18),0_0_14px_rgba(255,183,3,0.22),inset_0_1px_1px_rgba(255,255,255,0.25)]'
          : 'border-[#B0C4DE]/25 shadow-[0_24px_90px_rgba(0,0,0,0.85),0_0_90px_rgba(176,196,222,0.12),0_0_60px_rgba(255,183,3,0.16)]'
      } ${className}`}
    >
      {/* Aspect-locked image wrapper so lantern optics stay aligned at every scale */}
      <div className="relative w-full aspect-[747/1024] -top-[10%]">
        <img
          src={lighthouseImg}
          alt="Moody cliffside lighthouse shining in the night mist"
          className="h-full w-full object-cover brightness-[0.94] contrast-[1.06] select-none"
          draggable={false}
        />

        {/* Deep dark-peace cinema vignette around edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 52% 40%, transparent 36%, rgba(2, 5, 11, 0.78) 100%)',
          }}
        />

        {/* Real-time volumetric Fresnel cinema light canvas for intro */}
        {!isNav && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        )}

        {/* Lightweight serene sweeping lantern for docked Navbar badge */}
        {isNav && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{ left: '63.5%', top: '26.2%' }}
          >
            <div
              className="animate-lighthouse-beam absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
              style={{ width: '74px', height: '22px' }}
            >
              <div
                className="absolute right-1/2 top-1/2 -translate-y-1/2 h-full w-1/2 origin-right"
                style={{
                  background:
                    'radial-gradient(ellipse 100% 45% at 100% 50%, rgba(255,248,220,0.88) 0%, rgba(255,194,76,0.38) 38%, transparent 100%)',
                }}
              />
              <div
                className="absolute left-1/2 top-1/2 -translate-y-1/2 h-full w-1/2 origin-left"
                style={{
                  background:
                    'radial-gradient(ellipse 100% 45% at 0% 50%, rgba(255,248,220,0.85) 0%, rgba(255,194,76,0.34) 38%, transparent 100%)',
                }}
              />
            </div>

            <div
              className="animate-lighthouse-flare absolute top-0 left-0 rounded-full"
              style={{
                width: '28px',
                height: '28px',
                background:
                  'radial-gradient(circle, rgba(255,252,240,0.96) 0%, rgba(255,210,112,0.65) 28%, rgba(226,154,42,0.18) 56%, transparent 76%)',
              }}
            />
          </div>
        )}
      </div>

      {/* Glossy curved crystal lens dome sheen over the entire circular portal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'linear-gradient(138deg, rgba(255,255,255,0.22) 0%, rgba(220,235,255,0.06) 24%, transparent 48%, rgba(2,5,11,0.38) 100%)',
          boxShadow:
            'inset 0 1.5px 2px rgba(255,255,255,0.32), inset 0 -10px 24px rgba(0,0,0,0.65)',
        }}
      />
    </div>
  );
}
