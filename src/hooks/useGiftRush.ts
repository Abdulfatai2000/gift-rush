'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_DURATION_SECONDS, MAX_LIVES, STARTING_LIVES } from '@/lib/constants/game';
import { ITEM_DEFS } from '@/lib/constants/items';
import { MODE_CONFIG } from '@/lib/constants/modes';
import { evaluateAchievements } from '@/lib/engine/achievements';
import { nextCombo } from '@/lib/engine/combo';
import { hasMissed, isCaught } from '@/lib/engine/collision';
import { dailySeed } from '@/lib/engine/daily';
import { levelForElapsed, speedScaleForElapsed } from '@/lib/engine/levels';
import { stepItem } from '@/lib/engine/physics';
import { activate, NO_POWERUPS, tickPowerUps, type ActivePowerUps } from '@/lib/engine/powerups';
import { mulberry32 } from '@/lib/engine/rng';
import { pointsFor } from '@/lib/engine/scoring';
import { createItem } from '@/lib/engine/spawn';
import { windAt } from '@/lib/engine/wind';
import type { AchievementId, FallingItem, Mode } from '@/lib/types';
import { useSound } from './useSound';

export type Phase = 'idle' | 'playing' | 'paused' | 'over';

export function useGiftRush(mode: Mode, sound: boolean) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [items, setItems] = useState<FallingItem[]>([]);
  const [sleighX, setSleighX] = useState(50);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(STARTING_LIVES);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
  const [level, setLevel] = useState(1);
  const [windLabel, setWindLabel] = useState('');
  const [powerUps, setPowerUps] = useState<ActivePowerUps>(NO_POWERUPS);
  const [achievements, setAchievements] = useState<AchievementId[]>([]);
  const beep = useSound(sound);
  const state = useRef({ elapsed: 0, spawnIn: 0, nextId: 1, combo: 0, bestCombo: 0, score: 0, lives: STARTING_LIVES, gifts: 0, stars: 0, jollof: 0, golden: 0, powerUps: NO_POWERUPS, sleighX: 50, rand: Math.random });

  const finish = useCallback(() => {
    const s = state.current;
    setAchievements(evaluateAchievements({ score: s.score, bestCombo: s.bestCombo, gifts: s.gifts, stars: s.stars, jollof: s.jollof, golden: s.golden, survivedSeconds: Math.min(GAME_DURATION_SECONDS, s.elapsed), mode }));
    setPhase('over');
  }, [mode]);

  const start = useCallback(() => {
    state.current = { elapsed: 0, spawnIn: 0, nextId: 1, combo: 0, bestCombo: 0, score: 0, lives: STARTING_LIVES, gifts: 0, stars: 0, jollof: 0, golden: 0, powerUps: NO_POWERUPS, sleighX: 50, rand: mode === 'daily' ? mulberry32(dailySeed()) : Math.random };
    setItems([]); setSleighX(50); setScore(0); setLives(STARTING_LIVES); setCombo(0);
    setTimeLeft(GAME_DURATION_SECONDS); setLevel(1); setWindLabel(''); setPowerUps(NO_POWERUPS); setAchievements([]);
    setPhase('playing');
  }, [mode]);

  const move = useCallback((dx: number) => {
    state.current.sleighX = Math.min(94, Math.max(6, state.current.sleighX + dx));
    setSleighX(state.current.sleighX);
  }, []);
  const moveTo = useCallback((x: number) => {
    state.current.sleighX = Math.min(94, Math.max(6, x));
    setSleighX(state.current.sleighX);
  }, []);
  const togglePause = useCallback(() => setPhase((p) => (p === 'playing' ? 'paused' : p === 'paused' ? 'playing' : p)), []);
  const toMenu = useCallback(() => setPhase('idle'), []);

  useEffect(() => {
    if (phase !== 'playing') return;
    let raf = 0; let last = performance.now();
    const frame = (now: number) => {
      const rawDt = Math.min(0.05, (now - last) / 1000); last = now;
      const s = state.current;
      const dt = rawDt * (s.powerUps.slowmo > 0 ? 0.55 : 1);
      s.elapsed += rawDt;
      s.powerUps = tickPowerUps(s.powerUps, rawDt);
      const wind = windAt(s.elapsed);
      setWindLabel(wind.label);
      setLevel(levelForElapsed(s.elapsed));
      setTimeLeft(Math.max(0, GAME_DURATION_SECONDS - s.elapsed));
      s.spawnIn -= rawDt * 1000;
      setItems((prev) => {
        let next = prev.map((item) => stepItem(item, dt, wind.direction * wind.strength, s.powerUps.magnet > 0 && !ITEM_DEFS[item.kind].hazard ? s.sleighX : null));
        if (s.spawnIn <= 0) {
          s.spawnIn = MODE_CONFIG[mode].spawnMs;
          next = [...next, createItem(s.nextId++, mode, s.elapsed, s.rand, speedScaleForElapsed(s.elapsed))];
        }
        const kept: FallingItem[] = [];
        for (const item of next) {
          const def = ITEM_DEFS[item.kind];
          if (isCaught(item, s.sleighX, MODE_CONFIG[mode].catchRadius)) {
            if (def.hazard) {
              if (s.powerUps.shield > 0) { s.powerUps = { ...s.powerUps, shield: 0 }; beep(300); }
              else { s.lives -= 1; s.combo = 0; beep(140, 0.18); if (item.kind === 'bomb') next = next.filter((o) => o.id === item.id || Math.abs(o.x - item.x) > 18 || def.hazard); }
            } else if (def.powerUp) {
              if (item.kind === 'life') s.lives = Math.min(MAX_LIVES, s.lives + 1);
              else s.powerUps = activate(s.powerUps, item.kind as 'magnet' | 'shield' | 'slowmo');
              beep(880);
            } else {
              s.score += pointsFor(item.kind, s.combo);
              s.combo = nextCombo(s.combo, true);
              s.bestCombo = Math.max(s.bestCombo, s.combo);
              if (item.kind === 'gift') s.gifts += 1;
              if (item.kind === 'star') s.stars += 1;
              if (item.kind === 'jollof') s.jollof += 1;
              if (item.kind === 'golden') s.golden += 1;
              beep(item.kind === 'golden' ? 1320 : 660);
            }
          } else if (hasMissed(item)) {
            if (!def.hazard && !def.powerUp) s.combo = nextCombo(s.combo, false);
          } else kept.push(item);
        }
        return kept;
      });
      setScore(s.score); setLives(s.lives); setCombo(s.combo); setPowerUps(s.powerUps);
      if (s.lives <= 0 || s.elapsed >= GAME_DURATION_SECONDS) { finish(); return; }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [phase, mode, finish, beep]);

  return { phase, items, sleighX, score, lives, combo, timeLeft, level, windLabel, powerUps, achievements, start, move, moveTo, togglePause, toMenu };
}
