// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Reel 2 (ElevatedReelV5) | 60fps Tactical Cyber-Mint
// Duration: 2160 frames (36.00s @ 60fps) synced to master-v5.wav (-14.0 LUFS)
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ACTS_V5, ACT_DURATIONS_V5, V5_PALETTE } from "./data/timelineV5";
import {
  Act1HookV5,
  Act2EcosystemV5,
  Act3InfraV5,
  Act4CtaV5,
  Act5EndCardV5,
  CornerVaqtBadgeV5,
} from "./scenes/ActsV5";

export const ElevatedReelV5: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: V5_PALETTE.bg }}>
      <Audio src={staticFile("audio/master-v5.wav")} volume={1} />

      <Sequence
        from={ACTS_V5.act1}
        durationInFrames={ACT_DURATIONS_V5.act1}
        name="Act 1: Day-2 Hook & Formation Blueprint (4 cuts)"
      >
        <Act1HookV5 />
      </Sequence>

      <Sequence
        from={ACTS_V5.act2}
        durationInFrames={ACT_DURATIONS_V5.act2}
        name="Act 2: Vaqt & Trusted Discord/WhatsApp Ecosystem (5 cuts)"
      >
        <Act2EcosystemV5 />
      </Sequence>

      <Sequence
        from={ACTS_V5.act3}
        durationInFrames={ACT_DURATIONS_V5.act3}
        name="Act 3: Elevated Esports & Pro Infrastructure (4 cuts)"
      >
        <Act3InfraV5 />
      </Sequence>

      <Sequence
        from={ACTS_V5.act4}
        durationInFrames={ACT_DURATIONS_V5.act4}
        name="Act 4: Dual Bio-Link & Trial Role Matrix CTA (5 cuts)"
      >
        <Act4CtaV5 />
      </Sequence>

      <Sequence
        from={ACTS_V5.act5}
        durationInFrames={ACT_DURATIONS_V5.act5}
        name="Act 5: Elevated End-Card & Replay Loop (2 cuts)"
      >
        <Act5EndCardV5 />
      </Sequence>

      {/* CornerVaqtBadgeV5 renders f24..f2000 at top: 132, left: 72 */}
      <CornerVaqtBadgeV5 />
    </AbsoluteFill>
  );
};
