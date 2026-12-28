import type { ItemKind } from '../types';

export interface ItemDef { label: string; emoji: string; points: number; hazard: boolean; powerUp: boolean; }
export const ITEM_DEFS: Record<ItemKind, ItemDef> = {
  gift: { label: 'Gift', emoji: '🎁', points: 10, hazard: false, powerUp: false },
  star: { label: 'Star', emoji: '⭐', points: 25, hazard: false, powerUp: false },
  jollof: { label: 'Jollof plate', emoji: '🍛', points: 15, hazard: false, powerUp: false },
  golden: { label: 'Golden gift', emoji: '🌟', points: 100, hazard: false, powerUp: false },
  coal: { label: 'Coal', emoji: '🪨', points: 0, hazard: true, powerUp: false },
  bauble: { label: 'Cracked bauble', emoji: '🔴', points: 0, hazard: true, powerUp: false },
  bomb: { label: 'Bomb ornament', emoji: '💣', points: 0, hazard: true, powerUp: false },
  magnet: { label: 'Magnet', emoji: '🧲', points: 0, hazard: false, powerUp: true },
  shield: { label: 'Shield', emoji: '🛡️', points: 0, hazard: false, powerUp: true },
  slowmo: { label: 'Slow-mo', emoji: '🐌', points: 0, hazard: false, powerUp: true },
  life: { label: 'Extra life', emoji: '❤️', points: 0, hazard: false, powerUp: true },
};
