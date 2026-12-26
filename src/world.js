// Scene assembly, the flight path and the render loop.
import * as THREE from 'three';
import { Kit, TAU, lerp, clamp, smooth, halo, rng } from './kit.js';
import { U, bakeNoise, buildSky, puffs, blendMood } from './sky.js';
import { THEMES } from './themes.js';
import { pillars, flying } from './decor.js';
import * as I from './islands.js';
import { buildRoom, SCREEN } from './room.js';

const V = THREE.Vector3, K = 14, R = 150;
class Track { // smooth curve through keyed points with uneven timing
  constructor(keys) { this.k = keys; }
  at(t, out, f) {
    const k = this.k; t = clamp(t, k[0].t, k[k.length - 1].t); let i = 0; while (i < k.length - 2 && t > k[i + 1].t) i++;
    const a = k[i], b = k[i + 1], h = b.t - a.t, u = h ? (t - a.t) / h : 0;
    const m = (j) => { const p = k[Math.max(0, j - 1)], n = k[Math.min(k.length - 1, j + 1)]; return new V().subVectors(n[f], p[f]).divideScalar(Math.max(1e-4, n.t - p.t)); };
    const u2 = u * u, u3 = u2 * u;
    return out.set(0, 0, 0).addScaledVector(a[f], 2 * u3 - 3 * u2 + 1).addScaledVector(m(i), (u3 - 2 * u2 + u) * h).addScaledVector(b[f], -2 * u3 + 3 * u2).addScaledVector(m(i + 1), (u3 - u2) * h);
  }
}

// route = { id, theme, stops }: the room, the islands of one world, the way out. Every route keeps its own 3D place (realm).
export function createWorld(canvas, first, opts) {
  const small = Math.min(innerWidth, innerHeight) < 620, low = small || (navigator.hardwareConcurrency || 8) <= 4 && innerWidth < 1100;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low || (devicePixelRatio || 1) < 2, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.82; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; if (low) { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; }
  let dpr = Math.min(devicePixelRatio || 1, low ? 1.35 : 1.75), W = 1, H = 1;
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2('#fff', 0.002);
  const lights = { sun: new THREE.DirectionalLight('#fff', 3), hemi: new THREE.HemisphereLight('#fff', '#fff', 1) }; scene.add(lights.sun, lights.sun.target, lights.hemi);
  const sh = lights.sun; sh.castShadow = true; sh.shadow.mapSize.setScalar(low ? 512 : 2048); Object.assign(sh.shadow.camera, { left: -23, right: 23, top: 26, bottom: -20, near: 10, far: 150 }); sh.shadow.bias = -0.0006; sh.shadow.normalBias = 0.05; sh.shadow.radius = 3;
  bakeNoise(renderer);

  /* ---- realms: islands of one route on a rising ring; seen from above it runs counter-clockwise, the next island is always to the right ---- */
  const portrait = () => W / H < 0.8, Sw = new V(-6, 42, 300), sky = buildSky(scene, { low }), realms = new Map();
  let route = null, stops = [], isles = [], realm = null, contactPos = null;
  // built in small steps, so that the next worlds can be prepared while the visitor looks around
  function* construct(rt) {
    const th = THEMES[rt.theme] || THEMES.info, list = rt.stops.filter((s) => s.kind !== 'hero' && s.kind !== 'contact'), n = list.length, step = Math.min(0.75, TAU * 0.89 / Math.max(1, n));
    const gap = Math.PI / 2 + (TAU - (n - 1) * step) / 2, cAng = n > 2 ? gap : Math.PI / 2 + Math.PI, r = { group: new THREE.Group(), isles: list, contactPos: new V(Math.cos(cAng) * 300, 74, Math.sin(cAng) * 300) };
    const clusters = [], cr = rng(77 + n); let mi = 0, gi = 0, li = 0; r.group.visible = false; scene.add(r.group);
    for (let i = 0; i < n; i++) {
      const s = list[i], a = Math.PI / 2 - i * step, c = new V(Math.cos(a) * R, 14 + i * 3.4 + Math.sin(i * 2.1) * 4, Math.sin(a) * R), kind = s.kind;
      const b = kind === 'skills' ? I.orrery(s.groups || []) : kind === 'library' ? I.library({}, li++) : kind === 'gates' ? I.gates(s.dests) : kind === 'archive' ? I.archive(s.dests) : I[kind] ? I[kind]({ low }) : I.generic(kind, ++gi, s.color);
      b.group.position.copy(c); b.group.rotation.y = Math.PI / 2 - a; b.group.updateMatrixWorld(true); r.group.add(b.group);
      const mood = { ...(kind === 'gates' ? th.gate : (th.kinds && th.kinds[kind]) || th.moods[mi++ % th.moods.length]) }; mood.dir = mood.dir.clone().applyAxisAngle(new V(0, 1, 0), Math.PI / 2 - a);
      Object.assign(s, { a, c, b, mood });
      for (let j = 0; j < (low ? 2 : 5); j++) { const q = a + (cr() - 0.5) * 0.5, rr = R + (j < 2 ? 16 : -30) + (cr() - 0.5) * 34; clusters.push([Math.cos(q) * rr, c.y - 25 - cr() * 8, Math.sin(q) * rr, 5 + cr() * 7]); }
      for (let j = 0; j < 2; j++) { const q = a - (j ? 0.34 : -0.3), rr = R - 34 - cr() * 50; clusters.push([Math.cos(q) * rr, c.y + 2 + cr() * 24, Math.sin(q) * rr, 4 + cr() * 6]); }
      yield;
    }
    // clouds over the empty side of a short ring
    for (let i = 0; i < Math.max(0, 7 - n) * (low ? 1 : 2); i++) { const q = Math.PI / 2 - n * step - (i + cr()) / (low ? 7 : 14) * (TAU - n * step), rr = R + (cr() - 0.5) * 120; clusters.push([Math.cos(q) * rr, 2 + cr() * 34, Math.sin(q) * rr, 6 + cr() * 8]); }
    [[30, 24, 232, 8], [-34, 30, 214, 9], [46, 48, 190, 7], [-52, 12, 180, 10]].forEach((c) => clusters.push(c)); r.group.add(puffs(clusters, 3 + n, low)); yield;
    r.group.add(pillars(th.pillars, { low, avoid: (x, z) => (Math.abs(x) < 80 && z > 200) || Math.abs(Math.atan2(Math.sin(Math.atan2(z, x) - cAng), Math.cos(Math.atan2(z, x) - cAng))) < 0.42 })); yield;
    r.fly = flying(th.fly, low, R); r.group.add(r.fly);
    rt.stops[0].mood = th.entry; const last = rt.stops[rt.stops.length - 1]; if (last.kind === 'contact') last.mood = { ...th.gate, dir: r.contactPos.clone().multiplyScalar(-1).setY(0).normalize().setY(0.1).normalize() };
    return r;
  }
  function realmOf(rt) { let e = realms.get(rt.id); if (!e) { e = { gen: construct(rt) }; realms.set(rt.id, e); } return e; }
  function advance(rt) { const e = realmOf(rt); if (e.r) return true; const s = e.gen.next(); if (s.done) { e.r = s.value; e.r.group.traverse((m) => { m.updateMatrixWorld(); }); } return !!s.done; }
  function setRoute(rt) {
    if (route === rt) return; while (!advance(rt));
    if (realm) realm.group.visible = false; route = rt; realm = realmOf(rt).r; realm.group.visible = true; stops = rt.stops; isles = realm.isles; contactPos = realm.contactPos; dive = null; room.flick(); buildPath();
  }

  /* ---- the way back: the same monitor, seen from inside ---- */
  { const k = new Kit(), w = SCREEN.w * K, h = SCREEN.h * K; k.rbox(w + 3.4, 1.8, 2.8, 0.7, '#E9DDC9', [0, h / 2 + 0.9, 0]).rbox(w + 3.4, 2.8, 2.8, 0.7, '#E9DDC9', [0, -h / 2 - 1.3, 0]).rbox(2, h + 4, 2.8, 0.7, '#E9DDC9', [-w / 2 - 0.8, 0, 0]).rbox(2, h + 4, 2.8, 0.7, '#E9DDC9', [w / 2 + 0.8, 0, 0]).glow(new THREE.PlaneGeometry(w, h), '#5B48B8', { p: [0, 0, 0], power: 0.9 }); const f = k.build({ glowMat: new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }) }); f.position.copy(Sw); scene.add(f); scene.userData.frame = f; }

  /* ---- camera keys ---- */
  const room2w = (x, y, z) => new V(x - SCREEN.x, y - SCREEN.y, z - SCREEN.z).multiplyScalar(K).add(Sw);
  let track, dive = null;
  // distance at which the monitor with its frame fills the free rectangle left by the header and the texts
  let roomHz = 2.75; const tanHalf = () => Math.tan((portrait() ? 50 : 42) * Math.PI / 360), FRAME = { w: 1.4, h: 1.2 };
  function fitRoom(por) { const f = stops[0] && stops[0].free; if (!f) return por ? 3.5 : 2.75; return clamp(H / (2 * tanHalf() * Math.min(f.w / FRAME.w, f.h / FRAME.h)), 2.1, 5.2); }
  function buildPath() {
    const keys = [], por = portrait(), add = (t, p, target) => { const d = new V().subVectors(target, p).normalize(); keys.push({ t, p, l: p.clone().addScaledVector(d, 46) }); };
    const hz = roomHz = fitRoom(por); add(0, room2w(0.02, 1.5, hz), room2w(0, 1.28, 0)); add(0.5, room2w(0, 1.42, hz * 0.84), room2w(0, 1.3, 0)); add(0.78, room2w(0, 1.3, 0.02), room2w(0, 1.3, -4));
    stops.forEach((s, i) => {
      if (s.kind === 'hero') return;
      if (s.kind === 'contact') { const c = por && isles[1] ? isles[1].c.clone().add(new V(30, 26, 0)) : isles.length < 3 ? new V(0, 40, 60) : new V(0, 36, 0); add(i, contactPos.clone().multiplyScalar(por ? 1.12 : 1), c); add(i + 0.5, contactPos.clone().multiplyScalar(por ? 1.18 : 1.05).add(new V(0, 6, 0)), c); return; }
      const o = (d, da, y) => new V(Math.cos(s.a + da) * d, y, Math.sin(s.a + da) * d), dist = por ? Math.max(s.b.dist * 1.42, Math.min(s.b.far || 84, (s.b.tall || 22) / (2 * tanHalf() * (s.free || 0.5)))) : s.b.dist, hi = 7.5 + (s.b.high || 0), look = s.c.clone().add(new V(0, s.b.look, 0));
      s.b.stay = dist; const orb = (da) => s.c.clone().add(o(dist, da, hi));
      add(i, orb(0.3), look); add(i + 0.25, orb(0), look); add(i + 0.5, orb(-0.3), look);
      const nx = stops[i + 1]; if (nx && nx.c) { const m = (s.a + nx.a) / 2, y = Math.max(s.c.y, nx.c.y) + 21; add(i + 0.76, new V(Math.cos(m) * (R + 74), y, Math.sin(m) * (R + 74)), nx.c.clone().add(new V(0, 4, 0))); }
      else if (nx) add(i + 0.74, new V(Math.cos(s.a - 0.25) * 250, 74, Math.sin(s.a - 0.25) * 250), new V(0, 30, 0));
    });
    track = new Track(keys);
  }
  let zoom = 1, fresh = true; const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 1600), roomCam = new THREE.PerspectiveCamera(42, 1, 0.008, 30);
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: low ? 0 : 2 });
  let room = buildRoom(rt.texture);

  /* ---- layout: keep the place in the free part of the screen ---- */
  let shift = { x: 0, y: 0 }; const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  function resize() {
    W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    rt.setSize(Math.round(W * dpr), Math.round(H * dpr)); for (const c of [camera, roomCam]) { c.aspect = W / H; c.fov = portrait() ? 50 : 42; }
    sky.px.value = dpr * clamp(H / 900, 0.7, 1.4); buildPath();
  }
  const P = new V(), L = new V(), up = new V(), prevDir = new V(0, 0, -1); let roll = 0;

  let time = 0, p = 0, frames = 0, acc = 0, near = 0;
  const cache = {};
  function setMood(i, f) { const a = stops[clamp(i, 0, stops.length - 1)], b = stops[clamp(i + 1, 0, stops.length - 1)]; blendMood(a.mood, b.mood, f, lights, scene); }
  function render(dt) {
    time += dt; U.uT.value = time;
    const i = Math.floor(p), f = p - i;
    track.at(p, P, 'p'); track.at(p, L, 'l');
    if (dive) { dive.u = Math.min(1, dive.u + dt / dive.time); const e = dive.u * dive.u * (3 - 2 * dive.u); P.lerp(dive.p, e); L.lerp(dive.l, Math.min(1, e * 1.6)); }
    mouse.sx += (mouse.x - mouse.sx) * Math.min(1, dt * 3); mouse.sy += (mouse.y - mouse.sy) * Math.min(1, dt * 3);
    const crossing = p < 1 ? 1 - smooth((p - 0.45) / 0.3) : 0, inRoom = P.z > Sw.z + 0.02 && p < 1;
    const right = up.set(0, 1, 0).cross(prevDir).normalize().clone(), amp = dive ? 0 : p < 1 ? 1.4 * (inRoom ? crossing : smooth((p - 0.8) / 0.2)) : 2.2; P.addScaledVector(right, -mouse.sx * amp); P.y += -mouse.sy * amp * 0.6;
    camera.position.copy(P); camera.up.set(0, 1, 0); camera.lookAt(L);
    if (fresh) prevDir.copy(L).sub(P).normalize(); const d = L.clone().sub(P).normalize(), turn = prevDir.x * d.z - prevDir.z * d.x; if (dt > 0) roll += (clamp(turn / dt * 0.16, -0.16, 0.16) - roll) * Math.min(1, dt * 2.5); prevDir.copy(d); camera.rotateZ(-roll);
    // view offset between stops
    const sa = stops[clamp(i, 0, stops.length - 1)].shift || { x: 0, y: 0 }, sb = stops[clamp(i + 1, 0, stops.length - 1)].shift || { x: 0, y: 0 }; let k = smooth((f - 0.5) / 0.5), x = lerp(sa.x, sb.x, k), y = lerp(sa.y, sb.y, k);
    if (i === 0) { const a = 1 - smooth((f - 0.42) / 0.24), b = smooth((f - 0.82) / 0.18); x = sa.x * a + sb.x * b; y = sa.y * a + sb.y * b; }
    if (opts.center || dive) { x = 0; y = 0; } const ks = dt && !fresh ? Math.min(1, dt * 7) : 1; shift.x += (x - shift.x) * ks; shift.y += (y - shift.y) * ks; fresh = false;
    zoom += ((opts.center && !portrait() ? 1.22 : 1) - zoom) * (dt ? Math.min(1, dt * 4) : 1); camera.zoom = zoom;
    for (const c of [camera, roomCam]) c.setViewOffset(W, H, -shift.x * W, -shift.y * H, W, H);
    camera.updateMatrixWorld();
    setMood(i, smooth((f - 0.52) / 0.42));
    // nearest island gets the shadow map
    let best = null, bd = 1e9; isles.forEach((s) => { const q = s.c.distanceTo(P); s.d = q; if (q < bd) { bd = q; best = s; } });
    if (best) { lights.sun.target.position.copy(best.c); lights.sun.position.copy(best.c).addScaledVector(U.uDir.value, 75); lights.sun.castShadow = bd < 120; }
    isles.forEach((s) => { if (s.d < 175 || p > stops.length - 1.6 && frames % 2) s.b.update(time, Math.min(dt, 0.05), s.d); });
    realm.fly.update(time); sky.follow(camera); scene.userData.frame.visible = !inRoom && P.z < Sw.z - 6 || p >= 1;
    if (inRoom) {
      near = smooth((p - 0.5) / 0.24); room.update(time, near, dt);
      renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null);
      roomCam.position.copy(camera.position).sub(Sw).divideScalar(K).add(new V(SCREEN.x, SCREEN.y, SCREEN.z)); roomCam.quaternion.copy(camera.quaternion); renderer.getDrawingBufferSize(room.uPortal.uR.value); renderer.render(room.scene, roomCam); if (opts.onScreen) opts.onScreen(quad());
    } else { renderer.render(scene, camera); if (opts.onScreen) opts.onScreen(null); }
    frames++; if (low) renderer.shadowMap.needsUpdate = frames % 3 === 0;
  }

  // corners of the monitor in page pixels: the desktop with the icons (HTML) is pinned to them
  const qv = new V();
  function quad() { const w = SCREEN.w / 2, h = SCREEN.h / 2; return [[-w, h], [w, h], [w, -h], [-w, -h]].map(([x, y]) => { qv.set(SCREEN.x + x, SCREEN.y + y, SCREEN.z).project(roomCam); return [(qv.x + 1) / 2 * W, (1 - qv.y) / 2 * H]; }); }

  /* ---- loop with adaptive resolution ---- */
  let raf = 0, last = 0, target = 0, paused = false, slow = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop); const dt = clamp((now - last) / 1000 || 0.016, 0, 0.1); last = now; if (paused) return;
    if (frames > 40) { acc = lerp(acc || dt, dt, 0.05); if (acc > 1 / 34) slow++; else slow = Math.max(0, slow - 1); if (slow > 50 && dpr > 0.75) { dpr = Math.max(0.75, dpr * 0.82); slow = 0; acc = 0; resize(); } }
    p = opts.still ? target : lerp(p, target, 1 - Math.exp(-dt * 5.5)); render(opts.still ? 0.0001 : dt); opts.onFrame && opts.onFrame(p);
  }
  const ray = new THREE.Raycaster();
  const hit = (cx, cy) => {
    if (p < 0.9 || dive) return null; ray.setFromCamera(new THREE.Vector2(cx / W * 2 - 1, 1 - cy / H * 2), camera);
    const gate = isles.find((q) => q.b.screens && q.d < Math.max(90, q.b.stay * 1.15)); if (gate) { const h = ray.intersectObjects(gate.b.screens, false)[0]; gate.b.hover(h ? h.object.userData.dest : -1); return h ? { gate, dest: h.object.userData.dest } : null; }
    const s = isles.find((q) => q.d < 90 && ray.ray.distanceToPoint(q.c.clone().add(new V(0, 6, 0))) < 14); return s || null; };
  setRoute(first); resize();
  return {
    setRoute, advance, get deskWidth() { return SCREEN.w * H / (2 * tanHalf() * roomHz); }, get route() { return route; },
    // fly into monitor i at the end of a world
    dive(i, ms) { const s = isles.find((q) => q.b.screens); if (!s) return; const d = { p: new V(), l: new V(), u: 0, time: ms / 1000 }; s.b.target(i, d.p, d.l); dive = d; },
    resize, get p() { return p; }, setTarget(t) { target = t; }, get camera() { return camera; }, get shift() { return shift; }, get diving() { return !!dive; },
    // stand at place t at once: nothing is left from the flight before it
    snap(t) { target = p = t; dive = null; roll = 0; fresh = true; }, start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, stop() { cancelAnimationFrame(raf); raf = 0; },
    pause(b) { paused = b; }, pointer(x, y) { mouse.x = x; mouse.y = y; }, hit, poke(s) { s.b.poke(); }, get stops() { return stops; }, renderer,
    game: () => { const s = isles.find((q) => q.b.game); return s && s.b.game; }, point(i) { const s = isles.find((q) => q.b.screens); if (s) s.b.hover(i); }, highlight(i) { const s = isles.find((q) => q.b.highlight); if (s) s.b.highlight(i); },
    // used for tests: draw exactly one frame at a given place and time
    frame(t, tm, warm = 0) { p = target = t; roll = 0; for (let j = 0; j < warm; j++) { time += 0.05; isles.forEach((s) => s.b.update(time, 0.05)); } if (tm != null) time = tm; track.at(p, P, 'p'); track.at(p, L, 'l'); prevDir.copy(L).sub(P).normalize(); mouse.sx = mouse.sy = 0; render(0); return renderer.info.render; }
  };
}
