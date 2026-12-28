import type { AchievementId, RoundStats } from '../types';
import { multiplierForCombo } from './combo';

export function evaluateAchievements(stats: RoundStats): AchievementId[] {
  const earned: AchievementId[] = [];
  if (multiplierForCombo(stats.bestCombo) >= 4) earned.push('combo-king');
  if (stats.golden >= 1) earned.push('golden-catch');
  if (stats.survivedSeconds >= 60) earned.push('survivor');
  if (stats.jollof >= 5) earned.push('jollof-lover');
  if (stats.stars >= 8) earned.push('star-chaser');
  if (stats.mode === 'chaos' && stats.survivedSeconds >= 60) earned.push('chaos-survivor');
  return earned;
}
