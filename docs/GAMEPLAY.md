# Gameplay notes

- Round: 60 seconds, 3 lives, combo multiplier up to x4.
- Difficulty ramps through spawn rate, fall speed (steepening every 10s), hazard rate and wind gusts.
- Daily Challenge uses a date-derived seed (`src/lib/engine/daily.ts`) with a mulberry32 RNG, so spawns match for every player that day.
- Bomb ornaments explode: they cost a life and clear nearby good items unless shielded.
