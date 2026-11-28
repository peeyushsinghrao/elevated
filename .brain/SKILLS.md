# 🧰 SKILLS & TOOLS — What's Installed and Why

> This file tells your Antigravity (and your friend's) what skills/tools are active in this project.

---

## Antigravity Skills (Auto-loaded via .agents/)

| Skill | Location | Purpose |
|-------|----------|---------|
| `elevated-reel` | `.agents/skills/elevated-reel/SKILL.md` | Full Remotion reel pipeline: build, render, quality check, Duker-style graphics |

---

## External Tools Required

| Tool | Version | Install |
|------|---------|---------|
| **Node.js** | 18+ LTS | https://nodejs.org |
| **ffmpeg** | Latest | `winget install ffmpeg` or https://ffmpeg.org |
| **Git** | Latest | https://git-scm.com |
| **Git LFS** | Latest | `git lfs install` after Git install |
| **Remotion** | 4.0.547 (in node_modules) | Installed via npm in app/ |

---

## NPM Packages (inside `D:\elevated-v3\app\`)

Installed via `npm install` — do NOT reinstall manually. Key packages:
- `remotion` 4.0.547
- `@remotion/renderer` 4.0.547
- `react` 19
- `typescript` 5.9
- `@remotion/bundler`

---

## Useful Commands Reference

```powershell
# Start Studio
cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd studio

# Type check
cd D:\elevated-v3\app && .\node_modules\.bin\tsc --noEmit --skipLibCheck

# Bundle
cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd bundle --out D:\elevated-v3\app\build

# Render (full quality)
$env:TEMP="D:\tmp-remotion"; $env:TMP="D:\tmp-remotion"; $env:TMPDIR="D:\tmp-remotion"
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd render D:\elevated-v3\app\build <COMPOSITION> D:\elevated-v3\out\<OUTPUT>.mp4 --codec=h264 --crf=13 --x264-preset=medium --image-format=png --color-space=bt709 --pixel-format=yuv420p --concurrency=3 --log=warn --overwrite

# Remux for web
ffmpeg -y -i D:\elevated-v3\out\<OUTPUT>.mp4 -c copy -movflags +faststart D:\elevated-v3\out\<OUTPUT>-web.mp4
```

---

## Plugins NOT Connected (but useful)

| Plugin | Status | Use |
|--------|--------|-----|
| Google Drive (gdrive) | ❌ Not connected | For uploading renders to Drive |

> To upload renders to Google Drive: Connect the `gdrive` plugin in Antigravity plugins panel.
