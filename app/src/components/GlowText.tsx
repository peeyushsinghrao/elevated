import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface GlowTextProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  glowColor?: string;
  glowIntensity?: number;
  animateIn?: boolean;
  startFrame?: number;
  animStyle?: 'rise' | 'scale' | 'slide-left' | 'slide-right' | 'glitch' | 'fade';
  delay?: number;
}

export const GlowText: React.FC<GlowTextProps> = ({
  children,
  style = {},
  glowColor = '#38BDF8',
  glowIntensity = 1,
  animateIn = true,
  startFrame = 0,
  animStyle = 'rise',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame - delay;

  const progress = animateIn
    ? spring({ frame: f, fps, config: { damping: 18, stiffness: 150, mass: 0.75 }, durationInFrames: 18 })
    : 1;

  let transform: string | undefined;
  let opacity = 1;

  if (f < 0) {
    opacity = 0;
    transform = 'translateY(40px)';
  } else if (progress < 0.995) {
    switch (animStyle) {
      case 'rise':
        transform = `translateY(${interpolate(progress, [0, 1], [48, 0])}px)`;
        opacity = interpolate(progress, [0, 0.3], [0, 1]);
        break;
      case 'scale':
        transform = `scale(${interpolate(progress, [0, 1], [0.6, 1])})`;
        opacity = interpolate(progress, [0, 0.45], [0, 1]);
        break;
      case 'slide-left':
        transform = `translateX(${interpolate(progress, [0, 1], [-90, 0])}px)`;
        opacity = interpolate(progress, [0, 0.3], [0, 1]);
        break;
      case 'slide-right':
        transform = `translateX(${interpolate(progress, [0, 1], [90, 0])}px)`;
        opacity = interpolate(progress, [0, 0.3], [0, 1]);
        break;
      case 'glitch': {
        const glitchOffset = f < 8 ? Math.sin(f * 3.7) * 8 * (1 - progress) : 0;
        transform = `translateX(${glitchOffset}px) scaleX(${interpolate(progress, [0, 1], [1.12, 1])})`;
        opacity = interpolate(progress, [0, 0.4], [0, 1]);
        break;
      }
      case 'fade':
        opacity = interpolate(progress, [0, 1], [0, 1]);
        break;
    }
  }

  // Crisp 2-pass glow (fast software rasterization in headless Chromium)
  const r1 = Math.round(glowIntensity * 12);
  const r2 = Math.round(glowIntensity * 28);
  const textShadow = `0 0 ${r1}px ${glowColor}, 0 0 ${r2}px ${glowColor}80`;

  return (
    <div
      style={{
        opacity,
        transform,
        textShadow,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
