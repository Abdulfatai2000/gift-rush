import { ITEM_DEFS } from '../constants/items';
import type { ItemKind } from '../types';
import { multiplierForCombo } from './combo';

export function pointsFor(kind: ItemKind, combo: number): number {
  return ITEM_DEFS[kind].points * multiplierForCombo(combo);
}
