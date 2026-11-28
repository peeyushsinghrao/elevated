// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V4  |  60fps Edition
// Same scenes as V3 but all clips upgraded to 1080p 60fps masters
// PNG intermediate frames + CRF 13 final encode target
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { ACTS_V4, ACT_DURATIONS_V4 } from "./data/timelineV4";
import {
  Act1HookV4,
  Act2TeamsV4,
  Act3TrainingV4,
  Act4MetaV4,
  Act5PotentialV4,
  Act6CtaV4,
  CornerVaqtBadge,
} from "./scenes/ActsV4";

export const ElevatedReelV4: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Mastered -14.0 LUFS Mix: same audio, 60fps video */}
      <Audio src={staticFile("audio/master-v3.wav")} volume={1} />

      <Sequence from={ACTS_V4.act1} durationInFrames={ACT_DURATIONS_V4.act1} name="Act 1: Hook (5 cuts)">
        <Act1HookV4 />
      </Sequence>

      <Sequence from={ACTS_V4.act2} durationInFrames={ACT_DURATIONS_V4.act2} name="Act 2: Vaqt & 2 Teams (4 cuts)">
        <Act2TeamsV4 />
      </Sequence>

      <Sequence from={ACTS_V4.act3} durationInFrames={ACT_DURATIONS_V4.act3} name="Act 3: Training & Mistakes Re-Mark">
        <Act3TrainingV4 />
      </Sequence>

      <Sequence from={ACTS_V4.act4} durationInFrames={ACT_DURATIONS_V4.act4} name="Act 4: Meta Meetings & Bermuda">
        <Act4MetaV4 />
      </Sequence>

      <Sequence from={ACTS_V4.act5} durationInFrames={ACT_DURATIONS_V4.act5} name="Act 5: Potential & 1 of 4">
        <Act5PotentialV4 />
      </Sequence>

      <Sequence from={ACTS_V4.act6} durationInFrames={ACT_DURATIONS_V4.act6} name="Act 6: Dual CTA">
        <Act6CtaV4 />
      </Sequence>

      {/* DUKER Persistent Top-Left Creator Badge (f0–f2228 at 60fps = f0–f1114 at 30fps) */}
      <Sequence from={0} durationInFrames={2228} name="Corner VAQT Badge">
        <CornerVaqtBadge />
      </Sequence>
    </AbsoluteFill>
  );
};
