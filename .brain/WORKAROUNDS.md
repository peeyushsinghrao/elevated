# 🔧 WORKAROUNDS — Known Issues & Fixes
> These are hard-won fixes. Do NOT ignore these. Each cost real time to discover.

---

## WA1 — Temp Directory Routing (CRITICAL)

**Problem:** On Peeyush's PC, `C:` drive has 0.13–0.16 GB free, and Remotion defaults to `%TEMP%` on `C:`. On Amrish's PC, there is no `D:` drive (`C:\tmp-remotion` is used instead).

**Fix:** Always set these environment variables BEFORE any Remotion command:
```powershell
# Peeyush (D:\ machine):
$env:TEMP="D:\tmp-remotion"; $env:TMP="D:\tmp-remotion"; $env:TMPDIR="D:\tmp-remotion"
mkdir D:\tmp-remotion -Force

# Amrish / Samay (C:\ machine):
$env:TEMP="C:\tmp-remotion"; $env:TMP="C:\tmp-remotion"; $env:TMPDIR="C:\tmp-remotion"
mkdir C:\tmp-remotion -Force
```

**Rule:** This MUST be in every render script. Never skip it, and clean `tmp-remotion` after renders finish.

---

## WA2 — @remotion/renderer Module Not Found & `.remotion` Cache `EPERM`

**Problem:** Running `node script.js` from outside `app/` causes:
```
Error: Cannot find module '@remotion/renderer'
```
And invoking from `C:\Windows\system32` without `process.chdir` can fail with `EPERM: mkdir 'C:\Windows\system32\.remotion'` when downloading Chrome Headless Shell.

**Fix:** Call `process.chdir(...)` to the `app` dir and resolve `@remotion/renderer` explicitly:
```javascript
process.chdir("C:\\project\\elevated-v3\\app"); // or "D:\\elevated-v3\\app" on Peeyush PC
const rendererPath = require.resolve("@remotion/renderer", { 
  paths: ["C:\\project\\elevated-v3\\app\\node_modules"] // or D:\\elevated-v3\\app\\node_modules
});
const { renderStill, renderMedia } = require(rendererPath);
```

**Rule:** Always `process.chdir` into `app/` and resolve from `app/node_modules` when running scripts outside `app/`.

---

## WA3 — node -e Fails with Multi-line JS in PowerShell

**Problem:** PowerShell interprets curly braces and quotes in `node -e '...'` incorrectly. SyntaxError thrown even with valid JS.

**Fix:** Write code to a `.js` file, then run:
```powershell
node D:\elevated-v3\scripts\myscript.js
# or on C:\ machine:
node C:\project\elevated-v3\scripts\myscript.js
```

**Rule:** NEVER use `node -e` for anything more than a one-liner. Always write to a file.

---

## WA4 — ff-duo-chars.png Orange Pixel Halo

**Problem:** `ff-duo-chars.png` had an orange circular halo (orange circle arcs behind game characters visible through alpha channel).

**Fix:** 
1. Dilated background seed 4px
2. Flood-filled orange zone
3. Feathered edge
4. Result: 39,865 orange+rim pixels dropped
5. Secondary pass with 14×14 binary opening + 5-px dilation cleared 1,556 fist-tail/contour wisps

**Status:** Fixed. Final clean version is at `app/public/cutouts/ff-duo-chars.png`

---

## WA5 — clip-squad-lineup-v4.mp4 Wrong Spec

**Problem:** Original supplied squad lineup clip was 1080×608 @ 30fps (landscape). Wrong orientation for portrait reel.

**Fix:** Re-cut from aftermovie source:
```powershell
ffmpeg -y -ss 83 -t 4 -i "D:\elevated-v3\downloads\ffmic-aftermovie-clip.mp4" `
  -vf "crop=1920:880:0:100,crop=495:880:660:0,scale=1080:1920:flags=lanczos" `
  -r 59.94 -c:v libx264 -crf 13 -preset medium -an `
  "D:\elevated-v3\app\public\clips\clip-squad-lineup-v4.mp4"
```

**Result:** 1080×1920 @ 59.94fps, 4s — correct portrait spec.

---

## WA6 — map-bermuda-sq.png Too Small

**Problem:** `map-bermuda-sq.png` was 454×454 — far too small for 1080p scenes, looked pixelated.

**Fix:** Replaced with 1080×1080 crop from `map-bermuda-full.png` (y=380–1460):
```powershell
ffmpeg -y -i "D:\elevated-v3\app\public\cutouts\map-bermuda-full.png" `
  -vf "crop=1080:1080:0:380" `
  "D:\elevated-v3\app\public\cutouts\map-bermuda-sq.png"
```

**Status:** Fixed. `map-bermuda-sq.png` is now 1080×1080.

---

## WA7 — Remotion Studio Port

**Start Remotion Studio:**
```powershell
cd D:\elevated-v3\app   # or C:\project\elevated-v3\app
.\node_modules\.bin\remotion.cmd studio
```
Opens at `http://localhost:3000` by default.

---

## WA8 — TypeScript Check Before Bundle

**Always run before bundling:**
```powershell
cd D:\elevated-v3\app   # or C:\project\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
```
If this fails, fix errors before bundling. Bundling with TS errors can produce broken renders.

---

## WA9 — Build Bundle

```powershell
cd D:\elevated-v3\app   # or C:\project\elevated-v3\app
.\node_modules\.bin\remotion.cmd bundle --out .\build
```

---

## WA10 — RAM Limit During Render

**Problem:** Peeyush's PC has ~1.3 GB free RAM; Amrish's PC has `0.48–0.71 GB` free RAM (dipping to `0.20–0.25 GB` during Chromium renders). High concurrency causes OOM mid-render.

**Fix:** Keep `--concurrency=3` max on `~1.3 GB` free RAM, and **`--concurrency=2` (fallback `--concurrency=1`)** on `0.48–0.71 GB` free RAM.

**Rule:** Never set concurrency above 4 (and never above 2 on Amrish's `C:\` machine).

---

## WA11 — Rust Compositor 4MB Cache Eviction (`No frame found at position ...`)

**Problem:** During `ElevatedRecruitmentReelV4` full render on Amrish's low-RAM Windows machine (`os.freemem()` dropped to `250.20 MiB`), Remotion's Rust compositor dynamically shrank `max cache on thread` down to `4MB` — smaller than a single decoded `1080x1920` RGBA frame (`~6 MB`). It immediately evicted the decoded frame before `OpenedVideoManager::get_frame_id` could read it, failing at frame `136` (`position 34816` in `clip-clutch-vertical.mp4`).

**Fix:** Explicitly override the Rust offthreadvideo cache budget on every render:
```powershell
--offthreadvideo-cache-size-in-bytes=536870912
```
Tested at `--concurrency=2` on both `ElevatedRecruitmentReelV4` (`2430/2430` frames) and `ElevatedReelV5` (`2160/2160` frames) with zero errors.

---

## WA12 — Premount RAM Spike Mitigation (`setDefaultPremountInSeconds(2)`)

**Problem:** `app/remotion.config.ts` globally sets `Config.setDefaultPremountInSeconds(2)` (`120 frames`). If intra-act cuts wrap `<OffthreadVideo>` inside nested `<Sequence>` blocks, Remotion premounts 2–3 video decoders simultaneously across cuts, spiking RAM on `0.48–0.71 GB` machines.

**Fix:** Implement intra-act cuts using **`if (frame < cutEnd) return ...` early returns** (as in `ActsV4.tsx` and `ActsV5.tsx`) so at most **1 `<OffthreadVideo>`** is mounted on any frame, and avoid CSS `backdrop-filter: blur()` over video.

---

## WA13 — Explicit `PortableGit` / `ffmpeg` Paths on Amrish's `C:\` Machine

**Problem:** `git`, `ffmpeg`, and `ffprobe` are not guaranteed on the default PowerShell `PATH` on Amrish's PC.

**Fix:** Prepend explicit install paths in PowerShell sessions:
```powershell
$env:PATH = "C:\Users\Amrish Sharma\ffmpeg;C:\Users\Amrish Sharma\PortableGit\cmd;$env:PATH"
```
Exact binaries:
- `C:\Users\Amrish Sharma\PortableGit\cmd\git.exe` (`2.47.1.windows.2`)
- `C:\Users\Amrish Sharma\ffmpeg\ffmpeg.exe` & `ffprobe.exe` (`9.1`)
- `C:\Program Files\nodejs\node.exe` (`v24.13.1`) & `npm.cmd` (`11.8.0`)

---

## WA14 — `bed-cyberpunk.mp3` Exact Beat Drop Offset (`-ss 12.1`)

**Problem:** Audition & RMS envelope checks showed `bed-cyberpunk.mp3` dips quietly at `18.60s–19.10s` (`-16.89 dB`) and drops its heavy kick/bass at **`19.20s`**. Seeking `-ss 10.5` misses the Act 1→2 pause (`6.64s–7.19s`) by `1.70s` (`102 frames`).

**Fix:** Use **`-ss 12.1`** when mixing `bed-cyberpunk.mp3`, locking the pre-drop dip onto `6.64s–7.05s` and the `19.20s` kick/bass drop onto `7.10s–7.19s` (`f426–f431`, `"Mera naam hai Vaqt"`).

---

## WA15 — MP3 LAME Frame Granularity vs `master-v5.wav` Exact Sync

**Problem:** Raw `voiceover-v5.mp3` (`41.261875s`) contained `7.46s` (`33.80s–41.26s`) of pure `-91.0 dB` digital silence, and MP3 LAME encoding adds a `23ms` `start_time` / `24ms` frame step.

**Fix:**
1. Preserve raw extract at `app/public/audio/voiceover-v5-raw.mp3` (`41.261875s`).
2. Trim `app/public/audio/voiceover-v5.mp3` to `36.000000s` (`afade=t=out:st=33.5:d=0.3`, `Math.round(duration * 60) === 2160`).
3. Mix VO + ducked `bed-cyberpunk.mp3` (`-ss 12.1`) + synthesized micro-SFX into `app/public/audio/master-v5.wav` (`pcm_s16le`, exact `36.000000s`, `-14.0 LUFS`, `-1.0 dBFS`) and mount `master-v5.wav` in `ElevatedReelV5.tsx`.
