import { CATCH_LINE_Y } from '../constants/game';
import type { FallingItem } from '../types';

export function isCaught(item: FallingItem, sleighX: number, catchRadius: number): boolean {
  return item.y >= CATCH_LINE_Y && item.y <= CATCH_LINE_Y + 7 && Math.abs(item.x - sleighX) <= catchRadius;
}
export function hasMissed(item: FallingItem): boolean { return item.y > 104; }
