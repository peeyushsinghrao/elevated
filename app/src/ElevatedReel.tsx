import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArenaBackdrop } from "./components/ArenaBackdrop";
import { CaptionsBar } from "./components/CaptionsBar";
import {
  Act1Hook,
  Act2Teams,
  Act3SupportAndRoles,
  Act4MetaMeetings,
  Act5Potential,
  Act6DualCta,
} from "./scenes/Acts";
import { ACT_TIMINGS } from "./data/timeline";

export type ElevatedReelProps = {
  readonly bgClipSrc: string;
};

const ActBackdropWrapper: React.FC<{ readonly bgClipSrc: string }> = ({ bgClipSrc }) => {
  const frame = useCurrentFrame();

  let actIndex = 1;
  let actLabel = "HOOK";
  if (frame >= ACT_TIMINGS.act6DualCta.from) {
    actIndex = 6;
    actLabel = "APPLY NOW";
  } else if (frame >= ACT_TIMINGS.act5Potential.from) {
    actIndex = 5;
    actLabel = "POTENTIAL";
  } else if (frame >= ACT_TIMINGS.act4MetaMeetings.from) {
    actIndex = 4;
    actLabel = "META SYNC";
  } else if (frame >= ACT_TIMINGS.act3SupportAndRoles.from) {
    actIndex = 3;
    actLabel = "COACH & ROLES";
  } else if (frame >= ACT_TIMINGS.act2Teams.from) {
    actIndex = 2;
    actLabel = "2 ROSTERS";
  }

  return <ArenaBackdrop bgClipSrc={bgClipSrc || undefined} actIndex={actIndex} actLabel={actLabel} />;
};

export const ElevatedRecruitmentReel: React.FC<ElevatedReelProps> = ({ bgClipSrc }) => {
  return (
    <AbsoluteFill>
      {/* Background & Persistent Header */}
      <ActBackdropWrapper bgClipSrc={bgClipSrc} />

      {/* Mastered Audio Mix: Vaqt Voiceover + 21 Frame-Synced CC0 SFX + Ducked Mixkit Bed (-16 LUFS) */}
      <Audio src={staticFile("audio/master-mix.wav")} volume={1} />

      {/* Act 1: Hook */}
      <Sequence from={ACT_TIMINGS.act1Hook.from} durationInFrames={ACT_TIMINGS.act1Hook.duration} name="Act 1: Hook">
        <Act1Hook />
      </Sequence>

      {/* Act 2: Vaqt & 2 Teams */}
      <Sequence from={ACT_TIMINGS.act2Teams.from} durationInFrames={ACT_TIMINGS.act2Teams.duration} name="Act 2: 2 Rosters">
        <Act2Teams />
      </Sequence>

      {/* Act 3: Training, Free Coach/Analyst, VOD Re-Mark & Roles */}
      <Sequence from={ACT_TIMINGS.act3SupportAndRoles.from} durationInFrames={ACT_TIMINGS.act3SupportAndRoles.duration} name="Act 3: Support & Roles">
        <Act3SupportAndRoles />
      </Sequence>

      {/* Act 4: Lineup Meta Meetings */}
      <Sequence from={ACT_TIMINGS.act4MetaMeetings.from} durationInFrames={ACT_TIMINGS.act4MetaMeetings.duration} name="Act 4: Meta Meetings">
        <Act4MetaMeetings />
      </Sequence>

      {/* Act 5: Potential & 1-of-4 Slot */}
      <Sequence from={ACT_TIMINGS.act5Potential.from} durationInFrames={ACT_TIMINGS.act5Potential.duration} name="Act 5: Potential">
        <Act5Potential />
      </Sequence>

      {/* Act 6: Comment Role + Discord Bio CTA */}
      <Sequence from={ACT_TIMINGS.act6DualCta.from} durationInFrames={ACT_TIMINGS.act6DualCta.duration} name="Act 6: Dual CTA">
        <Act6DualCta />
      </Sequence>

      {/* Kinetic Hinglish Captions in Instagram Safe Zone */}
      <CaptionsBar />
    </AbsoluteFill>
  );
};

