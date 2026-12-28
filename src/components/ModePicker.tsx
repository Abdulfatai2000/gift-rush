import { MODE_CONFIG, MODES } from '@/lib/constants/modes';
import type { Mode } from '@/lib/types';

export default function ModePicker({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <div className="mode-picker" role="radiogroup" aria-label="Game mode">
      {MODES.map((m) => (
        <button key={m} type="button" role="radio" aria-checked={mode === m} className={mode === m ? 'mode active' : 'mode'} onClick={() => onChange(m)}>
          <strong>{MODE_CONFIG[m].label}</strong><span>{MODE_CONFIG[m].description}</span>
        </button>
      ))}
    </div>
  );
}
