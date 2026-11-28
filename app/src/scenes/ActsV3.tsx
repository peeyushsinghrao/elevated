// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V3  |  DUKER + ESA + NINE X + ZERO Hybrid
// 22+ Hard Cuts Synced Word-for-Word to Vaqt's Real Voiceover (1215 frames)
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

// ─── Shared Viral Primitives (DUKER + ESA Style) ─────────────────────────────

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

/** ESA Rotating Dark Comic Starburst + Fine Diagonal/Square Grid */
export const SpinningStarburst: React.FC<{ speed?: number; gridOpacity?: number }> = ({
  speed = 0.45,
  gridOpacity = 0.08,
}) => {
  const frame = useCurrentFrame();
  const angle = frame * speed;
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

/** Fine White Grid Texture (NINE X & ESA Standard) */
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

/** DUKER Persistent Top-Left Circular Creator Badge (VAQT / @ELEVATED_ESP) */
export const CornerVaqtBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - 18);
  const pop = spring({
    frame: f,
    fps,
    config: { damping: 14, stiffness: 240 },
    durationInFrames: 10,
  });

  if (frame < 18) return null;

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

/** DUKER Hard Word Slam (Instant high-impact 3-frame snap) */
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
  const s = f < 4 ? interpolate(f, [0, 4], [1.22, 1.0], { extrapolateRight: "clamp" }) : 1;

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
    durationInFrames: 12,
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
// ACT 1 — HOOK (global f0–142 | 5 Rapid Hard Cuts)
// Speech: "Ek aisa step jisse ki main char random logon ki esports journey change kar sakta hoon"
// ─────────────────────────────────────────────────────────────────────────────
export const Act1HookV3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 1: f0–18  "EK AISA" (DUKER pure black word slam)
  if (frame < 18) {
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

  // Cut 2: f18–38  "STEP" (Starburst gold slam + badge pops)
  if (frame < 38) {
    return (
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <SpinningStarburst speed={0.9} />
        <WordSlam
          text="STEP"
          sub="ONLY 1 DECISION"
          color={P.gold}
          size={240}
          startFrame={18}
        />
      </AbsoluteFill>
    );
  }

  // Cut 3: f38–76  "4 RANDOM LOGON KI" (Clutch gameplay dim + 4 slots popping at f41, f46, f51, f56)
  if (frame < 76) {
    const slots = [
      { id: "01", label: "PLAYER 1", trigger: 41, isYou: false },
      { id: "02", label: "PLAYER 2", trigger: 46, isYou: false },
      { id: "03", label: "PLAYER 3", trigger: 51, isYou: false },
      { id: "04", label: "YOU ?", trigger: 56, isYou: true },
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
                      durationInFrames: 8,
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

  // Cut 4: f76–104  "ESPORTS JOURNEY" (Finals gameplay action + bold split headline)
  if (frame < 104) {
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-finals-gloo.mp4")}
          startFrom={30}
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
            startFrame={76}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Cut 5: f104–142  "CHANGE KAR SAKTA HOON" (Spinning starburst + FF guns cutout + CHANGE!)
  const gunRise = interpolate(frame, [104, 118], [80, 0], { extrapolateRight: "clamp" });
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
          startFrame={104}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 2 — VAQT & 2 TEAMS (global f142–321 | local 0–179 | 4 Hard Cuts)
// Speech: "Hi mera naam hai Vaqt... 2 team form karta hoon: ek City Qualifier & ek Open Qualifiers"
// ─────────────────────────────────────────────────────────────────────────────
export const Act2TeamsV3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 6: local f0–52  ESA Wolf-Headed Suited Authority Figure + "VAQT"
  if (frame < 52) {
    const suitRise = spring({
      frame,
      fps,
      config: { damping: 14, stiffness: 210 },
      durationInFrames: 12,
    });
    const textPop = frame - 18;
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
                  ? `scale(${interpolate(clamp(textPop, 0, 5), [0, 5], [1.15, 1])})`
                  : undefined,
            }}
          >
            VAQT
          </div>
        </div>

        {/* ESA-style Suited Wolf Authority Figure */}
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

  // Cut 7: local f52–105  "MAIN 2 TEAMS FORM KAR RAHA HOON" + Crate + POINT 01
  if (frame < 105) {
    const crateFloat = Math.sin(frame * 0.16) * 8;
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
          <PointBadge ordinal="01" subLabel="ROSTER LAUNCH" startFrame={54} />
          <WordSlam
            text="2 TEAMS"
            sub="FORM KAR RAHA HOON"
            color={P.gold}
            size={188}
            startFrame={52}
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

  // Cut 8: local f105–140  BERMUDA MAP + Red SVG Arrow + TEAM 01 CITY QUALIFIER
  if (frame < 140) {
    const lf = frame - 105;
    const drawOffset = interpolate(lf, [0, 20], [500, 0], { extrapolateRight: "clamp" });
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

  // Cut 9: local f140–179  TEAM 02 OPEN QUALIFIERS over LAN Arena Footage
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
// ACT 3 — TRAINING, FREE COACH & ANALYST, MISTAKES RE-MARK (global f321–588)
// Local: 0–267 | 3 Hard Cuts (0–108, 108–188, 188–267)
// ─────────────────────────────────────────────────────────────────────────────
export const Act3TrainingV3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 10: local f0–108  "TRAIN KARENGE EXPERIENCED PLAYERS KE SAATH"
  if (frame < 108) {
    const charSlide = spring({
      frame,
      fps,
      config: { damping: 15, stiffness: 190 },
      durationInFrames: 12,
    });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-squad-lineup.mp4")}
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
          <PointBadge ordinal="02" subLabel="DAILY GRIND" startFrame={6} />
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

  // Cut 11: local f108–188  "FREE COACH AND ANALYST MILEGA"
  if (frame < 188) {
    const lf = frame - 108;
    const nPop = spring({
      frame: lf,
      fps,
      config: { damping: 14, stiffness: 220 },
      durationInFrames: 12,
    });
    const showAnalyst = lf >= 36;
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
              startFrame={108}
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
                { t: "02. FREE COACH + ANALYST", show: lf >= 16 },
                { t: "03. GAMEPLAY BREAKDOWN", show: lf >= 24 },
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

  // Cut 12: local f188–267  DUKER CRIMSON DRAMA + CHALKBOARD OVAL DRAW ("MISTAKES RE-MARK -> GROW")
  const lf = frame - 188;
  const ovalOffset = interpolate(lf, [12, 34], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const punchWord = lf < 26 ? "MISTAKES" : lf < 52 ? "RE-MARK" : "GROW FAST!";

  return (
    <AbsoluteFill>
      <CrimsonDramaBG clipSrc="clips/clip-finals-gloo.mp4" startFrom={60} />
      <GridTexture opacity={0.08} />

      <div style={{ position: "absolute", top: 245, left: 0, right: 0 }}>
        <WordSlam text={punchWord} color={P.white} size={156} startFrame={188} />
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
// ACT 4 — META MEETINGS (global f588–780 | local 0–192 | 3 Hard Cuts)
// Speech: "Aur itna hi nahi, meeting bhi karwayenge saari lineups ke saath..."
// ─────────────────────────────────────────────────────────────────────────────
export const Act4MetaV3: React.FC = () => {
  const frame = useCurrentFrame();

  // Cut 13: local f0–47  "@caster_maman"-style minimal dark mixed-weight punch
  if (frame < 47) {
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

  // Cut 14: local f47–117  "MEETING BHI KARWAYENGE SAARI LINEUPS KE SAATH"
  if (frame < 117) {
    const lf = frame - 47;
    const rtScale = interpolate(lf, [0, 12], [0.82, 1.0], { extrapolateRight: "clamp" });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-lan-players.mp4")}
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
          <PointBadge ordinal="03" subLabel="ALL LINEUPS" startFrame={47} />
          <WordSlam
            text="META MEETINGS"
            sub="SAARI LINEUPS EK PAGE PE"
            color={P.gold}
            size={136}
            startFrame={47}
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
            }}
          >
            <Img
              src={staticFile("cutouts/roundtable-clean.png")}
              style={{ width: 520, height: 520, objectFit: "contain" }}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Cut 15: local f117–192  NINE X Bermuda Panel + Arrow
  const lf = frame - 117;
  const arrowDraw = interpolate(lf, [0, 30], [450, 0], { extrapolateRight: "clamp" });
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
          startFrame={117}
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
// ACT 5 — POTENTIAL & 1 OF 4 (global f780–1000 | local 0–220 | 4 Hard Cuts)
// Speech: "Potential hai toh time waste mat karo, Discord join kar lo, 1 of 4 players"
// ─────────────────────────────────────────────────────────────────────────────
export const Act5PotentialV3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cut 16: local f0–52  DUKER RED DRAMA SLAM
  if (frame < 52) {
    const word =
      frame < 18 ? "POTENTIAL HAI?" : frame < 36 ? "TIME WASTE" : "MAT KARO!";
    return (
      <AbsoluteFill>
        <CrimsonDramaBG clipSrc="clips/clip-mobile-hands.mp4" />
        <GridTexture opacity={0.08} />
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <WordSlam
            text={word}
            sub={frame >= 36 ? "ACTION LENE KA WAQT HAI" : undefined}
            color={P.white}
            size={frame < 18 ? 148 : 176}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Cut 17: local f52–96  Clean Full-Color Sniper Clutch Gameplay + Female Char Cutout
  if (frame < 96) {
    const lf = frame - 52;
    const fSlide = spring({
      frame: lf,
      fps,
      config: { damping: 14, stiffness: 210 },
      durationInFrames: 10,
    });
    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-sniper-fight.mp4")}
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

  // Cut 18: local f96–152  "DISCORD SERVER JOIN KAR LO"
  if (frame < 152) {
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
            startFrame={96}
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

  // Cut 19: local f152–220  "BAN SAKTE HO UN 4 PLAYERS MEIN SE EK"
  const lf = frame - 152;
  const scaleBG = interpolate(lf, [0, 68], [1.0, 1.07]);
  return (
    <AbsoluteFill style={{ backgroundColor: P.black }}>
      <Img
        src={staticFile("cutouts/house-roles-bg.png")}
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
// ACT 6 — DUAL CTA (global f1000–1215 | local 0–215 | 3 Hard Cuts)
// Speech: "Comment kar dena aapka role, Discord link bio mein hai, trial aur jaldi hoga"
// ─────────────────────────────────────────────────────────────────────────────
export const Act6CtaV3: React.FC = () => {
  const frame = useCurrentFrame();

  // Cut 20: local f0–56  DUKER YELLOW "COMMENT" TYPEWRITER + ROLE PILLS
  if (frame < 56) {
    const fullWord = "COMMENT";
    const typedCount = Math.min(fullWord.length, 1 + Math.floor(frame / 4));
    const shown = fullWord.slice(0, typedCount);

    return (
      <AbsoluteFill style={{ backgroundColor: P.black }}>
        <OffthreadVideo
          src={staticFile("clips/clip-trophy-crowd.mp4")}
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

  // Cut 21: local f56–114  @caster_maman-STYLE CLEAN IG PROFILE + BIO DISCORD CARD
  if (frame < 114) {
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
          <WordSlam text="LINK IN BIO" sub="DISCORD SERVER" color={P.white} size={152} startFrame={56} />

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

  // Cut 22: local f114–215  "DISCORD JOIN KAR LENA -> TRIAL AUR JALDI HOGA"
  const lf = frame - 114;
  const logoBeat = 1 + 0.03 * Math.sin(lf * 0.28);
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
