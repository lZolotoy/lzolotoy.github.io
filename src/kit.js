// Small modelling kit: everything in the world is built from code, no model files.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2;

export const rimUniforms = { uRim: { value: new THREE.Color('#ffffff') }, uRimK: { value: 0.35 } };

// Matte material with a soft rim in the colour of the current sky
export function solid(opts = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...opts });
  m.onBeforeCompile = (s) => {
    s.uniforms.uRim = rimUniforms.uRim;
    s.uniforms.uRimK = rimUniforms.uRimK;
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRim; uniform float uRimK;')
      .replace('#include <opaque_fragment>',
        `float rimF = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
         outgoingLight += uRim * rimF * uRimK * (0.35 + 0.65 * diffuseColor.rgb);
         #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'solid-rim';
  return m;
}
export const MAT = solid();
export const GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });

const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3();

export class Kit {
  constructor() { this.parts = []; this.glows = []; }
  _push(list, geo, color, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (o.flat) { g.deleteAttribute('normal'); g.computeVertexNormals(); }
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const n = g.attributes.position.count, col = new Float32Array(n * 3), pos = g.attributes.position;
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y, h = Math.max(1e-4, g.boundingBox.max.y - y0);
    const ao = o.ao == null ? (list === this.parts ? 0.8 : 1) : o.ao;
    _c.set(color);
    const mul = o.power || 1;
    for (let i = 0; i < n; i++) {
      const k = lerp(ao, 1, clamp((pos.getY(i) - y0) / h * 1.6)) * mul;
      col[i * 3] = _c.r * k; col[i * 3 + 1] = _c.g * k; col[i * 3 + 2] = _c.b * k;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const p = o.p || [0, 0, 0], r = o.r || [0, 0, 0], s = o.s == null ? [1, 1, 1] : (Array.isArray(o.s) ? o.s : [o.s, o.s, o.s]);
    _m.compose(_p.set(...p), _q.setFromEuler(_e.set(...r)), _s.set(...s));
    g.applyMatrix4(_m);
    if (o.m) g.applyMatrix4(o.m);
    list.push(g);
    return this;
  }
  add(geo, color, o) { return this._push(this.parts, geo, color, o); }
  glow(geo, color, o) { return this._push(this.glows, geo, color, o); }
  raw(g) { this.parts.push(g); return this; }

  box(w, h, d, color, p, o = {}) { return this.add(new THREE.BoxGeometry(w, h, d), color, { p, ...o }); }
  rbox(w, h, d, rad, color, p, o = {}) { return this.add(new RoundedBoxGeometry(w, h, d, 3, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), color, { p, ...o }); }
  cyl(r1, r2, h, color, p, o = {}) { return this.add(new THREE.CylinderGeometry(r1, r2, h, o.seg || 20), color, { p, ...o }); }
  ball(r, color, p, o = {}) { return this.add(new THREE.IcosahedronGeometry(r, o.d == null ? 2 : o.d), color, { p, ...o }); }
  cone(r, h, color, p, o = {}) { return this.add(new THREE.ConeGeometry(r, h, o.seg || 8), color, { p, ...o }); }
  torus(r, t, color, p, o = {}) { return this.add(new THREE.TorusGeometry(r, t, o.ts || 8, o.seg || 28, o.arc || TAU), color, { p, ...o }); }
  // box between two points
  beam(a, b, t, color, o = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const m = new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5),
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1));
    const g = o.round ? new THREE.CylinderGeometry(t / 2, t / 2, L, 8) : new THREE.BoxGeometry(t, L, o.t2 || t);
    return this._push(o.glow ? this.glows : this.parts, g, color, { ...o, m, ao: 1 });
  }
  build(o = {}) {
    const g = new THREE.Group();
    if (this.parts.length) {
      const m = new THREE.Mesh(mergeGeometries(this.parts), o.mat || MAT);
      m.castShadow = o.cast !== false; m.receiveShadow = o.receive !== false; g.add(m); g.solid = m;
    }
    if (this.glows.length) { const m = new THREE.Mesh(mergeGeometries(this.glows), o.glowMat || GLOW); g.add(m); g.glow = m; }
    this.parts = []; this.glows = [];
    return g;
  }
}

/* ---------- textures ---------- */
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  Object.assign(t, o);
  t.redraw = (fn) => { fn(x, w, h); t.needsUpdate = true; };
  return t;
}
let _dot;
export function dotTex() {
  return _dot || (_dot = canvasTex(128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,.55)');
    g.addColorStop(0.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }));
}
export function halo(color, size, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size); return s;
}

/* ---------- playing cards ---------- */
export const SYMBOLS = {
  sword(x) { x.moveTo(0, -46); x.lineTo(9, -34); x.lineTo(9, 14); x.lineTo(26, 14); x.lineTo(26, 24); x.lineTo(7, 24); x.lineTo(7, 44); x.lineTo(-7, 44); x.lineTo(-7, 24); x.lineTo(-26, 24); x.lineTo(-26, 14); x.lineTo(-9, 14); x.lineTo(-9, -34); },
  shield(x) { x.moveTo(0, -44); x.lineTo(36, -30); x.bezierCurveTo(36, 10, 26, 32, 0, 46); x.bezierCurveTo(-26, 32, -36, 10, -36, -30); },
  flame(x) { x.moveTo(4, -46); x.bezierCurveTo(12, -20, 34, -8, 30, 18); x.bezierCurveTo(27, 38, 12, 46, 0, 46); x.bezierCurveTo(-18, 46, -30, 34, -30, 14); x.bezierCurveTo(-30, -2, -18, -10, -14, -24); x.bezierCurveTo(-8, -16, -4, -12, -2, -6); x.bezierCurveTo(6, -18, 6, -32, 4, -46); },
  heart(x) { x.moveTo(0, 42); x.bezierCurveTo(-60, 0, -40, -42, -16, -38); x.bezierCurveTo(-6, -36, 0, -28, 0, -20); x.bezierCurveTo(0, -28, 6, -36, 16, -38); x.bezierCurveTo(40, -42, 60, 0, 0, 42); },
  bolt(x) { x.moveTo(12, -46); x.lineTo(-26, 8); x.lineTo(-4, 8); x.lineTo(-12, 46); x.lineTo(26, -10); x.lineTo(4, -10); },
  gem(x) { x.moveTo(0, -44); x.lineTo(32, -10); x.lineTo(0, 44); x.lineTo(-32, -10); },
  star(x) { for (let i = 0; i < 10; i++) { const r = i % 2 ? 19 : 45, a = -Math.PI / 2 + i * Math.PI / 5; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } },
  drop(x) { x.moveTo(0, -46); x.bezierCurveTo(14, -16, 30, 0, 30, 18); x.bezierCurveTo(30, 36, 16, 46, 0, 46); x.bezierCurveTo(-16, 46, -30, 36, -30, 18); x.bezierCurveTo(-30, 0, -14, -16, 0, -46); }
};
export const SUITS = [['sword', '#E5484D'], ['shield', '#3E7BFA'], ['flame', '#F2762E'], ['heart', '#E0457B'], ['bolt', '#E0A100'], ['gem', '#7B5CFF'], ['drop', '#0FA3A3'], ['star', '#2BA35B']];

const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
export function drawFace(x, W, H, i) {
  const [sym, col] = SUITS[i % SUITS.length];
  x.fillStyle = '#FBF6EA'; x.fillRect(0, 0, W, H);
  x.fillStyle = col; rr(x, W * 0.07, H * 0.05, W * 0.86, H * 0.9, W * 0.07); x.fill();
  x.fillStyle = '#FBF6EA'; rr(x, W * 0.12, H * 0.085, W * 0.76, H * 0.83, W * 0.05); x.fill();
  x.globalAlpha = 0.16; x.fillStyle = col; rr(x, W * 0.17, H * 0.12, W * 0.66, H * 0.5, W * 0.04); x.fill(); x.globalAlpha = 1;
  x.save(); x.translate(W / 2, H * 0.37); const k = W / 190; x.scale(k, k); x.beginPath(); SYMBOLS[sym](x); x.closePath(); x.fillStyle = col; x.fill(); x.restore();
  x.fillStyle = '#2A2440'; x.globalAlpha = 0.75;
  rr(x, W * 0.2, H * 0.68, W * 0.6, H * 0.035, 3); x.fill();
  x.globalAlpha = 0.35; rr(x, W * 0.2, H * 0.75, W * 0.52, H * 0.025, 3); x.fill(); rr(x, W * 0.2, H * 0.8, W * 0.4, H * 0.025, 3); x.fill(); x.globalAlpha = 1;
}
export function drawBack(x, W, H) {
  x.fillStyle = '#FBF6EA'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#2C2160'; rr(x, W * 0.07, H * 0.05, W * 0.86, H * 0.9, W * 0.07); x.fill();
  x.strokeStyle = '#8F79FF'; x.lineWidth = W * 0.018;
  for (let i = 0; i < 5; i++) { const s = W * (0.1 + i * 0.07); x.beginPath(); x.moveTo(W / 2, H / 2 - s * 1.35); x.lineTo(W / 2 + s, H / 2); x.lineTo(W / 2, H / 2 + s * 1.35); x.lineTo(W / 2 - s, H / 2); x.closePath(); x.stroke(); }
}
let _atlas;
// 8 faces + 1 back in one strip
export function cardAtlas() {
  if (_atlas) return _atlas;
  const W = 192, H = 270;
  return (_atlas = canvasTex(W * 9, H, (x) => { for (let i = 0; i < 9; i++) { x.save(); x.translate(i * W, 0); x.beginPath(); x.rect(0, 0, W, H); x.clip(); i < 8 ? drawFace(x, W, H, i) : drawBack(x, W, H); x.restore(); } }));
}
export function cardGeo(i, w = 1, h = 1.4) {
  const g = new THREE.BoxGeometry(w, h, 0.03), uv = g.attributes.uv;
  for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
    const k = f * 4 + v;
    if (f === 4) uv.setXY(k, (i + uv.getX(k)) / 9, uv.getY(k));
    else if (f === 5) uv.setXY(k, (8 + uv.getX(k)) / 9, uv.getY(k));
    else uv.setXY(k, 8.01 / 9, 0.01);
  }
  return g;
}
let _cardMat;
export const cardMat = () => _cardMat || (_cardMat = new THREE.MeshLambertMaterial({ map: cardAtlas(), emissive: '#ffffff', emissiveMap: cardAtlas(), emissiveIntensity: 0.22 }));
export function card(i, w, h) { const m = new THREE.Mesh(cardGeo(i % 8, w, h), cardMat()); m.castShadow = true; return m; }

/* ---------- floating island ---------- */
export function hash2(x, y, s = 0) { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); }
export function noise2(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi, s), hash2(xi + 1, yi, s), u), lerp(hash2(xi, yi + 1, s), hash2(xi + 1, yi + 1, s), u), v);
}
export function island(kit, { r = 15, depth = 17, top = '#7CC36A', edge = '#A6DB86', rock = '#8C7A8E', rock2 = '#6E5E7A', deep = '#4B3F63', seed = 1, bump = 0.5, flat = 0.72 }) {
  const seg = 56, radial = (a) => r * (0.9 + 0.2 * noise2(Math.cos(a) * 1.6 + 9, Math.sin(a) * 1.6 + 9, seed) + 0.05 * noise2(Math.cos(a) * 6 + 9, Math.sin(a) * 6 + 9, seed));
  const rings = [];
  const topR = [0, 0.3, 0.55, flat, 0.86, 0.95, 1];
  const cT = new THREE.Color(top), cE = new THREE.Color(edge), c1 = new THREE.Color(rock), c2 = new THREE.Color(rock2), c3 = new THREE.Color(deep);
  topR.forEach((k) => rings.push({ k, y: (a) => k < flat + 0.01 ? 0 : (noise2(Math.cos(a) * 4 + 5, Math.sin(a) * 4 + 5, seed + 3) - 0.3) * bump * (k - flat) * 6 - (k === 1 ? 0.35 : 0), c: k > 0.9 ? cE : cT }));
  rings.push({ k: 1.015, y: () => -1.0, c: cE });
  const N = 11;
  for (let i = 1; i <= N; i++) {
    const t = i / N, k = Math.pow(1 - t, 0.72) * (i % 2 ? 0.98 : 0.86) + 0.02;
    const j = i;
    rings.push({ k, jit: 0.2, y: (a) => -1.0 - depth * Math.pow(t, 1.15) * (0.8 + 0.45 * noise2(Math.cos(a) * 2.2 + 3, Math.sin(a) * 2.2 + 3, seed + 7)), c: t < 0.5 ? c1.clone().lerp(c2, (j % 2) * 0.8) : c2.clone().lerp(c3, (t - 0.5) * 2), j });
  }
  const P = (ri, i) => {
    const R = rings[ri], a = (i % seg) / seg * TAU;
    let k = R.k; if (R.jit) k *= 1 + R.jit * (hash2(i % seg, ri, seed) - 0.5) * 1.6;
    const q = radial(a) * k; return [Math.cos(a) * q, R.y(a) + (R.jit ? (hash2(i % seg, ri + 50, seed) - 0.5) * 1.1 : 0), Math.sin(a) * q];
  };
  const pos = [], col = [];
  const tri = (a, b, c, C) => { pos.push(...a, ...b, ...c); const v = 0.94 + 0.12 * hash2(a[0], c[2], seed); for (let i = 0; i < 3; i++) col.push(C.r * v, C.g * v, C.b * v); };
  for (let ri = 0; ri < rings.length - 1; ri++) for (let i = 0; i < seg; i++) {
    const a = P(ri, i), b = P(ri, i + 1), c = P(ri + 1, i), d = P(ri + 1, i + 1), C = rings[ri + 1].c;
    if (ri > 0) tri(a, b, c, C); tri(b, d, c, C);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  kit.raw(g);
  return { radial };
}
export function tree(kit, x, z, s = 1, kind = 'round', colors = ['#4FA35A', '#6CBF63'], seed = 1, y = 0) {
  const r = rng(seed * 97 + Math.round(x * 13 + z * 7));
  const tilt = [(r() - 0.5) * 0.12, r() * 6, (r() - 0.5) * 0.12];
  kit.cyl(0.13 * s, 0.22 * s, 1.5 * s, '#7A5642', [x, y + 0.7 * s, z], { seg: 6 });
  if (kind === 'pine') for (let i = 0; i < 3; i++) kit.cone((1.25 - i * 0.3) * s, 1.5 * s, colors[i % colors.length], [x, y + (1.6 + i * 0.85) * s, z], { r: tilt, flat: true, seg: 7, ao: 0.65 });
  else for (let i = 0; i < 4; i++) kit.ball((0.95 - i * 0.12) * s, colors[i % colors.length], [x + (r() - 0.5) * 1.2 * s, y + (1.9 + i * 0.42) * s, z + (r() - 0.5) * 1.2 * s], { d: 1, flat: true, ao: 0.62 });
}
export function rockAt(kit, x, z, s, color, seed = 1, y = 0) { const r = rng(seed * 31 + Math.round(x * 17 + z * 5)); kit.ball(s, color, [x, y + s * 0.3, z], { d: 0, flat: true, r: [r() * 3, r() * 3, r() * 3], s: [1, 0.75, 1.1] }); }

// Waterfall ribbon pouring off the island edge
export function waterfall(w, h, time) {
  const g = new THREE.PlaneGeometry(w, h, 6, 24); g.translate(0, -h / 2, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = -p.getY(i) / h; p.setZ(i, Math.sqrt(t) * 2.4 + Math.cos(p.getX(i) / w * 3) * 0.25); p.setX(i, p.getX(i) * (1 + t * 0.35)); }
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: time, uC: { value: new THREE.Color('#dff6ff') } },
    vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vU; uniform float uT; uniform vec3 uC;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float s=n(vec2(vU.x*14.,vU.y*5.+uT*2.6))*.6+n(vec2(vU.x*30.,vU.y*9.+uT*4.))*.4;
        float a=smoothstep(.0,.12,vU.x)*smoothstep(1.,.88,vU.x)*smoothstep(0.,.55,vU.y);
        gl_FragColor=vec4(uC*(.72+.5*step(.52,s)),a*(.5+.4*s));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(g, m); mesh.renderOrder = 3; return mesh;
}
