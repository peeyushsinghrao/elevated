import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS } from "../theme/brand";
import { V3_PALETTE as P } from "../data/timelineV3";
import { GridTexture } from "../scenes/ActsV3";

/** Instagram 1:1 Profile Grid Safe (center y=420..1500) + Full 9:16 Cover */
export const ReelCover01V3: React.FC = () => {
  const segs: string[] = [];
  for (let i = 0; i < 36; i++) {
    const c = i % 2 === 0 ? P.black : P.starDark;
    segs.push(`${c} ${i * 10}deg ${(i + 1) * 10}deg`);
  }

  return (
    <AbsoluteFill style={{ backgroundColor: P.black, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2400,
          height: 2400,
          marginLeft: -1200,
          marginTop: -1200,
          background: `conic-gradient(from 0deg, ${segs.join(", ")})`,
        }}
      />
      <GridTexture opacity={0.1} />

      {/* Header safely centered inside 1:1 profile crop (y >= 410) */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 60,
          right: 60,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: P.redBright,
            color: P.white,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "4px",
            padding: "8px 22px",
            borderRadius: 10,
          }}
        >
          @ELEVATED_ESP • BY VAQT
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 136,
            color: P.gold,
            lineHeight: 0.9,
            marginTop: 14,
            textShadow: "0 12px 40px rgba(0,0,0,0.95)",
          }}
        >
          4 RANDOM
          <br />
          <span style={{ color: P.white }}>PLAYERS</span>
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 48,
            color: P.gold,
            letterSpacing: "3px",
            marginTop: 8,
          }}
        >
          CITY QUALIFIER • OPEN QUALIFIERS
        </div>
      </div>

      {/* ESA Suited Wolf Authority */}
      <Img
        src={staticFile("cutouts/suited-wolf-authority.png")}
        style={{
          position: "absolute",
          left: "50%",
          bottom: -50,
          width: 740,
          marginLeft: -370,
          objectFit: "contain",
          filter: "drop-shadow(0 0 40px rgba(255,215,0,0.4))",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, transparent 78%, rgba(0,0,0,0.96) 96%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 135,
          left: 80,
          right: 80,
          backgroundColor: "rgba(0,0,0,0.92)",
          border: `3px solid ${P.gold}`,
          borderRadius: 16,
          padding: "16px 26px",
          textAlign: "center",
          fontFamily: FONTS.mono,
          fontSize: 26,
          fontWeight: 700,
          color: P.white,
        }}
      >
        FREE COACH • ANALYST • META MEETINGS
      </div>
    </AbsoluteFill>
  );
};
