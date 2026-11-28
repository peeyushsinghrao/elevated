# 📦 ASSETS REGISTRY — Elevated Esports Reel Project
> Every important file, where it is, and its verified spec.
> **Google Drive Assets Mirror (Public):** https://drive.google.com/drive/folders/1F_2I-0whXaziLfLksz3J0IBrhttzoV9R
> **Direct ZIP (`elevated-assets.zip`, 162.7 MB):** https://drive.google.com/file/d/1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk/view?usp=drivesdk (File ID: `1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk`)

---

## 🎬 Source Clips (`D:\elevated-v3\app\public\clips\`)

| File | Resolution | FPS | Duration | Status |
|------|-----------|-----|----------|--------|
| `clip-clutch-vertical.mp4` | 1080×1920 | 60 | 5s | ✅ Verified |
| `clip-finals-gloo-v4.mp4` | 1080×1920 | 60 | 13s | ✅ Verified |
| `clip-lan-players-v4.mp4` | 1080×1920 | 59.94 | 5s | ✅ Verified |
| `clip-mobile-hands-v4.mp4` | 1080×1920 | 59.94 | 4s | ✅ Verified |
| `clip-sniper-fight-v4.mp4` | 1080×1920 | 60 | 5s | ✅ Verified |
| `clip-squad-lineup-v4.mp4` | 1080×1920 | 59.94 | 4s | ✅ Re-cut from aftermovie |
| `clip-trophy-crowd-v4.mp4` | 1080×1920 | 59.94 | 3.5s | ✅ Verified |

**Source aftermovie:** `D:\elevated-v3\downloads\ffmic-aftermovie-clip.mp4`

---

## 🖼️ Cutouts (`D:\elevated-v3\app\public\cutouts\`) — 19 total

| File | Dimensions | Notes |
|------|-----------|-------|
| `ff-duo-chars.png` | 923×932 RGBA | Fixed: orange halo removed |
| `map-bermuda-sq.png` | 1080×1080 RGBA | Fixed: replaced 454×454 with 1080×1080 crop |
| `map-bermuda-full.png` | Full size | Source for bermuda crop |
| (16 others) | Various RGBA | Unchanged, verified |

---

## 🏗️ Build Output

| Path | Description |
|------|-------------|
| `D:\elevated-v3\app\build\` | Remotion bundle (compiled) |
| `D:\elevated-v3\out\` | Final rendered videos |
| `D:\elevated-v3\out\cover-v4.png` | Cover still (ReelCover01V3) |
| `D:\elevated-v3\previews\v4_stills\` | Preview stills frames 115–2300 |
| `D:\elevated-v3\previews\v4_stills\seek_test.mp4` | 8-frame seek test clip |

---

## 📝 Scripts

| Path | Purpose |
|------|---------|
| `D:\elevated-v3\scripts\preview_v4.js` | Renders preview stills + seek test |

---

## 🎵 Audio (Reel 2 — Pending)

| Path | Description |
|------|-------------|
| `D:\elevated-v3\app\public\audio\` | Drop voiceover file here when received |

---

## 🎞️ Compositions (Registered in Root.tsx)

| Composition ID | Duration | Status |
|---------------|---------|--------|
| `ElevatedRecruitmentReelV4` | 40.5s (2430 frames @ 60fps) | ✅ Built, ❌ Not rendered |
| `ReelCover01V3` | Cover still | ✅ Rendered → `out/cover-v4.png` |
| Reel 2 / V5 | TBD (waiting for VO) | 🔴 Not started |

---

## 📁 Project Directory Structure

```
D:\elevated-v3\
├── app\                          ← Remotion project root
│   ├── src\
│   │   ├── Root.tsx              ← Compositions registry
│   │   ├── ElevatedReelV4.tsx   ← V4 main composition
│   │   ├── CoverV3.tsx          ← Cover composition (fixed)
│   │   └── scenes\
│   │       └── ActsV4.tsx       ← V4 act components
│   ├── public\
│   │   ├── clips\               ← All source video clips
│   │   ├── cutouts\             ← All PNG cutouts (19 files)
│   │   ├── fonts\               ← Bebas Neue, Space Grotesk, JetBrains Mono
│   │   └── audio\               ← (empty, waiting for Reel 2 VO)
│   ├── build\                   ← Remotion bundle output
│   └── node_modules\
├── out\                         ← Rendered video outputs
├── previews\                    ← Preview stills
├── scripts\                     ← Node helper scripts
├── downloads\                   ← Source downloads (aftermovie etc.)
├── .brain\                      ← 🧠 Shared brain (this folder)
├── .agents\                     ← Antigravity skills
│   └── skills\
│       └── elevated-reel\
│           └── SKILL.md
├── AGENTS.md                    ← Auto-loaded rules for Antigravity
├── SETUP.md                     ← Friend onboarding guide
├── COLLAB.md                    ← Collaboration rules
├── .gitattributes               ← Git LFS config
└── README.md                    ← Project overview
```
