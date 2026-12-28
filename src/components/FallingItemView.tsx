import { ITEM_DEFS } from '@/lib/constants/items';
import type { FallingItem } from '@/lib/types';

export default function FallingItemView({ item }: { item: FallingItem }) {
  const def = ITEM_DEFS[item.kind];
  return (
    <div className={`falling-item kind-${item.kind}`} style={{ left: `${item.x}%`, top: `${item.y}%`, transform: `translate(-50%,-50%) rotate(${item.rotation}deg)` }} aria-hidden="true" title={def.label}>
      {def.emoji}
      {item.kind === 'golden' && <span className="sparkle">✨</span>}
    </div>
  );
}
