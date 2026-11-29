// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Reel 2 (ElevatedReelV5) | Tactical Cyber-Mint & Carbon
// 5 Acts (20 Cuts) | 60fps | 2160f (36.00s) | Zero V4 Clones | Safe-Zone Locked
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
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Crosshair,
  Flame,
  HeartHandshake,
  MessageSquare,
  MousePointerClick,
  Radio,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { FONTS } from "../theme/brand";
import { V5_PALETTE as P } from "../data/timelineV5";

// ─── Tactical Primitives (Zero backdrop-filter, <= 18 particles, transform cleared) ──

const PARTICLES_V5 = Array.from({ length: 18 }, (_, i) => {
  const s = (seed: number) => {
    const x = Math.sin(seed + 1.37) * 10000;
    return x - Math.floor(x);
  };
  return {
    id: i,
    x: 60 + s(i * 11) * 960,
    y: s(i * 17) * 1920,
    r: 2 + s(i * 7) * 4,
    speed: 0.9 + s(i * 13) * 1.6,
    opacity: 0.16 + s(i * 19) * 0.34,
  };
});

const TacticalGridV5: React.FC<{ gridOpacity?: number; showParticles?: boolean }> = ({
  gridOpacity = 0.07,
  showParticles = true,
}) => {
  const frame = useCurrentFrame();
  const scanY = ((frame * 7) % 2100) - 90;

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, overflow: "hidden", pointerEvents: "none" }}>
      {/* 60px Tactical Coordinate Sub-Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 155, ${gridOpacity}) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 155, ${gridOpacity}) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Subtle Radial Emerald Horizon Glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(0, 245, 155, 0.14) 0%, rgba(6, 10, 15, 0.4) 55%, rgba(6, 10, 15, 0.95) 100%)",
        }}
      />
      {/* Sweeping Scanline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scanY,
          height: 3,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0, 245, 155, 0.35) 50%, transparent 100%)",
        }}
      />
      {/* <= 18 Crisp SVG Particles */}
      {showParticles ? (
        <svg
          width={1080}
          height={1920}
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          {PARTICLES_V5.map((pt) => {
            const cy = (((pt.y - frame * pt.speed) % 1980) + 1980) % 1980 - 30;
            const cx = pt.x + Math.sin(frame * 0.03 + pt.id) * 14;
            return (
              <circle
                key={pt.id}
                cx={cx}
                cy={cy}
                r={pt.r}
                fill={pt.id % 3 === 0 ? P.text : P.accent}
                opacity={pt.opacity}
              />
            );
          })}
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

const DarkScrimOverlay: React.FC<{ topAlpha?: number; bottomAlpha?: number }> = ({
  topAlpha = 0.78,
  bottomAlpha = 0.85,
}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(6,10,15,${topAlpha}) 0%, rgba(6,10,15,0.22) 44%, rgba(6,10,15,0.34) 64%, rgba(6,10,15,${bottomAlpha}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

/** Crisp Spring Reveal — clears transform once settled (progress >= 0.995) */
const SpringBlockV5: React.FC<{
  children: React.ReactNode;
  startFrame?: number;
  durationInFrames?: number;
  fromY?: number;
  fromScale?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  startFrame = 0,
  durationInFrames = 14,
  fromY = 28,
  fromScale = 0.95,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;
  if (f < 0) return null;

  const p = spring({
    frame: f,
    fps,
    config: { damping: 14, stiffness: 300, mass: 0.75 },
    durationInFrames,
  });

  const settled = p >= 0.995;
  const ty = interpolate(p, [0, 1], [fromY, 0]);
  const sc = interpolate(p, [0, 1], [fromScale, 1]);
  const opacity = settled ? 1 : interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity,
        transform: settled ? undefined : `translateY(${ty}px) scale(${sc})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Kinetic Slam — clears transform once settled (s === 1) */
const WordSlamV5: React.FC<{
  text: string;
  size?: number;
  color?: string;
  startFrame?: number;
  snapFrames?: number;
  fromScale?: number;
  lineHeight?: number;
  letterSpacing?: string;
  style?: React.CSSProperties;
}> = ({
  text,
  size = 136,
  color = P.text,
  startFrame = 0,
  snapFrames = 8,
  fromScale = 1.18,
  lineHeight = 0.9,
  letterSpacing = "1px",
  style,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) return null;

  const s =
    f < snapFrames
      ? interpolate(f, [0, snapFrames], [fromScale, 1], { extrapolateRight: "clamp" })
      : 1;
  const opacity = f < 2 ? interpolate(f, [0, 2], [0.4, 1], { extrapolateRight: "clamp" }) : 1;

  return (
    <div
      style={{
        fontFamily: FONTS.heading,
        fontSize: size,
        color,
        lineHeight,
        letterSpacing,
        opacity,
        transform: s === 1 ? undefined : `scale(${s})`,
        textShadow: "0 8px 32px rgba(6, 10, 15, 0.92)",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

const EyebrowPillV5: React.FC<{
  label: string;
  solid?: boolean;
  style?: React.CSSProperties;
}> = ({ label, solid = false, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 18px",
      borderRadius: 8,
      backgroundColor: solid ? P.accent : P.surface,
      border: `2px solid ${solid ? P.accent : P.accentBorder}`,
      fontFamily: FONTS.mono,
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: "2px",
      // WCAG AAA: dark bg text on solid accent, bright accent text on dark surface
      color: solid ? P.bg : P.accent,
      ...style,
    }}
  >
    {label}
  </div>
);

const LowerPillV5: React.FC<{
  text: string;
  accentLabel?: string;
  startFrame?: number;
  durationInFrames?: number;
}> = ({ text, accentLabel, startFrame = 0, durationInFrames = 12 }) => (
  <SpringBlockV5
    startFrame={startFrame}
    durationInFrames={durationInFrames}
    fromY={20}
    fromScale={0.96}
    style={{
      position: "absolute",
      left: 72,
      right: 128,
      top: 1320,
      display: "flex",
      justifyContent: "center",
      zIndex: 30,
    }}
  >
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        backgroundColor: "rgba(12, 20, 28, 0.94)",
        border: `2px solid ${P.accentBorder}`,
        borderRadius: 14,
        padding: "14px 26px",
        boxShadow: `0 10px 30px rgba(6, 10, 15, 0.85)`,
      }}
    >
      {accentLabel ? (
        <span
          style={{
            backgroundColor: P.accent,
            color: P.bg,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 6,
            letterSpacing: "1.5px",
          }}
        >
          {accentLabel}
        </span>
      ) : null}
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 22,
          fontWeight: 700,
          color: P.text,
          letterSpacing: "1.8px",
        }}
      >
        {text}
      </span>
    </div>
  </SpringBlockV5>
);

// ─── CornerVaqtBadgeV5 (top: 132, left: 72 | 76x76 avatar | f24..f2000) ────────

export const CornerVaqtBadgeV5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 24 || frame >= 2000) return null;

  const f = frame - 24;
  const pop = spring({
    frame: f,
    fps,
    config: { damping: 14, stiffness: 280 },
    durationInFrames: 16,
  });
  const settled = pop >= 0.995;

  return (
    <div
      style={{
        position: "absolute",
        top: 132,
        left: 72,
        display: "flex",
        alignItems: "center",
        gap: 14,
        zIndex: 90,
        opacity: settled ? 1 : interpolate(pop, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        transform: settled ? undefined : `scale(${interpolate(pop, [0, 1], [0.65, 1])})`,
      }}
    >
      <div
        style={{
          width: 76,
          height: 76,
          borderRadius: "50%",
          border: `3.5px solid ${P.accent}`,
          overflow: "hidden",
          backgroundColor: P.surface,
          boxShadow: `0 0 22px ${P.accentGlow}`,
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
          backgroundColor: "rgba(12, 20, 28, 0.94)",
          border: `2px solid ${P.accentBorder}`,
          borderRadius: 12,
          padding: "8px 16px",
          boxShadow: "0 8px 24px rgba(6, 10, 15, 0.8)",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 28,
            color: P.accent,
            letterSpacing: "1.8px",
            lineHeight: 0.95,
          }}
        >
          VAQT • ELEVATED
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: P.text,
            letterSpacing: "1.4px",
            marginTop: 3,
          }}
        >
          @ELEVATED_ESP
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 1 — Day-2 Hook & Formation Blueprint (f0 – f420 | 0.00s – 7.00s)
// ─────────────────────────────────────────────────────────────────────────────
export const Act1HookV5: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 0) return null;

  // CUT 1 (f0–f12): Bold DAY 02 cold-open slam + emerald target reticle (Delta #6)
  if (frame < 12) {
    const s =
      frame < 6
        ? interpolate(frame, [0, 6], [1.14, 1], { extrapolateRight: "clamp" })
        : 1;
    const reticleRot = frame * 3;
    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <TacticalGridV5 gridOpacity={0.11} />
        {/* Emerald Target Reticle */}
        <svg
          width={560}
          height={560}
          viewBox="0 0 560 560"
          style={{
            position: "absolute",
            left: 512 - 280,
            top: 865 - 280,
            transform: `rotate(${reticleRot}deg)`,
            opacity: 0.45,
          }}
        >
          <circle cx={280} cy={280} r={220} fill="none" stroke={P.accent} strokeWidth={2.5} strokeDasharray="18 14" />
          <circle cx={280} cy={280} r={148} fill="none" stroke={P.accentBorder} strokeWidth={1.5} />
          <line x1={280} y1={18} x2={280} y2={78} stroke={P.accent} strokeWidth={3} />
          <line x1={280} y1={482} x2={280} y2={542} stroke={P.accent} strokeWidth={3} />
          <line x1={18} y1={280} x2={78} y2={280} stroke={P.accent} strokeWidth={3} />
          <line x1={482} y1={280} x2={542} y2={280} stroke={P.accent} strokeWidth={3} />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 720,
            textAlign: "center",
            transform: s === 1 ? undefined : `scale(${s})`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "5px",
              marginBottom: 14,
            }}
          >
            TACTICAL BRIEFING
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 168,
              color: P.accent,
              lineHeight: 0.88,
              letterSpacing: "4px",
              textShadow: `0 0 42px ${P.accentGlow}`,
            }}
          >
            DAY 02
          </div>
          <div
            style={{
              marginTop: 18,
              display: "inline-block",
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              padding: "6px 18px",
              borderRadius: 8,
              letterSpacing: "2px",
            }}
          >
            @ELEVATED_ESP // BRIEFING LIVE
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // CUT 2 (f12–f132): "Kal humne baat ki thi do team form karne ki"
  if (frame < 132) {
    const lf = frame - 12;
    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-squad-lineup-v4.mp4")}
          startFrom={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.38) contrast(1.18) saturate(0.55)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.86} bottomAlpha={0.88} />

        {/* Header Band y: 245..480 */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 245, textAlign: "center" }}>
          <SpringBlockV5 startFrame={12} durationInFrames={14}>
            <EyebrowPillV5 label="DAY 01 RECAP" />
          </SpringBlockV5>
          <div style={{ marginTop: 18 }}>
            <WordSlamV5 text="2 TEAMS" size={168} color={P.text} startFrame={14} snapFrames={8} />
          </div>
          <SpringBlockV5 startFrame={20} durationInFrames={14}>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 32,
                fontWeight: 700,
                color: P.accent,
                marginTop: 8,
                letterSpacing: "1.5px",
              }}
            >
              ACTIVE RECRUITMENT PIPELINE
            </div>
          </SpringBlockV5>
        </div>

        {/* Hero Visual Band: Two Staggered Formation Slots (y: 590..920) */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 600,
            display: "flex",
            gap: 24,
          }}
        >
          <SpringBlockV5
            startFrame={32}
            durationInFrames={16}
            style={{
              flex: 1,
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `3px solid ${P.accent}`,
              borderRadius: 20,
              padding: "28px 24px",
              boxShadow: `0 0 28px ${P.accentTint}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                01
              </span>
              <Users size={28} color={P.accent} />
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 64,
                color: P.text,
                marginTop: 18,
                lineHeight: 0.95,
              }}
            >
              SQUAD 01
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                color: P.textMuted,
                marginTop: 10,
                letterSpacing: "1px",
              }}
            >
              4 PLAYERS • SYNCED
            </div>
          </SpringBlockV5>

          <SpringBlockV5
            startFrame={48}
            durationInFrames={16}
            style={{
              flex: 1,
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `3px solid ${P.accentBorder}`,
              borderRadius: 20,
              padding: "28px 24px",
              boxShadow: `0 0 28px ${P.accentTint}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                02
              </span>
              <Users size={28} color={P.accent} />
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 64,
                color: P.text,
                marginTop: 18,
                lineHeight: 0.95,
              }}
            >
              SQUAD 02
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                color: P.textMuted,
                marginTop: 10,
                letterSpacing: "1px",
              }}
            >
              4 PLAYERS • TRIALS ON
            </div>
          </SpringBlockV5>
        </div>

        {/* Lower Focus Pill */}
        <LowerPillV5
          accentLabel={`PHASE ${lf > 40 ? "02" : "01"}`}
          text="DO TEAM FORM KARNE KI"
          startFrame={28}
        />
      </AbsoluteFill>
    );
  }

  // CUT 3 (f132–f294): "City Qualifier and Open Qualifier ke liye" (Delta #10 copy)
  if (frame < 294) {
    const lf = frame - 132;
    const slotCount = Math.min(8, Math.floor(interpolate(lf, [16, 56], [1, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-lan-players-v4.mp4")}
          startFrom={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.32) contrast(1.22) saturate(0.5)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.86} bottomAlpha={0.88} />

        <div style={{ position: "absolute", left: 72, right: 128, top: 245 }}>
          <SpringBlockV5 startFrame={132} durationInFrames={14}>
            <EyebrowPillV5 label="DUAL QUALIFIER TRACKS" />
          </SpringBlockV5>

          {/* Card A: CITY QUALIFIER */}
          <SpringBlockV5
            startFrame={138}
            durationInFrames={16}
            style={{
              marginTop: 28,
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `3px solid ${P.accent}`,
              borderRadius: 22,
              padding: "28px 30px",
              boxShadow: `0 12px 36px rgba(6, 10, 15, 0.9)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: P.accent,
                  letterSpacing: "1.8px",
                }}
              >
                TIER 01 // COMPETITIVE LAN
              </span>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: 6,
                }}
              >
                ROSTER BUILDING • TRIALS OPEN
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 96,
                color: P.text,
                lineHeight: 0.95,
                marginTop: 14,
              }}
            >
              CITY QUALIFIER
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 25,
                color: P.textMuted,
                marginTop: 8,
              }}
            >
              4 Dedicated Tournament Slots • Disciplined Zone Comms
            </div>
          </SpringBlockV5>

          {/* Animated Connector */}
          <div style={{ display: "flex", justifyContent: "center", margin: "14px 0" }}>
            <div
              style={{
                width: 4,
                height: 36,
                backgroundColor: P.accent,
                boxShadow: `0 0 14px ${P.accentGlow}`,
              }}
            />
          </div>

          {/* Card B: OPEN QUALIFIER */}
          <SpringBlockV5
            startFrame={180}
            durationInFrames={16}
            style={{
              backgroundColor: "rgba(5, 43, 35, 0.92)",
              border: `3px solid ${P.text}`,
              borderRadius: 22,
              padding: "28px 30px",
              boxShadow: `0 12px 36px rgba(6, 10, 15, 0.9)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: P.text,
                  letterSpacing: "1.8px",
                }}
              >
                TIER 02 // ALL-REGION GRIND
              </span>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: 6,
                }}
              >
                ROSTER BUILDING • TRIALS OPEN
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: 96,
                color: P.accent,
                lineHeight: 0.95,
                marginTop: 14,
              }}
            >
              OPEN QUALIFIER
            </div>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 25,
                color: P.text,
                marginTop: 8,
              }}
            >
              4 Dedicated Qualifier Slots • High-Impact Entry Synergy
            </div>
          </SpringBlockV5>
        </div>

        {/* Slot Counter Pill */}
        <LowerPillV5
          accentLabel="LIVE COUNT"
          text={`4 + 4 = ${slotCount} ACTIVE SLOTS`}
          startFrame={170}
        />
      </AbsoluteFill>
    );
  }

  // CUT 4 (f294–f420): "aur aaj hum baat karne waale hain formations ke baare mein."
  const lf = frame - 294;
  // Glitch-zoom pre-drop f398–f420 (lf 104–126)
  const preDropScale =
    frame >= 398
      ? interpolate(frame, [398, 420], [1.0, 1.06], { extrapolateRight: "clamp" })
      : 1;
  const lineProg = interpolate(frame, [320, 380], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = interpolate(lineProg, [0, 1], [380, 0]);

  const nodes = [
    { label: "IGL • PEAK", x: 380, y: 235, popAt: 302 },
    { label: "RUSHER • ENTRY", x: 640, y: 170, popAt: 322 },
    { label: "SNIPER • OVERWATCH", x: 225, y: 455, popAt: 342 },
    { label: "NADER • FLANK", x: 625, y: 475, popAt: 362 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: P.bg,
        transform: preDropScale === 1 ? undefined : `scale(${preDropScale})`,
      }}
    >
      <TacticalGridV5 gridOpacity={0.09} />

      {/* Header Band y: 235..430 */}
      <div style={{ position: "absolute", left: 72, right: 128, top: 235 }}>
        <SpringBlockV5 startFrame={294} durationInFrames={12}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "3px",
            }}
          >
            AAJ KA TOPIC:
          </div>
        </SpringBlockV5>
        <WordSlamV5
          text="FORMATIONS"
          size={146}
          color={P.accent}
          startFrame={316}
          snapFrames={8}
          style={{ marginTop: 6 }}
        />
      </div>

      {/* Bermuda 4-Role Formation Blueprint Card (y: 465..1125, width 880) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 465,
          width: 880,
          height: 660,
          borderRadius: 22,
          border: `3px solid ${P.accent}`,
          overflow: "hidden",
          backgroundColor: P.surface,
          boxShadow: `0 0 38px ${P.accentTint}`,
        }}
      >
        <Img
          src={staticFile("cutouts/map-bermuda-sq.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.52) saturate(0.4) contrast(1.26)",
          }}
        />
        {/* Emerald Map Tint Overlay */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0, 245, 155, 0.14) 0%, rgba(6, 10, 15, 0.65) 100%)",
          }}
        />
        {/* SVG Tactical Vector Formation Links */}
        <svg
          width={880}
          height={660}
          viewBox="0 0 880 660"
          style={{ position: "absolute", inset: 0 }}
        >
          <polygon
            points="380,235 640,170 625,475 225,455"
            fill="rgba(0, 245, 155, 0.08)"
            stroke={P.accent}
            strokeWidth={3}
            strokeDasharray="12 8"
            strokeDashoffset={dashOffset}
          />
          <line
            x1={380}
            y1={235}
            x2={625}
            y2={475}
            stroke={P.text}
            strokeWidth={2}
            strokeDasharray="8 8"
            strokeDashoffset={dashOffset}
            opacity={0.75}
          />
          {/* Radar Crosshair Ring */}
          <circle
            cx={440}
            cy={330}
            r={215}
            fill="none"
            stroke={P.accentBorder}
            strokeWidth={1.5}
            strokeDasharray="6 10"
          />
        </svg>

        {/* 4 Popping Tactical Role Nodes */}
        {nodes.map((n, idx) => {
          const nf = frame - n.popAt;
          if (nf < 0) return null;
          const np = Math.min(1, nf / 10);
          const sc = np < 1 ? interpolate(np, [0, 1], [0.4, 1]) : 1;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: n.x,
                top: n.y,
                transform: sc === 1 ? "translate(-50%, -50%)" : `translate(-50%, -50%) scale(${sc})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  backgroundColor: P.accent,
                  border: `3px solid ${P.bg}`,
                  boxShadow: `0 0 18px ${P.accent}`,
                }}
              />
              <div
                style={{
                  marginTop: 8,
                  backgroundColor: "rgba(6, 10, 15, 0.94)",
                  border: `2px solid ${P.accent}`,
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: P.text,
                  whiteSpace: "nowrap",
                }}
              >
                {n.label}
              </div>
            </div>
          );
        })}

        {/* Blueprint Corner Tag */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            backgroundColor: P.accent,
            color: P.bg,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            padding: "5px 12px",
            borderRadius: 6,
            letterSpacing: "1.2px",
          }}
        >
          BERMUDA // TACTICAL GRID
        </div>
      </div>

      {/* Lower Focus Tag */}
      <LowerPillV5
        accentLabel={`LIVE ${Math.min(100, Math.round(lf * 1.1))}%`}
        text="4-ROLE SYNERGY BLUEPRINT"
        startFrame={310}
      />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 2 — Vaqt & Trusted Discord/WhatsApp Ecosystem (f420 – f1065 | 7.00s – 17.75s)
// ─────────────────────────────────────────────────────────────────────────────
export const Act2EcosystemV5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < 0) return null;

  // CUT 5 (f420–f541 -> local 0–121): "Mera naam hai Vaqt"
  // Delta #3: Unified 820x1190 container, 368x368 wolf overlapping 260px onto collar, header y: 235..540
  if (frame < 121) {
    const rise = spring({
      frame,
      fps,
      config: { damping: 14, stiffness: 220 },
      durationInFrames: 20,
    });
    const riseSettled = rise >= 0.995;
    const ty = interpolate(rise, [0, 1], [150, 0]);
    const glowPulse = 0.22 + 0.08 * Math.sin(frame * 0.25);

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <TacticalGridV5 gridOpacity={0.08} />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 62%, rgba(0, 245, 155, ${glowPulse}) 0%, transparent 62%)`,
            pointerEvents: "none",
          }}
        />

        {/* Compacted Header y: 235..540 (190px clearance above y=730 wolf top) */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 235, textAlign: "center" }}>
          <SpringBlockV5 startFrame={0} durationInFrames={12}>
            <EyebrowPillV5 label="FOUNDER // ELEVATED ESPORTS" />
          </SpringBlockV5>
          <SpringBlockV5 startFrame={8} durationInFrames={14}>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 40,
                fontWeight: 700,
                color: P.text,
                letterSpacing: "3px",
                marginTop: 18,
              }}
            >
              MERA NAAM HAI
            </div>
          </SpringBlockV5>
          <WordSlamV5
            text="VAQT"
            size={188}
            color={P.accent}
            startFrame={24}
            snapFrames={8}
            style={{
              marginTop: 4,
              textShadow: `0 0 42px ${P.accentGlow}`,
            }}
          />
        </div>

        {/* Unified Rising Suit + Wolf Container (820x1190, bottom: 0 -> y: 730..1920) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            marginLeft: -410,
            bottom: 0,
            width: 820,
            height: 1190,
            transform: riseSettled ? undefined : `translateY(${ty}px)`,
          }}
        >
          {/* Suit Torso: bottom: 0, 820x1082 (y: 838..1920) */}
          <Img
            src={staticFile("cutouts/suit-torso.png")}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: 820,
              height: 1082,
              objectFit: "contain",
            }}
          />
          {/* Wolf Head Circle: 368x368 at top: 0 (y: 730..1098), overlapping 260px onto collar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              marginLeft: -184,
              width: 368,
              height: 368,
              borderRadius: "50%",
              border: `5px solid ${P.accent}`,
              overflow: "hidden",
              backgroundColor: P.surface,
              boxShadow: `0 0 36px rgba(0, 245, 155, 0.45)`,
            }}
          >
            <Img
              src={staticFile("cutouts/wolf-head-circle.png")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(1.04)",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // CUT 6 (f541–f707 -> local 121–287): "aur main aur meri team work kar rahe hain Discord and WhatsApp channels pe"
  if (frame < 287) {
    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-mobile-hands-v4.mp4")}
          startFrom={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.28) contrast(1.2) saturate(0.4)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.88} bottomAlpha={0.9} />

        {/* Header Band y: 240..440 */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 240 }}>
          <SpringBlockV5 startFrame={121} durationInFrames={14}>
            <EyebrowPillV5 label="ECOSYSTEM IN PROGRESS" />
          </SpringBlockV5>
          <WordSlamV5
            text="2 ACTIVE CHANNELS"
            size={112}
            color={P.text}
            startFrame={126}
            snapFrames={8}
            style={{ marginTop: 14 }}
          />
        </div>

        {/* Dual-Channel Cards (Discord + WhatsApp) */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 480, display: "flex", flexDirection: "column", gap: 28 }}>
          {/* Discord Card */}
          <SpringBlockV5
            startFrame={140}
            durationInFrames={16}
            style={{
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `3px solid ${P.accent}`,
              borderRadius: 22,
              padding: "30px 32px",
              boxShadow: `0 12px 34px rgba(6, 10, 15, 0.9)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 14,
                    backgroundColor: P.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MessageSquare size={30} color={P.bg} />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 64,
                    color: P.text,
                    lineHeight: 1,
                  }}
                >
                  DISCORD SERVER
                </span>
              </div>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "6px 12px",
                  borderRadius: 6,
                }}
              >
                LIVE HQ
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                color: P.accent,
                marginTop: 18,
                letterSpacing: "1.4px",
              }}
            >
              TRIAL LOBBIES • VOICE COMMS • SCRIMS
            </div>
          </SpringBlockV5>

          {/* WhatsApp Card */}
          <SpringBlockV5
            startFrame={178}
            durationInFrames={16}
            style={{
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `3px solid ${P.text}`,
              borderRadius: 22,
              padding: "30px 32px",
              boxShadow: `0 12px 34px rgba(6, 10, 15, 0.9)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 14,
                    backgroundColor: P.text,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Radio size={30} color={P.bg} />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 64,
                    color: P.accent,
                    lineHeight: 1,
                  }}
                >
                  WHATSAPP CHANNELS
                </span>
              </div>
              <span
                style={{
                  backgroundColor: P.accentTint,
                  border: `2px solid ${P.accent}`,
                  color: P.accent,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "5px 12px",
                  borderRadius: 6,
                }}
              >
                DIRECT ALERTS
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 21,
                color: P.text,
                marginTop: 18,
                letterSpacing: "1.4px",
              }}
            >
              INSTANT UPDATES • ROSTER ALERTS • SUPPORT
            </div>
          </SpringBlockV5>
        </div>

        <LowerPillV5 accentLabel="OPS" text="TEAM WORKING 24/7" startFrame={160} />
      </AbsoluteFill>
    );
  }

  // CUT 7 (f707–f799 -> local 287–379): "jahan se hum players ke trials toh le hi rahe hain"
  // Delta #6 (12f spring) & Delta #7 (Compact Top Card y: 230..385, grade team-huddle.png)
  if (frame < 379) {
    const lf = frame - 287;
    const zoom = interpolate(lf, [0, 92], [1.0, 1.05], { extrapolateRight: "clamp" });

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <Img
          src={staticFile("cutouts/team-huddle.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
            filter: "brightness(0.68) contrast(1.22) saturate(0.35)",
          }}
        />
        {/* Emerald Radial Edge Vignette */}
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 55%, rgba(0, 245, 155, 0.12) 0%, rgba(6, 10, 15, 0.78) 95%)",
            pointerEvents: "none",
          }}
        />
        {/* Top Sky Scrim */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            height: 440,
            background: "linear-gradient(180deg, rgba(6,10,15,0.92) 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Compacted Top Card y: 230..385 (strictly clear above players' hair!) */}
        <SpringBlockV5
          startFrame={287}
          durationInFrames={12}
          fromY={18}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 230,
            backgroundColor: "rgba(12, 20, 28, 0.94)",
            border: `2.5px solid ${P.accent}`,
            borderRadius: 18,
            padding: "16px 24px",
            boxShadow: `0 10px 30px rgba(6, 10, 15, 0.9)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                backgroundColor: P.accent,
                color: P.bg,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 6,
                letterSpacing: "1.5px",
              }}
            >
              LIVE RIGHT NOW
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                color: P.accent,
                letterSpacing: "1.2px",
              }}
            >
              ACTIVE ROSTER SCOUTING
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 76,
              color: P.text,
              lineHeight: 0.96,
              marginTop: 10,
              letterSpacing: "1.5px",
            }}
          >
            PLAYER TRIALS ACTIVE
          </div>
        </SpringBlockV5>

        <LowerPillV5
          accentLabel="OPEN"
          text="TRIALS CHAL RAHE HAIN • JOIN NOW"
          startFrame={295}
          durationInFrames={12}
        />
      </AbsoluteFill>
    );
  }

  // CUT 8 (f799–f895 -> local 379–475): "saath hi saath mein ek aisa platform build kar rahe hain aap logon ke liye"
  // Delta #6: 12f springs on short cut (<100f)
  if (frame < 475) {
    const lf = frame - 379;
    const barFill = interpolate(lf, [10, 78], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const steps = [
      { label: "TRIALS", sub: "OPEN ENTRY", delay: 385 },
      { label: "TRAINING", sub: "DAILY SCRIMS", delay: 397 },
      { label: "TOURNAMENTS", sub: "PRO STAGE", delay: 409 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-clutch-vertical.mp4")}
          startFrom={30}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.36) contrast(1.22) saturate(0.55)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.86} bottomAlpha={0.88} />

        {/* Header Band */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 260 }}>
          <SpringBlockV5 startFrame={379} durationInFrames={12}>
            <EyebrowPillV5 label="BUILDING FOR YOU" />
          </SpringBlockV5>
          <WordSlamV5
            text="PRO PLATFORM"
            size={134}
            color={P.text}
            startFrame={383}
            snapFrames={8}
            style={{ marginTop: 14 }}
          />
        </div>

        {/* 3-Step Pipeline Card (y: 580..980) */}
        <SpringBlockV5
          startFrame={383}
          durationInFrames={12}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 580,
            backgroundColor: "rgba(12, 20, 28, 0.94)",
            border: `3px solid ${P.accent}`,
            borderRadius: 22,
            padding: "32px 28px",
            boxShadow: `0 16px 40px rgba(6, 10, 15, 0.92)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: P.accent,
                letterSpacing: "1.6px",
              }}
            >
              PLAYER GROWTH ARCHITECTURE
            </span>
            <span
              style={{
                backgroundColor: P.accent,
                color: P.bg,
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 6,
              }}
            >
              {Math.round(barFill)}%
            </span>
          </div>

          {/* Animated Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 16,
              backgroundColor: P.bg,
              borderRadius: 10,
              border: `1.5px solid ${P.accentBorder}`,
              overflow: "hidden",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: `${barFill}%`,
                height: "100%",
                backgroundColor: P.accent,
                boxShadow: `0 0 18px ${P.accent}`,
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            {steps.map((st, idx) => (
              <SpringBlockV5
                key={idx}
                startFrame={st.delay}
                durationInFrames={12}
                style={{
                  flex: 1,
                  backgroundColor: idx === 2 ? "rgba(5, 43, 35, 0.92)" : P.bg,
                  border: `2px solid ${idx === 2 ? P.accent : P.accentBorder}`,
                  borderRadius: 14,
                  padding: "20px 16px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    color: P.accent,
                    fontWeight: 700,
                  }}
                >
                  STEP 0{idx + 1}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 44,
                    color: P.text,
                    marginTop: 6,
                    lineHeight: 1,
                  }}
                >
                  {st.label}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    color: P.textMuted,
                    marginTop: 8,
                  }}
                >
                  {st.sub}
                </div>
              </SpringBlockV5>
            ))}
          </div>
        </SpringBlockV5>

        <LowerPillV5 accentLabel="FOR PLAYERS" text="AAP LOGON KE LIYE" startFrame={395} durationInFrames={12} />
      </AbsoluteFill>
    );
  }

  // CUT 9 (f895–f1065 -> local 475–645): "jo ki fully trusted and supportive ho."
  const trustedPulse = frame >= 525 && frame <= 555 ? 1 + 0.03 * Math.sin((frame - 525) * 0.25) : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      <TacticalGridV5 gridOpacity={0.08} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(0, 245, 155, 0.18) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "absolute", left: 72, right: 128, top: 245 }}>
        <SpringBlockV5 startFrame={475} durationInFrames={14}>
          <EyebrowPillV5 label="PLATFORM PILLARS" />
        </SpringBlockV5>

        {/* Pillar 01: FULLY TRUSTED */}
        <SpringBlockV5
          startFrame={485}
          durationInFrames={16}
          style={{
            marginTop: 32,
            backgroundColor: "rgba(12, 20, 28, 0.94)",
            border: `3px solid ${P.accent}`,
            borderRadius: 24,
            padding: "32px 32px",
            transform: trustedPulse === 1 ? undefined : `scale(${trustedPulse})`,
            boxShadow: `0 0 36px ${P.accentTint}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                backgroundColor: P.accent,
                color: P.bg,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                padding: "6px 14px",
                borderRadius: 8,
                letterSpacing: "1.5px",
              }}
            >
              01 // VERIFIED
            </span>
            <ShieldCheck size={42} color={P.accent} />
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 102,
              color: P.text,
              lineHeight: 0.94,
              marginTop: 18,
            }}
          >
            FULLY TRUSTED
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: P.accent,
              marginTop: 10,
              letterSpacing: "1.4px",
            }}
          >
            ZERO SCAMS • TRANSPARENT TRIALS
          </div>
        </SpringBlockV5>

        {/* Pillar 02: SUPPORTIVE */}
        <SpringBlockV5
          startFrame={550}
          durationInFrames={16}
          style={{
            marginTop: 32,
            backgroundColor: "rgba(5, 43, 35, 0.92)",
            border: `3px solid ${P.text}`,
            borderRadius: 24,
            padding: "32px 32px",
            boxShadow: `0 14px 36px rgba(6, 10, 15, 0.9)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                backgroundColor: P.accent,
                color: P.bg,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                padding: "6px 14px",
                borderRadius: 8,
                letterSpacing: "1.5px",
              }}
            >
              02 // COMMUNITY
            </span>
            <HeartHandshake size={42} color={P.accent} />
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 102,
              color: P.accent,
              lineHeight: 0.94,
              marginTop: 18,
            }}
          >
            SUPPORTIVE
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: P.text,
              marginTop: 10,
              letterSpacing: "1.4px",
            }}
          >
            COACH + ANALYST + SQUAD GROWTH
          </div>
        </SpringBlockV5>
      </div>

      <LowerPillV5 accentLabel="PROMISE" text="BUILT FOR REAL GRINDERS" startFrame={555} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 3 — Elevated Esports & Pro Infrastructure (f1065 – f1500 | 17.75s – 25.00s)
// ─────────────────────────────────────────────────────────────────────────────
export const Act3InfraV5: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 0) return null;

  // CUT 10 (f1065–f1216 -> local 0–151): "Haan main baat kar raha hoon Elevated Esports ke baare mein"
  // Delta #8: 360x360 elevated-logo-transparent.png with borderRadius: 68, overflow: "hidden", scale(1.03)
  if (frame < 151) {
    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-trophy-crowd-v4.mp4")}
          startFrom={0}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.32) contrast(1.25) saturate(0.48)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.85} bottomAlpha={0.88} />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(0, 245, 155, 0.22) 0%, transparent 55%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 245,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <SpringBlockV5 startFrame={0} durationInFrames={14}>
            <EyebrowPillV5 label="OFFICIAL ESPORTS ORG" solid />
          </SpringBlockV5>

          {/* Framed 360x360 Elevated Crest (Delta #8: borderRadius 68, scale 1.03) */}
          <SpringBlockV5
            startFrame={20}
            durationInFrames={16}
            fromScale={0.78}
            style={{
              marginTop: 34,
              width: 360,
              height: 360,
              borderRadius: 68,
              border: `4px solid ${P.accent}`,
              overflow: "hidden",
              backgroundColor: P.surface,
              boxShadow: `0 0 46px ${P.accentGlow}`,
            }}
          >
            <Img
              src={staticFile("cutouts/elevated-logo-transparent.png")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(1.03)",
              }}
            />
          </SpringBlockV5>

          <WordSlamV5
            text="ELEVATED"
            size={156}
            color={P.text}
            startFrame={36}
            snapFrames={8}
            style={{ marginTop: 30 }}
          />
          <WordSlamV5
            text="ESPORTS"
            size={108}
            color={P.accent}
            startFrame={46}
            snapFrames={8}
            letterSpacing="6px"
            style={{ marginTop: 6 }}
          />
        </div>

        <LowerPillV5 accentLabel="ORG" text="HAAN • ELEVATED ESPORTS" startFrame={50} />
      </AbsoluteFill>
    );
  }

  // CUT 11 (f1216–f1340 -> local 151–275): "jahan pe full-time lobbies toh dekhne ke liye"
  // Delta #10: SCRIM LOBBY // FINAL ZONE • 4v4 CLUTCH
  if (frame < 275) {
    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-finals-gloo-v4.mp4")}
          startFrom={60}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.16) saturate(1.08)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.82} bottomAlpha={0.84} />

        {/* Top Telemetry Strip (y: 235..465) */}
        <SpringBlockV5
          startFrame={151}
          durationInFrames={14}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 235,
            backgroundColor: "rgba(12, 20, 28, 0.92)",
            border: `3px solid ${P.accent}`,
            borderRadius: 20,
            padding: "20px 26px",
            boxShadow: `0 12px 34px rgba(6, 10, 15, 0.9)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: P.text,
                letterSpacing: "1.4px",
              }}
            >
              SCRIM LOBBY // FINAL ZONE • 4v4 CLUTCH
            </span>
            <Trophy size={26} color={P.accent} />
          </div>
          <WordSlamV5
            text="FULL-TIME LOBBIES"
            size={112}
            color={P.accent}
            startFrame={164}
            snapFrames={8}
            style={{ marginTop: 10 }}
          />
        </SpringBlockV5>

        <LowerPillV5
          accentLabel="INFRA 01"
          text="24/7 CUSTOM ROOMS • COMPETITIVE SCRIMS"
          startFrame={170}
        />
      </AbsoluteFill>
    );
  }

  // CUT 12 (f1340–f1424 -> local 275–359): "milti hi milti hain"
  // Delta #6 (12f spring) & Delta #10 (TOURNAMENT-SPEC CUSTOM ROOMS)
  if (frame < 359) {
    const lf = frame - 275;
    const bars = [
      { name: "SCRIMS", pct: Math.min(100, Math.round(interpolate(lf, [4, 48], [15, 100], { extrapolateRight: "clamp" }))) },
      { name: "PRACTICE", pct: Math.min(100, Math.round(interpolate(lf, [10, 54], [10, 100], { extrapolateRight: "clamp" }))) },
      { name: "TOURNAMENT ROOMS", pct: Math.min(100, Math.round(interpolate(lf, [16, 60], [10, 100], { extrapolateRight: "clamp" }))) },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-sniper-fight-v4.mp4")}
          startFrom={30}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.2) saturate(1.05)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.78} bottomAlpha={0.92} />

        {/* Top Diagnostic Badge (y: 245..355) */}
        <SpringBlockV5
          startFrame={275}
          durationInFrames={12}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 245,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "rgba(12, 20, 28, 0.94)",
            border: `2.5px solid ${P.accent}`,
            borderRadius: 16,
            padding: "16px 22px",
          }}
        >
          <span
            style={{
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: 8,
              letterSpacing: "1.4px",
            }}
          >
            GUARANTEED DAILY GRIND
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "1px",
            }}
          >
            TOURNAMENT-SPEC CUSTOM ROOMS
          </span>
        </SpringBlockV5>

        {/* Lower 3-Bar Lobby Cadence Meter (y: 1100..1430) */}
        <SpringBlockV5
          startFrame={279}
          durationInFrames={12}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 1090,
            backgroundColor: "rgba(12, 20, 28, 0.94)",
            border: `3px solid ${P.accentBorder}`,
            borderRadius: 22,
            padding: "24px 28px",
            boxShadow: "0 14px 36px rgba(6, 10, 15, 0.95)",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              color: P.accent,
              letterSpacing: "1.8px",
              marginBottom: 16,
            }}
          >
            LOBBY CADENCE // ACTIVE SCHEDULE
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {bars.map((b, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: P.text }}>
                    {b.name}
                  </span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 19, fontWeight: 700, color: P.accent }}>
                    {b.pct}%
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 14,
                    backgroundColor: P.bg,
                    borderRadius: 8,
                    overflow: "hidden",
                    border: `1px solid ${P.accentBorder}`,
                  }}
                >
                  <div
                    style={{
                      width: `${b.pct}%`,
                      height: "100%",
                      backgroundColor: P.accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SpringBlockV5>
      </AbsoluteFill>
    );
  }

  // CUT 13 (f1424–f1500 -> local 359–435): "saath hi mein top-notch management."
  // Delta #6: 12f spring on short cut (<100f)
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      <TacticalGridV5 gridOpacity={0.08} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(0, 245, 155, 0.2) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 128,
          top: 235,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <SpringBlockV5 startFrame={359} durationInFrames={12}>
          <EyebrowPillV5 label="BENEFIT 02 // OPERATIONS" />
        </SpringBlockV5>

        <WordSlamV5
          text="TOP-NOTCH"
          size={114}
          color={P.text}
          startFrame={361}
          snapFrames={7}
          style={{ marginTop: 14 }}
        />
        <WordSlamV5
          text="MANAGEMENT"
          size={114}
          color={P.accent}
          startFrame={365}
          snapFrames={7}
          style={{ marginTop: 2 }}
        />

        {/* Emerald-Graded War-Room Roundtable (480x480) */}
        <SpringBlockV5
          startFrame={359}
          durationInFrames={12}
          fromScale={0.84}
          style={{
            marginTop: 28,
            width: 480,
            height: 480,
            borderRadius: "50%",
            border: `5px solid ${P.accent}`,
            overflow: "hidden",
            backgroundColor: P.surface,
            boxShadow: `0 0 42px ${P.accentGlow}`,
          }}
        >
          <Img
            src={staticFile("cutouts/roundtable-clean.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "hue-rotate(115deg) saturate(1.15) contrast(1.1)",
            }}
          />
        </SpringBlockV5>

        {/* Lower 2-Badge Row (y: ~1060..1200) */}
        <div style={{ display: "flex", gap: 18, marginTop: 34, width: "100%" }}>
          <SpringBlockV5
            startFrame={368}
            durationInFrames={12}
            style={{
              flex: 1,
              backgroundColor: "rgba(12, 20, 28, 0.94)",
              border: `2.5px solid ${P.accent}`,
              borderRadius: 14,
              padding: "16px 18px",
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: P.text,
            }}
          >
            COORDINATED ROSTERS
          </SpringBlockV5>
          <SpringBlockV5
            startFrame={372}
            durationInFrames={12}
            style={{
              flex: 1,
              backgroundColor: P.accent,
              border: `2.5px solid ${P.accent}`,
              borderRadius: 14,
              padding: "16px 18px",
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: P.bg,
            }}
          >
            PRO STAFF • ZERO CHAOS
          </SpringBlockV5>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 4 — Dual Bio-Link & Trial Role Matrix CTA (f1500 – f2000 | 25.00s – 33.33s)
// ─────────────────────────────────────────────────────────────────────────────
export const Act4CtaV5: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 0) return null;

  // CUT 14 (f1500–f1629 -> local 0–129): "Link bio mein hai, join kar lena"
  // Delta #8: circle-masked wolf-head-circle.png inside IG Profile Action Card
  if (frame < 129) {
    const clickScale =
      frame >= 60 && frame <= 74
        ? interpolate(frame, [60, 65, 74], [1, 0.92, 1], { extrapolateRight: "clamp" })
        : 1;

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-finals-gloo-v4.mp4")}
          startFrom={300}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.30) contrast(1.2) saturate(0.55)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.88} bottomAlpha={0.9} />

        {/* Header Band */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 245, textAlign: "center" }}>
          <WordSlamV5 text="LINK BIO MEIN HAI" size={126} color={P.accent} startFrame={6} snapFrames={8} />
        </div>

        {/* IG Profile Action Card (y: 440..980) */}
        <SpringBlockV5
          startFrame={10}
          durationInFrames={16}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 440,
            backgroundColor: "rgba(12, 20, 28, 0.96)",
            border: `3px solid ${P.accent}`,
            borderRadius: 26,
            padding: "34px 32px",
            boxShadow: `0 18px 46px rgba(6, 10, 15, 0.95)`,
          }}
        >
          {/* Profile Header Row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: "50%",
                  border: `3px solid ${P.accent}`,
                  overflow: "hidden",
                  backgroundColor: P.surface,
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile("cutouts/wolf-head-circle.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 50, color: P.text, lineHeight: 1 }}>
                  @ELEVATED_ESP
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: P.accent, marginTop: 4 }}>
                  OFFICIAL DISCORD & WHATSAPP
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: P.accent,
                color: P.bg,
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                padding: "10px 18px",
                borderRadius: 10,
                letterSpacing: "1px",
              }}
            >
              JOIN KAR LENA
            </div>
          </div>

          {/* Bio-Link URL Bar with Animated Cursor Click at f1565 (local 65) */}
          <div
            style={{
              marginTop: 32,
              backgroundColor: P.bg,
              border: `2.5px solid ${P.accent}`,
              borderRadius: 16,
              padding: "22px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: clickScale === 1 ? undefined : `scale(${clickScale})`,
              boxShadow: `0 0 24px ${P.accentTint}`,
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: P.accent, letterSpacing: "1.5px" }}>
                BIO LINK // INSTANT ENTRY
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 32,
                  fontWeight: 700,
                  color: P.text,
                  marginTop: 4,
                }}
              >
                discord.gg/qQW58cQH5
              </div>
            </div>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: P.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MousePointerClick size={28} color={P.bg} />
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: FONTS.body,
              fontSize: 22,
              color: P.textMuted,
            }}
          >
            <CheckCircle2 size={22} color={P.accent} />
            <span>Tap bio link → Open Discord & WhatsApp trial channels</span>
          </div>
        </SpringBlockV5>

        <LowerPillV5 accentLabel="STEP 01" text="TAP BIO LINK -> ENTER ECOSYSTEM" startFrame={30} />
      </AbsoluteFill>
    );
  }

  // CUT 15 (f1629–f1705 -> local 129–205): "and haan, agar aapko bhi trial dena hai"
  // Delta #6: 12f springs, tightened 4f stagger (local 129, 133, 137, 141)
  if (frame < 205) {
    const words = [
      { text: "AAPKO", color: P.text, start: 129 },
      { text: "BHI", color: P.text, start: 133 },
      { text: "TRIAL", color: P.accent, start: 137 },
      { text: "DENA HAI?", color: P.accent, start: 141 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <TacticalGridV5 gridOpacity={0.09} />
        {/* Subtle Diagonal Stripes */}
        <AbsoluteFill
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(0, 245, 155, 0.05) 0px, rgba(0, 245, 155, 0.05) 14px, transparent 14px, transparent 44px)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 430,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <SpringBlockV5 startFrame={129} durationInFrames={10}>
            <EyebrowPillV5 label="WANT TO GIVE TRIALS?" />
          </SpringBlockV5>

          <div style={{ marginTop: 28 }}>
            {words.map((w, i) => (
              <WordSlamV5
                key={i}
                text={w.text}
                size={134}
                color={w.color}
                startFrame={w.start}
                snapFrames={8}
                lineHeight={0.94}
              />
            ))}
          </div>

          <SpringBlockV5
            startFrame={146}
            durationInFrames={12}
            style={{
              marginTop: 34,
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              padding: "14px 28px",
              borderRadius: 12,
              letterSpacing: "2px",
            }}
          >
            CITY QUALIFIER + OPEN QUALIFIER
          </SpringBlockV5>
        </div>
      </AbsoluteFill>
    );
  }

  // CUT 16 (f1705–f1786 -> local 205–286): "kisi bhi role ke liye"
  // Delta #4 Option A: Full-width 4-Role Tactical Trial Matrix (x: 72..952, y: 430..1160)
  // + Lucide icons + subtle ff-guns.png watermark (opacity: 0.14) + clean COMMENT YOUR ROLE pill at y: 1260..1370
  // Delta #6: 4f stagger (local 207, 211, 215, 219), 12f springs
  if (frame < 286) {
    const roles = [
      {
        num: "01",
        title: "IGL",
        sub: "IN-GAME LEADER • ZONE ROTATIONS & CALLS",
        icon: <Compass size={34} color={P.bg} />,
        highlighted: true,
        delay: 207,
      },
      {
        num: "02",
        title: "RUSHER",
        sub: "ENTRY FRAGGER • CLOSE-RANGE PRESSURE",
        icon: <Zap size={34} color={P.accent} />,
        highlighted: false,
        delay: 211,
      },
      {
        num: "03",
        title: "SNIPER",
        sub: "LONG-RANGE OVERWATCH • KNOCK OPENINGS",
        icon: <Crosshair size={34} color={P.accent} />,
        highlighted: false,
        delay: 215,
      },
      {
        num: "04",
        title: "NADER / SUPPORT",
        sub: "UTILITY FLANK • REVIVE & COVER FIRE",
        icon: <Flame size={34} color={P.accent} />,
        highlighted: false,
        delay: 219,
      },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <TacticalGridV5 gridOpacity={0.08} />
        {/* Sharp ff-guns.png subtle watermark behind matrix */}
        <Img
          src={staticFile("cutouts/ff-guns.png")}
          style={{
            position: "absolute",
            left: 112,
            top: 520,
            width: 800,
            height: 713,
            objectFit: "contain",
            opacity: 0.14,
            filter: "saturate(0.3) contrast(1.2)",
            pointerEvents: "none",
          }}
        />

        {/* Header Band y: 235..400 */}
        <div style={{ position: "absolute", left: 72, right: 128, top: 235 }}>
          <SpringBlockV5 startFrame={205} durationInFrames={10}>
            <EyebrowPillV5 label="ALL SQUAD POSITIONS OPEN" />
          </SpringBlockV5>
          <WordSlamV5
            text="KISI BHI ROLE KE LIYE"
            size={96}
            color={P.text}
            startFrame={206}
            snapFrames={7}
            style={{ marginTop: 12 }}
          />
        </div>

        {/* Full-Width 4-Role Tactical Trial Matrix (x: 72..952, y: 430..1160) */}
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 430,
            height: 730,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {roles.map((r, i) => (
            <SpringBlockV5
              key={i}
              startFrame={r.delay}
              durationInFrames={12}
              style={{
                height: 164,
                backgroundColor: r.highlighted
                  ? "rgba(5, 43, 35, 0.94)"
                  : "rgba(12, 20, 28, 0.94)",
                border: `3px solid ${r.highlighted ? P.accent : P.accentBorder}`,
                borderRadius: 20,
                padding: "22px 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: r.highlighted ? `0 0 32px ${P.accentTint}` : "0 10px 28px rgba(6, 10, 15, 0.85)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 16,
                    backgroundColor: r.highlighted ? P.accent : P.bg,
                    border: `2px solid ${P.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: P.accent,
                      letterSpacing: "1.6px",
                    }}
                  >
                    ROLE {r.num}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: 64,
                      color: P.text,
                      lineHeight: 0.94,
                      marginTop: 4,
                    }}
                  >
                    {r.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      color: P.textMuted,
                      marginTop: 4,
                    }}
                  >
                    {r.sub}
                  </div>
                </div>
              </div>
              <span
                style={{
                  backgroundColor: P.accent,
                  color: P.bg,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                OPEN
              </span>
            </SpringBlockV5>
          ))}
        </div>

        {/* Clean COMMENT YOUR ROLE pill at y: 1260..1370 */}
        <SpringBlockV5
          startFrame={222}
          durationInFrames={12}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 1260,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              padding: "16px 36px",
              borderRadius: 14,
              letterSpacing: "2px",
              boxShadow: `0 0 32px ${P.accentGlow}`,
            }}
          >
            COMMENT YOUR ROLE
          </div>
        </SpringBlockV5>
      </AbsoluteFill>
    );
  }

  // CUT 17 (f1786–f1925 -> local 286–425): "toh Discord link bhi bio mein hai, toh join kar lena"
  if (frame < 425) {
    const lf = frame - 286;
    const pulse = 1 + 0.022 * Math.sin(lf * 0.14);

    return (
      <AbsoluteFill style={{ backgroundColor: P.bg }}>
        <OffthreadVideo
          src={staticFile("clips/clip-clutch-vertical.mp4")}
          startFrom={120}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.28) contrast(1.22) saturate(0.5)",
          }}
          muted
        />
        <DarkScrimOverlay topAlpha={0.88} bottomAlpha={0.9} />

        <div style={{ position: "absolute", left: 72, right: 128, top: 255, textAlign: "center" }}>
          <SpringBlockV5 startFrame={286} durationInFrames={14}>
            <EyebrowPillV5 label="DIRECT CONVERSION // FAST TRACK" />
          </SpringBlockV5>
        </div>

        {/* Primary Conversion Lock Card (y: 410..990) */}
        <SpringBlockV5
          startFrame={290}
          durationInFrames={14}
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 410,
            backgroundColor: "rgba(12, 20, 28, 0.96)",
            border: `4px solid ${P.accent}`,
            borderRadius: 26,
            padding: "38px 34px",
            textAlign: "center",
            boxShadow: `0 0 46px ${P.accentTint}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 112,
              color: P.accent,
              lineHeight: 0.92,
            }}
          >
            DISCORD LINK IN BIO
          </div>

          <div
            style={{
              marginTop: 28,
              backgroundColor: P.bg,
              border: `2.5px solid ${P.accentBorder}`,
              borderRadius: 16,
              padding: "20px 24px",
              fontFamily: FONTS.mono,
              fontSize: 38,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "1px",
            }}
          >
            discord.gg/qQW58cQH5
          </div>

          {/* Pulsing Solid CTA Pill (#060A0F on #00F59B) */}
          <div
            style={{
              marginTop: 30,
              display: "inline-block",
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              padding: "18px 34px",
              borderRadius: 14,
              letterSpacing: "1.6px",
              transform: `scale(${pulse})`,
              boxShadow: `0 0 32px ${P.accentGlow}`,
            }}
          >
            JOIN DISCORD → BOOK YOUR TRIAL
          </div>
        </SpringBlockV5>

        <LowerPillV5 accentLabel="LIVE" text="TRIALS OPEN NOW • ALL ROLES" startFrame={304} />
      </AbsoluteFill>
    );
  }

  // CUT 18 (f1925–f2000 -> local 425–500): "and aap bhi grow kar sakte ho."
  // Delta #6: 12f springs on short cut (<100f)
  const lf = frame - 425;
  const trajProg = interpolate(lf, [10, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      <OffthreadVideo
        src={staticFile("clips/clip-sniper-fight-v4.mp4")}
        startFrom={150}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "brightness(0.40) contrast(1.22) saturate(0.65)",
        }}
        muted
      />
      <DarkScrimOverlay topAlpha={0.84} bottomAlpha={0.88} />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 52%, rgba(0, 245, 155, 0.22) 0%, transparent 62%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 72,
          right: 128,
          top: 400,
          textAlign: "center",
        }}
      >
        <SpringBlockV5 startFrame={425} durationInFrames={12}>
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 48,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "3px",
            }}
          >
            AND AAP BHI
          </div>
        </SpringBlockV5>

        <SpringBlockV5 startFrame={435} durationInFrames={12} fromScale={0.7}>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 214,
              color: P.accent,
              lineHeight: 0.86,
              marginTop: 10,
              textShadow: `0 0 48px ${P.accentGlow}`,
            }}
          >
            GROW
          </div>
        </SpringBlockV5>

        <SpringBlockV5 startFrame={442} durationInFrames={12}>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 88,
              color: P.text,
              lineHeight: 0.96,
              marginTop: 8,
              letterSpacing: "3px",
            }}
          >
            KAR SAKTE HO
          </div>
        </SpringBlockV5>

        {/* Upward SVG Trajectory Card */}
        <SpringBlockV5
          startFrame={440}
          durationInFrames={12}
          style={{
            marginTop: 34,
            backgroundColor: "rgba(12, 20, 28, 0.92)",
            border: `2.5px solid ${P.accent}`,
            borderRadius: 18,
            padding: "20px 28px",
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <svg width={180} height={54} viewBox="0 0 180 54">
            <polyline
              points="8,46 58,36 106,24 166,8"
              fill="none"
              stroke={P.accent}
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="200"
              strokeDashoffset={interpolate(trajProg, [0, 1], [200, 0])}
            />
          </svg>
          <ArrowUpRight size={38} color={P.accent} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "1.5px",
            }}
          >
            ELEVATE YOUR GAME
          </span>
        </SpringBlockV5>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// ACT 5 — Elevated End-Card & Replay Loop (f2000 – f2160 | 33.33s – 36.00s)
// ─────────────────────────────────────────────────────────────────────────────
export const Act5EndCardV5: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < 0) return null;

  const beatScale = 1 + 0.025 * Math.sin(frame * 0.14);
  // Delta #11: Subtle fade toward #060A0F (opacity 1 -> 0.25) over f2152–f2160 (local 152–160)
  const loopOpacity =
    frame >= 152
      ? interpolate(frame, [152, 160], [1, 0.25], { extrapolateRight: "clamp" })
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      <AbsoluteFill style={{ opacity: loopOpacity }}>
        <TacticalGridV5 gridOpacity={0.08} />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 36%, rgba(0, 245, 155, 0.22) 0%, transparent 58%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 72,
            right: 128,
            top: 270,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Framed 380x380 Elevated Crest (Delta #8: borderRadius 72, overflow hidden, scale 1.03) */}
          <SpringBlockV5
            startFrame={0}
            durationInFrames={14}
            fromScale={0.82}
            style={{
              width: 380,
              height: 380,
              borderRadius: 72,
              border: `4px solid ${P.accent}`,
              overflow: "hidden",
              backgroundColor: P.surface,
              boxShadow: `0 0 50px ${P.accentGlow}`,
            }}
          >
            <div style={{ width: "100%", height: "100%", transform: `scale(${beatScale})` }}>
              <Img
                src={staticFile("cutouts/elevated-logo-transparent.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "scale(1.03)",
                }}
              />
            </div>
          </SpringBlockV5>

          <WordSlamV5
            text="ELEVATED ESPORTS"
            size={108}
            color={P.text}
            startFrame={6}
            snapFrames={8}
            style={{ marginTop: 34 }}
          />

          {/* Solid Accent Discord CTA Pill (#060A0F dark text on #00F59B fill) */}
          <SpringBlockV5
            startFrame={14}
            durationInFrames={14}
            style={{
              marginTop: 28,
              backgroundColor: P.accent,
              color: P.bg,
              fontFamily: FONTS.mono,
              fontSize: 34,
              fontWeight: 700,
              padding: "18px 40px",
              borderRadius: 16,
              letterSpacing: "1.5px",
              boxShadow: `0 0 36px ${P.accentGlow}`,
            }}
          >
            discord.gg/qQW58cQH5
          </SpringBlockV5>

          {/* Cut 20 (local >= 90): Staggered Footer Metadata & Utility Loop Cue */}
          {frame >= 90 ? (
            <SpringBlockV5
              startFrame={90}
              durationInFrames={14}
              style={{
                marginTop: 36,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: P.accent,
                  letterSpacing: "2px",
                }}
              >
                @ELEVATED_ESP • BY VAQT
              </div>
              <div
                style={{
                  backgroundColor: "rgba(12, 20, 28, 0.94)",
                  border: `2px solid ${P.accentBorder}`,
                  borderRadius: 12,
                  padding: "12px 24px",
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: P.text,
                  letterSpacing: "1.6px",
                }}
              >
                SHARE WITH YOUR SQUAD • SAVE FOR TRIALS
              </div>
            </SpringBlockV5>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
