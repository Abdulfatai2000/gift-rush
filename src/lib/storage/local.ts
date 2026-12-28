import type { Mode } from '../types';
import type { SkinId } from '../constants/skins';

const KEY = 'gift-rush:v1';
export interface LocalState { name: string; bests: Partial<Record<Mode, number>>; skin: SkinId; gameLink: string; sound: boolean; }
const FALLBACK: LocalState = { name: 'Abdulfatai', bests: {}, skin: 'classic', gameLink: '', sound: false };
export function loadLocal(): LocalState {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...FALLBACK, ...(JSON.parse(raw) as Partial<LocalState>) } : FALLBACK;
  } catch { return FALLBACK; }
}
export function saveLocal(state: LocalState): void {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
}
