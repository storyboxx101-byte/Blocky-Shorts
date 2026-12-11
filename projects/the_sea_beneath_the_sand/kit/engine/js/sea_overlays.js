// Subtle cinematic overlays for The Sea Beneath the Sand.
import { clamp } from './util.js';

export function drawSongWaves(ctx, W, H, t, t0, dur = 2.6, o = {}) {
  const age = t - t0; if (age < 0 || age > dur) return;
  const cx = W * (o.x ?? .5), cy = H * (o.y ?? .52);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) {
    const a = age - i * .18; if (a < 0) continue;
    const k = clamp(a / 1.8); const r = (80 + k * Math.max(W, H) * .7) * (o.scale || 1);
    ctx.globalAlpha = (1 - k) * .38; ctx.strokeStyle = o.color || '#79f4f2'; ctx.lineWidth = 5 + (1 - k) * 8;
    ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .62, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

export function drawPulse(ctx, W, H, t, t0, dur = .8, o = {}) {
  const age = t - t0; if (age < 0 || age > dur) return; const k = clamp(age / dur);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = (1 - k) * .55; ctx.strokeStyle = o.color || '#bdfcff'; ctx.lineWidth = 8 * (1 - k) + 2;
  const cx = W * (o.x ?? .5), cy = H * (o.y ?? .5), r = 40 + k * Math.max(W, H) * .65;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
