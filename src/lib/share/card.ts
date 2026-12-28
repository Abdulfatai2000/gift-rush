import QRCode from 'qrcode';
import { ACHIEVEMENTS } from '../constants/achievements';
import { MODE_CONFIG } from '../constants/modes';
import { THEME } from '../constants/theme';
import type { AchievementId, Mode } from '../types';

export interface CardData { name: string; score: number; mode: Mode; rank: number | null; achievements: AchievementId[]; link: string; }

export async function drawShareCard(canvas: HTMLCanvasElement, data: CardData): Promise<void> {
  canvas.width = 1080; canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const grad = ctx.createLinearGradient(0, 0, 0, 1920);
  grad.addColorStop(0, THEME.emerald); grad.addColorStop(1, THEME.emeraldDeep);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = 'rgba(255,253,247,0.85)';
  for (let i = 0; i < 160; i++) {
    const x = (i * 197) % 1080; const y = (i * 331) % 1920;
    ctx.beginPath(); ctx.arc(x, y, 2 + (i % 4), 0, Math.PI * 2); ctx.fill();
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = THEME.goldSoft;
  ctx.font = '600 44px system-ui, sans-serif';
  ctx.fillText('🎄 MERRY CHRISTMAS 🎄', 540, 170);
  ctx.fillStyle = THEME.cream;
  ctx.font = '800 130px system-ui, sans-serif';
  ctx.fillText('GIFT RUSH', 540, 330);
  ctx.font = '400 190px system-ui, sans-serif';
  ctx.fillText('🦌🛷🎅', 540, 560);
  ctx.fillStyle = THEME.goldSoft;
  ctx.font = '600 52px system-ui, sans-serif';
  ctx.fillText(`${data.name} scored`, 540, 720);
  ctx.fillStyle = THEME.cream;
  ctx.font = '800 260px system-ui, sans-serif';
  ctx.fillText(data.score.toLocaleString(), 540, 990);
  ctx.font = '600 56px system-ui, sans-serif';
  ctx.fillStyle = THEME.goldSoft;
  ctx.fillText(`${MODE_CONFIG[data.mode].label} mode${data.rank ? ` · Rank #${data.rank}` : ''}`, 540, 1090);
  ctx.fillStyle = THEME.cream;
  ctx.font = '700 72px system-ui, sans-serif';
  ctx.fillText('Can you beat me? 🎁', 540, 1240);
  ctx.font = '500 44px system-ui, sans-serif';
  data.achievements.slice(0, 3).forEach((id, i) => {
    ctx.fillText(`${ACHIEVEMENTS[id].emoji} ${ACHIEVEMENTS[id].label}`, 540, 1340 + i * 62);
  });
  if (data.link) {
    try {
      const qr = document.createElement('canvas');
      await QRCode.toCanvas(qr, data.link, { width: 260, margin: 1, color: { dark: THEME.emeraldDeep, light: THEME.cream } });
      ctx.drawImage(qr, 410, 1500, 260, 260);
    } catch { /* link text below still works */ }
    ctx.fillStyle = THEME.goldSoft;
    ctx.font = '500 40px system-ui, sans-serif';
    const shown = data.link.length > 42 ? `${data.link.slice(0, 42)}…` : data.link;
    ctx.fillText(shown, 540, 1820);
  }
}
