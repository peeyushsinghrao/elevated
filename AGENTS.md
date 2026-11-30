# Elevated Esports Reel — Antigravity Agent Rules
# AUTO-LOADED: These rules apply to every Antigravity session in this project.
# Both peeyushsinghrao's and friend's Antigravity will follow these rules automatically.

## Project Identity
This is the Elevated Esports Free Fire hype reel project by Vaqt.
Stack: Remotion 4.0.547 · React 19 · TypeScript 5.9 · rspack
Project root: D:\elevated-v3\ (or cloned equivalent on friend's PC)
App dir: D:\elevated-v3\app\
GitHub: https://github.com/peeyushsinghrao/elevated

## CRITICAL: Storage Rules (Read First, Every Time)
- C: drive is NEARLY FULL (~0.16 GB free). NEVER write temp files to C:.
- ALWAYS set these before ANY Remotion command:
  $env:TEMP="D:\tmp-remotion"; $env:TMP="D:\tmp-remotion"; $env:TMPDIR="D:\tmp-remotion"
- Create D:\tmp-remotion if it doesn't exist: `mkdir D:\tmp-remotion -Force`
- All renders go to D:\elevated-v3\out\
- All previews go to D:\elevated-v3\previews\
- All temp scripts go to D:\elevated-v3\scripts\

## Render Quality Standard (NEVER CHANGE THESE)
- Resolution: 1080×1920 (portrait, vertical)
- FPS: 60
- Codec: h264
- CRF: 13
- Preset: medium
- Color space: bt709
- Pixel format: yuv420p
- Concurrency: 3 (max 4 — machine has ~1.3 GB free RAM)
- Image format: png
- ALWAYS remux with: ffmpeg -y -i input.mp4 -c copy -movflags +faststart output-web.mp4

## Node/Script Rules
- NEVER use `node -e '...'` for multi-line code in PowerShell — it breaks.
- Always write multi-line JS to a .js file and run: `node D:\elevated-v3\scripts\script.js`
- @remotion/renderer must be resolved from D:\elevated-v3\app\node_modules when scripts run outside app dir:
  require.resolve("@remotion/renderer", { paths: ["D:\\elevated-v3\\app\\node_modules"] })

## Remotion Commands
- Studio: cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd studio
- Bundle: cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd bundle --out D:\elevated-v3\app\build
- Type check: cd D:\elevated-v3\app && .\node_modules\.bin\tsc --noEmit --skipLibCheck
- Always type-check BEFORE bundling. Fix all TS errors first.

## Clip Spec Requirements
- All clips must be 1080×1920 portrait.
- No landscape clips allowed without portrait crop first.
- When re-cutting from aftermovie (D:\elevated-v3\downloads\ffmic-aftermovie-clip.mp4):
  Best lineup frames are at 83-87s.
  Portrait crop filter: crop=1920:880:0:100,crop=495:880:660:0,scale=1080:1920:flags=lanczos

## Visual Style (Reel 2+)
- Target: Niche, premium, Duker-level design. High-value graphics.
- Color palette: DYNAMIC per reel (no fixed brand colors for Reel 2+)
- Design philosophy: Every visual element should feel intentional and high-end.
- Reference style: Duker esports content

## V4 Brand (for V4 only, not Reel 2)
- Obsidian: #070B14, Gold: #F59E0B, White: #F4F7FB, Red: #EF4444
- Fonts: Bebas Neue (heading), Space Grotesk (body), JetBrains Mono (mono)

## Git & Collaboration Rules
- Repo: https://github.com/peeyushsinghrao/elevated
- Both owners: peeyushsinghrao + friend — both push to main
- ALWAYS git pull before starting any work
- ALWAYS git pull before git push
- Commit format: "session: [YOUR_NAME] - what was done"
- Brain auto-update: at end of session AND every 30 minutes during active work
- Brain location: D:\elevated-v3\.brain\

## Brain Sync Protocol
When user says "done", "bye", "stopping", "pausing", or after 30 mins of active work:
1. Update D:\elevated-v3\.brain\SESSION.md with what was done this session
2. Update D:\elevated-v3\.brain\DECISIONS.md with any new decisions
3. Update D:\elevated-v3\.brain\WORKAROUNDS.md with any new fixes
4. Update D:\elevated-v3\.brain\ASSETS.md if any files changed
5. git add .brain/ && git commit -m "session: [NAME] - brain sync [DATE]" && git push

## Session Start Protocol — MANDATORY (Do This Every Time)

### For peeyushsinghrao (returning sessions):
1. `git -C D:\elevated-v3 pull origin main && git -C D:\elevated-v3 lfs pull` (or `C:\project\elevated-v3` on Samay's PC)
2. Read `.brain/CONTINUITY_HANDOFF.md` and `.brain/SESSION.md`
3. Read `.brain/DECISIONS.md` & `.brain/PLUGINS_AND_SKILLS.md` (skim for new entries/plugins)
4. Confirm: "I'm caught up. Here's where we are: [2-line summary]. Ready to continue."
5. Then proceed.

### For NEW collaborator (first time setup):
When user mentions "I'm new", "just cloned", "first time", or pastes the onboarding prompt:
1. Run environment checks: git, node, npm, ffmpeg versions
2. Run: cd D:\elevated-v3\app && npm install
3. Create: mkdir D:\tmp-remotion -Force
4. Run: cd D:\elevated-v3\app && .\node_modules\.bin\tsc --noEmit --skipLibCheck
5. Read ALL brain files:
   - .brain/SESSION.md
   - .brain/DECISIONS.md
   - .brain/WORKAROUNDS.md
   - .brain/ASSETS.md
   - .brain/SKILLS.md
6. Read ALL source files:
   - app/src/Root.tsx
   - app/src/ElevatedReelV4.tsx
   - app/src/data/timelineV4.ts
   - app/src/scenes/ActsV4.tsx
   - app/src/theme/brand.ts
   - app/package.json
7. List all files in public/clips/, public/cutouts/, public/audio/
8. Give FULL briefing: environment status, project status, brain status, open questions
9. INTERVIEW the user: ask every question you have, one at a time
10. Do NOT start any work until user says "you're good to go"

## Quality Verification Before Full Render
Always do this before a full render:
1. tsc --noEmit (fix all errors)
2. Render 5-10 preview stills at key frames
3. Run ffprobe on a seek test clip
4. Only if stills look correct → proceed with full render

## What Not To Do
- Do NOT use brand colors from V4 for Reel 2 (dynamic palette)
- Do NOT set concurrency above 4
- Do NOT write temp to C:
- Do NOT use node -e for multi-line code
- Do NOT start full render without preview still check
- Do NOT push without pulling first
- Do NOT modify clips/cutouts without noting it in ASSETS.md
