# ⚡ DECISIONS — Elevated Esports Reel Project
> Every meaningful decision made. Read this before changing anything.

---

## Video Quality & Render

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | **Resolution: 1080×1920 portrait** | Instagram/TikTok vertical format |
| D2 | **FPS: 60** | Smoother motion, esports feel |
| D3 | **CRF: 13** | Near-lossless. High quality for social upload |
| D4 | **Codec: h264 High profile** | Maximum compatibility across all platforms |
| D5 | **Color space: bt709** | Standard for digital display, prevents color shift on upload |
| D6 | **Pixel format: yuv420p** | Required for browser/social media compatibility |
| D7 | **Concurrency: 2–3** | RAM is tight (~1.3 GB free). Going higher causes OOM crashes |
| D8 | **Preset: medium** | Balanced encode speed vs file size |
| D9 | **Always remux with -movflags +faststart** | Required for web playback and social media fast-start |
| D10 | **Image format: png (not jpeg)** | No quality loss during frame rendering |

---

## Storage & Paths

| # | Decision | Rationale |
|---|----------|-----------|
| D11 | **ALL temp files → D:\tmp-remotion** | C: drive is nearly full (0.13 GB free). Fatal if Remotion writes to C: |
| D12 | **Always set TEMP, TMP, TMPDIR before Remotion** | Remotion respects env vars. Must set all three. |
| D13 | **All renders → D:\elevated-v3\out\** | D: has 143 GB free |
| D14 | **Preview stills → D:\elevated-v3\previews\** | Keeps outputs organized |
| D15 | **Scripts → D:\elevated-v3\scripts\** | For node helper scripts |

---

## Clip Specs

| # | Decision | Rationale |
|---|----------|-----------|
| D16 | **All source clips must be 1080×1920** | Portrait-first. No landscape clips allowed without portrait crop. |
| D17 | **Squad lineup re-cut from aftermovie** | Original supplied clip was landscape 1080×608. Best source: aftermovie at 83–87s, crop: `crop=1920:880:0:100,crop=495:880:660:0,scale=1080:1920:flags=lanczos` |
| D18 | **Bermuda map replaced with 1080×1080 crop** | Original map-bermuda-sq.png was only 454×454 — too small for 1080p. |

---

## Visual Style

| # | Decision | Rationale |
|---|----------|-----------|
| D19 | **Reel 2: Dynamic color palette (not fixed brand)** | User wants niche, premium, Duker-level look per reel |
| D20 | **Reel 2: Voiceover-driven timeline** | Timeline is built to sync with VO audio, not arbitrary durations |
| D21 | **Graphics style target: Duker-level** | High-value, niche, premium. Not generic. |
| D22 | **CoverV3: Wolf size 740, font 136** | Fixed overlap between wolf art and "CITY QUALIFIER" text |

---

## Collaboration & Git

| # | Decision | Rationale |
|---|----------|-----------|
| D23 | **Public GitHub repo** | peeyushsinghrao/elevated-esports-reel |
| D24 | **Both push to main directly** | Simple 2-person team. Always pull before push. |
| D25 | **Git LFS for all media** | .mp4, .png, .jpg, .wav, .mp3 tracked via LFS |
| D26 | **Skill lives in .agents/skills/elevated-reel/** | Auto-loaded by Antigravity when project folder is active workspace |
| D27 | **AGENTS.md at repo root** | Auto-loaded by Antigravity — enforces rules without user needing to tell AI |
| D28 | **Brain auto-updated at session end + every 30 mins** | Never lose context. Friend always has latest |
| D29 | **Commit format: `session: [NAME] - what was done`** | Easy to track who did what in git log |

---

## Rejected Approaches

| # | Rejected | Why |
|---|----------|-----|
| R1 | Using `node -e` for multi-line scripts | PowerShell quote handling breaks it. Use .js files instead. |
| R2 | Writing temp files to C: | C: is full — Remotion will crash |
| R3 | Running concurrency > 4 | OOM with 1.3 GB free RAM |
| R4 | Using 454×454 bermuda map | Too small for 1080p — pixelated output |
| R5 | Keeping landscape squad-lineup clip | Wrong orientation — 1080×608 is landscape |
| R6 | Locked brand colors for Reel 2 | User wants dynamic per-reel palette |
