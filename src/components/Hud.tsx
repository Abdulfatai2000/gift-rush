import { multiplierForCombo } from '@/lib/engine/combo';
import type { ActivePowerUps } from '@/lib/engine/powerups';

interface Props { score: number; timeLeft: number; lives: number; combo: number; powerUps: ActivePowerUps; }
export default function Hud({ score, timeLeft, lives, combo, powerUps }: Props) {
  return (
    <div className="hud">
      <div className="hud-box"><span>Score</span><strong>{score.toLocaleString()}</strong></div>
      <div className="hud-box"><span>Time</span><strong>{Math.ceil(timeLeft)}s</strong></div>
      <div className="hud-box"><span>Lives</span><strong>{'❤️'.repeat(Math.max(0, lives)) || '—'}</strong></div>
      <div className="hud-box"><span>Combo</span><strong>x{multiplierForCombo(combo)}</strong></div>
      {(powerUps.magnet > 0 || powerUps.shield > 0 || powerUps.slowmo > 0) && (
        <div className="hud-powerups">
          {powerUps.magnet > 0 && <span>🧲 {Math.ceil(powerUps.magnet)}s</span>}
          {powerUps.shield > 0 && <span>🛡️ {Math.ceil(powerUps.shield)}s</span>}
          {powerUps.slowmo > 0 && <span>🐌 {Math.ceil(powerUps.slowmo)}s</span>}
        </div>
      )}
    </div>
  );
}
