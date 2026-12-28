import { SKINS, type SkinId } from '@/lib/constants/skins';
import { isSkinUnlocked } from '@/lib/engine/skins';

export default function SkinPicker({ skin, bestScore, onChange }: { skin: SkinId; bestScore: number; onChange: (s: SkinId) => void }) {
  return (
    <div className="skin-picker" aria-label="Sleigh skin">
      {(Object.keys(SKINS) as SkinId[]).map((id) => {
        const unlocked = isSkinUnlocked(id, bestScore);
        return (
          <button key={id} type="button" disabled={!unlocked} className={skin === id ? 'skin active' : 'skin'} onClick={() => onChange(id)}>
            {SKINS[id].emoji} {SKINS[id].label}{unlocked ? '' : ` · unlock at ${SKINS[id].unlockScore}`}
          </button>
        );
      })}
    </div>
  );
}
