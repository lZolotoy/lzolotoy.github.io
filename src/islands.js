// One builder per place. Every builder returns { group, update(t, dt), poke() }.
// +Z of the group looks at the camera.
import * as THREE from 'three';
import { Kit, rng, TAU, lerp, clamp, smooth, canvasTex, halo, card, cardMat, cardGeo, island, tree, rockAt, waterfall, SYMBOLS, dotTex } from './kit.js';
import { U } from './sky.js';

const V = THREE.Vector3;
const spring = () => ({ v: 0, k: 0, hit() { this.k = 1; }, step(dt) { this.k = Math.max(0, this.k - dt * 0.9); return Math.sin(this.k * 18) * this.k * this.k; } });
const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };

function scatter(kit, isl, n, seed, avoid, kind, colors, o = {}) {
  const r = rng(seed); let c = 0;
  for (let g = 0; g < 400 && c < n; g++) {
    const a = r() * TAU, q = lerp(o.min || 5, o.max || 13.2, Math.sqrt(r())), x = Math.cos(a) * q, z = Math.sin(a) * q;
    if (avoid(x, z)) continue;
    if (kind === 'rock') rockAt(kit, x, z, 0.3 + r() * 0.7, colors[c % colors.length], c); else tree(kit, x, z, (o.s || 0.9) * (0.75 + r() * 0.6), kind, colors, c + seed);
    c++;
  }
}
function grass(kit, n, seed, color, avoid = () => false) {
  const r = rng(seed); for (let i = 0; i < n; i++) { const a = r() * TAU, q = 3 + Math.sqrt(r()) * 10, x = Math.cos(a) * q, z = Math.sin(a) * q; if (avoid(x, z)) continue; kit.cone(0.09 + r() * 0.1, 0.5 + r() * 0.5, color, [x, 0.25, z], { seg: 4, r: [(r() - .5) * .6, r() * 6, (r() - .5) * .6] }); }
}
function pawn(color, s = 1) {
  const k = new Kit();
  k.cyl(0.18, 0.42, 0.9, color, [0, 0.45, 0], { seg: 12 }).ball(0.3, '#FFE0C2', [0, 1.12, 0]).cyl(0.44, 0.48, 0.12, color, [0, 0.06, 0], { seg: 12 });
  const g = k.build(); g.scale.setScalar(s); return g;
}
export function screenMat(tex) { return new THREE.MeshBasicMaterial({ map: tex }); }
function phone(w, h, tex, frame = '#1D2036') {
  const g = new THREE.Group(), k = new Kit();
  k.rbox(w, h, 0.5, 0.5, frame, [0, 0, 0], { ao: 1 }).box(0.08, h * 0.12, 0.2, '#4A5070', [w / 2 + 0.02, h * 0.18, 0]);
  g.add(k.build());
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.93), screenMat(tex)); s.position.z = 0.262; g.add(s); return g;
}

function makeBadges() {
  const badges = new THREE.Group(); const B = [];
  ['star', 'bolt', 'shield', 'gem', 'flame', 'heart'].forEach((s, i) => {
    const c = ['#F4C430', '#C9D2E3', '#D98A55'][i % 3], b = new Kit();
    b.cyl(1.15, 1.15, 0.28, c, [0, 0, 0], { seg: 6, r: [Math.PI / 2, 0, 0], ao: 1 }).cyl(0.88, 0.88, 0.36, new THREE.Color(c).multiplyScalar(0.72), [0, 0, 0], { seg: 6, r: [Math.PI / 2, 0, 0], ao: 1 });
    const sh = new THREE.Shape(); SYMBOLS[s](sh); b.add(new THREE.ExtrudeGeometry(sh, { depth: 46, bevelEnabled: false }), '#FFFBEA', { s: [0.0125, -0.0125, 0.0105], p: [0, 0, -0.24], ao: 1 });
    const m = b.build({ mat: undefined }); m.solid.material = m.solid.material.clone(); m.solid.material.side = THREE.DoubleSide; badges.add(m); B.push(m);
  });
  return { badges, B };
}
function makeStar() {
  const star = new Kit(), ss = new THREE.Shape(); SYMBOLS.star(ss); star.glow(new THREE.ExtrudeGeometry(ss, { depth: 14, bevelEnabled: true, bevelSize: 3, bevelThickness: 4, bevelSegments: 1 }).translate(0, 0, -7), '#FFD54A', { s: [0.036, -0.036, 0.036], power: 1.2 });
  const st = star.build({ glowMat: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }) });
  return st;
}

/* ================= Elevate: a tower of levels, badges and a leaderboard ================= */
export function tower(ctx) {
  const g = new THREE.Group(), k = new Kit();
  const isl = island(k, { r: 15.5, depth: 20, top: '#86CC6C', edge: '#B8E58A', rock: '#B08D86', rock2: '#8E7084', deep: '#5D4A78', seed: 4 });
  const cols = ['#C2410C', '#E98A1F', '#F4C430', '#2FA98C', '#4C6FE8'];
  const fl = [[5.6, 3.6], [4.7, 3.5], [3.9, 3.4], [3.1, 3.3], [2.3, 3.2]]; let y = 0; const tops = [];
  k.cyl(7.6, 8.1, 0.7, '#D9C7B4', [0, 0.35, 0], { seg: 10, flat: true }); y = 0.7;
  fl.forEach(([r, h], i) => {
    k.cyl(r * 0.93, r, h, '#FFF1DD', [0, y + h / 2, 0], { seg: 10, flat: true, ao: 0.72 });
    k.cyl(r + 0.35, r + 0.2, 0.5, cols[i], [0, y + h, 0], { seg: 10, flat: true });
    for (let j = 0; j < 10; j++) { const a = (j + 0.5) / 10 * TAU, q = r * 0.955; if (i === 0 && j === 2) continue; k.glow(new THREE.BoxGeometry(0.62, 1.25, 0.16), '#FFD98A', { p: [Math.cos(a) * q * 0.965, y + h * 0.52, Math.sin(a) * q * 0.965], r: [0, -a + Math.PI / 2, 0], power: 1.15 }); }
    y += h; tops.push(y);
  });
  const topY = y;
  k.cyl(0.1, 0.1, 3.4, '#8B5E3C', [0, topY + 1.8, 0]);
  // spiral stairs
  const steps = [], N = 92; const rad = (h) => { let b = 0.7; for (const [r, H] of fl) { if (h < b + H) return r + 0.95; b += H; } return 3.2; };
  for (let i = 0; i < N; i++) {
    const h = 0.9 + i / N * (topY - 0.7), a = 1.2 + i / N * TAU * 2.6; let q = 0; for (let j = -4; j <= 4; j++) q += rad(h + j * 0.35) / 9;
    const p = [Math.cos(a) * q, h, Math.sin(a) * q]; steps.push(new V(...p));
    k.box(1.7, 0.26, 0.62, i % 2 ? '#E9D3BC' : '#F6E5D2', p, { r: [0, -a, 0] });
  }
  // podium
  [[0, 2.6, '#F4C430'], [-2.1, 1.8, '#C9D2E3'], [2.1, 1.2, '#D98A55']].forEach(([x, h, c], i) => { k.box(2, h, 2, c, [x - 8.2, h / 2, 7.6 + Math.abs(x) * 0.12]); });
  // ESP32 board
  const bx = 8.4, bz = 7.4;
  k.rbox(3.2, 0.24, 5.4, 0.1, '#1E2A3E', [bx, 0.5, bz], { r: [0, -0.35, 0] }).box(1.9, 0.42, 2.1, '#C7CEDA', [bx + .3, 0.8, bz - 1], { r: [0, -0.35, 0] }).box(1, 0.34, 0.8, '#AEB6C6', [bx - .75, 0.75, bz + 2.3], { r: [0, -0.35, 0] });
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const lx = s * 1.4, lz = -2.2 + i * 0.55, c = Math.cos(0.35), n = Math.sin(0.35); k.cyl(0.07, 0.07, 0.7, '#F0C24B', [bx + lx * c - lz * n, 0.35, bz + lx * n + lz * c], { seg: 6 }); }
  const av = (x, z) => Math.hypot(x, z) < 8.6 || Math.hypot(x - bx, z - bz) < 4 || Math.hypot(x + 8.2, z - 7.6) < 4;
  scatter(k, isl, 15, 7, av, 'round', ['#4FAE63', '#7CCB62', '#A5DB6A'], { min: 9, max: 13.6 }); scatter(k, isl, 9, 9, av, 'rock', ['#B49C96', '#9A8593'], { min: 9, max: 14 });
  g.add(k.build());
  // badges
  const { badges, B } = makeBadges(), st = makeStar(); g.add(badges);
  st.position.y = topY + 4.6; g.add(st); const hl = halo('#FFC94A', 13, 0.55); hl.position.copy(st.position); g.add(hl);
  // climbers
  const P = ['#C2410C', '#4C6FE8', '#2FA98C', '#8E4EC6', '#E0457B', '#E98A1F'].map((c, i) => { const p = pawn(c, 0.95); g.add(p); return { p, o: i / 6 }; });
  [[0, 2.6, '#8E4EC6'], [-2.1, 1.8, '#4C6FE8'], [2.1, 1.2, '#C2410C']].forEach(([x, h, c]) => { const p = pawn(c, 1.05); p.position.set(x - 8.2, h, 7.6); g.add(p); });
  // signal rings from the device
  const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 40), new THREE.MeshBasicMaterial({ color: '#4CF0D0', transparent: true, depthWrite: false })); m.rotation.x = Math.PI / 2; m.position.set(bx, 1, bz); g.add(m); return m; });
  const wf = waterfall(3.4, 24, U.uT); wf.position.set(-10.6, -0.2, 9.6); wf.rotation.y = -0.8; g.add(wf);
  const sp = spring(); let boost = 0;
  return { group: g, look: 9, dist: 50, poke() { sp.hit(); boost = 1; }, update(t, dt) {
    const w = sp.step(dt); boost = Math.max(0, boost - dt * 0.35);
    badges.rotation.y += dt * (0.16 + boost * 2.4);
    B.forEach((b, i) => { const a = i / 6 * TAU; b.position.set(Math.cos(a) * 9.4, 7.5 + i * 1.9 + Math.sin(t * 0.8 + i) * 0.6, Math.sin(a) * 9.4); b.rotation.y = -a + Math.PI / 2 + Math.sin(t * 0.6 + i) * 0.5 + boost * 6; b.scale.setScalar(1.15 + w * 0.3); });
    st.rotation.y = t * 0.7; st.scale.setScalar(1 + w * 0.4 + Math.sin(t * 2) * 0.03);
    P.forEach(({ p, o }) => { const f = ((t * 0.021 + o) % 1) * (steps.length - 1), i = Math.floor(f), u = f - i, h = smooth(clamp(u * 2.2)), a = steps[i], b = steps[Math.min(i + 1, steps.length - 1)]; p.position.lerpVectors(a, b, h); p.position.y += 0.13 + Math.sin(h * Math.PI) * 0.42; });
    rings.forEach((r, i) => { const u = (t * 0.4 + i / 3) % 1; r.scale.setScalar(0.4 + u * 4); r.position.y = 1 + u * 3.2; r.material.opacity = (1 - u) * 0.85; });
  } };
}

/* ================= Elevate in a world of mobile apps: the same climb, now around the phone ================= */
export function towerApp(ctx) {
  const g = new THREE.Group(), k = new Kit(), W = 8, H = 16, base = 1.5, cy = base + H / 2;
  const isl = island(k, { r: 15.5, depth: 19, top: '#8ED08A', edge: '#C6EE9E', rock: '#C09A8C', rock2: '#9C7C8E', deep: '#5D4A78', seed: 14 });
  const cols = ['#C2410C', '#E98A1F', '#F4C430', '#2FA98C', '#4C6FE8'];
  k.cyl(8.6, 9.1, 0.6, '#EADBC9', [0, 0.3, 0], { seg: 40 }).cyl(6.6, 6.9, 0.6, '#C2410C', [0, 0.8, 0], { seg: 40 }).cyl(5.6, 5.8, 0.5, '#FFF1DD', [0, 1.25, 0], { seg: 40 });
  // stairs of message tiles
  const steps = [], N = 30; for (let i = 0; i < N; i++) { const u = i / (N - 1), a = 0.9 + u * TAU * 1.55, p = [Math.cos(a) * 7.1, 1 + u * (H + 0.6), Math.sin(a) * 7.1]; steps.push(new V(...p)); k.rbox(2.5, 0.34, 1.7, 0.16, cols[Math.min(4, Math.floor(u * 5))], p, { r: [0, -a, 0], ao: 1 }).rbox(1.2, 0.06, 0.24, 0.02, '#FFF6E8', [p[0], p[1] + 0.19, p[2]], { r: [0, -a, 0], ao: 1 }); }
  const av = (x, z) => Math.hypot(x, z) < 9.8 || (z > 8 && Math.abs(x) < 7);
  scatter(k, isl, 14, 27, av, 'round', ['#4FAE63', '#7CCB62', '#A5DB6A'], { min: 10, max: 13.6 }); scatter(k, isl, 7, 19, av, 'rock', ['#C4A698', '#A98F98'], { min: 10, max: 14 });
  g.add(k.build());
  // the app: level ring, badges, leaderboard. Drawn as shapes, without invented text
  const hex = (x, a, b, r) => { x.beginPath(); for (let i = 0; i < 6; i++) x.lineTo(a + Math.cos(i * TAU / 6 + TAU / 12) * r, b + Math.sin(i * TAU / 6 + TAU / 12) * r); x.closePath(); x.fill(); };
  const draw = (t) => (x, w, h) => {
    x.fillStyle = '#FFF8F0'; x.fillRect(0, 0, w, h); x.fillStyle = '#C2410C'; x.fillRect(0, 0, w, 210); x.fillStyle = '#fff'; x.globalAlpha = 0.95; rr(x, 30, 52, 150, 20, 9); x.globalAlpha = 0.6; rr(x, 30, 84, 210, 12, 6); x.globalAlpha = 1;
    x.fillStyle = '#FFD9BF'; x.beginPath(); x.arc(w - 62, 74, 30, 0, 7); x.fill(); x.fillStyle = '#8E4EC6'; x.beginPath(); x.arc(w - 62, 66, 11, 0, 7); x.fill(); x.beginPath(); x.arc(w - 62, 98, 20, Math.PI, 0); x.fill();
    const lv = (t * 0.09) % 1, u = smooth(clamp(lv * 1.25)); x.fillStyle = '#fff'; rr(x, 24, 136, w - 48, 150, 24); x.lineWidth = 15; x.lineCap = 'round'; x.strokeStyle = '#F6E3D3'; x.beginPath(); x.arc(96, 211, 45, 0, 7); x.stroke(); x.strokeStyle = '#E98A1F'; x.beginPath(); x.arc(96, 211, 45, -Math.PI / 2, -Math.PI / 2 + u * TAU * 0.999 + 0.01); x.stroke();
    x.save(); x.translate(96, 211); x.scale(0.52, 0.52); x.fillStyle = '#F4C430'; x.beginPath(); SYMBOLS.star(x); x.closePath(); x.fill(); x.restore(); x.fillStyle = '#EADFD6'; rr(x, 168, 180, 140, 15, 7); x.fillStyle = '#F6E3D3'; rr(x, 168, 212, 164, 24, 12); x.fillStyle = '#2FA98C'; rr(x, 168, 212, 26 + 138 * u, 24, 12);
    ['star', 'bolt', 'shield', 'gem', 'flame', 'heart'].forEach((q, i) => { const a = 72 + (i % 3) * 108, b = 360 + Math.floor(i / 3) * 108, on = lv * 7 > i + 0.4, pop = on ? 1 + Math.max(0, 0.35 - (lv * 7 - i - 0.4)) * 0.8 : 1; x.fillStyle = on ? ['#F4C430', '#9FB0CC', '#D98A55'][i % 3] : '#EDE4DC'; hex(x, a, b, 45 * pop); x.save(); x.translate(a, b); x.scale(0.5 * pop, 0.5 * pop); x.fillStyle = on ? '#fff' : '#D9CEC4'; x.beginPath(); SYMBOLS[q](x); x.closePath(); x.fill(); x.restore(); });
    ['#8E4EC6', '#4C6FE8', '#2FA98C'].forEach((c, i) => { const b = 548 + i * 58; x.fillStyle = '#fff'; rr(x, 24, b, w - 48, 48, 14); x.fillStyle = c; x.beginPath(); x.arc(52, b + 24, 14, 0, 7); x.fill(); x.globalAlpha = 0.85; rr(x, 80, b + 17, (0.86 - i * 0.2) * 230 + Math.sin(t * 0.7 + i * 2) * 14, 14, 7); x.globalAlpha = 1; });
  };
  const tex = canvasTex(360, 740, draw(4)), ph = phone(W, H, tex, '#2B2340'); ph.position.set(0, cy, 0); g.add(ph); const back = new Kit(); back.rbox(W * 0.94, H * 0.96, 0.2, 0.08, '#4C6FE8', [0, 0, -0.24], { ao: 0.9 }).rbox(1.9, 1.9, 0.24, 0.1, '#2B2340', [-2.4, 5.9, -0.34]); ph.add(back.build());
  const { badges, B } = makeBadges(), st = makeStar(); g.add(badges); st.position.y = base + H + 3.6; g.add(st); const hl = halo('#FFC94A', 12, 0.5); hl.position.copy(st.position); g.add(hl); const sl = halo('#FFE2C4', 20, 0.22); sl.position.set(0, cy, 2.5); g.add(sl);
  const P = ['#C2410C', '#4C6FE8', '#2FA98C', '#8E4EC6', '#E0457B'].map((c, i) => { const p = pawn(c, 1.05); g.add(p); return { p, o: i / 5 }; });
  const wf = waterfall(3, 23, U.uT); wf.position.set(-12.4, -0.2, 7.6); wf.rotation.y = -1; g.add(wf);
  const sp = spring(); let boost = 0, shown = 0; return { group: g, look: 8.6, dist: 47, poke() { sp.hit(); boost = 1; }, update(t, dt) {
    const w = sp.step(dt); boost = Math.max(0, boost - dt * 0.35); if (t - shown > 0.08 || t < shown) { shown = t; tex.redraw(draw(t)); }
    badges.rotation.y += dt * (0.14 + boost * 2.4); B.forEach((b, i) => { const a = i / 6 * TAU; b.position.set(Math.cos(a) * 10.6, 6 + i * 2 + Math.sin(t * 0.8 + i) * 0.6, Math.sin(a) * 10.6); b.rotation.y = -a + Math.PI / 2 + Math.sin(t * 0.6 + i) * 0.5 + boost * 6; b.scale.setScalar(1.1 + w * 0.3); });
    st.rotation.y = t * 0.7; st.scale.setScalar(1 + w * 0.4 + Math.sin(t * 2) * 0.03); ph.rotation.y = Math.sin(t * 0.35) * 0.16 + w * 0.3; ph.position.y = cy + Math.sin(t * 0.8) * 0.12;
    P.forEach(({ p, o }) => { const f = ((t * 0.024 + o) % 1) * (N - 1), i = Math.floor(f), u = f - i, h = smooth(clamp(u * 2)); p.position.lerpVectors(steps[i], steps[Math.min(i + 1, N - 1)], h); p.position.y += 0.17 + Math.sin(h * Math.PI) * 0.9; });
  } };
}

/* ================= Inside the Screen: a card battle against what lives behind the glass ================= */
export function battle(ctx) {
  const g = new THREE.Group(), k = new Kit();
  const isl = island(k, { r: 15.5, depth: 19, top: '#6B58A8', edge: '#9A7FD6', rock: '#5B4785', rock2: '#46366F', deep: '#2A1F55', seed: 11 });
  k.cyl(10.2, 10.8, 0.6, '#A693D8', [0, 0.3, 0.4], { seg: 14, flat: true }).cyl(9.2, 9.2, 0.16, '#C9BAEE', [0, 0.66, 0.4], { seg: 14, flat: true });
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; k.box(0.12, 0.05, 8.8, '#9382C6', [Math.cos(a) * 4.4, 0.75, 0.4 + Math.sin(a) * 4.4], { r: [0, -a + Math.PI / 2, 0], ao: 1 }); }
  k.glow(new THREE.TorusGeometry(3.6, 0.07, 6, 60), '#FFB36B', { p: [0, 0.8, 0.4], r: [Math.PI / 2, 0, 0], power: 1.4 }).glow(new THREE.TorusGeometry(8.7, 0.06, 6, 80), '#8F79FF', { p: [0, 0.78, 0.4], r: [Math.PI / 2, 0, 0], power: 1.5 });
  // giant screen the enemy steps out of
  const sw = 15, sh = 11.4, sy = 7.4, sz = -7.4;
  k.rbox(sw + 2.6, 1.3, 3, 0.5, '#4B3C96', [0, sy + sh / 2 + 0.6, sz]).rbox(sw + 2.6, 1.7, 3.2, 0.5, '#4B3C96', [0, sy - sh / 2 - 0.6, sz]).rbox(1.4, sh + 1.6, 3, 0.5, '#4B3C96', [-sw / 2 - 0.6, sy, sz]).rbox(1.4, sh + 1.6, 3, 0.5, '#4B3C96', [sw / 2 + 0.6, sy, sz]);
  k.rbox(9, 0.9, 5, 0.3, '#3A2D78', [0, 0.6, sz]);
  for (let i = 0; i < 3; i++) k.glow(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 10), ['#FF6B6B', '#FFD166', '#4CF0B0'][i], { p: [sw / 2 - 0.4 - i * 0.62, sy - sh / 2 - 0.6, sz + 1.62], r: [Math.PI / 2, 0, 0], power: 1.4 });
  k.beam([-3, sy + sh / 2 + 1, sz], [-6.4, sy + sh / 2 + 5.4, sz - 0.4], 0.16, '#4B3C96', { round: 1 }).beam([-2, sy + sh / 2 + 1, sz], [1.4, sy + sh / 2 + 5.8, sz - 0.4], 0.16, '#4B3C96', { round: 1 }).ball(0.34, '#8F79FF', [-6.4, sy + sh / 2 + 5.4, sz - 0.4]).ball(0.34, '#8F79FF', [1.4, sy + sh / 2 + 5.8, sz - 0.4]);
  // broken columns
  [[-11.6, 3, 5.4], [11.8, 2.4, 3.2], [-12.4, -3.4, 7.4], [12.2, -4, 6.2]].forEach(([x, z, h], i) => { k.cyl(0.85, 0.95, h, '#B7A6E4', [x, h / 2, z], { seg: 9, flat: true }).cyl(1.25, 1.25, 0.5, '#CDBFF2', [x, 0.25, z], { seg: 9 }); if (i % 2) k.cyl(1.2, 0.9, 0.5, '#CDBFF2', [x, h, z], { seg: 9 }); });
  const cr = rng(4); for (let i = 0; i < 16; i++) { const a = cr() * TAU, q = 11.6 + cr() * 2.2, h = 0.8 + cr() * 2; k.glow(new THREE.ConeGeometry(0.28 + cr() * 0.3, h, 5), i % 2 ? '#B48CFF' : '#FF8FC0', { p: [Math.cos(a) * q, h * 0.4, Math.sin(a) * q], r: [(cr() - .5) * .7, 0, (cr() - .5) * .7], power: 0.95 }); }
  scatter(k, isl, 7, 5, (x, z) => Math.hypot(x, z) < 11.4 || Math.abs(x) < 7, 'pine', ['#7D4FC4', '#A562D8'], { min: 11, max: 13.8, s: 1.1 });
  // draw and discard piles
  for (let i = 0; i < 9; i++) k.box(1.9, 0.09, 2.6, i % 2 ? '#FBF6EA' : '#D8CBEF', [7, 0.8 + i * 0.1, 4.6], { r: [0, 0.3 + (i % 3) * 0.03, 0], ao: 1 });
  g.add(k.build());
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { uT: U.uT, uN: U.uN },
    vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uT; uniform sampler2D uN; void main(){ vec2 p=(vU-.5)*vec2(1.3,1.); float r=length(p), a=atan(p.y,p.x); float n=texture2D(uN,vec2(a/6.283*2.+r*.5-uT*.012,log(r+.02)*.22+uT*.05)).r; float m=texture2D(uN,vec2(a/6.283*1.-uT*.02,r*.6-uT*.04)).g;
      vec3 c=mix(vec3(.09,.03,.32),vec3(.72,.18,.75),smoothstep(.3,.95,n+m*.35)); c=mix(vec3(1.7,1.05,.75),c,smoothstep(.0,.42,r+m*.06)); c*=.86+.14*sin(vU.y*260.); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); glass.position.set(0, sy, sz + 0.3); g.add(glass);
  const gh = halo('#C86BFF', 30, 0.4); gh.position.set(0, sy, sz + 1.4); g.add(gh);
  // the enemy
  const en = new THREE.Group(), ek = new Kit();
  ek.ball(2.5, '#241850', [0, 2.2, 0], { d: 4, s: [1, 1.02, 0.9], ao: 0.6 }).ball(1.1, '#241850', [-2, 0.9, 0.5], { d: 3 }).ball(1.2, '#241850', [2, 0.9, 0.4], { d: 3 }).cone(0.55, 1.8, '#3A2A78', [-1.3, 5, 0], { r: [0, 0, 0.35], seg: 6 }).cone(0.55, 1.8, '#3A2A78', [1.3, 5, 0], { r: [0, 0, -0.35], seg: 6 });
  ek.glow(new THREE.SphereGeometry(0.44, 14, 10), '#FFE27A', { p: [-0.85, 2.9, 2], s: [1, 1.25, 0.5], power: 1.7 }).glow(new THREE.SphereGeometry(0.44, 14, 10), '#FFE27A', { p: [0.85, 2.9, 2], s: [1, 1.25, 0.5], power: 1.7 });
  for (let i = 0; i < 6; i++) ek.cone(0.2, 0.5, '#FFF4E0', [-0.95 + i * 0.38, 1.62 - Math.abs(i - 2.5) * -0.06, 2.12], { r: [Math.PI, 0, 0], seg: 4, ao: 1 });
  en.add(ek.build()); en.position.set(0, 0.7, -3.2); g.add(en);
  const intent = new THREE.Group(); { const ik = new Kit(), s = new THREE.Shape(); SYMBOLS.sword(s); ik.glow(new THREE.ExtrudeGeometry(s, { depth: 10, bevelEnabled: false }), '#FF5D6C', { s: [0.026, -0.026, 0.026], power: 1.5 }); intent.add(ik.build({ glowMat: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }) })); intent.add(halo('#FF5D6C', 5, 0.5)); } g.add(intent);
  // player's hand and action points
  const hand = new THREE.Group(), H = []; [0, 1, 2, 3, 4].forEach((i) => { const c = card(i, 2.5, 3.5); hand.add(c); H.push(c); }); hand.position.set(0, 3.1, 11.4); g.add(hand);
  const gems = [0, 1, 2].map((i) => { const q = new Kit(); q.glow(new THREE.OctahedronGeometry(0.55), '#6FE3FF', { s: [1, 1.5, 1], power: 1.1 }); const m = q.build(); m.add(halo('#6FE3FF', 3, 0.6)); g.add(m); return m; });
  const shot = halo('#FFB36B', 5, 0); g.add(shot);
  let play = -1, pc = 0, hurt = 0, auto = 0;
  const from = new V(), to = new V(0, 4, -1);
  return { group: g, look: 6.6, dist: 43, poke() { if (play < 0) { play = 0; pc = (pc + 1) % 5; } }, update(t, dt) {
    auto += dt; if (auto > 5) { auto = 0; if (play < 0) { play = 0; pc = (pc + 1) % 5; } }
    if (play >= 0) { play += dt * 0.8; if (play >= 1) { play = -1; hurt = 1; } }
    hurt = Math.max(0, hurt - dt * 1.4);
    H.forEach((c, i) => {
      const a = (i - 2) * 0.17, x = (i - 2) * 2.25; c.position.set(x, -Math.pow(Math.abs(i - 2), 1.7) * 0.32 + Math.sin(t * 1.1 + i * 0.8) * 0.16, i * 0.09); c.rotation.set(-0.12, 0, -a); c.scale.setScalar(1);
      if (play >= 0 && i === pc) { const u = smooth(play); from.copy(c.position); c.position.lerpVectors(from, to.clone().sub(hand.position), u); c.position.y += Math.sin(u * Math.PI) * 3.4; c.rotation.z += u * TAU; c.rotation.x -= u * 1.2; c.scale.setScalar(1 - u * 0.75); }
      else if (hurt > 0 && i === pc) c.scale.setScalar(1 - hurt);
    });
    shot.position.set(0, 4, -0.6); shot.material.opacity = hurt; shot.scale.setScalar(5 + (1 - hurt) * 13);
    const b = Math.sin(t * 1.6) * 0.05; en.scale.set(1.45 * (1 + b + hurt * 0.12), 1.45 * (1 - b - hurt * 0.2), 1.45 * (1 + b)); en.position.x = Math.sin(t * 0.5) * 0.8 + Math.sin(hurt * 40) * hurt * 0.5;
    intent.position.set(en.position.x, 12 + Math.sin(t * 2) * 0.25, -2.6); intent.rotation.y = Math.sin(t * 0.8) * 0.4;
    gems.forEach((m, i) => { m.position.set(-8.2 + i * 1.5, 3 + Math.sin(t * 1.4 + i) * 0.25, 6.2); m.rotation.y = t + i; });
  } };
}

/* ================= KinoLive: open-air cinema ================= */
export function cinema(ctx) {
  const g = new THREE.Group(), k = new Kit();
  const isl = island(k, { r: 15.5, depth: 18, top: '#3E6E78', edge: '#5C9A94', rock: '#4E4F7E', rock2: '#3C3B6B', deep: '#23224F', seed: 17 });
  k.cyl(11.6, 12, 0.4, '#5B5488', [0, 0.2, 1], { seg: 40 });
  const W = 17, H = 9.4, sy = 7.6, sz = -7.6;
  k.rbox(W + 1.2, H + 1.2, 0.8, 0.3, '#241C44', [0, sy, sz - 0.5]); [-6.6, 6.6].forEach((x) => { k.beam([x, 0, sz - 0.6], [x, sy, sz - 0.6], 0.6, '#3A3068').beam([x, 0.2, sz - 4.4], [x, sy, sz - 0.7], 0.34, '#3A3068'); });
  // curtains
  [-1, 1].forEach((s) => { for (let i = 0; i < 5; i++) k.cyl(0.44, 0.52, H + 1.4, i % 2 ? '#B0213F' : '#D42E4E', [s * (W / 2 + 0.7 + i * 0.5), sy, sz - 0.1 + (i % 2) * 0.18], { seg: 10 }); });
  k.rbox(W + 7, 1.2, 1.5, 0.3, '#D42E4E', [0, sy + H / 2 + 0.7, sz]); for (let i = 0; i < 13; i++) k.ball(0.8, i % 2 ? '#B0213F' : '#D42E4E', [-10.2 + i * 1.7, sy + H / 2 + 0.05, sz + 0.3], { d: 2, s: [1, 0.75, 0.6] });
  // seats
  const taken = rng(9), people = [];
  for (let row = 0; row < 4; row++) for (let i = 0; i < 9 - (row === 3 ? 2 : 0); i++) {
    const n = 9 - (row === 3 ? 2 : 0), a = (i - (n - 1) / 2) * 0.135, q = 9.4 + row * 2.3, x = Math.sin(a) * q, z = sz + Math.cos(a) * q + 0.3, y = 0.4 + row * 0.42; if (Math.abs(x) > 8.8) continue;
    k.box(1.2, 0.42 * row + 0.1, 1.7, '#4B4478', [x, (0.42 * row + 0.1) / 2 + 0.36, z], { r: [0, a, 0] }).rbox(1, 0.35, 0.95, 0.14, '#E23B57', [x, y + 0.45, z], { r: [0, a, 0] }).rbox(1, 1.15, 0.28, 0.14, '#C42C49', [x + Math.sin(a) * .5, y + 0.95, z + 0.52 * Math.cos(a)], { r: [-0.12, a, 0] });
    if (taken() < 0.42) people.push([x, y + 0.6, z, a]);
  }
  people.forEach(([x, y, z], i) => k.ball(0.34, ['#FFD7B0', '#C98A62', '#F3C39B'][i % 3], [x, y + 1.05, z], { d: 2 }).ball(0.38, ['#3A2440', '#7A3E2A', '#E7B64A', '#23224F'][i % 4], [x, y + 1.18, z + 0.1], { d: 2, s: [1, 0.85, 1] }).cyl(0.26, 0.4, 0.8, ['#5CC8E8', '#FFC857', '#9EE07A', '#F58FB8'][i % 4], [x, y + 0.45, z], { seg: 10 }));
  // popcorn
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; k.box(0.86, 3, 0.2, i % 2 ? '#FFF6EA' : '#E23B57', [-10.8 + Math.cos(a) * 1.5, 1.7, 5.4 + Math.sin(a) * 1.5], { r: [0, -a + Math.PI / 2, 0], ao: 0.85 }); }
  const pc = rng(3); for (let i = 0; i < 26; i++) { const a = pc() * TAU, q = Math.sqrt(pc()) * 1.35; k.ball(0.42, i % 3 ? '#FFF3CF' : '#FFDF8E', [-10.8 + Math.cos(a) * q, 3.2 + pc() * 0.5 + (1.35 - q) * 0.45, 5.4 + Math.sin(a) * q], { d: 1, flat: true }); }
  // booth
  k.rbox(4.4, 3, 3, 0.3, '#33295F', [9.8, 1.8, 8.2], { r: [0, 0.5, 0] }).box(4.9, 0.3, 3.5, '#E23B57', [9.8, 3.45, 8.2], { r: [0, 0.5, 0] });
  k.cyl(0.5, 0.65, 1.3, '#8C86B8', [8.4, 4.4, 6.9], { r: [Math.PI / 2 - 0.05, 0, 0.44] }).rbox(1.5, 1.4, 2, 0.2, '#575087', [8.9, 4.4, 7.9], { r: [0, 0.5, 0] });
  scatter(k, isl, 10, 6, (x, z) => Math.hypot(x, z - 1) < 12.4 || (z > 6), 'pine', ['#2B6A6E', '#3A8580'], { min: 12, max: 14, s: 1.2 });
  // string lights
  const pts = [[-12.6, 7.5, 3], [-11.8, 9.6, -7], [11.8, 9.6, -7], [12.8, 7.5, 2.4]]; [[pts[0], pts[1]], [pts[2], pts[3]]].forEach(([a, b]) => { let prev = null; for (let i = 0; i <= 14; i++) { const u = i / 14, p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 1.8, lerp(a[2], b[2], u)]; if (prev) k.beam(prev, p, 0.05, '#1B1840', { round: 1 }); k.glow(new THREE.SphereGeometry(0.17, 8, 6), ['#FFD98A', '#FF9FB2', '#9BE7FF'][i % 3], { p: [p[0], p[1] - 0.2, p[2]], power: 1.7 }); prev = p; } });
  k.beam([-12.6, 0, 3], [-12.6, 7.6, 3], 0.2, '#3A3068', { round: 1 }).beam([12.8, 0, 2.4], [12.8, 7.6, 2.4], 0.2, '#3A3068', { round: 1 });
  g.add(k.build());
  const uK = { value: 0 };
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uK },
    vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uT,uK; float h(float n){return fract(sin(n*127.1)*43758.5);} float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}
      float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
      vec3 ride(vec2 p,float t){ vec3 c=mix(vec3(1.,.62,.32),vec3(.36,.16,.5),smoothstep(-.1,.55,p.y)); float s=length(p-vec2(.25,.13)); c=mix(vec3(1.4,1.15,.7),c,smoothstep(.16,.168,s)); c+=vec3(.7,.3,.1)*exp(-s*5.);
        for(int i=0;i<4;i++){ float f=float(i); float y=-.02-f*.085+(ns(p.x*(2.2+f*.9)+t*(.12+f*.22)+f*17.)-.5)*(.34-f*.05); c=mix(c,mix(vec3(.55,.2,.42),vec3(.07,.03,.16),f/3.),smoothstep(y+.004,y,p.y)); }
        vec2 q=p-vec2(-.22,-.17+.012*sin(t*9.)); float car=step(abs(q.x),.1)*step(abs(q.y),.022)+step(abs(q.x+.005),.05)*step(abs(q.y-.035),.022); c=mix(c,vec3(.95,.25,.3),min(car,1.)); c=mix(c,vec3(.03),smoothstep(.024,.02,min(length(q-vec2(.055,-.026)),length(q-vec2(-.055,-.026))))); c+=vec3(1.,.8,.4)*smoothstep(.22,0.,q.x-.1)*step(.1,q.x)*smoothstep(.03+.18*(q.x-.1),0.,abs(q.y))*.6; return c; }
      vec3 count(vec2 p,float t){ float r=length(p); float a=atan(p.x,p.y)/6.2832; a=fract(a+1.); vec3 c=mix(vec3(.93,.86,.72),vec3(.68,.6,.48),step(a,fract(t))); c=mix(c,vec3(.12),smoothstep(.008,.004,abs(r-.33))+smoothstep(.008,.004,abs(r-.27))+smoothstep(.004,.002,min(abs(p.x),abs(p.y)))); vec2 q=p; float tri=step(-.1,q.x)*step(abs(q.y),(.16-(q.x+.1))*.75)*step(q.x,.16); return mix(c,vec3(.12),tri); }
      void main(){ vec2 p=(vU-.5)*vec2(1.81,1.); vec3 c=mix(ride(p,uT),count(p,uT*.7),step(.001,uK)); c*=.92+.1*h2(floor(vU*vec2(320.,180.))+floor(uT*18.)); c*=1.-.5*dot(vU-.5,vU-.5)*2.; gl_FragColor=vec4(c*1.25,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); scr.position.set(0, sy, sz + 0.02); g.add(scr);
  const sg = halo('#FFB08A', 34, 0.28); sg.position.set(0, sy - 1, sz + 3); g.add(sg);
  // projector beam
  const A = new V(8.1, 4.6, 6.3), c4 = [[-W / 2, sy + H / 2], [W / 2, sy + H / 2], [W / 2, sy - H / 2], [-W / 2, sy - H / 2]], bp = [], bu = [];
  c4.forEach((c, i) => { const n = c4[(i + 1) % 4]; bp.push(A.x, A.y, A.z, c[0], c[1], sz, n[0], n[1], sz); bu.push(0, 1, 1); });
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute('aD', new THREE.Float32BufferAttribute(bu, 1));
  const beam = new THREE.Mesh(bg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT }, vertexShader: 'attribute float aD; varying float vD; varying vec3 vP; void main(){ vD=aD; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float vD; varying vec3 vP; uniform float uT; void main(){ float f=.8+.2*sin(uT*21.)*sin(uT*7.3); gl_FragColor=vec4(vec3(1.,.86,.66)*(.34*pow(1.-vD,1.3)+.035)*f,1.); }' })); beam.renderOrder = 4; g.add(beam);
  const lens = halo('#FFE2B0', 5, 0.9); lens.position.copy(A); g.add(lens);
  // phone with a booking screen (the Flutter client)
  const seatTex = canvasTex(300, 620, (x) => { x.fillStyle = '#12122B'; x.fillRect(0, 0, 300, 620); x.fillStyle = '#E23B57'; rr(x, 24, 40, 150, 20, 8); x.fillStyle = '#5B5A8C'; rr(x, 24, 72, 210, 12, 6); x.fillStyle = '#FFD98A'; x.beginPath(); x.moveTo(40, 130); x.quadraticCurveTo(150, 104, 260, 130); x.lineTo(260, 136); x.quadraticCurveTo(150, 112, 40, 136); x.fill(); const r = rng(7); for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.fillStyle = r() < 0.3 ? '#3A3966' : ((i === 4 && (j === 3 || j === 4)) ? '#FFC857' : '#6E7BFF'); rr(x, 30 + j * 35, 165 + i * 38, 26, 26, 7); } x.fillStyle = '#E23B57'; rr(x, 24, 520, 252, 58, 18); x.fillStyle = '#fff'; rr(x, 90, 543, 120, 13, 6); });
  const ph = phone(3.2, 6.6, seatTex); ph.position.set(-5.4, 4.4, 10.4); ph.rotation.set(-0.12, 0.42, 0.05); g.add(ph); const phl = halo('#7F8BFF', 9, 0.25); phl.position.set(-5.4, 4.4, 9.8); g.add(phl);
  const pop = [], pk = new THREE.IcosahedronGeometry(0.36, 1), pm = new THREE.MeshLambertMaterial({ color: '#FFF1C4', emissive: '#6b5a30' }); for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(pk, pm); m.visible = false; g.add(m); pop.push({ m, v: new V() }); }
  let tk = 0;
  return { group: g, look: 5.4, dist: 45, poke() { uK.value = 1; tk = 3; const r = Math.random; pop.forEach((p) => { p.m.visible = true; p.m.position.set(-10.8, 4, 5.4); p.v.set((r() - 0.5) * 7, 9 + r() * 7, (r() - 0.5) * 7); }); }, update(t, dt) {
    tk -= dt; if (tk <= 0) uK.value = 0;
    ph.position.y = 4.4 + Math.sin(t * 0.9) * 0.25; ph.rotation.y = 0.42 + Math.sin(t * 0.5) * 0.12;
    pop.forEach((p) => { if (!p.m.visible) return; p.v.y -= 16 * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += dt * 6; if (p.m.position.y < -30) p.m.visible = false; });
  } };
}

/* ================= Computer Hardware Store: a city on a motherboard ================= */
export function hardware(ctx) {
  const g = new THREE.Group(), k = new Kit();
  island(k, { r: 14.8, depth: 18, top: '#2E7F78', edge: '#59B59C', rock: '#3D6276', rock2: '#2F4C65', deep: '#1B2D4C', seed: 23 });
  const S = 21; k.rbox(S, 0.7, S * 0.92, 0.3, '#12564E', [0, 0.5, 0], { ao: 1 }).rbox(S + 0.7, 0.4, S * 0.92 + 0.7, 0.2, '#C9A24B', [0, 0.22, 0], { ao: 1 });
  const y0 = 0.86;
  [[-9.6, -8.8], [9.6, -8.8], [-9.6, 8.8], [9.6, 8.8]].forEach(([x, z]) => k.cyl(0.5, 0.5, 0.1, '#E4C477', [x, y0 + 0.02, z]).cyl(0.26, 0.26, 0.14, '#0A3A36', [x, y0 + 0.03, z]));
  // CPU cooler — the central tower
  k.rbox(6.4, 0.5, 6.4, 0.15, '#DDE5EC', [-1.6, y0 + 0.2, -1.6]); for (let i = 0; i < 15; i++) k.box(5.6, 0.16, 4, i % 2 ? '#B8C6D2' : '#D9E4EC', [-1.6, y0 + 1.1 + i * 0.44, -1.9], { ao: 1 }); [-3.6, -2.3, -0.9, 0.4].forEach((x) => k.cyl(0.18, 0.18, 7.4, '#D9854A', [x, y0 + 4, -1.9], { seg: 10 }));
  k.rbox(6, 6.6, 0.5, 0.3, '#1A2438', [-1.6, y0 + 4.1, 0.42]);
  // RAM skyscrapers
  const ram = []; for (let i = 0; i < 4; i++) { const x = 4.2 + i * 1.35; k.box(0.75, 0.6, 9.4, '#0B1628', [x, y0 + 0.25, -2.4]).rbox(0.42, 4.2, 8.8, 0.1, i % 2 ? '#26324E' : '#323F61', [x, y0 + 2.5, -2.4]); ram.push([x, y0 + 4.75, -2.4]); }
  // GPU — a long building with two fans
  k.rbox(11.4, 2.3, 4.2, 0.35, '#222C46', [-3.6, y0 + 1.5, 6]).rbox(11.6, 0.35, 4.4, 0.15, '#8FA3BE', [-3.6, y0 + 0.4, 6]).box(0.25, 3, 4.4, '#B9C6D6', [-9.4, y0 + 1.7, 6]);
  k.glow(new THREE.BoxGeometry(7, 0.16, 0.08), '#5CF2C8', { p: [-3.6, y0 + 1.5, 8.13], power: 1.5 });
  // capacitors, chips, ports
  const r = rng(6); for (let i = 0; i < 9; i++) k.cyl(0.42, 0.42, 1.5, '#3A6FD8', [-8.8 + (i % 3) * 1.05, y0 + 0.75, -7.6 + Math.floor(i / 3) * 1.05], { seg: 14 }).cyl(0.4, 0.42, 0.1, '#D5DEEA', [-8.8 + (i % 3) * 1.05, y0 + 1.52, -7.6 + Math.floor(i / 3) * 1.05], { seg: 14 });
  [[-8.4, 0.6, 1.5], [6.2, 5, 2.4], [8.6, 7.2, 1.2], [1.6, -7.4, 2], [-3.6, -7.2, 1.3]].forEach(([x, z, w]) => { k.box(w, 0.36, w, '#0D1830', [x, y0 + 0.18, z]); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(0.1, 0.12, 0.34, '#D7DEE8', [x + (i - 2) * w * 0.2, y0 + 0.06, z + s * (w / 2 + 0.12)], { ao: 1 }); });
  // the little store
  const sx = 6, sz = 7.4; k.rbox(4.2, 2.6, 2.6, 0.12, '#FFF1DB', [sx, y0 + 1.4, sz]); for (let i = 0; i < 7; i++) k.box(0.62, 0.16, 1.5, i % 2 ? '#FFFFFF' : '#2B59C3', [sx - 1.86 + i * 0.62, y0 + 2.6, sz + 1.8], { r: [0.45, 0, 0], ao: 1 });
  k.glow(new THREE.BoxGeometry(2, 1.1, 0.1), '#FFE6A3', { p: [sx - 0.7, y0 + 1.35, sz + 1.3], power: 1.2 }).box(0.9, 1.8, 0.1, '#2B59C3', [sx + 1.35, y0 + 1, sz + 1.32]).box(4.5, 0.25, 2.9, '#2B59C3', [sx, y0 + 2.8, sz]);
  // traces and pulses
  const tr = [[[-1.6, 1.6], [-1.6, 3.4], [0.8, 3.4]], [[1.6, -1], [3.6, -1]], [[1.6, -2.4], [3.6, -2.4]], [[1.6, -3.8], [3.6, -3.8]], [[-4.8, -1.8], [-7.4, -1.8], [-7.4, 0]], [[-4.8, -3.4], [-6.4, -3.4], [-6.4, -5]], [[-1, -4.8], [-1, -6.4], [0.4, -7.4]], [[2.6, 6], [3.4, 6], [3.8, 7]], [[-2.6, -4.8], [-3.6, -6.4]], [[0.8, 3.4], [6.2, 3.4], [6.2, 3.8]], [[-8.4, 1.5], [-8.4, 3.6]]];
  tr.forEach((l) => l.slice(1).forEach((p, i) => k.beam([l[i][0], y0 + 0.02, l[i][1]], [p[0], y0 + 0.02, p[1]], 0.16, '#E9C76A', { t2: 0.16 })));
  g.add(k.build());
  const fanAt = (rad, x, y, z, rx, c) => { const f = new THREE.Group(), q = new Kit(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; q.box(rad * 0.86, 0.08, rad * 0.42, c, [Math.cos(a) * rad * 0.52, 0, Math.sin(a) * rad * 0.52], { m: undefined, r: [0.5, -a, 0], ao: 1 }); } q.cyl(rad * 0.24, rad * 0.24, 0.3, '#E8EFF7', [0, 0.05, 0]); const sp = q.build(); f.add(sp); const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.1, 8, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#5CF2C8' })); f.add(ring); f.position.set(x, y, z); f.rotation.x = rx; g.add(f); return { sp, ring }; };
  const fans = [fanAt(2.65, -1.6, y0 + 4.1, 0.78, Math.PI / 2, '#93A8C8'), fanAt(1.65, -6.6, y0 + 2.75, 6, 0, '#93A8C8'), fanAt(1.65, -0.8, y0 + 2.75, 6, 0, '#93A8C8')];
  const bars = ram.map(([x, y, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 8.8), new THREE.MeshBasicMaterial({ color: '#fff' })); m.position.set(x, y, z); g.add(m); return m; });
  const cg = halo('#5CF2C8', 16, 0.3); cg.position.set(-1.6, 5, 1.6); g.add(cg); const rg = halo('#8F7BFF', 15, 0.35); rg.position.set(6.2, 5.6, -2.4); g.add(rg);
  const paths = tr.map((l) => { const v = l.map((p) => new V(p[0], y0 + 0.16, p[1])); let L = 0; const seg = v.slice(1).map((p, i) => { const d = p.distanceTo(v[i]); L += d; return d; }); return { v, seg, L }; });
  const pulses = []; paths.forEach((p, i) => { for (let j = 0; j < 2; j++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshBasicMaterial({ color: '#D9FFF1' })); m.add(halo('#5CF2C8', 1.7, 0.9)); g.add(m); pulses.push({ m, p, o: j / 2 + i * 0.13 }); } });
  const flags = []; const parts = new Kit(); parts.rbox(1.2, 1, 1.2, 0.1, '#D9A066', [0, 0, 0]).box(0.26, 1.03, 1.23, '#F3D9A8', [0, 0, 0], { ao: 1 }); const boxes = [0, 1, 2].map((i) => { const b = new Kit(); b.rbox(1.1, 0.9, 1.1, 0.08, '#D9A066', [0, 0, 0]).box(0.24, 0.93, 1.13, '#F3D9A8', [0, 0, 0], { ao: 1 }); const m = b.build(); g.add(m); return m; });
  let sp = 0.6, kick = 0; const cc = new THREE.Color();
  return { group: g, look: 6.2, dist: 41, high: 4, poke() { kick = 1; }, update(t, dt) {
    kick = Math.max(0, kick - dt * 0.3); sp = lerp(sp, 5 + kick * 40, clamp(dt * 2)); fans.forEach((f, i) => { f.sp.rotation.y += dt * sp * (i ? 1.2 : 1); f.ring.material.color.setHSL((0.44 + Math.sin(t * 0.3 + i) * 0.06 + kick * 0.3) % 1, 0.85, 0.65); });
    bars.forEach((b, i) => { cc.setHSL((0.45 + 0.28 * (0.5 + 0.5 * Math.sin(t * 0.9 - i * 0.6)) + kick * t) % 1, 0.9, 0.62); b.material.color.copy(cc); });
    pulses.forEach(({ m, p, o }) => { let d = ((t * (0.35 + kick) + o) % 1) * p.L, i = 0; while (i < p.seg.length - 1 && d > p.seg[i]) { d -= p.seg[i]; i++; } m.position.lerpVectors(p.v[i], p.v[i + 1], clamp(d / p.seg[i])); });
    boxes.forEach((b, i) => { const u = (t * 0.07 + i / 3) % 1; b.position.set(sx - 0.6 + Math.sin(u * 9) * 0.4, y0 + 1 + smooth(u) * 22, sz + 3); b.rotation.y = u * 7; b.scale.setScalar(Math.min(1, u * 12) * Math.min(1, (1 - u) * 6) + 0.001); });
  } };
}

/* ================= Lode Runner: the level runs on its own, guards use BFS. Can be played. ================= */
const MAP = ['......................', '...G......H......G....', '######H###H####H######', '......H........H......', '..G...H--------H...G..', '###H#####....#####H###', '...H......G.......H...', '...H...-------....H...', '######H########H######', '......H........H......', '..G...H...G....H...G..', '######################'];
export function platformer(ctx) {
  const g = new THREE.Group(), k = new Kit(), RW = 22, RH = 12, T = 1.12;
  const isl = island(k, { r: 15.8, depth: 18, top: '#E0975E', edge: '#F6C27C', rock: '#A65A5C', rock2: '#874561', deep: '#51305C', seed: 31 });
  const px = (c) => (c - (RW - 1) / 2) * T, py = (r) => (RH - 1 - r) * T + 0.6;
  k.rbox(RW * T + 1.6, RH * T + 1.4, 0.7, 0.25, '#6A3F86', [0, py(5.5), -1.3], { ao: 0.9 }); const br = rng(2);
  for (let i = 0; i < 60; i++) k.box(1.2, 0.5, 0.1, i % 2 ? '#7A4C98' : '#5F377A', [(br() - 0.5) * RW * T, 0.6 + br() * (RH - 1.4) * T, -0.94], { ao: 1 });
  const cell = (c, r) => (r < 0 ? '.' : r >= RH || c < 0 || c >= RW ? '#' : MAP[r][c]);
  const gold = [];
  for (let r = 0; r < RH; r++) for (let c = 0; c < RW; c++) {
    const q = cell(c, r), x = px(c), y = py(r);
    if (q === '#') { const w = T * 0.96; k.rbox(w, w, 1.7, 0.08, (r + c) % 2 ? '#D9583F' : '#C94A3A', [x, y, 0], { ao: 0.78 }).box(w, 0.07, 1.74, '#8F2E33', [x, y - 0.04, 0], { ao: 1 }).box(0.07, w / 2, 1.74, '#8F2E33', [x + (c % 2 ? 0.2 : -0.2), y + 0.26, 0], { ao: 1 }); if (cell(c, r - 1) !== '#' && cell(c, r - 1) !== undefined) k.box(w, 0.14, 1.76, '#FFB65C', [x, y + w / 2, 0], { ao: 1 }); }
    if (q === 'H') { for (const s of [-1, 1]) k.box(0.13, T, 0.16, '#F7E3B0', [x + s * 0.36, y, 0.25], { ao: 1 }); for (let i = 0; i < 3; i++) k.box(0.72, 0.12, 0.14, '#F7E3B0', [x, y - 0.38 + i * 0.37, 0.25], { ao: 1 }); }
    if (q === '-') k.beam([x - T / 2, y + 0.42, 0.25], [x + T / 2, y + 0.42, 0.25], 0.12, '#F7E3B0', { round: 1 });
    if (q === 'G') gold.push([c, r]);
  }
  const av = (x, z) => Math.abs(z) < 3 && Math.abs(x) < 14 || z > 9 && Math.abs(x) < 6;
  [[-9, 6.4, 3.6], [9.4, 6, 2.6], [-6, 9.4, 1.6], [11.6, 4.4, 1.6], [6, 10, 1.4]].forEach(([x, z, h], i) => { k.rbox(1.1, h, 1.1, 0.5, '#4FA36B', [x, h / 2, z]).ball(0.24, '#FF7FA0', [x, h + 0.1, z]); if (h > 2.4) k.rbox(0.6, 0.6, 1.6, 0.28, '#4FA36B', [x, h * 0.5, z + 1]).rbox(0.6, 1.4, 0.6, 0.28, '#4FA36B', [x, h * 0.5 + 0.5, z + 1.5]); });
  scatter(k, isl, 16, 12, av, 'rock', ['#C97A5C', '#B0625C', '#E3A06C'], { min: 6, max: 14 }); g.add(k.build());
  // gold
  const coins = gold.map(([c, r]) => { const q = new Kit(); q.box(0.62, 0.3, 0.42, '#FFCB3D', [-0.1, -0.35, 0], { ao: 0.9 }).box(0.5, 0.28, 0.4, '#FFE07A', [0.08, -0.08, 0], { ao: 0.9 }); const m = q.build(); m.position.set(px(c), py(r), 0.3); m.add(halo('#FFC93D', 2.6, 0.5)); g.add(m); return { m, c, r, back: 0 }; });
  const man = (body, head, hat) => { const m = new THREE.Group(), b = new Kit(); b.rbox(0.5, 0.5, 0.4, 0.1, body, [0, 0.02, 0]).rbox(0.44, 0.4, 0.42, 0.1, head, [0, 0.46, 0]).box(0.5, 0.14, 0.48, hat, [0, 0.66, 0]).box(0.09, 0.1, 0.05, '#1B1230', [0.1, 0.46, 0.22], { ao: 1 }).box(0.09, 0.1, 0.05, '#1B1230', [-0.08, 0.46, 0.22], { ao: 1 }); m.add(b.build()); m.legs = [-1, 1].map((s) => { const l = new Kit(); l.box(0.18, 0.36, 0.2, '#2A1C44', [0, -0.18, 0], { ao: 1 }); const q = l.build(); q.position.set(s * 0.13, -0.2, 0); m.add(q); return q; }); m.scale.setScalar(1.3); g.add(m); return m; };
  const open = (c, r) => { const q = cell(c, r); return q !== '#' && r >= 0; };
  const held = (c, r) => { const h = cell(c, r), b = cell(c, r + 1); return h === 'H' || h === '-' || b === '#' || b === 'H'; };
  const moves = (c, r) => { if (!held(c, r)) return [[c, r + 1]]; const o = []; if (open(c - 1, r)) o.push([c - 1, r]); if (open(c + 1, r)) o.push([c + 1, r]); if (cell(c, r) === 'H' && open(c, r - 1)) o.push([c, r - 1]); if (open(c, r + 1)) o.push([c, r + 1]); return o; };
  // breadth-first search over the level, returns the first step
  function bfs(from, goal) { const id = (c, r) => r * RW + c, prev = new Map([[id(...from), null]]), q = [from]; while (q.length) { const n = q.shift(); if (goal(n)) { let p = n, last = n; while (prev.get(id(...p))) { last = p; p = prev.get(id(...p)); } return last; } for (const m of moves(...n)) if (!prev.has(id(...m))) { prev.set(id(...m), n); q.push(m); } } return from; }
  const A = [{ m: man('#2FA8FF', '#FFE6CC', '#FFFFFF'), a: [2, 10], b: [2, 10], u: 1, s: 4.6, me: true }, { m: man('#FF5D8F', '#FFD9C2', '#FFC93D'), a: [19, 1], b: [19, 1], u: 1, s: 2.7 }, { m: man('#FF5D8F', '#FFD9C2', '#FFC93D'), a: [2, 1], b: [2, 1], u: 1, s: 2.3 }];
  const api = { playing: false, dir: null, score: 0, onScore: null, reset() { [[2, 10], [19, 1], [2, 1]].forEach((c, i) => { A[i].a = A[i].b = c; A[i].u = 1; }); api.score = 0; api.onScore && api.onScore(0); } }; let flash = 0; const burst = halo('#FF5A4A', 6, 0); g.add(burst);
  const step = (o) => {
    const [c, r] = o.b; o.a = o.b;
    if (o.me) {
      coins.forEach((q) => { if (q.m.visible && q.c === c && q.r === r) { q.m.visible = false; q.back = 7; api.score++; api.onScore && api.onScore(api.score); } });
      if (api.playing) { const m = moves(c, r); let n = null; if (!held(c, r)) n = m[0]; else if (api.dir) n = m.find((v) => v[0] - c === api.dir[0] && v[1] - r === api.dir[1]); o.b = n || o.b; }
      else o.b = bfs([c, r], (n) => coins.some((q) => q.m.visible && q.c === n[0] && q.r === n[1]));
    } else o.b = bfs([c, r], (n) => n[0] === A[0].b[0] && n[1] === A[0].b[1]);
    o.u = 0;
  };
  return { group: g, look: 6.6, dist: 39, high: 1.5, game: api, poke() { coins.forEach((q) => { q.back = 0; q.m.visible = true; }); }, update(t, dt) {
    dt = Math.min(dt, 0.05);
    coins.forEach((q, i) => { if (!q.m.visible) { q.back -= dt; if (q.back <= 0) q.m.visible = true; } q.m.rotation.y = Math.sin(t * 1.5 + i) * 0.5; q.m.position.y = py(q.r) + Math.sin(t * 2.4 + i) * 0.05; });
    A.forEach((o) => {
      const fall = !held(...o.a); o.u += dt * (fall ? 9 : o.s); if (o.me && api.playing && o.a[0] === o.b[0] && o.a[1] === o.b[1]) o.u = 1; if (o.u >= 1) step(o); const u = clamp(o.u), x = lerp(px(o.a[0]), px(o.b[0]), u), y = lerp(py(o.a[1]), py(o.b[1]), u);
      const mv = o.a[0] !== o.b[0] || o.a[1] !== o.b[1], hang = cell(...o.a) === '-' && cell(...o.b) === '-'; o.m.position.set(x, y + (hang ? -0.28 : 0.1) + (mv && !fall ? Math.abs(Math.sin(t * 13)) * 0.05 : 0), 0.42);
      const w = mv ? Math.sin(t * 13) * 0.8 : 0; o.m.legs[0].rotation.x = w; o.m.legs[1].rotation.x = -w; const d = Math.sign(o.b[0] - o.a[0]); o.m.rotation.y = lerp(o.m.rotation.y, o.b[1] < o.a[1] ? Math.PI : d * 0.95, clamp(dt * 12));
    });
    flash = Math.max(0, flash - dt * 1.6); burst.material.opacity = flash;
    for (let i = 1; i < 3; i++) if (A[i].m.position.distanceTo(A[0].m.position) < 0.7) { flash = 1; burst.position.copy(A[0].m.position); api.reset(); break; }
  } };
}

/* ================= NeoFit: running track and heavy iron ================= */
export function gym(ctx) {
  const g = new THREE.Group(), k = new Kit();
  const isl = island(k, { r: 16, depth: 19, top: '#78C85A', edge: '#ADE070', rock: '#9A8F93', rock2: '#7C7488', deep: '#50507C', seed: 41, bump: 0.2, flat: 0.86 });
  const ringG = (a, b, y, c) => { const q = new THREE.RingGeometry(a, b, 72); q.rotateX(-Math.PI / 2); k.add(q, c, { p: [0, y, 0], ao: 1 }); };
  ringG(9.9, 13.3, 0.06, '#D9573C'); [9.95, 11, 12.1, 13.2].forEach((r) => ringG(r, r + 0.1, 0.09, '#FFF3E4')); k.box(3.4, 0.05, 0.34, '#FFF3E4', [11.6, 0.1, 0], { ao: 1 });
  k.cyl(8.2, 8.5, 0.5, '#EDE6DA', [0, 0.25, 0], { seg: 48 }).cyl(7.6, 7.6, 0.1, '#3D4663', [0, 0.52, 0], { seg: 48 });
  // squat rack
  [-3.3, 3.3].forEach((x) => { k.box(0.5, 7, 0.5, '#2E3654', [x, 4, -1.6]).box(0.5, 7, 0.5, '#2E3654', [x, 4, -4]).box(0.4, 0.4, 2.8, '#F2B632', [x, 7.4, -2.8]).box(0.8, 0.35, 0.9, '#F2B632', [x, 4.2, -1.1]).box(0.7, 0.35, 3.4, '#2E3654', [x, 0.7, -2.8]); }); k.box(7, 0.5, 0.5, '#F2B632', [0, 7.4, -4]).box(7, 0.4, 0.4, '#F2B632', [0, 7.4, -1.6]);
  // bench
  k.rbox(1.7, 0.5, 5, 0.2, '#E0457B', [0, 1.9, 2.2]).box(0.4, 1.3, 0.4, '#2E3654', [0, 1.1, 0.4]).box(0.4, 1.3, 0.4, '#2E3654', [0, 1.1, 4]).box(1.8, 0.2, 0.4, '#2E3654', [0, 0.65, 0.4]).box(1.8, 0.2, 0.4, '#2E3654', [0, 0.65, 4]);
  // kettlebells and dumbbells
  [[-5.4, 3.4, 1.15, '#4C6FE8'], [-3.4, 5.6, 0.85, '#F2B632'], [5.6, 3, 1, '#2FA98C']].forEach(([x, z, s, c]) => k.ball(s, c, [x, 0.5 + s * 0.85, z], { d: 3 }).torus(s * 0.55, s * 0.17, '#3A4264', [x, 0.5 + s * 1.95, z]).cyl(s * 0.6, s * 0.7, 0.2, c, [x, 0.6, z]));
  for (let i = 0; i < 4; i++) { const z = 4.8 + i * 0.05, x = 3 + i * 0.95; k.cyl(0.12, 0.12, 1.3, '#C9D2E3', [x, 1.05, z], { r: [Math.PI / 2, 0, 0], seg: 8 }); for (const s of [-1, 1]) k.cyl(0.42, 0.42, 0.42, ['#E0457B', '#4C6FE8', '#F2B632', '#2FA98C'][i], [x, 1.05, z + s * 0.62], { r: [Math.PI / 2, 0, 0], seg: 6 }); }
  scatter(k, isl, 12, 14, (x, z) => Math.hypot(x, z) < 13.9 || z > 7, 'round', ['#3F9E55', '#67BE58', '#8FD161'], { min: 13.9, max: 14.8, s: 0.85 });
  g.add(k.build());
  // giant barbell
  const bar = new THREE.Group(), q = new Kit(); q.cyl(0.16, 0.16, 15, '#DCE4F0', [0, 0, 0], { r: [0, 0, Math.PI / 2], ao: 1 }); [[1.9, 0.6, '#E0457B'], [1.65, 0.5, '#4C6FE8'], [1.25, 0.45, '#F2B632']].forEach(([r, w, c], i) => { for (const s of [-1, 1]) { const x = s * (4.5 + i * 0.66); q.cyl(r, r, w, c, [x, 0, 0], { r: [0, 0, Math.PI / 2], seg: 30, ao: 0.85 }).cyl(r * 0.6, r * 0.6, w + 0.08, new THREE.Color(c).multiplyScalar(0.7), [x, 0, 0], { r: [0, 0, Math.PI / 2], seg: 24, ao: 1 }); } }); bar.add(q.build()); g.add(bar);
  // progress rings
  const R = ['#FF4F7B', '#FFC531', '#3FE0B0'].map((c, i) => { const rad = 4.7 - i * 0.95; const base = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.33, 10, 90), new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: 0.28 })); const m = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.36, 12, 120).rotateZ(Math.PI / 2).scale(-1, 1, 1), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); const w = new THREE.Group(); w.add(base, m); w.position.set(0, 14.4, -5.6); g.add(w); return { w, m, n: m.geometry.index.count, i }; });
  // runners
  const run = (c, h) => { const m = new THREE.Group(), b = new Kit(); b.rbox(0.62, 0.8, 0.42, 0.16, c, [0, 1.35, 0]).ball(0.33, '#FFDDBE', [0, 2.08, 0]).ball(0.35, h, [0, 2.17, -0.05], { s: [1, 0.85, 1] }); m.add(b.build()); m.l = [0, 1, 2, 3].map((i) => { const z = new Kit(); i < 2 ? z.box(0.2, 0.95, 0.24, '#2E3654', [0, -0.45, 0]).box(0.24, 0.16, 0.42, '#fff', [0, -0.9, 0.08]) : z.box(0.15, 0.62, 0.17, '#FFDDBE', [0, -0.3, 0]); const p = z.build(); p.position.set((i % 2 ? 1 : -1) * (i < 2 ? 0.17 : 0.42), i < 2 ? 1 : 1.65, 0); m.add(p); return p; }); g.add(m); return m; };
  const RN = [['#4C6FE8', '#4B2E2A', 10.5, 0.26, 0], ['#E0457B', '#E7B64A', 11.6, 0.23, 1.9], ['#F2B632', '#1D1B3A', 12.6, 0.3, 3.6], ['#2FA98C', '#7A3E2A', 11.1, 0.2, 4.9]].map(([c, h, r, s, o]) => ({ m: run(c, h), r, s, o }));
  // phone with the workout screen
  const tex = canvasTex(300, 620, (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 300, 620); x.fillStyle = '#0B7F70'; x.fillRect(0, 0, 300, 120); x.fillStyle = '#fff'; rr(x, 24, 48, 130, 18, 8); x.globalAlpha = .6; rr(x, 24, 78, 180, 11, 5); x.globalAlpha = 1; x.lineWidth = 20; x.lineCap = 'round'; x.strokeStyle = '#E3F2EE'; x.beginPath(); x.arc(150, 225, 66, 0, 7); x.stroke(); x.strokeStyle = '#E0457B'; x.beginPath(); x.arc(150, 225, 66, -1.57, 2.6); x.stroke(); [90, 130, 70, 160, 110, 180, 140].forEach((h, i) => { x.fillStyle = i === 5 ? '#F2B632' : '#5FC7B2'; rr(x, 30 + i * 36, 480 - h * 0.75, 22, h * 0.75, 7); }); x.fillStyle = '#0B7F70'; rr(x, 24, 520, 252, 56, 18); });
  const ph = phone(3.3, 6.8, tex, '#26304E'); ph.position.set(8, 5, 6.8); ph.rotation.set(-0.1, -0.4, -0.05); g.add(ph);
  const wf = waterfall(2.6, 22, U.uT); wf.position.set(-14.6, -0.3, 4); wf.rotation.y = -1.25; g.add(wf);
  let lift = 0; return { group: g, look: 7, dist: 50, poke() { lift = 1; }, update(t, dt) {
    lift = Math.max(0, lift - dt * 0.45); const u = 0.5 - 0.5 * Math.cos(t * 1.1); bar.position.set(0, 4.75 + u * 1.7 + Math.sin(lift * Math.PI) * 5, -0.9); bar.rotation.x = Math.sin(lift * Math.PI) * 4; bar.rotation.z = Math.sin(t * 1.1) * 0.015;
    R.forEach(({ w, m, n, i }) => { const f = clamp(0.5 - 0.5 * Math.cos(t * 0.35 + i * 0.9)) * 0.75 + 0.22; m.geometry.setDrawRange(0, 0); const segs = 120, k2 = Math.floor(f * segs); setArc(m, k2); w.rotation.y = Math.sin(t * 0.4) * 0.22; });
    RN.forEach(({ m, r, s, o }) => { const a = -(t * s * (1 + lift * 2) + o); m.position.set(Math.cos(a) * r, 0.1 + Math.abs(Math.sin(t * 7 + o)) * 0.16, Math.sin(a) * r); m.rotation.y = -a + Math.PI; const w = Math.sin(t * 7 + o); m.l[0].rotation.x = w * 0.9; m.l[1].rotation.x = -w * 0.9; m.l[2].rotation.x = -w * 0.9; m.l[3].rotation.x = w * 0.9; });
    ph.position.y = 5 + Math.sin(t) * 0.25; ph.rotation.y = -0.4 + Math.sin(t * 0.6) * 0.1;
  } };
}
// Show only the first `k` of 120 torus segments (index is ordered ring by ring → rebuild once per tube row)
function setArc(m, k) {
  const g = m.geometry; if (!g.userData.ord) { const src = g.index.array, rows = 12, segs = 120, out = new src.constructor(src.length); let o = 0; for (let s = 0; s < segs; s++) for (let r = 0; r < rows; r++) for (let i = 0; i < 6; i++) out[o++] = src[(r * segs + s) * 6 + i]; g.setIndex(new THREE.BufferAttribute(out, 1)); g.userData.ord = 1; }
  g.setDrawRange(0, k * 12 * 6);
}

/* ================= Library: education and any extra section ================= */
export function library(ctx, v = 0) {
  const g = new THREE.Group(), k = new Kit();
  const pal = [['#C9A7E8', '#E6CBF2'], ['#8FC7E8', '#C2E6F2'], ['#E8B58F', '#F2D9C2']][v % 3];
  const isl = island(k, { r: 14, depth: 17, top: pal[0], edge: pal[1], rock: '#7B6BA6', rock2: '#5F528E', deep: '#352C66', seed: 51 + v });
  const cols = ['#E5484D', '#3E7BFA', '#F4C430', '#2BA35B', '#7B5CFF', '#F2762E', '#0FA3A3'], r = rng(3 + v); let y = 0;
  const book = (x, y, z, w, h, d, c, ry) => { k.box(w, h, d, c, [x, y + h / 2, z], { r: [0, ry, 0], ao: 0.9 }); const m = new THREE.Matrix4().makeRotationY(ry); const p = new V(0.16 * w * 0.3 + 0.12, 0, 0).applyMatrix4(m); k.box(w * 0.98, h * 0.72, d * 0.94, '#FFF7E8', [x + p.x, y + h / 2, z + p.z], { r: [0, ry, 0], ao: 0.95 }); };
  for (let i = 0; i < 6; i++) { const h = 1.1 + r() * 0.7; book((r() - 0.5) * 0.9, y, (r() - 0.5) * 0.9, 10 - i * 0.7, h, 7.4 - i * 0.45, cols[(i + v) % 7], (r() - 0.5) * 0.5); y += h; }
  let y2 = 0; for (let i = 0; i < 3; i++) { book(-8.4, y2, 4.6, 5 - i * 0.5, 0.8, 3.6 - i * 0.3, cols[(i + 4 + v) % 7], 0.5 + (r() - 0.5) * 0.5); y2 += 0.8; }
  // columns
  [[8.4, 3.4], [10.6, -1.4], [9.4, -6], [-9.6, -4.6]].forEach(([x, z], i) => { const h = [6.4, 8, 7.2, 7.6][i]; k.cyl(0.75, 0.85, h, '#F6EEFF', [x, h / 2 + 0.4, z], { seg: 12, flat: true }).box(2.3, 0.5, 2.3, '#E3D6F5', [x, 0.25, z]).box(2.2, 0.55, 2.2, '#E3D6F5', [x, h + 0.6, z]); }); k.beam([10.6, 8.95, -1.4], [9.4, 8.15, -6], 0.9, '#E3D6F5');
  scatter(k, isl, 9, 8, (x, z) => Math.hypot(x, z) < 8 || x > 6 || (x < -5 && z > 1), 'pine', ['#5B4FA8', '#7A6BC8'], { min: 8, max: 12.6, s: 1.1 }); g.add(k.build());
  const cap = new THREE.Group(), c = new Kit(); c.cyl(1.9, 1.9, 1.3, '#1F1B44', [0, 0, 0], { seg: 20 }).box(5.4, 0.28, 5.4, '#2B2560', [0, 0.8, 0], { r: [0, Math.PI / 4, 0], ao: 1 }).cyl(0.22, 0.22, 0.2, '#F4C430', [0, 1.02, 0]).beam([0, 1, 0], [2.9, 0.98, 1.4], 0.12, '#F4C430', { round: 1 }).beam([2.9, 0.98, 1.4], [3, -1.1, 1.5], 0.12, '#F4C430', { round: 1 }).cone(0.3, 0.9, '#F4C430', [3, -1.4, 1.5]); cap.add(c.build()); g.add(cap); const h = halo('#FFD98A', 15, 0.35); g.add(h);
  const pages = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshLambertMaterial({ color: '#FFFBF0', side: THREE.DoubleSide, emissive: '#555066' })); g.add(m); pages.push(m); }
  const sp = spring(); return { group: g, look: 8, dist: 43, high: 2, poke() { sp.hit(); }, update(t, dt) { const w = sp.step(dt); cap.position.y = y + 2.6 + Math.sin(t) * 0.35 + sp.k * sp.k * 5; cap.rotation.set(0.08, t * 0.35 + sp.k * 6, 0.06 + w * 0.3); h.position.y = y + 2.6; pages.forEach((m, i) => { const u = (t * 0.035 + i / 14) % 1, a = u * 11 + i; m.position.set(Math.cos(a) * (4 + u * 5), 2 + u * 20, Math.sin(a) * (4 + u * 5)); m.rotation.set(t * 0.7 + i, a, t * 0.4); m.scale.setScalar(Math.min(1, u * 8) * Math.min(1, (1 - u) * 5) + 0.001); }); } };
}

/* ================= Generic places for new projects, chosen by category ================= */
function base(ctx, seed, top, edge) { const g = new THREE.Group(), k = new Kit(); const isl = island(k, { r: 14.5, depth: 18, top, edge, seed }); return { g, k, isl }; }
export function generic(kind, seed, color) {
  const pal = [['#7CC36A', '#A6DB86'], ['#E0A05E', '#F6CC8C'], ['#6FA8D8', '#A8D4F0'], ['#A78BD8', '#CDB8F0']][seed % 4], { g, k, isl } = base(null, 60 + seed * 7, ...pal); const col = new THREE.Color(color || '#6B4EFF'), dark = '#232845';
  k.cyl(7.4, 7.9, 0.6, '#EFE7DC', [0, 0.3, 0], { seg: 12, flat: true });
  const art = canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#' + col.clone().multiplyScalar(0.25).getHexString(); x.fillRect(0, 0, w, h); x.fillStyle = '#' + col.getHexString(); rr(x, 30, 30, 300, 40, 12); for (let i = 0; i < 6; i++) { x.globalAlpha = 0.9 - i * 0.1; x.fillStyle = i % 2 ? '#FFFFFF' : '#FFD98A'; rr(x, 30 + (i % 3) * 24, 100 + i * 42, 160 + ((i * 97) % 230), 20, 8); } x.globalAlpha = 1; });
  let spin = null;
  if (kind === 'mobile') { const p = phone(6, 12, art, dark); p.position.set(0, 7.2, 0); g.add(p); spin = p; }
  else if (kind === 'backend') { for (let i = 0; i < 3; i++) { const x = (i - 1) * 4.4; k.rbox(3.6, 9 - Math.abs(i - 1) * 1.6, 3.4, 0.2, dark, [x, 0.6 + (9 - Math.abs(i - 1) * 1.6) / 2, 0]); for (let j = 0; j < 6 - Math.abs(i - 1); j++) { k.box(3.1, 0.9, 0.14, '#3C456E', [x, 1.8 + j * 1.35, 1.74], { ao: 1 }); for (let q = 0; q < 3; q++) k.glow(new THREE.BoxGeometry(0.2, 0.2, 0.1), q === 1 ? '#5CF2C8' : '#FFD166', { p: [x - 1.2 + q * 0.4, 1.8 + j * 1.35, 1.86], power: 1.4 }); } } }
  else if (kind === 'game') { k.rbox(6, 11, 4.4, 0.4, col, [0, 6.1, -0.4]).box(5, 3.8, 0.4, dark, [0, 8.2, 1.8]).box(6, 0.8, 2.6, dark, [0, 4.9, 2.6], { r: [0.2, 0, 0] }).cyl(0.13, 0.13, 1.4, '#DCE4F0', [-1.4, 5.9, 2.8]).ball(0.42, '#E5484D', [-1.4, 6.7, 2.8]); [0, 1, 2].forEach((i) => k.cyl(0.32, 0.32, 0.3, ['#FFD166', '#4CF0B0', '#6FE3FF'][i], [0.4 + i * 0.85, 5.4, 2.8])); const s = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), screenMat(art)); s.position.set(0, 8.2, 2.02); g.add(s); }
  else { k.rbox(14, 9.4, 0.8, 0.4, dark, [0, 8, 0]).box(1.4, 3, 0.8, '#8C94B8', [0, 2.2, -0.3]).rbox(6, 0.4, 3, 0.15, '#8C94B8', [0, 0.8, 0]).rbox(9, 0.4, 2.8, 0.15, '#DDE3F2', [0, 0.85, 4.4]); const s = new THREE.Mesh(new THREE.PlaneGeometry(13.2, 8.6), screenMat(art)); s.position.set(0, 8, 0.42); g.add(s); }
  scatter(k, isl, 12, seed + 3, (x, z) => Math.hypot(x, z) < 8.6, 'round', ['#4FA35A', '#6CBF63', '#8FD161'], { min: 9, max: 13 }); g.add(k.build());
  const sp = spring(); return { group: g, look: 7, dist: 46, poke() { sp.hit(); }, update(t, dt) { const w = sp.step(dt); g.scale.setScalar(1 + w * 0.03); if (spin) { spin.rotation.y = Math.sin(t * 0.5) * 0.3 + w; spin.position.y = 7.4 + Math.sin(t) * 0.25; } } };
}

/* ================= Skills: an orrery, one orbit per skill group ================= */
export function orrery(groups) {
  const g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt); const cols = ['#FFD166', '#FF7FA0', '#6FE3FF', '#8CF29B', '#C79BFF', '#FF9E6B', '#7FA8FF', '#5CF2C8'];
  const k = new Kit(); k.glow(new THREE.IcosahedronGeometry(2.3, 1), '#FFE7A8', { power: 1.25 }); const core = k.build(); tilt.add(core); tilt.add(halo('#FFC46B', 20, 0.75)); tilt.add(halo('#FF7FA0', 42, 0.25));
  const O = groups.map((grp, i) => {
    const o = new THREE.Group(), rad = 4.4 + i * 1.62, c = cols[i % 8], n = (grp.items || []).length; o.rotation.set(Math.sin(i * 1.7) * 0.32, 0, Math.cos(i * 2.3) * 0.32); tilt.add(o);
    const line = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.035, 5, 120).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.45, depthWrite: false })); o.add(line);
    const sp = new THREE.Group(); o.add(sp); const P = [];
    for (let j = 0; j < n; j++) { const it = grp.items[j], strong = typeof it === 'string', s = strong ? 0.5 : 0.32, m = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, flatShading: true })); const a = j / n * TAU; m.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad); m.add(halo(c, s * 6, 0.5)); sp.add(m); P.push(m); }
    return { o, sp, line, P, s: 0.3 / (1 + i * 0.32) * (i % 2 ? -1 : 1), k: 0 };
  });
  let hot = -1, kick = 0; return { group: g, look: 2, dist: 44, high: -9, poke() { kick = 1; }, highlight(i) { hot = i; }, update(t, dt) { kick = Math.max(0, kick - dt * 0.4); tilt.rotation.x = 0.42 + Math.sin(t * 0.2) * 0.06; core.rotation.y = t * 0.3; O.forEach((o, i) => { o.k = lerp(o.k, i === hot ? 1 : 0, clamp(dt * 7)); o.sp.rotation.y += dt * o.s * (1 + kick * 14); o.line.material.opacity = (hot >= 0 ? 0.22 : 0.45) + o.k * 0.75; o.P.forEach((m) => m.scale.setScalar(1 + o.k * 0.9)); }); } };
}

/* ================= End of a world: monitors that lead further ================= */
// dests: [{ title, color, svg }]
export function gates(dests) {
  const g = new THREE.Group(), k = new Kit(), n = dests.length, S = [];
  const isl = island(k, { r: 15.5, depth: 17, top: '#7F78B8', edge: '#A9A2DE', rock: '#6A5F96', rock2: '#544A80', deep: '#312A5C', seed: 71 });
  k.cyl(11.4, 12, 0.5, '#C9C2EC', [0, 0.25, 0], { seg: 48 }).cyl(9.4, 9.4, 0.14, '#E3DEFA', [0, 0.56, 0], { seg: 48 }); k.glow(new THREE.TorusGeometry(10.3, 0.08, 6, 90), '#FFD27A', { p: [0, 0.6, 0], r: [Math.PI / 2, 0, 0], power: 1.3 });
  const w = 6.2, h = 4.65, half = (n - 1) / 2, shell = '#E9DDC9', dark = '#CDBDA8';
  scatter(k, isl, 9, 33, (x, z) => Math.hypot(x, z) < 12.4 || z > 3, 'pine', ['#5F55AE', '#8076CE'], { min: 12.4, max: 14, s: 1.1 }); g.add(k.build());
  dests.forEach((d, i) => {
    const u = i - half, m = new THREE.Group(), q = new Kit(), y = 6.4 + (n > 2 && Math.abs(u) < 0.6 ? 2.6 : 0);
    q.rbox(w + 1.5, 0.85, 1.3, 0.3, shell, [0, h / 2 + 0.4, 0]).rbox(w + 1.5, 1.25, 1.3, 0.3, shell, [0, -h / 2 - 0.6, 0]).rbox(0.9, h + 1.6, 1.3, 0.3, shell, [-w / 2 - 0.35, 0, 0]).rbox(0.9, h + 1.6, 1.3, 0.3, shell, [w / 2 + 0.35, 0, 0]).rbox(w * 0.92, h * 0.92, 2, 0.4, dark, [0, 0, -1.4]).rbox(w * 0.6, h * 0.6, 1.6, 0.4, dark, [0, 0, -2.8]); q.glow(new THREE.SphereGeometry(0.13, 8, 6), '#5CF2A0', { p: [w / 2 - 0.1, -h / 2 - 0.6, 0.68], power: 1.8 }); m.add(q.build());
    const c = '#' + new THREE.Color(d.color).getHexString(), paint = (img) => (x, W, H) => { const f = x.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#' + new THREE.Color(d.color).multiplyScalar(0.35).getHexString()); f.addColorStop(1, c); x.fillStyle = f; x.fillRect(0, 0, W, H); if (img) x.drawImage(img, W / 2 - 92, 44, 184, 184); x.fillStyle = '#fff'; x.textAlign = 'center'; let fs = 62; do { x.font = '700 ' + fs + 'px Tektur, "Trebuchet MS", sans-serif'; fs -= 3; } while (x.measureText(d.title).width > W - 50 && fs > 20); x.fillText(d.title, W / 2, 312); x.fillStyle = 'rgba(0,0,0,.10)'; for (let j = 0; j < H; j += 6) x.fillRect(0, j, W, 2); };
    const tex = canvasTex(512, 384, paint()), img = new Image(); img.onload = () => tex.redraw(paint(img)); img.src = 'data:image/svg+xml,' + encodeURIComponent(d.svg);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat(tex)); s.position.z = 0.3; s.userData.dest = i; m.add(s); S.push(s); const hl = halo(d.color, 15, 0.34); hl.position.z = 0.6; m.add(hl);
    const step = n > 3 ? 6.1 : 8.4; m.position.set(u * step, y, -1.5 + Math.abs(u) * 2.4); m.rotation.y = -u * 0.3; m.userData = { y, o: i * 1.7 }; m.scale.setScalar(n > 3 ? 0.72 : 1); g.add(m);
  });
  const P = []; for (let i = 0; i < 16; i++) { const c = halo('#FFD27A', 1.5, 0.7); g.add(c); P.push(c); }
  let hot = -1; return { group: g, look: 6.4, dist: 46, screens: S, poke() {}, hover(i) { hot = i; }, target(i, p, l) { const m = S[i]; m.updateWorldMatrix(true, false); l.setFromMatrixPosition(m.matrixWorld); p.set(0, 0, 1).transformDirection(m.matrixWorld).multiplyScalar(2.2).add(l); }, update(t, dt) {
    S.forEach((s, i) => { const m = s.parent, q = m.userData; m.position.y = q.y + Math.sin(t * 0.8 + q.o) * 0.35; const z = lerp(m.scale.z, (n > 3 ? 0.72 : 1) * (i === hot ? 1.09 : 1), clamp(dt * 9)); m.scale.setScalar(z); });
    P.forEach((c, i) => { const u = (t * 0.07 + i / 16) % 1, a = i * 2.4 + u * 3; c.position.set(Math.cos(a) * (10.3 - u * 3), 0.6 + u * 13, Math.sin(a) * (10.3 - u * 3)); c.material.opacity = Math.sin(u * Math.PI) * 0.7; });
  } };
}

/* ================= Projects: a giant zipped folder, the pictures of all projects fly out of it ================= */
// dests: [{ title, color, svg, pics: [url] }]
export function archive(dests) {
  const g = new THREE.Group(), k = new Kit(), S = [], amber = '#FFC22E', deep = '#EE9A16';
  const isl = island(k, { r: 15.5, depth: 18, top: '#7FB7E8', edge: '#B4DBF7', rock: '#6A6AA8', rock2: '#525089', deep: '#2F2B60', seed: 87 });
  k.cyl(10.6, 11.2, 0.5, '#D9E6FA', [0, 0.25, 0], { seg: 48 });
  // the folder: back with a tab, sheets, front leaning towards the visitor
  k.rbox(15, 7.6, 0.8, 0.35, deep, [0, 4.2, -1.6]).rbox(5.4, 2, 0.8, 0.35, deep, [-4.6, 8.2, -1.6]);
  [['#FFFFFF', 13.6, 7.7, -0.9], ['#E9E4F9', 13.2, 7.3, -0.3], ['#FFFFFF', 13.4, 6.9, 0.3]].forEach(([c, w, y, z], i) => k.box(w, 1.6, 0.16, c, [i % 2 ? 0.2 : -0.1, y, z], { ao: 0.95 }));
  const F = new THREE.Matrix4().makeRotationX(0.2).setPosition(0, 0.5, 2.3), on = (o) => ({ ...o, m: F });
  k.rbox(15.4, 6.8, 0.8, 0.35, amber, [0, 3.4, 0], on()); k.box(1.5, 6.7, 0.2, '#7A4A05', [0, 3.4, 0.38], on({ ao: 1 }));
  for (let i = 0; i < 13; i++) k.box(0.62, 0.24, 0.26, i % 2 ? '#F4F6FC' : '#C6CDDF', [i % 2 ? 0.2 : -0.2, 0.5 + i * 0.49, 0.5], on({ ao: 1 }));
  k.rbox(1.1, 1.1, 0.5, 0.18, '#DCE2F0', [0, 6.1, 0.66], on({ ao: 1 })); k.torus(0.42, 0.14, '#F4F6FC', [0, 5.1, 0.86], on({ s: [1, 1.5, 1], ao: 1 }));
  // floppy disks around it
  const disk = (x, y, z, r, c) => { const m = new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new V(1, 1, 1)), o = { m, ao: 1 }; k.rbox(3.4, 3.4, 0.34, 0.14, c, [0, 0, 0], o).box(1.7, 1.1, 0.42, '#D5DBEA', [0.1, 1.1, 0], o).box(0.4, 0.75, 0.46, c, [0.45, 1.1, 0], o).box(2.5, 1.5, 0.4, '#FFFBF0', [0, -0.8, 0], o); };
  disk(-10.4, 1.9, 4.4, [-0.22, 0.5, 0.08], '#5B3FE0'); disk(-8.4, 0.75, 7.6, [-Math.PI / 2, 0, 0.5], '#E5484D'); disk(10.6, 1.9, 4.2, [-0.22, -0.5, -0.06], '#0FA38A');
  scatter(k, isl, 9, 41, (x, z) => Math.hypot(x, z) < 12 || z > 3, 'pine', ['#3F6FB8', '#5C93D6'], { min: 12, max: 14, s: 1.1 }); g.add(k.build());
  const n = dests.length, rows = n > 3 ? 2 : 1, cols = Math.ceil(n / rows), w = 6.6, h = 4.2, fit = Math.min(1, 3 / cols);
  dests.forEach((d, i) => {
    const m = new THREE.Group(), q = new Kit(), row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), u = (i % cols) - (inRow - 1) / 2;
    q.rbox(w + 0.6, h + 0.6, 0.5, 0.24, '#F7F4FF', [0, 0, 0], { ao: 1 }).rbox(w + 0.6, 0.5, 0.56, 0.2, d.color, [0, -h / 2 - 0.12, 0], { ao: 1 }); m.add(q.build());
    // without its pictures (none in content.js, or the page is opened as a file and the browser does not let WebGL read them) a frame shows the project's icon
    const plain = (img) => (x, W, H) => { const f = x.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#' + new THREE.Color(d.color).multiplyScalar(0.4).getHexString()); f.addColorStop(1, d.color); x.fillStyle = f; x.fillRect(0, 0, W, H); if (img) x.drawImage(img, W / 2 - 80, 34, 160, 160); x.fillStyle = '#fff'; x.textAlign = 'center'; let fs = 52; do { x.font = '700 ' + fs + 'px Tektur, "Trebuchet MS", sans-serif'; fs -= 2; } while (x.measureText(d.title).width > W - 40 && fs > 18); x.fillText(d.title, W / 2, 268); };
    const tex = canvasTex(512, 326, plain()), s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMat(tex)); s.position.z = 0.27; s.userData.dest = i; m.add(s); S.push(s);
    m.userData = { x: u * 8 * fit, y: rows > 1 ? (row ? 10.6 : 15.8) : 12.6, z: 0.4 + Math.abs(u) * 1.9, r: -u * 0.24, o: i * 1.7, k: 0, hot: 0, d, tex, plain }; g.add(m);
  });
  const load = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
  async function dress({ d, tex, plain }) {
    const icon = await load('data:image/svg+xml,' + encodeURIComponent(d.svg)); if (icon) tex.redraw(plain(icon));
    const pics = (await Promise.all(d.pics.map(load))).filter(Boolean); if (!pics.length) return; const tall = pics[0].height > pics[0].width * 1.3;
    const draw = (x, W, H) => { const put = (im, a, b, c, e) => { const z = Math.max(c / im.width, e / im.height); x.drawImage(im, 0, 0, c / z, e / z, a, b, c, e); }; x.fillStyle = d.color; x.fillRect(0, 0, W, H); if (!tall) put(pics[0], 0, 0, W, H); else { const p = pics.slice(0, 3), c = 132, gap = 22, a = (W - p.length * c - (p.length - 1) * gap) / 2; p.forEach((im, i) => put(im, a + i * (c + gap), i === 1 ? 14 : 30, c, H)); } };
    try { const c = Object.assign(document.createElement('canvas'), { width: 512, height: 326 }), x = c.getContext('2d'); draw(x, 512, 326); x.getImageData(0, 0, 1, 1); } catch (e) { return; } tex.redraw(draw);
  }
  const glow = halo('#FFD27A', 26, 0.4); glow.position.set(0, 8.6, -0.6); g.add(glow); const P = []; for (let i = 0; i < 16; i++) { const c = halo('#FFE3A0', 1.4, 0.7); g.add(c); P.push(c); }
  let hot = -1, open = 0, dressed = false; return { group: g, look: 9.2, dist: 50, high: 1, far: 112, tall: 23, stay: 50, screens: S, poke() {}, hover(i) { hot = i; }, target(i, p, l) { const m = S[i]; m.updateWorldMatrix(true, false); l.setFromMatrixPosition(m.matrixWorld); p.set(0, 0, 1).transformDirection(m.matrixWorld).multiplyScalar(2).add(l); }, update(t, dt, dist = 0) { const st = this.stay;
    if (!dressed) { dressed = true; S.forEach((s) => dress(s.parent.userData)); }
    open = dist > st * 2.2 ? 0 : dist < st * 1.5 ? Math.min(1.9, open + dt * 1.1) : open;
    S.forEach((s, i) => { const m = s.parent, q = m.userData, e = smooth(open - i * 0.13), up = Math.sin(e * Math.PI) * 2.2; q.hot = lerp(q.hot, i === hot ? 1 : 0, clamp(dt * 9)); m.position.set(q.x * e, lerp(5, q.y, e) + up + Math.sin(t * 0.8 + q.o) * 0.28 * e, lerp(-0.6, q.z, e) + q.hot * 1.4); m.rotation.set(0, q.r * e, (1 - e) * 0.5); m.scale.setScalar(Math.max(0.001, lerp(0.35, 1, e) * fit * (1 + q.hot * 0.1))); });
    P.forEach((c, i) => { const u = (t * 0.08 + i / 16) % 1, a = i * 2.4; c.position.set(Math.cos(a) * (2 + u * 9), 7.5 + u * 12, 0.4 + Math.sin(a) * (1 + u * 4)); c.material.opacity = Math.sin(u * Math.PI) * 0.7; });
  } };
}
