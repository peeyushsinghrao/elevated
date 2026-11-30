# 📦 ASSETS REGISTRY — Elevated Esports Reel Project
> Every important file, where it is, and its verified spec.
> Paths apply to both Peeyush (`D:\elevated-v3\`) and Amrish/Samay (`C:\project\elevated-v3\`).
> **Google Drive Assets Mirror (Public Backup):** https://drive.google.com/drive/folders/1F_2I-0whXaziLfLksz3J0IBrhttzoV9R
> **Direct ZIP (`elevated-assets.zip`, 162.7 MB):** https://drive.google.com/file/d/1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk/view?usp=drivesdk (File ID: `1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk`)

---

## 🎬 Source Clips (`app/public/clips/` — 7 Portrait 1080×1920 @ 60fps Approved)

| File | Resolution | FPS | Duration | Status |
|------|-----------|-----|----------|--------|
| `clip-clutch-vertical.mp4` | 1080×1920 | 60 | 5s (300f) | ✅ Verified (used in V4 & V5) |
| `clip-finals-gloo-v4.mp4` | 1080×1920 | 60 | 13s (780f) | ✅ Verified (used in V4 & V5) |
| `clip-lan-players-v4.mp4` | 1080×1920 | 59.94 | 5s (300f) | ✅ Verified (used in V4 & V5) |
| `clip-mobile-hands-v4.mp4` | 1080×1920 | 59.94 | 4s (240f) | ✅ Verified (used in V4 & V5) |
| `clip-sniper-fight-v4.mp4` | 1080×1920 | 60 | 5s (300f) | ✅ Verified (used in V4 & V5) |
| `clip-squad-lineup-v4.mp4` | 1080×1920 | 59.94 | 4s (240f) | ✅ Re-cut from aftermovie (used in V4 & V5) |
| `clip-trophy-crowd-v4.mp4` | 1080×1920 | 59.94 | 3.5s (210f) | ✅ Verified (used in V4 & V5) |

*(Plus 6 legacy `1080×608 @ 30fps` landscape clips on disk — excluded from portrait reels.)*  
**Source aftermovie (Peeyush PC):** `D:\elevated-v3\downloads\ffmic-aftermovie-clip.mp4`

---

## 🖼️ Cutouts (`app/public/cutouts/`) — 19 total

| File | Dimensions | Notes / Reel Usage |
|------|-----------|--------------------|
| `suit-torso.png` | 880×1161 RGBA | Crisp halo-free 3-piece suit (used in V5 Act 2 Cut 5 with `wolf-head-circle.png`) |
| `wolf-head-circle.png` | 512×512 RGBA | Clean slate/silver wolf head, no yellow border (used in V5 `CornerVaqtBadgeV5`, Cut 5, Cut 14) |
| `elevated-logo-transparent.png` | 1000×1000 RGBA | Rounded-square crest (`borderRadius: 68–72`, `scale(1.03)`) — used in V4 & V5 Act 3/5 |
| `team-huddle.png` | 1080×1920 RGB24 | 5 players over BR map; graded dark-emerald in V5 Act 2 Cut 7 |
| `roundtable-clean.png` | 720×720 RGBA | 5 chairs around hologram table (`hue-rotate(115deg)` emerald grade in V5 Cut 13; also V4) |
| `ff-guns.png` | 860×767 RGBA | Crossed sniper + AR cutout (used in V4 Cut 5 & subtle V5 Cut 16 watermark) |
| `map-bermuda-sq.png` | 1080×1080 RGBA | Fixed: replaced 454×454 with 1080×1080 crop (used in V4 & V5 Act 1 Cut 4 blueprint) |
| `map-bermuda-full.png` | Full size | Source for bermuda crop (used in V4 Cut 8) |
| `ff-duo-chars.png` | 923×932 RGBA | Fixed: orange halo removed (used in V4; excluded from V5 due to red/yellow palette clash) |
| `ff-female-char.png` | 860×1014 RGBA | Used in V4 Act 5 Cut 17 |
| (9 others) | Various RGBA | Legacy/V4 cutouts (`vaqt-badge.png`, `suited-wolf-authority.png`, `torn-notes.png`, `chalkboard-clean.png`, `map-kalahari-sq.png`, etc. — rejected for V5) |

---

## 🎵 Audio (`app/public/audio/`)

| File | Duration | Spec / Loudness | Purpose |
|------|----------|-----------------|---------|
| `master-v5.wav` | `36.000000s` (`2160f`) | 48kHz stereo `pcm_s16le`, **`-14.0 LUFS` / `-1.0 dBFS`** | **Canonical Reel 2 (`ElevatedReelV5`) master** (trimmed VO + ducked `bed-cyberpunk.mp3` `-ss 12.1` + synthesized SFX) |
| `voiceover-v5.mp3` | `36.000000s` (`2160f`) | 48kHz stereo `mp3` 192k (`865,197` bytes) | Trimmed Reel 2 Hinglish VO (`afade=t=out:st=33.5:d=0.3`) |
| `voiceover-v5-raw.mp3` | `41.261875s` | 48kHz stereo `mp3` 192k (`991,917` bytes) | Untrimmed raw VO extract from `voice over .mp4` (SHA-256 `E40C52BF...`) |
| `master-v3.wav` | `40.500000s` (`2430f`) | 48kHz stereo `pcm_s16le`, `-14.0 LUFS` | Canonical V4 (`ElevatedRecruitmentReelV4`) master |
| `voiceover.mp3` | `40.4119s` | 48kHz stereo `mp3` 192k, `-16.4 LUFS` | V1–V4 dry VO |
| `bed-cyberpunk.mp3` | `99.7355s` | 44.1kHz stereo `mp3` 256k, `-10.8 LUFS` | Instrumental dark synth BGM (V5 beat drop at `19.20s` via `-ss 12.1`) |
| `master-trap.mp3` | `99.3233s` | 44.1kHz stereo `mp3` 256k, `-13.3 LUFS` | Legacy BGM (has English rap vocals ~12s — unused in V5) |
| `master-mix.wav` | `40.5000s` | 48kHz stereo `pcm_s16le` | Earlier V1–V3 mix |

---

## 🏗️ Build Output & Renders (`app/build/`, `out/`, `previews/`)

| Path | Description |
|------|-------------|
| `app/build/` | Remotion rspack bundle (ignored in Git; regenerated via `remotion bundle`) |
| `out/elevated-reel-v4.mp4` | V4 full render (`2430f`, `40.50s`, `35,199,602` bytes) — tracked via Git LFS |
| `out/elevated-reel-v4-web.mp4` | V4 `-movflags +faststart` web remux (`35,199,603` bytes, `h264x1080x1920xyuv420pxbt709x60/1`) — Git LFS |
| `out/elevated-reel-v5.mp4` | Reel 2 (`ElevatedReelV5`) full render (`2160f`, `36.00s`, `25,717,783` bytes) — Git LFS |
| `out/elevated-reel-v5-web.mp4` | Reel 2 `-movflags +faststart` web remux (`25,717,784` bytes, `h264x1080x1920xyuv420pxbt709x60/1`, `-14.0 LUFS`) — Git LFS |
| `out/cover-v5.png` | Reel 2 9:16 IG-grid-safe cover still (`ReelCover02V5`, `1080×1920`) — Git LFS |
| `out/carousels/v5/slide-1..5.png` | Reel 2 5-slide cross-platform carousel deck (`Carousel02Slide1..5`, `1080×1350`) — Git LFS |
| `D:\elevated-v3\out\cover-v4.png` | Cover still (`ReelCover01V3`, rendered on Peeyush PC) |
| `D:\elevated-v3\previews\v4_stills\` | Peeyush preview stills frames 115–2300 + `seek_test.mp4` |
| `previews/v4/` | 15 V4 preview PNGs (`f_0060.png`–`f_2340.png`) — Git LFS |
| `previews/v5/` | 20 V5 preview PNGs (`f_0000.png`–`f_2130.png`) — Git LFS |

---

## 📝 Scripts (`scripts/`)

| Path | Purpose |
|------|---------|
| `scripts/preview_v4.js` | Renders 15 preview stills across Acts 1–6 of `ElevatedRecruitmentReelV4` |
| `scripts/preview_v5.js` | Renders 20 preview stills across Acts 1–5 of `ElevatedReelV5` |
| `scripts/render_carousel_v5.js` | Renders `out/cover-v5.png` + `out/carousels/v5/slide-1..5.png` via `selectComposition` |
| `scripts/export_chat_archive.py` | Exports scrubbed full chat & thinking archive into `.brain/CHAT_FULL_ARCHIVE.md` & `.brain/TEAMWORK_RUN_LOG.md` |

---

## 🎞️ Compositions (Registered in `app/src/Root.tsx`)

| Composition ID | Duration | Status |
|---------------|---------|--------|
| `ElevatedReelV5` | `36.00s` (`2160 frames @ 60fps`) | ✅ Built, Previewed (20 stills), Rendered & Verified |
| `ReelCover02V5` | Still (`1080×1920`) | ✅ Rendered → `out/cover-v5.png` |
| `Carousel02Slide1..5` | 5 Stills (`1080×1350`) | ✅ Rendered → `out/carousels/v5/slide-1..5.png` |
| `ElevatedRecruitmentReelV4` | `40.50s` (`2430 frames @ 60fps`) | ✅ Built, Previewed (15 stills), Rendered & Verified |
| `ElevatedRecruitmentReelV3` | Legacy V3 | ✅ Legacy reference |
| `ElevatedRecruitmentReelV2` | Legacy V2 | ✅ Legacy reference |
| `ReelCover01V3` | Cover still | ✅ Rendered → `D:\elevated-v3\out\cover-v4.png` |

---

## 📁 Project Directory Structure

```
D:\elevated-v3\  (or C:\project\elevated-v3\)
├── app\                          ← Remotion project root
│   ├── src\
│   │   ├── Root.tsx              ← Compositions registry (V5, V4, V3, V2, Covers, Highlights)
│   │   ├── ElevatedReelV5.tsx    ← Reel 2 main composition (2160f @ 60fps)
│   │   ├── ElevatedReelV4.tsx    ← V4 main composition (2430f @ 60fps)
│   │   ├── stills\
│   │   │   ├── CarouselV5.tsx    ← V5 9:16 cover + 5× 1080×1350 carousel slides
│   │   │   ├── CoverV3.tsx       ← V4 cover composition
│   │   │   └── InstagramGraphics.tsx
│   │   ├── data\
│   │   │   ├── timelineV5.ts     ← V5 palette, safe zones, acts, 20-cut timeline
│   │   │   └── timelineV4.ts     ← V4 timeline
│   │   └── scenes\
│   │       ├── ActsV5.tsx        ← V5 Acts 1–5 + CornerVaqtBadgeV5
│   │       └── ActsV4.tsx        ← V4 act components
│   ├── public\                   ← Media (clips/, cutouts/, audio/) — tracked via Git LFS
│   ├── build\                    ← Remotion bundle output (ignored in Git)
│   └── node_modules\             ← Dependencies + .remotion headless shell cache
├── out\                          ← Rendered MP4s, cover-v5.png, carousels/v5/ (Git LFS)
├── previews\                     ← Preview stills (v4/, v5/, v4_stills/) — Git LFS
├── scripts\                      ← Helper scripts (preview_v4/5.js, render_carousel_v5.js, export_chat_archive.py)
├── downloads\                    ← Source downloads on Peeyush PC (aftermovie etc.)
├── .brain\                       ← 🧠 Shared brain (SESSION, DECISIONS, WORKAROUNDS, ASSETS, SKILLS, IDEAS, PLUGINS_AND_SKILLS, CONTINUITY_HANDOFF, CHAT_FULL_ARCHIVE, TEAMWORK_RUN_LOG)
├── .agents\                      ← Antigravity skills (tracked in Git)
│   └── skills\
│       ├── elevated-reel\
│       │   └── SKILL.md
│       ├── elevated-research\
│       │   └── SKILL.md
│       └── social-publish\
│           └── SKILL.md
├── AGENTS.md                     ← Auto-loaded rules for Antigravity
├── SETUP.md                      ← Collaborator onboarding guide
├── COLLAB.md                     ← Collaboration rules (D:\ & C:\)
└── README.md                     ← Project overview
```
