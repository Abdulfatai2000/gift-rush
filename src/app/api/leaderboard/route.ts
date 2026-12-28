import { NextRequest, NextResponse } from 'next/server';
import { MODES } from '@/lib/constants/modes';
import { validateScore } from '@/lib/engine/validation';
import { rankOf } from '@/lib/leaderboard/rank';
import { leaderboardStore } from '@/lib/leaderboard/store';
import type { Mode } from '@/lib/types';

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get('mode') as Mode | null;
  if (!mode || !MODES.includes(mode)) return NextResponse.json({ error: 'Unknown mode' }, { status: 400 });
  return NextResponse.json({ entries: await leaderboardStore.list(mode) });
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const entry = validateScore(body);
  if (!entry) return NextResponse.json({ error: 'Invalid score' }, { status: 400 });
  const saved = await leaderboardStore.add(entry);
  await leaderboardStore.recordAchievements(entry.name, entry.achievements);
  const entries = await leaderboardStore.list(entry.mode);
  return NextResponse.json({ entry: saved, entries, rank: rankOf(entries, entry.score) }, { status: 201 });
}
