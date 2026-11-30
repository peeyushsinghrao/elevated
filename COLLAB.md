# 🤝 COLLABORATION GUIDE — Elevated Esports Reel Project
> Rules for working together without conflicts. Read once. Follow always.

---

## Team

| Name | GitHub | Machine Root | Antigravity Session | Owns |
|------|--------|--------------|---------------------|------|
| Peeyush | `peeyushsinghrao` | `D:\elevated-v3` | `ffaf60f4-4be9-4654-ae66-b764a71c0eeb` | Project setup, V4, Reel 2 direction, `D:\` workstation |
| Amrish / Samay | `samaysharma29` (`samaysharma29@users.noreply.github.com`) | `C:\project\elevated-v3` | Onboarded 2026-11-28 | V4 render QA, Reel 2 (`ElevatedReelV5.tsx`, `ActsV5.tsx`, `timelineV5.ts`), preview scripts, `C:\` workstation |

---

## Machine Path & Tool Mapping (`D:\` vs `C:\`)

> **Rule:** Never overwrite Peeyush's `D:\` commands or break `D:\` assumptions. Both workstations share this repo via `.brain/` and `COLLAB.md`.

| Resource | Peeyush (`D:\` PC) | Amrish / Samay (`C:\` PC — no `D:` drive) |
|----------|--------------------|-------------------------------------------|
| Repo Root | `D:\elevated-v3\` | `C:\project\elevated-v3\` |
| Remotion App | `D:\elevated-v3\app\` | `C:\project\elevated-v3\app\` |
| Temp Dir (`TEMP`/`TMP`/`TMPDIR`) | `D:\tmp-remotion` | `C:\tmp-remotion` |
| Outputs / Renders | `D:\elevated-v3\out\` | `C:\project\elevated-v3\out\` |
| Preview Stills | `D:\elevated-v3\previews\` | `C:\project\elevated-v3\previews\` |
| Helper Scripts | `D:\elevated-v3\scripts\` | `C:\project\elevated-v3\scripts\` |
| RAM & Concurrency | `~1.3 GB` free → `--concurrency=3` max | **`0.48–0.71 GB` free** → `--concurrency=2` (fallback `1`) |
| Rust Video Cache Flag | Optional | **Required:** `--offthreadvideo-cache-size-in-bytes=536870912` (prevents 4MB cache eviction on `clip-clutch-vertical.mp4`) |
| Git Binary | `git` (PATH) | `C:\Users\Amrish Sharma\PortableGit\cmd\git.exe` (`2.47.1.windows.2`) |
| ffmpeg / ffprobe | `ffmpeg` (PATH) | `C:\Users\Amrish Sharma\ffmpeg\ffmpeg.exe` (`9.1`) |
| Node / npm | Node 18+ LTS | `C:\Program Files\nodejs\node.exe` (`v24.13.1`) / `npm` (`11.8.0`) |

### Amrish / Samay (`C:\`) PowerShell Environment Setup
```powershell
$env:PATH = "C:\Users\Amrish Sharma\ffmpeg;C:\Users\Amrish Sharma\PortableGit\cmd;$env:PATH"
$env:TEMP = "C:\tmp-remotion"; $env:TMP = "C:\tmp-remotion"; $env:TMPDIR = "C:\tmp-remotion"
mkdir C:\tmp-remotion -Force
```

---

## The Golden Rules

### Rule 1: ALWAYS Pull Before Starting
```powershell
# Peeyush (D:\):
cd D:\elevated-v3
git pull origin main

# Amrish / Samay (C:\):
& "C:\Users\Amrish Sharma\PortableGit\cmd\git.exe" -C "C:\project\elevated-v3" pull origin main
```
No exceptions. If you don't pull first, you'll get conflicts.

### Rule 2: ALWAYS Pull Before Pushing
```powershell
git pull origin main    # get latest
git add .
git commit -m "session: [YOUR_NAME] - [what you did]"
git push origin main
```

### Rule 3: Message Before Touching Shared Files
If you're about to edit a file the other person might also be editing (like `Root.tsx` or a shared scene file), **WhatsApp/text first**:
> "yo I'm editing Root.tsx right now"

This prevents conflicts.

### Rule 4: Commit Format
```
session: [NAME] - what was done

Examples:
session: peeyushsinghrao - built act 1-3 for reel 2, added VO sync
session: SAMAY - built ElevatedReelV5, rendered V4 & V5, updated shared brain
```

### Rule 5: Brain Sync at End of Every Session
Antigravity auto-does this, but verify it happened:
```powershell
git log --oneline -3
# Should show a recent "brain sync" commit
```

---

## File Ownership

> To avoid conflicts, each person "owns" certain files. Only the owner edits that file unless coordinated.

### Peeyush (`peeyushsinghrao`) owns:
- `app/src/Root.tsx` — composition registry (shared; coordinate before editing)
- `app/src/ElevatedReelV4.tsx`, `app/src/scenes/ActsV4.tsx`, `app/src/data/timelineV4.ts`
- `AGENTS.md`, `SETUP.md`, `ONBOARDING.md`

### Amrish / Samay (`samaysharma29`) owns:
- `app/src/ElevatedReelV5.tsx`, `app/src/scenes/ActsV5.tsx`, `app/src/data/timelineV5.ts`
- `scripts/preview_v4.js`, `scripts/preview_v5.js`
- `C:\` machine overrides in `.brain/` and `COLLAB.md` (preserving `D:\` sections)

### Shared (coordinate before editing):
- `app/src/Root.tsx` (always WhatsApp first)
- `.brain/*.md`, `COLLAB.md`, `.gitignore`
- Any file both are actively developing

---

## How the Antigravity Brain Sync Works

```
PEEYUSH'S SESSION                     FRIEND'S SESSION
─────────────────                     ────────────────
Works on Reel 2                       
Agent updates .brain/SESSION.md       
git push → GitHub                     
                                      git pull ← GitHub
                                      Agent reads .brain/SESSION.md
                                      "I'm caught up. Peeyush built acts 1-3.
                                       We need acts 4-6 next."
                                      Works on acts 4-6
                                      Agent updates .brain/SESSION.md
                                      git push → GitHub
Peeyush git pull ← GitHub            
Agent reads brain, sees progress      
Continues from where friend left off  
```

This is the async "shared brain" loop. Both AIs always know what the other did.

---

## Conflict Resolution

### If you get a git merge conflict:
```powershell
git pull origin main
# Git will show conflict markers in files
# Open the conflicted file, resolve manually
# Then:
git add .
git commit -m "resolve: merged conflict in [file]"
git push
```

For `.brain/` conflicts — always keep BOTH versions (merge them, don't delete).

### If Remotion is acting weird after a pull:
```powershell
# Peeyush (D:\):
cd D:\elevated-v3\app
npm install  # reinstall deps in case package.json changed
.\node_modules\.bin\tsc --noEmit --skipLibCheck  # check for TS errors

# Amrish / Samay (C:\):
$env:TEMP="C:\tmp-remotion"; $env:TMP="C:\tmp-remotion"; $env:TMPDIR="C:\tmp-remotion"
cd C:\project\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
# Always render with: --concurrency=2 --offthreadvideo-cache-size-in-bytes=536870912
```

---

## Full Media & Git LFS Sync Workflow

Per user instruction (2026-11-30), **all media assets, renders, carousels, and preview stills are tracked via Git LFS** (`.gitattributes` + `git lfs install`):
- `out/` — rendered reels (`elevated-reel-v4*.mp4`, `elevated-reel-v5*.mp4`), `cover-v5.png`, and `out/carousels/v5/slide-1..5.png` (Git LFS)
- `app/public/` — source clips (`.mp4`), cutouts (`.png`), audio (`.wav`, `.mp3`) (Git LFS)
- `previews/` — local preview PNG stills (`previews/v4/`, `previews/v5/`) (Git LFS)
- `app/build/`, `node_modules/`, `C:/tmp-remotion/`, `D:/tmp-remotion/`, and `*.zip` remain ignored in `.gitignore`.

Before pulling on a fresh machine, run `git lfs install` once so all large videos, audio masters, and PNG decks download automatically (with `elevated-assets.zip` on Google Drive kept as backup).

---

## Daily Session Checklist

**START:**
- [ ] `git pull origin main`
- [ ] Read `.brain/SESSION.md` (or ask Antigravity to catch you up)
- [ ] Check what files you're about to edit — WhatsApp partner if shared

**DURING:**
- [ ] Commit regularly (every meaningful chunk of work)
- [ ] Brain auto-syncs every 30 mins

**END:**
- [ ] Let Antigravity run end-of-session brain sync
- [ ] Verify: `git log --oneline -3` shows your commits pushed
- [ ] WhatsApp partner: "done for today, [brief what you did]"

---

## Project Repo
🔗 https://github.com/peeyushsinghrao/elevated
