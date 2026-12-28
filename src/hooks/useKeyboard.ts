'use client';
import { useEffect } from 'react';

export function useKeyboard(onMove: (dx: number) => void, onPause: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const keys = new Set<string>();
    const down = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys.add(e.key); e.preventDefault(); }
      if (e.key === ' ' || e.key.toLowerCase() === 'p') { e.preventDefault(); onPause(); }
    };
    const up = (e: KeyboardEvent) => keys.delete(e.key);
    const timer = window.setInterval(() => {
      if (keys.has('ArrowLeft')) onMove(-2.4);
      if (keys.has('ArrowRight')) onMove(2.4);
    }, 16);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.clearInterval(timer); window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [onMove, onPause, active]);
}
