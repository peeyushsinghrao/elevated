# 🔧 WORKAROUNDS — Known Issues & Fixes
> These are hard-won fixes. Do NOT ignore these. Each cost real time to discover.

---

## WA1 — C: Drive Full (CRITICAL)

**Problem:** C: drive has 0.13–0.16 GB free. Remotion writes temp frames to `%TEMP%` which defaults to C:. This causes renders to fail mid-way.

**Fix:** Always set these environment variables BEFORE any Remotion command:
```powershell
$env:TEMP="D:\tmp-remotion"
$env:TMP="D:\tmp-remotion"
$env:TMPDIR="D:\tmp-remotion"
mkdir D:\tmp-remotion -Force  # Create if not exists
```

**Rule:** This MUST be in every render script. Never skip it.

---

## WA2 — @remotion/renderer Module Not Found

**Problem:** Running `node script.js` from outside `D:\elevated-v3\app\` causes:
```
Error: Cannot find module '@remotion/renderer'
```

**Fix:** Resolve the renderer path explicitly:
```javascript
const rendererPath = require.resolve("@remotion/renderer", { 
  paths: ["D:\\elevated-v3\\app\\node_modules"] 
});
const { renderStill, renderMedia } = require(rendererPath);
```

**Rule:** Always resolve from `D:\elevated-v3\app\node_modules` when running scripts outside the app dir.

---

## WA3 — node -e Fails with Multi-line JS in PowerShell

**Problem:** PowerShell interprets curly braces and quotes in `node -e '...'` incorrectly. SyntaxError thrown even with valid JS.

**Fix:** Write code to a `.js` file, then run:
```powershell
node D:\elevated-v3\scripts\myscript.js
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

**Status:** Fixed. Final clean version is at `D:\elevated-v3\app\public\cutouts\ff-duo-chars.png`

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
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd studio
```
Opens at `http://localhost:3000` by default.

---

## WA8 — TypeScript Check Before Bundle

**Always run before bundling:**
```powershell
cd D:\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
```
If this fails, fix errors before bundling. Bundling with TS errors can produce broken renders.

---

## WA9 — Build Bundle

```powershell
cd D:\elevated-v3\app
.\node_modules\.bin\remotion.cmd bundle --out D:\elevated-v3\app\build
```

---

## WA10 — RAM Limit During Render

**Problem:** Machine has ~1.3 GB free RAM. High concurrency causes OOM mid-render.

**Fix:** Keep `--concurrency=3` max. Use `--concurrency=2` if issues arise.

**Rule:** Never set concurrency above 4. Default safe value: 3.
