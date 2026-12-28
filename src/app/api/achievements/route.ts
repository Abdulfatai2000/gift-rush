import { NextRequest, NextResponse } from 'next/server';
import { achievementsForPlayer } from '@/lib/leaderboard/store';

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get('name')?.trim();
  if (!name) return NextResponse.json({ error: 'name is required' }, { status: 400 });
  return NextResponse.json({ name, achievements: await achievementsForPlayer(name) });
}
