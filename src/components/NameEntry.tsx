export default function NameEntry({ name, onChange }: { name: string; onChange: (n: string) => void }) {
  return (
    <label className="name-entry">
      <span>Your name</span>
      <input value={name} maxLength={24} onChange={(e) => onChange(e.target.value)} placeholder="Abdulfatai" autoComplete="name" />
    </label>
  );
}
