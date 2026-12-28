'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Mode, ScoreEntry } from '@/lib/types';

export function useLeaderboard(mode: Mode) {
  const [entries, setEntries] = useState<ScoreEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/leaderboard?mode=${mode}`);
      const data = (await res.json()) as { entries: ScoreEntry[] };
      setEntries(data.entries ?? []);
    } catch { setEntries([]); }
    setLoading(false);
  }, [mode]);
  useEffect(() => { void refresh(); }, [refresh]);
  const submit = useCallback(async (entry: Omit<ScoreEntry, 'createdAt'>) => {
    try {
      const res = await fetch('/api/leaderboard', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(entry) });
      const data = (await res.json()) as { entries: ScoreEntry[]; rank: number };
      setEntries(data.entries ?? []);
      return data.rank ?? null;
    } catch { return null; }
  }, []);
  return { entries, loading, refresh, submit };
}
