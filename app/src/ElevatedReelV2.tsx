import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Act1Hook, Act2Teams, Act3SupportAndRoles, Act4MetaMeetings, Act5Potential, Act6DualCta } from './scenes/Acts2';
import { CaptionsBar } from './components/CaptionsBar';
import { ACTS, DURATION_IN_FRAMES } from './data/timeline';

/** Snappy scale-in entry transition; locks cleanly to transform:none once settled for glyph caching. */
const SceneMotion: React.FC<{ children: React.ReactNode; duration: number }> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = frame < 5 ? interpolate(frame, [0, 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  const exitOpacity =
    frame > duration - 4
      ? interpolate(frame, [duration - 4, duration], [1, 0.2], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 1;

  let transform: string | undefined;
  if (frame < 12) {
    const enter = spring({
      frame,
      fps,
      config: { damping: 20, stiffness: 190, mass: 0.65 },
      durationInFrames: 12,
    });
    const s = interpolate(enter, [0, 1], [1.05, 1.0]);
    transform = `scale(${s})`;
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: enterOpacity * exitOpacity,
        transform,
      }}
    >
      {children}
    </div>
  );
};

const FlashCut: React.FC<{ frame: number; triggerFrame: number }> = ({ frame, triggerFrame }) => {
  const f = frame - triggerFrame;
  if (f < 0 || f > 6) return null;
  const opacity = interpolate(f, [0, 6], [0.28, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, rgba(244,247,251,0.95) 0%, rgba(56,189,248,0.55) 100%)',
        opacity,
        pointerEvents: 'none',
        zIndex: 999,
      }}
    />
  );
};

export const ElevatedReelV2: React.FC = () => {
  const frame = useCurrentFrame();
  const flashFrames = [ACTS.act2, ACTS.act3, ACTS.act4, ACTS.act5, ACTS.act6];

  const act1Dur = ACTS.act2 - ACTS.act1;
  const act2Dur = ACTS.act3 - ACTS.act2;
  const act3Dur = ACTS.act4 - ACTS.act3;
  const act4Dur = ACTS.act5 - ACTS.act4;
  const act5Dur = ACTS.act6 - ACTS.act5;
  const act6Dur = DURATION_IN_FRAMES - ACTS.act6;

  return (
    <AbsoluteFill style={{ background: '#060910' }}>
      <Audio src={staticFile('audio/master-mix.wav')} volume={1} />

      <Sequence from={ACTS.act1} durationInFrames={act1Dur} name="Act 1: Hook">
        <SceneMotion duration={act1Dur}>
          <Act1Hook />
        </SceneMotion>
      </Sequence>

      <Sequence from={ACTS.act2} durationInFrames={act2Dur} name="Act 2: Vaqt & 2 Teams">
        <SceneMotion duration={act2Dur}>
          <Act2Teams />
        </SceneMotion>
      </Sequence>

      <Sequence from={ACTS.act3} durationInFrames={act3Dur} name="Act 3: Training & Coach">
        <SceneMotion duration={act3Dur}>
          <Act3SupportAndRoles />
        </SceneMotion>
      </Sequence>

      <Sequence from={ACTS.act4} durationInFrames={act4Dur} name="Act 4: Meta Meetings">
        <SceneMotion duration={act4Dur}>
          <Act4MetaMeetings />
        </SceneMotion>
      </Sequence>

      <Sequence from={ACTS.act5} durationInFrames={act5Dur} name="Act 5: Potential">
        <SceneMotion duration={act5Dur}>
          <Act5Potential />
        </SceneMotion>
      </Sequence>

      <Sequence from={ACTS.act6} durationInFrames={act6Dur} name="Act 6: Dual CTA">
        <SceneMotion duration={act6Dur}>
          <Act6DualCta />
        </SceneMotion>
      </Sequence>

      {flashFrames.map((f) => (
        <FlashCut key={f} frame={frame} triggerFrame={f} />
      ))}

      <CaptionsBar />
    </AbsoluteFill>
  );
};
