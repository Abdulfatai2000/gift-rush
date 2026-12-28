import { MODE_CONFIG } from '@/lib/constants/modes';
import type { Mode, ScoreEntry } from '@/lib/types';

export default function Leaderboard({ mode, entries, loading }: { mode: Mode; entries: ScoreEntry[]; loading: boolean }) {
  return (
    <section className="leaderboard" aria-label={`${MODE_CONFIG[mode].label} leaderboard`}>
      <h3>🏆 {MODE_CONFIG[mode].label} — Top 10</h3>
      {loading ? <p>Loading scores…</p> : entries.length === 0 ? <p>No scores yet. Set the first one!</p> : (
        <ol>{entries.map((e, i) => <li key={`${e.name}-${e.createdAt}-${i}`}><span>{i + 1}. {e.name}</span><strong>{e.score.toLocaleString()}</strong></li>)}</ol>
      )}
    </section>
  );
}
