export const POWERUP_SECONDS = { magnet: 8, shield: 10, slowmo: 6 } as const;
export type TimedPowerUp = keyof typeof POWERUP_SECONDS;
