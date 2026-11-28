// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Recruitment Reel V3  |  DUKER + ESA Hybrid Beat Sheet
// Synced 1:1 with Vaqt's real 40.41s voiceover (1215 frames @ 30fps)
// ─────────────────────────────────────────────────────────────────────────────

export const FPS = 30;
export const DURATION_IN_FRAMES = 1215; // 40.50s

// Exact phrase-locked boundaries synced to master-v3.wav / voiceover.mp3
export const ACTS = {
  act1: 0,     // 0.00s – 4.73s   (142f) : "Ek aisa step... 4 random logon ki esports journey change..."
  act2: 142,   // 4.73s – 10.70s  (179f) : "Hi, mera naam hai Vaqt... 2 teams: City & Open"
  act3: 321,   // 10.70s – 19.60s (267f) : "Train w/ experienced players, free coach & analyst, mistakes re-mark"
  act4: 588,   // 19.60s – 26.00s (192f) : "Aur itna hi nahi, saari lineups ki meta meetings..."
  act5: 780,   // 26.00s – 33.33s (220f) : "Potential hai toh time waste mat karo, Discord join, 1 of 4 players"
  act6: 1000,  // 33.33s – 40.50s (215f) : "Comment role, Discord link bio mein, jaldi trial"
} as const;

export const ACT_DURATIONS = {
  act1: 142,
  act2: 179,
  act3: 267,
  act4: 192,
  act5: 220,
  act6: 215,
} as const;

// 143.6 BPM beat interval in 30fps (~12.53 frames per beat)
export const BEAT_FRAMES = 12.53;

// High-contrast DUKER + ESA Viral Palette (User Selection Q3)
export const V3_PALETTE = {
  black: "#000000",
  nearBlack: "#0A0A0A",
  starDark: "#141414",
  gold: "#FFD700",
  goldWarm: "#D4A017",
  crimson: "#CC0000",
  redBright: "#FF1E1E",
  white: "#FFFFFF",
  chalkGreen: "#141D17",
  chalkPurple: "#A855F7",
  ice: "#38BDF8",
  sapphire: "#2563EB",
  obsidian: "#070B14",
} as const;
