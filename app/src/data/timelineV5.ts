// ─────────────────────────────────────────────────────────────────────────────
// Elevated Esports – Reel 2 (ElevatedReelV5) | 60fps Tactical Cyber-Mint
// Canonical audio master: app/public/audio/master-v5.wav (36.000000s = 2160f)
// ─────────────────────────────────────────────────────────────────────────────

export const FPS_V5 = 60;
export const DURATION_IN_FRAMES_V5 = 2160; // 36.00s × 60fps

export const V5_PALETTE = {
  bg: "#060A0F",
  accent: "#00F59B",
  text: "#F4F7FA",
  surface: "#0C141C",
  accentTint: "rgba(0, 245, 155, 0.14)",
  accentBorder: "rgba(0, 245, 155, 0.55)",
  accentGlow: "rgba(0, 245, 155, 0.38)",
  textMuted: "rgba(244, 247, 250, 0.74)",
} as const;

export const V5_SAFE_ZONE = {
  left: 72,
  right: 128,
  top: 230,
  bottom: 420,
  contentWidth: 880, // 1080 - 72 - 128
} as const;

export const ACTS_V5 = {
  act1: 0,     // 0.00s  – 7.00s   (420f) — Day-2 Hook & Formation Blueprint
  act2: 420,   // 7.00s  – 17.75s  (645f) — Vaqt & Trusted Discord/WhatsApp Ecosystem
  act3: 1065,  // 17.75s – 25.00s  (435f) — Elevated Esports & Pro Infrastructure
  act4: 1500,  // 25.00s – 33.33s  (500f) — Dual Bio-Link & Trial Role Matrix CTA
  act5: 2000,  // 33.33s – 36.00s  (160f) — Elevated End-Card & Replay Loop
} as const;

export const ACT_DURATIONS_V5 = {
  act1: 420,
  act2: 645,
  act3: 435,
  act4: 500,
  act5: 160,
} as const;

export interface CutMetaV5 {
  id: number;
  act: 1 | 2 | 3 | 4 | 5;
  startFrame: number;
  endFrame: number;
  voPhrase: string;
}

export const CUTS_V5: readonly CutMetaV5[] = [
  { id: 1,  act: 1, startFrame: 0,    endFrame: 12,   voPhrase: "(Cold open breath-in)" },
  { id: 2,  act: 1, startFrame: 12,   endFrame: 132,  voPhrase: "Kal humne baat ki thi do team form karne ki" },
  { id: 3,  act: 1, startFrame: 132,  endFrame: 294,  voPhrase: "City Qualifier and Open Qualifier ke liye" },
  { id: 4,  act: 1, startFrame: 294,  endFrame: 420,  voPhrase: "aur aaj hum baat karne waale hain formations ke baare mein." },
  { id: 5,  act: 2, startFrame: 420,  endFrame: 541,  voPhrase: "Mera naam hai Vaqt" },
  { id: 6,  act: 2, startFrame: 541,  endFrame: 707,  voPhrase: "aur main aur meri team work kar rahe hain Discord and WhatsApp channels pe" },
  { id: 7,  act: 2, startFrame: 707,  endFrame: 799,  voPhrase: "jahan se hum players ke trials toh le hi rahe hain" },
  { id: 8,  act: 2, startFrame: 799,  endFrame: 895,  voPhrase: "saath hi saath mein ek aisa platform build kar rahe hain aap logon ke liye" },
  { id: 9,  act: 2, startFrame: 895,  endFrame: 1065, voPhrase: "jo ki fully trusted and supportive ho." },
  { id: 10, act: 3, startFrame: 1065, endFrame: 1216, voPhrase: "Haan main baat kar raha hoon Elevated Esports ke baare mein" },
  { id: 11, act: 3, startFrame: 1216, endFrame: 1340, voPhrase: "jahan pe full-time lobbies toh dekhne ke liye" },
  { id: 12, act: 3, startFrame: 1340, endFrame: 1424, voPhrase: "milti hi milti hain" },
  { id: 13, act: 3, startFrame: 1424, endFrame: 1500, voPhrase: "saath hi mein top-notch management." },
  { id: 14, act: 4, startFrame: 1500, endFrame: 1629, voPhrase: "Link bio mein hai, join kar lena" },
  { id: 15, act: 4, startFrame: 1629, endFrame: 1705, voPhrase: "and haan, agar aapko bhi trial dena hai" },
  { id: 16, act: 4, startFrame: 1705, endFrame: 1786, voPhrase: "kisi bhi role ke liye" },
  { id: 17, act: 4, startFrame: 1786, endFrame: 1925, voPhrase: "toh Discord link bhi bio mein hai, toh join kar lena" },
  { id: 18, act: 4, startFrame: 1925, endFrame: 2000, voPhrase: "and aap bhi grow kar sakte ho." },
  { id: 19, act: 5, startFrame: 2000, endFrame: 2090, voPhrase: "(End-card impact resolve)" },
  { id: 20, act: 5, startFrame: 2090, endFrame: 2160, voPhrase: "(Utility lock & replay loop)" },
] as const;

export const PREVIEW_FRAMES_V5 = [
  0, 60, 200, 380, 480, 620, 740, 860, 990, 1140,
  1280, 1390, 1460, 1565, 1660, 1745, 1850, 1960, 2050, 2130,
] as const;
