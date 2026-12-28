import type { FallingItem } from '../types';

export function stepItem(item: FallingItem, dt: number, windX: number, magnetX: number | null): FallingItem {
  let vx = item.vx + windX * dt;
  if (magnetX !== null) vx += Math.sign(magnetX - item.x) * 26 * dt;
  return { ...item, vx, x: Math.min(97, Math.max(3, item.x + vx * dt)), y: item.y + item.vy * dt, rotation: item.rotation + vx * dt * 2 };
}
