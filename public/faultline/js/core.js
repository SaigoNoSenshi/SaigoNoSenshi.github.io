'use strict';
/* Shared helpers: maths, noise, textures, save data, material patching */
THREE.ColorManagement.legacyMode = false;
const V3 = THREE.Vector3, C3 = THREE.Color;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const TAU = Math.PI * 2;
const $ = id => document.getElementById(id);
function rng(seed) { let s = seed >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash2 = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function noise2(x, y, wrap = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const w = wrap ? (n => ((n % wrap) + wrap) % wrap) : (n => n);
  return lerp(lerp(hash2(w(xi), w(yi)), hash2(w(xi + 1), w(yi)), u), lerp(hash2(w(xi), w(yi + 1)), hash2(w(xi + 1), w(yi + 1)), u), v);
}
function fbm2(x, y, o = 4, wrap = 0) { let a = .5, s = 0, n = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y, wrap); n += a; a *= .5; x *= 2; y *= 2; if (wrap) wrap *= 2; } return s / n; }
const mmss = t => { if (t == null || !isFinite(t)) return '--:--.--'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2); };

/* ---------- save ---------- */
const SAVE_KEY = 'faultline.v1';
const Save = {
  d: null,
  fresh: () => ({ cr: 6000, car: 'kestrel', cars: { kestrel: null }, best: {}, stars: {}, ghost: {}, opt: { quality: 'auto', assist: 1, cine: 1, music: .55, sfx: .9, cam: 0, units: 'km/h', touch: 'buttons', shake: 1, tele: 1, fps: 0, mrace: 'track', mmenu: 'embers', adapt: 1 }, cup: { r: 0, pts: {}, won: 0 }, cup2: { r: 0, pts: {}, won: 0 }, trials: {}, duels: {}, daily: { last: '', streak: 0 }, tyre: 'all', stats: { races: 0, wins: 0, wrecks: 0, takedowns: 0, km: 0 }, seenHelp: 0 }),
  load() { const f = this.fresh(); try { const j = JSON.parse(localStorage.getItem(SAVE_KEY)); if (j) { for (const k in f) if (k in j) f[k] = (f[k] && typeof f[k] === 'object' && !Array.isArray(f[k])) ? { ...f[k], ...j[k] } : j[k]; } } catch (e) { } this.d = f; if (!f.cars[f.car]) f.car = 'kestrel'; for (const id in f.cars) this.fix(id); },
  fix(id) { const c = CARS.find(c => c.id === id); if (!c) { delete this.d.cars[id]; return; } const base = { up: { engine: 0, turbo: 0, tyres: 0, nitro: 0, armor: 0 }, look: { ...c.look } }; const o = this.d.cars[id] || {}; this.d.cars[id] = { up: { ...base.up, ...o.up }, look: { ...base.look, ...o.look } }; },
  put() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.d)); } catch (e) { } },
};

/* ---------- geometry ---------- */
const _m4 = new THREE.Matrix4();
/* merge a list of {g, m?, c?} into one non-indexed geometry with vertex colours */
function mergeGeo(list) {
  let n = 0; const gs = list.map(o => { let g = o.g.index ? o.g.toNonIndexed() : o.g.clone(); if (o.m) g.applyMatrix4(o.m); n += g.attributes.position.count; return g; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let k = 0; const col = new C3();
  gs.forEach((g, i) => { const c = g.attributes.position.count; P.set(g.attributes.position.array, k * 3); if (!g.attributes.normal) g.computeVertexNormals(); N.set(g.attributes.normal.array, k * 3); col.set(list[i].c ?? '#ffffff'); if (list[i].k) col.multiplyScalar(list[i].k); for (let j = 0; j < c; j++) { C[(k + j) * 3] = col.r; C[(k + j) * 3 + 1] = col.g; C[(k + j) * 3 + 2] = col.b; } k += c; g.dispose(); });
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3)); r.setAttribute('color', new THREE.BufferAttribute(C, 3)); return r;
}
const TR = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));
const boxG = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const cylG = (a, b, h, s = 12, o = false) => new THREE.CylinderGeometry(a, b, h, s, 1, o);
function rockGeo(seed, detail = 1, sy = 1) { const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = .7 + .6 * noise2(x * 1.7 + seed * 7 + 20, y * 1.7 + z * 1.3 + 20); p.setXYZ(i, x * k, y * k * sy, z * k); } g.computeVertexNormals(); return g; }

/* ---------- textures ---------- */
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; }
/* asphalt: colour + roughness + normal from one height field. Tiles vertically. */
function roadTextures(o) {
  const W = 512, H = 512, c1 = document.createElement('canvas'), c2 = document.createElement('canvas'), c3 = document.createElement('canvas');
  for (const c of [c1, c2, c3]) { c.width = W; c.height = H; }
  const a = c1.getContext('2d'), b = c2.getContext('2d'), n = c3.getContext('2d');
  const A = a.createImageData(W, H), B = b.createImageData(W, H), N = n.createImageData(W, H), ht = new Float32Array(W * H);
  const base = new C3(o.base).convertLinearToSRGB(), tint = new C3(o.tint || o.base).convertLinearToSRGB();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, grain = hash2(x, y), big = fbm2(x / 64, y / 64, 4, 8), crack = Math.abs(noise2(x / 40, y / 40 + big * 2, 0) - .5);
    const rp = o.patches && o.patches.find(q => x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]), mh = o.patches && Math.min(...[[140, 120], [372, 330]].map(q => Math.hypot((x - q[0]) / 11, (y - q[1]) / 9))); const lane = Math.min(Math.abs(x / W - .27), Math.abs(x / W - .73), Math.abs(x / W - .5) + .03);
    let l = .8 + grain * .28 + (big - .5) * .5 - .16 * smooth(1 - lane / .06); let cr = o.cracks && crack < .006 && big > .45 && y > 20 && y < H - 20 ? 1 : 0;
    ht[i] = grain * .5 + big * 1.2 - cr * 2.5; if (cr) l *= .45;
    if (rp) { const e = Math.min(x - rp[0], rp[0] + rp[2] - x, y - rp[1], rp[1] + rp[3] - y); l *= e < 2.5 ? .5 : rp[4]; ht[i] += e < 2.5 ? -1.6 : .5; } if (mh < 1) { l *= mh > .86 ? .4 : .62 + .3 * ((x >> 1) + (y >> 1) & 1); ht[i] += mh > .86 ? -2 : ((x >> 1) + (y >> 1) & 1) * .9; }
    const wet = o.wet ? smooth((big - .42) * 5) * o.wet : 0; l *= 1 - wet * .45;
    let r = lerp(base.r, tint.r, big) * l, g = lerp(base.g, tint.g, big) * l, bl = lerp(base.b, tint.b, big) * l;
    let rough = lerp(o.rough ?? .85, .06, wet) + grain * .08;
    const u = x / W, dash = (y / H * 3) % 1 < .5, edge = Math.abs(u - .035) < .007 || Math.abs(u - .965) < .007, mid = (Math.abs(u - .345) < .005 || Math.abs(u - .655) < .005) && dash;
    if ((edge || mid) && fbm2(x / 9, y / 9, 2) > .33) { const p = o.paint || [.86, .85, .8]; r = lerp(r, p[0], .82); g = lerp(g, p[1], .82); bl = lerp(bl, p[2], .82); rough = .5; }
    A.data.set([r * 255, g * 255, bl * 255, 255], i * 4); B.data.set([0, clamp(rough) * 255, 0, 255], i * 4);
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, dx = ht[y * W + (x + 1) % W] - ht[i], dy = ht[((y + 1) % H) * W + x] - ht[i]; N.data.set([128 - dx * 80, 128 - dy * 80, 235, 255], i * 4); }
  a.putImageData(A, 0, 0); b.putImageData(B, 0, 0); n.putImageData(N, 0, 0);
  return [c1, c2, c3].map((c, i) => { const t = new THREE.CanvasTexture(c); t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (!i) t.encoding = THREE.sRGBEncoding; return t; });
}

/* ---------- material patch: height fog with sun scatter + custom hooks ---------- */
const FogU = { uFogC: { value: new C3() }, uSunC: { value: new C3() }, uSunV: { value: new V3(0, 1, 0) }, uUpV: { value: new V3(0, 1, 0) }, uFogP: { value: new THREE.Vector4(.001, 0, 0, .6) }, uTime: { value: 0 }, uFront: { value: new THREE.Vector4(-1e6, -1, -1, 0) }, uFlash: { value: 0 }, uWave: { value: new THREE.Vector2(-1e6, 0) }, uLP: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, 1e6)) }, uLC: { value: Array.from({ length: 8 }, () => new V3()) }, uLW: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) } };
/* live graphics switches: nl = local lights per pixel, the rest can change mid-race */
const GFX = { nl: 6, mirror: 1, mirEvery: 1, mirScale: .5, beams: 1, streaks: 1, kit: 1, shEvery: 1, wx: 1, lite: 0 };
/* Noise is read from one small tiling texture (red = four octaves, green = one). The maths version cost phones dozens of
   operations per pixel; this is a single lookup with the same smooth shape. */
const NoiseTex = (() => { const N = 512, d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = fbm2(x / 8, y / 8, 4, 64) * 255; d[i + 1] = noise2(x / 8, y / 8, 64) * 255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; t.userData.keep = 1; return t; })();
FogU.uNz = { value: NoiseTex };
const GLSL_NOISE = `
uniform sampler2D uNz;
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec2 nz2(vec2 p){p*=8.;vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/512.).rg;}
float vn(vec2 p){return nz2(p).g;}
float fbm(vec2 p){return nz2(p).r;}
`;
function patch(mat, o = {}) {
  const lite = !!mat.isMeshPhongMaterial, RF = lite ? 'roughnessFactor' : 'material.roughness', key = GFX.nl + (lite ? 'L' + mat.userData.rf : '') + JSON.stringify(o), NL = GFX.nl; mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, FogU, mat.userData.u || {}, { uA: mat.userData.uA || (mat.userData.uA = { value: 1 }) });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFV;varying vec3 vWp;uniform float uTime;uniform vec4 uFront;' + (o.vp || ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.v || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
        vFV=mvPosition.xyz;
        #ifdef USE_INSTANCING
        vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
        #else
        vWp=(modelMatrix*vec4(transformed,1.)).xyz;
        #endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFV;varying vec3 vWp;uniform vec3 uFogC,uSunC,uSunV,uUpV;uniform vec4 uFogP;uniform float uTime,uFlash,uA;uniform vec4 uLP[' + NL + '];uniform vec3 uLC[' + NL + '];' + GLSL_NOISE + (o.fp || ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (lite ? 'float roughnessFactor=' + mat.userData.rf + ';\n' : '') + (o.c || '') + (lite ? '\n' + (o.r || '') : ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.r || ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.e || ''))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if(vFV.z>-190.)for(int i=0;i<${NL};i++){vec3 ld=uLP[i].xyz-vFV;float q=dot(ld,ld)*uLP[i].w;if(q<1.){float at=(1.-q)*(1.-q);vec3 l=normalize(ld);float nl=max(dot(geometry.normal,l),0.);float hp=max(dot(geometry.normal,normalize(l+geometry.viewDir)),0.);reflectedLight.directDiffuse+=uLC[i]*at*nl*material.diffuseColor;reflectedLight.directSpecular+=uLC[i]*at*nl*pow(hp,mix(120.,6.,${RF}))*(1.-${RF})*.55;}}`)
      .replace('#include <fog_fragment>', (o.p || '') + '\n#ifdef OPAQUE\ngl_FragColor.a=uA;\n#endif\n' + (o.nofog ? '' : `{float d=length(vFV);float hy=uFogP.y+dot(vFV,uUpV)-uFogP.z;
        float f=1.-exp(-d*d*uFogP.x*uFogP.x);f=clamp(f*mix(1.25,uFogP.w,smoothstep(0.,130.,hy)),0.,1.);
        vec3 fc=mix(uFogC,uSunC,pow(max(dot(normalize(vFV),uSunV),0.),6.)*.75)*(1.+uFlash);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,f);}`));
  };
  return mat;
}
/* Phones get a lighter lighting model for road and scenery: same colours, textures, lamps and reflections, without the
   image-based lighting that costs the most. Shiny metal keeps the full model, because it looks wrong without it. */
const stdMat = (p, o) => {
  if (!GFX.lite || (p.metalness || 0) > .65) return patch(new THREE.MeshStandardMaterial(p), o); const q = {}, r = p.roughness ?? 1; for (const k of ['color', 'map', 'normalMap', 'normalScale', 'vertexColors', 'flatShading', 'side', 'transparent', 'opacity', 'depthWrite', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits']) if (p[k] !== undefined) q[k] = p[k];
  q.shininess = lerp(90, 6, r); q.specular = new C3(.22, .22, .22).multiplyScalar(1 - r); const m = new THREE.MeshPhongMaterial(q); m.userData.rf = Math.min(.98, r).toFixed(3); return patch(m, o);
};
function disposeTree(root) { root.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { for (const k in m) if (m[k] && m[k].isTexture && !m[k].userData?.keep) m[k].dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); }); }
