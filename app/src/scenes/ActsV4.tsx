// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V4  |  60fps Edition
// All frame cut-points are V3 × 2. Spring durations in frames also × 2.
// All clips upgraded: clip-*-v4.mp4 from 1920x1080@60fps masters.
// Cutouts upgraded: ff-guns.png, ff-crate.png, roundtable-clean.png, suited-wolf-authority.png
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CheckCircle2, MessageSquare, ShieldCheck, Trophy } from "lucide-react";
import { FONTS } from "../theme/brand";
import { V3_PALETTE as P } from "../data/timelineV3";

// ─── Shared Viral Primitives (unchanged from V3) ──────────────────────────────

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

/** ESA Rotating Dark Comic Starburst + Fine Diagonal/Square Grid */
export const SpinningStarburst: React.FC<{ speed?: number; gridOpacity?: number }> = ({
  speed = 0.45,
  gridOpacity = 0.08,
}) => {
  const frame = useCurrentFrame();
  // At 60fps, reduce speed by half to match V3 visual rotation rate
  const angle = frame * (speed * 0.5);
  const segs: string[] = [];
  for (let i = 0; i < 36; i++) {
    const c = i % 2 === 0 ? P.black : P.starDark;
    segs.push(`${c} ${i * 10}deg ${(i + 1) * 10}deg`);
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: P.black }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 2600,
          height: 2600,
          marginLeft: -1300,
          marginTop: -1300,
          transform: `rotate(${angle}deg)`,
          background: `conic-gradient(from 0deg, ${segs.join(", ")})`,
        }}
      />
      <GridTexture opacity={gridOpacity} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 28%, rgba(0,0,0,0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/** Fine White Grid Texture */
export const GridTexture: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,${opacity}) 1.5px, transparent 1.5px),
        linear-gradient(90deg, rgba(255,255,255,${opacity}) 1.5px, transparent 1.5px)
      `,
      backgroundSize: "90px 90px",
      pointerEvents: "none",
    }}
  />
);

/** DUKER Persistent Top-Left Circular Creator Badge */
export const CornerVaqtBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // V4: pop starts at frame 36 (was 18 at 30fps)
  const f = Math.max(0, frame - 36);
  const pop = spring({
    frame: f,
    fps,
    config: { damping: 14, stiffness: 240 },
    durationInFrames: 20, // was 10 at 30fps
  });

  if (frame < 36) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 112,
        left: 52,
        display: "flex",
        alignItems: "center",
        gap: 14,
        zIndex: 90,
        transform: `scale(${interpolate(pop, [0, 1], [0.5, 1])})`,
        opacity: interpolate(pop, [0, 0.4], [0, 1]),
      }}
    >
      <div
        style={{
          width: 86,
          height: 86,
          borderRadius: "50%",
          border: `4px solid ${P.gold}`,
          overflow: "hidden",
          backgroundColor: P.nearBlack,
          boxShadow: `0 0 24px rgba(255, 215, 0, 0.45)`,
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile("cutouts/wolf-head-circle.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          background: "rgba(0,0,0,0.88)",
          border: `2px solid ${P.gold}`,
          borderRadius: 12,
          padding: "8px 16px",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 30,
            color: P.gold,
            letterSpacing: "1.5px",
            lineHeight: 0.95,
          }}
        >
          VAQT • ELEVATED
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: P.white,
            letterSpacing: "1.5px",
            marginTop: 2,
          }}
        >
          @ELEVATED_ESP
        </div>
      </div>
    </div>
  );
};

/** DUKER Hard Word Slam */
const WordSlam: React.FC<{
  text: string;
  sub?: string;
  color?: string;
  size?: number;
  startFrame?: number;
}> = ({ text, sub, color = P.white, size = 164, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) return null;
  // 8-frame snap at 60fps (was 4 at 30fps)
  const s = f < 8 ? interpolate(f, [0, 8], [1.22, 1.0], { extrapolateRight: "clamp" }) : 1;

  return (
    <div
      style={{
        transform: `scale(${s})`,
        textAlign: "center",
        padding: "0 48px",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.heading,
          fontSize: size,
          color,
          lineHeight: 0.9,
          letterSpacing: "-1px",
          textShadow: "0 10px 36px rgba(0,0,0,0.95), 0 0 28px rgba(0,0,0,0.8)",
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: Math.round(size * 0.45),
            color: P.gold,
            marginTop: 10,
            letterSpacing: "3px",
            textShadow: "0 6px 20px rgba(0,0,0,0.95)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

/** ESA Curved Red Arrow + Spring-Bounce POINT Badge */
const PointBadge: React.FC<{
  ordinal: string;
  subLabel?: string;
  startFrame?: number;
}> = ({ ordinal, subLabel, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;
  if (f < 0) return null;
  const p = spring({
    frame: f,
    fps,
    config: { damping: 11, stiffness: 260 },
    durationInFrames: 24, // was 12 at 30fps
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        backgroundColor: "rgba(0,0,0,0.92)",
        border: `3px solid ${P.redBright}`,
        borderRadius: 16,
        padding: "12px 24px",
        transform: `scale(${interpolate(p, [0, 1], [0.2, 1])})`,
        boxShadow: "0 10px 35px rgba(204,0,0,0.45)",
      }}
    >
      <svg width="44" height="36" viewBox="0 0 44 36" fill="none">
        <path
          d="M4 28 C10 10, 26 8, 38 14"
          stroke={P.redBright}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M28 5 L40 15 L26 22"
          stroke={P.redBright}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          fontFamily: FONTS.heading,
          fontSize: 52,
          color: P.redBright,
          lineHeight: 0.95,
          letterSpacing: "2px",
        }}
      >
        POINT
      </span>
      <span
        style={{
          backgroundColor: P.white,
          color: P.black,
          fontFamily: FONTS.heading,
          fontSize: 44,
          padding: "4px 16px",
          borderRadius: 8,
          lineHeight: 1,
        }}
      >
        {ordinal}
      </span>
      {subLabel && (
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            color: P.gold,
            letterSpacing: "2px",
          }}
        >
          {subLabel}
        </span>
      )}
    </div>
  );
};

/** DUKER Crimson Drama Multiply Overlay over Muted Gameplay */
const CrimsonDramaBG: React.FC<{ clipSrc: string; startFrom?: number }> = ({
  clipSrc,
  startFrom = 0,
}) => (
  <AbsoluteFill style={{ backgroundColor: P.black }}>
    <OffthreadVideo
      src={staticFile(clipSrc)}
      startFrom={startFrom}
      muted
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "contrast(1.32) saturate(0.45) brightness(0.72)",
      }}
    />
    <AbsoluteFill
      style={{
        backgroundColor: P.crimson,
        mixBlendMode: "multiply",
        opacity: 0.82,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at center, rgba(160,0,0,0.28) 0%, rgba(0,0,0,0.78) 100%)",
      }}
    />
  </AbsoluteFill>
);

// ─────────────────────────────────────────────────────────────────────────────
// ACT 1 — HOOK (global f0–284 | 5 Rapid Hard Cuts)
// All V3 cut boundaries × 2 for 60fps
// ─────────────────────────────────────────────────────────────────────────────
export const Act1HookV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 1: f0–36  "EK AISA" (was 0–18 at 30fps)
  if (frame < 36) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: P.black,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <GridTexture opacity={0.08} />
        <WordSlam text="EK AISA" color={P.white} size={210} />
      </AbsoluteFill>
    );
  }

  // Cut 2: f36–76  "STEP" (was 18–38)
  if (frame < 76) {
    return (
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <SpinningStarburst speed={0.9} />
        <WordSlam
          text="STEP"
          sub="ONLY 1 DECISION"
          color={P.gold}
          size={240}
          startFrame={36}
        />
      </AbsoluteFill>
    );
  }

  // Cut 3: f76–152  "4 RANDOM LOGON KI" (was 38–76)
  // Slot triggers: 82, 92, 102, 112 (was 41, 46, 51, 56)
  if (frame < 152) {
    const slots = [
      { id: "01", label: "PLAYER 1", trigger: 82, isYou: false },
      { id: "02", label: "PLAYER 2", trigger: 92, isYou: false },
      { id: "03", label: "PLAYER 3", trigger: 102, isYou: false },
      { id: "04", label: "YOU ?", trigger: 112, isYou: true },
    ];
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-clutch-vertical.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.36) contrast(1.15) saturate(0.75)",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.82) 100%)",
          }}
        />
        <GridTexture opacity={0.07} />
        <div
          style={{
            position: "absolute",
            top: 260,
            left: 56,
            right: 56,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 132,
              color: P.gold,
              lineHeight: 0.9,
              textShadow: "0 8px 32px rgba(0,0,0,0.95)",
            }}
          >
            4 RANDOM
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 112,
              color: P.white,
              lineHeight: 0.95,
              textShadow: "0 8px 32px rgba(0,0,0,0.95)",
            }}
          >
            LOGON KI
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              marginTop: 48,
            }}
          >
            {slots.map((slot) => {
              const sf = frame - slot.trigger;
              const p =
                sf >= 0
                  ? spring({
                      frame: sf,
                      fps,
                      config: { damping: 12, stiffness: 260 },
                      durationInFrames: 16,
                    })
                  : 0;
              return (
                <div
                  key={slot.id}
                  style={{
                    opacity: interpolate(p, [0, 0.3], [0, 1]),
                    transform: `scale(${interpolate(p, [0, 1], [0.72, 1])})`,
                    backgroundColor: slot.isYou
                      ? "rgba(255, 215, 0, 0.16)"
                      : "rgba(0, 0, 0, 0.84)",
                    border: `3px solid ${slot.isYou ? P.gold : P.white}`,
                    borderRadius: 18,
                    padding: "22px 16px",
                    boxShadow: slot.isYou
                      ? "0 0 36px rgba(255,215,0,0.5)"
                      : "0 10px 24px rgba(0,0,0,0.7)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: slot.isYou ? P.gold : "rgba(255,255,255,0.65)",
                      letterSpacing: "3px",
                    }}
                  >
                    SLOT #{slot.id}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 56,
                      color: slot.isYou ? P.gold : P.white,
                      marginTop: 4,
                      lineHeight: 1,
                    }}
                  >
                    {slot.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 4: f152–208  "ESPORTS JOURNEY" (was 76–104)
  if (frame < 208) {
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-finals-gloo-v4.mp4")}
          startFrom={60}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.45) contrast(1.22)",
          }}
        />
        <GridTexture opacity={0.07} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <WordSlam
            text="ESPORTS"
            sub="JOURNEY"
            color={P.white}
            size={172}
            startFrame={152}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Cut 5: f208–284  "CHANGE KAR SAKTA HOON" (was 104–142)
  const gunRise = interpolate(frame, [208, 236], [80, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <SpinningStarburst speed={0.75} />
      <Img
        src={staticFile("cutouts/ff-guns.png")}
        style={{
          position: "absolute",
          left: "50%",
          bottom: 240,
          width: 740,
          marginLeft: -370,
          opacity: 0.9,
          transform: `translateY(${gunRise}px) rotate(-6deg)`,
          filter: "drop-shadow(0 0 28px rgba(255,215,0,0.4))",
        }}
      />
      <div style={{ position: "absolute", top: 320, left: 0, right: 0 }}>
        <WordSlam
          text="CHANGE"
          sub="KAR SAKTA HOON?"
          color={P.gold}
          size={196}
          startFrame={208}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 2 — VAQT & 2 TEAMS (global f284–642 | local 0–358 | 4 Hard Cuts)
// ─────────────────────────────────────────────────────────────────────────────
export const Act2TeamsV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 6: local f0–104  ESA Wolf Suited Authority + "VAQT" (was 0–52)
  if (frame < 104) {
    const suitRise = spring({
      frame,
      fps,
      config: { damping: 14, stiffness: 210 },
      durationInFrames: 24,
    });
    const textPop = frame - 36; // was 18
    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <SpinningStarburst speed={0.5} />
        <div
          style={{
            position: "absolute",
            top: 255,
            left: 56,
            right: 56,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 28,
              color: P.white,
              letterSpacing: "6px",
            }}
          >
            HI, MERA NAAM HAI
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 205,
              color: P.gold,
              lineHeight: 0.88,
              marginTop: 8,
              textShadow: "0 10px 40px rgba(0,0,0,0.95)",
              transform:
                textPop >= 0
                  ? `scale(${interpolate(clamp(textPop, 0, 10), [0, 10], [1.15, 1])})`
                  : undefined,
            }}
          >
            VAQT
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 0,
            width: 960,
            marginLeft: -480,
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${interpolate(suitRise, [0, 1], [180, 0])}px)`,
          }}
        >
          <Img
            src={staticFile("cutouts/suited-wolf-authority.png")}
            style={{
              width: 920,
              height: 1020,
              objectFit: "contain",
              objectPosition: "bottom center",
              filter: "drop-shadow(0 0 38px rgba(255,215,0,0.35))",
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 7: local f104–210  "MAIN 2 TEAMS FORM KAR RAHA HOON" + Crate + POINT 01 (was 52–105)
  if (frame < 210) {
    const crateFloat = Math.sin(frame * 0.08) * 8; // halved freq for 60fps
    return (
      <AbsoluteFill>
        <SpinningStarburst speed={0.65} />
        <div
          style={{
            position: "absolute",
            top: 280,
            left: 56,
            right: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <PointBadge ordinal="01" subLabel="ROSTER LAUNCH" startFrame={108} />
          <WordSlam
            text="2 TEAMS"
            sub="FORM KAR RAHA HOON"
            color={P.gold}
            size={188}
            startFrame={104}
          />
          <Img
            src={staticFile("cutouts/ff-crate.png")}
            style={{
              width: 560,
              objectFit: "contain",
              marginTop: 28,
              transform: `translateY(${crateFloat}px)`,
              filter: "drop-shadow(0 24px 36px rgba(255,215,0,0.4))",
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 8: local f210–280  BERMUDA MAP + Red SVG Arrow + TEAM 01 (was 105–140)
  if (frame < 280) {
    const lf = frame - 210;
    const drawOffset = interpolate(lf, [0, 40], [500, 0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <Img
          src={staticFile("cutouts/map-bermuda-full.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.48) contrast(1.18)",
          }}
        />
        <GridTexture opacity={0.07} />
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <path
            d="M 220 1120 Q 430 880 560 760 L 660 660"
            stroke={P.redBright}
            strokeWidth="14"
            strokeDasharray="500"
            strokeDashoffset={drawOffset}
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="675" cy="645" r="32" fill="none" stroke={P.gold} strokeWidth="7" />
          <circle cx="675" cy="645" r="10" fill={P.redBright} />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 260,
            left: 56,
            right: 56,
            backgroundColor: "rgba(0,0,0,0.9)",
            border: `4px solid ${P.gold}`,
            borderRadius: 22,
            padding: "28px 34px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
          }}
        >
          <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: P.gold, letterSpacing: "4px" }}>
            TEAM 01 • COMPETITIVE SQUAD
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 96, color: P.white, lineHeight: 0.96, marginTop: 6 }}>
            CITY QUALIFIER
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 9: local f280–358  TEAM 02 OPEN QUALIFIERS (was 140–179)
  return (
    <AbsoluteFill style={{ backgroundColor: P.black }}>
      <Img
        src={staticFile("cutouts/team-huddle.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "brightness(0.55) contrast(1.15)",
        }}
      />
      <GridTexture opacity={0.07} />
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 56,
          right: 56,
          backgroundColor: "rgba(0,0,0,0.9)",
          border: `4px solid ${P.redBright}`,
          borderRadius: 22,
          padding: "28px 34px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.85)",
        }}
      >
        <div style={{ fontFamily: FONTS.mono, fontSize: 22, color: P.redBright, letterSpacing: "4px" }}>
          TEAM 02 • HUNGRY GRINDERS
        </div>
        <div style={{ fontFamily: FONTS.heading, fontSize: 96, color: P.gold, lineHeight: 0.96, marginTop: 6 }}>
          OPEN QUALIFIERS
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 420,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.86)",
            border: `2px solid ${P.gold}`,
            borderRadius: 14,
            padding: "16px 32px",
            fontFamily: FONTS.heading,
            fontSize: 48,
            color: P.white,
            letterSpacing: "3px",
          }}
        >
          CITY QUALIFIER + OPEN QUALIFIERS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 3 — TRAINING, FREE COACH & ANALYST (global f642–1176 | local 0–534)
// ─────────────────────────────────────────────────────────────────────────────
export const Act3TrainingV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 10: local f0–216  "TRAIN KARENGE EXPERIENCED PLAYERS KE SAATH" (was 0–108)
  if (frame < 216) {
    const charSlide = spring({
      frame,
      fps,
      config: { damping: 15, stiffness: 190 },
      durationInFrames: 24,
    });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-squad-lineup-v4.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.32) contrast(1.2)",
          }}
        />
        <GridTexture opacity={0.07} />

        <Img
          src={staticFile("cutouts/ff-duo-chars.png")}
          style={{
            position: "absolute",
            left: "50%",
            bottom: 0,
            width: 900,
            marginLeft: -450,
            objectFit: "contain",
            transform: `translateY(${interpolate(charSlide, [0, 1], [140, 0])}px)`,
            filter: "drop-shadow(0 0 30px rgba(0,0,0,0.9))",
          }}
        />

        <div style={{ position: "absolute", top: 245, left: 56, right: 56, textAlign: "center" }}>
          <PointBadge ordinal="02" subLabel="DAILY GRIND" startFrame={12} />
          <div style={{ marginTop: 22 }}>
            <WordSlam
              text="EXPERIENCED"
              sub="PLAYERS KE SAATH TRAIN"
              color={P.white}
              size={140}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 11: local f216–376  "FREE COACH AND ANALYST MILEGA" (was 108–188)
  if (frame < 376) {
    const lf = frame - 216;
    const nPop = spring({
      frame: lf,
      fps,
      config: { damping: 14, stiffness: 220 },
      durationInFrames: 24,
    });
    const showAnalyst = lf >= 72; // was 36 at 30fps
    return (
      <AbsoluteFill>
        <SpinningStarburst speed={0.55} />
        <div
          style={{
            position: "absolute",
            top: 250,
            left: 56,
            right: 56,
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
              borderRadius: 8,
            }}
          >
            100% FREE SUPPORT
          </div>

          <div style={{ marginTop: 18 }}>
            <WordSlam
              text="FREE COACH"
              sub={showAnalyst ? "& FREE ANALYST" : "PRO LEVEL GUIDANCE"}
              color={P.gold}
              size={156}
              startFrame={216}
            />
          </div>

          <div
            style={{
              position: "relative",
              marginTop: 34,
              transform: `scale(${interpolate(nPop, [0, 1], [0.85, 1])})`,
            }}
          >
            <Img
              src={staticFile("cutouts/torn-notes.png")}
              style={{
                width: "96%",
                objectFit: "contain",
                filter: "drop-shadow(0 16px 36px rgba(0,0,0,0.9))",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-around",
                padding: "18px 80px",
              }}
            >
              {[
                { t: "01. TEAM STRATEGY & ROTATIONS", show: true },
                { t: "02. FREE COACH + ANALYST", show: lf >= 32 },
                { t: "03. GAMEPLAY BREAKDOWN", show: lf >= 48 },
              ].map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 42,
                    color: P.black,
                    letterSpacing: "1px",
                    opacity: row.show ? 1 : 0,
                  }}
                >
                  {row.t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 12: local f376–534  CRIMSON DRAMA + CHALKBOARD ("MISTAKES RE-MARK → GROW") (was 188–267)
  const lf = frame - 376;
  const ovalOffset = interpolate(lf, [24, 68], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const punchWord = lf < 52 ? "MISTAKES" : lf < 104 ? "RE-MARK" : "GROW FAST!";

  return (
    <AbsoluteFill>
      <CrimsonDramaBG clipSrc="clips/clip-finals-gloo-v4.mp4" startFrom={120} />
      <GridTexture opacity={0.08} />

      <div style={{ position: "absolute", top: 245, left: 0, right: 0 }}>
        <WordSlam text={punchWord} color={P.white} size={156} startFrame={376} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 500,
          left: 44,
          right: 44,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ position: "relative", width: 960 }}>
          <Img
            src={staticFile("cutouts/chalkboard-clean.png")}
            style={{
              width: "100%",
              objectFit: "contain",
              filter: "drop-shadow(0 24px 50px rgba(0,0,0,0.95))",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: '"Segoe Script", "Ink Free", cursive',
                fontSize: 78,
                fontWeight: 700,
                color: P.white,
                textShadow: "0 2px 10px rgba(255,255,255,0.25)",
                lineHeight: 1.08,
                textAlign: "center",
                marginTop: -24,
              }}
            >
              Mistakes
              <br />
              Re-Mark
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                color: P.gold,
                marginTop: 58,
                letterSpacing: "4px",
              }}
            >
              ANALYST VOD REVIEW &rarr; GROW
            </div>
          </div>

          <svg
            width="960"
            height="700"
            viewBox="0 0 960 700"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            <ellipse
              cx="480"
              cy="285"
              rx="285"
              ry="120"
              transform="rotate(-3 480 285)"
              fill="none"
              stroke={P.gold}
              strokeWidth="8"
              strokeDasharray="900"
              strokeDashoffset={ovalOffset}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 4 — META MEETINGS (global f1176–1560 | local 0–384)
// ─────────────────────────────────────────────────────────────────────────────
export const Act4MetaV4: React.FC = () => {
  const frame = useCurrentFrame();

  // Cut 13: local f0–94  minimal dark punch (was 0–47)
  if (frame < 94) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: "#080808",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 72px",
        }}
      >
        <div style={{ textAlign: "left", width: "100%" }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 56, color: P.white }}>Aur</div>
          <WordSlam text="ITNA HI NAHI..." color={P.gold} size={154} />
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 14: local f94–234  "MEETING BHI KARWAYENGE" + roundtable (was 47–117)
  if (frame < 234) {
    const lf = frame - 94;
    const rtScale = interpolate(lf, [0, 24], [0.82, 1.0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-lan-players-v4.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.28) contrast(1.2)",
          }}
        />
        <GridTexture opacity={0.07} />

        <div
          style={{
            position: "absolute",
            top: 235,
            left: 56,
            right: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <PointBadge ordinal="03" subLabel="ALL LINEUPS" startFrame={94} />
          <WordSlam
            text="META MEETINGS"
            sub="SAARI LINEUPS EK PAGE PE"
            color={P.gold}
            size={136}
            startFrame={94}
          />
          <div
            style={{
              marginTop: 14,
              borderRadius: "50%",
              border: `6px solid ${P.gold}`,
              padding: 8,
              backgroundColor: "rgba(0,0,0,0.8)",
              boxShadow: "0 0 50px rgba(255,215,0,0.4)",
              transform: `scale(${rtScale})`,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("cutouts/roundtable-clean.png")}
              style={{ width: 520, height: 520, objectFit: "cover", borderRadius: "50%" }}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 15: local f234–384  NINE X Bermuda Panel + Arrow (was 117–192)
  const lf = frame - 234;
  const arrowDraw = interpolate(lf, [0, 60], [450, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <SpinningStarburst speed={0.4} />
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <WordSlam
          text="META EDGE"
          sub="EASY TO LEARN • GROW EVERY SCRIM"
          color={P.white}
          size={146}
          startFrame={234}
        />

        <div
          style={{
            position: "relative",
            width: 880,
            height: 620,
            borderRadius: 24,
            border: `4px solid ${P.gold}`,
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.9)",
          }}
        >
          <Img
            src={staticFile("cutouts/map-bermuda-sq.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(0.78) contrast(1.15)",
            }}
          />
          <svg width="880" height="620" viewBox="0 0 880 620" style={{ position: "absolute", inset: 0 }}>
            <path
              d="M 140 500 Q 340 340 480 280 L 700 160"
              stroke={P.redBright}
              strokeWidth="12"
              strokeDasharray="450"
              strokeDashoffset={arrowDraw}
              strokeLinecap="round"
              fill="none"
            />
            <polygon points="715,152 678,148 696,184" fill={P.gold} />
          </svg>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "16px 26px",
              background: "linear-gradient(transparent, rgba(0,0,0,0.95))",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: FONTS.heading, fontSize: 44, color: P.gold }}>
              ZONE ROTATIONS • COUNTERS
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 20, color: P.white }}>
              100% SYNCED
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 5 — POTENTIAL & 1 OF 4 (global f1560–2000 | local 0–440)
// ─────────────────────────────────────────────────────────────────────────────
export const Act5PotentialV4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 16: local f0–104  DUKER RED DRAMA SLAM (was 0–52)
  if (frame < 104) {
    const word =
      frame < 36 ? "POTENTIAL HAI?" : frame < 72 ? "TIME WASTE" : "MAT KARO!";
    return (
      <AbsoluteFill>
        <CrimsonDramaBG clipSrc="clips/clip-mobile-hands-v4.mp4" />
        <GridTexture opacity={0.08} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <WordSlam
            text={word}
            sub={frame >= 72 ? "ACTION LENE KA WAQT HAI" : undefined}
            color={P.white}
            size={frame < 36 ? 148 : 176}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Cut 17: local f104–192  Clean Full-Color Sniper Clutch Gameplay (was 52–96)
  if (frame < 192) {
    const lf = frame - 104;
    const fSlide = spring({
      frame: lf,
      fps,
      config: { damping: 14, stiffness: 210 },
      durationInFrames: 20,
    });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-sniper-fight-v4.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.18) saturate(1.1)",
          }}
        />
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, transparent 45%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        <Img
          src={staticFile("cutouts/ff-female-char.png")}
          style={{
            position: "absolute",
            right: -20,
            bottom: 180,
            width: 480,
            objectFit: "contain",
            transform: `translateX(${interpolate(fSlide, [0, 1], [120, 0])}px)`,
            filter: "drop-shadow(0 0 28px rgba(0,0,0,0.95))",
          }}
        />
        <div style={{ position: "absolute", top: 260, left: 56, right: 120 }}>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 128,
              color: P.gold,
              lineHeight: 0.9,
              textShadow: "0 8px 30px rgba(0,0,0,0.95)",
            }}
          >
            PROVE IT
            <br />
            <span style={{ color: P.white }}>IN TRIALS</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 18: local f192–304  "DISCORD SERVER JOIN KAR LO" (was 96–152)
  if (frame < 304) {
    return (
      <AbsoluteFill>
        <SpinningStarburst speed={0.7} />
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 56,
            right: 56,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
          }}
        >
          <WordSlam
            text="DISCORD JOIN"
            sub="TRIAL SLOTS OPEN NOW"
            color={P.gold}
            size={156}
            startFrame={192}
          />
          <div
            style={{
              width: "100%",
              backgroundColor: "rgba(0,0,0,0.92)",
              border: `4px solid ${P.gold}`,
              borderRadius: 20,
              padding: "28px 24px",
              textAlign: "center",
              boxShadow: "0 0 40px rgba(255,215,0,0.35)",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 44, fontWeight: 700, color: P.white }}>
              discord.gg/qQW58cQH5
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 38, color: P.redBright, marginTop: 10, letterSpacing: "2px" }}>
              CITY QUALIFIER • OPEN QUALIFIERS
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 19: local f304–440  "BAN SAKTE HO UN 4 PLAYERS MEIN SE EK" (was 152–220)
  const lf = frame - 304;
  const scaleBG = interpolate(lf, [0, 136], [1.0, 1.07]);
  return (
    <AbsoluteFill style={{ backgroundColor: P.black }}>
      <Img
        src={staticFile("cutouts/house-training-bg.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scaleBG})`,
          filter: "brightness(0.58) contrast(1.18)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.9) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 56,
          right: 56,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: P.gold,
            color: P.black,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            padding: "8px 22px",
            borderRadius: 10,
            letterSpacing: "3px",
          }}
        >
          1 OF 4 PLAYERS • FINAL SLOT
        </div>
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 132,
            color: P.white,
            lineHeight: 0.92,
            marginTop: 18,
            textShadow: "0 10px 36px rgba(0,0,0,0.95)",
          }}
        >
          TERI JAGAH <span style={{ color: P.gold }}>YAHAN</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 430,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
        }}
      >
        {["SNIPER", "IGL", "NADER", "RUSHER"].map((role, idx) => (
          <div
            key={role}
            style={{
              backgroundColor: idx === 1 ? P.redBright : "rgba(0,0,0,0.88)",
              border: `2.5px solid ${P.gold}`,
              borderRadius: 12,
              padding: "10px 22px",
              fontFamily: FONTS.heading,
              fontSize: 40,
              color: P.white,
              letterSpacing: "2px",
            }}
          >
            {role}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 6 — DUAL CTA (global f2000–2430 | local 0–430)
// ─────────────────────────────────────────────────────────────────────────────
export const Act6CtaV4: React.FC = () => {
  const frame = useCurrentFrame();

  // Cut 20: local f0–112  DUKER YELLOW "COMMENT" TYPEWRITER (was 0–56)
  if (frame < 112) {
    const fullWord = "COMMENT";
    const typedCount = Math.min(fullWord.length, 1 + Math.floor(frame / 8)); // was /4
    const shown = fullWord.slice(0, typedCount);

    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-trophy-crowd-v4.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.32) contrast(1.22)",
          }}
        />
        <GridTexture opacity={0.07} />

        <div
          style={{
            position: "absolute",
            top: 290,
            left: 56,
            right: 56,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(0,0,0,0.9)",
              border: `2px solid ${P.gold}`,
              padding: "10px 24px",
              borderRadius: 999,
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: P.gold,
            }}
          >
            <MessageSquare size={22} color={P.gold} />
            <span>NEECHE APNA ROLE LIKHO</span>
          </div>

          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 196,
              color: P.gold,
              lineHeight: 0.9,
              letterSpacing: "4px",
              textShadow: "0 12px 40px rgba(0,0,0,0.95)",
            }}
          >
            {shown}_
          </div>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 12 }}>
            {["SNIPER", "IGL", "NADER", "RUSHER"].map((r) => (
              <div
                key={r}
                style={{
                  backgroundColor: P.gold,
                  color: P.black,
                  fontFamily: FONTS.heading,
                  fontSize: 44,
                  padding: "10px 24px",
                  borderRadius: 12,
                }}
              >
                {r}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 21: local f112–228  IG Profile + BIO Discord Card (was 56–114)
  if (frame < 228) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#080808" }}>
        <GridTexture opacity={0.08} />
        <div
          style={{
            position: "absolute",
            top: 260,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
          }}
        >
          <WordSlam text="LINK IN BIO" sub="DISCORD SERVER" color={P.white} size={152} startFrame={112} />

          <div
            style={{
              width: "100%",
              backgroundColor: "#11141B",
              border: `3px solid ${P.gold}`,
              borderRadius: 28,
              padding: "32px 30px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Img
                  src={staticFile("cutouts/wolf-head-circle.png")}
                  style={{ width: 96, height: 96, borderRadius: "50%", border: `3px solid ${P.gold}` }}
                />
                <div>
                  <div style={{ fontFamily: FONTS.heading, fontSize: 46, color: P.white, lineHeight: 1 }}>
                    @Elevated_esp
                  </div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: P.gold, marginTop: 4 }}>
                    FREE FIRE ESPORTS ORG
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "#4195F5",
                  color: P.white,
                  fontFamily: FONTS.body,
                  fontWeight: 700,
                  fontSize: 24,
                  padding: "12px 26px",
                  borderRadius: 12,
                }}
              >
                Follow
              </div>
            </div>

            <div
              style={{
                marginTop: 26,
                backgroundColor: P.black,
                border: `2px solid ${P.gold}`,
                borderRadius: 16,
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: P.gold, letterSpacing: "2px" }}>
                  BIO LINK • OFFICIAL DISCORD
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 38, fontWeight: 700, color: P.white, marginTop: 4 }}>
                  discord.gg/qQW58cQH5
                </div>
              </div>
              <CheckCircle2 size={40} color={P.gold} />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 22: local f228–430  Logo + FAST-TRACK TRIAL CTA (was 114–215)
  const lf = frame - 228;
  const logoBeat = 1 + 0.03 * Math.sin(lf * 0.14); // halved freq for 60fps
  return (
    <AbsoluteFill>
      <SpinningStarburst speed={0.55} />
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 22,
        }}
      >
        <div style={{ transform: `scale(${logoBeat})` }}>
          <Img
            src={staticFile("cutouts/elevated-logo-transparent.png")}
            style={{
              width: 390,
              height: 390,
              objectFit: "contain",
              borderRadius: 68,
              border: `4px solid ${P.gold}`,
              filter: "drop-shadow(0 0 48px rgba(255,215,0,0.45))",
            }}
          />
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 112,
            color: P.gold,
            lineHeight: 0.92,
            textShadow: "0 8px 30px rgba(0,0,0,0.95)",
          }}
        >
          FAST-TRACK TRIAL
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 32,
            fontWeight: 700,
            color: P.white,
          }}
        >
          Discord Join Karo — Trial Aur Jaldi Hoga
        </div>

        <div
          style={{
            backgroundColor: P.gold,
            color: P.black,
            borderRadius: 16,
            padding: "18px 34px",
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 0 42px rgba(255,215,0,0.55)",
          }}
        >
          <ShieldCheck size={34} color={P.black} />
          <span style={{ fontFamily: FONTS.mono, fontSize: 36, fontWeight: 700 }}>
            discord.gg/qQW58cQH5
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontFamily: FONTS.mono,
            fontSize: 22,
            color: P.white,
            letterSpacing: "4px",
            marginTop: 8,
          }}
        >
          <Trophy size={22} color={P.gold} />
          <span>@ELEVATED_ESP • BY VAQT</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
