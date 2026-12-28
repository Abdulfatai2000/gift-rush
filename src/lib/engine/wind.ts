export interface WindGust { direction: -1 | 0 | 1; strength: number; label: string; }

export function windAt(elapsedSeconds: number): WindGust {
  const phase = Math.floor(elapsedSeconds / 12);
  if (elapsedSeconds < 10 || phase % 2 === 0) return { direction: 0, strength: 0, label: '' };
  const direction = phase % 4 === 1 ? 1 : -1;
  return { direction, strength: 7, label: direction > 0 ? 'Wind gust →' : '← Wind gust' };
}
