import React from 'react';
import { useCurrentFrame } from 'remotion';

interface Particle {
  id: number;
  x: number;
  y: number;
  r: number;
  speed: number;
  opacity: number;
  gradId: string;
  drift: number;
  delay: number;
}

const GRADS = ['glow-ice', 'glow-sapphire', 'glow-gold', 'glow-ice', 'glow-frost'];

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const PARTICLES: Particle[] = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: seededRandom(i * 7) * 1080,
  y: seededRandom(i * 13) * 1920,
  r: seededRandom(i * 3) * 10 + 4,
  speed: seededRandom(i * 11) * 3.0 + 1.2,
  opacity: seededRandom(i * 5) * 0.55 + 0.15,
  gradId: GRADS[Math.floor(seededRandom(i * 17) * GRADS.length)],
  drift: (seededRandom(i * 19) - 0.5) * 18,
  delay: seededRandom(i * 23) * 60,
}));

export const ParticleField: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity, pointerEvents: 'none' }}
    >
      <defs>
        <radialGradient id="glow-ice" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="1" />
          <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-sapphire" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="1" />
          <stop offset="35%" stopColor="#2563EB" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="1" />
          <stop offset="35%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-frost" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F4F7FB" stopOpacity="1" />
          <stop offset="35%" stopColor="#F4F7FB" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F4F7FB" stopOpacity="0" />
        </radialGradient>
      </defs>
      {PARTICLES.map((p) => {
        const t = frame + p.delay;
        const cy = (((p.y - t * p.speed) % 2040) + 2040) % 2040 - 60;
        const cx = p.x + Math.sin(t * 0.025 + p.id) * p.drift;
        const pulse = Math.sin(t * 0.06 + p.id * 0.8) * 0.25 + 0.75;
        return (
          <circle
            key={p.id}
            cx={cx}
            cy={cy}
            r={p.r}
            fill={`url(#${p.gradId})`}
            opacity={p.opacity * pulse}
          />
        );
      })}
    </svg>
  );
};
