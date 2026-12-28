export default function LevelBanner({ level }: { level: number }) {
  if (level <= 1) return null;
  return <div className="banner level-banner" key={level}>Level {level} — faster!</div>;
}
