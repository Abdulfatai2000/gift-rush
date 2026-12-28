import { MODE_CONFIG } from '@/lib/constants/modes';
import type { AchievementId, Mode } from '@/lib/types';
import AchievementList from './AchievementList';

interface Props { name: string; score: number; mode: Mode; rank: number | null; isBest: boolean; achievements: AchievementId[]; onAgain: () => void; onMenu: () => void; children?: React.ReactNode; }
export default function GameOverScreen(p: Props) {
  return (
    <div className="panel game-over">
      <p className="kicker">{MODE_CONFIG[p.mode].label} · round complete</p>
      <h2>{p.name}, you scored</h2>
      <p className="final-score">{p.score.toLocaleString()}</p>
      {p.isBest && <p className="new-best">🎉 New personal best!</p>}
      {p.rank !== null && <p className="rank-line">Leaderboard rank #{p.rank}</p>}
      <AchievementList earned={p.achievements} />
      {p.children}
      <div className="actions">
        <button type="button" className="btn primary" onClick={p.onAgain}>Play again</button>
        <button type="button" className="btn" onClick={p.onMenu}>Change mode</button>
      </div>
    </div>
  );
}
