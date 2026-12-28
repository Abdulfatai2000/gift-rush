import type { ScoreEntry } from '../types';

export function topTen(entries: ScoreEntry[]): ScoreEntry[] {
  return [...entries].sort((a, b) => b.score - a.score).slice(0, 10);
}
export function rankOf(entries: ScoreEntry[], score: number): number {
  return entries.filter((e) => e.score > score).length + 1;
}
