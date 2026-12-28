export default function Snowfall() {
  const flakes = Array.from({ length: 42 }, (_, i) => ({
    left: (i * 37) % 100, size: 3 + (i % 4), delay: (i % 12) * 0.9, duration: 9 + (i % 7),
  }));
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f, i) => (
        <span key={i} style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.duration}s` }} />
      ))}
    </div>
  );
}
