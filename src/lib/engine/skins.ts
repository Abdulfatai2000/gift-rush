import { SKINS, type SkinId } from '../constants/skins';

export function isSkinUnlocked(skin: SkinId, bestScore: number): boolean {
  return bestScore >= SKINS[skin].unlockScore;
}
export function unlockedSkins(bestScore: number): SkinId[] {
  return (Object.keys(SKINS) as SkinId[]).filter((s) => isSkinUnlocked(s, bestScore));
}
