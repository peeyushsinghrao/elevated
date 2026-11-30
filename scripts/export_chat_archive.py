"""
Export full A-to-Z Antigravity conversation + thinking + tool trace (redacted)
into `.brain/CHAT_FULL_ARCHIVE.md` and `.brain/TEAMWORK_RUN_LOG.md`.
"""
import json
import pathlib
import re

SECRET_PATTERNS = [
    (re.compile(r"ghp_[A-Za-z0-9]{20,}"), "[REDACTED_GITHUB_PAT]"),
    (re.compile(r"gho_[A-Za-z0-9]{20,}"), "[REDACTED_GITHUB_OAUTH]"),
    (re.compile(r"ghs_[A-Za-z0-9]{20,}"), "[REDACTED_GITHUB_SECRET]"),
    (re.compile(r"github_pat_[A-Za-z0-9_]{20,}"), "[REDACTED_GITHUB_FINE_PAT]"),
]


def scrub(text: str) -> str:
    if not text:
        return ""
    out = text
    for pat, repl in SECRET_PATTERNS:
        out = pat.sub(repl, out)
    return out


def format_transcript(jsonl_path: pathlib.Path, title: str, max_generic_chars: int = 1200) -> str:
    lines = jsonl_path.read_text(encoding="utf-8", errors="replace").splitlines()
    parts = [
        f"# {title}",
        "",
        f"> Source Entries: {len(lines)} JSONL steps | All secret tokens redacted (`[REDACTED_GITHUB_PAT]`).",
        "> Purpose: Complete A-to-Z chronological record of user prompts, agent thinking, tool calls, decisions, and replies so any new PC or collaborator Antigravity session continues without losing context.",
        "",
        "---",
        "",
    ]

    for raw in lines:
        try:
            ev = json.loads(raw)
        except json.JSONDecodeError:
            continue

        idx = ev.get("step_index", "?")
        ts = ev.get("created_at", "")
        etype = ev.get("type", "UNKNOWN")
        content = scrub(ev.get("content", "") or "")
        thinking = scrub(ev.get("thinking", "") or "")
        tool_calls = ev.get("tool_calls") or []

        # Skip pure empty generic heartbeats if no meaningful fields
        if not content.strip() and not thinking.strip() and not tool_calls and etype not in ("USER_INPUT",):
            continue

        if etype == "USER_INPUT":
            parts.append(f"## [{idx}] USER ({ts})")
            parts.append("")
            parts.append(content.strip())
            parts.append("")
            parts.append("---")
            parts.append("")
        elif etype == "PLANNER_RESPONSE":
            header = f"### [{idx}] ASSISTANT ({ts})"
            if ev.get("model"):
                header += f" `{ev['model']}`"
            parts.append(header)
            parts.append("")
            if thinking.strip():
                parts.append("<details>")
                parts.append("<summary>Agent Thinking</summary>")
                parts.append("")
                parts.append(thinking.strip())
                parts.append("")
                parts.append("</details>")
                parts.append("")
            if tool_calls:
                parts.append("**Tool Calls:**")
                for tc in tool_calls:
                    name = tc.get("name", "?")
                    args = scrub(json.dumps(tc.get("args", {}), ensure_ascii=False))
                    if len(args) > 800:
                        args = args[:800] + "... [truncated]"
                    parts.append(f"- `{name}`: `{args}`")
                parts.append("")
            if content.strip():
                parts.append(content.strip())
                parts.append("")
        elif etype in ("SYSTEM_MESSAGE", "ERROR_MESSAGE", "CHECKPOINT"):
            parts.append(f"#### [{idx}] {etype} ({ts})")
            parts.append("")
            body = content.strip()
            if len(body) > max_generic_chars:
                body = body[:max_generic_chars] + "\n... [truncated for readability]"
            parts.append("```text")
            parts.append(body)
            parts.append("```")
            parts.append("")
        else:
            # Tool output (GENERIC)
            body = content.strip()
            # Keep ask_question answers and concise results intact; trim bulky directory/raw binary notices
            if len(body) > max_generic_chars:
                body = body[:max_generic_chars] + "\n... [truncated]"
            parts.append(f"- **Tool Result [{idx}]** ({ts}):")
            parts.append("```text")
            parts.append(body)
            parts.append("```")
            parts.append("")

    return "\n".join(parts)


def main():
    root = pathlib.Path(r"C:\project\elevated-v3\.brain")
    main_log = pathlib.Path(
        r"C:\Users\Amrish Sharma\.gemini\antigravity\brain\ef5c7375-9ab2-440d-9284-6bb6d82a2ee4\.system_generated\logs\transcript_full.jsonl"
    )
    if not main_log.exists():
        main_log = main_log.with_name("transcript.jsonl")

    tw_log = pathlib.Path(
        r"C:\Users\Amrish Sharma\.gemini\antigravity\brain\4a311902-eb70-4676-a1bf-e927a862b262\.system_generated\logs\transcript_full.jsonl"
    )
    if not tw_log.exists():
        tw_log = tw_log.with_name("transcript.jsonl")

    out_main = root / "CHAT_FULL_ARCHIVE.md"
    main_md = format_transcript(main_log, "FULL A-TO-Z CHAT & THINKING ARCHIVE (Session ef5c7375)")
    out_main.write_text(main_md, encoding="utf-8")
    print(f"Wrote {out_main} ({out_main.stat().st_size} bytes)")

    if tw_log.exists():
        out_tw = root / "TEAMWORK_RUN_LOG.md"
        tw_md = format_transcript(tw_log, "TEAMWORK SUBAGENT LOG (Reel 2 Production Team 4a311902)", max_generic_chars=900)
        out_tw.write_text(tw_md, encoding="utf-8")
        print(f"Wrote {out_tw} ({out_tw.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
