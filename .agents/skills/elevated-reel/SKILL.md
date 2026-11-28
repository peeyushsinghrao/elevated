---
name: elevated-reel
description: >-
  Full pipeline for building and rendering Elevated Esports Free Fire hype reels
  in Remotion. Use this skill when: building a new reel composition, rendering a
  reel, checking quality, adding scenes, syncing to voiceover, or troubleshooting
  Remotion issues in the D:\elevated-v3\ project. Covers the complete workflow:
  voiceover analysis → scene design (Duker-level, niche, premium graphics) →
  Remotion TSX → type-check → bundle → preview stills → full render → web remux.
---

# Elevated Reel Skill — Complete Pipeline

## 1. Session Start Checklist
Before doing anything:
```powershell
git -C D:\elevated-v3 pull origin main
```
Then read `.brain/SESSION.md` to get fully caught up. Tell the user: "I'm caught up. Here's where we are."

## 2. Starting a New Reel

### Inputs Required
- 🎙️ Voiceover audio file → place in `D:\elevated-v3\app\public\audio\`
- 📝 Script with scene breakdown (what's said when)

### Step 1: Analyze the Voiceover
```powershell
ffprobe -v error -show_entries format=duration -of csv=p=0 "D:\elevated-v3\app\public\audio\<VO_FILE>"
```
Note the total duration in seconds. This = composition duration.

### Step 2: Map Script to Timeline
Create a timing table:
```
00:00–00:03  Scene 1 — [VO text] — [Visual concept]
00:03–00:06  Scene 2 — [VO text] — [Visual concept]
...
```

### Step 3: Create Composition File
Create `D:\elevated-v3\app\src\ElevatedReelV5.tsx` (or next version number).
Register it in `D:\elevated-v3\app\src\Root.tsx`.

### Step 4: Scene Components
Create `D:\elevated-v3\app\src\scenes\ActsV5.tsx`.

## 3. Visual Design Standards (Reel 2+)

### Style Philosophy
- **Target:** Duker-level. Niche, premium, high-value.
- **Dynamic palette:** Choose colors that match the reel's energy. No fixed brand colors.
- **Every element** must feel intentional.

### Suggested Motion Techniques
- Cinematic cuts synced to VO beats
- Glitch transitions between scenes
- Text reveals (letter-by-letter, word-by-word with spring physics)
- Particle/spark overlays on impact moments
- Beat drop freeze frame + zoom punch-in
- Gradient overlays with film grain
- Dynamic type sizing (huge → small → huge)
- Split-screen reveals
- Scanline / CRT texture overlays for esports grit

### Typography Rules
- Headlines: Bebas Neue or similar condensed display font — LARGE and BOLD
- Body/accent: Space Grotesk or similar geometric sans
- Use tracking (letter-spacing) aggressively on caps text
- Text should animate in — never static

### Color Selection Per Reel
Pick a 3-color palette:
1. **Background** — dark (deep navy, obsidian, dark green, maroon)
2. **Primary accent** — high-energy (gold, cyan, orange, neon green)
3. **Text** — near-white or pure white

## 4. Type-Check (ALWAYS Before Bundle)
```powershell
cd D:\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
```
Fix ALL errors before proceeding.

## 5. Bundle
```powershell
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd bundle --out D:\elevated-v3\app\build
```

## 6. Preview Stills (ALWAYS Before Full Render)
Render 10 stills at key frames to verify visual output:
```javascript
// Save as D:\elevated-v3\scripts\preview_check.js
const path = require('path');
const rendererPath = require.resolve("@remotion/renderer", { 
  paths: ["D:\\elevated-v3\\app\\node_modules"] 
});
const { renderStill } = require(rendererPath);
const outputDir = 'D:\\elevated-v3\\previews\\check';
const fs = require('fs');
fs.mkdirSync(outputDir, { recursive: true });

const frames = [0, 30, 60, 120, 180, 240, 360, 480, 600, 720]; // adjust to composition length

(async () => {
  for (const frame of frames) {
    await renderStill({
      composition: { id: 'YOUR_COMPOSITION_ID', width: 1080, height: 1920, fps: 60, durationInFrames: 2430 },
      serveUrl: 'D:\\elevated-v3\\app\\build',
      output: `${outputDir}\\f_${frame}.png`,
      frame,
    });
    console.log(`✅ Frame ${frame} rendered`);
  }
})();
```
```powershell
node D:\elevated-v3\scripts\preview_check.js
```
**Check all stills visually before proceeding to full render.**

## 7. Full Render (Gold Standard)
```powershell
# STEP 1: Set temp to D: (CRITICAL — C: is nearly full)
$env:TEMP="D:\tmp-remotion"; $env:TMP="D:\tmp-remotion"; $env:TMPDIR="D:\tmp-remotion"
mkdir D:\tmp-remotion -Force

# STEP 2: Render
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd render `
  D:\elevated-v3\app\build `
  <COMPOSITION_ID> `
  D:\elevated-v3\out\<OUTPUT_NAME>.mp4 `
  --codec=h264 `
  --crf=13 `
  --x264-preset=medium `
  --image-format=png `
  --color-space=bt709 `
  --pixel-format=yuv420p `
  --concurrency=3 `
  --log=warn `
  --overwrite

# STEP 3: Remux for web
ffmpeg -y -i D:\elevated-v3\out\<OUTPUT_NAME>.mp4 `
  -c copy -movflags +faststart `
  D:\elevated-v3\out\<OUTPUT_NAME>-web.mp4
```

## 8. Quality Verify After Render
```powershell
ffprobe -v error -select_streams v:0 `
  -show_entries stream=width,height,r_frame_rate,codec_name,pix_fmt,color_space `
  -of csv=s=x:p=0 D:\elevated-v3\out\<OUTPUT_NAME>-web.mp4
```
Expected: `1080x1920x60/1xh264xyuv420pxbt709`

## 9. Brain Sync (End of Session)
```powershell
# Update brain docs first (SESSION.md, DECISIONS.md, ASSETS.md)
# Then:
cd D:\elevated-v3
git add .brain/ AGENTS.md .agents/ SETUP.md COLLAB.md
git commit -m "session: peeyushsinghrao - [what was done] [date]"
git push origin main
```

## 10. Known Issues
See `.brain/WORKAROUNDS.md` for all known fixes. Key ones:
- Always set TEMP/TMP/TMPDIR to D:\tmp-remotion
- Never use node -e for multi-line JS in PowerShell
- Resolve @remotion/renderer from D:\elevated-v3\app\node_modules
- Concurrency max 3 (RAM limit)
