import { loadFont as loadBebasNeue } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: DISPLAY_FONT } = loadBebasNeue("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const { fontFamily: BODY_FONT } = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const { fontFamily: MONO_FONT } = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const BRAND = {
  name: "ELEVATED ESPORTS",
  handle: "@Elevated_esp",
  founder: "Vaqt",
  colors: {
    obsidian: "#070B14",
    navy: "#0C172B",
    navyCard: "#0F1D36",
    frost: "#F4F7FB",
    frostSoft: "#E6EEF8",
    ice: "#38BDF8",
    sapphire: "#2563EB",
    gold: "#F59E0B",
    inkDark: "#0F172A",
    inkMuted: "#475569",
    silver: "#DCE4F0",
    danger: "#EF4444",
    crimson: "#DC2626",
    emerald: "#10B981",
  },
  safeZone: {
    left: 72,
    right: 128,
    top: 220,
    bottom: 420,
  },
} as const;

// Flat aliases for quick access in components
export const FONTS = {
  heading: DISPLAY_FONT,
  body: BODY_FONT,
  mono: MONO_FONT,
};

// Flat color aliases
export const C = BRAND.colors;

