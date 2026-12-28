export type SkinId = 'classic' | 'champagne' | 'emerald';
export const SKINS: Record<SkinId, { label: string; unlockScore: number; emoji: string }> = {
  classic: { label: 'Classic Sleigh', unlockScore: 0, emoji: '🛷' },
  champagne: { label: 'Champagne Gold', unlockScore: 400, emoji: '✨' },
  emerald: { label: 'Emerald Royale', unlockScore: 800, emoji: '💚' },
};
