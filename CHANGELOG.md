# Changelog

All notable changes to `muse-rituals` are documented in this file.

## [0.2.1] - 2026-12-25

### Added
- Copy-pasteable Muse proactivity preference prompt examples (EN & zh-TW) in `templates/ATTENTION_GATE.md`.
- `README.ja.md` and unified EN / zh-TW / JA language-switcher header.
- Release checksums published as `SHA256SUMS.txt` on the `v0.2.1` GitHub Release.

## [0.2.0] - 2026-12-25

### Added
- `templates/ATTENTION_GATE.md` — pre-speak judgment gate (quiet hours → active focus → unanswered nudge → real value) before proactive check-ins.
- Updated `install-manifest.json` and README docs.
- Release checksums published as `SHA256SUMS.txt` on the `v0.2.0` GitHub Release.

## [0.1.1] - 2026-12-25

### Added
- `README.zh-TW.md` and unified language-switcher header.
- GitHub Actions CI (`.github/workflows/ci.yml`) checking `install-manifest.json`, `SKILL.md` frontmatter, `## When NOT to use` sections, and relative Markdown links.
- Release checksums published as `SHA256SUMS.txt` on the `v0.1.1` GitHub Release.

## [0.1.0] - 2026-12-25

### Added
- `skills/partner-diary/SKILL.md` with explicit storage path (`workspace/partner-diary/YYYY-MM-DD.md`), 30-day retention guidance, sensitive-content exclusions, and next-day recall rules.
- `skills/daily-rituals/SKILL.md` with Muse proactivity & quiet-hours mapping, conflict precedence, copy-paste schedule examples, and "try one slot first" guidance.
- `skills/relationship-care/SKILL.md` marked optional (prefer folding into `SOUL.md`), with `When NOT to use` boundaries.
- `templates/PROACTIVE_POLICY.md`, `templates/SOCIAL_SILENCE.md`, and manual `helpers/event-claim.mjs` dedup helper.
- `install-manifest.json`, safe 5-step install workflow, and uninstall/rollback instructions.
