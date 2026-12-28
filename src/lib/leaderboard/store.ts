import type { AchievementId, Mode, ScoreEntry } from '../types';
import { topTen } from './rank';

/**
 * Leaderboard persistence boundary. The default store is in-memory, which is
 * fine for local development and demos but resets on restart and is not
 * shared across serverless instances. For production, implement this
 * interface against Postgres using DATABASE_URL (see README).
 */
export interface LeaderboardStore {
  list(mode: Mode): Promise<ScoreEntry[]>;
  add(entry: Omit<ScoreEntry, 'createdAt'>): Promise<ScoreEntry>;
  achievementsFor(name: string): Promise<AchievementId[]>;
  recordAchievements(name: string, ids: AchievementId[]): Promise<AchievementId[]>;
}

const globalStore = globalThis as unknown as { __giftRushScores?: ScoreEntry[]; __giftRushAchievements?: Map<string, Set<AchievementId>> };
const scores: ScoreEntry[] = globalStore.__giftRushScores ?? (globalStore.__giftRushScores = []);
const achievementMap: Map<string, Set<AchievementId>> = globalStore.__giftRushAchievements ?? (globalStore.__giftRushAchievements = new Map());

export const leaderboardStore: LeaderboardStore = {
  async list(mode) { return topTen(scores.filter((s) => s.mode === mode)); },
  async add(entry) {
    const saved: ScoreEntry = { ...entry, createdAt: new Date().toISOString() };
    scores.push(saved);
    return saved;
  },
  async achievementsFor(name) { return [...(achievementMap.get(name) ?? [])]; },
  async recordAchievements(name, ids) {
    const set = achievementMap.get(name) ?? new Set<AchievementId>();
    ids.forEach((id) => set.add(id));
    achievementMap.set(name, set);
    return [...set];
  },
};

export async function achievementsForPlayer(name: string): Promise<AchievementId[]> {
  return leaderboardStore.achievementsFor(name);
}
