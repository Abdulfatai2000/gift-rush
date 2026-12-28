import { MODE_CONFIG } from '../constants/modes';
import type { Mode } from '../types';

export function challengeText(name: string, score: number, mode: Mode, link: string): string {
  const base = `🎁 I scored ${score.toLocaleString()} on Gift Rush (${MODE_CONFIG[mode].label} mode)! Can you beat me, ${name} is waiting 🛷`;
  return link ? `${base}\nPlay here: ${link}` : base;
}
