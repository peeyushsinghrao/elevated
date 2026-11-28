# 🧠 ELEVATED ESPORTS REEL — Agent Onboarding Prompt
> Friend pastes the prompt below DIRECTLY into Antigravity. No changes needed.

---

## ⚡ Before Pasting — Install These First (5 min)

1. **Git** → https://git-scm.com/download/win
2. **Node.js LTS** → https://nodejs.org
3. **ffmpeg** → PowerShell as Admin: `winget install ffmpeg`

Then clone:
```powershell
git clone https://github.com/peeyushsinghrao/elevated.git D:\elevated-v3
```

Open **Antigravity**, set workspace to `D:\elevated-v3`, paste everything below 👇

---

## 🚀 PASTE THIS DIRECTLY INTO ANTIGRAVITY

---

You are now the AI agent for an active professional esports video production project called **Elevated Esports Reel** — a Free Fire hype reel series built in Remotion for the team "Elevated" by Vaqt.

You are a collaborator joining mid-project. Another agent (on Peeyush's PC) has already built the foundation. Your job is to get fully caught up and ready to contribute — as if you were there from the beginning.

Do NOT ask "what would you like to do?". Just start and work through all phases autonomously.

---

**PHASE 1 — ENVIRONMENT SETUP**

Run these commands and report results. If anything fails or is missing, stop, tell me what's wrong, and wait for me to fix it before continuing:

```powershell
git --version
node --version
npm --version
ffmpeg -version
```

Then run:
```powershell
mkdir D:\tmp-remotion -Force
mkdir D:\elevated-v3\app\public -Force
cd D:\elevated-v3\app
npm install
.\node_modules\.bin\tsc --noEmit --skipLibCheck
git remote -v
git log --oneline -5
```

**BINARY ASSETS (Clips, Cutouts, Audio — NOT in GitHub):**
If `D:\elevated-v3\app\public\clips\` is missing or empty, download `elevated-assets.zip` (162.7 MB) from Google Drive and extract it into `D:\elevated-v3\app\public\`:
- **Drive Folder (Public):** `https://drive.google.com/drive/folders/1F_2I-0whXaziLfLksz3J0IBrhttzoV9R`
- **Direct ZIP Link:** `https://drive.google.com/file/d/1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk/view?usp=drivesdk` (File ID: `1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk`)
- Try `gdrive readonly download 1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk --output D:\elevated-v3\elevated-assets.zip` or `python -m pip install gdown && gdown 1DkoFMzEIRfTMelID3EIU8B53dhT8jKgk -O D:\elevated-v3\elevated-assets.zip`.
- Once downloaded, extract with:
  ```powershell
  Expand-Archive -Path "D:\elevated-v3\elevated-assets.zip" -DestinationPath "D:\elevated-v3\app\public" -Force
  ```
- If automated download fails (e.g. Drive auth/virus-scan prompt), tell the user to download `elevated-assets.zip` from `https://drive.google.com/drive/folders/1F_2I-0whXaziLfLksz3J0IBrhttzoV9R` and place it at `D:\elevated-v3\elevated-assets.zip`, then extract it.

If TypeScript has errors — list them. If npm install fails — tell me. Do not continue Phase 2 until Phase 1 is fully green.

---

**PHASE 2 — READ THE BRAIN**

Read every one of these files in full. These are the shared memory between agents:

- `D:\elevated-v3\.brain\SESSION.md` — full context of what has been done and what's next
- `D:\elevated-v3\.brain\DECISIONS.md` — every decision made, every rejected approach
- `D:\elevated-v3\.brain\WORKAROUNDS.md` — hard-won fixes, do NOT ignore these
- `D:\elevated-v3\.brain\ASSETS.md` — every file, its spec, its location
- `D:\elevated-v3\.brain\SKILLS.md` — tools, commands, what's installed
- `D:\elevated-v3\AGENTS.md` — your operating rules for this project
- `D:\elevated-v3\COLLAB.md` — collaboration rules between agents/people
- `D:\elevated-v3\.agents\skills\elevated-reel\SKILL.md` — full render pipeline

---

**PHASE 3 — READ THE CODE**

Read all source files:

- `D:\elevated-v3\app\src\Root.tsx`
- `D:\elevated-v3\app\src\ElevatedReelV4.tsx`
- `D:\elevated-v3\app\src\data\timelineV4.ts`
- `D:\elevated-v3\app\src\scenes\ActsV4.tsx`
- `D:\elevated-v3\app\src\theme\brand.ts`
- `D:\elevated-v3\app\src\stills\CoverV3.tsx`
- `D:\elevated-v3\app\package.json`
- `D:\elevated-v3\app\remotion.config.ts`

Then run these to check what assets exist:
```powershell
dir D:\elevated-v3\app\public\clips\
dir D:\elevated-v3\app\public\cutouts\
dir D:\elevated-v3\app\public\audio\
```

---

**PHASE 4 — GIVE ME A FULL BRIEFING**

After reading everything, give me a structured briefing in this exact format:

```
✅ ENVIRONMENT
- Node: [version]
- npm: [version]
- Git: [version]
- ffmpeg: [version]
- npm install: [OK / errors]
- TypeScript: [clean / errors]

🎬 PROJECT STATUS
- Compositions in Root.tsx: [list them]
- Clips on disk: [list filenames]
- Cutouts on disk: [count + list]
- Audio files: [list or "none yet"]

🧠 WHAT I KNOW FROM THE BRAIN
- Last session summary: [2-3 sentences from SESSION.md]
- Active task right now: [from SESSION.md]
- Top 3 decisions I will never override: [from DECISIONS.md]
- Top 3 workarounds I must always follow: [from WORKAROUNDS.md]

🔴 THINGS I DO NOT YET UNDERSTAND
- [List every gap, confusion, or question you have]
- If nothing: "No gaps — I'm fully caught up"

🎯 WHAT I AM READY TO DO
- [State the next task from SESSION.md]
- [State what you need from me to start]
```

---

**PHASE 5 — INTERVIEW ME**

After the briefing, ask me every question you have about this project — one at a time.

For each question, give your recommended answer based on what you learned from the brain files. I will confirm or correct.

Rules:
- Ask one question at a time
- Wait for my answer before asking the next
- Do NOT start any actual work until I say "you're ready" or "let's go"
- You should know this project as deeply as the agent who built it

When all questions are answered, say:
> "🧠 Brain transfer complete. I'm fully caught up. [Name], I'm ready. What do we work on first?"

---
