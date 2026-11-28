export type CaptionPhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly words: ReadonlyArray<{
    readonly text: string;
    readonly highlight?: "ice" | "gold";
  }>;
};

export type SfxCue = {
  readonly frame: number;
  readonly src: string;
  readonly volume: number;
  readonly label: string;
};

export const FPS = 30;
export const DURATION_IN_FRAMES = 1215; // 40.50s

// Exact phrase-locked boundaries verified against voiceover.mp3 waveform & pauses
export const ACT_TIMINGS = {
  act1Hook: { from: 0, duration: 142 },             // 0.00s - 4.73s  (speech 0.18s - 4.37s)
  act2Teams: { from: 142, duration: 179 },          // 4.73s - 10.70s (speech 4.93s - 10.43s)
  act3SupportAndRoles: { from: 321, duration: 267 },// 10.70s - 19.60s(speech 10.91s - 19.44s)
  act4MetaMeetings: { from: 588, duration: 192 },   // 19.60s - 26.00s(speech 19.78s - 25.91s)
  act5Potential: { from: 780, duration: 220 },      // 26.00s - 33.33s(speech 26.20s - 33.20s)
  act6DualCta: { from: 1000, duration: 215 },       // 33.33s - 40.50s(speech 33.51s - 40.21s)
} as const;

export const ACTS = {
  act1: ACT_TIMINGS.act1Hook.from,
  act2: ACT_TIMINGS.act2Teams.from,
  act3: ACT_TIMINGS.act3SupportAndRoles.from,
  act4: ACT_TIMINGS.act4MetaMeetings.from,
  act5: ACT_TIMINGS.act5Potential.from,
  act6: ACT_TIMINGS.act6DualCta.from,
} as const;

export const CAPTION_PHRASES: ReadonlyArray<CaptionPhrase> = [
  // Act 1 (0.18s - 4.37s)
  {
    startFrame: 5,
    endFrame: 39,
    words: [{ text: "Ek aisa" }, { text: "STEP", highlight: "ice" }, { text: "jisse ki main" }],
  },
  {
    startFrame: 39,
    endFrame: 76,
    words: [{ text: "4 RANDOM LOGON", highlight: "gold" }, { text: "ki" }],
  },
  {
    startFrame: 76,
    endFrame: 104,
    words: [{ text: "ESPORTS JOURNEY", highlight: "ice" }],
  },
  {
    startFrame: 104,
    endFrame: 138,
    words: [{ text: "change kar sakta hoon" }],
  },

  // Act 2 (4.93s - 10.43s)
  {
    startFrame: 147,
    endFrame: 194,
    words: [{ text: "Hi, mera naam hai" }, { text: "VAQT", highlight: "ice" }],
  },
  {
    startFrame: 194,
    endFrame: 247,
    words: [{ text: "Main" }, { text: "2 TEAMS", highlight: "gold" }, { text: "form kar raha hoon" }],
  },
  {
    startFrame: 247,
    endFrame: 317,
    words: [
      { text: "CITY QUALIFIER", highlight: "ice" },
      { text: "&" },
      { text: "OPEN QUALIFIERS", highlight: "gold" },
    ],
  },

  // Act 3 (10.91s - 19.44s)
  {
    startFrame: 326,
    endFrame: 429,
    words: [
      { text: "Train karenge" },
      { text: "EXPERIENCED PLAYERS", highlight: "ice" },
      { text: "ke saath" },
    ],
  },
  {
    startFrame: 429,
    endFrame: 509,
    words: [
      { text: "FREE COACH", highlight: "gold" },
      { text: "&" },
      { text: "ANALYST", highlight: "ice" },
      { text: "milega" },
    ],
  },
  {
    startFrame: 509,
    endFrame: 585,
    words: [
      { text: "Jo" },
      { text: "MISTAKES RE-MARK", highlight: "gold" },
      { text: "karke GROW karwayega" },
    ],
  },

  // Act 4 (19.78s - 25.91s — respects 20.66s-21.29s dramatic pause)
  {
    startFrame: 593,
    endFrame: 635,
    words: [{ text: "Aur" }, { text: "ITNA HI NAHI...", highlight: "gold" }],
  },
  {
    startFrame: 635,
    endFrame: 705,
    words: [{ text: "Saari lineups ki" }, { text: "META MEETINGS", highlight: "ice" }],
  },
  {
    startFrame: 705,
    endFrame: 778,
    words: [
      { text: "Taaki" },
      { text: "META", highlight: "gold" },
      { text: "samajhna easy ho & aap grow karo" },
    ],
  },

  // Act 5 (26.20s - 33.20s)
  {
    startFrame: 786,
    endFrame: 876,
    words: [
      { text: "Potential hai toh" },
      { text: "TIME WASTE", highlight: "gold" },
      { text: "mat karo" },
    ],
  },
  {
    startFrame: 876,
    endFrame: 932,
    words: [
      { text: "Hamara" },
      { text: "DISCORD SERVER", highlight: "ice" },
      { text: "join kar lo" },
    ],
  },
  {
    startFrame: 932,
    endFrame: 997,
    words: [
      { text: "Ban sakte ho" },
      { text: "UN 4 PLAYERS", highlight: "gold" },
      { text: "mein se EK" },
    ],
  },

  // Act 6 (33.51s - 40.21s — Comment Role FIRST, Discord link bio SECOND, Fast trial THIRD)
  {
    startFrame: 1004,
    endFrame: 1056,
    words: [
      { text: "COMMENT", highlight: "ice" },
      { text: "kar dena aapka" },
      { text: "ROLE 👇", highlight: "gold" },
    ],
  },
  {
    startFrame: 1056,
    endFrame: 1106,
    words: [
      { text: "Discord server ka" },
      { text: "LINK BIO MEIN", highlight: "ice" },
      { text: "hai" },
    ],
  },
  {
    startFrame: 1114,
    endFrame: 1212,
    words: [
      { text: "Join kar lo —" },
      { text: "TRIAL AUR JALDI", highlight: "gold" },
      { text: "hoga 🔥" },
    ],
  },
];

export const SFX_CUES: ReadonlyArray<SfxCue> = [
  { frame: 3, src: "sfx/impact.wav", volume: 0.34, label: "Hook slam" },
  { frame: 42, src: "sfx/pop.wav", volume: 0.24, label: "Slot 1 pop" },
  { frame: 47, src: "sfx/pop.wav", volume: 0.24, label: "Slot 2 pop" },
  { frame: 52, src: "sfx/pop.wav", volume: 0.24, label: "Slot 3 pop" },
  { frame: 57, src: "sfx/fs-824189-pop-in-sfx.wav", volume: 0.26, label: "Slot 4 pop" },
  { frame: 141, src: "sfx/whoosh.wav", volume: 0.28, label: "Act 2 whoosh" },
  { frame: 208, src: "sfx/fs-702773-swipe-wav.wav", volume: 0.26, label: "Two teams heading" },
  { frame: 248, src: "sfx/click.wav", volume: 0.24, label: "City Qualifier lock" },
  { frame: 278, src: "sfx/click.wav", volume: 0.24, label: "Open Qualifiers lock" },
  { frame: 320, src: "sfx/fs-683101-quick-woosh.wav", volume: 0.28, label: "Act 3 whoosh" },
  { frame: 363, src: "sfx/fs-511418-data-reveal-sound.wav", volume: 0.24, label: "Experienced players" },
  { frame: 443, src: "sfx/fs-447910-plop.wav", volume: 0.26, label: "Free Coach" },
  { frame: 469, src: "sfx/pop.wav", volume: 0.24, label: "Free Analyst" },
  { frame: 509, src: "sfx/click.wav", volume: 0.26, label: "Mistakes Re-mark" },
  { frame: 587, src: "sfx/fs-683101-quick-woosh.wav", volume: 0.28, label: "Act 4 Aur itna hi nahi" },
  { frame: 636, src: "sfx/kenney-interface-confirmation-001.wav", volume: 0.28, label: "Meta Meetings slam" },
  { frame: 745, src: "sfx/riser.wav", volume: 0.22, label: "Build up to Potential" },
  { frame: 780, src: "sfx/fs-177242-cinematic-impact.wav", volume: 0.30, label: "Act 5 Potential hit" },
  { frame: 882, src: "sfx/fs-824189-pop-in-sfx.wav", volume: 0.25, label: "Discord server join" },
  { frame: 930, src: "sfx/click.wav", volume: 0.26, label: "1 of 4 highlight" },
  { frame: 999, src: "sfx/whoosh.wav", volume: 0.28, label: "Act 6 CTA swipe" },
  { frame: 1006, src: "sfx/fs-571513-soft-notifications-bell-ding-d.wav", volume: 0.26, label: "Comment Role ding" },
  { frame: 1058, src: "sfx/kenney-interface-confirmation-001.wav", volume: 0.28, label: "Discord link lock" },
  { frame: 1116, src: "sfx/pop.wav", volume: 0.26, label: "Fast-track badge" },
];
