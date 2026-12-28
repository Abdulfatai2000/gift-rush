'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useGiftRush } from '@/hooks/useGiftRush';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import type { SkinId } from '@/lib/constants/skins';
import { loadLocal, saveLocal, type LocalState } from '@/lib/storage/local';
import type { Mode } from '@/lib/types';
import FallingItemView from './FallingItemView';
import Footer from './Footer';
import GameOverScreen from './GameOverScreen';
import Hud from './Hud';
import Leaderboard from './Leaderboard';
import LevelBanner from './LevelBanner';
import PauseOverlay from './PauseOverlay';
import SharePanel from './SharePanel';
import Sleigh from './Sleigh';
import Snowfall from './Snowfall';
import StartScreen from './StartScreen';
import WindBanner from './WindBanner';

export default function Game() {
  const [local, setLocal] = useState<LocalState>({ name: 'Abdulfatai', bests: {}, skin: 'classic', gameLink: '', sound: false });
  const [mode, setMode] = useState<Mode>('normal');
  const [rank, setRank] = useState<number | null>(null);
  const [isBest, setIsBest] = useState(false);
  const submitted = useRef(false);
  const game = useGiftRush(mode, local.sound);
  const board = useLeaderboard(mode);
  useEffect(() => { setLocal(loadLocal()); }, []);
  const updateLocal = useCallback((patch: Partial<LocalState>) => {
    setLocal((prev) => { const next = { ...prev, ...patch }; saveLocal(next); return next; });
  }, []);
  useKeyboard(game.move, game.togglePause, game.phase === 'playing' || game.phase === 'paused');
  useEffect(() => {
    if (game.phase !== 'over' || submitted.current) return;
    submitted.current = true;
    const previousBest = local.bests[mode] ?? 0;
    setIsBest(game.score > previousBest);
    if (game.score > previousBest) updateLocal({ bests: { ...local.bests, [mode]: game.score } });
    void board.submit({ name: local.name.trim() || 'Abdulfatai', score: game.score, mode, achievements: game.achievements }).then(setRank);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.phase]);
  const start = () => { submitted.current = false; setRank(null); setIsBest(false); game.start(); };
  const pointer = (e: React.PointerEvent<HTMLElement>) => {
    if (game.phase !== 'playing') return;
    const rect = e.currentTarget.getBoundingClientRect();
    game.moveTo(((e.clientX - rect.left) / rect.width) * 100);
  };
  const bestScore = Math.max(0, ...Object.values(local.bests));
  return (
    <main className="shell">
      <Snowfall />
      <section className="stage" onPointerDown={pointer} onPointerMove={(e) => { if (e.buttons > 0 || e.pointerType === 'mouse') pointer(e); }}>
        {(game.phase === 'playing' || game.phase === 'paused') && (
          <>
            <Hud score={game.score} timeLeft={game.timeLeft} lives={game.lives} combo={game.combo} powerUps={game.powerUps} />
            <LevelBanner level={game.level} />
            <WindBanner label={game.windLabel} />
            {game.items.map((item) => <FallingItemView key={item.id} item={item} />)}
            <Sleigh x={game.sleighX} skin={local.skin} shielded={game.powerUps.shield > 0} />
            <button type="button" className="btn pause-btn" onClick={game.togglePause}>{game.phase === 'paused' ? 'Resume' : 'Pause'}</button>
            {game.phase === 'paused' && <PauseOverlay onResume={game.togglePause} />}
          </>
        )}
        {game.phase === 'idle' && (
          <StartScreen name={local.name} mode={mode} skin={local.skin} bestScore={bestScore} sound={local.sound}
            onName={(name) => updateLocal({ name })} onMode={setMode} onSkin={(skin: SkinId) => updateLocal({ skin })}
            onSound={(sound) => updateLocal({ sound })} onStart={start} />
        )}
        {game.phase === 'over' && (
          <GameOverScreen name={local.name} score={game.score} mode={mode} rank={rank} isBest={isBest} achievements={game.achievements} onAgain={start} onMenu={game.toMenu}>
            <SharePanel name={local.name} score={game.score} mode={mode} rank={rank} achievements={game.achievements} gameLink={local.gameLink} onGameLink={(gameLink) => updateLocal({ gameLink })} />
          </GameOverScreen>
        )}
      </section>
      <Leaderboard mode={mode} entries={board.entries} loading={board.loading} />
      <Footer />
    </main>
  );
}
