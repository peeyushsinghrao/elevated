# 🧠 FRIEND ONBOARDING — Elevated Esports Reel Project
> This file tells you EXACTLY what to paste into your Antigravity to get fully set up.
> One message. AI does everything.

---

## ⚡ Step 0 — Before You Paste Anything

Install these on your PC first (takes ~5 min):

1. **Git** → https://git-scm.com/download/win  
2. **Node.js LTS** → https://nodejs.org  
3. **ffmpeg** → open PowerShell as Admin, run: `winget install ffmpeg`

Then open **PowerShell** and run:
```powershell
git clone https://github.com/peeyushsinghrao/elevated.git D:\elevated-v3
```

Wait for clone to finish. Then open **Antigravity**, set workspace to `D:\elevated-v3`, and paste the message below.

---

## 🚀 THE MAGIC PROMPT — Paste This Into Your Antigravity

> Copy EVERYTHING between the lines and paste it in one message.

---

```
I am joining an active Remotion video production project called "Elevated Esports Reel" as a collaborator.

The repo is already cloned at D:\elevated-v3

Your job right now is to do a COMPLETE ONBOARDING in this order:

═══════════════════════════════════════
PHASE 1: ENVIRONMENT SETUP
═══════════════════════════════════════

1. Verify all required tools are installed:
   - git --version (needs 2.x+)
   - node --version (needs 18+)
   - npm --version
   - ffmpeg -version
   
   If anything is missing, tell me exactly what to install and wait for me to install it before continuing.

2. Create the temp directory:
   mkdir D:\tmp-remotion -Force

3. Install npm dependencies:
   cd D:\elevated-v3\app && npm install

4. Verify TypeScript compiles clean:
   cd D:\elevated-v3\app && .\node_modules\.bin\tsc --noEmit --skipLibCheck
   
   Report any errors. If there are errors, explain them.

5. Verify git remote is correct:
   cd D:\elevated-v3 && git remote -v && git log --oneline -5

═══════════════════════════════════════
PHASE 2: READ AND UNDERSTAND THE BRAIN
═══════════════════════════════════════

Read ALL of these files completely. Do not summarize yet, just read:

- D:\elevated-v3\.brain\SESSION.md
- D:\elevated-v3\.brain\DECISIONS.md
- D:\elevated-v3\.brain\WORKAROUNDS.md
- D:\elevated-v3\.brain\ASSETS.md
- D:\elevated-v3\.brain\SKILLS.md
- D:\elevated-v3\AGENTS.md
- D:\elevated-v3\COLLAB.md
- D:\elevated-v3\.agents\skills\elevated-reel\SKILL.md

═══════════════════════════════════════
PHASE 3: READ AND UNDERSTAND THE CODE
═══════════════════════════════════════

Read ALL of these source files:

- D:\elevated-v3\app\src\Root.tsx  (what compositions exist)
- D:\elevated-v3\app\src\ElevatedReelV4.tsx  (main V4 composition)
- D:\elevated-v3\app\src\stills\CoverV3.tsx  (cover still)
- D:\elevated-v3\app\src\data\timelineV4.ts  (V4 timeline data)
- D:\elevated-v3\app\src\scenes\ActsV4.tsx  (V4 scene components)
- D:\elevated-v3\app\src\theme\brand.ts  (brand tokens)
- D:\elevated-v3\app\package.json  (project dependencies + version)
- D:\elevated-v3\app\remotion.config.ts  (Remotion configuration)

Also run this to see ALL files in the project:
dir D:\elevated-v3\app\public\clips\ 
dir D:\elevated-v3\app\public\cutouts\
dir D:\elevated-v3\app\public\audio\

═══════════════════════════════════════
PHASE 4: VERIFY YOUR UNDERSTANDING
═══════════════════════════════════════

After reading everything, give me a FULL BRIEFING in this exact format:

---
✅ ENVIRONMENT STATUS
- Node: [version]
- npm: [version]  
- Git: [version]
- ffmpeg: [version]
- npm install: [done/errors]
- TypeScript: [clean/errors]

🎬 PROJECT STATUS
- What reels exist: [list all compositions from Root.tsx]
- What clips are on disk: [list from public/clips/]
- What cutouts are on disk: [count from public/cutouts/]
- Audio files: [list from public/audio/]

🧠 BRAIN STATUS  
- What was last worked on: [from SESSION.md]
- What's the current active task: [from SESSION.md]
- What decisions have been made: [top 5 most important from DECISIONS.md]
- Critical workarounds I must never forget: [top 3 from WORKAROUNDS.md]

🚨 OPEN QUESTIONS
- List every question you have about the project, the code, or the workflow
- If you have no questions, say: "No questions — I'm fully caught up and ready"

🎯 WHAT I'M READY TO DO
- State exactly what the next task is based on SESSION.md
- State what you need from me to start
---

═══════════════════════════════════════
PHASE 5: INTERVIEW ME
═══════════════════════════════════════

After the briefing, ask me every question you have. 

Ask them one at a time. For each question, give your recommended answer based on what you read in the brain files.

Do not start any work until:
1. All questions are answered
2. I say "you're good to go" or "start work"

I want you to feel like you were IN the original sessions. You should know this project as well as Peeyush's Antigravity does.
```

---

## ✅ After Setup — Your Daily Workflow

**Every session start:**
```powershell
cd D:\elevated-v3
git pull origin main
```
Then tell Antigravity: `"pull brain and catch me up"`

**Every session end:**  
Antigravity auto-syncs the brain and pushes. If it doesn't, say: `"sync brain and push"`

**Before touching a shared file:**  
WhatsApp Peeyush first: *"yo I'm editing [filename]"*

---

## 📁 Important Paths On Your PC

| What | Path |
|------|------|
| Project root | `D:\elevated-v3\` |
| Remotion app | `D:\elevated-v3\app\` |
| Clips | `D:\elevated-v3\app\public\clips\` |
| Cutouts | `D:\elevated-v3\app\public\cutouts\` |
| Audio | `D:\elevated-v3\app\public\audio\` |
| Renders out | `D:\elevated-v3\out\` |
| Temp (render) | `D:\tmp-remotion\` |
| Brain | `D:\elevated-v3\.brain\` |

---

## ⚠️ Most Important Rules (Memorize These)

1. **ALWAYS** `git pull` before starting work
2. **NEVER** write temp files to C: (C: might be full) — always use `D:\tmp-remotion`
3. **ALWAYS** type-check before bundling: `tsc --noEmit --skipLibCheck`
4. **NEVER** use `node -e` for multi-line JS — write `.js` files instead
5. **Max concurrency: 3** during render (RAM limit)
6. **Commit format:** `session: [your-name] - what you did`
