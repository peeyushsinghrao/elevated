import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, MONO_FONT } from "../theme/brand";

type VoxCardProps = {
  readonly delayFrames?: number;
  readonly variant?: "frost" | "navy" | "accent";
  readonly badge?: string;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

export const VoxCard: React.FC<VoxCardProps> = ({
  delayFrames = 0,
  variant = "frost",
  badge,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.8 },
  });

  const translateY = interpolate(progress, [0, 1], [48, 0]);
  const scaleVal = interpolate(progress, [0, 1], [0.94, 1]);
  const opacity = interpolate(progress, [0, 0.35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const palette =
    variant === "frost"
      ? {
          bg: BRAND.colors.frost,
          border: `3px solid ${BRAND.colors.navy}`,
          shadow: `8px 8px 0px ${BRAND.colors.sapphire}`,
          text: BRAND.colors.inkDark,
          badgeBg: BRAND.colors.navy,
          badgeText: BRAND.colors.ice,
        }
      : variant === "accent"
        ? {
            bg: BRAND.colors.sapphire,
            border: `3px solid ${BRAND.colors.ice}`,
            shadow: `8px 8px 0px ${BRAND.colors.obsidian}`,
            text: BRAND.colors.frost,
            badgeBg: BRAND.colors.obsidian,
            badgeText: BRAND.colors.gold,
          }
        : {
            bg: BRAND.colors.navyCard,
            border: `2.5px solid ${BRAND.colors.ice}`,
            shadow: `8px 8px 0px rgba(37, 99, 235, 0.55)`,
            text: BRAND.colors.frost,
            badgeBg: BRAND.colors.ice,
            badgeText: BRAND.colors.obsidian,
          };

  return (
    <div
      style={{
        backgroundColor: palette.bg,
        border: palette.border,
        boxShadow: palette.shadow,
        borderRadius: 20,
        padding: "28px 32px",
        color: palette.text,
        opacity,
        translate: `0px ${translateY}px`,
        scale: `${scaleVal}`,
        position: "relative",
        ...style,
      }}
    >
      {badge ? (
        <div
          style={{
            display: "inline-block",
            backgroundColor: palette.badgeBg,
            color: palette.badgeText,
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            padding: "6px 14px",
            borderRadius: 8,
            marginBottom: 14,
          }}
        >
          {badge}
        </div>
      ) : null}
      {children}
    </div>
  );
};
