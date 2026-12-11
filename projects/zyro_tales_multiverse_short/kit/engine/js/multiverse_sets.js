// Project-specific cinematic worlds for Zyro Tales. Kept separate from the reusable kit.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, mesh, box, cyl, sph, rng, canvasTex, textPlane, fitText, emissive } from './util.js';

const glow = (color, intensity = 1.6) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: .25, metalness: .15 });
const glass = (color, intensity = .35) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: .18, metalness: .55 });
const addGlowStrip = (g, w, h, d, color, x, y, z, intensity = 1.8) => {
  const m = box(w, h, d, glow(color, intensity), x, y, z, g);
  m.castShadow = false;
  return m;
};

function cityWindowTexture(base, light, seed = 1) {
  return canvasTex(256, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, base); gr.addColorStop(1, '#07101f'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    const r = rng(seed); c.fillStyle = light;
    for (let y = 14; y < h - 10; y += 18) for (let x = 10; x < w - 8; x += 18) if (r() > .38) c.fillRect(x, y, 7, 9);
  });
}

function tower(g, x, z, w, d, h, color, light, seed) {
  const t = new THREE.Group(); t.position.set(x, 0, z); g.add(t);
  const mat = new THREE.MeshStandardMaterial({ map: cityWindowTexture(color, light, seed), emissive: '#ffffff', emissiveMap: cityWindowTexture(color, light, seed), emissiveIntensity: .55, roughness: .22, metalness: .5 });
  const b = mesh(new RoundedBoxGeometry(w, h, d, 2, .18), mat); b.position.y = h / 2; t.add(b);
  box(w + .25, .35, d + .25, M('#d7e6f2', { metalness: .7, roughness: .25 }), 0, h, 0, t);
  if (h > 22) { cyl(.12, .18, 5, M('#9fb5c5', { metalness: .8 }), 0, h + 2.5, 0, t, 8); sph(.22, glow('#ff4d5e', 2.5), 0, h + 5, 0, t, 10); }
  return t;
}

function tree(g, x, z, s = 1, color = '#43a853') {
  const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); g.add(t);
  cyl(.28, .38, 2.6, M('#755034'), 0, 1.3, 0, t, 8);
  for (let i = 0; i < 4; i++) sph(1.25 + (i % 2) * .25, M(color, { flatShading: true }), (i % 2 - .5) * 1.1, 3.5 + (i >> 1) * .75, (i % 3 - 1) * .55, t, 9);
  return t;
}

function house(g, x, z, color, roof, seed = 1) {
  const h = new THREE.Group(); h.position.set(x, 0, z); g.add(h); const r = rng(seed);
  const W = 6.5 + r() * 1.8, H = 4.6 + r() * 1.2;
  box(W, H, 5.6, M(color), 0, H / 2, 0, h);
  const rf = mesh(new THREE.ConeGeometry(W * .78, 2.8, 4), M(roof, { flatShading: true })); rf.position.y = H + 1.4; rf.rotation.y = Math.PI / 4; rf.scale.z = .86; h.add(rf);
  box(1.25, 2.4, .12, M('#70452f'), -W * .22, 1.2, 2.86, h);
  const winMat = glass('#bfe8ff', .25);
  for (const sx of [-W * .28, W * .28]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), winMat); p.position.set(sx, H * .62, 2.87); h.add(p); box(1.45, .12, .16, M('#f7f2e7'), sx, H * .62 + .72, 2.9, h); }
  return h;
}

function flyingCar(color, seed = 1) {
  const g = new THREE.Group(); const r = rng(seed);
  const body = mesh(new RoundedBoxGeometry(3.4, .65, 1.55, 2, .25), M(color, { metalness: .45, roughness: .22 })); body.position.y = .2; g.add(body);
  const canopy = mesh(new RoundedBoxGeometry(1.8, .5, 1.3, 2, .2), glass('#9fe8ff', .5)); canopy.position.set(-.2, .7, 0); g.add(canopy);
  for (const s of [-1, 1]) addGlowStrip(g, .18, .16, 1.1, '#66e6ff', 1.55, .2, s * .45, 2.2);
  const trail = mesh(new THREE.ConeGeometry(.35, 2.4, 12), new THREE.MeshBasicMaterial({ color: '#55dfff', transparent: true, opacity: .28, blending: THREE.AdditiveBlending, depthWrite: false })); trail.rotation.z = Math.PI / 2; trail.position.x = -2.6; g.add(trail);
  g.userData = { phase: r() * Math.PI * 2, speed: 2.5 + r() * 2.2, lane: 10 + r() * 12, z: -18 - r() * 28 };
  return g;
}

function portal(g, x, y, z, radius, color, seed = 1) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  const ringMat = glow(color, 2.4);
  const ring = mesh(new THREE.TorusGeometry(radius, .28, 12, 72), ringMat); p.add(ring);
  const ring2 = mesh(new THREE.TorusGeometry(radius * .86, .08, 8, 64), glow('#ffffff', 1.8)); ring2.rotation.z = .2; p.add(ring2);
  const diskMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .13, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
  const disk = new THREE.Mesh(new THREE.CircleGeometry(radius * .82, 64), diskMat); p.add(disk);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(radius * .62, 64), new THREE.MeshBasicMaterial({ color: '#07101f', transparent: true, opacity: .78, side: THREE.DoubleSide })); inner.position.z = -.03; p.add(inner);
  const r = rng(seed); const pts = [];
  for (let i = 0; i < 90; i++) { const a = r() * Math.PI * 2, rr = radius * (.25 + r() * .7); pts.push(Math.cos(a) * rr, Math.sin(a) * rr, .1 + r() * .3); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const particles = new THREE.Points(pg, new THREE.PointsMaterial({ color, size: .18, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); p.add(particles);
  p.userData = { ring, ring2, disk, diskMat, particles, phase: r() * 6 };
  return p;
}

function energyLink(g, a, b, color) {
  const mid = a.clone().lerp(b, .5); mid.y += 3.5;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const tube = mesh(new THREE.TubeGeometry(curve, 36, .09, 6, false), glow(color, 2.2)); g.add(tube);
  const tube2 = mesh(new THREE.TubeGeometry(curve, 36, .025, 5, false), glow('#ffffff', 2.4)); g.add(tube2);
  return tube;
}

function ruinedBuilding(g, x, y, z, seed) {
  const r = rng(seed); const b = new THREE.Group(); b.position.set(x, y, z); b.rotation.set((r() - .5) * .12, (r() - .5) * .5, (r() - .5) * .18); g.add(b);
  const w = 3.5 + r() * 3, h = 4 + r() * 7, d = 3 + r() * 3;
  box(w, h, d, M('#394652', { roughness: .9 }), 0, h / 2, 0, b);
  for (let i = 0; i < 3; i++) { const px = (r() - .5) * w * .7, py = 1.2 + r() * (h - 1.5); box(.65, 1.0, .08, emissive(i === 0 ? '#e7b65b' : '#163444', i === 0 ? .8 : .1), px, py, d / 2 + .05, b); }
  const broken = box(w * .55, .35, d * .8, M('#2a343d'), -w * .18, h + .1, 0, b); broken.rotation.z = .28;
  return b;
}

export const MULTIVERSE_SETS = {
  multiverse_city(opts = {}) {
    const g = new THREE.Group(); const r = rng(212);
    const ground = mesh(new THREE.PlaneGeometry(260, 260), M('#07101b', { metalness: .45, roughness: .32 }), false, true); ground.rotation.x = -Math.PI / 2; ground.position.y = -.15; g.add(ground);
    // A centred luminous boulevard gives the opening a strong vanishing point.
    box(9, .08, 110, M('#0c1c2b', { metalness: .55, roughness: .28 }), 0, -.08, -35, g);
    for (const x of [-4.4, 4.4]) addGlowStrip(g, .07, .035, 105, '#48d9ff', x, .01, -35, 2.0);
    for (let z = 4; z > -85; z -= 8) box(8.6, .025, .05, M('#18384b', { emissive: '#12384b', emissiveIntensity: .45 }), 0, .01, z, g);
    // Deliberately mirrored skyline: every hero tower has an identical twin.
    const pairs = [
      [11.5, -7, 6.0, 7.0, 34], [17.5, -18, 5.5, 6.0, 27], [24, -29, 7.0, 8.0, 38],
      [31, -41, 6.0, 7.0, 30], [13.5, -44, 5.0, 6.0, 22], [29, -10, 5.0, 6.0, 19],
      [37, -24, 7.5, 8.0, 33], [42, -52, 6.5, 7.5, 27],
    ];
    pairs.forEach(([x, z, w, d, h], i) => {
      for (const side of [-1, 1]) tower(g, side * x, z, w, d, h, i % 3 ? '#142b43' : '#2b2140', i % 4 ? '#67d9ff' : '#ffb65c', i + 11);
    });
    // Parallel elevated rails replace the old horizontal bars that crossed the portals.
    for (const x of [-6.4, 6.4]) {
      box(3.0, .42, 92, M('#182838', { metalness: .65, roughness: .3 }), x, 6.2, -38, g);
      addGlowStrip(g, .10, .06, 92, '#48d9ff', x + (x < 0 ? 1.35 : -1.35), 6.48, -38, 2.1);
      for (let z = 2; z > -82; z -= 12) box(.35, 6.0, .35, M('#334b5e', { metalness: .6 }), x, 3.0, z, g);
    }
    // Foreground hero platform and symmetrical framing lights.
    cyl(5.2, 5.8, .5, M('#172635', { metalness: .7, roughness: .28 }), 0, .05, 8, g, 48);
    const platformRing = mesh(new THREE.TorusGeometry(4.7, .07, 8, 64), glow('#ff3b55', 2.0)); platformRing.rotation.x = Math.PI / 2; platformRing.position.set(0, .34, 8); g.add(platformRing);
    for (const x of [-5.6, 5.6]) { box(.16, 3.8, .16, glow('#ff3b55', 1.8), x, 1.9, 9.5, g); sph(.24, glow('#ff6b7f', 2.4), x, 3.9, 9.5, g, 10); }
    // Three universes overhead, perfectly balanced around the central portal.
    const portals = [
      portal(g, -14, 22, -32, 6.8, '#ffb347', 31),
      portal(g, 0, 27, -41, 8.0, '#4bd7ff', 32),
      portal(g, 14, 22, -32, 6.8, '#7be36c', 33),
    ];
    energyLink(g, new THREE.Vector3(-14, 22, -32), new THREE.Vector3(0, 27, -41), '#ff4d6d');
    energyLink(g, new THREE.Vector3(0, 27, -41), new THREE.Vector3(14, 22, -32), '#ff4d6d');
    energyLink(g, new THREE.Vector3(-14, 22, -32), new THREE.Vector3(14, 22, -32), '#ff4d6d');
    const beamMat = new THREE.MeshBasicMaterial({ color: '#67ddff', transparent: true, opacity: .10, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = mesh(new THREE.CylinderGeometry(.18, 1.1, 31, 16, 1, true), beamMat); beam.position.set(0, 15.5, -30); g.add(beam);
    // Mirrored fracture lines and debris keep the centre corridor clear.
    const crackPts = [];
    for (let i = 0; i < 9; i++) { const x = 7 + r() * 31, y = 30 + r() * 25, dx = (r() - .5) * 9, dy = (r() - .5) * 8; for (const side of [-1, 1]) crackPts.push(side * x, y, -58, side * (x + dx), y + dy, -58); }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(crackPts, 3)); const cracks = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: '#ff3b6b', transparent: true, opacity: .75 })); g.add(cracks);
    const debris = [];
    for (let i = 0; i < 12; i++) { const x = 9 + r() * 34, y = 8 + r() * 25, z = -12 - r() * 40, w = .4 + r() * 1.4, h = .25 + r() * .7, d = .4 + r() * 1.2, ph = r() * 6; for (const side of [-1, 1]) { const m = box(w, h, d, M(i % 3 ? '#334455' : '#5b3040', { metalness: .4, roughness: .6 }), side * x, y, z, g); m.rotation.set(r() * 3, r() * 3, r() * 3); debris.push({ m, y, ph }); } }
    const redLight = new THREE.PointLight('#ff2f55', 45, 70, 1.4); redLight.position.set(0, 18, -18); g.add(redLight);
    const blueLight = new THREE.PointLight('#39cfff', 34, 60, 1.4); blueLight.position.set(-16, 16, -20); g.add(blueLight);
    const blueLight2 = new THREE.PointLight('#39cfff', 34, 60, 1.4); blueLight2.position.set(16, 16, -20); g.add(blueLight2);
    return {
      group: g, interior: false, spots: { center: { pos: [0, 0, 8] }, left: { pos: [-3.2, 0, 8] }, right: { pos: [3.2, 0, 8] }, overlook: { pos: [0, 0, 2] } },
      update(t) {
        portals.forEach((p, i) => { p.userData.ring.rotation.z = t * (.16 + i * .04); p.userData.ring2.rotation.z = -t * .28; p.userData.particles.rotation.z = t * .11; p.userData.diskMat.opacity = .11 + .05 * Math.sin(t * 2.8 + i); });
        debris.forEach(d => { d.m.position.y = d.y + Math.sin(t * .9 + d.ph) * .8; d.m.rotation.x += .002; d.m.rotation.y += .0025; });
        cracks.material.opacity = .45 + .35 * Math.abs(Math.sin(t * 3.4));
        beamMat.opacity = .07 + .05 * Math.abs(Math.sin(t * 2.1));
        redLight.intensity = 38 + 14 * Math.sin(t * 5.2);
      },
      setMood() {},
    };
  },

  golden_city(opts = {}) {
    const g = new THREE.Group(); const r = rng(404);
    const ground = mesh(new THREE.PlaneGeometry(240, 240), M('#b97822', { metalness: .65, roughness: .18 }), false, true); ground.rotation.x = -Math.PI / 2; ground.position.y = -.1; g.add(ground);
    for (let i = 0; i < 22; i++) { const x = (r() - .5) * 100, z = -12 - r() * 70; if (Math.abs(x) < 9 && z > -30) continue; const h = 14 + r() * 34; tower(g, x, z, 4 + r() * 5, 4 + r() * 5, h, i % 2 ? '#5c3d1d' : '#3b2b3d', '#ffd27a', i + 70); }
    // Floating islands.
    const islands = []; for (let i = 0; i < 7; i++) { const x = (r() - .5) * 80, y = 14 + r() * 20, z = -20 - r() * 45; const island = new THREE.Group(); island.position.set(x, y, z); g.add(island); cyl(4 + r() * 3, .8 + r() * 1.5, 1.2, M('#8b642e', { roughness: .8 }), 0, 0, 0, island, 7); const top = cyl(4 + r() * 3, 4 + r() * 3, .25, M('#e7bd62', { roughness: .7 }), 0, .7, 0, island, 7); top.castShadow = false; islands.push({ island, y, ph: r() * 6 }); }
    // Elevated golden roads.
    for (const z of [-10, -27]) { box(110, .5, 3.4, M('#f3d38a', { metalness: .55, roughness: .25 }), 0, 7, z, g); addGlowStrip(g, 110, .07, .14, '#fff0b0', 0, 7.32, z + 1.55, 2.3); }
    const cars = []; for (let i = 0; i < 7; i++) { const c = flyingCar(i % 2 ? '#f6c453' : '#fff1c7', i + 90); g.add(c); cars.push(c); }
    const warm = new THREE.PointLight('#ffbf5c', 55, 80, 1.3); warm.position.set(0, 18, -15); g.add(warm);
    return {
      group: g, interior: false, spots: { center: { pos: [0, 0, 8] }, overlook: { pos: [0, 0, 2] }, left: { pos: [-5, 0, 7] }, right: { pos: [5, 0, 7] } },
      update(t) { cars.forEach(c => { const d = c.userData; c.position.set(((t * d.speed + d.phase * 10) % 100) - 50, d.lane, d.z); c.rotation.y = 0; }); islands.forEach(o => o.island.position.y = o.y + Math.sin(t * .5 + o.ph) * .6); },
      setMood() {},
    };
  },

  friends_world(opts = {}) {
    const g = new THREE.Group(); const r = rng(505);
    const grass = mesh(new THREE.PlaneGeometry(240, 240), M('#ffffff', { map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#67b84f'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 120; i++) c.fillRect(r() * w, r() * h, 2, 5); }), roughness: 1 }), false, true); grass.rotation.x = -Math.PI / 2; g.add(grass);
    box(240, .06, 8, M('#48525c', { roughness: .9 }), 0, .02, 0, g);
    for (let x = -70; x < 70; x += 7) box(3.5, .02, .22, M('#f5e6b8'), x, .06, 0, g);
    const cols = ['#f2d0a4', '#a8d5e2', '#f7a8a8', '#c7e9b0', '#f5e6a8', '#d6c1f0'];
    for (let i = 0; i < 8; i++) house(g, -35 + i * 10, -13 - (i % 2) * 2, cols[i % cols.length], ['#8a3a2a', '#3a4a6a', '#5a3a2a'][i % 3], i + 101);
    for (let i = 0; i < 16; i++) tree(g, -45 + i * 6 + r() * 2, -22 - r() * 10, .9 + r() * .5, i % 3 ? '#3f9e3a' : '#59b84b');
    // Town square and fountain.
    cyl(8, 8, .18, M('#d9c9a5', { roughness: .9 }), 0, .08, 7, g, 48);
    cyl(2.2, 2.5, .8, M('#c7b58f', { roughness: .85 }), 0, .45, 7, g, 32);
    cyl(1.9, 1.9, .08, glass('#5ec8f0', .15), 0, .9, 7, g, 32);
    cyl(.35, .55, 1.8, M('#d8c8a4'), 0, 1.7, 7, g, 20); cyl(1.1, .7, .25, M('#e6d7b5'), 0, 2.65, 7, g, 24);
    // Playground.
    const pg = new THREE.Group(); pg.position.set(14, 0, 7); g.add(pg);
    box(5.5, .25, 5.5, M('#d9a94b', { roughness: .9 }), 0, .15, 0, pg);
    for (const sx of [-1.8, 1.8]) for (const sz of [-1.8, 1.8]) cyl(.09, .11, 3.6, M('#e35b4f'), sx, 1.9, sz, pg, 8);
    box(4.2, .22, 4.2, M('#f6c85c'), 0, 3.65, 0, pg); const roof = mesh(new THREE.ConeGeometry(3.2, 1.4, 4), M('#e35b4f')); roof.position.y = 4.75; roof.rotation.y = Math.PI / 4; pg.add(roof);
    const slide = box(1.1, .18, 4.6, M('#4db7e8', { metalness: .25, roughness: .35 }), 0, 1.8, 3.2, pg); slide.rotation.x = -.55;
    for (const sx of [-2.2, 2.2]) { cyl(.06, .06, 3.2, M('#5b6670'), sx, 1.7, -2.8, pg, 8); box(1.1, .12, .55, M('#8a5a3a'), sx, 1.0, -2.8, pg); }
    // Benches and lamps.
    for (const [x, z, yaw] of [[-8, 8, .4], [8, 10, -.5], [-12, 3, 1.2]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = yaw; g.add(b); box(2.8, .18, .8, M('#9a683d'), 0, .9, 0, b); box(2.8, .7, .14, M('#9a683d'), 0, 1.4, -.36, b); for (const s of [-1.1, 1.1]) box(.14, .9, .6, M('#4b5158'), s, .45, 0, b); }
    const sun = new THREE.PointLight('#ffe6a8', 40, 50, 1.2); sun.position.set(-8, 16, 8); g.add(sun);
    return {
      group: g, interior: false, spots: { center: { pos: [0, 0, 8] }, square: { pos: [0, 0, 7] }, park: { pos: [14, 0, 7] }, home: { pos: [-10, 0, -7] }, left: { pos: [-4, 0, 8] }, right: { pos: [4, 0, 8] } },
      walkZone: { x: [-22, 22], z: [-8, 4] }, crowd: { center: [0, 0, 12], yaw: 180 },
      update(t) { const water = g.children.find(o => o.isMesh && o.geometry?.type === 'CylinderGeometry' && Math.abs(o.position.y - .9) < .01); if (water) water.rotation.y = t * .2; },
      setMood() {},
    };
  },

  forgotten_world(opts = {}) {
    const g = new THREE.Group(); const r = rng(606);
    // Main broken platform.
    cyl(10, 8.5, 1.4, M('#35434f', { roughness: .92 }), 0, -.7, 5, g, 9);
    cyl(7.8, 7.8, .12, M('#536473', { roughness: .85 }), 0, .05, 5, g, 9);
    const path = []; for (let i = 0; i < 9; i++) { const z = 1 - i * 3.1, x = Math.sin(i * .8) * 1.4, y = -.2 - i * .18; const p = box(3.2 - i * .12, .35, 2.2, M(i % 2 ? '#455665' : '#3c4c5b', { roughness: .9 }), x, y, z, g); p.rotation.y = Math.sin(i) * .12; path.push(p); }
    // Distant islands and ruins.
    for (let i = 0; i < 12; i++) { let x = (r() - .5) * 70; const z = -12 - r() * 55, y = -3 + r() * 12; if (Math.abs(x) < 7 && z > -38) x += Math.sign(x || 1) * 9; const island = cyl(3 + r() * 5, .8 + r() * 2, 1.2, M('#2f3d49', { roughness: 1 }), x, y, z, g, 7); island.rotation.z = (r() - .5) * .2; if (i % 2) ruinedBuilding(g, x, y + .6, z, i + 200); }
    for (let i = 0; i < 7; i++) ruinedBuilding(g, (i % 2 ? -1 : 1) * (8 + r() * 10), -.2, -2 - r() * 24, i + 250);
    // Scattered lights.
    const lights = []; for (let i = 0; i < 16; i++) { const x = (r() - .5) * 36, z = -4 - r() * 38; const m = box(.12, .12, .12, emissive(i % 3 ? '#67d7ef' : '#e7b65b', 2.2), x, .4 + r() * 5, z, g); lights.push({ m, ph: r() * 6 }); }
    const debris = []; for (let i = 0; i < 28; i++) { let x = (r() - .5) * 55; const z = -5 - r() * 45; if (Math.abs(x) < 5 && z > -26) x += Math.sign(x || 1) * 8; const m = box(.3 + r() * 1.5, .2 + r() * .7, .3 + r() * 1.3, M('#40515f', { roughness: .95 }), x, 1 + r() * 18, z, g); m.rotation.set(r() * 4, r() * 4, r() * 4); debris.push({ m, y: m.position.y, ph: r() * 6 }); }
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), new THREE.MeshBasicMaterial({ color: '#6f9fb5', transparent: true, opacity: .06, depthWrite: false, side: THREE.DoubleSide })); mist.position.set(0, 5, -28); g.add(mist);
    const cyan = new THREE.PointLight('#59c9e8', 28, 45, 1.3); cyan.position.set(0, 8, -8); g.add(cyan);
    return {
      group: g, interior: false, spots: { center: { pos: [0, 0, 5] }, path: { pos: [0, 0, -2] }, friend: { pos: [0, 0, -15] }, left: { pos: [-4, 0, 4] }, right: { pos: [4, 0, 4] } },
      update(t) { debris.forEach(d => { d.m.position.y = d.y + Math.sin(t * .45 + d.ph) * .8; d.m.rotation.x += .001; d.m.rotation.z += .0014; }); lights.forEach(l => l.m.material.emissiveIntensity = 1.3 + 1.2 * Math.abs(Math.sin(t * 1.7 + l.ph))); mist.material.opacity = .045 + .025 * Math.sin(t * .35); },
      setMood() {},
    };
  },

  system_void(opts = {}) {
    const g = new THREE.Group();
    cyl(11, 12, .8, M('#0c1724', { metalness: .7, roughness: .3 }), 0, -.45, 2, g, 48);
    const grid = new THREE.GridHelper(70, 35, '#1c6f8c', '#123347'); grid.position.y = .02; g.add(grid);
    const ring = mesh(new THREE.TorusGeometry(7.5, .08, 8, 72), glow('#39d9ff', 2.0)); ring.rotation.x = Math.PI / 2; ring.position.set(0, .08, 2); g.add(ring);
    for (const [x, z] of [[-8, -5], [8, -5], [-8, 8], [8, 8]]) { cyl(.22, .35, 8, M('#1b2d3d', { metalness: .7, roughness: .3 }), x, 4, z, g, 8); addGlowStrip(g, .08, 6.5, .08, '#39d9ff', x, 4.2, z + .25, 2.2); }
    const core = new THREE.PointLight('#35cfff', 42, 50, 1.3); core.position.set(0, 7, 0); g.add(core);
    const red = new THREE.PointLight('#ff3355', 20, 35, 1.4); red.position.set(0, 4, 6); g.add(red);
    return {
      group: g, interior: true, noSky: true, spots: { center: { pos: [0, 0, 6] }, console: { pos: [0, 0, 1] }, left: { pos: [-4, 0, 5] }, right: { pos: [4, 0, 5] } },
      update(t) { ring.rotation.z = t * .12; core.intensity = 34 + 10 * Math.sin(t * 2.2); },
      setMood() {},
    };
  },
};
