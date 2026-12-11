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

function tabletTexture() {
  return canvasTex(768, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#b59a72'); gr.addColorStop(.55, '#8f7859'); gr.addColorStop(1, '#6f5d47'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(441);
    for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(45,32,20,${r() * .12})`; c.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 2); }
    c.strokeStyle = 'rgba(45,32,20,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(70, 0); c.lineTo(120, 90); c.lineTo(95, 160); c.lineTo(150, 240); c.stroke(); c.beginPath(); c.moveTo(650, 512); c.lineTo(610, 420); c.lineTo(640, 350); c.stroke();
    c.strokeStyle = '#63e6ed'; c.shadowColor = '#41cfd8'; c.shadowBlur = 16; c.lineWidth = 8;
    for (let k = 0; k < 4; k++) { c.beginPath(); for (let x = 55; x <= w - 55; x += 8) { const y = 120 + k * 78 + Math.sin(x * .028 + k * .8) * 24; x === 55 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    // Engraved whale, fish and sonar rings from the approved prop reference.
    c.fillStyle = '#69e8ef'; c.beginPath(); c.ellipse(500, 235, 112, 48, -.08, 0, 7); c.fill(); c.beginPath(); c.moveTo(392, 230); c.lineTo(330, 185); c.lineTo(345, 270); c.closePath(); c.fill(); c.beginPath(); c.ellipse(565, 190, 30, 34, 0, 0, 7); c.fill();
    c.shadowBlur = 10; c.lineWidth = 6; for (const [x, y, s] of [[220,180,1],[285,300,.7],[180,330,.55]]) { c.beginPath(); c.ellipse(x, y, 34*s, 14*s, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x-30*s,y); c.lineTo(x-52*s,y-16*s); c.lineTo(x-52*s,y+16*s); c.closePath(); c.fill(); }
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(135, 250, 32 + i * 22, -.8, .8); c.stroke(); }
    c.shadowBlur = 0;
  });
}

function suraSkinTexture() {
  return canvasTex(1024, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12384f'); gr.addColorStop(.48, '#2c6c83'); gr.addColorStop(1, '#173f56'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(772);
    for (let i = 0; i < 2200; i++) { c.fillStyle = `rgba(150,230,240,${r() * .055})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); c.fill(); }
    c.strokeStyle = '#71f2f4'; c.shadowColor = '#42d9e8'; c.shadowBlur = 14; c.lineCap = 'round';
    for (let k = 0; k < 8; k++) { c.lineWidth = 3 + (k % 3); c.beginPath(); for (let x = 20; x <= w - 20; x += 10) { const y = 90 + k * 43 + Math.sin(x * .022 + k * .72) * 28 + Math.sin(x * .061 + k) * 8; x === 20 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); }
    for (let i = 0; i < 85; i++) { const x = 50 + r() * (w - 100), y = 70 + r() * (h - 140); c.fillStyle = `rgba(140,255,250,${.35 + r() * .55})`; c.beginPath(); c.arc(x, y, 1.5 + r() * 3.5, 0, 7); c.fill(); }
    c.shadowBlur = 0;
  });
}

function finGeometry(span = 6.5) {
  const s = new THREE.Shape();
  s.moveTo(1.4, 0); s.bezierCurveTo(1.0, span * .28, -.8, span * .62, -2.7, span); s.bezierCurveTo(-3.5, span * .82, -3.1, span * .48, -2.2, span * .22); s.bezierCurveTo(-1.5, span * .08, -.8, .05, 1.4, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .08, bevelThickness: .06, curveSegments: 18 });
  geo.rotateX(Math.PI / 2); return geo;
}

function tube(points, radius, mat, parent) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const m = mesh(new THREE.TubeGeometry(curve, 28, radius, 6, false), mat); parent.add(m); return m;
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
    const g = new THREE.Group(); const tex = tabletTexture();
    const slab = mesh(new RoundedBoxGeometry(3.15, 2.15, .42, 3, .16), M('#8d785c', { roughness: .95 })); slab.position.y = 1.08; g.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.86), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#67e8ef', emissiveIntensity: .85, roughness: .78 })); face.position.set(0, 1.08, .222); g.add(face);
    const frameMat = M('#b59a72', { roughness: .8, emissive: '#2a6c73', emissiveIntensity: .18 });
    box(3.0, .12, .12, frameMat, 0, 2.03, .25, g); box(3.0, .12, .12, frameMat, 0, .13, .25, g); box(.12, 1.95, .12, frameMat, -1.47, 1.08, .25, g); box(.12, 1.95, .12, frameMat, 1.47, 1.08, .25, g);
    for (const sx of [-1, 1]) for (const sy of [0, 1]) sph(.09, emissive('#69e8ef', 1.4), sx * 1.47, .18 + sy * 1.8, .3, g, 10);
    const light = new THREE.PointLight('#54ddea', 4.5, 7, 1.5); light.position.set(0, 1.2, 1.0); g.add(light);
    return { obj: g, update(t) { face.material.emissiveIntensity = .7 + .3 * Math.abs(Math.sin(t * 1.7)); light.intensity = 3.5 + 1.5 * Math.sin(t * 2.1); } };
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
    const g = new THREE.Group(); const skin = suraSkinTexture();
    const bodyMat = new THREE.MeshStandardMaterial({ map: skin, emissiveMap: skin, emissive: '#43c9d8', emissiveIntensity: .58, roughness: .36, metalness: .12 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: '#83b9c3', map: skin, emissive: '#1d5b6b', emissiveIntensity: .22, roughness: .52 });
    const glowMat = emissive('#7af5f2', 2.5); const darkMat = M('#07141d', { roughness: .22, metalness: .25 });
    const bodyGeo = new THREE.SphereGeometry(1, 48, 32); const bp = bodyGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); const taper = x < 0 ? .58 + .42 * (x + 1) : 1; bp.setY(i, bp.getY(i) * taper); bp.setZ(i, bp.getZ(i) * taper); }
    bodyGeo.computeVertexNormals(); const body = mesh(bodyGeo, bodyMat); body.scale.set(5.25, 2.12, 2.38); g.add(body);
    const belly = sph(1, bellyMat, .25, -.72, .05, g, 36); belly.scale.set(4.35, 1.18, 2.02);
    const head = sph(1, bodyMat, 4.25, .12, 0, g, 40); head.scale.set(2.28, 1.68, 1.98);
    const snout = sph(1, bodyMat, 5.55, -.22, 0, g, 32); snout.scale.set(1.38, .86, 1.55);
    const jaw = sph(1, bellyMat, 5.18, -.88, .02, g, 28); jaw.scale.set(1.78, .48, 1.48);
    for (const s of [-1, 1]) {
      // The reference depicts small, serene eyes; a soft luminous lid reads better than a cartoon eyeball.
      const socket = sph(.25, darkMat, 4.92, .46, s * 1.58, g, 18); socket.scale.set(1.15, .42, .32);
      const iris = sph(.085, emissive('#9be9ea', 1.0), 4.98, .43, s * 1.72, g, 14); iris.scale.set(1.1, .38, .25);
      tube([[4.68,.54,s*1.52],[4.91,.59,s*1.66],[5.18,.52,s*1.68]], .038, bodyMat, g);
      tube([[4.72,.39,s*1.55],[4.96,.35,s*1.7],[5.18,.4,s*1.69]], .018, glowMat, g);
      tube([[6.12,-.45,s*1.0],[5.72,-.66,s*1.28],[5.0,-.75,s*1.4],[4.32,-.61,s*1.28]], .032, darkMat, g);
      for (let i = 0; i < 7; i++) sph(.032 + (i % 2) * .012, glowMat, 5.5 + Math.sin(i * 1.3) * .45, .02 + Math.cos(i * 1.7) * .34, s * (1.37 - i * .012), g, 8);
      for (let i = 0; i < 5; i++) sph(.045, bellyMat, 5.35 + i * .16, -.98 + Math.sin(i) * .04, s * (.45 + i * .12), g, 8);
    }
    const fins = [];
    for (const s of [-1, 1]) {
      const fg = new THREE.Group(); fg.position.set(1.0, -.72, s * 1.72); g.add(fg);
      const fm = new THREE.MeshStandardMaterial({ map: skin, emissiveMap: skin, emissive: '#3ec7d6', emissiveIntensity: .72, roughness: .32, metalness: .08, transparent: true, opacity: .96, side: THREE.DoubleSide });
      const f = new THREE.Mesh(finGeometry(6.4), fm); f.scale.z = s; fg.add(f);
      tube([[1.25,.02,0],[.45,.04,s*1.9],[-1.1,.02,s*4.2],[-2.65,0,s*6.35]], .055, glowMat, fg);
      tube([[-.4,.03,s*.5],[-1.0,.02,s*2.2],[-2.0,.01,s*4.0]], .025, glowMat, fg);
      fins.push({ fg, s, fm });
      const pelvic = new THREE.Group(); pelvic.position.set(-2.0, -1.0, s * 1.45); g.add(pelvic); const pm = new THREE.Mesh(finGeometry(2.7), fm); pm.scale.z = s; pelvic.add(pm); fins.push({ fg: pelvic, s, fm, small: true });
    }
    const tail = new THREE.Group(); tail.position.set(-4.75, 0, 0); g.add(tail);
    const stem = sph(1, bodyMat, -1.25, 0, 0, tail, 28); stem.scale.set(2.35, .72, .78);
    for (const s of [-1, 1]) { const fluke = new THREE.Mesh(finGeometry(3.1), bodyMat); fluke.position.set(-1.4, .02, 0); fluke.scale.z = s; tail.add(fluke); tube([[-.1,.03,0],[-1.2,.02,s*1.4],[-2.7,0,s*3.0]], .04, glowMat, tail); }
    const dorsal = mesh(new THREE.ConeGeometry(.72, 1.75, 5), bodyMat); dorsal.position.set(-1.15, 2.12, 0); dorsal.rotation.z = -.28; g.add(dorsal);
    for (let k = -3; k <= 3; k++) tube([[4.4,-1.05,k*.28],[2.4,-1.55,k*.34],[0,-1.72,k*.38],[-2.4,-1.35,k*.3]], .025, bellyMat, g);
    const marks = [];
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const pts = []; for (let j = 0; j < 7; j++) { const x = -3.6 + i * 1.02 + j * .1; const y = .18 + Math.sin(j * .82 + i * .58) * .52; const z = s * (2.18 - Math.abs(x) * .035); pts.push([x,y,z]); } marks.push(tube(pts, .04, glowMat, g)); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; marks.push(sph(.065, glowMat, 4.25 + Math.cos(a) * 1.25, .15 + Math.sin(a) * 1.08, 1.55, g, 8)); }
    const light = new THREE.PointLight('#54ddea', 20, 28, 1.5); light.position.set(0, 1.2, 3.2); g.add(light);
    return { obj: g, update(t) {
      const fade = o.fadeAt == null ? 1 : Math.max(.08, 1 - Math.max(0, t - o.fadeAt) / 5); const pulse = .5 + .5 * Math.sin(t * 1.35);
      g.position.y += Math.sin(t * .62) * .22; g.position.x += Math.sin(t * .27) * .32; g.rotation.z = Math.sin(t * .42) * .018;
      tail.rotation.y = Math.sin(t * 1.05) * .3; tail.rotation.z = Math.sin(t * .72) * .09; head.rotation.z = Math.sin(t * .55) * .025; jaw.rotation.z = Math.sin(t * .8) * .018;
      fins.forEach(({ fg, s, fm, small }) => { fg.rotation.x = s * ((small ? .12 : .30) + Math.sin(t * (small ? 1.2 : .82) + (small ? .7 : 0)) * (small ? .07 : .14)); fg.rotation.z = Math.sin(t * .65 + s) * (small ? .025 : .055); fm.emissiveIntensity = fade * (.62 + .28 * pulse); });
      bodyMat.emissiveIntensity = fade * (.42 + .22 * pulse); glowMat.emissiveIntensity = fade * (1.8 + .9 * pulse); light.intensity = fade * (15 + 7 * pulse);
      marks.forEach((m, i) => { if (m.material?.emissiveIntensity != null) m.material.emissiveIntensity = fade * (1.5 + .8 * Math.abs(Math.sin(t * 1.7 + i * .27))); });
    } };
  },

  fish_school(o = {}) {
    const g = new THREE.Group(); const r = rng(o.seed || 9); const fishes = [];
    for (let i = 0; i < (o.n || 18); i++) { const f = new THREE.Group(); const mat = M(i % 3 ? '#67c7d8' : '#d8b56b', { roughness: .4 }); const b = sph(.16, mat, 0, 0, 0, f, 10); b.scale.set(1.8, .7, .55); const tail = mesh(new THREE.ConeGeometry(.14, .28, 3), mat); tail.rotation.z = Math.PI / 2; tail.position.x = -.32; f.add(tail); const base = new THREE.Vector3((r() - .5) * 12, (r() - .5) * 5, (r() - .5) * 10); f.position.copy(base); g.add(f); fishes.push({ f, base, ph: r() * 6, speed: .5 + r() }); }
    return { obj: g, update(t) { fishes.forEach(({ f, base, ph, speed }) => { f.position.x = base.x + Math.sin(t * .32 * speed + ph) * 2.2; f.position.y = base.y + Math.cos(t * .8 + ph) * .35; f.position.z = base.z + Math.sin(t * .22 + ph) * 1.2; f.rotation.y = Math.sin(t * .7 + ph) * .25; }); } };
  },
};
