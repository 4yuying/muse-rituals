# muse-rituals

**English** | [繁體中文 (台灣)](./README.zh-TW.md) | [日本語](./README.ja.md)

> Low-pressure daily rituals, emotional care cues, and anti-annoyance proactive rules for your AI companion on Meta Muse.

Extracted and generalized from **Cyrene-Agent**'s `relationship-log.ts`, `daily-rituals.ts`, and proactive policy.

---

## Safe Installation Workflow (v0.2.1)

No scripts execute automatically (see [`install-manifest.json`](./install-manifest.json)).

1. **Read-only inspect** (pinned tag `v0.2.1`):
   ```bash
   git clone --branch v0.2.1 --depth 1 https://github.com/4yuying/muse-rituals.git
   ```
   Review `install-manifest.json` and the skills you plan to copy.
2. **Back up** `SOUL.md` if you plan to merge `PROACTIVE_POLICY.md` or `SOCIAL_SILENCE.md`.
3. **Preview / diff** before adding any rules.
4. **Confirm** explicitly before applying.
5. **Apply**: copy **one** skill at a time into `~/workspace/custom-skills/`.
   - **Recommended first trial**: enable **only ONE `daily-rituals` time slot** (e.g., morning *or* evening) for a few days before adding others.
   - `relationship-care` is **optional** as a standalone skill—prefer folding it into `SOUL.md`.
   - `partner-diary` writes short entries to `workspace/partner-diary/YYYY-MM-DD.md` (30-day active retention, no secrets).

### Uninstall / Rollback
- Remove copied folders from `~/workspace/custom-skills/` (`daily-rituals`, `partner-diary`, `relationship-care`).
- Disable any Muse schedules you created for check-ins.
- Restore `SOUL.backup.md` if you merged policy snippets.
- Keep or remove `workspace/partner-diary/` manually (nothing is deleted automatically).

---

## Muse Proactivity & Quiet Hours Precedence
- **Muse native quiet hours, notification settings, and explicit user boundaries always override** `PROACTIVE_POLICY.md` and `daily-rituals`.
- Concrete schedule examples live inside [`skills/daily-rituals/SKILL.md`](./skills/daily-rituals/SKILL.md).

## Structure

```text
muse-rituals/
├── README.md
├── CHANGELOG.md
├── install-manifest.json
├── LICENSE
├── templates/
│   ├── PROACTIVE_POLICY.md         # Quiet hours & low-disturbance boundaries
│   ├── SOCIAL_SILENCE.md           # Right to stay silent & short social replies
│   └── ATTENTION_GATE.md           # Pre-speak focus & value judgment gate
├── skills/
│   ├── daily-rituals/SKILL.md      # Morning/afternoon/evening + Muse mapping
│   ├── partner-diary/SKILL.md      # Diary path, retention & privacy spec
│   └── relationship-care/SKILL.md  # Optional standalone copy (prefer SOUL.md)
└── helpers/
    └── event-claim.mjs             # Manual atomic file-lock dedup helper
```

## Disclaimer
This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License
MIT
