// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V4  |  60fps Edition
// Same 40.50s duration as V3, all frame boundaries doubled for 60fps
// ─────────────────────────────────────────────────────────────────────────────

export const FPS_V4 = 60;
export const DURATION_IN_FRAMES_V4 = 2430; // 40.50s × 60fps

// V4 ACT boundaries (all V3 frame values × 2)
export const ACTS_V4 = {
  act1: 0,     // 0.00s  – 4.73s   (284f)
  act2: 284,   // 4.73s  – 10.70s  (358f)
  act3: 642,   // 10.70s – 19.60s  (534f)
  act4: 1176,  // 19.60s – 26.00s  (384f)
  act5: 1560,  // 26.00s – 33.33s  (440f)
  act6: 2000,  // 33.33s – 40.50s  (430f)
} as const;

export const ACT_DURATIONS_V4 = {
  act1: 284,
  act2: 358,
  act3: 534,
  act4: 384,
  act5: 440,
  act6: 430,
} as const;

// Beat interval at 143.6 BPM in 60fps (~25.07 frames per beat)
export const BEAT_FRAMES_V4 = 25.07;

// Re-export palette (same as V3)
export { V3_PALETTE as V4_PALETTE } from "./timelineV3";
