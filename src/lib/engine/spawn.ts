import { MODE_CONFIG } from '../constants/modes';
import type { ItemKind, Mode } from '../types';

const GOOD: ItemKind[] = ['gift', 'gift', 'gift', 'star', 'jollof', 'gift', 'star'];
const HAZARDS: ItemKind[] = ['coal', 'bauble', 'coal', 'bomb'];
const POWERUPS: ItemKind[] = ['magnet', 'shield', 'slowmo', 'life'];

export function chooseKind(mode: Mode, elapsedSeconds: number, rand: () => number): ItemKind {
  const cfg = MODE_CONFIG[mode];
  const ramp = Math.min(0.12, elapsedSeconds / 500);
  const roll = rand();
  if (roll < 0.012) return 'golden';
  if (roll < 0.012 + cfg.hazardRate + ramp) return HAZARDS[Math.floor(rand() * HAZARDS.length)];
  if (roll < 0.012 + cfg.hazardRate + ramp + 0.07) return POWERUPS[Math.floor(rand() * POWERUPS.length)];
  return GOOD[Math.floor(rand() * GOOD.length)];
}
