// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Reel 2 (V5) Cover & 5-Slide Cross-Platform Carousel Deck
// Palette: V5_PALETTE (Tactical Cyber-Mint & Carbon) | Safe-Zone Locked
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  CheckCircle2,
  Compass,
  Crosshair,
  Flame,
  MessageSquare,
  Radio,
  ShieldCheck,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { FONTS } from "../theme/brand";
import { V5_PALETTE as P } from "../data/timelineV5";

export type Carousel02SlideProps = {
  readonly slideNumber: number;
};

const CyberGridBackdrop: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: P.bg, overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 245, 155, 0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 245, 155, 0.07) 1px, transparent 1px)
        `,
        backgroundSize: "54px 54px",
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 34%, rgba(0, 245, 155, 0.16) 0%, rgba(6, 10, 15, 0.45) 55%, rgba(6, 10, 15, 0.96) 100%)",
      }}
    />
  </AbsoluteFill>
);

const CarouselShellV5: React.FC<{
  readonly slideNumber: number;
  readonly children: React.ReactNode;
}> = ({ slideNumber, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: P.bg,
      padding: "48px 54px",
      justifyContent: "space-between",
    }}
  >
    <CyberGridBackdrop />

    {/* Top HUD Bar */}
    <div
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: "50%",
            overflow: "hidden",
            border: `2.5px solid ${P.accent}`,
            backgroundColor: P.surface,
            boxShadow: `0 0 18px ${P.accentGlow}`,
          }}
        >
          <Img
            src={staticFile("cutouts/wolf-head-circle.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 30,
              color: P.accent,
              letterSpacing: "1.6px",
              lineHeight: 0.95,
            }}
          >
            VAQT • ELEVATED
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: P.text,
              letterSpacing: "1.2px",
            }}
          >
            @ELEVATED_ESP
          </div>
        </div>
      </div>

      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 20,
          fontWeight: 700,
          color: P.bg,
          backgroundColor: P.accent,
          padding: "8px 18px",
          borderRadius: 10,
          letterSpacing: "1.4px",
          boxShadow: `0 0 20px ${P.accentGlow}`,
        }}
      >
        0{slideNumber} / 05
      </div>
    </div>

    {/* Main Tactical Card */}
    <div
      style={{
        position: "relative",
        flex: 1,
        marginTop: 28,
        marginBottom: 28,
        backgroundColor: "rgba(12, 20, 28, 0.94)",
        border: `3px solid ${P.accent}`,
        borderRadius: 28,
        padding: "42px 42px",
        boxShadow: `0 18px 46px rgba(6, 10, 15, 0.92), 0 0 32px ${P.accentTint}`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {children}
    </div>

    {/* Bottom CTA Strip */}
    <div
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: FONTS.mono,
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: "1.4px",
      }}
    >
      <span style={{ color: P.textMuted }}>
        {slideNumber < 5 ? "SWIPE FOR BREAKDOWN →" : "discord.gg/qQW58cQH5"}
      </span>
      <span style={{ color: P.accent }}>SAVE • SHARE WITH YOUR SQUAD</span>
    </div>
  </AbsoluteFill>
);

const MonoTag: React.FC<{
  readonly text: string;
  readonly solid?: boolean;
}> = ({ text, solid = false }) => (
  <span
    style={{
      display: "inline-block",
      backgroundColor: solid ? P.accent : P.bg,
      color: solid ? P.bg : P.accent,
      border: `2px solid ${solid ? P.accent : P.accentBorder}`,
      fontFamily: FONTS.mono,
      fontSize: 18,
      fontWeight: 700,
      padding: "7px 16px",
      borderRadius: 8,
      letterSpacing: "1.6px",
      alignSelf: "flex-start",
    }}
  >
    {text}
  </span>
);

/** IG 1:1 Profile Grid Safe Cover (y=390..1530) inside 1080x1920 vertical canvas */
export const ReelCover02V5: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: P.bg, overflow: "hidden" }}>
    <CyberGridBackdrop />

    {/* 1:1 Profile Grid Safe Header Block (top >= 390) */}
    <div
      style={{
        position: "absolute",
        top: 380,
        left: 64,
        right: 64,
        textAlign: "center",
        zIndex: 10,
      }}
    >
      <MonoTag text="DAY 02 // @ELEVATED_ESP BY VAQT" solid />
      <div
        style={{
          fontFamily: FONTS.heading,
          fontSize: 144,
          color: P.text,
          lineHeight: 0.88,
          marginTop: 18,
          textShadow: "0 12px 38px rgba(6, 10, 15, 0.95)",
        }}
      >
        2 TEAMS
        <br />
        <span style={{ color: P.accent }}>FORMATIONS</span>
      </div>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 24,
          fontWeight: 700,
          color: P.text,
          letterSpacing: "2.4px",
          marginTop: 14,
        }}
      >
        CITY QUALIFIER • OPEN QUALIFIER • TRIALS LIVE
      </div>
    </div>

    {/* Composite Suited Wolf Authority */}
    <div
      style={{
        position: "absolute",
        left: "50%",
        marginLeft: -370,
        bottom: -20,
        width: 740,
        height: 1080,
      }}
    >
      <Img
        src={staticFile("cutouts/suit-torso.png")}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 740,
          height: 976,
          objectFit: "contain",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          marginLeft: -165,
          width: 330,
          height: 330,
          borderRadius: "50%",
          border: `5px solid ${P.accent}`,
          overflow: "hidden",
          backgroundColor: P.surface,
          boxShadow: `0 0 38px ${P.accentGlow}`,
        }}
      >
        <Img
          src={staticFile("cutouts/wolf-head-circle.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.04)" }}
        />
      </div>
    </div>

    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, transparent 74%, rgba(6,10,15,0.96) 95%)",
        pointerEvents: "none",
      }}
    />

    <div
      style={{
        position: "absolute",
        bottom: 130,
        left: 72,
        right: 72,
        backgroundColor: "rgba(12, 20, 28, 0.94)",
        border: `3px solid ${P.accent}`,
        borderRadius: 16,
        padding: "16px 26px",
        textAlign: "center",
        fontFamily: FONTS.mono,
        fontSize: 23,
        fontWeight: 700,
        color: P.accent,
        letterSpacing: "1.8px",
      }}
    >
      FULL-TIME LOBBIES • DISCORD & WHATSAPP CHANNELS
    </div>
  </AbsoluteFill>
);

export const Carousel02Slide: React.FC<Carousel02SlideProps> = ({ slideNumber }) => {
  return (
    <CarouselShellV5 slideNumber={slideNumber}>
      {slideNumber === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                width: 170,
                height: 170,
                borderRadius: 36,
                border: `4px solid ${P.accent}`,
                overflow: "hidden",
                backgroundColor: P.bg,
                boxShadow: `0 0 34px ${P.accentGlow}`,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("cutouts/elevated-logo-transparent.png")}
                style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.03)" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <MonoTag text="DAY 02 // TACTICAL BRIEFING" solid />
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: P.textMuted,
                  letterSpacing: "1.4px",
                }}
              >
                FREE FIRE ESPORTS PIPELINE
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 118,
              lineHeight: 0.9,
              color: P.text,
              marginTop: 8,
            }}
          >
            2 TEAMS.
            <br />
            <span style={{ color: P.accent }}>8 ACTIVE SLOTS.</span>
          </div>

          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 30,
              fontWeight: 500,
              color: P.textMuted,
              lineHeight: 1.4,
            }}
          >
            From Day 1 announcements to real squad formations — here is how Elevated Esports builds City & Open Qualifier rosters under Vaqt.
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
            {["4 ROLES OPEN", "FULL-TIME LOBBIES", "DISCORD + WHATSAPP"].map((pill) => (
              <MonoTag key={pill} text={pill} />
            ))}
          </div>
        </div>
      )}

      {slideNumber === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <MonoTag text="DUAL QUALIFIER TRACKS" solid />
          <div style={{ fontFamily: FONTS.heading, fontSize: 88, lineHeight: 0.94, color: P.text }}>
            TWO ROADMAPS TO THE STAGE
          </div>

          <div
            style={{
              backgroundColor: P.bg,
              border: `2.5px solid ${P.accent}`,
              borderRadius: 20,
              padding: "26px 28px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: P.accent }}>
                TIER 01 // COMPETITIVE LAN
              </span>
              <Trophy size={26} color={P.accent} />
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 68, color: P.text, marginTop: 8, lineHeight: 0.96 }}>
              CITY QUALIFIER ROSTER
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 24, color: P.textMuted, marginTop: 8 }}>
              4 dedicated tournament slots focused on disciplined zone rotations & regional LAN check-ins.
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(5, 43, 35, 0.92)",
              border: `2.5px solid ${P.text}`,
              borderRadius: 20,
              padding: "26px 28px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: P.text }}>
                TIER 02 // ALL-REGION GRIND
              </span>
              <Users size={26} color={P.accent} />
            </div>
            <div style={{ fontFamily: FONTS.heading, fontSize: 68, color: P.accent, marginTop: 8, lineHeight: 0.96 }}>
              OPEN QUALIFIER ROSTER
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 24, color: P.text, marginTop: 8 }}>
              4 high-impact slots engineered for daily no-skin FFC scrims, entry synergy & promotion.
            </div>
          </div>
        </div>
      )}

      {slideNumber === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <MonoTag text="BERMUDA // 4-ROLE BLUEPRINT" solid />
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: P.accent }}>
              SYNERGY MAP
            </span>
          </div>
          <div style={{ fontFamily: FONTS.heading, fontSize: 74, lineHeight: 0.94, color: P.text }}>
            4-ROLE BERMUDA FORMATIONS
          </div>

          {/* Bermuda Tactical Grid Card */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 460,
              borderRadius: 18,
              border: `2.5px solid ${P.accent}`,
              overflow: "hidden",
              backgroundColor: P.bg,
            }}
          >
            <Img
              src={staticFile("cutouts/map-bermuda-sq.png")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(0.54) saturate(0.42) contrast(1.24)",
              }}
            />
            <svg
              width={888}
              height={460}
              viewBox="0 0 888 460"
              style={{ position: "absolute", inset: 0 }}
            >
              <polygon
                points="390,155 670,115 650,335 210,320"
                fill="rgba(0, 245, 155, 0.1)"
                stroke={P.accent}
                strokeWidth={3}
                strokeDasharray="12 8"
              />
              <line x1={390} y1={155} x2={650} y2={335} stroke={P.text} strokeWidth={2} strokeDasharray="8 8" opacity={0.7} />
            </svg>
            {[
              { label: "01 IGL • PEAK", left: 290, top: 128 },
              { label: "02 RUSHER • ENTRY", left: 550, top: 88 },
              { label: "03 SNIPER • OVERWATCH", left: 90, top: 300 },
              { label: "04 NADER • FLANK", left: 540, top: 318 },
            ].map((node) => (
              <div
                key={node.label}
                style={{
                  position: "absolute",
                  left: node.left,
                  top: node.top,
                  backgroundColor: "rgba(6, 10, 15, 0.94)",
                  border: `2px solid ${P.accent}`,
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: P.text,
                }}
              >
                {node.label}
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { icon: <Compass size={22} color={P.accent} />, text: "IGL: Calls Zone 3/4 rotations early" },
              { icon: <Zap size={22} color={P.accent} />, text: "RUSHER: Synchronized 1.5s trade entry" },
              { icon: <Crosshair size={22} color={P.accent} />, text: "SNIPER: Knocks & long-lane lockdown" },
              { icon: <Flame size={22} color={P.accent} />, text: "NADER: Utility breaks & revive cover" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  backgroundColor: P.bg,
                  border: `1.5px solid ${P.accentBorder}`,
                  borderRadius: 12,
                  padding: "12px 14px",
                  fontFamily: FONTS.body,
                  fontSize: 19,
                  fontWeight: 600,
                  color: P.text,
                }}
              >
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {slideNumber === 4 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <MonoTag text="TRUSTED INFRASTRUCTURE" solid />
          <div style={{ fontFamily: FONTS.heading, fontSize: 82, lineHeight: 0.94, color: P.text }}>
            WHY PLAYERS GROW AT ELEVATED
          </div>

          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div
              style={{
                width: 260,
                height: 260,
                borderRadius: "50%",
                border: `4px solid ${P.accent}`,
                overflow: "hidden",
                backgroundColor: P.bg,
                boxShadow: `0 0 30px ${P.accentGlow}`,
                flexShrink: 0,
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
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
              {[
                "Full-time custom scrim lobbies daily",
                "Top-notch management — zero chaos",
                "Trusted transparent trial evaluations",
                "Active Discord + WhatsApp support",
              ].map((line) => (
                <div key={line} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <CheckCircle2 size={26} color={P.accent} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: FONTS.body, fontSize: 24, fontWeight: 700, color: P.text }}>
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 18 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: P.bg,
                border: `2px solid ${P.accent}`,
                borderRadius: 16,
                padding: "18px 20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <MessageSquare size={22} color={P.accent} />
                <span style={{ fontFamily: FONTS.heading, fontSize: 38, color: P.text }}>DISCORD HQ</span>
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: P.accent, marginTop: 6 }}>
                TRIALS • COMMS • VOD REVIEWS
              </div>
            </div>
            <div
              style={{
                flex: 1,
                backgroundColor: P.bg,
                border: `2px solid ${P.accentBorder}`,
                borderRadius: 16,
                padding: "18px 20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Radio size={22} color={P.accent} />
                <span style={{ fontFamily: FONTS.heading, fontSize: 38, color: P.accent }}>WHATSAPP OPS</span>
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: P.textMuted, marginTop: 6 }}>
                SCRIM ALERTS • DIRECT SUPPORT
              </div>
            </div>
          </div>
        </div>
      )}

      {slideNumber === 5 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <MonoTag text="READY TO PLAY COMPETITIVE?" solid />
          <div style={{ fontFamily: FONTS.heading, fontSize: 96, lineHeight: 0.92, color: P.text }}>
            AAP BHI <span style={{ color: P.accent }}>GROW</span> KAR SAKTE HO
          </div>

          <div
            style={{
              backgroundColor: P.bg,
              border: `2.5px solid ${P.accent}`,
              borderRadius: 18,
              padding: "24px 28px",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: P.accent }}>
              STEP 01 // COMMENT BELOW
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 28, fontWeight: 700, color: P.text, marginTop: 8 }}>
              Drop your main role: IGL, Rusher, Sniper, or Nader / Support.
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(5, 43, 35, 0.92)",
              border: `2.5px solid ${P.text}`,
              borderRadius: 18,
              padding: "24px 28px",
            }}
          >
            <div style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: P.accent }}>
              STEP 02 // TAP BIO LINK TO ENTER TRIALS
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 34,
                fontWeight: 700,
                color: P.text,
                marginTop: 8,
              }}
            >
              discord.gg/qQW58cQH5
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
              <ShieldCheck size={22} color={P.accent} />
              <span style={{ fontFamily: FONTS.body, fontSize: 22, color: P.textMuted }}>
                Open both Discord & WhatsApp trial channels directly via @ELEVATED_ESP bio.
              </span>
            </div>
          </div>
        </div>
      )}
    </CarouselShellV5>
  );
};
