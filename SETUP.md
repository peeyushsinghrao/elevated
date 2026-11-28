# 🚀 SETUP GUIDE — Elevated Esports Reel Project
> For collaborators setting up on a new PC. Follow this EXACTLY. Takes ~10 minutes.

---

## Prerequisites — Install These First

### 1. Git
Download and install: https://git-scm.com/download/win  
During install: select "Git from the command line" option.

Verify:
```powershell
git --version
# Expected: git version 2.x.x
```

### 2. Git LFS (Large File Storage — Required for video assets)
```powershell
# After Git is installed:
git lfs install
```
Verify:
```powershell
git lfs version
# Expected: git-lfs/3.x.x
```

### 3. Node.js (v18 LTS or later)
Download: https://nodejs.org/en/download  
Choose: LTS version → Windows Installer (.msi)

Verify:
```powershell
node --version
# Expected: v18.x.x or higher
npm --version
# Expected: 9.x.x or higher
```

### 4. ffmpeg
```powershell
winget install ffmpeg
```
OR download from: https://ffmpeg.org/download.html → Windows builds by BtbN

Verify:
```powershell
ffmpeg -version
# Expected: ffmpeg version 6.x or 7.x
```

---

## Clone the Project

```powershell
# Clone to D: drive (recommended — C: may be low on space)
git clone https://github.com/peeyushsinghrao/elevated-esports-reel.git D:\elevated-v3

cd D:\elevated-v3
```

> ⚠️ **IMPORTANT:** Git LFS will automatically download large video/image files during clone. This may take a few minutes depending on your internet speed.

---

## Install Node Dependencies

```powershell
cd D:\elevated-v3\app
npm install
```

This installs Remotion, React, TypeScript and all other packages.  
Expected: ~2-5 minutes. You may see some deprecation warnings — ignore them.

---

## Create Temp Directory

```powershell
mkdir D:\tmp-remotion -Force
```

> ⚠️ This is CRITICAL. The render temp must go to D:, not C: (C: may be nearly full).

---

## Verify Everything Works

```powershell
# 1. Type check
cd D:\elevated-v3\app
.\node_modules\.bin\tsc --noEmit --skipLibCheck
# Expected: no output (means no errors)

# 2. Launch Remotion Studio
.\node_modules\.bin\remotion.cmd studio
# Expected: Browser opens at http://localhost:3000
# You should see the composition list in the left panel
```

---

## Read the Brain

Before doing ANYTHING else, read these files:

1. `.brain/SESSION.md` — What's been done, what's next
2. `.brain/DECISIONS.md` — Every important decision made (don't repeat work)
3. `.brain/WORKAROUNDS.md` — Known issues and fixes (save hours of debugging)
4. `.brain/ASSETS.md` — What files exist and where

---

## Tell Antigravity You're Ready

Open Antigravity, set `D:\elevated-v3` as your workspace, then say:

> **"I've set up the elevated-esports-reel project. Pull the brain and catch me up on where we are."**

Antigravity will:
1. `git pull` to get latest
2. Read the `.brain/` folder
3. Tell you exactly what's been done and what's next
4. Feel like a continuation of the original session

---

## Daily Workflow (Every Session)

```powershell
# START OF SESSION:
cd D:\elevated-v3
git pull origin main
# Then tell Antigravity: "start work, catch me up"

# END OF SESSION:
# Antigravity will auto-update .brain/ and push
# Or manually: git add . && git commit -m "session: [YOUR_NAME] - [what you did]" && git push
```

---

## Need Help?

- Check `.brain/WORKAROUNDS.md` for known issues
- Check `.brain/SKILLS.md` for available commands
- Ask Antigravity: "read the brain and help me with [task]"

---

## Collaborators

| Name | GitHub | Role |
|------|--------|------|
| Peeyush | peeyushsinghrao | Main owner |
| You | (your username) | Collaborator |
