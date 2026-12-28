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

import type { FallingItem } from '../types';

export function createItem(id: number, mode: Mode, elapsedSeconds: number, rand: () => number, speedScale: number): FallingItem {
  const kind = chooseKind(mode, elapsedSeconds, rand);
  const goldenBoost = kind === 'golden' ? 1.7 : 1;
  return {
    id, kind,
    x: 6 + rand() * 88, y: -6,
    vx: (rand() - 0.5) * 10,
    vy: MODE_CONFIG[mode].baseSpeed * speedScale * goldenBoost * (0.85 + rand() * 0.4),
    rotation: (rand() - 0.5) * 40,
  };
}
