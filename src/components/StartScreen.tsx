import type { Mode } from '@/lib/types';
import type { SkinId } from '@/lib/constants/skins';
import HowToPlay from './HowToPlay';
import ModePicker from './ModePicker';
import NameEntry from './NameEntry';
import SkinPicker from './SkinPicker';

interface Props {
  name: string; mode: Mode; skin: SkinId; bestScore: number; sound: boolean;
  onName: (n: string) => void; onMode: (m: Mode) => void; onSkin: (s: SkinId) => void;
  onSound: (on: boolean) => void; onStart: () => void;
}
export default function StartScreen(p: Props) {
  return (
    <div className="panel start-screen">
      <p className="kicker">🎄 60 seconds · 3 lives · combo x4</p>
      <h1>Gift Rush</h1>
      <p className="tagline">Catch the falling gifts. Dodge the coal. Beat your friends.</p>
      <NameEntry name={p.name} onChange={p.onName} />
      <ModePicker mode={p.mode} onChange={p.onMode} />
      <SkinPicker skin={p.skin} bestScore={p.bestScore} onChange={p.onSkin} />
      <label className="sound-toggle"><input type="checkbox" checked={p.sound} onChange={(e) => p.onSound(e.target.checked)} /> Sound effects</label>
      <button type="button" className="btn primary big" onClick={p.onStart}>Start catching 🎁</button>
      <HowToPlay />
    </div>
  );
}
