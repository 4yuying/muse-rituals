# muse-rituals

> Low-pressure daily rituals, emotional care cues, and anti-annoyance proactive rules for your AI companion on Meta Muse.
>
> 幫你的 Meta Muse 建立自然不打擾的陪伴節奏：情緒與邊界偵測（`nextCareCue`）、早午晚安陪伴儀式、以及靜音低打擾主動互動原則。

Extracted and generalized from **Cyrene-Agent**'s `relationship-log.ts`, `daily-rituals.ts`, and proactive policy.

---

## Quick Start for Meta Muse

### Method A: One-Sentence Auto-Install (Recommended)
```text
Please clone https://github.com/4yuying/muse-rituals (or pull if already cloned), and install skills/relationship-care/SKILL.md and skills/daily-rituals/SKILL.md along with templates/PROACTIVE_POLICY.md.
```

### Method B: Paste directly into chat
Copy any skill file below and tell your Muse to save and follow it:
- [`skills/relationship-care/SKILL.md`](./skills/relationship-care/SKILL.md) — detect mood & explicit boundaries, keep a `nextCareCue` for smoother follow-ups.
- [`skills/daily-rituals/SKILL.md`](./skills/daily-rituals/SKILL.md) — morning, afternoon, and evening check-ins (2–4 natural lines, never mention schedules).
- [`skills/partner-diary/SKILL.md`](./skills/partner-diary/SKILL.md) — end-of-day grounded diary in your partner's voice so tomorrow picks up naturally.
- [`templates/PROACTIVE_POLICY.md`](./templates/PROACTIVE_POLICY.md) — quiet hours, low-disturbance boundaries, and throttle rules.

### Method B: Persistent `custom-skills/` install
```bash
cp -r skills/* ~/workspace/custom-skills/
```

---

## Structure

```text
muse-rituals/
├── README.md
├── LICENSE
├── templates/
│   ├── PROACTIVE_POLICY.md         # Quiet hours & low-disturbance boundaries
│   └── SOCIAL_SILENCE.md           # Right to stay silent & short social replies
├── skills/
│   ├── relationship-care/SKILL.md  # Mood/boundary detection & nextCareCue
│   ├── daily-rituals/SKILL.md      # Morning / afternoon / evening rituals
│   └── partner-diary/SKILL.md      # End-of-day diary continuity loop
└── helpers/
    └── event-claim.mjs             # Atomic file-lock dedup helper for VM bots
```

## Disclaimer
This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License
MIT
