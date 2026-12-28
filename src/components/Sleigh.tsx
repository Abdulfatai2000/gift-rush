import { SKINS, type SkinId } from '@/lib/constants/skins';

export default function Sleigh({ x, skin, shielded }: { x: number; skin: SkinId; shielded: boolean }) {
  return (
    <div className={`sleigh skin-${skin}${shielded ? ' shielded' : ''}`} style={{ left: `${x}%` }} aria-hidden="true">
      <span className="sleigh-emoji">🦌{SKINS[skin].emoji}🎅</span>
      {shielded && <span className="shield-ring" />}
    </div>
  );
}
