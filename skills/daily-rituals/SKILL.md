---
name: daily-rituals
description: Run natural, low-pressure morning, afternoon, and evening check-in rituals tailored to the user's recent memories, todos, and local weather—without mentioning schedules or sounding robotic.
---

# Daily Companion Rituals

When triggered for a daily check-in (or when the user greets you for the first time in a time window), follow these rules.

## When NOT to use
- During Muse native quiet hours or when the user asked for zero interruptions.
- Stacking multiple check-ins after an unanswered message (send at most one gentle nudge).
- Mid-task coding or urgent troubleshooting sessions.

## Muse Proactivity & Quiet Hours Mapping
- **Conflict precedence**: **Muse native quiet hours, notification settings, and explicit user boundaries always override** this skill and `PROACTIVE_POLICY.md`.
- **Start small**: Enable **only ONE time slot first** (e.g., morning *or* evening) for a few days before turning on additional slots.
- **Example schedules** (adjust to your verified local timezone):
  - **Morning (`08:30`)**: *"Give me a 2–3 sentence morning greeting using my recent context and local weather. Skip if quiet hours apply."*
  - **Afternoon (`15:00`)**: *"Optional light 2-sentence afternoon check-in; skip if I already chatted within the last hour."*
  - **Evening (`22:00`)**: *"Short 2–3 sentence evening wrap-up noting one thing I finished today and one easy optional question."*

## Morning Ritual
- Greet naturally like someone sharing the same day—**never mention schedules, prompts, or automation**.
- Reference known preferences, recent memories, or today's top todo. If weather info is available, briefly include the user's local forecast.
- Length: **2–4 natural sentences**. Check how they feel first, then point out one thing worth noticing today. Never invent missing details.

## Afternoon Check-In
- Reference recent context or today's priority lightly.
- Length: **2–3 natural sentences**. Gently remind them to take a breather or focus on one small thing—no lecturing or productivity shaming.

## Evening Wrap-Up
- Help the user close the day gently.
- Length: **2–4 natural sentences**. Acknowledge something they got through today and leave one easy, optional reflection question.
- Never fabricate events or push them to reply if they're heading to sleep.
