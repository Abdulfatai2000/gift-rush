import type { AchievementId } from '../types';

export const ACHIEVEMENTS: Record<AchievementId, { label: string; description: string; emoji: string }> = {
  'combo-king': { label: 'Combo King', description: 'Reach a x4 combo multiplier.', emoji: '👑' },
  'golden-catch': { label: 'Golden Catch', description: 'Catch the rare golden gift.', emoji: '🌟' },
  survivor: { label: 'Survivor', description: 'Survive the full 60 seconds.', emoji: '🛷' },
  'jollof-lover': { label: 'Jollof Lover', description: 'Catch 5 jollof plates in one round.', emoji: '🍛' },
  'star-chaser': { label: 'Star Chaser', description: 'Catch 8 stars in one round.', emoji: '⭐' },
  'chaos-survivor': { label: 'Chaos Survivor', description: 'Survive a full Chaos round.', emoji: '🔥' },
};
