import type { Mode } from '../types';

export interface ModeConfig { label: string; description: string; spawnMs: number; baseSpeed: number; hazardRate: number; catchRadius: number; }
export const MODE_CONFIG: Record<Mode, ModeConfig> = {
  chill: { label: 'Chill', description: 'Relaxed falls, fewer hazards.', spawnMs: 850, baseSpeed: 16, hazardRate: 0.12, catchRadius: 11 },
  normal: { label: 'Normal', description: 'The classic 60-second rush.', spawnMs: 650, baseSpeed: 22, hazardRate: 0.2, catchRadius: 9.5 },
  chaos: { label: 'Chaos', description: 'Fast, angled, hazard-heavy. Good luck.', spawnMs: 460, baseSpeed: 30, hazardRate: 0.3, catchRadius: 8 },
  daily: { label: 'Daily Challenge', description: 'Same seeded sky for everyone today.', spawnMs: 600, baseSpeed: 24, hazardRate: 0.22, catchRadius: 9 },
};
export const MODES = Object.keys(MODE_CONFIG) as Mode[];
