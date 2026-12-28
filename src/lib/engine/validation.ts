import { MODES } from '../constants/modes';
import type { AchievementId, Mode, ScoreEntry } from '../types';

const ACHIEVEMENT_IDS: AchievementId[] = ['combo-king', 'golden-catch', 'survivor', 'jollof-lover', 'star-chaser', 'chaos-survivor'];
export function validateScore(input: unknown): Omit<ScoreEntry, 'createdAt'> | null {
  if (typeof input !== 'object' || input === null) return null;
  const data = input as Record<string, unknown>;
  const name = typeof data.name === 'string' ? data.name.trim().slice(0, 24) : '';
  const score = typeof data.score === 'number' ? Math.floor(data.score) : -1;
  const mode = data.mode as Mode;
  if (!name || score < 0 || score > 20000 || !MODES.includes(mode)) return null;
  const achievements = Array.isArray(data.achievements)
    ? data.achievements.filter((a): a is AchievementId => ACHIEVEMENT_IDS.includes(a as AchievementId))
    : [];
  return { name, score, mode, achievements };
}
