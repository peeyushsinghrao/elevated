# 🤝 COLLABORATION GUIDE — Elevated Esports Reel Project
> Rules for working together without conflicts. Read once. Follow always.

---

## Team

| Name | GitHub | Antigravity Session | Owns |
|------|--------|---------------------|------|
| Peeyush | peeyushsinghrao | ffaf60f4-4be9-4654-ae66-b764a71c0eeb | Project setup, V4, Reel 2 structure |
| Friend | (add GitHub here) | (new session on friend's PC) | To be assigned |

---

## The Golden Rules

### Rule 1: ALWAYS Pull Before Starting
```powershell
cd D:\elevated-v3
git pull origin main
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
session: friend - added glitch transitions, fixed clip timing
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

### Peeyush (peeyushsinghrao) owns:
- `app/src/Root.tsx` — composition registry
- `app/src/ElevatedReelV4.tsx`
- `.brain/` — brain documents (auto-managed)
- `AGENTS.md`
- `SETUP.md`, `COLLAB.md`

### Friend owns:
- (to be assigned based on what they work on)
- Suggested: specific scene/act files, specific asset cutouts

### Shared (coordinate before editing):
- `app/src/Root.tsx` (always WhatsApp first)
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
cd D:\elevated-v3\app
npm install  # reinstall deps in case package.json changed
.\node_modules\.bin\tsc --noEmit --skipLibCheck  # check for TS errors
```

---

## Git LFS — Large Files

All video and image assets are tracked via Git LFS:
- `.mp4`, `.mov`, `.webm` — video clips
- `.png`, `.jpg`, `.jpeg` — cutouts and images
- `.wav`, `.mp3`, `.m4a` — audio files

**You don't need to do anything special** — LFS handles it automatically once installed (`git lfs install`).

If a large file isn't downloading:
```powershell
git lfs pull
```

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
🔗 https://github.com/peeyushsinghrao/elevated-esports-reel
