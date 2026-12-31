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
  fresh: () => ({ cr: 6000, car: 'kestrel', cars: { kestrel: null }, best: {}, stars: {}, ghost: {}, opt: { quality: 'auto', assist: 1, cine: 1, music: .55, sfx: .9, cam: 0, units: 'km/h', touch: 'buttons', shake: 1, tele: 1, fps: 0, map: 1, turns: 1, line: 1, voice: 0, mrace: 'track', mmenu: 'embers', adapt: 1 }, cup: { r: 0, pts: {}, won: 0 }, cup2: { r: 0, pts: {}, won: 0 }, trials: {}, duels: {}, daily: { last: '', streak: 0 }, tyre: 'all', stats: { races: 0, wins: 0, wrecks: 0, takedowns: 0, km: 0 }, seenHelp: 0 }),
  load() { const f = this.fresh(); try { const j = JSON.parse(localStorage.getItem(SAVE_KEY)); if (j) { for (const k in f) if (k in j) f[k] = (f[k] && typeof f[k] === 'object' && !Array.isArray(f[k])) ? { ...f[k], ...j[k] } : j[k]; } } catch (e) { } this.d = f; if (!f.cars[f.car]) f.car = 'kestrel'; for (const id in f.cars) this.fix(id); },
  fix(id) { const c = CARS.find(c => c.id === id); if (!c) { delete this.d.cars[id]; return; } const base = { up: { engine: 0, turbo: 0, tyres: 0, nitro: 0, armor: 0 }, look: { ...c.look } }; const o = this.d.cars[id] || {}; this.d.cars[id] = { up: { ...base.up, ...o.up }, look: { ...base.look, ...o.look }, tune: { gear: 0, aero: 0, susp: 0, drift: 0, ...o.tune }, slots: o.slots || [] }; },
  put() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.d)); } catch (e) { } },
};

/* ---------- geometry ---------- */
const _m4 = new THREE.Matrix4();
/* share identical corners between triangles, so each is worked out once instead of up to six times */
function weld(g) {
  if (g.index || g.isInstancedBufferGeometry || g.morphAttributes.position) return g; const names = Object.keys(g.attributes), n = g.attributes.position.count, map = new Map(), idx = new Uint32Array(n), keep = []; for (let i = 0; i < n; i++) { let k = ''; for (const a of names) { const t = g.attributes[a], q = a === 'normal' ? 200 : a === 'uv' ? 4096 : 4000; for (let c = 0; c < t.itemSize; c++) k += Math.round(t.array[i * t.itemSize + c] * q) + ','; } let j = map.get(k); if (j === undefined) { j = keep.length; map.set(k, j); keep.push(i); } idx[i] = j; }
  if (keep.length > n * .92) return g; const r = new THREE.BufferGeometry(); for (const a of names) { const t = g.attributes[a], s = t.itemSize, d = new Float32Array(keep.length * s); keep.forEach((i, j) => { for (let c = 0; c < s; c++) d[j * s + c] = t.array[i * s + c]; }); r.setAttribute(a, new THREE.BufferAttribute(d, s)); } r.setIndex(new THREE.BufferAttribute(keep.length < 65535 ? new Uint16Array(idx) : idx, 1)); return r;
}
/* merge a list of {g, m?, c?} into one non-indexed geometry with vertex colours */
function mergeGeo(list) {
  let n = 0; const gs = list.map(o => { let g = o.g.index ? o.g.toNonIndexed() : o.g.clone(); if (o.m) g.applyMatrix4(o.m); n += g.attributes.position.count; return g; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let k = 0; const col = new C3();
  gs.forEach((g, i) => { const c = g.attributes.position.count; P.set(g.attributes.position.array, k * 3); if (!g.attributes.normal) g.computeVertexNormals(); N.set(g.attributes.normal.array, k * 3); col.set(list[i].c ?? '#ffffff'); if (list[i].k) col.multiplyScalar(list[i].k); for (let j = 0; j < c; j++) { C[(k + j) * 3] = col.r; C[(k + j) * 3 + 1] = col.g; C[(k + j) * 3 + 2] = col.b; } k += c; g.dispose(); });
  const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3)); r.setAttribute('color', new THREE.BufferAttribute(C, 3)); return weld(r);
}
const TR = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V3(sx, sy, sz));
const boxG = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const cylG = (a, b, h, s = 12, o = false) => new THREE.CylinderGeometry(a, b, h, s, 1, o);
/* boulder: a ball cut by random flat planes, then roughened. Normals come from the shape itself, so it shades as solid stone. */
function rockGeo(seed, detail = 1, sy = 1) {
  const R = rng(seed * 977 + 13), pl = Array.from({ length: 13 }, () => { const u = R() * 2 - 1, a = R() * TAU, q = Math.sqrt(1 - u * u); return [q * Math.cos(a), u, q * Math.sin(a), .66 + R() * .3]; });
  const f = (x, y, z, o) => { const l = 1 / Math.hypot(x, y, z); x *= l; y *= l; z *= l; let r = 1.08; for (const p of pl) { const d = x * p[0] + y * p[1] + z * p[2]; if (d > .25) r = Math.min(r, p[3] / d); } r *= .86 + .22 * noise2(x * 2.1 + z * 1.3 + seed * 7 + 20, y * 2.1 - z * 1.7 + 20) + .1 * noise2(x * 6 + z * 4 + 40, y * 6 - z * 3 + seed + 40); o[0] = x * r; o[1] = y * r * sy; o[2] = z * r; return o; };
  const g = new THREE.IcosahedronGeometry(1, GFX.lite === 1 ? [1, 2, 3][detail] : [1, 3, 5][detail]), p = g.attributes.position, n = g.attributes.normal, A = [], B = [], C = [], e = .07; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let tx = -z, ty = 0, tz = x; const tl = Math.hypot(tx, tz); if (tl < .05) { tx = 1; tz = 0; } else { tx /= tl; tz /= tl; } const bx = y * tz - z * ty, by = z * tx - x * tz, bz = x * ty - y * tx; f(x, y, z, A); f(x + tx * e, y + ty * e, z + tz * e, B); f(x + bx * e, y + by * e, z + bz * e, C); const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const k = (nx * x + ny * y + nz * z < 0 ? -1 : 1) / (Math.hypot(nx, ny, nz) || 1); p.setXYZ(i, A[0], A[1], A[2]); n.setXYZ(i, nx * k, ny * k, nz * k); } g.deleteAttribute('uv'); return weld(g);
}
/* cooled-lava columns: a packed cluster of six-sided prisms at uneven heights */
function basaltGeo(seed = 1) { const R = rng(seed), L = []; for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) { const x = (q + r / 2) * .92, z = r * .8, d = Math.hypot(x, z); if (d > 1.75 || (d > 1 && R() < .25)) continue; const h = Math.max(.12, 1 - d * .34 - R() * .3); L.push({ g: cylG(.47, .5, h, 6), m: TR(x, h / 2, z, (R() - .5) * .03, 0, (R() - .5) * .03), k: .75 + R() * .5 }); } return mergeGeo(L); }
/* spruce with ragged, drooping branch tiers */
function spruceGeo(seed = 1, far = 0) {
  const R = rng(seed), L = [{ g: cylG(.09, .2, 2, 6), m: TR(0, 1, 0), c: '#3a2a20' }], T = far ? 4 : GFX.lite ? 6 : 8, S = far ? 7 : GFX.lite === 1 ? 10 : 14; for (let i = 0; i < T; i++) { const u = i / (T - 1), r = lerp(1.95, .34, Math.pow(u, .85)), y = lerp(1, 5.7, u), h = lerp(1.7, 1.15, u), P = [], a0 = R() * 6; const E = Array.from({ length: S }, (_, k) => { const a = a0 + k / S * TAU, q = r * (k % 2 ? .62 : 1) * (.82 + R() * .36); return [Math.cos(a) * q, y - (k % 2 ? 0 : .22 + R() * .2) * r * .5, Math.sin(a) * q]; }); for (let k = 0; k < S; k++) { const a = E[k], b = E[(k + 1) % S]; P.push(0, y + h, 0, ...b, ...a, 0, y + .15, 0, ...a, ...b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); L.push({ g, c: i % 2 ? '#1f3a30' : '#28463a' }); } return mergeGeo(L);
}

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
const GFX = { nl: 6, mirror: 1, mirEvery: 1, mirScale: .5, beams: 1, streaks: 1, kit: 1, shEvery: 1, wx: 1, lite: 0, ao: 1, rays: 1 };
/* Noise is read from one small tiling texture (red = four octaves, green = one). The maths version cost phones dozens of
   operations per pixel; this is a single lookup with the same smooth shape. */
const NoiseTex = (() => { const N = 512, d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = fbm2(x / 8, y / 8, 4, 64) * 255; d[i + 1] = noise2(x / 8, y / 8, 64) * 255; d[i + 3] = 255; } const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; t.userData.keep = 1; return t; })();
FogU.uNz = { value: NoiseTex };
/* Stone surface texture: red and green are the slope, blue is the height. Projected from three sides, so nothing stretches. */
const DetTex = (() => { const N = 512, H = new Float32Array(N * N), d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const b = fbm2(x / 64, y / 64, 6, 8), w = noise2(x / 32, y / 32, 16) * 1.6, r = Math.abs(noise2(x / 42.667 + w, y / 42.667 - w, 12) - .5), q = Math.abs(noise2(x / 21.333 - w, y / 21.333 + w * .7, 24) - .5); H[y * N + x] = b * .85 + .16 * smooth(r / .07) + .07 * smooth(q / .06) - .1 + hash2(x, y) * .035; } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, k = i * 4, gx = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N], gy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x]; d[k] = clamp(.5 - gx * 4) * 255; d[k + 1] = clamp(.5 - gy * 4) * 255; d[k + 2] = clamp((H[i] - .2) * 1.35) * 255; d[k + 3] = 255; } const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; t.userData.keep = 1; return t; })();
FogU.uDt = { value: DetTex }; FogU.uCap = { value: new C3(1, 1, 1) };
/* d: { n: bump strength, s: tiles per metre, a: how much the hollows darken, cap: how much snow, sand or ash settles on top } */
const detailGLSL = d => `{vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);vec3 bw=pow(abs(wn),vec3(5.));bw/=bw.x+bw.y+bw.z;vec3 q=vWp*${d.s.toFixed(3)};
  vec3 X=texture2D(uDt,q.zy).xyz,Y=texture2D(uDt,q.xz).xyz,Z=texture2D(uDt,q.xy).xyz;${GFX.lite === 1 ? '' : 'q=q*.173+.37;float nf=.5*smoothstep(90.,12.,length(vFV));X=mix(texture2D(uDt,q.zy).xyz,X,nf+.15);Y=mix(texture2D(uDt,q.xz).xyz,Y,nf+.15);Z=mix(texture2D(uDt,q.xy).xyz,Z,nf+.15);'}
  dHt=X.z*bw.x+Y.z*bw.y+Z.z*bw.z;X=X*2.-1.;Y=Y*2.-1.;Z=Z*2.-1.;float up=wn.y;wn=normalize(wn+(vec3(0.,X.y,X.x)*bw.x+vec3(Y.x,0.,Y.y)*bw.y+vec3(Z.x,Z.y,0.)*bw.z)*${d.n.toFixed(2)});
  diffuseColor.rgb*=mix(1.,.3+1.45*dHt,${(d.a ?? .8).toFixed(2)});${d.cap ? `float cp=smoothstep(.45,.72,up+(dHt-.5)*.7)*${d.cap.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,uCap*(.72+.5*dHt),cp);` : ''}
  normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`;
const GLSL_NOISE = `
uniform sampler2D uNz;
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec2 nz2(vec2 p){p*=8.;vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture2D(uNz,(i+f+.5)/512.).rg;}
float vn(vec2 p){return nz2(p).g;}
float fbm(vec2 p){return nz2(p).r;}
`;
function patch(mat, o = {}) {
  const lite = !!mat.isMeshPhongMaterial, RF = lite ? 'roughnessFactor' : 'material.roughness', key = GFX.nl + (lite ? 'L' + GFX.lite + mat.userData.rf : '') + JSON.stringify(o), NL = GFX.nl; mat.customProgramCacheKey = () => key;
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
      .replace('#include <common>', '#include <common>\nvarying vec3 vFV;varying vec3 vWp;uniform vec3 uFogC,uSunC,uSunV,uUpV;uniform vec4 uFogP;uniform float uTime,uFlash,uA;uniform vec4 uLP[' + NL + '];uniform vec3 uLC[' + NL + '];' + GLSL_NOISE + (o.d ? 'uniform sampler2D uDt;uniform vec3 uCap;float dHt=.5;' : '') + (o.fp || ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (lite ? 'float roughnessFactor=' + mat.userData.rf + ';\n' : '') + (o.c || '') + (lite ? '\n' + (o.r || '') : ''))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (o.r || ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.d ? detailGLSL(o.d) : ''))
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.e || ''))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        ${lite ? 'reflectedLight.indirectDiffuse*=2.1;' : ''}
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
const stdMat = (p, o, full) => {
  if (!GFX.lite || (full && GFX.lite > 1) || (p.metalness || 0) > .65) return patch(new THREE.MeshStandardMaterial(p), o); const q = {}, r = p.roughness ?? 1; for (const k of ['color', 'map', 'normalMap', 'normalScale', 'vertexColors', 'flatShading', 'side', 'transparent', 'opacity', 'depthWrite', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits']) if (p[k] !== undefined) q[k] = p[k];
  q.shininess = lerp(90, 6, r); q.specular = new C3(.22, .22, .22).multiplyScalar(1 - r); const m = new THREE.MeshPhongMaterial(q); m.userData.rf = Math.min(.98, r).toFixed(3); return patch(m, o);
};
function disposeTree(root) { root.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) { for (const k in m) if (m[k] && m[k].isTexture && !m[k].userData?.keep) m[k].dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); }); }
