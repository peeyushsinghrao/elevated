# 🧩 PLUGINS, SKILLS & ACCOUNT SETUP REGISTRY
> Complete inventory of installed Antigravity skills, Marketplace plugins, pending OAuth steps, and non-secret setup blueprints so switching PCs or accounts feels seamless.
> Updated: 2026-11-30

---

## 1. Repo-Tracked Project Skills (Auto-Loaded via `.agents/skills/`)

Whenever any PC clones `https://github.com/peeyushsinghrao/elevated.git` and opens the folder in Antigravity, these skills load automatically:

| Skill Name | Path (Relative to Repo Root) | Trigger / Command | Purpose |
|---|---|---|---|
| `elevated-reel` | `.agents/skills/elevated-reel/SKILL.md` | Building/rendering reels | Full Remotion build, preview stills, CRF 13 render, faststart remux pipeline |
| `elevated-research` | `.agents/skills/elevated-research/SKILL.md` | `/elevated-research` or *"find new reel ideas"* | Scans YouTube, IG, X, Reddit -> outputs 5 Duker Reel+Carousel briefs in `.brain/IDEAS.md` |
| `social-publish` | `.agents/skills/social-publish/SKILL.md` | `/social-publish` or *"post on our social"* | Renders/checks MP4 + Carousel PNGs, asks caption approval, dispatches via Zapier MCP |

> **Optional Global Mirror (Samay PC):** `elevated-research` and `social-publish` are also mirrored into `C:\Users\Amrish Sharma\.gemini\config\skills\` so they remain discoverable even when Antigravity starts without an active workspace folder. A new PC can copy `.agents\skills\*` to `%USERPROFILE%\.gemini\config\skills\` anytime.

---

## 2. Installed Antigravity Marketplace Plugins (`~/.gemini/config/plugins/`)

Global Marketplace plugins live outside the Git repo per workstation (`~/.gemini/config/`). When switching to Peeyush's PC or any new machine, install the same plugins from the Antigravity Agent Marketplace:

| Plugin | Marketplace Catalog ID | Installed Version on Samay PC | Status | Purpose |
|---|---|---|---|---|
| **Zapier** | `antigravity-plugins-partners/plugin/zapier` | `1.2.0-agy.8889deaf` | Installed & MCP linked (`accountId=29443327`) | Automates social publishing across IG for Business, YouTube, Reddit (plus optional Buffer / Google Drive) |

### Planned / Recommended Plugins (Optional Upgrade Path)
| Plugin | Marketplace Catalog ID | When to Add |
|---|---|---|
| **n8n** | `antigravity-plugins-partners/plugin/n8n-skills` | If switching off Zapier to a self-hosted/cloud n8n webhook for native multi-image IG Carousel + direct X API calls |
| **Google Drive / Cloud Hosting** | *(Enable `GoogleDriveCLIAPI` inside Zapier MCP, or connect R2/S3)* | Needed so local PNG carousels & MP4s get public HTTPS URLs required by Instagram Graph API |

---

## 3. Zapier MCP Apps Enabled & Current Auth Checklist

During `/zapier-connect` (2026-11-29), the following Zapier MCP apps were discovered and enabled under Zapier MCP `accountId=29443327`:

| App | Zapier `selected_api` | Enabled Actions | Auth Status on Samay PC (2026-11-30) | Notes |
|---|---|---|---|---|
| **Instagram for Business** | `InstagramBusinessCLIAPI` | `new_media`, `new_tag`, `publish_media_v2`, `publish_video`, `_zap_raw_request` | ⏳ Needs user OAuth sign-in | Requires IG Business/Creator linked to a Facebook Page + public HTTPS URLs |
| **YouTube** | `YouTubeV4CLIAPI` | `find_channel`, `find_video`, `upload_video`, `upload_video_thumbnail`, `add_video_to_playlist`, etc. | ⏳ Needs user OAuth sign-in | Supports direct 9:16 `#Shorts` uploads |
| **Reddit** | `RedditCLIAPI` | `hot_posts`, `search`, `create_post`, `create_comment`, `_zap_raw_request` | ⏳ Needs user OAuth sign-in | Respect subreddit rules & dynamic `flair_id` |
| **X (Twitter) Bridge** *(Next)* | `BufferCLIAPI` / `App248234CLIAPI` (`bundle.social`) | Not enabled yet | ⬜ Pending choice | Direct Twitter/X app was removed from Zapier; enable **Buffer** or **bundle.social** for X + multi-image IG carousels |
| **Media Staging** *(Next)* | `GoogleDriveCLIAPI` | Not enabled yet | ⬜ Pending choice | Stages local `out/` assets as public HTTPS URLs for IG API |

> **Security Note:** OAuth cookies, Personal Access Tokens (`ghp_...`), and Zapier user credentials are **never committed to Git**. After cloning on a new PC/account:
> 1. Install **Zapier** (`antigravity-plugins-partners/plugin/zapier`) in Antigravity Plugins.
> 2. Run `/zapier-connect` and complete the browser OAuth sign-ins for your own IG Business, YouTube, Reddit, Buffer/bundle.social, and Google Drive accounts.
> 3. Configure GitHub MCP locally with your own GitHub PAT (`@modelcontextprotocol/server-github`) if using GitHub MCP tools.
