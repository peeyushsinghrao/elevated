# 🎮 Elevated Esports — Free Fire Hype Reel Project

> Built with Remotion · React 19 · TypeScript · By Vaqt

---

## What This Is

A professional Remotion-based video production project for creating high-quality Free Fire esports recruitment and hype reels for the **Elevated Esports** team.

**Style:** Niche, premium, Duker-level design. Dynamic per reel.  
**Output:** 1080×1920 portrait @ 60fps — optimized for Instagram Reels, TikTok, YouTube Shorts.

---

## For New Collaborators

👉 **Read [SETUP.md](./SETUP.md) first.** It has everything you need to get running in ~10 minutes.

After setup, the most important files:
- [`.brain/SESSION.md`](./.brain/SESSION.md) — Full context of what's been done and what's next
- [`.brain/WORKAROUNDS.md`](./.brain/WORKAROUNDS.md) — Known issues and fixes (saves hours)
- [`COLLAB.md`](./COLLAB.md) — How to work together without conflicts

---

## Project Structure

```
D:\elevated-v3\
├── app/                   ← Remotion project (npm install here)
│   ├── src/               ← TypeScript compositions
│   ├── public/clips/      ← Source video clips
│   ├── public/cutouts/    ← PNG cutout assets
│   └── public/audio/      ← Voiceover audio files
├── out/                   ← Rendered video outputs
├── previews/              ← Preview stills for QA
├── .brain/                ← 🧠 Shared AI brain — decisions, context, assets
├── .agents/skills/        ← Antigravity skills auto-loaded in this project
├── AGENTS.md              ← Auto-rules for Antigravity (read automatically)
├── SETUP.md               ← New collaborator setup guide
└── COLLAB.md              ← Collaboration workflow
```

---

## Render Quality Standard

| Setting | Value |
|---------|-------|
| Resolution | 1080×1920 |
| FPS | 60 |
| Codec | h264 High |
| CRF | 13 |
| Color space | bt709 |
| Pixel format | yuv420p |

---

## Collaborators

| Name | GitHub |
|------|--------|
| Peeyush | [@peeyushsinghrao](https://github.com/peeyushsinghrao) |
| Friend | (add here) |

---

## Current Status

| Reel | Status |
|------|--------|
| V4 — Elevated Recruitment Reel | ✅ Built · ⏳ Not rendered yet |
| Reel 2 — Voiceover driven | 🔴 In progress — waiting for VO + script |

---

## Quick Start (If Already Set Up)

```powershell
# Always pull first
git -C D:\elevated-v3 pull origin main

# Launch Studio
cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd studio
```

Then open Antigravity, set `D:\elevated-v3` as workspace, and say:
> **"Pull the brain and catch me up"**
