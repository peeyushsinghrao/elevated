import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import {
  Users,
  ShieldCheck,
  BarChart3,
  Crosshair,
  MapPin,
  Globe,
  ArrowRight,
  Zap,
  MessageSquare,
} from 'lucide-react';
import { FONTS, C } from '../theme/brand';
import { GlowText } from '../components/GlowText';
import { NeonBorder } from '../components/NeonBorder';
import { ParticleField } from '../components/ParticleField';
import { LightBurst, VignetteOverlay } from '../components/LightBurst';

// ---------------------------------------------------------------------------
// SHARED VISUAL PRIMITIVES (Optimized for fast CPU rasterization)
// ---------------------------------------------------------------------------

const CinematicBG: React.FC<{ accent?: string }> = ({ accent = C.ice }) => {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse 80% 55% at 50% 18%, ${accent}20 0%, transparent 70%),
            radial-gradient(ellipse 60% 45% at 80% 78%, ${C.sapphire}24 0%, transparent 60%),
            linear-gradient(180deg, #060910 0%, #0C172B 50%, #060910 100%)
          `,
        }}
      />
      <ParticleField opacity={0.9} />
      <VignetteOverlay />
    </>
  );
};

const AccentLine: React.FC<{ startFrame: number; color?: string; align?: 'center' | 'left' }> = ({
  startFrame,
  color = C.ice,
  align = 'center',
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  const { fps } = useVideoConfig();
  if (f < 0) return <div style={{ width: '100%', height: 3 }} />;
  const p = spring({ frame: f, fps, config: { damping: 24, stiffness: 220 }, durationInFrames: 14 });
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
      }}
    >
      <div
        style={{
          width: `${interpolate(p, [0, 1], [0, align === 'center' ? 76 : 68])}%`,
          height: 3,
          borderRadius: 99,
          background:
            align === 'center'
              ? `linear-gradient(90deg, transparent, ${color}, transparent)`
              : `linear-gradient(90deg, ${color}, ${color}60, transparent)`,
          boxShadow: `0 0 12px ${color}`,
        }}
      />
    </div>
  );
};

const StaggeredHeadline: React.FC<{
  words: string[];
  startFrame: number;
  stagger?: number;
  fontSize?: number;
  color?: string;
  glowColor?: string;
  align?: 'center' | 'left';
}> = ({ words, startFrame, stagger = 4, fontSize = 96, color = C.frost, glowColor = C.ice, align = 'left' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0 16px',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
      }}
    >
      {words.map((word, i) => {
        const f = frame - startFrame - i * stagger;
        const p = f >= 0 ? spring({ frame: f, fps, config: { damping: 16, stiffness: 185 }, durationInFrames: 14 }) : 0;
        const settled = p >= 0.995;
        return (
          <span
            key={i}
            style={{
              fontFamily: FONTS.heading,
              fontSize,
              fontWeight: 900,
              color,
              opacity: interpolate(p, [0, 0.35], [0, 1]),
              transform: settled
                ? undefined
                : `translateY(${interpolate(p, [0, 1], [50, 0])}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
              display: 'inline-block',
              lineHeight: 0.98,
              letterSpacing: '-1.5px',
              textShadow: `0 0 14px ${glowColor}, 0 0 32px ${glowColor}80`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 1 - HOOK (global 0-142, speech 0.18s - 4.37s)
//   0.18s-1.25s (f 5-38):   "Ek aisa step jisse ki main"
//   1.30s-2.55s (f 39-76):  "char random logon ki"
//   2.55s-3.45s (f 76-104): "esports journey"
//   3.45s-4.37s (f 104-131):"change kar sakta hoon"
// ---------------------------------------------------------------------------
export const Act1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slots = [
    { id: '01', label: 'PLAYER 1', start: 41, isYou: false },
    { id: '02', label: 'PLAYER 2', start: 46, isYou: false },
    { id: '03', label: 'PLAYER 3', start: 51, isYou: false },
    { id: '04', label: 'YOU ?', start: 56, isYou: true },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.ice} />

      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <GlowText
          startFrame={1}
          animStyle="fade"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 22, color: C.ice, letterSpacing: '6px' }}
        >
          @ELEVATED_ESP
        </GlowText>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 190,
          bottom: 620,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
        }}
      >
        <GlowText
          startFrame={3}
          animStyle="rise"
          glowColor={C.ice}
          style={{
            fontFamily: FONTS.mono,
            fontSize: 26,
            color: C.ice,
            letterSpacing: '5px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <Zap size={24} color={C.gold} />
          <span>EK AISA STEP</span>
        </GlowText>

        <StaggeredHeadline
          words={['4', 'RANDOM', 'LOGON', 'KI']}
          startFrame={38}
          stagger={4}
          fontSize={114}
          color={C.frost}
          glowColor={C.ice}
          align="center"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          <StaggeredHeadline words={['ESPORTS']} startFrame={74} fontSize={92} color={C.ice} glowColor={C.ice} align="center" />
          <StaggeredHeadline words={['JOURNEY']} startFrame={82} fontSize={92} color={C.frost} glowColor={C.ice} align="center" />
        </div>

        <StaggeredHeadline
          words={['CHANGE', 'HO', 'SAKTI', 'HAI?']}
          startFrame={100}
          stagger={3}
          fontSize={74}
          color={C.gold}
          glowColor={C.gold}
          align="center"
        />

        <AccentLine startFrame={110} color={C.ice} align="center" />

        <div style={{ display: 'flex', gap: 14, width: '100%', justifyContent: 'center', marginTop: 10 }}>
          {slots.map((s) => {
            const f = frame - s.start;
            const p = f >= 0 ? spring({ frame: f, fps, config: { damping: 14, stiffness: 210 }, durationInFrames: 12 }) : 0;
            const borderCol = s.isYou ? C.gold : C.ice;
            const settled = p >= 0.995;
            return (
              <div
                key={s.id}
                style={{
                  flex: 1,
                  opacity: interpolate(p, [0, 0.3], [0, 1]),
                  transform: settled
                    ? undefined
                    : `translateY(${interpolate(p, [0, 1], [30, 0])}px) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
                  borderRadius: 14,
                  padding: '16px 10px',
                  background: s.isYou
                    ? 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(7,11,20,0.92))'
                    : 'rgba(12,23,43,0.85)',
                  border: `1.5px solid ${borderCol}`,
                  boxShadow: `0 0 14px ${borderCol}40`,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: borderCol, letterSpacing: '2px' }}>#{s.id}</div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 32, color: s.isYou ? C.gold : C.frost, marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <LightBurst startFrame={3} color={C.ice} size={760} x="50%" y="42%" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 2 - VAQT INTRO & 2 TEAMS (global 142-321, local 0-178)
//   local 6-52   (4.93s-6.47s): "Hi, mera naam hai Vaqt"
//   local 52-105 (6.47s-8.23s): "aur main soch raha hoon ki main do team form karta hoon"
//   local 105-140(8.23s-9.40s): "ek City Qualifier"
//   local 136-171(9.27s-10.43s):"and ek Open Qualifiers ke liye"
// ---------------------------------------------------------------------------
export const Act2Teams: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.sapphire} />

      <div style={{ position: 'absolute', top: 110, left: 64 }}>
        <GlowText
          startFrame={2}
          animStyle="slide-left"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 20, color: C.ice, letterSpacing: '5px' }}
        >
          ELEVATED ESPORTS • FOUNDER
        </GlowText>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 190,
          bottom: 620,
          left: 64,
          right: 64,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <GlowText
          startFrame={5}
          animStyle="slide-left"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 28, color: C.ice, letterSpacing: '4px' }}
        >
          HI, MERA NAAM HAI
        </GlowText>

        <StaggeredHeadline words={['VAQT']} startFrame={24} fontSize={154} color={C.frost} glowColor={C.ice} align="left" />

        <AccentLine startFrame={32} color={C.gold} align="left" />

        <div style={{ marginTop: 10 }}>
          <StaggeredHeadline
            words={['2', 'TEAMS', 'FORM', 'KAR', 'RAHA', 'HOON']}
            startFrame={64}
            stagger={4}
            fontSize={58}
            color={C.frost}
            glowColor={C.ice}
            align="left"
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', marginTop: 10 }}>
          <NeonBorder color1={C.ice} color2={C.sapphire} startFrame={105} borderRadius={16} glowOpacity={0.55} style={{ width: '100%' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(56,189,248,0.16), rgba(7,11,20,0.95))',
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.ice, letterSpacing: '3px' }}>TEAM 01</div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 54, color: C.frost, lineHeight: 1.05, marginTop: 4 }}>
                  CITY QUALIFIER
                </div>
              </div>
              <MapPin size={40} color={C.ice} />
            </div>
          </NeonBorder>

          <NeonBorder color1={C.gold} color2={C.sapphire} startFrame={136} borderRadius={16} glowOpacity={0.55} style={{ width: '100%' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(245,158,11,0.16), rgba(7,11,20,0.95))',
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.gold, letterSpacing: '3px' }}>TEAM 02</div>
                <div style={{ fontFamily: FONTS.heading, fontSize: 54, color: C.frost, lineHeight: 1.05, marginTop: 4 }}>
                  OPEN QUALIFIERS
                </div>
              </div>
              <Globe size={40} color={C.gold} />
            </div>
          </NeonBorder>
        </div>
      </div>

      <LightBurst startFrame={22} color={C.sapphire} size={620} x="78%" y="32%" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 3 - TRAINING, FREE COACH & ANALYST (global 321-588, local 0-266)
//   local 6-108   (10.90s-14.30s): "jisko hum train karenge with experienced players ke saath"
//   local 108-145 (14.30s-15.53s): "aur provide karwayenge free coach"
//   local 145-188 (15.53s-16.97s): "and analyst"
//   local 188-262 (16.97s-19.44s): "jo aapke mistakes ko re-mark karke aapko grow karwane mein help karega"
// ---------------------------------------------------------------------------
const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  sub: string;
  startFrame: number;
  accent?: string;
}> = ({ icon, title, sub, startFrame, accent = C.ice }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - startFrame;
  if (f < 0) return null;
  const p = spring({ frame: f, fps, config: { damping: 16, stiffness: 185 }, durationInFrames: 14 });
  const settled = p >= 0.995;
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 0.35], [0, 1]),
        transform: settled ? undefined : `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
        background: `linear-gradient(135deg, ${accent}1A, rgba(12,23,43,0.9))`,
        border: `1.5px solid ${accent}66`,
        borderRadius: 16,
        padding: '22px 26px',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        boxShadow: `0 0 16px ${accent}25`,
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 14,
          background: `${accent}22`,
          border: `1px solid ${accent}80`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: FONTS.heading, fontSize: 42, color: C.frost, letterSpacing: '-0.5px', lineHeight: 1 }}>
          {title}
        </div>
        <div style={{ fontFamily: FONTS.body, fontSize: 23, color: accent === C.gold ? C.gold : C.ice, marginTop: 6, fontWeight: 500 }}>
          {sub}
        </div>
      </div>
    </div>
  );
};

export const Act3SupportAndRoles: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.gold} />

      <div
        style={{
          position: 'absolute',
          top: 160,
          bottom: 620,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <GlowText
          startFrame={2}
          animStyle="slide-left"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 20, color: C.ice, letterSpacing: '5px' }}
        >
          TRAINING &amp; SUPPORT
        </GlowText>

        <GlowText
          startFrame={6}
          animStyle="slide-left"
          glowColor={C.gold}
          style={{ fontFamily: FONTS.heading, fontSize: 80, color: C.frost, letterSpacing: '-1px', lineHeight: 0.95 }}
        >
          PRO LEVEL SYSTEM
        </GlowText>

        <AccentLine startFrame={12} color={C.gold} align="left" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 8 }}>
          <FeatureCard
            icon={<Users size={30} color={C.ice} />}
            title="EXPERIENCED PLAYERS"
            sub="Pro grinders ke saath daily training"
            startFrame={42}
            accent={C.ice}
          />
          <FeatureCard
            icon={<ShieldCheck size={30} color={C.gold} />}
            title="FREE COACH"
            sub="100% Free — Strategy & team synergy"
            startFrame={122}
            accent={C.gold}
          />
          <FeatureCard
            icon={<BarChart3 size={30} color={C.ice} />}
            title="FREE ANALYST"
            sub="Zone rotations & opponent study"
            startFrame={148}
            accent={C.ice}
          />
          <FeatureCard
            icon={<Crosshair size={30} color={C.gold} />}
            title="MISTAKES RE-MARK"
            sub="Har galti point-out -> Har match grow"
            startFrame={188}
            accent={C.gold}
          />
        </div>
      </div>

      <LightBurst startFrame={8} color={C.gold} size={620} x="50%" y="45%" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 4 - META MEETINGS (global 588-780, local 0-191)
//   local 5-32   (19.77s-20.67s): "Aur itna hi nahi" -> 0.63s dramatic pause!
//   local 48-115 (21.20s-23.43s): "meeting bhi karwayenge saari lineups ke saath"
//   local 118-189(23.53s-25.90s): "jisse ki meta ko samajhne mein easy ho and aap grow kar pao"
// ---------------------------------------------------------------------------
export const Act4MetaMeetings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const metaPoints = [
    { label: 'ZONE CALLS', desc: 'Har rotation planned rehti hai' },
    { label: 'LINEUP ANALYSIS', desc: 'Enemy pattern + team counter' },
    { label: 'SCRIMS REVIEW', desc: 'Mistakes = lessons, not losses' },
    { label: 'STRATEGY SYNC', desc: 'Saari lineups ek page pe' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.sapphire} />

      <div
        style={{
          position: 'absolute',
          top: 160,
          bottom: 620,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <GlowText
          startFrame={4}
          animStyle="slide-left"
          glowColor={C.gold}
          style={{ fontFamily: FONTS.mono, fontSize: 22, color: C.gold, letterSpacing: '5px' }}
        >
          AUR ITNA HI NAHI • SAARI LINEUPS
        </GlowText>

        <GlowText
          startFrame={48}
          animStyle="rise"
          glowColor={C.frost}
          style={{ fontFamily: FONTS.heading, fontSize: 92, color: C.frost, letterSpacing: '-2px', lineHeight: 0.95 }}
        >
          META MEETINGS
        </GlowText>

        <AccentLine startFrame={54} color={C.ice} align="left" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8 }}>
          {metaPoints.map((pt, i) => {
            const f = frame - 64 - i * 10;
            const p = f >= 0 ? spring({ frame: f, fps, config: { damping: 18, stiffness: 170 }, durationInFrames: 14 }) : 0;
            const barCol = i % 2 === 0 ? C.ice : C.gold;
            const settled = p >= 0.995;
            return (
              <div
                key={i}
                style={{
                  opacity: interpolate(p, [0, 0.45], [0, 1]),
                  transform: settled ? undefined : `translateX(${interpolate(p, [0, 1], [-45, 0])}px)`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  borderLeft: `4px solid ${barCol}`,
                  paddingLeft: 20,
                }}
              >
                <div style={{ fontFamily: FONTS.heading, fontSize: 40, color: C.frost, letterSpacing: '-0.5px', lineHeight: 1 }}>
                  {pt.label}
                </div>
                <div style={{ fontFamily: FONTS.body, fontSize: 23, color: barCol, fontWeight: 500 }}>
                  {pt.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 12 }}>
          <NeonBorder color1={C.ice} color2={C.gold} startFrame={122} borderRadius={14} glowOpacity={0.55}>
            <div style={{ background: 'rgba(7,11,20,0.92)', padding: '18px 26px', textAlign: 'center' }}>
              <span style={{ fontFamily: FONTS.body, fontSize: 26, fontWeight: 700, color: C.frost }}>
                Taaki <span style={{ color: C.gold }}>META</span> samajhna easy ho &amp; aap{' '}
                <span style={{ color: C.ice }}>GROW</span> karo
              </span>
            </div>
          </NeonBorder>
        </div>
      </div>

      <LightBurst startFrame={48} color={C.ice} size={620} x="50%" y="42%" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 5 - POTENTIAL & 1 OF 4 (global 780-1000, local 0-219)
//   local 6-96   (26.20s-29.20s): "Agar aapke paas bhi potential hai toh time waste mat karo"
//   local 102-151(29.40s-31.03s): "aur hamara Discord server join kar lo"
//   local 150-216(31.00s-33.20s): "aur tum bhi ban sakte ho un char player mein se ek player"
// ---------------------------------------------------------------------------
export const Act5Potential: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rosterRows = [
    { text: 'City Qualifier • Slots Open', icon: <MapPin size={30} color={C.ice} />, accent: C.ice, start: 100 },
    { text: 'Open Qualifiers • Sab Ke Liye', icon: <Globe size={30} color={C.gold} />, accent: C.gold, start: 114 },
  ];

  const fApply = frame - 150;
  const pApply = fApply >= 0 ? spring({ frame: fApply, fps, config: { damping: 14, stiffness: 190 }, durationInFrames: 16 }) : 0;
  const pulse = frame >= 166 ? Math.sin((frame - 166) * 0.14) * 0.03 + 1 : 1;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.ice} />

      <div
        style={{
          position: 'absolute',
          top: 170,
          bottom: 620,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <GlowText
          startFrame={6}
          animStyle="fade"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 22, color: C.ice, letterSpacing: '5px' }}
        >
          POTENTIAL HAI TOH
        </GlowText>

        <div style={{ textAlign: 'center' }}>
          <StaggeredHeadline words={['TIME', 'WASTE']} startFrame={54} stagger={5} fontSize={122} color={C.frost} glowColor={C.ice} align="center" />
          <StaggeredHeadline words={['MAT', 'KARO']} startFrame={68} stagger={5} fontSize={122} color={C.gold} glowColor={C.gold} align="center" />
        </div>

        <AccentLine startFrame={80} color={C.ice} align="center" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8, width: '100%' }}>
          {rosterRows.map((item, i) => {
            const f = frame - item.start;
            const p = f >= 0 ? spring({ frame: f, fps, config: { damping: 18, stiffness: 170 }, durationInFrames: 14 }) : 0;
            const settled = p >= 0.995;
            return (
              <div
                key={i}
                style={{
                  opacity: interpolate(p, [0, 0.4], [0, 1]),
                  transform: settled ? undefined : `translateX(${interpolate(p, [0, 1], [-55, 0])}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 18,
                  background: 'rgba(12,23,43,0.85)',
                  border: `1.5px solid ${item.accent}55`,
                  borderRadius: 16,
                  padding: '20px 26px',
                  boxShadow: `0 0 14px ${item.accent}20`,
                }}
              >
                {item.icon}
                <span style={{ fontFamily: FONTS.body, fontSize: 30, color: C.frost, fontWeight: 700 }}>{item.text}</span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            transform: fApply >= 0 ? `scale(${pulse * interpolate(pApply, [0, 1], [0.85, 1])})` : 'scale(0.85)',
            opacity: fApply >= 0 ? interpolate(pApply, [0, 0.4], [0, 1]) : 0,
            marginTop: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: C.ice,
              letterSpacing: '3px',
              textShadow: `0 0 12px ${C.ice}`,
            }}
          >
            BAN SAKTE HO • 1 OF 4 PLAYERS
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: FONTS.heading,
              fontSize: 44,
              color: C.gold,
              textShadow: `0 0 14px ${C.gold}`,
              letterSpacing: '2px',
            }}
          >
            <span>APPLY KARO</span>
            <ArrowRight size={34} color={C.frost} strokeWidth={3} />
            <span>KHELO</span>
            <ArrowRight size={34} color={C.frost} strokeWidth={3} />
            <span>QUALIFY</span>
          </div>
        </div>
      </div>

      <LightBurst startFrame={54} color={C.ice} size={660} x="50%" y="48%" />
    </div>
  );
};

// ---------------------------------------------------------------------------
// ACT 6 - DUAL CTA (global 1000-1215, local 0-214)
//   local 6-55   (33.53s-35.17s): "Comment kar dena aapka role," -> COMMENT YOUR ROLE FIRST!
//   local 57-105 (35.23s-36.83s): "baaki Discord server ka link bio mein hai." -> DISCORD LINK IN BIO SECOND!
//   local 116-206(37.20s-40.20s): "Discord join kar lena jisse ki aapka trial aur bhi jaldi ho paye." -> FAST-TRACK PULSE!
// ---------------------------------------------------------------------------
export const Act6DualCta: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = frame >= 116 ? Math.sin((frame - 116) * 0.16) * 0.03 + 1 : 1;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CinematicBG accent={C.sapphire} />

      <div
        style={{
          position: 'absolute',
          top: 160,
          bottom: 620,
          left: 56,
          right: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
        }}
      >
        <GlowText
          startFrame={2}
          animStyle="scale"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.heading, fontSize: 104, color: C.frost, letterSpacing: '-2px', textAlign: 'center', lineHeight: 0.92 }}
        >
          ELEVATED ESPORTS
        </GlowText>

        <AccentLine startFrame={8} color={C.ice} align="center" />

        {/* STEP 1 SPOKEN FIRST: Comment your role */}
        <NeonBorder color1={C.gold} color2={C.gold} startFrame={6} borderRadius={18} glowOpacity={0.55} style={{ width: '100%' }}>
          <div
            style={{
              background: 'rgba(7,11,20,0.95)',
              padding: '20px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                color: C.gold,
                letterSpacing: '3px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <MessageSquare size={18} color={C.gold} />
              <span>NEECHE COMMENT KARO</span>
            </span>
            <span style={{ fontFamily: FONTS.heading, fontSize: 48, color: C.frost, lineHeight: 1.05 }}>
              COMMENT YOUR ROLE
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: C.frostSoft, letterSpacing: '2px' }}>
              SNIPER • IGL • NADER • RUSHER
            </span>
          </div>
        </NeonBorder>

        {/* STEP 2 SPOKEN SECOND: Discord Link in Bio (+ Fast-track pulse on Step 3 at local 116) */}
        <div style={{ transform: pulse === 1 ? undefined : `scale(${pulse})`, width: '100%' }}>
          <NeonBorder color1={C.ice} color2={C.sapphire} startFrame={58} borderRadius={18} glowOpacity={0.65}>
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.34), rgba(7,11,20,0.96))',
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: C.ice, letterSpacing: '3.5px' }}>
                DISCORD LINK IN BIO • JOIN NOW
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 42,
                  fontWeight: 700,
                  color: C.frost,
                  letterSpacing: '-0.5px',
                  textShadow: `0 0 14px ${C.ice}80`,
                }}
              >
                discord.gg/qQW58cQH5
              </span>
            </div>
          </NeonBorder>
        </div>

        {/* STEP 3 SPOKEN THIRD (local 116 = 37.2s): Trial aur bhi jaldi ho paye */}
        <GlowText
          startFrame={116}
          animStyle="rise"
          glowColor={C.gold}
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            color: C.gold,
            letterSpacing: '3px',
            textAlign: 'center',
            fontWeight: 700,
          }}
        >
          FAST-TRACK TRIAL • JOIN DISCORD NOW
        </GlowText>

        <GlowText
          startFrame={124}
          animStyle="fade"
          glowColor={C.ice}
          style={{ fontFamily: FONTS.mono, fontSize: 22, color: C.ice, letterSpacing: '5px' }}
        >
          @ELEVATED_ESP
        </GlowText>
      </div>

      <LightBurst startFrame={58} color={C.sapphire} size={820} x="50%" y="55%" />
    </div>
  );
};
