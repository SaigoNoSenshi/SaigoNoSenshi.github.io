// Valley centre lines. Shared by the terrain baker and the game, so both agree on where it is safe to fly.
export const L = 30720, NX = 256, NS = 3072, CELL = 10;
const T = Math.PI * 2 / L;
// each term: amplitude (m), waves per map, phase
export const PATHS = {
  kettle:  { w: 290, wv: .28, c: [[210, 3, 0], [130, 7, 1.3], [40, 13, 4]] },
  salt:    { w: 430, wv: .2,  c: [[190, 2, 1], [120, 6, .4], [30, 15, 2]] },
  redline: { w: 165, wv: .3,  c: [[230, 3, 2], [150, 8, .7], [45, 17, 1]] },
  rime:    { w: 300, wv: .25, c: [[170, 2, .3], [150, 7, 2.2], [35, 12, 5]] },
  cinder:  { w: 270, wv: .3,  c: [[220, 3, 3], [120, 9, 1.1], [30, 16, 3]] },
  eye:     { w: 380, wv: .3,  c: [[180, 2, 4], [140, 5, .2], [50, 11, 1.4]] },
};
export function centre(p, s) { let v = 0; for (const [a, k, f] of p.c) v += a * Math.sin(T * k * s + f); return v; }
export function slope(p, s) { let v = 0; for (const [a, k, f] of p.c) v += a * T * k * Math.cos(T * k * s + f); return v; }
export function half(p, s) { return p.w * (1 + p.wv * Math.sin(T * 5 * s + 1.7) * Math.cos(T * 11 * s)); }
