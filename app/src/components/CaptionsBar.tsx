import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, BRAND } from "../theme/brand";
import { CAPTION_PHRASES } from "../data/timeline";

export const CaptionsBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = CAPTION_PHRASES.find(
    (p) => frame >= p.startFrame && frame < p.endFrame,
  );

  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 260, mass: 0.6 },
  });

  const scaleVal = interpolate(pop, [0, 1], [0.9, 1]);
  const translateY = interpolate(pop, [0, 1], [14, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 1320,
        left: 72,
        right: 128,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(7, 11, 20, 0.92)",
          border: "2px solid rgba(56, 189, 248, 0.55)",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
          borderRadius: 18,
          padding: "18px 28px",
          maxWidth: 860,
          textAlign: "center",
          scale: `${scaleVal}`,
          translate: `0px ${translateY}px`,
        }}
      >
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 40,
            fontWeight: 700,
            lineHeight: 1.25,
            color: BRAND.colors.frost,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "8px 12px",
          }}
        >
          {active.words.map((word, idx) => {
            const color =
              word.highlight === "ice"
                ? BRAND.colors.ice
                : word.highlight === "gold"
                  ? BRAND.colors.gold
                  : BRAND.colors.frost;

            return (
              <span
                key={`${active.startFrame}-${idx}`}
                style={{
                  color,
                  textTransform: word.highlight ? "uppercase" : "none",
                  letterSpacing: word.highlight ? "0.02em" : "0em",
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
