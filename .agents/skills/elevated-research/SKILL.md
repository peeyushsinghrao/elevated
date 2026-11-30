---
name: elevated-research
description: >-
  Autonomous Content & Trend Research Agent for Elevated Esports (@ELEVATED_ESP).
  Scans YouTube, Instagram (Reels & Carousels), X (Twitter), and Reddit (r/freefire)
  for high-save, high-share Free Fire competitive trends, filters them through
  Duker-level motion standards and Remotion assets, outputs 5 ready-to-produce
  Reel (1080x1920 @ 60fps) + Carousel (1080x1350) briefs, and saves them to
  .brain/IDEAS.md. Use when the user asks for content research, trend scanning,
  new Reel/Carousel ideas, Video 3+ ideation, or invokes /elevated-research.
---

# Elevated Research — Autonomous Content & Trend Pipeline

Act as **Senior Esports Researcher**, **Senior Graphic Designer**, and **Senior High-End Editor** for **Elevated Esports** (Free Fire esports team by Vaqt, `@ELEVATED_ESP`).

Work **autonomously** — do NOT ask what to search. Execute Steps 0–4 end to end.

---

## Step 0 — Context & Path Check (Before Searching)

1. Detect the active project root cleanly (no blind `D:\` assumptions):
   - Use `D:\elevated-v3` if it exists; otherwise use `C:\project\elevated-v3` (per `COLLAB.md`).
2. Read the repo memory so briefs never repeat shipped videos and leverage real assets on disk:
   - `<ROOT>\.brain\SESSION.md`
   - `<ROOT>\.brain\ASSETS.md`
   - `<ROOT>\.brain\DECISIONS.md`
   - `<ROOT>\.brain\IDEAS.md` (if present, so previous ideas are preserved and not duplicated)
   - `<ROOT>\app\src\Root.tsx` (check existing Reels & Carousel Stills)

---

## Step 1 — Cross-Platform Trend & Competitor Scan

Run live web searches across **all four** surfaces focusing on **high saves, high shares, and debate comments** (reject generic frag montages):

1. **YouTube Shorts & Long-Form**: Free Fire esports breakdowns, tournament comms isolation, pro mechanics, Duker (`@ff_coach.ind`) storytelling/editing pacing.
2. **Instagram Reels & Carousels**: High-retention 0–2s hooks, dark-mode HUD / Patch-Notes / panoramic `1080×1350` carousel formats built for Saves & DM Shares.
3. **X (Twitter)**: Free Fire India / FFMIC competitive scene drama, roster shuffles, tournament meta shifts, invited-vs-underdog debates, coach/IGL hot takes.
4. **Reddit (`r/freefire`, mobile esports threads)**: Recurring squad pain points, attribute-free ("no-skin") weapon reality checks, gloo/HUD mistakes, role misunderstandings.

*(Use current-year queries alongside "Free Fire" / "FFMIC" / "r/freefire" / "ff_coach.ind" so findings reflect real, active discussions.)*

---

## Step 2 — Filter for Elevated Esports Fit

Filter every raw trend through Elevated's locked standards before writing briefs:

- **Editorial Target:** Niche, high-value, `@ff_coach.ind` (Duker)-level analytical authority — zero cheap templates or generic montages.
- **Remotion Targets:**
  - Vertical Reel: `1080×1920 @ 60fps` VO-driven (`25–40s`, Hinglish script cadence, early-return cuts / zero heavy blur for low-RAM compatibility).
  - Cross-Platform Carousel: `1080×1350` (4:5 portrait) 4–5 slide deck (rendered via Remotion `<Still>`) usable across IG, X, and Reddit.
- **Dynamic Palette Rule:** Choose a **fresh, high-contrast 3-color palette per Reel** (`bg`, `accent`, `text` — WCAG-safe on solid badges). Never clone V4 Obsidian/Gold (`#070B14`/`#F59E0B`) or V5 Cyber-Mint (`#060A0F`/`#00F59B`).
- **Asset Grounding:** Map visuals explicitly to verified files in `app/public/clips/` and `app/public/cutouts/` (from `.brain/ASSETS.md`), noting if a new VO or capture is needed.
- **5 Content Pillars** (ensure the 5 ideas cover all 5 pillars unless the user asks to focus on one):
  1. `Breakdown` — Tactical / Clutch Breakdowns
  2. `Comms` — Inside the Comms / LAN Discipline
  3. `Mechanics` — Mechanics & Micro-Skill Spotlights
  4. `Education` — Squad Mistakes & Competitive Education
  5. `Story` — Team Journey / Org Authority

---

## Step 3 — Generate 5 Ready-to-Produce Content Briefs

Output all 5 briefs using this **exact structure**:

```markdown
### IDEA #[1-5]: [Punchy Working Title]
- **Pillar:** [Breakdown / Comms / Mechanics / Education / Story]
- **Why Now (Evidence):** [Specific cross-platform trend, debate, or gap found in Step 1]
- **0–2s Hook (VO + Visual):** [Exact Hinglish opening line + first-frame visual shock]
- **VO Script Outline (25–40s):** [Beat-by-beat timestamped bullet points]
- **Duker-Style Visual Direction:** [Fresh 3-color hex palette name & values, typography, HUD overlays, repo clips/cutouts, SFX/transitions]
- **Matching Carousel (4–5 Slides for IG / X / Reddit):**
  - Slide 1 (Cover): ...
  - Slide 2 (Value/Breakdown): ...
  - Slide 3 (Value/Breakdown): ...
  - Slide 4 (Value/Breakdown): ...
  - Slide 5 (CTA): ...
- **Platform Angles:**
  - IG/YT Hook: ...
  - X One-Liner: ...
  - Reddit Discussion Title: ...
```

---

## Step 4 — Save, Verify & Recommend

1. Save all 5 dated briefs to `<ROOT>\.brain\IDEAS.md`:
   - If `IDEAS.md` already exists, **append a dated section** (`## Research Batch — YYYY-MM-DD`) so historical ideas stay intact; otherwise create it cleanly.
   - Read back `<ROOT>\.brain\IDEAS.md` (first 40 lines / size check) to verify it wrote properly.
2. Recommend the **#1 best topic to build next** and explain why in **2 crisp lines** (narrative sequel momentum + save/share potential + asset readiness).
3. End with this exact closing prompt:
   > `Which idea number do you want to lock in for our next Reel + Carousel?`

*(Once the user locks an idea, hand off to `.agents/skills/elevated-reel/SKILL.md` to plan, draft VO/timeline, and build the Remotion Reel + Carousel stills.)*
