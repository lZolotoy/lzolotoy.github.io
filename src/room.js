// The night room with the monitor. The monitor is a real portal: main.js renders the sky world into it.
import * as THREE from 'three';
import { Kit, rng, halo, canvasTex, card, solid, drawFace } from './kit.js';

export const SCREEN = { w: 1.12, h: 0.84, x: 0, y: 1.3, z: 0 };

const tube = (pts, r, n = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, 8);

// Open mug: red outside, cream inside, coffee with a ring of foam just under the rim
function mug(k, x, y, z) {
  const lathe = (pts) => new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 40), p = [x, y, z];
  k.add(lathe([[0, 0.001], [0.048, 0.001], [0.053, 0.004], [0.057, 0.014], [0.062, 0.05], [0.0645, 0.09], [0.0655, 0.121], [0.0648, 0.1245], [0.063, 0.126]]), '#E5484D', { p });
  k.add(lathe([[0.063, 0.126], [0.0608, 0.1248], [0.0598, 0.121], [0.058, 0.1]]), '#FFF0DC', { p, ao: 1 });
  k.add(tube([[-0.06, 0.102, 0], [-0.088, 0.107, 0], [-0.107, 0.092, 0], [-0.108, 0.066, 0], [-0.092, 0.042, 0], [-0.058, 0.032, 0]], 0.0085, 28), '#E5484D', { p, ao: 1 });
  const flat = (r1, r2, h, color, dx = 0, dz = 0) => k.add(new THREE.RingGeometry(r1, r2, 40), color, { p: [x + dx, y + h, z + dz], r: [-Math.PI / 2, 0, 0], ao: 1 });
  flat(0, 0.0605, 0.1185, '#4A2010'); flat(0.0515, 0.0605, 0.1189, '#F0C48A'); flat(0.02, 0.028, 0.1189, '#C98A50', 0.006, -0.004);
  [[-0.03, 0.02, 0.005], [-0.022, 0.028, 0.0035], [0.034, 0.014, 0.004]].forEach(([dx, dz, r]) => flat(0, r, 0.1191, '#FFDDAE', dx, dz));
}

// Mouse: domed shell, two buttons, wheel, badge and a cable to the monitor. `a` turns it around y
function mouse(k, x, y, z, a) {
  const hw = 0.052, hl = 0.084, P = 2.5, lift = 0.014, m = new THREE.Matrix4().makeRotationY(a).setPosition(x, y, z), o = { m, ao: 1 };
  const top = (px, pz) => { const t = Math.min(1, (Math.abs(px / hw) ** P + Math.abs(pz / hl) ** P) ** (1 / P)); return lift + (0.032 - 1.1 * (pz + 0.02) ** 2) * (1 - t ** 3) ** 0.5; };
  const edge = (u, s = 1) => { const c = Math.cos(u), n = Math.sin(u), r = s / (Math.abs(c) ** P + Math.abs(n) ** P) ** (1 / P); return [hw * r * c, hl * r * n]; };
  const R = 16, N = 48, pos = [], idx = [];
  for (let i = 0; i <= R; i++) for (let j = 0; j <= N; j++) { const [px, pz] = edge(-j / N * Math.PI * 2, Math.sin(i / R * Math.PI / 2)); pos.push(px, top(px, pz), pz); }
  for (let i = 0; i < R; i++) for (let j = 0; j < N; j++) { const q = i * (N + 1) + j, w = q + N + 1; idx.push(q, w, w + 1, q, w + 1, q + 1); }
  const shell = new THREE.BufferGeometry(); shell.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); shell.setIndex(idx); shell.computeVertexNormals();
  k.add(shell, '#F6EEDF', o);
  const base = new THREE.Shape(Array.from({ length: 120 }, (_, j) => new THREE.Vector2(...edge(j / 120 * Math.PI * 2, 0.985)))); const skirt = new THREE.ExtrudeGeometry(base, { depth: lift, bevelEnabled: false, curveSegments: 1 }); skirt.rotateX(Math.PI / 2); skirt.translate(0, lift, 0);
  k.add(skirt, '#B7A6C9', o);
  // gaps between the buttons follow the shell
  const line = (pts, r) => k.add(tube(pts.map(([px, pz]) => [px, top(px, pz), pz]), r, 28), '#4A3F63', o);
  line(Array.from({ length: 9 }, (_, i) => [0, -0.079 + i * 0.0108]), 0.0014); line(Array.from({ length: 13 }, (_, i) => [-0.0505 + i * 0.0505 / 6, 0.0075]), 0.0014);
  const wz = -0.034; k.add(new THREE.CylinderGeometry(0.015, 0.015, 0.012, 24), '#FF9E6B', { p: [0, top(0, wz) - 0.004, wz], r: [0, 0, Math.PI / 2], m, ao: 1 });
  k.add(new THREE.SphereGeometry(0.0085, 16, 10), '#8F79FF', { p: [0, top(0, 0.044) - 0.0005, 0.044], s: [1, 0.25, 1], r: [0.25, 0, 0], m, ao: 1 });
  const plug = new THREE.Vector3(0, 0.012, -hl + 0.004).applyMatrix4(m), out = new THREE.Vector3(0, 0.007, -hl - 0.05).applyMatrix4(m);
  k.add(tube([plug.toArray(), out.toArray(), [x - 0.1, y - 0.004, z - 0.2], [x - 0.09, y - 0.004, z - 0.29], [x - 0.13, y - 0.004, z - 0.42]], 0.0038, 40), '#CDBDA8', { ao: 1 });
}

export function buildRoom(portalTex) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0B0A1E'); const mat = solid();
  const k = new Kit(), D = 0.78; // desk height
  k.box(9, 0.1, 6, '#3B2B52', [0, -0.05, 1.4], { ao: 1 }); for (let i = 0; i < 16; i++) k.box(0.02, 0.012, 6, '#2C2040', [-4.2 + i * 0.56, 0.002, 1.4], { ao: 1 });
  k.box(9, 4.4, 0.1, '#4A3F7A', [0, 2.2, -0.95], { ao: 0.8 }).box(9, 0.16, 0.14, '#6A5CA0', [0, 0.08, -0.88]); k.box(0.1, 4.4, 6, '#433970', [4.3, 2.2, 1.4], { ao: 0.8 }).box(0.1, 4.4, 6, '#433970', [-4.4, 2.2, 1.4], { ao: 0.8 });
  // desk
  k.rbox(3.7, 0.08, 1.35, 0.03, '#A86B4C', [0, D - 0.04, 0.12], { ao: 1 }); [[-1.7, -0.4], [1.7, -0.4], [-1.7, 0.65], [1.7, 0.65]].forEach(([x, z]) => k.box(0.08, D - 0.06, 0.08, '#5E3B3A', [x, (D - 0.06) / 2, z])); k.rbox(0.62, 0.56, 1, 0.03, '#8A5540', [1.35, D - 0.38, 0.12]).box(0.24, 0.03, 0.04, '#F2C879', [1.35, D - 0.26, 0.64]).box(0.24, 0.03, 0.04, '#F2C879', [1.35, D - 0.5, 0.64]);
  // CRT monitor
  const S = SCREEN, c = '#E9DDC9', c2 = '#CDBDA8', zb = -0.02, fw = S.w + 0.24, fh = S.h + 0.3;
  k.rbox(fw, 0.13, 0.2, 0.05, c, [0, S.y + S.h / 2 + 0.06, zb], { ao: 1 }).rbox(fw, 0.2, 0.2, 0.05, c, [0, S.y - S.h / 2 - 0.095, zb], { ao: 1 }).rbox(0.14, fh, 0.2, 0.05, c, [-S.w / 2 - 0.06, S.y - 0.03, zb], { ao: 1 }).rbox(0.14, fh, 0.2, 0.05, c, [S.w / 2 + 0.06, S.y - 0.03, zb], { ao: 1 });
  k.rbox(fw * 0.94, fh * 0.94, 0.3, 0.06, c2, [0, S.y - 0.03, -0.24]).rbox(fw * 0.7, fh * 0.7, 0.34, 0.1, c2, [0, S.y - 0.05, -0.5]); k.rbox(0.62, 0.06, 0.5, 0.03, c2, [0, D + 0.03, -0.14]);
  k.cyl(0.026, 0.026, 0.03, '#8F79FF', [S.w / 2 - 0.02, S.y - S.h / 2 - 0.1, 0.085], { r: [Math.PI / 2, 0, 0] }).cyl(0.026, 0.026, 0.03, '#B9A890', [S.w / 2 - 0.12, S.y - S.h / 2 - 0.1, 0.085], { r: [Math.PI / 2, 0, 0] }); k.glow(new THREE.SphereGeometry(0.011, 8, 6), '#5CF2A0', { p: [-S.w / 2 + 0.02, S.y - S.h / 2 - 0.1, 0.085], power: 2 });
  // keyboard, mouse
  k.rbox(0.92, 0.045, 0.32, 0.02, '#D9CCB8', [0, D + 0.025, 0.46], { ao: 1 }); const kc = ['#F6EEDF', '#8F79FF', '#FF9E6B']; for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { if (r === 3 && i > 3 && i < 9) continue; k.rbox(0.05, 0.03, 0.055, 0.01, (r === 0 && i === 0) ? kc[2] : (i === 13 ? kc[1] : kc[0]), [-0.41 + i * 0.063 + r * 0.004, D + 0.06, 0.36 + r * 0.067]); } k.rbox(0.3, 0.03, 0.055, 0.01, kc[0], [-0.0, D + 0.06, 0.561]); k.rbox(0.42, 0.008, 0.36, 0.004, '#2E2657', [0.72, D + 0.005, 0.46]); mouse(k, 0.72, D + 0.009, 0.45, 0.42);
  // mug, books, lamp, plant
  mug(k, -0.86, D, 0.42);
  let y = D; [['#3E7BFA', 0.05], ['#F4C430', 0.04], ['#2BA35B', 0.055], ['#E0457B', 0.035]].forEach(([q, h], i) => { k.box(0.34 - i * 0.02, h, 0.24, q, [1.32, y + h / 2, 0.02], { r: [0, 0.2 - i * 0.12, 0], ao: 1 }).box(0.33 - i * 0.02, h * 0.7, 0.236, '#FFF5E2', [1.327, y + h / 2, 0.02], { r: [0, 0.2 - i * 0.12, 0], ao: 1 }); y += h; });
  k.cyl(0.1, 0.12, 0.025, '#2E2657', [-1.45, D + 0.012, -0.12]).beam([-1.45, D, -0.12], [-1.58, D + 0.46, -0.18], 0.022, '#2E2657', { round: 1 }).beam([-1.58, D + 0.46, -0.18], [-1.28, D + 0.72, -0.05], 0.022, '#2E2657', { round: 1 }).add(new THREE.CylinderGeometry(0.05, 0.13, 0.16, 18, 1, false), '#FF9E6B', { p: [-1.24, D + 0.68, -0.03], r: [0, 0, 0.5] });
  k.cyl(0.075, 0.055, 0.12, '#F6EEDF', [1.34, y + 0.06, 0.02]); const r = rng(4); for (let i = 0; i < 12; i++) { const a = r() * 6.28; k.cone(0.026, 0.24, i % 2 ? '#3FA36B' : '#63C07C', [1.34 + Math.cos(a) * 0.05, y + 0.2, 0.02 + Math.sin(a) * 0.05], { r: [Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55], seg: 5 }); }
  // window with night city
  const wx = -2.55, wy = 2.15; k.box(1.5, 1.66, 0.08, '#7C6CB8', [wx, wy, -0.9], { ao: 1 }).box(1.7, 0.07, 0.24, '#8E7ECB', [wx, wy - 0.86, -0.82], { ao: 1 });
  // shelf with games and a cup
  k.rbox(1.8, 0.05, 0.26, 0.02, '#A86B4C', [2.45, 1.9, -0.76], { ao: 1 }); ['#E5484D', '#3E7BFA', '#F4C430', '#7B5CFF', '#2BA35B', '#F2762E', '#0FA3A3'].forEach((q, i) => k.box(0.075, 0.34 - (i % 3) * 0.03, 0.2, q, [1.7 + i * 0.085, 2.09 - (i % 3) * 0.015, -0.76], { r: [0, 0, i === 6 ? -0.18 : 0] })); k.rbox(0.3, 0.2, 0.14, 0.03, '#2A2440', [2.62, 2.03, -0.76]).glow(new THREE.PlaneGeometry(0.22, 0.12), '#7FE0C0', { p: [2.62, 2.04, -0.685] }).cyl(0.07, 0.03, 0.12, '#F4C430', [3.02, 2.1, -0.76]).cyl(0.05, 0.06, 0.04, '#8A5540', [3.02, 1.95, -0.76]).cyl(0.012, 0.012, 0.08, '#F4C430', [3.02, 2.0, -0.76]);
  // PC under the desk
  k.rbox(0.42, 0.62, 0.6, 0.03, '#1B1838', [-1.3, 0.32, 0.14]).glow(new THREE.TorusGeometry(0.13, 0.012, 8, 32), '#8F79FF', { p: [-1.3, 0.42, 0.45], power: 1.6 }).glow(new THREE.TorusGeometry(0.13, 0.012, 8, 32), '#5CF2C8', { p: [-1.3, 0.17, 0.45], power: 1.6, s: 0.7 });
  scene.add(k.build({ mat }));
  const cw = 0.66, city = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.52), new THREE.MeshBasicMaterial({ map: canvasTex(512, 572, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B0B30'); g.addColorStop(1, '#4A3A8C'); x.fillStyle = g; x.fillRect(0, 0, W, H); const q = rng(8); x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { x.globalAlpha = q(); x.fillRect(q() * W, q() * H * 0.6, 2, 2); } x.globalAlpha = 1; x.fillStyle = '#FFF0CF'; x.beginPath(); x.arc(370, 120, 38, 0, 7); x.fill(); x.fillStyle = '#12113C'; x.beginPath(); x.arc(354, 112, 34, 0, 7); x.fill(); for (let l = 0; l < 2; l++) for (let i = 0; i < 9; i++) { const w = 50 + q() * 40, h = 90 + q() * 170 - l * 50, X = i * 62 - 20; x.fillStyle = l ? '#0D0B2C' : '#231C58'; x.fillRect(X, H - h, w, h); x.fillStyle = '#FFCF7A'; for (let a = 0; a < 5; a++) for (let b = 0; b < h / 20; b++) if (q() < 0.24) x.fillRect(X + 7 + a * 11, H - h + 9 + b * 18, 5, 8); } }) })); city.position.set(wx, wy, -0.855); scene.add(city);
  const fr = new Kit(); fr.box(0.05, 1.52, 0.05, '#7C6CB8', [wx, wy, -0.84], { ao: 1 }).box(1.36, 0.05, 0.05, '#7C6CB8', [wx, wy + 0.1, -0.84], { ao: 1 }); scene.add(fr.build({ mat }));
  // poster: a card
  const ps = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.87), new THREE.MeshLambertMaterial({ map: canvasTex(384, 540, (x, W, H) => drawFace(x, W, H, 5)) })); ps.position.set(1.42, 2.5, -0.89); ps.rotation.z = 0.03; scene.add(ps);
  // cards on the desk
  [[-0.62, 0.62, 0.5, 3], [-0.72, 0.7, 0.9, 0], [-0.5, 0.71, 0.15, 5], [1.05, 0.62, -0.4, 2]].forEach(([x, z, a, f], i) => { const m = card(f, 0.15, 0.21); m.scale.z = 0.15; m.position.set(x, D + 0.004 + i * 0.005, z); m.rotation.set(-Math.PI / 2, 0, a); scene.add(m); }); for (let i = 0; i < 7; i++) { const m = card(i, 0.15, 0.21); m.scale.z = 0.4; m.position.set(-1.12, D + 0.008 + i * 0.012, 0.5); m.rotation.set(Math.PI / 2, 0, 0.3 + i * 0.03); scene.add(m); }
  // soft shadows under the mug and the mouse
  const shade = canvasTex(64, 64, (x, W, H) => { const g = x.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W / 2); g.addColorStop(0, 'rgba(12,4,20,.75)'); g.addColorStop(0.5, 'rgba(12,4,20,.45)'); g.addColorStop(1, 'rgba(12,4,20,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
  [[-0.85, 0.0015, 0.44, 0.24, 0.2, 0], [0.72, 0.0105, 0.46, 0.17, 0.25, 0.42]].forEach(([x, y, z, w, h, a]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false })); m.rotation.set(-Math.PI / 2, 0, a); m.position.set(x, D + y, z); scene.add(m); });
  // portal glass
  const uPortal = { tP: { value: portalTex }, uR: { value: new THREE.Vector2(1, 1) }, uNear: { value: 0 }, uT: { value: 0 }, uFl: { value: 0 } };
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(S.w, S.h), new THREE.ShaderMaterial({ uniforms: uPortal, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tP; uniform vec2 uR; uniform float uNear,uT,uFl; varying vec2 vU; void main(){ vec2 s=gl_FragCoord.xy/uR; s.x+=uFl*.03*sin(vU.y*38.+uT*60.)*step(.35,fract(vU.y*3.+uT*5.)); vec3 c=texture2D(tP,s).rgb; float k=1.-uNear; vec2 q=vU-.5; float v=smoothstep(.0,.03,vU.x)*smoothstep(1.,.97,vU.x)*smoothstep(0.,.04,vU.y)*smoothstep(1.,.96,vU.y);
      c*=mix(1.,.9+.1*sin(vU.y*540.),k); c*=mix(1.,(.25+.75*v)*(1.-dot(q,q)*.55),k); c+=vec3(.7,.8,1.)*.07*k*smoothstep(.5,.0,abs(q.x+q.y*.6+.22))*step(.0,q.y+.1); c+=.05*k*smoothstep(.02,0.,abs(fract(vU.y-uT*.09)-.5)); if(uFl>.01){ float n=fract(sin(dot(floor(vU*vec2(150.,112.))+floor(uT*40.),vec2(12.98,78.23)))*43758.5); c=mix(c,vec3(n)*vec3(.75,.85,1.),uFl*.75); } gl_FragColor=vec4(c*1.04,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })); glass.position.set(S.x, S.y, S.z); scene.add(glass);
  // light comes from the screen
  scene.add(new THREE.HemisphereLight('#7C74D8', '#3A2450', 0.95)); const sp = new THREE.SpotLight('#BFE0FF', 26, 9, 1.25, 0.9, 1.6); sp.position.set(0, S.y + 0.1, 0.12); sp.target.position.set(0, 0.7, 2.2); scene.add(sp, sp.target);
  const pl = new THREE.PointLight('#A9CCFF', 1.7, 5, 1.6); pl.position.set(0, 1.5, 0.75); scene.add(pl); const wl = new THREE.PointLight('#FFB27A', 2.6, 3.2, 1.5); wl.position.set(-1.16, D + 0.52, 0.12); scene.add(wl); const vl = new THREE.PointLight('#8F79FF', 3, 4, 1.5); vl.position.set(2.7, 1.2, 0.2); scene.add(vl);
  const lh = halo('#FFB27A', 0.75, 0.5); lh.position.set(-1.2, D + 0.6, 0.02); scene.add(lh); const mh = halo('#8FC4F4', 3.6, 0.22); mh.position.set(0, S.y, 0.14); scene.add(mh);
  // dust
  const dn = 90, dp = new Float32Array(dn * 3), dr = rng(12); for (let i = 0; i < dn; i++) { dp[i * 3] = (dr() - 0.5) * 3.6; dp[i * 3 + 1] = 0.8 + dr() * 1.7; dp[i * 3 + 2] = 0.3 + dr() * 1.8; } const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: '#BFD8FF', size: 0.006, transparent: true, opacity: 0.45, depthWrite: false })); scene.add(dust);
  const steam = [0, 1, 2].map(() => { const s = halo('#D8CCFF', 0.1, 0.12); scene.add(s); return s; });
  return { scene, uPortal, halo: mh, flick() { uPortal.uFl.value = 1; }, update(t, near, dt = 0) { uPortal.uFl.value = Math.max(0, uPortal.uFl.value - dt * 3.2); uPortal.uNear.value = near; uPortal.uT.value = t; mh.material.opacity = 0.22 * (1 - near); dust.position.y = Math.sin(t * 0.15) * 0.06; dust.rotation.y = Math.sin(t * 0.05) * 0.05; steam.forEach((s, i) => { const u = (t * 0.22 + i / 3) % 1; s.position.set(-0.86 + Math.sin(u * 5 + i) * 0.02, D + 0.13 + u * 0.22, 0.42); s.scale.setScalar(0.06 + u * 0.12); s.material.opacity = 0.16 * Math.sin(u * Math.PI); }); } };
}
