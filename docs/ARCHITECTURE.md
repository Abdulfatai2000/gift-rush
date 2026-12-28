# Architecture

- `src/lib/engine/` — pure game rules: spawn, physics, collision, combo, levels, wind, power-ups, scoring, achievements, validation. Unit-tested from `scripts/`.
- `src/hooks/useGiftRush.ts` — requestAnimationFrame game loop and round state.
- `src/components/` — HUD, sleigh, falling items, screens, leaderboard and share panel.
- `src/lib/share/` — canvas-rendered 1080×1920 share card with QR code, plus challenge text.
- `src/lib/leaderboard/` — ranking plus the `LeaderboardStore` persistence boundary.
- `src/app/api/` — health, leaderboard and achievements routes.
