// What makes the worlds different from afar: the horizon and everything that flies.
import * as THREE from 'three';
import { Kit, TAU, rng, noise2, tree } from './kit.js';
import { flock } from './sky.js';

/* ---------- horizon ---------- */
const PR = {
  rocks(v, r, leaf = ['#5FA565', '#79BA68'], stone = ['#8D7C98', '#7E7395', '#957F8E']) {
    const g = new THREE.CylinderGeometry(6, 9, 90, 11, 14), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + (noise2(Math.cos(a) * 2 + 7, Math.sin(a) * 2 + y * 0.09 + 40, v) - 0.5) * 0.85; if (Math.hypot(p.getX(i), p.getZ(i)) > 0.1) { p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } }
    const k = new Kit(); k.add(g, stone[v], { flat: true, ao: 0.55, p: [0, 0, 0] });
    for (let i = 0; i < 9; i++) k.ball(2.4 + r() * 2.6, leaf[i % 2], [(r() - 0.5) * 9, 45 + r() * 1.5, (r() - 0.5) * 9], { d: 1, flat: true, s: [1, 0.6, 1] });
    for (let i = 0; i < 4; i++) tree(k, (r() - 0.5) * 6, (r() - 0.5) * 6, 2.2, 'pine', ['#3F8B57', '#55A262'], i + 3, 45);
    return k;
  },
  green: (v, r) => PR.rocks(v, r, ['#63C08A', '#9BD97C'], ['#B9A79C', '#A99CA6', '#C2AE9A']),
  // towers of falling-block pieces
  blocks(v, r) {
    const k = new Kit(), cols = ['#7B5CFF', '#FF6FB5', '#3FC8E8', '#FFC14D', '#5CD69A'], s = 5.4; let y = -46;
    for (let l = 0; l < 17; l++, y += s) { const c = cols[(l + v * 2 + (l >> 1)) % 5]; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) if (l < 13 || r() > 0.45) k.box(s * 0.94, s * 0.94, s * 0.94, (a + b + l) % 3 ? '#4A34A0' : c, [(a - 0.5) * s, y, (b - 0.5) * s], { ao: 0.8 }); if (l % 5 === v) k.box(s * 0.94, s * 0.94, s * 0.94, c, [s * (v % 2 ? 1.5 : -1.5), y, s / 2]); }
    return k;
  },
  // server racks with blinking rows
  racks(v, r) {
    const k = new Kit(), w = [11, 8.6, 13][v]; k.rbox(w, 92, 9, 0.5, ['#2C4A72', '#34587F', '#274468'][v], [0, 0, 0], { ao: 0.6 });
    for (let i = 0; i < 22; i++) { const y = -34 + i * 3.6; for (const f of [1, -1]) { k.box(w * 0.86, 2.5, 0.4, i % 2 ? '#1C3252' : '#223B5E', [0, y, f * 4.6], { ao: 1 }); for (let j = 0; j < 4; j++) if (r() < 0.62) k.glow(new THREE.BoxGeometry(j ? 0.6 : w * 0.28, 0.55, 0.2), ['#5CF2C8', '#6FE3FF', '#FFD166'][Math.floor(r() * 3)], { p: [-w * 0.36 + (j ? w * 0.3 + j * 1.4 : w * 0.1), y, f * 4.9], power: 1.1 }); } }
    k.beam([w * 0.25, 46, 0], [w * 0.25, 55, 0], 0.35, '#9DB8D6').glow(new THREE.SphereGeometry(0.8, 8, 6), '#FF7C6B', { p: [w * 0.25, 55.4, 0], power: 1.3 });
    return k;
  }
};
const cache = {};
export function pillars(kind, { low, avoid }) {
  const g = new THREE.Group(), r = rng(21), geos = cache[kind] || (cache[kind] = [0, 1, 2].map((v) => PR[kind](v, r).build({ cast: false, receive: false })));
  const per = low ? 6 : 15, d = new THREE.Object3D(), q0 = rng(33), straight = kind === 'racks' || kind === 'blocks';
  geos.forEach((src) => {
    const M = []; for (let i = 0; i < per; i++) { const a = q0() * TAU, q = 285 + Math.pow(q0(), 0.7) * 330, s = 0.8 + q0() * 1.5; d.position.set(Math.cos(a) * q, -34 + q0() * 18 + s * 8, Math.sin(a) * q); if (avoid(d.position.x, d.position.z)) { i--; continue; } d.scale.set(s, s * (0.75 + q0() * 0.6), s); d.rotation.y = straight ? -a + Math.PI / 2 + (q0() - 0.5) * 0.6 : q0() * 6; d.updateMatrix(); M.push(d.matrix.clone()); }
    [src.solid, src.glow].forEach((m) => { if (!m) return; const im = new THREE.InstancedMesh(m.geometry, m.material, per); M.forEach((x, i) => im.setMatrixAt(i, x)); im.frustumCulled = false; g.add(im); });
  });
  return g;
}

/* ---------- flying things ---------- */
const lamb = () => new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#ffffff', emissiveIntensity: 0.06 });
// n copies of every model; place(o, seed, time) puts one of them
function swarm(models, n, seed, place) {
  const g = new THREE.Group(), r = rng(seed), d = new THREE.Object3D();
  const parts = models.map((k) => { const b = k.build({ cast: false, receive: false, mat: lamb() }); const ms = [b.solid, b.glow].filter(Boolean).map((m) => { const im = new THREE.InstancedMesh(m.geometry, m.material, n); im.frustumCulled = false; g.add(im); return im; }); return { ms, S: Array.from({ length: n }, () => ({ a: r() * TAU, b: r(), c: r(), e: r() })) }; });
  g.update = (t) => parts.forEach(({ ms, S }, j) => { S.forEach((s, i) => { d.rotation.set(0, 0, 0); d.scale.setScalar(1); place(d, s, t, j); d.updateMatrix(); ms.forEach((m) => m.setMatrixAt(i, d.matrix)); }); ms.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); });
  return g;
}
const INV = [['..#...#..', '...#.#...', '..#####..', '.##.#.##.', '#########', '#.#####.#', '#.#...#.#', '...#.#...'], ['...###...', '.#######.', '#########', '##..#..##', '#########', '..##.##..', '.##.#.##.', '##.....##']];

const FLY = {
  cards: (low, R) => flock(low ? 48 : 190, R),
  // pixel visitors marching in rows, the way they do in arcade halls
  invaders(low, R) {
    const models = INV.map((m, v) => { const k = new Kit(); m.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') k.box(0.92, 0.92, 0.92, ['#5CF2C8', '#FFD34F'][v], [x - 4, 4 - y, 0], { ao: 0.92 }); })); return k; });
    return swarm(models, low ? 6 : 16, 5, (d, s, t, j) => { const step = Math.floor(t * 1.4 + s.b * 4), a = s.a + Math.sin(step * 0.5) * 0.05 + t * 0.004, q = R + (s.c - 0.35) * 110; d.position.set(Math.cos(a) * q, 46 + s.e * 52 + (step % 2) * 1.1 + j * 5, Math.sin(a) * q); d.rotation.y = -a - Math.PI / 2 + Math.sin(t * 0.5 + s.b * 9) * 0.3; d.scale.setScalar(0.36 + s.b * 0.42); });
  },
  // data running along invisible cables
  packets(low, R) {
    const models = ['#5CF2C8', '#6FE3FF', '#FFD166'].map((c) => { const k = new Kit(); k.glow(new THREE.BoxGeometry(3.4, 0.34, 0.34), c, { power: 1.25 }).glow(new THREE.BoxGeometry(0.9, 0.9, 0.9), '#FFFFFF', { p: [2, 0, 0], power: 1.1 }); return k; });
    return swarm(models, low ? 18 : 70, 9, (d, s, t, j) => { const lane = Math.floor(s.b * 7), dir = lane % 2 ? 1 : -1, a = s.a + dir * t * (0.045 + lane * 0.006), q = R - 46 + lane * 17 + (lane > 2 ? 14 : 0), y = 30 + lane * 6.5 + Math.sin(a * 3 + lane) * 13; d.position.set(Math.cos(a) * q, y + j * 0.9, Math.sin(a) * q); d.rotation.y = -a - dir * Math.PI / 2; d.rotation.z = Math.cos(a * 3 + lane) * 0.22; d.scale.setScalar(0.62 + s.c * 0.5); });
  },
  // messages, likes and paper planes
  bubbles(low, R) {
    const bubble = (c, dots) => { const k = new Kit(); k.rbox(4.6, 2.7, 0.7, 0.34, c, [0, 0, 0], { ao: 0.92 }).add(new THREE.ConeGeometry(0.62, 1.3, 4), c, { p: [-1.3, -1.6, 0], r: [0, 0, 2.75], s: [1, 1, 0.5] }); if (dots) for (let i = 0; i < 3; i++) for (const z of [-0.4, 0.4]) k.ball(0.33, '#FFFFFF', [(i - 1) * 1.15, 0, z], { d: 2, ao: 1 }); else for (const z of [-0.4, 0.4]) k.rbox(3.1, 0.34, 0.12, 0.05, '#FFFFFF', [-0.2, 0.45, z], { ao: 1 }).rbox(2.1, 0.34, 0.12, 0.05, '#FFFFFF', [-0.7, -0.4, z], { ao: 1 }); return k; };
    const plane = new Kit(), tri = (p, c) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([...p, ...p.slice(6), ...p.slice(3, 6), ...p.slice(0, 3)], 3)); q.computeVertexNormals(); plane.add(q, c, { ao: 1 }); };
    tri([2.8, 0, 0, -2, 0.5, -1.9, -2, 0.1, -0.25], '#FFFFFF'); tri([2.8, 0, 0, -2, 0.1, 0.25, -2, 0.5, 1.9], '#F3FAFF'); tri([2.8, 0, 0, -2, 0.1, -0.25, -2, -0.95, 0], '#C9DCE8'); tri([2.8, 0, 0, -2, -0.95, 0, -2, 0.1, 0.25], '#D9E8F0');
    return swarm([bubble('#2FB9A2', true), bubble('#FF8E72', false), bubble('#5E8CF0', true), plane], low ? 6 : 17, 12, (d, s, t, j) => {
      if (j === 3) { const a = s.a + t * (0.05 + s.b * 0.02), q = R - 34 + (s.c - 0.4) * 96; d.position.set(Math.cos(a) * q, 40 + s.e * 40 + Math.sin(a * 5 + s.b * 9) * 7, Math.sin(a) * q); d.rotation.set(Math.sin(t * 0.7 + s.b * 9) * 0.4, -a - Math.PI / 2, Math.cos(a * 5 + s.b * 9) * 0.3, 'YXZ'); d.scale.setScalar(0.8 + s.b * 0.5); return; }
      const u = (s.b + t * (0.008 + s.c * 0.006)) % 1, a = s.a + Math.sin(t * 0.1 + s.c * 9) * 0.04, q = R + (s.e - 0.42) * 130; d.position.set(Math.cos(a) * q, 4 + u * 104, Math.sin(a) * q); d.rotation.y = -a + Math.PI / 2 + Math.sin(t * 0.4 + s.c * 9) * 0.45; d.rotation.z = Math.sin(t * 0.8 + s.e * 9) * 0.1; d.scale.setScalar((0.7 + s.c * 0.8) * Math.min(1, u * 7, (1 - u) * 7) + 0.001);
    });
  }
};
export function flying(kinds, low, R) { const g = new THREE.Group(), parts = kinds.map((k) => FLY[k](low, R)); g.add(...parts); g.update = (t) => parts.forEach((p) => p.update(t)); return g; }
