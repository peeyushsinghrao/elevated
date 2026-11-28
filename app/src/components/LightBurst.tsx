import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface LightBurstProps {
  startFrame?: number;
  color?: string;
  size?: number;
  x?: string;
  y?: string;
}

export const LightBurst: React.FC<LightBurstProps> = ({
  startFrame = 0,
  color = '#38BDF8',
  size = 600,
  x = '50%',
  y = '40%',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  if (f < 0) return null;

  const burstProgress = spring({ frame: f, fps, config: { damping: 30, stiffness: 200 }, durationInFrames: 15 });
  const fadeOut = interpolate(f, [15, 45], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const scale = interpolate(burstProgress, [0, 1], [0.1, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}60 0%, ${color}20 40%, transparent 70%)`,
        opacity: burstProgress * fadeOut,
        pointerEvents: 'none',
        willChange: 'transform, opacity',
      }}
    />
  );
};

export const ScanlineOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.04 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};

export const ChromaticAberration: React.FC<{ frame: number; intensity?: number }> = ({ frame, intensity = 1 }) => {
  const shift = Math.sin(frame * 0.3) * 1.5 * intensity;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        mixBlendMode: 'screen',
        opacity: 0.07,
        background: `linear-gradient(90deg, #ff000010 0%, transparent 50%, #0000ff10 100%)`,
        transform: `translateX(${shift}px)`,
        pointerEvents: 'none',
      }}
    />
  );
};

export const VignetteOverlay: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.75) 100%)',
      pointerEvents: 'none',
    }}
  />
);
