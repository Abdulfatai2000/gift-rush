export default function PauseOverlay({ onResume }: { onResume: () => void }) {
  return (
    <div className="pause-overlay">
      <p>Paused</p>
      <button type="button" className="btn primary" onClick={onResume}>Resume</button>
    </div>
  );
}
