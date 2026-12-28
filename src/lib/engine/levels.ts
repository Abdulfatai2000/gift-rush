export function levelForElapsed(elapsedSeconds: number): number {
  return Math.min(4, 1 + Math.floor(elapsedSeconds / 15));
}
export function speedScaleForElapsed(elapsedSeconds: number): number {
  return 1 + Math.floor(elapsedSeconds / 10) * 0.16;
}
