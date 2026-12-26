// Sky dome, cloud sea, puffy clouds, stars and the "mood" of every place on the route.
import * as THREE from 'three';
import { rng, TAU, lerp, rimUniforms, cardMat, cardGeo } from './kit.js';

const C = (h) => new THREE.Color(h);
// grid = strength of the glowing net on the clouds, gc = its colour, aur = northern lights
export const mood = (o) => ({ grid: 0, aur: 0, ...o, gc: C(o.gc || o.hor), top: C(o.top), mid: C(o.mid), hor: C(o.hor), sun: C(o.sun), cl: C(o.cl), cs: C(o.cs), hs: C(o.hs), hg: C(o.hg), dir: new THREE.Vector3(...o.dir).normalize() });
export const MOODS = {
  entrance: mood({ top: '#0B4FC4', mid: '#3E9DF2', hor: '#BFE6FF', sun: '#FFE9BF', cl: '#FFFFFF', cs: '#6F9BEA', hs: '#CFE6FF', hg: '#C9C0D8', dir: [-0.75, 0.5, 0.75], k: 2.9, h: 1.4, stars: 0, fog: 0.0015 }),
  morning: mood({ top: '#1F6BD6', mid: '#69B4F5', hor: '#FFD9B0', sun: '#FFE2AE', cl: '#FFF9F0', cs: '#7FA2E6', hs: '#CFE6FF', hg: '#E8C9B8', dir: [-0.75, 0.5, 0.75], k: 2.7, h: 1.35, stars: 0, fog: 0.0017 }),
  dusk: mood({ top: '#2B1C6B', mid: '#8B4FC0', hor: '#FF9FA8', sun: '#FFC2A3', cl: '#FFC4CF', cs: '#5F3FA6', hs: '#B59CFF', hg: '#C76C9A', dir: [0.85, 0.36, 0.35], k: 2.7, h: 1.35, stars: 0.45, fog: 0.0026 }),
  night: mood({ top: '#050823', mid: '#101C5C', hor: '#3C57B4', sun: '#BFD2FF', cl: '#8CA6EE', cs: '#141E58', hs: '#6F8BEA', hg: '#33407F', dir: [-0.6, 0.62, 0.45], k: 1.7, h: 1.15, stars: 1, fog: 0.0024 }),
  aurora: mood({ top: '#041A33', mid: '#0A4560', hor: '#2F9C98', sun: '#D6FFE9', cl: '#8FE0D2', cs: '#0A3049', hs: '#8DE6E0', hg: '#2E7180', dir: [0.55, 0.6, 0.6], k: 2.6, h: 1.5, stars: 0.9, fog: 0.0024, aur: 1 }),
  sunrise: mood({ top: '#3F45B0', mid: '#EE6F7C', hor: '#FFC468', sun: '#FFC36B', cl: '#FFE0A8', cs: '#C25F7E', hs: '#FFC6A0', hg: '#B96A74', dir: [-0.75, 0.42, 0.7], k: 3.1, h: 1.5, stars: 0.05, fog: 0.0024 }),
  noon: mood({ top: '#1673D8', mid: '#5DB8F5', hor: '#D9F6FF', sun: '#FFF6DC', cl: '#FFFFFF', cs: '#93BDEB', hs: '#D6F1FF', hg: '#B9D8A8', dir: [0.5, 0.85, 0.6], k: 3.0, h: 1.6, stars: 0, fog: 0.0019 }),
  space: mood({ top: '#030414', mid: '#0D0A34', hor: '#46309A', sun: '#D9C6FF', cl: '#6F5CCB', cs: '#120D3C', hs: '#8C7BF0', hg: '#3A2A80', dir: [0.4, 0.5, 0.8], k: 1.6, h: 1.1, stars: 1.4, fog: 0.0019 }),
  dawn: mood({ top: '#2746B4', mid: '#E9779C', hor: '#FFBE82', sun: '#FFDB9A', cl: '#FFDDB4', cs: '#8E5AA8', hs: '#FFD9D0', hg: '#D99AA6', dir: [-0.3, 0.2, -0.95], k: 3.2, h: 1.9, stars: 0.2, fog: 0.00125 })
};

export const U = {
  uTop: { value: C('#000') }, uMid: { value: C('#000') }, uHor: { value: C('#000') }, uSun: { value: C('#000') }, uDir: { value: new THREE.Vector3(0, 1, 0) },
  uCl: { value: C('#000') }, uCs: { value: C('#000') }, uT: { value: 0 }, uStars: { value: 0 }, uFog: { value: 0.002 }, uN: { value: null }, uAur: { value: 0 }, uGrid: { value: 0 }, uGridC: { value: C('#000') }
};
const SKYFN = `
uniform vec3 uTop,uMid,uHor,uSun,uDir;
vec3 skyCol(vec3 d){
  float y=max(d.y,0.); vec3 c=mix(uHor,uMid,smoothstep(0.,.13,y)); c=mix(c,uTop,smoothstep(.08,.5,y));
  float s=max(dot(d,uDir),0.); c+=uSun*(pow(s,5.)*.13+pow(s,48.)*.28); return c; }`;

const PUFF = `
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float wor(vec2 p,float n){ vec2 i=floor(p),f=fract(p); float m=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=h2(mod(i+g,n)); vec2 r=g+o-f; m=min(m,dot(r,r)); } return 1.-sqrt(m); }
float vn(vec2 p,float n){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=h2(mod(i,n)).x,b=h2(mod(i+vec2(1,0),n)).x,c=h2(mod(i+vec2(0,1),n)).x,d=h2(mod(i+vec2(1,1),n)).x; return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);} `;

export function bakeNoise(renderer) {
  const rt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false });
  const s = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  s.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vU; void main(){vU=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 vU; ${PUFF} void main(){ vec2 u=vU; float a=wor(u*6.,6.)*.55+wor(u*13.+3.,13.)*.27+wor(u*29.+7.,29.)*.12+wor(u*61.,61.)*.06; float b=vn(u*4.,4.)*.5+vn(u*9.,9.)*.3+vn(u*21.,21.)*.2; gl_FragColor=vec4(a,b,a*b,1.); }`
  })));
  renderer.setRenderTarget(rt); renderer.render(s, cam); renderer.setRenderTarget(null);
  U.uN.value = rt.texture; return rt.texture;
}

export function buildSky(scene, { low }) {
  const world = new THREE.Group(); scene.add(world);
  // dome
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: U,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 vD; ${SKYFN} uniform sampler2D uN; uniform float uT,uAur,uStars; uniform vec3 uCl;
      float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
      void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d);
        float s=max(dot(d,uDir),0.); c+=uSun*smoothstep(.9988,.9993,s)*1.6;
        if(d.y>.02){ vec2 u=d.xz/(d.y+.18); float n=texture2D(uN,u*vec2(.09,.03)+uT*.0004).g*texture2D(uN,u*vec2(.31,.12)+3.).g;
          c=mix(c,uCl,smoothstep(.24,.55,n)*smoothstep(.02,.25,d.y)*.42*(1.-.55*min(uStars,1.)));
          if(uAur>.01){ float a=texture2D(uN,vec2(u.x*.07+uT*.002,.3)).g; float w=d.y-.16-a*.35; float band=smoothstep(0.,.03,w)*exp(-w*6.)*(.55+.45*sin(u.x*26.+a*30.+uT*.4)); c+=vec3(.15,1.,.62)*band*uAur*1.15+vec3(.4,.2,1.)*band*w*3.*uAur; } }
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);

  // stars
  const r = rng(5), sp = [], ss = [];
  for (let i = 0; i < (low ? 800 : 1900); i++) { const a = r() * TAU, y = Math.pow(r(), 0.8) * 0.98 + 0.02, q = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * q * 850, y * 850, Math.sin(a) * q * 850); ss.push(Math.pow(r(), 5) * 3.2 + 0.9, r() * 9); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('aS', new THREE.Float32BufferAttribute(ss, 2));
  const px = { value: 1 };
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, uniforms: { uT: U.uT, uStars: U.uStars, uPx: px },
    vertexShader: 'attribute vec2 aS; varying float vA; uniform float uT,uStars,uPx; void main(){ vA=uStars*(.65+.35*sin(uT*1.4+aS.y*7.))*smoothstep(15.,130.,position.y); gl_PointSize=aS.x*uPx*1.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.96,.9,smoothstep(.5,.0,d)*vA); }' }));
  stars.frustumCulled = false; stars.renderOrder = -9; scene.add(stars);

  // cloud sea
  const seg = low ? 90 : 230;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500, seg, seg).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `uniform sampler2D uN; uniform float uT; varying vec3 vW; varying float vH;
      float H(vec2 p){ return textureLod(uN,p*.0032+uT*.0002,2.).r*24.+textureLod(uN,p*.0011-uT*.0001,0.).g*20.; }
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=H(w.xz); w.y+=vH; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${SKYFN} uniform vec3 uCl,uCs,uGridC; uniform sampler2D uN; uniform float uT,uFog,uGrid; varying vec3 vW; varying float vH;
      float H(vec2 p){ return texture2D(uN,p*.0032+uT*.0002,1.5).r*24.+texture2D(uN,p*.0011-uT*.0001).g*20.+texture2D(uN,p*.011+uT*.0004,2.).r*2.2; }
      void main(){ vec2 p=vW.xz; float e=2.4,h=H(p); vec3 n=normalize(vec3(h-H(p+vec2(e,0.)),e*1.15,h-H(p+vec2(0.,e))));
        float l=dot(n,uDir)*.5+.5; float hh=smoothstep(14.,32.,h);
        vec3 c=mix(uCs,uCl,smoothstep(.28,.86,l)*(.45+.55*hh)+.1*hh);
        vec3 v=vW-cameraPosition; float dist=length(v); v/=dist; c+=uSun*pow(max(dot(v,uDir),0.),7.)*.22;
        if(uGrid>.01){ vec2 q=p/26.,w=fwidth(q); vec2 g=abs(fract(q-.5)-.5)/max(w,vec2(1e-4)); float line=1.-min(min(g.x,g.y)/1.5,1.),soft=exp(-min(g.x*w.x,g.y*w.y)*16.);
          float far=exp(-dist*.0032),wave=.55+.45*sin(length(p)*.045-uT*1.1); c=mix(c,uGridC,line*far*uGrid*.9); c+=uGridC*soft*far*wave*uGrid*.3; }
        float f=1.-exp(-pow(dist*uFog*1.05,1.7)); vec3 fc=skyCol(normalize(vec3(v.x,.015,v.z)));
        gl_FragColor=vec4(mix(c,fc,clamp(f,0.,1.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  sea.position.y = -46; sea.frustumCulled = false; world.add(sea);

  return {
    world, dome, stars, sea, px,
    follow(cam) { dome.position.copy(cam.position); stars.position.copy(cam.position); const s = 1500 / seg; sea.position.x = Math.round(cam.position.x / s) * s; sea.position.z = Math.round(cam.position.z / s) * s; }
  };
}

// Puffy clouds: clusters of spheres shaded like the cloud sea
export function puffs(clusters, seed = 3, low = false) {
  const r = rng(seed), list = [];
  clusters.forEach(([x, y, z, s]) => { const n = (low ? 8 : 11) + Math.floor(r() * (low ? 4 : 6)), an = r() * 3.1; for (let i = 0; i < n; i++) { const t = (i / (n - 1) - 0.5) * 2, q = s * (0.7 - Math.abs(t) * 0.42) * (0.55 + r() * 0.6), u = t * s * 1.7 + (r() - 0.5) * s * 0.5, v = (r() - 0.5) * s * 1.1; list.push([x + Math.cos(an) * u - Math.sin(an) * v, y + q * 0.62 + r() * s * 0.18, z + Math.sin(an) * u + Math.cos(an) * v, q, x, z]); } });
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, low ? 2 : 3), new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: `uniform float uT; varying vec3 vN,vW; varying float vY; uniform sampler2D uN;
      void main(){ vec3 p=position; vec4 c=instanceMatrix*vec4(0.,0.,0.,1.); float n=textureLod(uN,p.xy*.17+p.z*.23+c.xz*.013,1.).r; p*=1.+(n-.45)*.2; p.y*=p.y<0.?.55:1.; vY=position.y; vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); w.y+=sin(uT*.25+c.x*.05)*.6; vN=normalize(mat3(instanceMatrix)*position); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `${SKYFN} uniform vec3 uCl,uCs; uniform float uFog; varying vec3 vN,vW; varying float vY;
      void main(){ vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); n=normalize(mix(vN,n,.25)); float l=dot(n,uDir)*.5+.5; vec3 v=vW-cameraPosition; float dist=length(v); v/=dist;
        vec3 c=mix(uCs,uCl,smoothstep(.2,.8,l*.7+(vY*.5+.5)*.3)); c+=uCl*.12*pow(1.-max(dot(-v,vN),0.),2.);
        float f=1.-exp(-pow(dist*uFog*1.05,1.7)); gl_FragColor=vec4(mix(c,skyCol(normalize(vec3(v.x,max(v.y,.015),v.z))),clamp(f,0.,1.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), list.length);
  const d = new THREE.Object3D(); list.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.scale.set(p[3] * 1.1, p[3] * 0.82, p[3]); d.rotation.y = i; d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
  im.frustumCulled = false; return im;
}

// Streams of playing cards flying between the islands like birds
export function flock(n, R, seed = 8) {
  const r = rng(seed), g = new THREE.Group(), per = Math.ceil(n / 8), parts = [], d = new THREE.Object3D();
  for (let f = 0; f < 8; f++) { const im = new THREE.InstancedMesh(cardGeo(f, 1.5, 2.1), cardMat(), per); im.frustumCulled = false; g.add(im); parts.push(im); }
  const S = []; for (let i = 0; i < per * 8; i++) S.push({ a: (Math.floor(r() * 5) / 5) * TAU + Math.pow(r(), 1.4) * 0.75, rr: (r() - 0.5) * 11, y: (r() - 0.5) * 9, sp: 0.03 + r() * 0.004, w: r() * 9, tw: 0.6 + r() * 1.4 });
  g.update = (t) => {
    S.forEach((s, i) => {
      const a = s.a + t * s.sp, wob = Math.sin(a * 5 + 1) * 24, q = R - 42 + wob + s.rr;
      d.position.set(Math.cos(a) * q, 38 + Math.sin(a * 3) * 16 + s.y + Math.sin(t * 0.9 + s.w) * 1.2, Math.sin(a) * q);
      d.rotation.set(Math.sin(t * s.tw + s.w) * 0.7, -a + Math.sin(t * 0.7 + s.w) * 0.6, t * 0.35 * s.tw + s.w);
      d.updateMatrix(); parts[i % 8].setMatrixAt(Math.floor(i / 8), d.matrix);
    });
    parts.forEach((p) => { p.instanceMatrix.needsUpdate = true; });
  };
  return g;
}

export function blendMood(a, b, t, lights, scene) {
  const L = (u, k) => u.value.copy(a[k]).lerp(b[k], t);
  L(U.uTop, 'top'); L(U.uMid, 'mid'); L(U.uHor, 'hor'); L(U.uSun, 'sun'); L(U.uCl, 'cl'); L(U.uCs, 'cs');
  U.uDir.value.copy(a.dir).lerp(b.dir, t).normalize();
  U.uStars.value = lerp(a.stars, b.stars, t); U.uFog.value = lerp(a.fog, b.fog, t);
  U.uAur.value = lerp(a.aur, b.aur, t); U.uGrid.value = lerp(a.grid, b.grid, t); L(U.uGridC, 'gc');
  scene.fog.color.copy(U.uHor.value).lerp(U.uMid.value, 0.25); scene.fog.density = U.uFog.value * 0.95;
  lights.sun.color.copy(U.uSun.value); lights.sun.intensity = lerp(a.k, b.k, t);
  lights.hemi.color.copy(a.hs).lerp(b.hs, t); lights.hemi.groundColor.copy(a.hg).lerp(b.hg, t); lights.hemi.intensity = lerp(a.h, b.h, t);
  rimUniforms.uRim.value.copy(U.uMid.value).lerp(U.uSun.value, 0.4);
}
