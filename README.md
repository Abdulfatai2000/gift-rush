# Gift Rush 🎁

A 60-second Emerald & Champagne Christmas game. Slide Santa's sleigh, catch falling gifts, stars and jollof plates, dodge coal, cracked baubles and bomb ornaments, and challenge your friends on the leaderboard.

Built with Next.js 15, React 19 and TypeScript.

## Gameplay

- Drag, move the mouse, or use ← → arrow keys. Space/P pauses; the game also auto-pauses when the tab hides.
- 🎁 Gift +10 · ⭐ Star +25 · 🍛 Jollof +15 · 🌟 Golden gift +100 (rare and fast).
- 🪨 Coal, cracked baubles and 💣 bombs cost a life. You start with 3 lives.
- Catching builds a combo multiplier up to x4. Missing a good item breaks the combo.
- Falls are angled and steepen every 10 seconds; levels 1–4 banner as speed rises.
- Power-ups: 🧲 magnet, 🛡️ shield, 🐌 slow-mo, ❤️ extra life. Announced wind gusts push items sideways.

## Modes, achievements and skins

- **Chill** — relaxed falls, fewer hazards.
- **Normal** — the classic rush.
- **Chaos** — fast, angled, hazard-heavy, smaller catch zone.
- **Daily Challenge** — date-seeded spawns, so everyone gets the same sky today.

Each mode has its own top-10 leaderboard and personal best. Six achievements: Combo King, Golden Catch, Survivor, Jollof Lover, Star Chaser and Chaos Survivor. Sleigh skins unlock at personal bests of 400 (Champagne Gold) and 800 (Emerald Royale).

## Sharing

After a round, Gift Rush renders a 1080×1920 WhatsApp Status card (score, name, mode, rank, achievements, challenge text, game link and a scan-to-play QR code). Share it with the native share sheet, download the PNG, or copy the challenge text + link for group chats. Paste your public game link once in the card field and it is saved on the device; otherwise the current page URL is used.

## Backend

`GET/POST /api/leaderboard` and `GET /api/achievements` are backed by `src/lib/leaderboard/store.ts`. The default store is **in-memory**: perfect for local play and demos, but scores reset on restart and are not shared across serverless instances. For production, implement the `LeaderboardStore` interface against Postgres using `DATABASE_URL` (see `.env.example`). Scores are validated server-side; full anti-cheat replay validation is future work.

## Run locally

```bash
npm install
npm run dev
```

Checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Deploy

Deploy as a Next.js app (for example on Vercel): import the repository, keep the default build settings, and set `NEXT_PUBLIC_GAME_URL` to the public URL so share cards print the right link. Add a persistent database before treating the leaderboard as production data.
