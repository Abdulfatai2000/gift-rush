export type Mode = 'chill' | 'normal' | 'chaos' | 'daily';
export type ItemKind = 'gift' | 'star' | 'jollof' | 'golden' | 'coal' | 'bauble' | 'bomb' | 'magnet' | 'shield' | 'slowmo' | 'life';
export interface FallingItem { id: number; kind: ItemKind; x: number; y: number; vx: number; vy: number; rotation: number; }
export type AchievementId = 'combo-king' | 'golden-catch' | 'survivor' | 'jollof-lover' | 'star-chaser' | 'chaos-survivor';
export interface ScoreEntry { name: string; score: number; mode: Mode; achievements: AchievementId[]; createdAt: string; }
export interface RoundStats { score: number; bestCombo: number; gifts: number; stars: number; jollof: number; golden: number; survivedSeconds: number; mode: Mode; }
