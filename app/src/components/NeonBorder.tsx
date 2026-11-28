import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface NeonBorderProps {
  children: React.ReactNode;
  color1?: string;
  color2?: string;
  borderWidth?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
  startFrame?: number;
  glowOpacity?: number;
  animateIn?: boolean;
}

export const NeonBorder: React.FC<NeonBorderProps> = ({
  children,
  color1 = '#38BDF8',
  color2 = '#2563EB',
  borderWidth = 2,
  borderRadius = 16,
  style = {},
  startFrame = 0,
  glowOpacity = 0.5,
  animateIn = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;

  const progress = animateIn
    ? spring({ frame: f, fps, config: { damping: 18, stiffness: 140 }, durationInFrames: 16 })
    : 1;

  const opacity = f < 0 ? 0 : interpolate(progress, [0, 0.3], [0, 1]);
  const angle = Math.round((frame * 2) % 360);
  const alphaHex = Math.round(glowOpacity * 220)
    .toString(16)
    .padStart(2, '0');

  return (
    <div
      style={{
        opacity,
        position: 'relative',
        borderRadius,
        padding: borderWidth,
        background: `linear-gradient(${angle}deg, ${color1}, ${color2}, ${color1})`,
        boxShadow: `0 0 18px ${color1}${alphaHex}`,
        ...style,
      }}
    >
      <div
        style={{
          borderRadius: borderRadius - borderWidth,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  );
};
