// Project-specific holographic props for Zyro Tales.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, mesh, box, cyl, sph, textPlane, fitText, emissive, rng } from './util.js';

function holoTexture(kind) {
  return (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h);
    if (kind === 'gold') { gr.addColorStop(0, '#5b3517'); gr.addColorStop(.55, '#f6b94a'); gr.addColorStop(1, '#fff0b0'); }
    else if (kind === 'friends') { gr.addColorStop(0, '#59b6ef'); gr.addColorStop(.6, '#b9ecff'); gr.addColorStop(1, '#69b94f'); }
    else { gr.addColorStop(0, '#07131f'); gr.addColorStop(.6, '#244b61'); gr.addColorStop(1, '#0a1824'); }
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(kind === 'gold' ? 71 : kind === 'friends' ? 72 : 73);
    if (kind === 'friends') {
      c.fillStyle = '#4f9a35'; c.fillRect(0, h * .68, w, h * .32);
      for (let i = 0; i < 7; i++) { c.fillStyle = ['#f2d0a4', '#a8d5e2', '#f7a8a8'][i % 3]; c.fillRect(i * w / 7, h * .45, w / 9, h * .28); c.fillStyle = '#8a3a2a'; c.beginPath(); c.moveTo(i * w / 7 - 4, h * .45); c.lineTo(i * w / 7 + w / 18, h * .3); c.lineTo(i * w / 7 + w / 9 + 4, h * .45); c.fill(); }
    } else {
      for (let i = 0; i < 18; i++) { const bw = 12 + r() * 28, bh = 35 + r() * h * .55, x = r() * w; c.fillStyle = kind === 'gold' ? 'rgba(72,42,18,.72)' : 'rgba(6,18,28,.8)'; c.fillRect(x, h - bh, bw, bh); c.fillStyle = kind === 'gold' ? 'rgba(255,240,176,.9)' : 'rgba(103,215,239,.65)'; for (let y = h - bh + 8; y < h - 6; y += 13) for (let xx = x + 4; xx < x + bw - 3; xx += 9) if (r() > .4) c.fillRect(xx, y, 3, 5); }
    }
    c.fillStyle = 'rgba(255,255,255,.14)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
  };
}

export const MULTIVERSE_PROPS = {
  selection_console(o = {}) {
    const g = new THREE.Group();
    const base = mesh(new RoundedBoxGeometry(5.2, 1.1, 2.4, 2, .22), M('#172b3b', { metalness: .7, roughness: .28 })); base.position.y = .55; g.add(base);
    const top = mesh(new RoundedBoxGeometry(4.6, .18, 1.9, 2, .12), M('#2b5268', { metalness: .55, roughness: .25 })); top.position.set(0, 1.18, 0); top.rotation.x = -.18; g.add(top);
    const ring = mesh(new THREE.TorusGeometry(1.25, .07, 8, 48), emissive('#ff3b5c', 2.2)); ring.position.set(0, 2.25, -.25); g.add(ring);
    const core = new THREE.Mesh(new THREE.CircleGeometry(1.05, 48), new THREE.MeshBasicMaterial({ color: '#ff3b5c', transparent: true, opacity: .16, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })); core.position.set(0, 2.25, -.24); g.add(core);
    for (const s of [-1, 1]) {
      const panel = textPlane(1.45, .72, (c, w, h) => { c.fillStyle = '#081723'; c.fillRect(0, 0, w, h); c.strokeStyle = s < 0 ? '#ffb347' : '#4bd7ff'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); fitText(c, [s < 0 ? 'WORLD A' : 'WORLD B'], w, h, { color: s < 0 ? '#ffd27a' : '#9beeff', maxSize: 62 }); }, { emissiveI: 1.0 });
      panel.position.set(s * 1.65, 1.65, .45); panel.rotation.x = -.35; g.add(panel);
    }
    const label = textPlane(2.4, .42, (c, w, h) => { c.fillStyle = '#07131d'; c.fillRect(0, 0, w, h); fitText(c, ['SELECT ONE UNIVERSE'], w, h, { color: '#ff8a9b', maxSize: 54 }); }, { emissiveI: .9 }); label.position.set(0, .72, 1.22); g.add(label);
    return { obj: g, update(t) { ring.rotation.z = t * .55; core.material.opacity = .12 + .07 * Math.sin(t * 4.5); } };
  },

  holo_world(o = {}) {
    const g = new THREE.Group(); const kind = o.kind || 'gold';
    const frame = M('#20475c', { metalness: .7, roughness: .25 }); box(4.4, 2.8, .16, frame, 0, 2.1, 0, g);
    const tex = holoTexture(kind); const mat = new THREE.MeshStandardMaterial({ map: (() => { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 320; tex(cv.getContext('2d'), cv.width, cv.height); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })(), emissive: '#ffffff', emissiveIntensity: .55, transparent: true, opacity: .88, roughness: .2, metalness: .1 });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 2.45), mat); pane.position.set(0, 2.1, .09); g.add(pane);
    const scan = box(3.9, .035, .02, emissive('#bdf6ff', 2.0), 0, 2.1, .12, g); scan.castShadow = false;
    const r = rng(kind === 'gold' ? 81 : 82); const shards = [];
    for (let i = 0; i < 7; i++) { const s = box(.12 + r() * .18, .12 + r() * .18, .08, emissive(i % 2 ? '#ffcf6a' : '#77e7ff', 1.6), (r() - .5) * 5, 1 + r() * 3, (r() - .5) * 1.5, g); shards.push({ s, ph: r() * 6 }); }
    return { obj: g, update(t) { scan.position.y = .95 + ((t * .55) % 2.3); mat.emissiveIntensity = .45 + .18 * Math.abs(Math.sin(t * 3.3)); shards.forEach(o => { o.s.rotation.x = t * .4 + o.ph; o.s.rotation.y = t * .3; }); } };
  },

  energy_shard(o = {}) {
    const g = new THREE.Group(); const m = M(o.color || '#63e6ff', { emissive: o.color || '#63e6ff', emissiveIntensity: 1.8, metalness: .4, roughness: .2 });
    const s = mesh(new THREE.OctahedronGeometry(.55 + (o.scale || 0) * .1, 0), m); s.scale.y = 2.2; g.add(s);
    return { obj: g, update(t) { g.rotation.y = t * .8; g.rotation.z = .25 * Math.sin(t * 1.7); } };
  },
};
