import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="shell"><div className="panel">
      <h1>Lost in the snow</h1>
      <p>That page drifted away.</p>
      <Link className="btn primary" href="/">Back to Gift Rush</Link>
    </div></main>
  );
}
