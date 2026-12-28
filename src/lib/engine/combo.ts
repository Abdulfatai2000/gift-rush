import { MAX_COMBO_MULTIPLIER } from '../constants/game';

export function multiplierForCombo(combo: number): number {
  return Math.min(MAX_COMBO_MULTIPLIER, 1 + Math.floor(combo / 5));
}
export function nextCombo(combo: number, caught: boolean): number {
  return caught ? combo + 1 : 0;
}
