'use client';
import { useEffect, useRef, useState } from 'react';
import { drawShareCard } from '@/lib/share/card';
import { challengeText } from '@/lib/share/text';
import type { AchievementId, Mode } from '@/lib/types';

interface Props { name: string; score: number; mode: Mode; rank: number | null; achievements: AchievementId[]; gameLink: string; onGameLink: (link: string) => void; }
export default function SharePanel(p: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState('');
  const link = p.gameLink || (typeof window !== 'undefined' ? window.location.href : '');
  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    void drawShareCard(canvas, { name: p.name, score: p.score, mode: p.mode, rank: p.rank, achievements: p.achievements, link }).then(() => {
      if (!cancelled) setPreview(canvas.toDataURL('image/png'));
    });
    return () => { cancelled = true; };
  }, [p.name, p.score, p.mode, p.rank, p.achievements, link]);
  const blob = () => new Promise<Blob | null>((resolve) => canvasRef.current?.toBlob(resolve, 'image/png'));
  const download = async () => {
    const b = await blob(); if (!b) return;
    const url = URL.createObjectURL(b);
    const a = document.createElement('a'); a.href = url; a.download = 'gift-rush-score.png'; a.click();
    URL.revokeObjectURL(url); setStatus('Card downloaded ✓');
  };
  const share = async () => {
    const b = await blob(); if (!b) return;
    const file = new File([b], 'gift-rush-score.png', { type: 'image/png' });
    const text = challengeText(p.name, p.score, p.mode, link);
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], text, title: 'Gift Rush' }); setStatus('Shared ✓'); return; } catch { /* fall through */ }
    }
    await download();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(challengeText(p.name, p.score, p.mode, link)); setStatus('Copied ✓'); }
    catch { setStatus('Copy failed — long-press the text instead.'); }
  };
  return (
    <div className="share-panel">
      <canvas ref={canvasRef} className="share-canvas" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element -- data-URL preview */}
      {preview && <img className="share-preview" src={preview} alt="WhatsApp Status score card preview" />}
      <label className="name-entry"><span>Game link for the card</span>
        <input value={p.gameLink} onChange={(e) => p.onGameLink(e.target.value)} placeholder={link} inputMode="url" />
      </label>
      <div className="actions">
        <button type="button" className="btn primary" onClick={() => void share()}>Share to WhatsApp Status</button>
        <button type="button" className="btn" onClick={() => void download()}>Download PNG</button>
        <button type="button" className="btn" onClick={() => void copy()}>Copy challenge text + link</button>
      </div>
      {status && <p className="share-status" role="status">{status}</p>}
    </div>
  );
}
