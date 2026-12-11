// Reference-led environments for The Sea Beneath the Sand.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, mesh, box, cyl, sph, canvasTex, rng, emissive } from './util.js';

const sandTex = canvasTex(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e8bd72'); gr.addColorStop(1, '#b9823f'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(81); for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(90,50,15,${r() * .09})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1); } }, { repeat: 8 });
const stoneTex = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#b98b5b'; c.fillRect(0, 0, w, h); const r = rng(82); for (let y = 0; y < h; y += 42) for (let x = (y / 42 % 2) * 42 - 42; x < w; x += 84) { c.fillStyle = `hsl(${28 + r() * 7},${38 + r() * 12}%,${54 + r() * 10}%)`; c.fillRect(x + 3, y + 3, 78, 36); } }, { repeat: 3 });
const darkStoneTex = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#31434d'; c.fillRect(0, 0, w, h); const r = rng(83); for (let y = 0; y < h; y += 48) for (let x = (y / 48 % 2) * 48 - 48; x < w; x += 96) { c.fillStyle = `rgba(${60 + r() * 30},${78 + r() * 30},${88 + r() * 30},.55)`; c.fillRect(x + 3, y + 3, 90, 42); } }, { repeat: 3 });
const waterTex = canvasTex(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b9fb5'); gr.addColorStop(.55, '#0e607c'); gr.addColorStop(1, '#062f4b'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,245,255,.22)'; c.lineWidth = 3; for (let y = 0; y < h; y += 18) { c.beginPath(); for (let x = 0; x <= w; x += 8) { const yy = y + Math.sin(x * .04 + y) * 5; x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); } }, { repeat: 5 });

const sandstone = () => new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .92 });
const darkstone = () => new THREE.MeshStandardMaterial({ map: darkStoneTex, roughness: .9 });
const sand = () => new THREE.MeshStandardMaterial({ map: sandTex, roughness: 1 });
const glow = (color, intensity = 1.8) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: .25, metalness: .1 });

function tower(g, x, z, w, d, h, seed = 1, ruined = false, mat = sandstone()) {
  const t = new THREE.Group(); t.position.set(x, 0, z); g.add(t); const r = rng(seed);
  box(w, h, d, mat, 0, h / 2, 0, t);
  box(w + .35, .35, d + .35, M('#d3a46b', { roughness: .8 }), 0, h, 0, t);
  if (!ruined) { box(w * .72, 2.2 + r() * 2, d * .72, mat, 0, h + 1.2, 0, t); for (const s of [-1, 1]) box(.28, 1.1, .28, M('#8b613b'), s * w * .3, h + 2.6, 0, t); }
  else { const top = box(w * .55, .5, d * .7, mat, -w * .15, h + .1, 0, t); top.rotation.z = .18; }
  for (let y = 3; y < h - 1; y += 3.2) for (const s of [-1, 1]) { box(.55, 1.05, .08, M('#3c2b20', { emissive: '#ffb45c', emissiveIntensity: .42 }), s * w * .24, y, d / 2 + .05, t); }
  return t;
}

function house(g, x, z, w, d, h, seed = 1, mat = sandstone()) {
  const t = new THREE.Group(); t.position.set(x, 0, z); g.add(t); const r = rng(seed);
  box(w, h, d, mat, 0, h / 2, 0, t); box(w + .4, .3, d + .4, M('#d3a46b'), 0, h, 0, t);
  box(.9, 1.8, .1, M('#5d3b24'), 0, .9, d / 2 + .06, t);
  for (const s of [-1, 1]) box(.55, .75, .08, M('#35505a', { emissive: '#ffb45c', emissiveIntensity: .5 }), s * w * .27, h * .62, d / 2 + .06, t);
  if (r() > .45) { const aw = box(w * .8, .08, 1.8, M(['#b44f3f', '#3e7f86', '#c18a3d'][seed % 3], { roughness: 1 }), 0, h * .55, d / 2 + .8, t); aw.rotation.x = -.18; }
  return t;
}

function palm(g, x, z, s = 1, seed = 1) {
  const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); g.add(t); const r = rng(seed);
  let y = 0, xo = 0; for (let i = 0; i < 7; i++) { const seg = cyl(.18, .26, 1.15, M('#7b5734'), xo, y + .55, 0, t, 8); seg.rotation.z = -.07 * i; y += 1.02; xo += .08 * i; }
  for (let i = 0; i < 8; i++) { const leaf = new THREE.Group(); leaf.position.set(xo, y, 0); leaf.rotation.y = i / 8 * Math.PI * 2 + r() * .2; const l = box(.55, .07, 3.2, M('#4f8d3f', { roughness: 1 }), 0, 0, 1.45, leaf); l.rotation.x = .35 + r() * .25; t.add(leaf); }
  return t;
}

function arch(g, x, z, scale = 1, mat = sandstone()) {
  const a = new THREE.Group(); a.position.set(x, 0, z); a.scale.setScalar(scale); g.add(a);
  for (const s of [-1, 1]) { box(1.2, 6, 1.4, mat, s * 2.4, 3, 0, a); box(1.7, .5, 1.8, M('#c99a63'), s * 2.4, 6, 0, a); }
  box(6.0, 1.2, 1.5, mat, 0, 6.4, 0, a); box(6.6, .35, 1.8, M('#c99a63'), 0, 7.15, 0, a);
  return a;
}

function crystal(g, x, y, z, s = 1, color = '#5fe6ef') {
  const c = new THREE.Group(); c.position.set(x, y, z); c.scale.setScalar(s); g.add(c);
  for (let i = 0; i < 3; i++) { const m = mesh(new THREE.ConeGeometry(.28 + i * .08, 1.4 + i * .55, 5), glow(color, 1.7)); m.position.set((i - 1) * .35, .65 + i * .2, (i % 2) * .2); m.rotation.z = (i - 1) * -.22; c.add(m); }
  return c;
}

function seaPlant(g, x, y, z, s = 1, seed = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.scale.setScalar(s); g.add(p); const r = rng(seed);
  for (let i = 0; i < 5; i++) { const stem = box(.08, 1.0 + r() * 1.4, .08, glow(i % 2 ? '#4bd7cf' : '#7b8cff', 1.2), (r() - .5) * .7, .6, (r() - .5) * .7, p); stem.rotation.z = (r() - .5) * .5; const leaf = sph(.22, glow(i % 2 ? '#57e1d5' : '#8b9cff', 1.0), stem.position.x, 1.1 + r(), stem.position.z, p, 8); leaf.scale.set(.6, 1.8, .35); }
  return p;
}

function lightShaft(g, x, y, z, r = 2.5, h = 28) {
  const mat = new THREE.MeshBasicMaterial({ color: '#a8f3ff', transparent: true, opacity: .08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const m = mesh(new THREE.ConeGeometry(r, h, 18, 1, true), mat, false, false); m.position.set(x, y, z); g.add(m); return m;
}

function particles(g, n, color, seed, area, size = .08) {
  const r = rng(seed); const pts = []; for (let i = 0; i < n; i++) pts.push((r() - .5) * area[0], r() * area[1], (r() - .5) * area[2]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: .65, depthWrite: false, blending: THREE.AdditiveBlending })); g.add(p); return p;
}

function tube(points, radius, mat, parent) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const m = mesh(new THREE.TubeGeometry(curve, 32, radius, 7, false), mat); parent.add(m); return m;
}

function water(g, y = 0, size = 180) {
  const mat = new THREE.MeshStandardMaterial({ map: waterTex, color: '#5fc7d8', emissive: '#0b4b64', emissiveIntensity: .25, transparent: true, opacity: .86, roughness: .18, metalness: .25, side: THREE.DoubleSide });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(size, size, 40, 40), mat); p.rotation.x = -Math.PI / 2; p.position.y = y; p.receiveShadow = true; g.add(p); return { p, mat };
}

function ship(g, x, z, scale = 1, seed = 1) {
  const s = new THREE.Group(); s.position.set(x, 0, z); s.scale.setScalar(scale); s.rotation.y = seed * .7; g.add(s);
  const hull = mesh(new RoundedBoxGeometry(4.8, 1.2, 1.8, 2, .35), M('#5b3d28', { roughness: .85 })); hull.position.y = .7; s.add(hull);
  box(4.2, .18, 1.5, M('#8a613c'), 0, 1.35, 0, s); cyl(.08, .1, 5.2, M('#5b3d28'), 0, 3.6, 0, s, 8);
  const sail = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.0), new THREE.MeshStandardMaterial({ color: '#c9b58b', roughness: 1, side: THREE.DoubleSide })); sail.position.set(.2, 3.7, 0); s.add(sail);
  return s;
}

function rubble(g, x, z, seed = 1, count = 8, mat = sandstone()) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) { const b = box(.5 + r() * 1.4, .35 + r() * .8, .5 + r() * 1.2, mat, x + (r() - .5) * 6, .2 + r() * .25, z + (r() - .5) * 5, g); b.rotation.set(r() * .3, r() * Math.PI, r() * .25); }
}

function birdFlock(g, seed = 1) {
  const r = rng(seed); const birds = [];
  for (let i = 0; i < 9; i++) { const b = new THREE.Group(); const mat = M('#3a2c22'); const l = box(.7, .06, .12, mat, -.32, 0, 0, b); const rr = box(.7, .06, .12, mat, .32, 0, 0, b); l.rotation.z = .25; rr.rotation.z = -.25; b.position.set((r() - .5) * 20, 16 + r() * 8, -35 - r() * 30); g.add(b); birds.push({ b, l, rr, ph: r() * 6, base: b.position.clone() }); }
  return birds;
}

function gear(g, x, y, z, r = 3, seed = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr); const mat = M('#6c5942', { metalness: .55, roughness: .5 });
  const ring = mesh(new THREE.TorusGeometry(r, .35, 8, 32), mat); gr.add(ring);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const tooth = box(.55, 1.0, .5, mat, Math.sin(a) * (r + .35), Math.cos(a) * (r + .35), 0, gr); tooth.rotation.z = -a; }
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI; const spoke = box(.28, r * 1.7, .3, mat, 0, 0, 0, gr); spoke.rotation.z = a; }
  gr.userData = { seed }; return gr;
}

function eyeTexture() {
  return canvasTex(512, 512, (c, w, h) => {
    const cx = w / 2, cy = h / 2; const gr = c.createRadialGradient(cx, cy, 20, cx, cy, 250); gr.addColorStop(0, '#d9ffff'); gr.addColorStop(.18, '#6df2ef'); gr.addColorStop(.48, '#168fa9'); gr.addColorStop(.78, '#07536f'); gr.addColorStop(1, '#02131f'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(991); c.translate(cx, cy);
    for (let i = 0; i < 240; i++) { const a = r() * Math.PI * 2, r0 = 35 + r() * 70, r1 = 150 + r() * 100; c.strokeStyle = `rgba(${90 + r()*120},${220 + r()*35},255,${.12 + r()*.5})`; c.lineWidth = .7 + r() * 2.2; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.quadraticCurveTo(Math.cos(a + .12) * (r0 + r1) / 2, Math.sin(a + .12) * (r0 + r1) / 2, Math.cos(a) * r1, Math.sin(a) * r1); c.stroke(); }
    for (let i = 0; i < 7; i++) { c.strokeStyle = `rgba(150,255,250,${.16 - i*.015})`; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 70 + i * 24, 0, 7); c.stroke(); }
    c.setTransform(1, 0, 0, 1, 0, 0);
  });
}

function giantEye(g, x, y, z, scale = 1) {
  const e = new THREE.Group(); e.position.set(x, y, z); e.scale.setScalar(scale); g.add(e);
  const stone = M('#13232d', { roughness: .92, metalness: .05 }); const stone2 = M('#243b46', { roughness: .86 });
  const socket = sph(1, stone, 0, 0, 0, e, 40); socket.scale.set(7.4, 3.55, 1.65);
  const lidTop = new THREE.Group(), lidBottom = new THREE.Group(); e.add(lidTop, lidBottom);
  const topPts = [], botPts = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; topPts.push([Math.cos(a) * 6.2, Math.sin(a) * 2.75, 1.15]); botPts.push([Math.cos(a) * 6.2, -Math.sin(a) * 2.75, 1.15]); }
  tube(topPts, .48, stone2, lidTop); tube(botPts, .48, stone2, lidBottom);
  const rimMat = emissive('#4bd9e8', 1.1); tube(topPts.map(p => [p[0], p[1] - .12, p[2] + .28]), .07, rimMat, lidTop); tube(botPts.map(p => [p[0], p[1] + .12, p[2] + .28]), .07, rimMat, lidBottom);
  const tex = eyeTexture(); const irisMat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#59e6ef', emissiveIntensity: 1.6, roughness: .22, metalness: .1 });
  const iris = new THREE.Mesh(new THREE.CircleGeometry(2.45, 64), irisMat); iris.position.z = 1.72; e.add(iris);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(.72, 40), new THREE.MeshBasicMaterial({ color: '#01040a' })); pupil.scale.set(.58, 1.55, 1); pupil.position.z = 1.75; e.add(pupil);
  const cornea = sph(1, new THREE.MeshBasicMaterial({ color: '#8ff7ff', transparent: true, opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false }), 0, 0, 1.55, e, 32); cornea.scale.set(2.55, 2.55, .34);
  const rings = [];
  for (let i = 0; i < 3; i++) { const ring = mesh(new THREE.TorusGeometry(2.8 + i * .55, .035 + i * .012, 6, 72), emissive(i === 1 ? '#8ff7f2' : '#3bc9dc', 1.4 - i * .2)); ring.position.z = 1.62 + i * .03; e.add(ring); rings.push(ring); }
  const runes = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const r = 5.25; const rune = box(.18, .48, .12, emissive('#5fe6ef', 1.5), Math.cos(a) * r, Math.sin(a) * r * .48, 1.45, e); rune.rotation.z = a + Math.PI / 2; runes.push(rune); }
  const tendrils = [];
  for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1, y = -2.2 + Math.floor(i / 2) * 1.45; const pts = [[s*5.7,y,.2],[s*7.4,y+.4,.6],[s*8.7,y+1.2,.2],[s*10.2,y+2.0,-.4]]; const t = tube(pts, .16 + (i % 3) * .04, stone2, e); tendrils.push({ t, s, y, ph: i * .7 }); sph(.22, emissive('#4bd9e8', 1.2), s*10.2, y+2.0, -.4, e, 10); }
  const glow = new THREE.PointLight('#42d9e8', 1, 26, 1.4); glow.position.set(0, 0, 4); e.add(glow);
  return { e, iris, pupil, lidTop, lidBottom, rings, runes, tendrils, glow, update(t, open) {
    const oe = 1 - Math.pow(1 - open, 3); iris.scale.set(oe, oe, oe); pupil.scale.set(.58 * oe, 1.55 * oe, 1); cornea.material.opacity = .04 + .1 * oe;
    lidTop.position.y = oe * 2.35; lidBottom.position.y = -oe * 2.35; lidTop.rotation.z = -.08 * oe; lidBottom.rotation.z = .08 * oe;
    rings.forEach((r, i) => { r.rotation.z = t * (.08 + i * .035) * (i % 2 ? -1 : 1); r.material.emissiveIntensity = .5 + oe * (1.2 + .3 * Math.sin(t * 2 + i)); });
    runes.forEach((r, i) => { r.material.emissiveIntensity = .4 + oe * (1.1 + .5 * Math.sin(t * 2.4 + i * .6)); });
    tendrils.forEach(({ t, s, y, ph }) => { t.rotation.z = s * Math.sin(t * .7 + ph) * .035; t.rotation.y = Math.sin(t * .5 + ph) * .04; });
    irisMat.emissiveIntensity = .3 + oe * 1.5; glow.intensity = .3 + oe * 10;
  } };
}

export const SEA_SETS = {
  desert(opts = {}) {
    const g = new THREE.Group(); const r = rng(101);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(360, 360), sand()); ground.rotation.x = -Math.PI / 2; ground.position.y = -.12; ground.receiveShadow = true; g.add(ground);
    for (let i = 0; i < 30; i++) { const d = sph(12 + r() * 20, sand(), (r() - .5) * 250, -4 - r() * 5, -15 - r() * 150, g, 22); d.scale.set(1.8 + r() * 1.2, .32 + r() * .22, 1.1 + r() * 1.3); }
    // Foreground broken arches frame the opening shot like the approved environment reference.
    arch(g, -19, -7, 1.35); arch(g, 17, -16, 1.05); arch(g, -7, -31, .82); arch(g, 28, -43, .9);
    for (let i = 0; i < 14; i++) { const x = (r() - .5) * 105, z = -12 - r() * 70; const h = 1.5 + r() * 6; const col = box(1.2 + r(), h, 1.2 + r(), sandstone(), x, h / 2, z, g); col.rotation.z = (r() - .5) * .22; }
    rubble(g, -12, -10, 111, 12); rubble(g, 20, -25, 112, 10); rubble(g, 2, -42, 113, 8);
    // Distant Namar: stepped pyramid, towers and aqueducts half-lost in the haze.
    for (let i = 0; i < 5; i++) box(22 - i * 3.2, 2.4, 18 - i * 2.5, sandstone(), 0, 1.2 + i * 2.4, -104, g);
    for (let i = 0; i < 9; i++) { const x = -30 + i * 7.5, h = 8 + r() * 15; tower(g, x, -96 - r() * 14, 3.4 + r() * 2, 3.4 + r() * 2, h, 140 + i, i % 3 === 0); }
    for (const sx of [-1, 1]) { box(2.2, .7, 44, sandstone(), sx * 25, 6.5, -83, g); for (let z = -62; z > -104; z -= 7) { box(2.4, 6.5, 1.6, sandstone(), sx * 25, 3.25, z, g); const a = mesh(new THREE.TorusGeometry(1.8, .3, 6, 12, Math.PI), sandstone()); a.position.set(sx * 25, 5.6, z - 3); a.rotation.y = Math.PI / 2; g.add(a); } }
    ship(g, -31, -43, .85, 4); ship(g, 34, -62, .7, 7);
    for (let i = 0; i < 6; i++) palm(g, (r() - .5) * 95, -8 - r() * 70, .75 + r() * .55, i + 3);
    const dust = particles(g, 720, '#f4d29a', 102, [150, 22, 150], .075);
    const birds = birdFlock(g, 103);
    const rays = [lightShaft(g, -28, 24, -55, 3.5, 42), lightShaft(g, 21, 28, -72, 4.5, 48)];
    return { group: g, interior: false, spots: { center: { pos: [0, 0, 8] }, path: { pos: [0, 0, 18] }, ruins: { pos: [0, 0, -8] }, dune: { pos: [0, 0, 35] }, foreground: { pos: [-10, 0, 8] }, city: { pos: [0, 0, -70] } }, update(t) { dust.rotation.y = t * .016; dust.position.x = Math.sin(t * .1) * 4; birds.forEach(({ b, l, rr, ph, base }, i) => { b.position.x = base.x + Math.sin(t * .18 + ph) * 8; b.position.y = base.y + Math.sin(t * .5 + ph) * .7; b.position.z = base.z + Math.cos(t * .14 + ph) * 5; l.rotation.z = .2 + Math.sin(t * 5 + ph) * .28; rr.rotation.z = -.2 - Math.sin(t * 5 + ph) * .28; }); rays.forEach((m, i) => { m.material.opacity = .055 + .025 * Math.sin(t * .7 + i); }); }, setMood() {} };
  },

  workshop(opts = {}) {
    const g = new THREE.Group(); const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .9 })); floor.rotation.x = -Math.PI / 2; g.add(floor);
    box(24, 9, .7, sandstone(), 0, 4.5, -8, g); box(.7, 9, 20, sandstone(), -11.5, 4.5, 0, g); box(.7, 9, 20, sandstone(), 11.5, 4.5, 0, g);
    for (let x = -10; x <= 10; x += 4) box(.35, .45, 18, M('#6f4728'), x, 8.6, 0, g);
    const win = box(4.2, 4.8, .12, new THREE.MeshBasicMaterial({ color: '#fff0bd' }), 6.5, 5.0, -7.58, g); win.castShadow = false;
    for (const s of [-1, 1]) box(.25, 5.2, .35, M('#7b5332'), 6.5 + s * 2.25, 5.0, -7.4, g);
    box(4.8, .25, .35, M('#7b5332'), 6.5, 7.55, -7.4, g); box(4.8, .25, .35, M('#7b5332'), 6.5, 2.45, -7.4, g);
    // Map-covered wall with inked coastlines, closer to the approved workshop reference.
    const mapTex = canvasTex(512, 384, (c, w, h) => { c.fillStyle = '#d9bd86'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7b5934'; c.lineWidth = 5; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); for (let x = 30; x <= w - 30; x += 8) { const y = 70 + k * 72 + Math.sin(x * .035 + k * 1.7) * 28; x === 30 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } c.setLineDash([9, 7]); c.beginPath(); c.moveTo(70, 300); c.lineTo(180, 210); c.lineTo(300, 250); c.lineTo(430, 120); c.stroke(); c.setLineDash([]); c.fillStyle = '#8a3e2d'; c.beginPath(); c.arc(300, 250, 10, 0, 7); c.fill(); });
    const mapMat = new THREE.MeshStandardMaterial({ map: mapTex, roughness: .92 });
    for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.7), mapMat); p.position.set(-7.5 + (i % 3) * 2.7, 4.5 + Math.floor(i / 3) * 2.0, -7.56); p.rotation.z = (i % 2 ? 1 : -1) * .045; g.add(p); }
    // Worktable and shelves.
    box(6.4, .3, 3.2, M('#815231'), 0, 2.55, 1.5, g); for (const sx of [-2.8, 2.8]) for (const sz of [.3, 2.7]) box(.25, 2.55, .25, M('#5c3a24'), sx, 1.27, sz, g);
    for (const sx of [-8.8, 8.8]) { box(2.4, .25, 5.2, M('#6f4728'), sx, 1.4, -3.5, g); box(2.4, .25, 5.2, M('#6f4728'), sx, 3.4, -3.5, g); box(2.4, .25, 5.2, M('#6f4728'), sx, 5.4, -3.5, g); for (let i = 0; i < 9; i++) box(.35, .8 + (i % 3) * .15, .7, M(['#7b3f2f', '#3f6d75', '#b08a45'][i % 3]), sx - .7 + (i % 3) * .7, 1.9 + Math.floor(i / 3) * 2.0, -4.8 + (i % 2) * 1.3, g); }
    cyl(.9, .9, .18, M('#9a6a39'), 3.8, 2.82, 1.2, g, 24); const globe = sph(.72, M('#4f8fa0', { roughness: .5 }), 3.8, 3.65, 1.2, g, 22); globe.scale.y = 1.05;
    const rugTex = canvasTex(512, 320, (c, w, h) => { c.fillStyle = '#8f4f3f'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d7b17a'; c.lineWidth = 12; c.strokeRect(18, 18, w - 36, h - 36); c.lineWidth = 5; for (let x = 50; x < w - 40; x += 58) { c.beginPath(); c.moveTo(x, 55); c.lineTo(x + 24, 95); c.lineTo(x, 135); c.lineTo(x - 24, 95); c.closePath(); c.stroke(); } });
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.6), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .015, 4.0); g.add(rug);
    for (const s of [-1, 1]) box(.18, 5.2, .2, M('#7b5332'), 10.1 + s * .65, 2.6, -5.8, g); for (let y = .5; y < 5.2; y += .55) box(1.5, .12, .16, M('#9a6a39'), 10.1, y, -5.8, g);
    for (const [x, z, sc] of [[-9,-6,1],[9,-6,.8],[-8,3,.7]]) { const pot = sph(.55, M('#a86f43', { roughness: .85 }), x, .55 * sc, z, g, 16); pot.scale.set(sc, sc * 1.15, sc); cyl(.28 * sc, .36 * sc, .35 * sc, M('#8b5a36'), x, 1.05 * sc, z, g, 16); }
    const dust = particles(g, 260, '#ffe6ad', 103, [20, 8, 16], .05);
    const warm = new THREE.PointLight('#ffd28a', 32, 24, 1.4); warm.position.set(5.5, 6, -4); g.add(warm);
    const sunbeam = lightShaft(g, 5.8, 5.2, -5.5, 2.0, 9); sunbeam.material.opacity = .12;
    return { group: g, interior: true, spots: { table: { pos: [0, 0, 4.8] }, kavi: { pos: [0, 0, 6.5] }, window: { pos: [6.5, 0, -3] }, map: { pos: [0, 2.8, 1.5] } }, update(t) { dust.rotation.y = t * .015; sunbeam.material.opacity = .1 + .025 * Math.sin(t * .8); }, setMood() {} };
  },

  namar(opts = {}) {
    const g = new THREE.Group(); const r = rng(opts.awakening ? 121 : 104); const awakening = !!opts.awakening;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(280, 280), sand()); ground.rotation.x = -Math.PI / 2; ground.position.y = -.1; ground.receiveShadow = true; g.add(ground);
    for (let i = 0; i < 34; i++) { const x = (r() - .5) * 130, z = -12 - r() * 95; if (Math.abs(x) < 9 && z > -35) continue; const w = 5 + r() * 6, d = 5 + r() * 6, h = 6 + r() * 16; if (i % 5 === 0) tower(g, x, z, w, d, h + 6, i + 30, false); else house(g, x, z, w, d, h, i + 30); }
    // Central stepped pyramid and aqueducts.
    for (let i = 0; i < 5; i++) box(20 - i * 3, 2.2, 18 - i * 2.6, sandstone(), 0, 1.1 + i * 2.2, -48, g);
    tower(g, 0, -48, 5, 5, 24, 77, false);
    for (const sx of [-1, 1]) { box(3.2, .8, 58, sandstone(), sx * 19, 7.5, -28, g); for (let z = -4; z > -55; z -= 8) { box(3.4, 7.5, 2.0, sandstone(), sx * 19, 3.75, z, g); const a = mesh(new THREE.TorusGeometry(2.0, .35, 6, 14, Math.PI), sandstone()); a.position.set(sx * 19, 6.2, z - 3); a.rotation.y = Math.PI / 2; g.add(a); } }
    for (let i = 0; i < 10; i++) palm(g, (r() - .5) * 100, -8 - r() * 70, .8 + r() * .6, i + 50);
    const dust = particles(g, awakening ? 900 : 420, awakening ? '#8ff6ff' : '#f3d19a', 105, [140, 30, 130], awakening ? .11 : .07);
    if (awakening) { for (let i = 0; i < 18; i++) { const x = (r() - .5) * 80, z = -5 - r() * 60; const crack = box(.12, .05, 3 + r() * 8, glow('#59e8f4', 2.2), x, .03, z, g); crack.rotation.y = r() * Math.PI; } for (let i = 0; i < 6; i++) lightShaft(g, (r() - .5) * 70, 16, -20 - r() * 50, 2.5, 30); }
    return { group: g, interior: false, spots: { center: { pos: [0, 0, 12] }, square: { pos: [0, 0, 16] }, roof: { pos: [0, 8, 18] }, gate: { pos: [0, 0, -2] }, market: { pos: [12, 0, 10] } }, update(t) { dust.rotation.y = t * (awakening ? .05 : .012); dust.position.x = Math.sin(t * .12) * 4; }, setMood() {} };
  },

  well(opts = {}) {
    const g = new THREE.Group(); const r = rng(131); const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), sand()); ground.rotation.x = -Math.PI / 2; g.add(ground);
    for (let i = 0; i < 9; i++) arch(g, (i % 2 ? -1 : 1) * (8 + r() * 18), -7 - r() * 26, .7 + r() * .75);
    const well = new THREE.Group(); g.add(well);
    // Two courses of individual weathered blocks, not a torus, so Kavi never looks embedded in a tyre.
    for (let row = 0; row < 2; row++) for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + row * .1; const b = box(1.18, .62, .78, sandstone(), Math.sin(a) * 3.05, .48 + row * .64, Math.cos(a) * 3.05, well); b.rotation.y = a; if (i % 4 === 0) { const mark = box(.34, .05, .04, glow('#6fdce6', .7), Math.sin(a) * 3.46, .5 + row * .64, Math.cos(a) * 3.46, well); mark.rotation.y = a; } }
    cyl(2.48, 2.48, 2.2, new THREE.MeshBasicMaterial({ color: '#02070c' }), 0, .1, 0, well, 40);
    const deepWater = new THREE.Mesh(new THREE.CircleGeometry(2.35, 40), new THREE.MeshStandardMaterial({ color: '#0b5d78', emissive: '#0a84a3', emissiveIntensity: .8, roughness: .2, metalness: .3 })); deepWater.rotation.x = -Math.PI / 2; deepWater.position.y = -1.0; well.add(deepWater);
    for (const s of [-1, 1]) { box(.38, 5.4, .38, M('#6b472b'), s * 3.75, 2.7, 0, well); box(.55, .25, .55, M('#8a613c'), s * 3.75, 5.45, 0, well); }
    box(8.0, .38, .42, M('#6b472b'), 0, 5.25, 0, well); cyl(.055, .055, 5.2, M('#b99a68'), 0, 2.65, 0, well, 8);
    const rope = cyl(.045, .045, 4.1, M('#b99a68'), .15, 3.0, .1, well, 8); rope.rotation.z = .035;
    // Stone step and roots keep the foreground readable and separate from Kavi's mark.
    box(2.2, .45, 1.4, sandstone(), 4.6, .22, 3.9, g); box(1.7, .35, 1.2, sandstone(), 4.6, .58, 3.9, g);
    for (let i = 0; i < 7; i++) { const root = mesh(new THREE.TorusGeometry(.7 + r() * .8, .07, 5, 12, Math.PI * 1.2), M('#6f4c2d')); root.position.set((r() - .5) * 8, .05, 2.8 + r() * 2.2); root.rotation.set(Math.PI / 2, r() * Math.PI, 0); g.add(root); }
    rubble(g, -7, 4, 133, 10); rubble(g, 8, -4, 134, 8);
    const dust = particles(g, 300, '#f2cf95', 132, [80, 16, 80], .065);
    return { group: g, interior: false, spots: { center: { pos: [5.8, 0, 7.5] }, approach: { pos: [5.8, 0, 7.5] }, rim: { pos: [4.6, .75, 3.9] }, rope: { pos: [0, 0, 2] }, descent: { pos: [0, -2, 0] }, step: { pos: [4.6, .75, 3.9] } }, update(t) { dust.rotation.y = t * .012; deepWater.material.emissiveIntensity = .65 + .25 * Math.sin(t * 1.8); rope.rotation.z = .035 + Math.sin(t * .9) * .012; }, setMood() {} };
  },

  cavern(opts = {}) {
    const g = new THREE.Group(); const r = rng(141); const floor = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), darkstone()); floor.rotation.x = -Math.PI / 2; floor.position.y = -8; g.add(floor);
    for (let i = 0; i < 46; i++) { const side = i % 2 ? -1 : 1; const x = side * (7 + r() * 32), y = -4 + r() * 24, z = -8 - r() * 70; const rock = box(4 + r() * 8, 3 + r() * 8, 4 + r() * 8, darkstone(), x, y, z, g); rock.rotation.set(r() * .4, r() * .8, r() * .3); }
    for (let i = 0; i < 20; i++) crystal(g, (r() - .5) * 42, -5 + r() * 10, -5 - r() * 55, .6 + r() * 1.3, i % 3 ? '#59e4ef' : '#7d9dff');
    // Fossil reliefs.
    for (const [x, z] of [[-8, -12], [9, -20]]) { const fossil = new THREE.Group(); fossil.position.set(x, 1, z); g.add(fossil); for (let i = 0; i < 6; i++) { const v = sph(.45, M('#8fa7a3'), (i - 2.5) * .55, Math.sin(i) * .3, 0, fossil, 10); v.scale.set(1, .7, .25); } const skull = sph(.65, M('#8fa7a3'), 2.0, .1, 0, fossil, 12); skull.scale.set(1.2, .7, .3); }
    const falls = []; for (let i = 0; i < 6; i++) { const mat = new THREE.MeshBasicMaterial({ color: '#75dceb', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 14), mat); f.position.set((r() - .5) * 40, 3, -10 - r() * 45); g.add(f); falls.push(f); }
    const mist = particles(g, 420, '#8deaf4', 142, [80, 25, 90], .08); const cyan = new THREE.PointLight('#4ed9ef', 32, 55, 1.3); cyan.position.set(0, 4, -10); g.add(cyan);
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 8] }, ledge: { pos: [0, 0, 5] }, tunnel: { pos: [0, -2, -8] }, crystal: { pos: [-5, 0, -2] } }, update(t) { falls.forEach((f, i) => { f.material.opacity = .12 + .06 * Math.sin(t * 2 + i); }); mist.rotation.y = t * .02; cyan.intensity = 28 + 8 * Math.sin(t * 1.7); }, setMood() {} };
  },

  ocean(opts = {}) {
    const g = new THREE.Group(); const r = rng(151); const w = water(g, 0, 220);
    // Cavern ceiling and pillars frame the water.
    for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; const rad = 38 + r() * 35; const rock = box(8 + r() * 12, 6 + r() * 12, 8 + r() * 12, darkstone(), Math.sin(a) * rad, 18 + r() * 18, Math.cos(a) * rad - 25, g); rock.rotation.set(r() * .5, r(), r() * .4); }
    for (let i = 0; i < 18; i++) { const x = (r() - .5) * 90, z = -15 - r() * 75; const h = 8 + r() * 24; box(3 + r() * 4, h, 3 + r() * 4, darkstone(), x, h / 2 - 2, z, g); if (i % 3 === 0) tower(g, x, z, 3.5, 3.5, h + 4, i + 60, true, darkstone()); }
    for (let i = 0; i < 26; i++) seaPlant(g, (r() - .5) * 70, .1, -5 - r() * 65, .7 + r() * 1.2, i + 70);
    for (let i = 0; i < 7; i++) lightShaft(g, (r() - .5) * 55, 18, -15 - r() * 55, 2 + r() * 2, 34);
    const fish = particles(g, 260, '#8fe8f2', 152, [90, 16, 90], .09); const bubbles = particles(g, 180, '#bdf8ff', 153, [70, 20, 70], .07);
    const glowLight = new THREE.PointLight('#4bd9e8', 36, 70, 1.3); glowLight.position.set(0, 10, -20); g.add(glowLight);
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 12] }, ledge: { pos: [0, 1.2, 10] }, water: { pos: [0, 0, 2] }, deep: { pos: [0, 0, -20] } }, update(t) { w.mat.map.offset.y = t * .018; w.mat.map.offset.x = Math.sin(t * .12) * .02; w.p.position.y = Math.sin(t * .7) * .06; fish.rotation.y = t * .018; bubbles.position.y = (t * .35) % 8; glowLight.intensity = 30 + 10 * Math.sin(t * 1.4); }, setMood() {} };
  },

  drowned_city(opts = {}) {
    const g = new THREE.Group(); const r = rng(161); const w = water(g, 0, 180);
    for (let i = 0; i < 20; i++) { let x = (r() - .5) * 95; const z = -10 - r() * 80; const h = 7 + r() * 22; if (Math.abs(x) < 8 && z > -30) x += Math.sign(x || 1) * 10; tower(g, x, z, 3 + r() * 3, 3 + r() * 3, h, i + 80, true, darkstone()); }
    for (let i = 0; i < 5; i++) ship(g, (r() - .5) * 55, -15 - r() * 55, .7 + r() * .6, i + 2);
    for (let i = 0; i < 7; i++) { const x = -32 + i * 11; box(8, .6, 3, darkstone(), x, 4 + (i % 2) * 2, -28 - (i % 3) * 8, g); }
    for (let i = 0; i < 28; i++) seaPlant(g, (r() - .5) * 75, .1, -5 - r() * 70, .6 + r() * 1.1, i + 90);
    // A low, clear altar for the tablet; rubble is pushed to the sides so prop and actor never merge.
    cyl(2.0, 2.35, .42, darkstone(), 0, .21, .3, g, 8); cyl(1.75, 1.95, .18, M('#526b73', { roughness: .8 }), 0, .5, .3, g, 8);
    rubble(g, -6.5, 1.5, 163, 9, darkstone()); rubble(g, 6.8, -.5, 164, 10, darkstone()); rubble(g, 2.5, -5.5, 165, 7, darkstone());
    const altarGlow = new THREE.PointLight('#4bd9e8', 5, 8, 1.5); altarGlow.position.set(0, 1.4, 1.2); g.add(altarGlow);
    const fish = particles(g, 320, '#83e5ee', 162, [100, 18, 100], .085);
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 10] }, street: { pos: [0, 0, 7] }, tablet: { pos: [3.4, 0, 3.8] }, ship: { pos: [12, 0, -8] }, deep: { pos: [0, 0, -22] } }, update(t) { w.mat.map.offset.y = t * .02; w.p.position.y = Math.sin(t * .8) * .05; fish.rotation.y = t * .025; altarGlow.intensity = 4 + 2 * Math.sin(t * 2.1); }, setMood() {} };
  },

  sura_chamber(opts = {}) {
    const g = new THREE.Group(); const r = rng(171); const w = water(g, 0, 140);
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; const rad = 25 + r() * 25; const rock = box(7 + r() * 8, 8 + r() * 12, 7 + r() * 8, darkstone(), Math.sin(a) * rad, 8 + r() * 14, Math.cos(a) * rad - 15, g); rock.rotation.set(r(), r(), r()); }
    arch(g, -15, -18, 1.35, darkstone()); arch(g, 15, -22, 1.2, darkstone()); arch(g, 0, -34, 1.6, darkstone());
    for (const [x, z, s] of [[-12,-10,1.2],[12,-12,1.0],[-18,-28,.9],[18,-30,1.1]]) { const fossil = new THREE.Group(); fossil.position.set(x, 2.4, z); fossil.scale.setScalar(s); g.add(fossil); for (let i = 0; i < 7; i++) { const v = sph(.42, M('#6f9298', { emissive: '#1c5965', emissiveIntensity: .25 }), (i - 3) * .48, Math.sin(i * .7) * .25, 0, fossil, 10); v.scale.set(1, .65, .25); } const skull = sph(.62, M('#6f9298'), 2.1, .1, 0, fossil, 12); skull.scale.set(1.2, .7, .3); }
    const floorRing = mesh(new THREE.TorusGeometry(8.5, .08, 6, 64), glow('#4ed9e8', 1.2)); floorRing.rotation.x = Math.PI / 2; floorRing.position.set(0, .08, -8); g.add(floorRing);
    for (let i = 0; i < 22; i++) seaPlant(g, (r() - .5) * 54, .1, -5 - r() * 48, .8 + r(), i + 100);
    for (let i = 0; i < 8; i++) lightShaft(g, (r() - .5) * 40, 16, -10 - r() * 40, 1.8, 30);
    const motes = particles(g, 500, '#71f2f4', 172, [70, 22, 70], .1); const light = new THREE.PointLight('#4fe0ea', 40, 60, 1.3); light.position.set(0, 8, -5); g.add(light);
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 14] }, ledge: { pos: [0, 1.0, 10] }, deep: { pos: [0, 0, -10] } }, update(t) { w.mat.map.offset.y = t * .014; motes.rotation.y = t * .025; light.intensity = 34 + 10 * Math.sin(t * 1.2); floorRing.rotation.z = t * .035; floorRing.material.emissiveIntensity = .9 + .35 * Math.sin(t * 1.6); }, setMood() {} };
  },

  machine(opts = {}) {
    const g = new THREE.Group(); const r = rng(181); const floor = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), darkstone()); floor.rotation.x = -Math.PI / 2; floor.position.y = -.2; g.add(floor);
    const gears = [gear(g, -7, 8, -12, 4.2, 1), gear(g, 0, 11, -15, 5.4, 2), gear(g, 7, 8, -12, 4.2, 3)];
    for (const s of [-1, 1]) { box(4, 18, 5, darkstone(), s * 13, 9, -18, g); box(5, 1, 6, M('#6f5a42'), s * 13, 18, -18, g); }
    const gateL = new THREE.Group(); gateL.position.set(-5, 0, -25); g.add(gateL); box(5, 14, 2, darkstone(), 0, 7, 0, gateL);
    const gateR = new THREE.Group(); gateR.position.set(5, 0, -25); g.add(gateR); box(5, 14, 2, darkstone(), 0, 7, 0, gateR);
    const vortex = new THREE.Mesh(new THREE.CircleGeometry(7.5, 48), new THREE.MeshBasicMaterial({ color: '#02070d', side: THREE.DoubleSide })); vortex.position.set(0, 7, -26); g.add(vortex);
    const ring = mesh(new THREE.TorusGeometry(7.7, .35, 8, 48), glow('#ff5b57', 1.8)); ring.position.set(0, 7, -25.8); g.add(ring);
    box(12, .3, 30, new THREE.MeshStandardMaterial({ map: waterTex, color: '#3b9fb3', emissive: '#0b3f55', emissiveIntensity: .3, roughness: .2 }), 0, .05, -10, g);
    for (let i = 0; i < 16; i++) crystal(g, (r() - .5) * 55, .2, -5 - r() * 45, .5 + r(), i % 2 ? '#ff6b5f' : '#59dce8');
    const debris = []; for (let i = 0; i < 20; i++) { const m = box(.4 + r() * 1.4, .3 + r() * .8, .4 + r() * 1.2, darkstone(), (r() - .5) * 45, 2 + r() * 16, -5 - r() * 35, g); debris.push({ m, y: m.position.y, ph: r() * 6, rx: m.rotation.x }); }
    const red = new THREE.PointLight('#ff3f4f', 42, 55, 1.3); red.position.set(0, 10, -12); g.add(red); const fill = new THREE.PointLight('#63d9e8', 26, 30, 1.4); fill.position.set(0, 4.5, 5); g.add(fill);
    const streams = [];
    for (let i = 0; i < 18; i++) { const sm = new THREE.MeshBasicMaterial({ color: i % 3 ? '#61dbe9' : '#bdfaff', transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); const smesh = new THREE.Mesh(new THREE.CylinderGeometry(.025, .09, 7, 5), sm); const a = i / 18 * Math.PI * 2, rad = 1.6 + (i % 4) * 1.1; g.add(smesh); streams.push({ m: smesh, a, rad, speed: 1.1 + (i % 3) * .35, off: (i % 5) * 1.3 }); }
    const swirls = [];
    for (let i = 0; i < 7; i++) { const pts = []; for (let j = 0; j <= 36; j++) { const a = j / 36 * Math.PI * 3.6, rad = 2.2 + j / 36 * 6; pts.push([Math.cos(a) * rad, Math.sin(a) * rad, Math.sin(a * .7) * .7]); } const sw = tube(pts, .018 + i * .004, emissive(i % 2 ? '#68e7f0' : '#3d9fb5', .9), g); sw.position.set(0, 7, -25.5); swirls.push(sw); }
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 10] }, console: { pos: [0, 0, 4] }, ledge: { pos: [0, 1.2, 8] }, gate: { pos: [0, 0, -18] } }, update(t, o = {}) {
      gears.forEach((gr, i) => { gr.rotation.z = t * (.12 + i * .04) * (o.stop ? .15 : 1); }); ring.rotation.z = t * .3; red.intensity = 30 + 14 * Math.sin(t * 4);
      debris.forEach(d => { d.m.position.y = d.y + Math.sin(t * 1.2 + d.ph) * .8; d.m.rotation.x = d.rx + t * .18; });
      const closing = o.close != null ? o.close : Math.min(1, Math.max(0, (t - 208) / 10)); gateL.position.x = -5 - closing * 5; gateR.position.x = 5 + closing * 5; vortex.scale.setScalar(1 - closing * .75); ring.material.emissiveIntensity = 1.8 * (1 - closing) + .2;
      const drain = o.drain != null ? o.drain : t > 145 && t < 213 ? 1 : 0; vortex.rotation.z = -t * 1.2; vortex.material.color.set(t > 209 ? '#0a2430' : '#02070d');
      streams.forEach(({ m, a, rad, speed, off }) => { const p = ((t * speed + off) % 7) / 7; m.position.set(Math.cos(a + p * .7) * rad * (1 - p * .45), 7 + p * 6, -25.2 + Math.sin(a + p * .7) * rad * (1 - p * .45)); m.rotation.z = Math.cos(a + p * .7) * .24; m.rotation.x = Math.sin(a + p * .7) * .24; m.scale.y = .5 + drain * (.7 + p * .8); m.material.opacity = drain * (.12 + .2 * (1 - p)); });
      swirls.forEach((sw, i) => { sw.rotation.z = t * (.28 + i * .045) * (i % 2 ? -1 : 1); sw.material.emissiveIntensity = drain * (.55 + .35 * Math.sin(t * 1.8 + i)) + .08; });
    }, setMood() {} };
  },

  abyss(opts = {}) {
    const g = new THREE.Group(); const w = water(g, -4, 180); const r = rng(191);
    for (let i = 0; i < 22; i++) { const x = (r() - .5) * 100, z = -15 - r() * 85; const h = 12 + r() * 28; box(3 + r() * 5, h, 3 + r() * 5, darkstone(), x, 2 + r() * 8, z, g); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (9 + i * 4.5), z = -29 - i * 3.5, h = 10 + i * 2.5; box(2.2, h, 2.2, darkstone(), x, h / 2 - 2, z, g); box(2.8, .45, 2.8, M('#36515c'), x, h - 2, z, g); const rune = box(.12, 1.2, .08, glow('#4bd9e8', 1.2), x, h * .55, z + 1.15, g); rune.rotation.z = s * .2; }
    const eye = giantEye(g, 0, 4, -36, 1.65);
    const shafts = [lightShaft(g, -8, 15, -30, 2.2, 32), lightShaft(g, 8, 17, -34, 2.8, 36)];
    const motes = particles(g, 420, '#59dce8', 192, [90, 28, 90], .08);
    const halo = mesh(new THREE.TorusGeometry(10.5, .05, 6, 96), emissive('#3bc9dc', .8)); halo.position.set(0, 4, -34.5); g.add(halo);
    const auraMat = new THREE.MeshBasicMaterial({ color: '#42d9e8', transparent: true, opacity: .025, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); const aura = new THREE.Mesh(new THREE.RingGeometry(11, 15, 96), auraMat); aura.position.set(0, 4, -35); g.add(aura);
    return { group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 12] }, deep: { pos: [0, 0, -18] } }, update(t) { w.mat.map.offset.y = t * .008; motes.rotation.y = t * .012; motes.rotation.z = Math.sin(t * .08) * .03; const open = Math.min(1, Math.max(.001, (t - 246.85) / 1.55)); eye.update(t, open); halo.rotation.z = t * .025; halo.material.emissiveIntensity = .25 + open * 1.1; aura.scale.setScalar(.96 + open * .055 + Math.sin(t * 1.5) * .008); auraMat.opacity = .015 + open * .05; shafts.forEach((m, i) => { m.material.opacity = .04 + open * (.08 + .02 * Math.sin(t + i)); }); }, setMood() {} };
  },
};
