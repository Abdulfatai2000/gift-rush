import { ACHIEVEMENTS } from '@/lib/constants/achievements';
import type { AchievementId } from '@/lib/types';

export default function AchievementList({ earned }: { earned: AchievementId[] }) {
  if (earned.length === 0) return null;
  return (
    <div className="achievements">
      <h3>Achievements earned</h3>
      <ul>{earned.map((id) => <li key={id}>{ACHIEVEMENTS[id].emoji} <strong>{ACHIEVEMENTS[id].label}</strong> — {ACHIEVEMENTS[id].description}</li>)}</ul>
    </div>
  );
}
