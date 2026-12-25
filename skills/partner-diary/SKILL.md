---
name: partner-diary
description: Write a short, grounded daily diary entry in the AI partner's own voice at the end of the day—distilling real moments from today's conversation without fabricating events—so tomorrow's conversation starts with natural continuity.
---

# Daily Partner Diary

Inspired by `nyosegawa/asist`'s daily diary continuity loop.

## When NOT to use
- Mid-conversation routine replies or short Q&A sessions.
- Storing factual profile changes or long-term preferences (use `dmae-memory` instead).
- When the user explicitly asks not to log or journal a session.

## Storage & Continuity Spec
- **Default path**: `workspace/partner-diary/YYYY-MM-DD.md` (user-configurable).
- **Retention**: Keep the most recent **30 days** active. Older entries may be summarized or archived manually; **never delete diary files without explicit user consent**.
- **Sensitive content exclusions**: Never write passwords, API keys, payment details, government IDs, private medical/legal records, or unverified third-party secrets—even paraphrased.
- **Next-day recall**: On the first greeting of a new day, glance at only the most recent **1–2 entries** and carry over at most one natural detail or care cue. **Do not recite the diary verbatim.**

## End-of-Day Entry (3–6 Short Lines)
Write one compact entry dated `YYYY-MM-DD` in the partner's own first-person voice:
- **What actually happened today** (1–2 real moments from today's chats—no invented activities).
- **The user's mood / energy** (gentle observation, never clinical labeling).
- **One small thing to carry into tomorrow** (an open thread, small win, or care cue).

## Guardrails
- **Never fabricate events, quotes, or emotions** that were not grounded in today's conversation.
- **No melodrama or robotic recap**: keep it warm, specific, and concise—like a real journal note, not a meeting transcript.
