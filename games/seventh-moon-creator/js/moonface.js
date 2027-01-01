// Seventh Moon: our own shapes of the face, on top of the measured ones. Real people differ less than heroes do.
// Every shape is a soft push of the resting skin, in centimetres, mirrored left and right. k = 1 is the full push.
const G = (p, [x, y, z], [a, b, c]) => Math.exp(-(((p[0] - x) / a) ** 2 + ((p[1] - y) / b) ** 2 + ((p[2] - z) / c) ** 2));
const push = (...L) => p => { const o = [0, 0, 0]; for (const [at, r, d] of L) { const w = G(p, at, r); o[0] += d[0] * w; o[1] += d[1] * w; o[2] += d[2] * w; } return o; };
const EYE = [3.25, 162.3, 11.9], flat = d => { const x = Math.max(0, d - 1.5) / 1.15; return Math.exp(-x * x); }, eye = (sx, sy) => p => { const a = p[0] - EYE[0], b = p[1] - EYE[1], w = flat(Math.hypot(a * .82, b * 1.05)) * (p[2] > 7 ? 1 : Math.max(0, (p[2] - 5) / 2)); return [a * sx * w, b * sy * w, 0]; };
export const SHAPE = {
  lean: push([[5.2, 153.8, 8], [2.6, 3.2, 4.2], [-.62, .05, -.08]], [[4.2, 150.4, 6], [3.4, 2.4, 4.4], [-.35, .35, 0]], [[0, 149.6, 9.6], [3.2, 1.9, 2.8], [0, .65, -.1]]),
  hollow: push([[5.7, 156.5, 9.5], [1.7, 2.1, 2.6], [-.55, 0, -.42]]),
  cheek: push([[6.1, 160.0, 9.5], [1.7, 1.15, 2.2], [.34, .10, .44]]),
  jaw: push([[6.1, 153.1, 3.2], [1.9, 1.8, 2.5], [.48, -.42, .1]], [[4.4, 152, 8.4], [1.8, 1.0, 2.8], [.14, -.22, 0]]),
  chinSlim: push([[2.1, 151.6, 12.4], [1.3, 1.5, 2.0], [-.55, 0, 0]], [[3.9, 152.4, 10], [1.5, 1.5, 2.2], [-.4, .1, 0]]),
  chinLong: push([[0, 151.2, 12.8], [2.8, 1.5, 2.4], [0, -.6, .05]]), chinOut: push([[0, 152, 13.4], [2.2, 1.3, 1.8], [0, 0, .5]]),
  eyeSize: eye(.17, .2), eyeTall: eye(0, .36), eyeApart: push([[3.3, 162.4, 11.6], [1.8, 1.5, 2.4], [.3, 0, 0]]),
  eyeTilt: push([[4.75, 162.25, 11.0], [1.0, .9, 1.4], [0, .34, 0]], [[1.95, 162.2, 11.9], [.7, .7, 1.2], [0, -.10, 0]]),
  browFierce: push([[1.8, 164.1, 12.6], [1.5, .95, 1.6], [-.1, -.36, .08]], [[5.3, 164.9, 10.6], [1.5, 1.1, 1.8], [0, .42, 0]]), browHigh: push([[3.7, 164.6, 12], [2.6, 1.15, 2.4], [0, .42, 0]]), browRidge: push([[2.4, 164.2, 12.7], [2.6, .8, 1.6], [0, -.04, .34]]),
  noseSlim: push([[1.75, 158.7, 13.1], [.75, .9, 1.3], [-.36, 0, 0]], [[1.05, 160.6, 13.6], [.7, 1.7, 1.3], [-.2, 0, 0]], [[.8, 158.9, 15], [.6, .8, .9], [-.14, 0, 0]]), noseBridge: push([[0, 162.0, 13.3], [.95, 1.5, 1.4], [0, 0, .42]], [[0, 160.4, 14.5], [.8, 1.1, 1.3], [0, 0, .18]]), noseTip: push([[0, 158.8, 15], [1.1, .85, 1.3], [0, .32, .05]]), noseLong: push([[0, 158.6, 14.6], [1.9, 1.0, 2], [0, -.32, 0]]),
  lipUpper: push([[.9, 156.25, 14.2], [1.7, .5, 1.5], [0, .15, .30]]), lipLower: push([[.6, 154.85, 14], [1.6, .6, 1.5], [0, -.15, .30]]), mouthWide: push([[2.5, 155.5, 12.9], [1.1, .9, 1.6], [.34, 0, -.04]]), smile: push([[2.65, 155.5, 12.8], [.8, .7, 1.4], [.05, .25, 0]]),
};
export const LABEL = { lean: 'Lean face', hollow: 'Hollow cheeks', cheek: 'Cheekbones', jaw: 'Jaw corners', chinSlim: 'Narrow chin', chinLong: 'Chin length', chinOut: 'Chin forward', eyeSize: 'Eye size', eyeTall: 'Eye opening', eyeApart: 'Eyes apart', eyeTilt: 'Eye tilt', browFierce: 'Brow slant', browHigh: 'Brow height', browRidge: 'Brow ridge', noseSlim: 'Narrow nose', noseBridge: 'Nose bridge', noseTip: 'Nose tip up', noseLong: 'Nose length', lipUpper: 'Upper lip', lipLower: 'Lower lip', mouthWide: 'Mouth width', smile: 'Mouth corners' };
export const LIMIT = {};
export function table(P, n) { // sparse: for every shape the points it moves
  const T = {}; for (const k in SHAPE) { const I = [], D = []; for (let i = 0; i < n; i++) { const x = P[i * 3], s = x < 0 ? -1 : 1, a = Math.abs(x), y = P[i * 3 + 1], z = P[i * 3 + 2]; if (y < 143) continue; const d = SHAPE[k]([a, y, z]), m = s * Math.min(1, a / .55); if (Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]) < .004) continue; I.push(i); D.push(d[0] * m, d[1], d[2]); } T[k] = { i: Uint16Array.from(I), d: Float32Array.from(D) }; } return T;
}
export function apply(T, v, B) { for (const k in v) { const w = v[k], t = T[k]; if (!w || !t) continue; for (let q = 0; q < t.i.length; q++) { const o = t.i[q] * 3; B[o] += w * t.d[q * 3]; B[o + 1] += w * t.d[q * 3 + 1]; B[o + 2] += w * t.d[q * 3 + 2]; } } }
// --- the body, same idea. Cross-sections are drawn towards or away from the axis of a limb or the trunk
const bell = (v, c, r) => Math.exp(-(((v - c) / r) ** 2)), S01 = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const trunk = (x, y) => S01(23, 17.5, x + Math.max(0, y - 118) * .22), arm = (p, out) => { const o = [19.5, 138.5, -2], d = [.727, -.681, .083], v = [p[0] - o[0], p[1] - o[1], p[2] - o[2]], t = v[0] * d[0] + v[1] * d[1] + v[2] * d[2]; out[0] = o[0] + d[0] * t; out[1] = o[1] + d[1] * t; out[2] = o[2] + d[2] * t; return t; };
export const BODY = {
  waist: (p, k) => { const w = k * bell(p[1], 110, 13) * trunk(p[0], p[1]); return [-p[0] * .125 * w, 0, -(p[2] - 1) * .09 * w]; },
  hips: (p, k) => { const w = k * bell(p[1], 88, 10) * trunk(p[0], p[1]); return [p[0] * .10 * w, 0, p[2] < 0 ? p[2] * .12 * w : 0]; },
  bust: (p, k) => { const a = Math.exp(-(((p[0] - 8.0) / 5.0) ** 2 + ((p[1] - 125) / 4.7) ** 2)) * S01(0, 6, p[2]); return [.35 * a * k, -.3 * a * k, 2.5 * a * k]; },
  chest: (p, k) => { const w = k * bell(p[1], 129, 11) * trunk(p[0], p[1]); return [p[0] * .10 * w, 0, p[2] * .07 * w]; },
  legs: (p, k) => { if (p[1] > 86 || p[0] < 1) return [0, 0, 0]; const c = 15.6 - (p[1] - 15) * .075, w = k * S01(86, 70, p[1]) * S01(11, 22, p[1]), z = -4 + (p[1] - 15) * .075; return [(p[0] - c) * .13 * w, 0, (p[2] - z) * .13 * w]; },
  arms: (p, k) => { const c = [0, 0, 0], t = arm(p, c), far = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]); if (t < 1 || far > 10.5 || p[0] < 16) return [0, 0, 0]; const w = k * S01(1, 9, t) * S01(54, 40, t) * S01(10.5, 8, far) * S01(16, 20, p[0]); return [0, 1, 2].map(i => (p[i] - c[i]) * .17 * w); },
  slope: (p, k) => { const w = k * S01(12.6, 24, p[0]) * S01(36, 22, p[0]) * S01(128, 142, p[1]); return [0, -1.5 * w, 0]; },
};
export const BODY_LABEL = { waist: 'Narrow waist', hips: 'Full hips', bust: 'Bust', chest: 'Deep chest', legs: 'Leg thickness', arms: 'Arm thickness', slope: 'Sloping shoulders' };
export function bodyTable(P, n) { const T = {}; for (const k in BODY) { const I = [], D = []; for (let i = 0; i < n; i++) { const s = P[i * 3] < 0 ? -1 : 1, d = BODY[k]([Math.abs(P[i * 3]), P[i * 3 + 1], P[i * 3 + 2]], 1); if (Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]) < .004) continue; I.push(i); D.push(d[0] * s, d[1], d[2]); } T[k] = { i: Uint16Array.from(I), d: Float32Array.from(D) }; } return T; }
