# Deployment checklist

1. Import the repo into your Next.js host (e.g. Vercel).
2. Set `NEXT_PUBLIC_GAME_URL` to the public game URL.
3. Provision Postgres and implement `LeaderboardStore` against `DATABASE_URL` for persistent scores.
4. Verify `/api/health`, play one round per mode, submit a score, and share a Status card.
5. Confirm the QR code on the card opens the public URL.
