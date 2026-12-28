import { POWERUP_SECONDS, type TimedPowerUp } from '../constants/powerups';

export type ActivePowerUps = Record<TimedPowerUp, number>;
export const NO_POWERUPS: ActivePowerUps = { magnet: 0, shield: 0, slowmo: 0 };
export function activate(active: ActivePowerUps, kind: TimedPowerUp): ActivePowerUps {
  return { ...active, [kind]: POWERUP_SECONDS[kind] };
}
export function tickPowerUps(active: ActivePowerUps, dt: number): ActivePowerUps {
  return {
    magnet: Math.max(0, active.magnet - dt),
    shield: Math.max(0, active.shield - dt),
    slowmo: Math.max(0, active.slowmo - dt),
  };
}
