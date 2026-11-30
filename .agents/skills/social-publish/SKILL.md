---
name: social-publish
description: >-
  On-demand multi-platform social publishing pipeline for Elevated Esports
  (@ELEVATED_ESP). Triggered when the user says "post on our social", asks to
  publish a reel and carousels, or invokes /social-publish. Ensures the latest
  Reel MP4, cover, and 1080x1350 Remotion carousel PNGs exist, drafts tailored
  captions for Instagram, YouTube Shorts, X (Twitter), and Reddit, asks for
  explicit user approval on all copy and destinations before any write action,
  and dispatches via Zapier MCP (plus Buffer / Google Drive staging when enabled).
---

# Elevated Social Publish — Multi-Platform Dispatch Pipeline

Run this workflow whenever the user says **"post on our social"**, asks to publish a finished reel + carousels, or invokes `/social-publish`.

---

## Step 1 — Detect Project Root & Gather Media Assets

1. Resolve root cleanly:
   - `D:\elevated-v3` if present; otherwise `C:\project\elevated-v3`.
2. Locate the latest ready-to-publish assets (defaulting to highest reel version, e.g. `v5` or `v6`):
   - **Reel / Short Video (9:16 faststart MP4):** `<ROOT>\out\elevated-reel-v<N>-web.mp4`
   - **Cover Still (9:16):** `<ROOT>\out\cover-v<N>.png`
   - **Carousel Deck (1080×1350 4:5 PNGs):** `<ROOT>\out\carousels\v<N>\slide-1.png` … `slide-5.png`
3. If the Reel web MP4 or Carousel PNGs are missing:
   - Check `<ROOT>\app\src\Root.tsx` for the matching `ElevatedReelV<N>`, `ReelCover02V<N>`, and `Carousel02Slide1..5` `<Still>` compositions.
   - Render missing Carousel PNGs first via `render_carousel_v<N>.js` (`remotion bundle` after `tsc --noEmit --skipLibCheck`, with `TEMP`/`TMP`/`TMPDIR` pointed at `<DRIVE>:\tmp-remotion`).
4. Read the matching timeline (`app/src/data/timelineV<N>.ts`) and `.brain/IDEAS.md` (if derived from a brief) so captions match the exact Hinglish VO script and CTA links (`@ELEVATED_ESP`, `discord.gg/qQW58cQH5`).

---

## Step 2 — Check Connected Publishing Integrations

1. Inspect Zapier MCP actions (`inspect_zapier_actions`) and connections (`list_zapier_connections`) without guessing credentials.
2. Verify which apps are enabled & authenticated:
   - **Instagram for Business** (`InstagramBusinessCLIAPI` — requires IG Business/Creator linked to a Facebook Page + public HTTPS media URLs).
   - **YouTube** (`YouTubeV4CLIAPI` — `upload_video` supports Shorts for <=3 min vertical 9:16 + `#Shorts` metadata).
   - **Reddit** (`RedditCLIAPI` — `create_post` to target gaming/esports subreddits; respect each subreddit's self-promotion & flair rules).
   - **X (Twitter) & Multi-Image Carousels:** Zapier removed its direct X app; check whether **Buffer** (`BufferCLIAPI`), **bundle.social** (`App248234CLIAPI`), or **SocialPilot** is connected for X + multi-image IG carousels.
   - **Media Hosting / Public URLs (Required for IG API):** Check whether **Google Drive** (`GoogleDriveCLIAPI`) or a public HTTPS bucket/CDN is connected for staging local PNGs/MP4s into public HTTPS URLs (`InstagramBusinessCLIAPI` cannot read `C:\` local file paths directly).
3. If any target platform is not authenticated yet, surface its `auth_url` from Zapier MCP (never ask the user to paste passwords/tokens in chat) and still prepare the **Manual Ready-to-Post Copy Pack** for that platform.

---

## Step 3 — Draft Platform-Native Captions & Ask User Approval (MANDATORY GATE)

**Never execute any Zapier write / social post without explicit user confirmation in chat.**

Present one concise, organized approval block containing the exact media files + tailored copy per platform, and ask the user what to edit or confirm:

1. **Instagram Reel + Instagram Carousel (5 Slides):**
   - Hook first line (visible above fold)
   - Concise Hinglish/English value summary + CTA (`Comment [ROLE/KEYWORD]` + `Link in bio: discord.gg/qQW58cQH5`)
   - Focused niche hashtags (`#FreeFireIndia #FFMIC #FreeFireEsports #ElevatedEsports #FreeFireTips`)
2. **YouTube Shorts:**
   - SEO Title (`<= 100` chars, include `#Shorts`)
   - Description (1–2 value lines + Discord CTA + keywords)
   - Privacy setting (`public` / `unlisted` / `scheduled` — ask before assuming `public`)
3. **X (Twitter) Post / Carousel Post:**
   - Crisp `<= 280` char punchy hook / hot take + attach `slide-1..4.png` (X supports up to 4 images per post) or `elevated-reel-v<N>-web.mp4`
4. **Reddit Post:**
   - Target Subreddit (e.g., `r/freefire` — always confirm subreddit & flair with user!)
   - Non-promotional value-first Title + concise discussion body matching `slide-1..5.png`

Ask the user clearly:
> *"Review these captions, target accounts/subreddits, and YouTube visibility (`public` vs `unlisted`). Reply with any edits or confirm `Post it` to publish."*

---

## Step 4 — Execute Approved Writes & Report Links

1. Only after explicit user confirmation (`"yes"`, `"post it"`, or approved edits):
   - Stage files to public HTTPS URLs if needed for Instagram.
   - Call `inspect_zapier_actions` with the exact `tool_name` and `params` (resolving dynamic enums like YouTube `category_id` or Reddit `flair_id` first!).
   - Execute `execute_zapier_write_action` per approved destination.
2. Never re-run a write silently after parameter edits without re-confirming.
3. Return every published post URL / confirmation ID clearly — plus a clean copy-paste pack for any platform left manual (e.g. if X bridge wasn't signed in yet).
