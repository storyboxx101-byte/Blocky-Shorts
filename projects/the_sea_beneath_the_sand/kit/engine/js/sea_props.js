// Project-specific props for The Sea Beneath the Sand.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, mesh, box, cyl, sph, canvasTex, textPlane, fitText, emissive, rng } from './util.js';

function parchmentTexture(kind = 'map') {
  return canvasTex(512, 384, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#ead6a5'); gr.addColorStop(.55, '#cda96d'); gr.addColorStop(1, '#b98b4f');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(kind === 'map' ? 41 : 42);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(80,45,20,${r() * .08})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
    c.strokeStyle = '#6f4b2a'; c.lineWidth = 5; c.strokeRect(18, 18, w - 36, h - 36);
    if (kind === 'map') {
      c.fillStyle = 'rgba(111,153,151,.22)'; c.beginPath(); c.moveTo(40, 250); c.bezierCurveTo(120, 120, 210, 300, 300, 170); c.bezierCurveTo(360, 80, 420, 190, 470, 95); c.lineTo(470, 330); c.bezierCurveTo(350, 280, 290, 350, 190, 300); c.bezierCurveTo(120, 270, 70, 330, 40, 290); c.closePath(); c.fill();
      c.strokeStyle = '#6b4a2d'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 280); c.bezierCurveTo(150, 160, 220, 310, 320, 190); c.bezierCurveTo(370, 130, 420, 220, 455, 150); c.stroke();
      c.setLineDash([8, 8]); c.beginPath(); c.moveTo(120, 320); c.lineTo(210, 230); c.lineTo(300, 260); c.lineTo(380, 180); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#7a2f24'; c.beginPath(); c.arc(300, 260, 12, 0, 7); c.fill(); c.strokeStyle = '#7a2f24'; c.lineWidth = 5; c.beginPath(); c.arc(300, 260, 22, 0, 7); c.stroke();
      c.fillStyle = '#5b3a20'; c.font = "700 24px 'BS Bold'"; c.fillText('NAMAR', 55, 70); c.font = "700 18px 'BS Bold'"; c.fillText('UNFINISHED', 330, 340);
    } else {
      c.fillStyle = '#4a6f70'; c.globalAlpha = .25; c.fillRect(0, 0, w, h); c.globalAlpha = 1;
      c.strokeStyle = '#59e6ef'; c.lineWidth = 8;
      for (let k = 0; k < 4; k++) { c.beginPath(); for (let x = 0; x <= w; x += 8) { const y = 80 + k * 62 + Math.sin(x * .035 + k) * 18; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
      c.fillStyle = '#69e8f2'; c.beginPath(); c.ellipse(330, 170, 92, 42, -.1, 0, 7); c.fill(); c.beginPath(); c.moveTo(245, 172); c.lineTo(190, 130); c.lineTo(205, 205); c.closePath(); c.fill();
      c.strokeStyle = '#69e8f2'; c.lineWidth = 7; c.beginPath(); c.arc(150, 250, 42, 0, 7); c.stroke(); c.beginPath(); c.arc(150, 250, 62, 0, 7); c.stroke();
    }
  });
}

export const SEA_PROPS = {
  staff(o = {}) { const g = new THREE.Group(); cyl(.055, .075, 4.4, M('#6b472b'), 0, 2.2, 0, g, 8); const top = mesh(new THREE.TorusGeometry(.28, .06, 7, 18, Math.PI * 1.6), M('#8a613c')); top.position.y = 4.35; g.add(top); return { obj: g, hold: { pos: [0, 0, .25], rot: [0, 0, 0] } }; },

  compass(o = {}) {
    const g = new THREE.Group(); const brass = M('#b98a35', { metalness: .85, roughness: .22 });
    const body = cyl(.52, .52, .16, brass, 0, 0, 0, g, 40); body.rotation.x = Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CircleGeometry(.44, 40), new THREE.MeshStandardMaterial({ color: '#f1dfb2', roughness: .65 })); face.position.z = .086; g.add(face);
    const ring = mesh(new THREE.TorusGeometry(.49, .045, 8, 40), brass); ring.position.z = .09; g.add(ring);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const tick = box(.018, .07, .012, M('#5b4324'), Math.sin(a) * .36, Math.cos(a) * .36, .098, g); tick.rotation.z = -a; }
    const needle = new THREE.Group(); needle.position.z = .11; g.add(needle);
    const n1 = mesh(new THREE.ConeGeometry(.075, .34, 3), M('#a52d2d')); n1.position.y = .14; n1.rotation.z = 0; needle.add(n1);
    const n2 = mesh(new THREE.ConeGeometry(.075, .34, 3), M('#334b5d')); n2.position.y = -.14; n2.rotation.z = Math.PI; needle.add(n2);
    sph(.055, brass, 0, 0, .12, g, 12);
    const loop = mesh(new THREE.TorusGeometry(.13, .028, 8, 20), brass); loop.position.y = .64; g.add(loop);
    return { obj: g, hold: { pos: [0, -.05, .58], rot: [-1.25, 0, 0] }, update(t) { needle.rotation.z = (o.pointDown ? Math.PI : .25) + Math.sin(t * 1.7) * .08; } };
  },

  map(o = {}) {
    const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ map: parchmentTexture('map'), roughness: .9, side: THREE.DoubleSide });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.95), mat); p.rotation.x = -Math.PI / 2; g.add(p);
    for (const s of [-1, 1]) { const roll = cyl(.11, .11, 2.05, M('#b98b4f'), s * 1.34, .02, 0, g, 16); roll.rotation.x = Math.PI / 2; }
    return { obj: g, hold: { pos: [0, 0, .62], rot: [-1.1, 0, 0] } };
  },

  tablet(o = {}) {
    const g = new THREE.Group(); const slab = mesh(new RoundedBoxGeometry(2.5, 1.7, .28, 2, .12), M('#8d785c', { roughness: .95 })); slab.position.y = .9; g.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.22, 1.42), new THREE.MeshStandardMaterial({ map: parchmentTexture('tablet'), emissiveMap: parchmentTexture('tablet'), emissive: '#5fdbe8', emissiveIntensity: .45, roughness: .9 })); face.position.set(0, .9, .151); g.add(face);
    return { obj: g, update(t) { face.material.emissiveIntensity = .35 + .2 * Math.abs(Math.sin(t * 2.2)); } };
  },

  shell(o = {}) {
    const g = new THREE.Group(); const shellMat = M('#e6d3ad', { roughness: .55 });
    const body = sph(.48, shellMat, 0, 0, 0, g, 22); body.scale.set(1.0, .82, 1.25);
    const spiral = mesh(new THREE.TorusGeometry(.28, .055, 8, 28, Math.PI * 1.75), emissive('#66e6ef', 1.8)); spiral.position.set(0, .02, .48); g.add(spiral);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const rib = mesh(new THREE.TorusGeometry(.42 + i * .012, .025, 6, 18, Math.PI * .8), M('#c9b184')); rib.rotation.set(.4, a, .3); rib.position.set(Math.sin(a) * .12, Math.cos(a) * .1, -.05); g.add(rib); }
    const glow = new THREE.PointLight('#5fe6f0', 4, 5, 1.6); glow.position.z = .5; g.add(glow);
    return { obj: g, hold: { pos: [0, -.05, .58], rot: [-1.15, 0, 0] }, update(t) { spiral.rotation.z = t * .35; glow.intensity = 3 + Math.sin(t * 4) * 1.2; } };
  },

  sura(o = {}) {
    const g = new THREE.Group(); const bodyMat = M('#2c5b73', { roughness: .42, metalness: .12, emissive: '#0b2733', emissiveIntensity: .22 }); const bellyMat = M('#4f7f91', { roughness: .55 }); const glowMat = emissive('#62e9f2', 2.8);
    const body = sph(1, bodyMat, 0, 0, 0, g, 36); body.scale.set(5.2, 2.15, 2.35);
    const belly = sph(1, bellyMat, .25, -.55, .15, g, 30); belly.scale.set(4.3, 1.35, 2.05);
    const head = sph(1, bodyMat, 4.35, .15, 0, g, 30); head.scale.set(2.25, 1.75, 2.0);
    const jaw = sph(1, bellyMat, 4.9, -.55, .1, g, 24); jaw.scale.set(1.55, .72, 1.55);
    // Blind, serene face: closed eyes and sensory jaw line.
    for (const s of [-1, 1]) { const eye = mesh(new THREE.TorusGeometry(.24, .045, 6, 18, Math.PI), glowMat); eye.position.set(4.95, .45, s * 1.25); eye.rotation.y = s * .9; g.add(eye); }
    const mouth = mesh(new THREE.TorusGeometry(.7, .035, 6, 24, Math.PI), glowMat); mouth.position.set(5.55, -.45, 0); mouth.rotation.y = Math.PI / 2; g.add(mouth);
    const tail = new THREE.Group(); tail.position.set(-4.6, 0, 0); g.add(tail);
    const stem = sph(1, bodyMat, -1.4, 0, 0, tail, 24); stem.scale.set(2.4, .85, .9);
    for (const s of [-1, 1]) { const fluke = sph(1, bodyMat, -3.1, .25, s * 1.15, tail, 22); fluke.scale.set(1.65, .28, 1.25); fluke.rotation.y = s * .42; }
    const fins = [];
    for (const s of [-1, 1]) { const f = sph(1, bodyMat, .4, -1.25, s * 2.25, g, 22); f.scale.set(1.9, .25, .85); f.rotation.y = s * .55; f.rotation.z = s * -.25; fins.push({ f, s }); }
    const dorsal = mesh(new THREE.ConeGeometry(.7, 1.8, 4), bodyMat); dorsal.position.set(-.8, 2.0, 0); dorsal.rotation.z = -.25; g.add(dorsal);
    // Luminous wave-like markings traced over the visible flank.
    const marks = [];
    for (let i = 0; i < 7; i++) {
      const pts = []; for (let j = 0; j < 7; j++) { const x = -3.6 + i * 1.05 + j * .12; const y = .35 + Math.sin(j * .8 + i * .55) * .55; const z = 2.18 - Math.abs(x) * .035; pts.push(new THREE.Vector3(x, y, z)); }
      const curve = new THREE.CatmullRomCurve3(pts); const m = mesh(new THREE.TubeGeometry(curve, 20, .055, 5, false), glowMat); g.add(m); marks.push(m); const farPts = pts.map(p => new THREE.Vector3(p.x, p.y, -p.z)); const far = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(farPts), 20, .055, 5, false), glowMat); g.add(far); marks.push(far);
    }
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const dot = sph(.09, glowMat, 4.2 + Math.cos(a) * 1.25, .2 + Math.sin(a) * 1.15, 1.65, g, 10); marks.push(dot); }
    const light = new THREE.PointLight('#54ddea', 16, 24, 1.5); light.position.set(0, 1, 3); g.add(light);
    g.scale.setScalar(o.scale || 1);
    return { obj: g, update(t) { tail.rotation.y = Math.sin(t * 1.25) * .22; tail.rotation.z = Math.sin(t * .9) * .06; fins.forEach(({ f, s }) => { f.rotation.z = s * (-.25 + Math.sin(t * 1.4) * .12); }); body.rotation.z = Math.sin(t * .7) * .025; const fade = o.fadeAt == null ? 1 : Math.max(.08, 1 - Math.max(0, t - o.fadeAt) / 5); marks.forEach((m, i) => { if (m.material?.emissiveIntensity != null) m.material.emissiveIntensity = fade * (1.5 + .8 * Math.abs(Math.sin(t * 1.8 + i * .3))); }); light.intensity = fade * (13 + 5 * Math.abs(Math.sin(t * 1.3))); } };
  },

  fish_school(o = {}) {
    const g = new THREE.Group(); const r = rng(o.seed || 9); const fishes = [];
    for (let i = 0; i < (o.n || 18); i++) { const f = new THREE.Group(); const mat = M(i % 3 ? '#67c7d8' : '#d8b56b', { roughness: .4 }); const b = sph(.16, mat, 0, 0, 0, f, 10); b.scale.set(1.8, .7, .55); const tail = mesh(new THREE.ConeGeometry(.14, .28, 3), mat); tail.rotation.z = Math.PI / 2; tail.position.x = -.32; f.add(tail); const base = new THREE.Vector3((r() - .5) * 12, (r() - .5) * 5, (r() - .5) * 10); f.position.copy(base); g.add(f); fishes.push({ f, base, ph: r() * 6, speed: .5 + r() }); }
    return { obj: g, update(t) { fishes.forEach(({ f, base, ph, speed }) => { f.position.x = base.x + Math.sin(t * .32 * speed + ph) * 2.2; f.position.y = base.y + Math.cos(t * .8 + ph) * .35; f.position.z = base.z + Math.sin(t * .22 + ph) * 1.2; f.rotation.y = Math.sin(t * .7 + ph) * .25; }); } };
  },
};
