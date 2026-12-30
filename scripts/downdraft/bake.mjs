// Bakes the Downdraft landscapes. Usage: node scripts/downdraft/bake.mjs [theatre ...]
// Ridged, domain-warped noise, then about 1.2 million rain droplets of hydraulic erosion per map.
import { gzipSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PATHS, L, NX, NS, CELL, centre, half } from '../../public/downdraft/js/paths.js';
const OUT = fileURLToPath(new URL('../../public/downdraft/data/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const mod = (a, n) => ((a % n) + n) % n, clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// gradient noise, periodic along s. freq = whole number of waves over the map length
function gn(x, s, freq, seed) {
  const u = x / L * freq, v = s / L * freq, i = Math.floor(u), j = Math.floor(v), fx = u - i, fy = v - j;
  const g = (a, b) => { const t = hash(i + a, mod(j + b, freq), seed) * 6.2832; return Math.cos(t) * (fx - a) + Math.sin(t) * (fy - b); };
  const q = t => t * t * t * (t * (t * 6 - 15) + 10), a = q(fx), b = q(fy);
  return mix(mix(g(0, 0), g(1, 0), a), mix(g(0, 1), g(1, 1), a), b) * 1.5;
}
const fbm = (x, s, f, o, seed) => { let v = 0, a = .5; for (let i = 0; i < o; i++) { v += a * gn(x, s, f, seed + i); a *= .5; f *= 2; } return v; };
const ridged = (x, s, f, o, seed) => { let v = 0, a = .55, p = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(gn(x, s, f, seed + i)) * 1.35; n = Math.max(0, n); n *= n; v += a * n * p; p = clamp(n * 1.4, 0, 1); a *= .5; f *= 2; } return v; };
function worley(x, s, freq, seed) { const u = x / L * freq, v = s / L * freq, i = Math.floor(u), j = Math.floor(v); let a = 9, id = 0; for (let y = -1; y < 2; y++) for (let k = -1; k < 2; k++) { const cx = i + k, cy = mod(j + y, freq), px = i + k + .15 + .7 * hash(cx, cy, seed), py = j + y + .15 + .7 * hash(cx, cy, seed + 9), d = Math.hypot(u - px, v - py); if (d < a) { a = d; id = hash(cx, cy, seed + 5); } } return [a, id]; }

const HEIGHT = {
  kettle(x, s, d) { const wx = fbm(x, s, 24, 3, 1) * 420, ws = fbm(x, s, 24, 3, 7) * 420; const m = 60 + ridged(x + wx, s + ws, 20, 7, 11) * 1050; const f = fbm(x, s, 40, 4, 3) * 46 + 4; return mix(f, m, ss(.75, 2.5, d)); },
  salt(x, s, d) { const m = 40 + ridged(x + fbm(x, s, 30, 2, 2) * 300, s, 26, 6, 4) * 620; let f = -38 + fbm(x, s, 50, 4, 5) * 30; const [w, id] = worley(x + fbm(x, s, 90, 2, 21) * 90, s + fbm(x, s, 90, 2, 25) * 90, 74, 31); if (id > .42) { const r = .1 + id * .16; f += (190 + id * 260) * ss(.2, .46, d) * ss(r + .07, r - .05, w) * (.8 + .4 * gn(x, s, 420, 6)); } return mix(f, m, ss(1.15, 1.75, d)); },
  redline(x, s, d) { const n = fbm(x, s, 40, 4, 3); let h = 420 + n * 420 + ridged(x, s, 30, 4, 9) * 130; h = mix(18 + fbm(x, s, 60, 3, 8) * 34, h, ss(.72, 1.42, d + n * .5)); const st = 62, q = h / st, k = Math.floor(q), r = q - k; return (k + ss(.32, .82, r) * .85 + r * .15) * st + gn(x, s, 500, 2) * 5; },
  rime(x, s, d) { const m = 80 + ridged(x + fbm(x, s, 22, 3, 6) * 500, s, 18, 7, 41) * 920; let f = -9 + fbm(x, s, 60, 3, 15) * 42; const [w, id] = worley(x, s, 90, 51); if (id > .7) f += 95 * id * ss(.36, .22, w); f = f > 0 ? Math.min(f, 14 + f * .5) : f; return mix(f, m, ss(.8, 2.1, d)); },
  cinder(x, s, d) { let m = 60 + ridged(x + fbm(x, s, 26, 3, 12) * 380, s, 24, 6, 61) * 640; const [w, id] = worley(x, s, 16, 71); if (id > .3) { const cone = Math.max(0, 1 - w * 2.5); m = Math.max(m, cone * 1050 - ss(.86, 1, cone) * 260); } const lava = -16 + Math.abs(fbm(x, s, 60, 3, 19)) * 130; return mix(lava, m, ss(.7, 1.9, d)); },
  eye(x, s, d) { const m = -260 + Math.pow(ridged(x + fbm(x, s, 30, 3, 14) * 420, s, 30, 7, 81), 1.25) * 1250; let f = -240 + fbm(x, s, 40, 3, 3) * 80; const [w, id] = worley(x, s, 44, 91); if (id > .62) f += 520 * Math.pow(Math.max(0, 1 - w * 3.2), 1.6); return mix(f, m, ss(.95, 2.1, d)); },
};
const DROPS = { kettle: 1.3e6, salt: 1.0e6, redline: 1.0e6, rime: 1.1e6, cinder: 1.2e6, eye: 1.2e6 }, STR = { kettle: .3, salt: .16, redline: .1, rime: .24, cinder: .3, eye: .3 };
function erode(H, name) {
  const R = rng(77), S = 1000, N = DROPS[name], er = STR[name]; for (let i = 0; i < H.length; i++) H[i] /= S;
  const O = H.slice(), DEEP = .075; // rain may not dig more than 75 m below the original rock
  const at = (i, j) => H[mod(j, NS) * NX + clamp(i, 0, NX - 1)], br = []; let bw = 0; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) { const w = Math.max(0, 2.6 - Math.hypot(x, y)); if (w) { br.push([x, y, w]); bw += w; } } br.forEach(b => b[2] /= bw);
  for (let n = 0; n < N; n++) {
    let x = 1 + R() * (NX - 3), y = R() * NS, dx = 0, dy = 0, sp = 1, wa = 1, sed = 0;
    for (let l = 0; l < 34; l++) {
      const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = at(i, j), b = at(i + 1, j), c = at(i, j + 1), d = at(i + 1, j + 1);
      const gx = (b - a) * (1 - v) + (d - c) * v, gy = (c - a) * (1 - u) + (d - b) * u, h = a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
      dx = dx * .06 - gx * .94; dy = dy * .06 - gy * .94; const m = Math.hypot(dx, dy); if (m < 1e-9) break; dx /= m; dy /= m; x += dx; y += dy; if (x < 1 || x > NX - 2) break;
      const I = Math.floor(x), J = Math.floor(y), U = x - I, V = y - J, nh = at(I, J) * (1 - U) * (1 - V) + at(I + 1, J) * U * (1 - V) + at(I, J + 1) * (1 - U) * V + at(I + 1, J + 1) * U * V, dh = nh - h;
      const cap = Math.max(-dh * sp * wa * 5, .0004);
      if (sed > cap || dh > 0) { const q = dh > 0 ? Math.min(dh, sed) : (sed - cap) * .3; sed -= q; const p = (a, b, w) => { const c = mod(j + b, NS) * NX + i + a; H[c] = Math.min(H[c] + q * w, O[c] + .05); }; p(0, 0, (1 - u) * (1 - v)); p(1, 0, u * (1 - v)); p(0, 1, (1 - u) * v); p(1, 1, u * v); }
      else { const q = Math.min((cap - sed) * er, -dh); for (const [bx, by, w] of br) { const k = i + bx; if (k >= 0 && k < NX) { const c = mod(j + by, NS) * NX + k; H[c] = Math.max(H[c] - q * w, O[c] - DEEP); } } sed += q; }
      sp = Math.sqrt(Math.max(0, sp * sp - dh * 4)); wa *= .985;
    }
  }
  for (let i = 0; i < H.length; i++) H[i] *= S;
}
function pack(H) { // 0.1 m steps, delta coded along the valley, high and low bytes split, gzip
  const n = H.length, lo = new Uint8Array(n), hi = new Uint8Array(n); for (let i = 0; i < NX; i++) { let p = 0; for (let j = 0; j < NS; j++) { const k = j * NX + i, v = Math.round(H[k] * 5), d = v - p; p = v; const z = ((d << 1) ^ (d >> 31)) & 65535; lo[k] = z & 255; hi[k] = z >> 8; } }
  return gzipSync(Buffer.concat([lo, hi]), { level: 9 });
}
const want = process.argv.slice(2);
for (const name of Object.keys(PATHS)) {
  if (want.length && !want.includes(name)) continue; const t0 = Date.now(), p = PATHS[name], H = new Float32Array(NX * NS);
  for (let j = 0; j < NS; j++) { const s = j * CELL, c = centre(p, s), w = half(p, s); for (let i = 0; i < NX; i++) { const x = (i - 127.5) * CELL; H[j * NX + i] = HEIGHT[name](x, s, Math.abs(x - c) / w); } }
  erode(H, name);
  if (name !== 'salt' && name !== 'eye') for (let j = 0; j < NS; j++) { const s = j * CELL, c = centre(p, s), w = half(p, s); for (let i = 0; i < NX; i++) { const d = Math.abs((i - 127.5) * CELL - c) / w, cap = name === 'rime' ? 70 : 42, k = j * NX + i, over = H[k] - cap; if (over > 0) H[k] = cap + over * ss(.45, 1.15, d); } } // keep the flight path clear of rock
  const z = pack(H); writeFileSync(OUT + name + '.bin', z); let a = 1e9, b = -1e9; for (const h of H) { a = Math.min(a, h); b = Math.max(b, h); } console.log(name, (Date.now() - t0) / 1000 + 's', (z.length / 1024 | 0) + 'KB', a | 0, b | 0);
  if (process.env.RAW) writeFileSync(process.env.RAW + '/' + name + '.f32', Buffer.from(H.buffer));
}
if (!want.length || want.includes('noise')) {
  // 64^3 Perlin-Worley cloud volume (two octave sets) + 512^2 rock detail (normal.xy, height, blotch)
  const n = 64, vol = new Uint8Array(n * n * n * 2); const h3 = (x, y, z, p, s) => hash(mod(x, p) + mod(y, p) * 57, mod(z, p), s);
  const w3 = (x, y, z, p, s) => { x *= p; y *= p; z *= p; const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z); let m = 9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const X = i + a, Y = j + b, Z = k + c, dx = X + h3(X, Y, Z, p, s) - x, dy = Y + h3(X, Y, Z, p, s + 1) - y, dz = Z + h3(X, Y, Z, p, s + 2) - z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } return 1 - Math.min(1, Math.sqrt(m)); };
  const v3 = (x, y, z, p, s) => { x *= p; y *= p; z *= p; const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), q = t => t * t * (3 - 2 * t), u = q(x - i), v = q(y - j), w = q(z - k), g = (a, b, c) => h3(i + a, j + b, k + c, p, s); return mix(mix(mix(g(0, 0, 0), g(1, 0, 0), u), mix(g(0, 1, 0), g(1, 1, 0), u), v), mix(mix(g(0, 0, 1), g(1, 0, 1), u), mix(g(0, 1, 1), g(1, 1, 1), u), v), w); };
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = x / n, b = y / n, c = z / n; const pn = v3(a, b, c, 4, 1) * .53 + v3(a, b, c, 8, 2) * .27 + v3(a, b, c, 16, 3) * .2, wo = w3(a, b, c, 4, 10) * .625 + w3(a, b, c, 8, 20) * .25 + w3(a, b, c, 16, 30) * .125, wd = w3(a, b, c, 8, 40) * .6 + w3(a, b, c, 16, 50) * .4, k = ((z * n + y) * n + x) * 2; const pw = clamp((pn - (wo - 1) * -.0 - (1 - wo) * .62) / (1 - (1 - wo) * .62), 0, 1); vol[k] = pw * 255; vol[k + 1] = wd * 255; }
  const m = 512, ht = new Float32Array(m * m), bl = new Float32Array(m * m), P = L / m; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { let v = 0, a = .5, f = 5; const X = x * P, Y = y * P, per = (fr, sd) => { const u = x / m * fr, w = y / m * fr, i = Math.floor(u), j = Math.floor(w), fx = u - i, fy = w - j, g = (p, q) => { const t = hash(mod(i + p, fr), mod(j + q, fr), sd) * 6.2832; return Math.cos(t) * (fx - p) + Math.sin(t) * (fy - q); }, e = t => t * t * t * (t * (t * 6 - 15) + 10); return mix(mix(g(0, 0), g(1, 0), e(fx)), mix(g(0, 1), g(1, 1), e(fx)), e(fy)) * 1.5; }; for (let o = 0; o < 6; o++) { const r = 1 - Math.abs(per(f, 100 + o)) * 1.5; v += a * r; a *= .55; f *= 2; } ht[y * m + x] = v; bl[y * m + x] = .5 + per(3, 7) * .5 + per(7, 8) * .3 + per(15, 9) * .2; }
  const tex = new Uint8Array(m * m * 4); for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { const h = (a, b) => ht[mod(y + b, m) * m + mod(x + a, m)], k = (y * m + x) * 4; tex[k] = clamp(128 - (h(1, 0) - h(-1, 0)) * 900, 0, 255); tex[k + 1] = clamp(128 - (h(0, 1) - h(0, -1)) * 900, 0, 255); tex[k + 2] = clamp((h(0, 0) - .55) * 380, 0, 255); tex[k + 3] = clamp(bl[y * m + x] * 255, 0, 255); }
  const z = gzipSync(Buffer.concat([vol, tex]), { level: 9 }); writeFileSync(OUT + 'noise.bin', z); console.log('noise', z.length / 1024 | 0, 'KB');
}
