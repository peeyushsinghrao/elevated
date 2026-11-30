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
| D7 | **Concurrency: 2–3 (`--concurrency=2` on `0.48–0.71 GB` free RAM)** | Peeyush PC (`~1.3 GB` free) uses `2–3`; Amrish/Samay PC (`0.48–0.71 GB` free) MUST use `--concurrency=2` (fallback `1`) to prevent OOM crashes |
| D8 | **Preset: medium** | Balanced encode speed vs file size |
| D9 | **Always remux with -movflags +faststart** | Required for web playback and social media fast-start |
| D10 | **Image format: png (not jpeg)** | No quality loss during frame rendering |
| D30 | **Pass `--offthreadvideo-cache-size-in-bytes=536870912` on low-RAM renders** | Prevents Remotion's Rust compositor from shrinking `max cache on thread` to `4MB` (<1 `1080x1920` RGBA frame ~`6MB`) and failing with `No frame found at position ...` |

---

## Storage & Paths

| # | Decision | Rationale |
|---|----------|-----------|
| D11 | **ALL temp files → `D:\tmp-remotion` (Peeyush) / `C:\tmp-remotion` (Amrish)** | On Peeyush's PC `C:` is full (`0.13 GB` free); on Amrish's PC there is no `D:` drive so `C:\tmp-remotion` is the dedicated temp dir |
| D12 | **Always set TEMP, TMP, TMPDIR before Remotion** | Remotion respects env vars. Must set all three. |
| D13 | **All renders → `D:\elevated-v3\out\` / `C:\project\elevated-v3\out\`** | Keeps final MP4s organized per machine |
| D14 | **Preview stills → `D:\elevated-v3\previews\` / `C:\project\elevated-v3\previews\`** | Keeps outputs organized (`previews/v4/`, `previews/v5/`, `previews/v4_stills/`) |
| D15 | **Scripts → `D:\elevated-v3\scripts\` / `C:\project\elevated-v3\scripts\`** | For node helper scripts (`preview_v4.js`, `preview_v5.js`) |

---

## Clip Specs

| # | Decision | Rationale |
|---|----------|-----------|
| D16 | **All source clips must be 1080×1920** | Portrait-first. No landscape clips allowed without portrait crop. |
| D17 | **Squad lineup re-cut from aftermovie** | Original supplied clip was landscape 1080×608. Best source: aftermovie at 83–87s, crop: `crop=1920:880:0:100,crop=495:880:660:0,scale=1080:1920:flags=lanczos` |
| D18 | **Bermuda map replaced with 1080×1080 crop** | Original map-bermuda-sq.png was only 454×454 — too small for 1080p. |

---

## Visual Style & Reel 2 (`ElevatedReelV5`) Architecture

| # | Decision | Rationale |
|---|----------|-----------|
| D19 | **Reel 2: Dynamic color palette (not fixed brand)** | User wants niche, premium, Duker-level look per reel |
| D20 | **Reel 2: Voiceover-driven timeline** | Timeline is built to sync with VO audio, not arbitrary durations |
| D21 | **Graphics style target: Duker-level (`@ff_coach.ind`)** | High-value, niche, premium. Benchmarked against 4 IG Reels: `DfRv-5JRzCf`, `DeJwaiaMUhc`, `Df4Vl3-JdPk`, `C-o7BtEPT82` |
| D22 | **CoverV3: Wolf size 740, font 136** | Fixed overlap between wolf art and "CITY QUALIFIER" text |
| D31 | **`V5_PALETTE`: `#060A0F` + `#00F59B` + `#F4F7FA`** | "Tactical Cyber-Mint & Carbon" — zero overlap with V4 gold/crimson. WCAG AAA contrast (`>= 9.54:1`); dark `#060A0F` text ONLY on solid `#00F59B` fills (`13.74:1`) |
| D32 | **Reel 2 Duration & Audio Trim: `36.00s` (`2160f @ 60fps`)** | Active VO speech ends at `33.22s`, leaving `7.46s` (`33.80s–41.26s`) of pure digital silence. Raw VO preserved as `voiceover-v5-raw.mp3` (`41.26s`), active `voiceover-v5.mp3` trimmed to `36.00s`, giving a tight `2.78s` end-card & replay loop |
| D33 | **Reel 2 Baked Master Audio (`master-v5.wav`, `-14.0 LUFS` / `-1.0 dBFS`)** | Single-track PCM WAV mixing trimmed VO + instrumental `bed-cyberpunk.mp3` at `-ss 12.1` (exact `19.20s` kick/bass drop aligned to `6.64s–7.19s` pause) + sidechain ducking + Python-synthesized micro-SFX (zero missing `app/public/sfx/` paths, minimal decode overhead) |
| D34 | **Anti-Clone & Low-RAM Visual Discipline in `ActsV5.tsx`** | Rejected V4/smudged/yellow-ringed cutouts (`vaqt-badge.png`, `suited-wolf-authority.png`, `torn-notes.png`, `chalkboard-clean.png`, `map-kalahari-sq.png`, `ff-duo-chars.png`). Used composite `suit-torso.png` + `wolf-head-circle.png`, early-return cuts (`if (frame < cutEnd) return ...` so max 1 `<OffthreadVideo>` mounts per frame), zero `backdrop-filter: blur()`, and `transform: undefined` on settled kinetic text |

---

## Collaboration & Git

| # | Decision | Rationale |
|---|----------|-----------|
| D23 | **Public GitHub repo** | `peeyushsinghrao/elevated` (previously referenced as `elevated-esports-reel`, updated in commit `2563a39d`) |
| D24 | **Both push to main directly** | Simple 2-person team (`peeyushsinghrao` + `samaysharma29`). Always pull before push. |
| D25 | **Full Git LFS media sync (`app/public/`, `out/`, `previews/`)** | Updated 2026-11-30 per user instruction: all clips, cutouts, audio, rendered MP4s, covers, carousels, and preview PNGs are tracked via Git LFS (`git lfs install`) so cloning gives a 100% turnkey workspace; only `node_modules/`, `app/build/`, temp dirs, and `*.zip` stay ignored |
| D26 | **Skill lives in `.agents/skills/elevated-reel/`** | Auto-loaded by Antigravity when project folder is active workspace |
| D27 | **AGENTS.md at repo root** | Auto-loaded by Antigravity — enforces rules without user needing to tell AI |
| D28 | **Brain auto-updated at session end + every 30 mins** | Never lose context. Collaborator always has latest |
| D29 | **Commit format: `session: [NAME] - what was done`** | Easy to track who did what in git log (`peeyushsinghrao` / `SAMAY`) |
| D35 | **Retire `C:\project\elevated esp\PROJECT_MEMORY.md`** | All unique machine/tool facts migrated into `C:\project\elevated-v3\.brain\` and `COLLAB.md`; legacy duplicate renamed to `PROJECT_MEMORY.RETIRED.md` |

---

## Rejected Approaches

| # | Rejected | Why |
|---|----------|-----|
| R1 | Using `node -e` for multi-line scripts | PowerShell quote handling breaks it. Use .js files instead. |
| R2 | Writing temp files to C: default `%TEMP%` | Peeyush `C:` is full; both machines enforce explicit `tmp-remotion` dir |
| R3 | Running concurrency > 4 (or > 2 on `0.48–0.71 GB` RAM) | OOM mid-render with tight physical RAM |
| R4 | Using 454×454 bermuda map | Too small for 1080p — pixelated output |
| R5 | Keeping landscape squad-lineup clip | Wrong orientation — 1080×608 is landscape |
| R6 | Locked brand colors for Reel 2 | User wants dynamic per-reel palette |
| R7 | Using `master-trap.mp3` for Reel 2 BGM | Introduces English rap vocals at `~12s` that collide directly with Vaqt's Hinglish VO |
| R8 | Using `bed-cyberpunk.mp3` at `-ss 10.5` | Misses the `19.20s` kick/bass drop by `1.70s` (`102f`); `-ss 12.1` locks it onto `6.64s–7.19s` |
| R9 | White `#F4F7FA` text on `#00F59B` accent fill | Only `1.34:1` contrast (WCAG fail); use `#060A0F` dark text on solid `#00F59B` |
| R10 | CSS `backdrop-filter: blur()` or nested `<Sequence>` around `<OffthreadVideo>` | Premounts multiple video decoders & triggers GPU/RAM pressure spikes on `0.48–0.71 GB` free RAM |
