# 🧰 SKILLS & TOOLS — What's Installed and Why
> This file tells your Antigravity (and your collaborator's) what skills/tools are active in this project.

---

## Antigravity Skills (Auto-loaded via `.agents/`)

| Skill | Location | Purpose |
|-------|----------|---------|
| `elevated-reel` | `.agents/skills/elevated-reel/SKILL.md` | Full Remotion reel pipeline: build, render, quality check, Duker-style graphics |
| `elevated-research` | `.agents/skills/elevated-research/SKILL.md` *(mirrored in `~/.gemini/config/skills/`)* | Autonomous YouTube/IG/X/Reddit Free Fire trend scan -> 5 Duker Reel+Carousel briefs in `.brain/IDEAS.md` |
| `social-publish` | `.agents/skills/social-publish/SKILL.md` *(mirrored in `~/.gemini/config/skills/`)* | On-demand `"post on our social"` workflow: renders/verifies MP4 + 1080×1350 Carousels, asks caption approval, dispatches via Zapier MCP |

> See [`.brain/PLUGINS_AND_SKILLS.md`](./PLUGINS_AND_SKILLS.md) for installed Antigravity Marketplace plugins (`Zapier` `antigravity-plugins-partners/plugin/zapier`) and OAuth setup checklist.

---

## External Tools & Machine Paths

### Peeyush Machine (`D:\elevated-v3`)
| Tool | Version | Path / Install |
|------|---------|----------------|
| **Node.js** | 18+ LTS | https://nodejs.org |
| **ffmpeg / ffprobe** | Latest | `winget install ffmpeg` or https://ffmpeg.org |
| **Git** | Latest | https://git-scm.com |
| **Remotion** | 4.0.547 (in `node_modules`) | Installed via `npm install` in `app/` |

### Amrish / Samay Machine (`C:\project\elevated-v3`)
| Tool | Version | Exact Path |
|------|---------|------------|
| **Node.js** | `v24.13.1` | `C:\Program Files\nodejs\node.exe` |
| **npm** | `11.8.0` | `C:\Program Files\nodejs\npm.cmd` |
| **PortableGit** | `2.47.1.windows.2` | `C:\Users\Amrish Sharma\PortableGit\cmd\git.exe` |
| **ffmpeg / ffprobe** | `9.1-essentials_build` | `C:\Users\Amrish Sharma\ffmpeg\ffmpeg.exe` (`ffprobe.exe`) |
| **Remotion** | 4.0.547 (in `node_modules`) | `C:\project\elevated-v3\app\node_modules\.bin\remotion.cmd` |

*(Note: Per commit `2563a39d`, Git LFS is NOT required; binary assets in `app/public/`, `out/*.mp4`, and `previews/` stay local and out of non-LFS Git.)*

---

## NPM Packages (inside `app/`)

Installed via `npm install` — do NOT reinstall manually. Key packages:
- `remotion` 4.0.547
- `@remotion/renderer` 4.0.547
- `@remotion/bundler` 4.0.547
- `react` 19
- `typescript` 5.9
- `lucide-react`

---

## Useful Commands Reference

### Peeyush (`D:\elevated-v3`)
```powershell
# Start Studio
cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd studio

# Type check & Bundle
cd D:\elevated-v3\app && .\node_modules\.bin\tsc --noEmit --skipLibCheck
cd D:\elevated-v3\app && .\node_modules\.bin\remotion.cmd bundle --out D:\elevated-v3\app\build

# Render (full quality)
$env:TEMP="D:\tmp-remotion"; $env:TMP="D:\tmp-remotion"; $env:TMPDIR="D:\tmp-remotion"
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd render D:\elevated-v3\app\build <COMPOSITION> D:\elevated-v3\out\<OUTPUT>.mp4 --codec=h264 --crf=13 --x264-preset=medium --image-format=png --color-space=bt709 --pixel-format=yuv420p --concurrency=3 --log=warn --overwrite

# Remux for web
ffmpeg -y -i D:\elevated-v3\out\<OUTPUT>.mp4 -c copy -movflags +faststart D:\elevated-v3\out\<OUTPUT>-web.mp4
```

### Amrish / Samay (`C:\project\elevated-v3`, `0.48–0.71 GB` free RAM)
```powershell
$env:PATH="C:\Users\Amrish Sharma\ffmpeg;C:\Users\Amrish Sharma\PortableGit\cmd;$env:PATH"
$env:TEMP="C:\tmp-remotion"; $env:TMP="C:\tmp-remotion"; $env:TMPDIR="C:\tmp-remotion"
mkdir C:\tmp-remotion -Force

# Type check & Bundle
cd C:\project\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
.\node_modules\.bin\remotion.cmd bundle --out C:\project\elevated-v3\app\build

# Preview Stills
node C:\project\elevated-v3\scripts\preview_v5.js   # or preview_v4.js

# Render (full quality with Rust 4MB-eviction fix + concurrency=2)
.\node_modules\.bin\remotion.cmd render C:\project\elevated-v3\app\build <COMPOSITION> C:\project\elevated-v3\out\<OUTPUT>.mp4 `
  --codec=h264 --crf=13 --x264-preset=medium --image-format=png `
  --color-space=bt709 --pixel-format=yuv420p --concurrency=2 `
  --offthreadvideo-cache-size-in-bytes=536870912 --log=warn --overwrite

# Remux & Verify
ffmpeg -y -i C:\project\elevated-v3\out\<OUTPUT>.mp4 -c copy -movflags +faststart C:\project\elevated-v3\out\<OUTPUT>-web.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name,pix_fmt,color_space -of csv=s=x:p=0 C:\project\elevated-v3\out\<OUTPUT>-web.mp4
```

---

## Verified Duker (`@ff_coach.ind`) Reference Reel Benchmarks (Used in Reel 2 / `ElevatedReelV5`)

| IG Reel ID | Key Creative / Editorial Pattern Extracted |
|---|---|
| `DfRv-5JRzCf` | Tactical decision-making framing (*"making decisions vs making the RIGHT decisions"*) — adapted as Act 1 2-Squad Split Blueprint + Bermuda 4-Role Formation Radar (`IGL`, `RUSHER`, `SNIPER`, `NADER`). |
| `DeJwaiaMUhc` | Hinglish analytical cadence -> **Academy Trials + Practice Scrims** conversion funnel via keyword comments + bio link — adapted as Act 2 Dual-Channel Trust Ecosystem (`Discord` + `WhatsApp`) & Act 4 Role Matrix CTA. |
| `Df4Vl3-JdPk` | Diagnostic side-by-side telemetry HUD cards with crisp mono stats — adapted as Act 3 Pro Infrastructure HUD (`01 / FULL-TIME LOBBIES`, `02 / TOP-NOTCH MANAGEMENT`). |
| `C-o7BtEPT82` | Squad-positioning utility engineered for Saves & Teammate Shares — adapted as Bermuda role tags + Act 5 `SHARE WITH YOUR SQUAD • SAVE FOR TRIALS` replay loop cue. |

---

## Plugins NOT Connected (but useful)

| Plugin | Status | Use |
|--------|--------|-----|
| Google Drive (`gdrive`) | ❌ Not connected | For uploading renders to Drive |
