import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CheckCircle2, MessageSquare, Shield, Target, Trophy, Users, Zap } from "lucide-react";
import { BODY_FONT, BRAND, DISPLAY_FONT, MONO_FONT } from "../theme/brand";

export const ReelCover01: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.obsidian,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.32) 0%, rgba(12, 23, 43, 0.9) 55%, #070B14 100%)",
        }}
      />

      <div
        style={{
          width: 920,
          backgroundColor: BRAND.colors.frost,
          border: `5px solid ${BRAND.colors.navy}`,
          boxShadow: `16px 16px 0px ${BRAND.colors.sapphire}`,
          borderRadius: 32,
          padding: "46px 46px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: BRAND.colors.navy,
            color: BRAND.colors.ice,
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "0.1em",
            padding: "10px 22px",
            borderRadius: 999,
          }}
        >
          @ELEVATED_ESP // OFFICIAL TRIALS
        </div>

        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: 36,
            overflow: "hidden",
            border: `5px solid ${BRAND.colors.sapphire}`,
            marginTop: 26,
            backgroundColor: BRAND.colors.obsidian,
          }}
        >
          <Img
            src={staticFile("images/elevated-logo.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 112,
            lineHeight: 0.92,
            color: BRAND.colors.inkDark,
            marginTop: 28,
          }}
        >
          4 RANDOM PLAYERS
        </div>

        <div
          style={{
            backgroundColor: BRAND.colors.sapphire,
            color: BRAND.colors.frost,
            fontFamily: DISPLAY_FONT,
            fontSize: 82,
            lineHeight: 1,
            padding: "12px 28px",
            borderRadius: 16,
            marginTop: 12,
          }}
        >
          2 QUALIFIER TEAMS
        </div>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {["FREE COACH & ANALYST", "META MEETINGS", "DISCORD IN BIO"].map((tag) => (
            <div
              key={tag}
              style={{
                backgroundColor: BRAND.colors.navy,
                color: BRAND.colors.gold,
                fontFamily: MONO_FONT,
                fontSize: 21,
                fontWeight: 700,
                padding: "10px 18px",
                borderRadius: 10,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export type CarouselSlideProps = {
  readonly slideNumber: number;
};

export const Carousel01Slide: React.FC<CarouselSlideProps> = ({ slideNumber }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.obsidian,
        padding: 64,
        justifyContent: "space-between",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 80% 15%, rgba(56, 189, 248, 0.22) 0%, rgba(12, 23, 43, 0.9) 55%, #070B14 100%)",
        }}
      />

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
              width: 56,
              height: 56,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${BRAND.colors.ice}`,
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
              fontSize: 24,
              fontWeight: 700,
              color: BRAND.colors.frost,
            }}
          >
            @ELEVATED_ESP
          </span>
        </div>

        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            color: BRAND.colors.ice,
            backgroundColor: BRAND.colors.navy,
            border: `1.5px solid ${BRAND.colors.ice}`,
            padding: "8px 18px",
            borderRadius: 999,
          }}
        >
          0{slideNumber} / 05
        </span>
      </div>

      <div
        style={{
          position: "relative",
          backgroundColor: BRAND.colors.frost,
          border: `5px solid ${BRAND.colors.navy}`,
          boxShadow: `14px 14px 0px ${BRAND.colors.sapphire}`,
          borderRadius: 28,
          padding: "52px 48px",
          flex: 1,
          marginTop: 34,
          marginBottom: 34,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {slideNumber === 1 && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 24 }}>
              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 24,
                  overflow: "hidden",
                  border: `4px solid ${BRAND.colors.sapphire}`,
                  backgroundColor: BRAND.colors.obsidian,
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile("images/elevated-logo.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span
                  style={{
                    display: "inline-block",
                    backgroundColor: BRAND.colors.navy,
                    color: BRAND.colors.ice,
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    padding: "8px 16px",
                    borderRadius: 8,
                    alignSelf: "flex-start",
                  }}
                >
                  OFFICIAL RECRUITMENT BRIEF
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    color: BRAND.colors.sapphire,
                  }}
                >
                  PHASE 01 // CITY & OPEN QUALIFIERS
                </span>
              </div>
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 120, lineHeight: 0.92, color: BRAND.colors.inkDark }}>
              ELEVATED ESPORTS
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 80, lineHeight: 1, color: BRAND.colors.sapphire, marginTop: 8 }}>
              ROSTER TRIALS OPEN
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 31, fontWeight: 600, color: BRAND.colors.inkMuted, marginTop: 22, lineHeight: 1.4 }}>
              Led by VAQT — building two serious Free Fire competitive squads with free coaching, analyst VOD review, and meta strategy.
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              {["2 TEAMS", "FREE COACH + ANALYST", "DISCORD IN BIO"].map((pill) => (
                <span
                  key={pill}
                  style={{
                    backgroundColor: BRAND.colors.navy,
                    color: BRAND.colors.gold,
                    fontFamily: MONO_FONT,
                    fontSize: 19,
                    fontWeight: 700,
                    padding: "10px 16px",
                    borderRadius: 10,
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </>
        )}

        {slideNumber === 2 && (
          <>
            <div style={{ fontFamily: MONO_FONT, fontSize: 24, fontWeight: 700, color: BRAND.colors.sapphire }}>
              TWO COMPETITIVE PATHS
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 96, lineHeight: 0.95, color: BRAND.colors.inkDark, marginTop: 14 }}>
              2 DEDICATED LINEUPS
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 30 }}>
              <div style={{ backgroundColor: BRAND.colors.navy, color: BRAND.colors.frost, padding: 28, borderRadius: 20 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 22, color: BRAND.colors.ice }}>TEAM 01</div>
                <div style={{ fontFamily: DISPLAY_FONT, fontSize: 64, marginTop: 4 }}>CITY QUALIFIER ROSTER</div>
                <div style={{ fontFamily: BODY_FONT, fontSize: 26, color: BRAND.colors.silver, marginTop: 6 }}>
                  Focused on official city/LAN qualifiers & high-pressure lobbies.
                </div>
              </div>
              <div style={{ backgroundColor: BRAND.colors.sapphire, color: BRAND.colors.frost, padding: 28, borderRadius: 20 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 22, color: BRAND.colors.gold }}>TEAM 02</div>
                <div style={{ fontFamily: DISPLAY_FONT, fontSize: 64, marginTop: 4 }}>OPEN QUALIFIERS ROSTER</div>
                <div style={{ fontFamily: BODY_FONT, fontSize: 26, color: BRAND.colors.frostSoft, marginTop: 6 }}>
                  Daily paid-tier grind, open qualifiers & talent promotion.
                </div>
              </div>
            </div>
          </>
        )}

        {slideNumber === 3 && (
          <>
            <div style={{ fontFamily: MONO_FONT, fontSize: 24, fontWeight: 700, color: BRAND.colors.sapphire }}>
              REQUIREMENTS & OPEN ROLES
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 92, lineHeight: 0.95, color: BRAND.colors.inkDark, marginTop: 14 }}>
              WHO WE ARE SCOUTING
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 28 }}>
              {["SNIPER / IGL", "NADER / IGL", "PRIMARY RUSHER", "SECONDARY / SUPPORT"].map((role) => (
                <div
                  key={role}
                  style={{
                    backgroundColor: BRAND.colors.navy,
                    color: BRAND.colors.frost,
                    padding: "24px 20px",
                    borderRadius: 18,
                    fontFamily: DISPLAY_FONT,
                    fontSize: 44,
                    textAlign: "center",
                    border: `2px solid ${BRAND.colors.ice}`,
                  }}
                >
                  {role}
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 28,
                backgroundColor: BRAND.colors.gold,
                color: BRAND.colors.obsidian,
                padding: "20px 24px",
                borderRadius: 16,
                fontFamily: BODY_FONT,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              Must Have: ₹65+ paid lobby clips + calm comms & good behaviour.
            </div>
          </>
        )}

        {slideNumber === 4 && (
          <>
            <div style={{ fontFamily: MONO_FONT, fontSize: 24, fontWeight: 700, color: BRAND.colors.sapphire }}>
              UNFAIR COMPETITIVE EDGE
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 92, lineHeight: 0.95, color: BRAND.colors.inkDark, marginTop: 14 }}>
              WHAT EVERY PLAYER GETS
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 28 }}>
              {[
                "Train daily alongside experienced tournament players",
                "FREE dedicated Coach & Analyst to re-mark your VOD mistakes",
                "Joint All-Lineup Meta Meetings so rotations & gun meta stay sharp",
                "Structured scrim slots & clear path toward T1 / Semi-T1 play",
              ].map((line) => (
                <div
                  key={line}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    backgroundColor: BRAND.colors.frostSoft,
                    border: `2px solid ${BRAND.colors.navy}`,
                    padding: "20px 22px",
                    borderRadius: 16,
                  }}
                >
                  <CheckCircle2 size={36} color={BRAND.colors.sapphire} style={{ flexShrink: 0 }} />
                  <span style={{ fontFamily: BODY_FONT, fontSize: 27, fontWeight: 700, color: BRAND.colors.inkDark }}>
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {slideNumber === 5 && (
          <>
            <div style={{ fontFamily: MONO_FONT, fontSize: 24, fontWeight: 700, color: BRAND.colors.sapphire }}>
              FAST-TRACK YOUR TRIAL
            </div>
            <div style={{ fontFamily: DISPLAY_FONT, fontSize: 96, lineHeight: 0.95, color: BRAND.colors.inkDark, marginTop: 14 }}>
              HOW TO APPLY TODAY
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 28 }}>
              <div style={{ backgroundColor: BRAND.colors.navy, color: BRAND.colors.frost, padding: 26, borderRadius: 18 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 22, color: BRAND.colors.ice }}>STEP 01</div>
                <div style={{ fontFamily: BODY_FONT, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                  Comment your Role below this post (Sniper / IGL / Nader / Rusher).
                </div>
              </div>
              <div style={{ backgroundColor: BRAND.colors.sapphire, color: BRAND.colors.frost, padding: 26, borderRadius: 18 }}>
                <div style={{ fontFamily: MONO_FONT, fontSize: 22, color: BRAND.colors.gold }}>STEP 02</div>
                <div style={{ fontFamily: BODY_FONT, fontSize: 30, fontWeight: 700, marginTop: 6 }}>
                  Join Discord from our Bio Link & drop your UID + ₹65+ clips in #trials-apply.
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <div
        style={{
          position: "relative",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: MONO_FONT,
          fontSize: 22,
          color: BRAND.colors.silver,
        }}
      >
        <span>SWIPE FOR FULL DETAILS →</span>
        <span style={{ color: BRAND.colors.gold }}>SAVE & SHARE WITH YOUR SQUAD</span>
      </div>
    </AbsoluteFill>
  );
};

export const HighlightIconCover: React.FC<{ readonly label: string }> = ({ label }) => {
  const Icon =
    label === "TRIALS"
      ? Zap
      : label === "ROSTERS"
        ? Users
        : label === "COACH"
          ? Target
          : label === "PROOF"
            ? Trophy
            : label === "RULES"
              ? Shield
              : MessageSquare;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.obsidian,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 720,
          height: 720,
          borderRadius: 999,
          backgroundColor: BRAND.colors.navy,
          border: `16px solid ${BRAND.colors.ice}`,
          boxShadow: "0 0 80px rgba(56, 189, 248, 0.3)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <Icon size={240} color={BRAND.colors.frost} strokeWidth={1.8} />
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 108,
            letterSpacing: "0.08em",
            color: BRAND.colors.ice,
          }}
        >
          {label}
        </div>
      </div>
    </AbsoluteFill>
  );
};

