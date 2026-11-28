import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  CheckCircle2,
  Crosshair,
  Flame,
  MessageSquare,
  ShieldCheck,
  Target,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { BRAND, DISPLAY_FONT, BODY_FONT, MONO_FONT } from "../theme/brand";
import { VoxCard } from "../components/VoxCard";

export const Act1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slots = ["SLOT 01", "SLOT 02", "SLOT 03", "SLOT 04"];

  const highlightWidth = interpolate(frame, [16, 44], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 295,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 26,
      }}
    >
      <VoxCard variant="frost" badge="CASE FILE // RECRUITMENT 01">
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 96,
            lineHeight: 0.94,
            letterSpacing: "0.01em",
            color: BRAND.colors.inkDark,
          }}
        >
          4 RANDOM PLAYERS
        </div>
        <div
          style={{
            marginTop: 10,
            position: "relative",
            display: "inline-block",
            padding: "8px 18px",
            borderRadius: 10,
            overflow: "hidden",
            backgroundColor: BRAND.colors.navy,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${highlightWidth}%`,
              backgroundColor: BRAND.colors.ice,
            }}
          />
          <span
            style={{
              position: "relative",
              fontFamily: DISPLAY_FONT,
              fontSize: 66,
              lineHeight: 1,
              color: highlightWidth > 50 ? BRAND.colors.obsidian : BRAND.colors.frost,
              letterSpacing: "0.03em",
            }}
          >
            ESPORTS JOURNEY CHANGE?
          </span>
        </div>
      </VoxCard>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          marginTop: 8,
        }}
      >
        {slots.map((label, i) => {
          const pop = spring({
            frame: Math.max(0, frame - (34 + i * 16)),
            fps,
            config: { damping: 14, stiffness: 220 },
          });
          const s = interpolate(pop, [0, 1], [0.7, 1]);
          const op = interpolate(pop, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });

          return (
            <div
              key={label}
              style={{
                backgroundColor: BRAND.colors.navyCard,
                border: `2.5px solid ${i === 3 ? BRAND.colors.gold : BRAND.colors.ice}`,
                borderRadius: 18,
                padding: "22px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: op,
                scale: `${s}`,
                boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 18,
                    fontWeight: 700,
                    color: i === 3 ? BRAND.colors.gold : BRAND.colors.ice,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: 44,
                    color: BRAND.colors.frost,
                    lineHeight: 1.05,
                    marginTop: 4,
                  }}
                >
                  OPEN SPOT
                </div>
              </div>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  backgroundColor: "rgba(56, 189, 248, 0.14)",
                  border: "1.5px solid rgba(56, 189, 248, 0.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Users size={30} color={i === 3 ? BRAND.colors.gold : BRAND.colors.ice} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Act2Teams: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170 },
  });
  const logoScale = interpolate(logoPop, [0, 1], [0.85, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 280,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <VoxCard variant="navy" style={{ padding: "24px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 138,
              height: 138,
              borderRadius: 22,
              overflow: "hidden",
              border: `3px solid ${BRAND.colors.ice}`,
              backgroundColor: BRAND.colors.obsidian,
              flexShrink: 0,
              scale: `${logoScale}`,
            }}
          >
            <Img
              src={staticFile("images/elevated-logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: BRAND.colors.ice,
                letterSpacing: "0.08em",
              }}
            >
              FOUNDER // Vaqt
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 66,
                lineHeight: 0.96,
                color: BRAND.colors.frost,
                marginTop: 4,
              }}
            >
              ELEVATED ESPORTS
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 26,
                fontWeight: 600,
                color: BRAND.colors.silver,
                marginTop: 6,
              }}
            >
              Forming 2 Competitive Rosters
            </div>
          </div>
        </div>
      </VoxCard>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <VoxCard delayFrames={58} variant="frost" badge="ROSTER 01">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Trophy size={32} color={BRAND.colors.sapphire} />
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 18,
                fontWeight: 700,
                color: BRAND.colors.sapphire,
              }}
            >
              LAN / CITY TRACK
            </span>
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 58,
              lineHeight: 0.95,
              color: BRAND.colors.inkDark,
            }}
          >
            CITY QUALIFIER
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: BODY_FONT,
              fontSize: 23,
              fontWeight: 600,
              color: BRAND.colors.inkMuted,
              lineHeight: 1.3,
            }}
          >
            High-tier synergy squad built for official qualifiers.
          </div>
        </VoxCard>

        <VoxCard delayFrames={98} variant="accent" badge="ROSTER 02">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Flame size={32} color={BRAND.colors.gold} />
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: 18,
                fontWeight: 700,
                color: BRAND.colors.gold,
              }}
            >
              GRIND TRACK
            </span>
          </div>
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 58,
              lineHeight: 0.95,
              color: BRAND.colors.frost,
            }}
          >
            OPEN QUALIFIERS
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: BODY_FONT,
              fontSize: 23,
              fontWeight: 500,
              color: BRAND.colors.silver,
              lineHeight: 1.3,
            }}
          >
            Hungry grinders leveling up through daily scrims.
          </div>
        </VoxCard>
      </div>
    </div>
  );
};

export const Act3SupportAndRoles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { title: "EXPERIENCED PLAYERS", tag: "DAILY SCRIMS", delay: 8 },
    { title: "FREE COACH", tag: "100% FREE", delay: 72 },
    { title: "FREE ANALYST", tag: "MISTAKES RE-MARKED", delay: 112 },
  ];

  const roles = ["SNIPER / IGL", "NADER / IGL", "PRIMARY", "SECONDARY"];

  const circleProgress = interpolate(frame, [145, 190], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rolesPop = spring({
    frame: Math.max(0, frame - 196),
    fps,
    config: { damping: 16, stiffness: 190 },
  });
  const rolesOpacity = interpolate(rolesPop, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });
  const rolesY = interpolate(rolesPop, [0, 1], [28, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 270,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <VoxCard variant="frost" badge="WHAT WE PROVIDE" style={{ padding: "22px 26px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map((item) => {
            const p = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 16, stiffness: 200 },
            });
            const op = interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
            const tx = interpolate(p, [0, 1], [-24, 0]);
            return (
              <div
                key={item.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: BRAND.colors.frostSoft,
                  border: `2px solid ${BRAND.colors.navy}`,
                  borderRadius: 14,
                  padding: "12px 18px",
                  opacity: op,
                  translate: `${tx}px 0px`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <CheckCircle2 size={28} color={BRAND.colors.sapphire} />
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontSize: 40,
                      color: BRAND.colors.inkDark,
                      lineHeight: 1,
                    }}
                  >
                    {item.title}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 17,
                    fontWeight: 700,
                    backgroundColor: BRAND.colors.navy,
                    color: BRAND.colors.ice,
                    padding: "6px 12px",
                    borderRadius: 8,
                  }}
                >
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </VoxCard>

      <VoxCard delayFrames={130} variant="navy" style={{ padding: "18px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 18,
                fontWeight: 700,
                color: BRAND.colors.gold,
              }}
            >
              VOD REVIEW // RE-MARK SYSTEM
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 26,
                fontWeight: 700,
                color: BRAND.colors.frost,
                marginTop: 4,
              }}
            >
              Mistakes Spotted â†’ Fixed Fast
            </div>
          </div>
          <svg width="160" height="78" viewBox="0 0 160 78">
            <rect
              x="4"
              y="4"
              width="152"
              height="70"
              rx="10"
              fill="rgba(7,11,20,0.75)"
              stroke="rgba(56,189,248,0.4)"
              strokeWidth="1.5"
            />
            <path
              d="M 18 58 L 54 44 L 84 48 L 116 24 L 142 16"
              fill="none"
              stroke={BRAND.colors.ice}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle
              cx="84"
              cy="48"
              r="14"
              fill="none"
              stroke={BRAND.colors.gold}
              strokeWidth="3"
              strokeDasharray="260"
              strokeDashoffset={circleProgress}
            />
            <circle cx="142" cy="16" r="5" fill={BRAND.colors.emerald} />
          </svg>
        </div>
      </VoxCard>

      <div
        style={{
          opacity: rolesOpacity,
          translate: `0px ${rolesY}px`,
          backgroundColor: "rgba(12, 23, 43, 0.94)",
          border: `2px solid ${BRAND.colors.gold}`,
          borderRadius: 18,
          padding: "16px 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 18,
              fontWeight: 700,
              color: BRAND.colors.ice,
            }}
          >
            OPEN ROLES
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 17,
              fontWeight: 700,
              backgroundColor: BRAND.colors.gold,
              color: BRAND.colors.obsidian,
              padding: "4px 12px",
              borderRadius: 999,
            }}
          >
            â‚¹65+ PAID LOBBY EXP â€¢ GOOD BEHAVIOUR
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
          {roles.map((r) => (
            <div
              key={r}
              style={{
                backgroundColor: BRAND.colors.frost,
                color: BRAND.colors.inkDark,
                borderRadius: 10,
                padding: "10px 8px",
                textAlign: "center",
                fontFamily: DISPLAY_FONT,
                fontSize: 28,
                letterSpacing: "0.02em",
              }}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Act4MetaMeetings: React.FC = () => {
  const frame = useCurrentFrame();
  const lineDraw = interpolate(frame, [20, 75], [220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillars = [
    { icon: Crosshair, title: "GUN & SKILL META", sub: "Updated patch strats" },
    { icon: Target, title: "ZONE ROTATIONS", sub: "Drop & end-game calls" },
    { icon: TrendingUp, title: "SQUAD SYNERGY", sub: "All-lineup feedback" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 285,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      <VoxCard variant="frost" badge="SYSTEM // ALL LINEUPS SYNC">
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 72,
            lineHeight: 0.95,
            color: BRAND.colors.inkDark,
          }}
        >
          LINEUP META MEETINGS
        </div>

        <svg width="816" height="210" viewBox="0 0 816 210" style={{ marginTop: 14 }}>
          <line
            x1="150"
            y1="105"
            x2="408"
            y2="105"
            stroke={BRAND.colors.sapphire}
            strokeWidth="5"
            strokeDasharray="220"
            strokeDashoffset={lineDraw}
          />
          <line
            x1="408"
            y1="105"
            x2="666"
            y2="105"
            stroke={BRAND.colors.sapphire}
            strokeWidth="5"
            strokeDasharray="220"
            strokeDashoffset={lineDraw}
          />

          <rect x="20" y="55" width="210" height="100" rx="16" fill={BRAND.colors.navy} />
          <text
            x="125"
            y="100"
            textAnchor="middle"
            fill={BRAND.colors.ice}
            fontFamily={MONO_FONT}
            fontSize="18"
            fontWeight="700"
          >
            ROSTER 01
          </text>
          <text
            x="125"
            y="132"
            textAnchor="middle"
            fill={BRAND.colors.frost}
            fontFamily={DISPLAY_FONT}
            fontSize="32"
          >
            CITY QUALIFIER
          </text>

          <rect
            x="298"
            y="36"
            width="220"
            height="138"
            rx="20"
            fill={BRAND.colors.sapphire}
            stroke={BRAND.colors.navy}
            strokeWidth="4"
          />
          <text
            x="408"
            y="90"
            textAnchor="middle"
            fill={BRAND.colors.gold}
            fontFamily={MONO_FONT}
            fontSize="18"
            fontWeight="700"
          >
            META HUB
          </text>
          <text
            x="408"
            y="126"
            textAnchor="middle"
            fill={BRAND.colors.frost}
            fontFamily={DISPLAY_FONT}
            fontSize="36"
          >
            COACH + ANALYST
          </text>

          <rect x="586" y="55" width="210" height="100" rx="16" fill={BRAND.colors.navy} />
          <text
            x="691"
            y="100"
            textAnchor="middle"
            fill={BRAND.colors.gold}
            fontFamily={MONO_FONT}
            fontSize="18"
            fontWeight="700"
          >
            ROSTER 02
          </text>
          <text
            x="691"
            y="132"
            textAnchor="middle"
            fill={BRAND.colors.frost}
            fontFamily={DISPLAY_FONT}
            fontSize="32"
          >
            OPEN QUALIFIER
          </text>
        </svg>
      </VoxCard>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <VoxCard
              key={p.title}
              delayFrames={24 + idx * 14}
              variant="navy"
              style={{ padding: "20px 18px" }}
            >
              <Icon size={30} color={BRAND.colors.ice} />
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: 34,
                  color: BRAND.colors.frost,
                  marginTop: 10,
                  lineHeight: 1.05,
                }}
              >
                {p.title}
              </div>
              <div
                style={{
                  fontFamily: BODY_FONT,
                  fontSize: 20,
                  color: BRAND.colors.silver,
                  marginTop: 6,
                }}
              >
                {p.sub}
              </div>
            </VoxCard>
          );
        })}
      </div>
    </div>
  );
};

export const Act5Potential: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.sin(frame * 0.25);

  return (
    <div
      style={{
        position: "absolute",
        top: 290,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <VoxCard variant="frost" badge="POTENTIAL CHECK">
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 82,
            lineHeight: 0.94,
            color: BRAND.colors.inkDark,
          }}
        >
          TIME WASTE MAT KARO.
        </div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 30,
            fontWeight: 700,
            color: BRAND.colors.sapphire,
            marginTop: 10,
          }}
        >
          Prove your game in official scrims & qualifiers.
        </div>
      </VoxCard>

      <VoxCard delayFrames={86} variant="navy" style={{ padding: "24px 28px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: BRAND.colors.ice,
            }}
          >
            4 PLAYER ROSTER CORE
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 20,
              fontWeight: 700,
              color: BRAND.colors.gold,
            }}
          >
            1 OF 4 COULD BE YOU
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
          {[1, 2, 3, 4].map((slot) => {
            const isHero = slot === 4;
            return (
              <div
                key={slot}
                style={{
                  backgroundColor: isHero ? BRAND.colors.gold : "rgba(255,255,255,0.06)",
                  border: `2.5px solid ${isHero ? BRAND.colors.frost : BRAND.colors.ice}`,
                  borderRadius: 16,
                  padding: "22px 12px",
                  textAlign: "center",
                  scale: isHero ? `${pulse}` : "1",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center" }}>
                  {isHero ? (
                    <Zap size={38} color={BRAND.colors.obsidian} />
                  ) : (
                    <UserCheck size={34} color={BRAND.colors.ice} />
                  )}
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: 40,
                    marginTop: 10,
                    color: isHero ? BRAND.colors.obsidian : BRAND.colors.frost,
                  }}
                >
                  {isHero ? "YOU?" : `P-0${slot}`}
                </div>
              </div>
            );
          })}
        </div>
      </VoxCard>
    </div>
  );
};

export const Act6DualCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const roles = ["SNIPER", "IGL", "NADER", "RUSHER"];
  const activeRoleIndex = Math.floor(frame / 18) % roles.length;

  const arrowBob = 8 * Math.sin(frame * 0.25);
  const logoSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0.88, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 280,
        left: 72,
        right: 128,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      <VoxCard variant="frost" badge="STEP 01 // ENGAGE">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <MessageSquare size={38} color={BRAND.colors.sapphire} />
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 64,
              lineHeight: 0.96,
              color: BRAND.colors.inkDark,
            }}
          >
            COMMENT YOUR ROLE ðŸ‘‡
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          {roles.map((r, idx) => {
            const active = idx === activeRoleIndex;
            return (
              <div
                key={r}
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "12px 8px",
                  borderRadius: 12,
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  fontWeight: 700,
                  backgroundColor: active ? BRAND.colors.sapphire : BRAND.colors.frostSoft,
                  color: active ? BRAND.colors.frost : BRAND.colors.inkDark,
                  border: `2px solid ${active ? BRAND.colors.navy : "rgba(15,23,42,0.2)"}`,
                }}
              >
                {r}
              </div>
            );
          })}
        </div>
      </VoxCard>

      <VoxCard
        delayFrames={75}
        variant="navy"
        style={{
          padding: "26px 30px",
          border: `3px solid ${BRAND.colors.gold}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: 22,
              overflow: "hidden",
              border: `3px solid ${BRAND.colors.ice}`,
              flexShrink: 0,
              scale: `${logoScale}`,
            }}
          >
            <Img
              src={staticFile("images/elevated-logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 19,
                fontWeight: 700,
                color: BRAND.colors.gold,
                letterSpacing: "0.08em",
              }}
            >
              STEP 02 // FAST-TRACK TRIAL
            </div>
            <div
              style={{
                fontFamily: DISPLAY_FONT,
                fontSize: 66,
                lineHeight: 0.95,
                color: BRAND.colors.frost,
                marginTop: 4,
              }}
            >
              DISCORD LINK IN BIO
            </div>
            <div
              style={{
                marginTop: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                backgroundColor: BRAND.colors.ice,
                color: BRAND.colors.obsidian,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 700,
                padding: "10px 18px",
                borderRadius: 10,
                translate: `0px ${arrowBob}px`,
              }}
            >
              <ShieldCheck size={24} />
              JOIN @ELEVATED_ESP DISCORD â†‘
            </div>
          </div>
        </div>
      </VoxCard>
    </div>
  );
};

