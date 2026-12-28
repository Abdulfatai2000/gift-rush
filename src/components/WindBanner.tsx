export default function WindBanner({ label }: { label: string }) {
  if (!label) return null;
  return <div className="banner wind-banner">{label}</div>;
}
