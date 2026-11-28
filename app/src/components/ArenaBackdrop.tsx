import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";
import { BRAND, MONO_FONT } from "../theme/brand";

type ArenaBackdropProps = {
  readonly bgClipSrc?: string;
  readonly actLabel: string;
  readonly actIndex: number;
};

export const ArenaBackdrop: React.FC<ArenaBackdropProps> = ({
  bgClipSrc,
  actLabel,
  actIndex,
}) => {
  const frame = useCurrentFrame();
  const driftX = interpolate(frame, [0, 1215], [0, -80]);
  const driftY = interpolate(frame, [0, 1215], [0, -120]);
  const radarPulse = 1 + 0.04 * Math.sin(frame * 0.08);
  const recOpacity = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.22));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.obsidian,
        overflow: "hidden",
      }}
    >
      {/* Optional dimmed tournament gameplay clip */}
      {bgClipSrc ? (
        <Video
          src={staticFile(bgClipSrc)}
          muted
          loop
          objectFit="cover"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.36,
            filter: "saturate(0.7) contrast(1.15)",
          }}
        />
      ) : null}

      {/* Deep midnight navy atmospheric radial gradient */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(37, 99, 235, 0.24) 0%, rgba(12, 23, 43, 0.85) 52%, rgba(7, 11, 20, 0.98) 100%)",
        }}
      />

      {/* Japanese Seigaiha wave & tactical grid pattern echoing the Wolf logo */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: bgClipSrc ? 0.14 : 0.22,
        }}
      >
        <defs>
          <pattern
            id="tacticalGrid"
            width="90"
            height="90"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${driftX}, ${driftY})`}
          >
            <path
              d="M 90 0 L 0 0 0 90"
              fill="none"
              stroke={BRAND.colors.ice}
              strokeWidth="1"
              strokeOpacity="0.22"
            />
            <circle cx="0" cy="0" r="2.2" fill={BRAND.colors.ice} fillOpacity="0.35" />
          </pattern>
          <pattern
            id="halftoneDots"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="6" cy="6" r="1.4" fill={BRAND.colors.silver} fillOpacity="0.16" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tacticalGrid)" />
        <rect width="1080" height="1920" fill="url(#halftoneDots)" />

        {/* Tactical radar rings */}
        <g transform={`translate(540, 840) scale(${radarPulse})`}>
          <circle
            r="340"
            fill="none"
            stroke={BRAND.colors.ice}
            strokeWidth="1.5"
            strokeDasharray="10 14"
            strokeOpacity="0.22"
          />
          <circle
            r="520"
            fill="none"
            stroke={BRAND.colors.sapphire}
            strokeWidth="1.5"
            strokeOpacity="0.18"
          />
        </g>
      </svg>

      {/* Edge vignette so foreground editorial cards stay razor sharp */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(7,11,20,0.82) 0%, rgba(7,11,20,0.18) 22%, rgba(7,11,20,0.18) 72%, rgba(7,11,20,0.92) 100%)",
        }}
      />

      {/* Persistent clean top telemetry header inside IG safe zone */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 64,
          right: 124,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            backgroundColor: "rgba(12, 23, 43, 0.88)",
            border: "1.5px solid rgba(56, 189, 248, 0.45)",
            borderRadius: 999,
            padding: "8px 18px 8px 10px",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              overflow: "hidden",
              border: `1.5px solid ${BRAND.colors.ice}`,
              backgroundColor: BRAND.colors.obsidian,
            }}
          >
            <Img
              src={staticFile("images/elevated-logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 22,
              fontWeight: 700,
              color: BRAND.colors.frost,
              letterSpacing: "0.06em",
            }}
          >
            @ELEVATED_ESP
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(12, 23, 43, 0.88)",
            border: "1.5px solid rgba(220, 228, 240, 0.25)",
            borderRadius: 999,
            padding: "10px 18px",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: BRAND.colors.ice,
              opacity: recOpacity,
            }}
          />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: BRAND.colors.silver,
              letterSpacing: "0.08em",
            }}
          >
            0{actIndex} // {actLabel}
          </span>
        </div>
      </div>

      {/* Lower-mid Tactical Tournament Stage & Audio Telemetry Strip (above captions, clear of Act cards) */}
      <div
        style={{
          position: "absolute",
          top: 1030,
          left: 64,
          right: 124,
          height: 235,
          borderRadius: 20,
          border: "1.5px solid rgba(56, 189, 248, 0.28)",
          backgroundColor: "rgba(12, 23, 43, 0.56)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "18px 24px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 17,
              fontWeight: 700,
              color: BRAND.colors.ice,
              letterSpacing: "0.08em",
            }}
          >
            {bgClipSrc ? "TOURNAMENT HIGHLIGHTS // LIVE FEED" : "ELEVATED ESPORTS // SCRIMS & QUALIFIER PIPELINE"}
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 16,
              fontWeight: 700,
              color: BRAND.colors.gold,
            }}
          >
            PHASE 01
          </span>
        </div>

        {/* Animated voice-sync equalizer + tactical contour */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 86 }}>
          {Array.from({ length: 28 }).map((_, i) => {
            const barH =
              18 +
              56 *
                Math.abs(Math.sin(frame * 0.22 + i * 0.55)) *
                (0.65 + 0.35 * Math.cos(frame * 0.11 + i * 0.3));
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: barH,
                  borderRadius: 4,
                  backgroundColor:
                    i % 7 === 0
                      ? BRAND.colors.gold
                      : i % 2 === 0
                        ? BRAND.colors.ice
                        : BRAND.colors.sapphire,
                  opacity: 0.72,
                }}
              />
            );
          })}
        </div>

        {/* Timeline progress bar */}
        <div
          style={{
            height: 6,
            borderRadius: 999,
            backgroundColor: "rgba(220, 228, 240, 0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(100, (frame / 1215) * 100)}%`,
              backgroundColor: BRAND.colors.ice,
              borderRadius: 999,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
