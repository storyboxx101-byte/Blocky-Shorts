// Project-specific 2D holographic overlays for Zyro Tales.
import { clamp, lerp, E } from './util.js';

const FONT = "'BS Black', 'BS Bold', 'Inter Display', sans-serif";

function panel(ctx, x, y, w, h, r, fill, stroke, lw = 4) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke();
}

export function drawCountdown(ctx, W, H, t, t0, from = 10, o = {}) {
  const age = t - t0; if (age < 0) return;
  const rate = o.rate ?? 1;
  const raw = o.zeroAt != null ? Math.max(0, from * (1 - t / o.zeroAt)) : Math.max(0, from - age * rate);
  const value = o.value != null ? o.value : Math.ceil(raw - 1e-6);
  const frac = o.value != null ? 0 : raw - Math.floor(raw);
  const pulse = o.value != null ? 1.055 : 1 + .055 * Math.exp(-frac * 9);
  const w = Math.min(W * .42, 390), h = 150, x = W / 2 - w / 2, y = H * .105;
  ctx.save();
  ctx.shadowColor = value <= 3 ? 'rgba(255,45,75,.65)' : 'rgba(255,75,95,.4)'; ctx.shadowBlur = 28;
  panel(ctx, x, y, w, h, 24, 'rgba(8,12,22,.82)', value <= 3 ? '#ff3b5c' : '#ff6b7f', 4);
  ctx.shadowColor = 'transparent';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffb3bd'; ctx.font = `800 ${Math.round(W * .022)}px ${FONT}`; ctx.fillText(o.label || 'TIME LEFT', W / 2, y + 28);
  ctx.translate(W / 2, y + 88); ctx.scale(pulse, pulse);
  ctx.font = `900 ${Math.round(W * .072)}px ${FONT}`; ctx.lineWidth = 10; ctx.strokeStyle = '#2a0610'; ctx.strokeText(`00:${String(value).padStart(2, '0')}`, 0, 0);
  ctx.fillStyle = value <= 3 ? '#ff3b5c' : '#ff667f'; ctx.fillText(`00:${String(value).padStart(2, '0')}`, 0, 0);
  ctx.restore();
  // A continuously draining track makes the timer legible even during slow-motion beats.
  const progress = o.value != null ? 1 : clamp(raw / Math.max(1, from), 0, 1);
  panel(ctx, x + 24, y + h - 20, w - 48, 6, 3, 'rgba(255,255,255,.12)', 'rgba(255,255,255,.06)', 1);
  if (progress > 0) panel(ctx, x + 24, y + h - 20, (w - 48) * progress, 6, 3, value <= 3 ? '#ff3b5c' : '#ff667f', value <= 3 ? '#ff3b5c' : '#ff667f', 1);
}

export function drawWarning(ctx, W, H, t, t0, dur = 3, o = {}) {
  const age = t - t0; if (age < 0 || age > dur) return;
  const fin = clamp(age / .18), fout = 1 - clamp((age - dur + .22) / .22);
  const s = lerp(.88, 1, E.out(fin)); const alpha = Math.min(fin, fout);
  const w = W * .84, h = H * .31, x = W / 2 - w / 2, y = H * .34;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(W / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-W / 2, -(y + h / 2));
  ctx.shadowColor = 'rgba(255,45,80,.55)'; ctx.shadowBlur = 34;
  panel(ctx, x, y, w, h, 28, 'rgba(7,17,28,.9)', '#ff3b5c', 5);
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(105,231,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 28, y + 66); ctx.lineTo(x + w - 28, y + 66); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#8beeff'; ctx.font = `800 ${Math.round(W * .027)}px ${FONT}`; ctx.fillText('SYSTEM WARNING', W / 2, y + 36);
  ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.round(W * .043)}px ${FONT}`; ctx.fillText('SAVE THE FORGOTTEN WORLD', W / 2, y + 112);
  ctx.fillStyle = '#ff667f'; ctx.font = `900 ${Math.round(W * .040)}px ${FONT}`; ctx.fillText('ALL OTHER WORLDS', W / 2, y + 172); ctx.fillText('WILL BE ERASED', W / 2, y + 220);
  ctx.fillStyle = '#9fb6c8'; ctx.font = `700 ${Math.round(W * .022)}px ${FONT}`; ctx.fillText('ONE CHOICE  •  NO UNDO', W / 2, y + h - 34);
  ctx.restore();
}

export function drawResetFlash(ctx, W, H, t, t0, dur = .35) {
  const age = t - t0; if (age < 0 || age > dur) return; const a = Math.sin(clamp(age / dur) * Math.PI);
  ctx.save(); ctx.globalAlpha = a * .8; ctx.fillStyle = '#bdf6ff'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a * .35; ctx.fillStyle = '#ff3b5c';
  for (let y = 0; y < H; y += 46) ctx.fillRect(0, y + Math.sin(y * .7) * 12, W, 5 + (y % 11)); ctx.restore();
}
