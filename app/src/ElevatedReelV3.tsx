// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V3  |  Main Composition (1215f @ 30fps)
// 100% Hard Cuts + Vaqt Real Voiceover (-14 LUFS Master) + DUKER/ESA Hybrid
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ACT_DURATIONS, ACTS } from "./data/timelineV3";
import {
  Act1HookV3,
  Act2TeamsV3,
  Act3TrainingV3,
  Act4MetaV3,
  Act5PotentialV3,
  Act6CtaV3,
  CornerVaqtBadge,
} from "./scenes/ActsV3";

export const ElevatedReelV3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Mastered -14.0 LUFS Mix: Vaqt Voiceover + Sidechained Mixkit #400 Trap + 32 SFX Cues */}
      <Audio src={staticFile("audio/master-v3.wav")} volume={1} />

      <Sequence from={ACTS.act1} durationInFrames={ACT_DURATIONS.act1} name="Act 1: Hook (5 cuts)">
        <Act1HookV3 />
      </Sequence>

      <Sequence from={ACTS.act2} durationInFrames={ACT_DURATIONS.act2} name="Act 2: Vaqt & 2 Teams (4 cuts)">
        <Act2TeamsV3 />
      </Sequence>

      <Sequence from={ACTS.act3} durationInFrames={ACT_DURATIONS.act3} name="Act 3: Training & Mistakes Re-Mark">
        <Act3TrainingV3 />
      </Sequence>

      <Sequence from={ACTS.act4} durationInFrames={ACT_DURATIONS.act4} name="Act 4: Meta Meetings & Bermuda">
        <Act4MetaV3 />
      </Sequence>

      <Sequence from={ACTS.act5} durationInFrames={ACT_DURATIONS.act5} name="Act 5: Potential & 1 of 4">
        <Act5PotentialV3 />
      </Sequence>

      <Sequence from={ACTS.act6} durationInFrames={ACT_DURATIONS.act6} name="Act 6: Dual CTA">
        <Act6CtaV3 />
      </Sequence>

      {/* DUKER Persistent Top-Left Creator Badge (f18–f1114) */}
      <Sequence from={0} durationInFrames={1114} name="Corner VAQT Badge">
        <CornerVaqtBadge />
      </Sequence>
    </AbsoluteFill>
  );
};
