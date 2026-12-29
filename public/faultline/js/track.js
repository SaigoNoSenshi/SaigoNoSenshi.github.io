'use strict';
/* Track language: each event is a chain of segments. The road is a 3D ribbon with its own
   position, forward (T), right (R) and up (U) at every station, so loops and wall rides are ordinary road. */
const DS = 3.5, GRAV = 24;

class Path {
  constructor() { this.segs = []; this.obs = []; this.ev = []; this.s = 0; this.w = 9; this.wall = 1; this.mag = 0; this.tun = 0; this.k = 1; this.r0 = 0; }
  seg(L, o = {}) { this.segs.push({ L, yaw: 0, pf: null, rf: null, shift: 0, gap: 0, w0: this.w, w1: o.w ?? this.w, wall: this.wall, mag: this.mag, tun: this.tun, flat: 0, r0: this.r0, ...o }); this.w = o.w ?? this.w; this.s += L; return this; }
  set(o) { Object.assign(this, o); return this; }
  get sg() { return Math.cos(this.r0) < 0 ? -1 : 1; }
  st(L, o) { return this.seg(L, o); }
  turn(deg, L, bank = Math.abs(deg) * .22, o = {}) { L *= this.k; const b = clamp(bank, 0, 85) * Math.sign(deg) * this.sg * Math.PI / 180; return this.seg(L, { yaw: deg * Math.PI / 180, rf: t => b * Math.min(smooth(t * 3.4), smooth((1 - t) * 3.4)), ...o }); }
  climb(h, L, o = {}) { const A = 2 * h / L; return this.seg(L, { pf: t => A * Math.sin(Math.PI * t) ** 2, ...o }); }
  crest(h, L, o = {}) { const A = Math.PI * h / L * this.sg; return this.seg(L, { pf: t => A * Math.sin(TAU * t), ...o }); }
  jump(gap, p = .2, land = .22, o = {}) { const w = this.wall; p *= this.sg; land *= this.sg; this.seg(56, { pf: t => p * smooth(t), wall: 1 }); this.ev.push({ type: 'gap', s: this.s, len: gap, ...o }); this.seg(gap, { gap: 1, pf: t => lerp(p, -land, t) }); return this.seg(80, { pf: t => -land * (1 - smooth(t)), wall: w }); }
  loop(r = 42, dir = 1, o = {}) { const m = this.mag; this.mag = 1; const q = this.sg; this.seg(TAU * r * 1.12, { pf: t => q * TAU * (t < .12 ? t * t / .24 : t > .88 ? .88 - (1 - t) * (1 - t) / .24 : t - .06) / .88, shift: dir * 27, flat: 1, wall: 1, ...o }); this.mag = m; return this; }
  cork(L = 260, turns = 1, o = {}) { const m = this.mag; this.mag = 1; this.seg(L, { rf: t => TAU * turns * smooth(t), wall: 1, ...o }); this.r0 += TAU * turns; this.mag = m; return this; }
  wallride(deg, L, o = {}) { const m = this.mag; this.mag = 1; this.turn(deg, L, 78, { wall: 1, ...o }); this.mag = m; return this; }
  ob(type, ds, x = 0, o = {}) { this.obs.push({ type, s: this.s + ds, x, ...o }); return this; }
  event(type, ds = 0, o = {}) { this.ev.push({ type, s: this.s + ds, ...o }); return this; }
}

class Track {
  constructor(def) {
    this.def = def; const b = new Path(); b.k = [1, .93, .89, .87, .93][def.diff - 1]; def.path(b); b.st(260); this.obs = b.obs; this.ev = b.ev; this.segs = b.segs;
    const n = Math.floor(b.s / DS), F = k => new Float32Array(n * k); this.n = n; this.len = (n - 1) * DS; this.finish = this.len - 230;
    Object.assign(this, { P: F(3), T: F(3), R: F(3), U: F(3), kR: F(1), kU: F(1), hw: F(1), gy: F(1), gap: new Uint8Array(n), wall: new Uint8Array(n), mag: new Uint8Array(n), tun: new Uint8Array(n) });
    const pos = new V3(0, def.y0 || 0, 0), T = new V3(), R0 = new V3(), U0 = new V3(), R = new V3(), U = new V3(); let yaw = 0, si = 0, sAcc = 0, g0 = pos.y;
    for (let i = 0; i < n; i++) {
      const s = i * DS; while (si < b.segs.length - 1 && s >= sAcc + b.segs[si].L) { sAcc += b.segs[si].L; si++; g0 = pos.y; }
      const g = b.segs[si], t = clamp((s - sAcc) / g.L), p = g.pf ? g.pf(t) : 0, r = g.r0 + (g.rf ? g.rf(t) : 0);
      T.set(Math.sin(yaw) * Math.cos(p), Math.sin(p), -Math.cos(yaw) * Math.cos(p)); R0.set(Math.cos(yaw), 0, Math.sin(yaw)); U0.crossVectors(R0, T);
      R.copy(R0).multiplyScalar(Math.cos(r)).addScaledVector(U0, -Math.sin(r)); U.copy(U0).multiplyScalar(Math.cos(r)).addScaledVector(R0, Math.sin(r));
      this.P.set([pos.x, pos.y, pos.z], i * 3); this.T.set([T.x, T.y, T.z], i * 3); this.R.set([R.x, R.y, R.z], i * 3); this.U.set([U.x, U.y, U.z], i * 3);
      this.hw[i] = lerp(g.w0, g.w1, smooth(t)); this.gap[i] = g.gap; this.wall[i] = g.wall; this.mag[i] = g.mag; this.tun[i] = g.tun; this.gy[i] = g.flat ? g0 : pos.y;
      const prof = Math.min(1, t / .25, (1 - t) / .25) / .75; yaw += g.yaw * Math.max(0, prof) * DS / g.L;
      pos.addScaledVector(T, DS).addScaledVector(R0, g.shift * DS / g.L * (30 * t * t * (1 - t) * (1 - t)));
    }
    /* recompute forward from positions, then curvature */
    const a = new V3(), c = new V3();
    for (let i = 0; i < n; i++) { const j = Math.max(0, i - 1), k = Math.min(n - 1, i + 1); T.fromArray(this.P, k * 3).sub(a.fromArray(this.P, j * 3)).normalize(); U.fromArray(this.U, i * 3); R.crossVectors(T, U).normalize(); U.crossVectors(R, T).normalize(); T.toArray(this.T, i * 3); R.toArray(this.R, i * 3); U.toArray(this.U, i * 3); }
    for (let i = 0; i < n; i++) { const j = Math.max(0, i - 2), k = Math.min(n - 1, i + 2); c.fromArray(this.T, k * 3).sub(a.fromArray(this.T, j * 3)).multiplyScalar(1 / ((k - j) * DS)); this.kR[i] = c.dot(R.fromArray(this.R, i * 3)); this.kU[i] = c.dot(U.fromArray(this.U, i * 3)); }
    for (const o of this.obs) { o.i = Math.min(n - 1, Math.round(o.s / DS)); o.x *= this.hw[o.i]; }
    let sm = Float32Array.from(this.gy); /* smoothed ground reference height */
    for (let pass = 0; pass < 2; pass++) { const pre = new Float64Array(n + 1); for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + sm[i]; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 40), b = Math.min(n, i + 41); sm[i] = (pre[b] - pre[a]) / (b - a); } }
    this.gs = sm;
    this.cells = new Map(); for (let i = 0; i < n; i++) { const k = (Math.floor(this.P[i * 3] / 60)) + ',' + (Math.floor(this.P[i * 3 + 2] / 60)); let l = this.cells.get(k); if (!l) this.cells.set(k, l = []); l.push(i); }
    this.box = [1e9, -1e9, 1e9, -1e9]; for (let i = 0; i < n; i++) { const x = this.P[i * 3], z = this.P[i * 3 + 2]; this.box = [Math.min(this.box[0], x), Math.max(this.box[1], x), Math.min(this.box[2], z), Math.max(this.box[3], z)]; }
  }
  frame() { return { P: new V3(), T: new V3(), R: new V3(), U: new V3(), kR: 0, kU: 0, hw: 9, gap: 0, wall: 1, mag: 0, tun: 0, i: 0, gU: 1, gR: 0, gT: 0 }; }
  at(s, o) {
    const f = clamp(s / DS, 0, this.n - 1.001), i = Math.floor(f), t = f - i, a = i * 3, b = a + 3, L = (A, v) => v.set(A[a] + (A[b] - A[a]) * t, A[a + 1] + (A[b + 1] - A[a + 1]) * t, A[a + 2] + (A[b + 2] - A[a + 2]) * t);
    L(this.P, o.P); L(this.T, o.T).normalize(); L(this.R, o.R).normalize(); L(this.U, o.U).normalize(); if (s < 0) o.P.addScaledVector(o.T, s);
    o.kR = lerp(this.kR[i], this.kR[i + 1], t); o.kU = lerp(this.kU[i], this.kU[i + 1], t); o.hw = lerp(this.hw[i], this.hw[i + 1], t); o.gap = this.gap[i]; o.wall = this.wall[i]; o.mag = this.mag[i]; o.tun = this.tun[i]; o.i = i; const fl = this.def.law === 'flip'; o.gU = fl ? 1 : o.U.y; o.gR = fl ? 0 : o.R.y; o.gT = fl ? 0 : o.T.y; return o;
  }
  /* horizontal distance from a point to the nearest road station, within ~120 m */
  dist(x, z) { let d = 1e9; const cx = Math.floor(x / 60), cz = Math.floor(z / 60); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const l = this.cells.get((cx + i) + ',' + (cz + j)); if (l) for (const k of l) { const e = Math.hypot(this.P[k * 3] - x, this.P[k * 3 + 2] - z); if (e < d) d = e; } } return d; }
}

/* ---------- the five events ---------- */
const TRACKS = [
  {
    id: 'meridian', name: 'Meridian Falls', place: 'Coastal city, dusk, heavy rain', hook: 'A tower comes down across the expressway. You are under it.', diff: 1, purse: 5200, y0: 24, seed: 11, par: [90, 80, 70],
    type: 'city', sky: { top: '#2b3550', mid: '#b4694c', low: '#ffb066', sun: '#ffc27a', dir: [-.45, .1, -1], cloud: '#5b4a55', cover: .62 }, fog: ['#8e6157', .0017, .55], light: ['#ffb77d', 1.9, '#5f6f9a', .75], road: { base: '#3b3d42', tint: '#2c2e35', wet: 1, rough: .7, cracks: 1 }, accent: '#ffb020', wall: '#77756f', sea: -6, weather: 'rain', song: 'nightline', key: 45,
    path(b) {
      b.set({ w: 10 }).st(330).ob('boost', -70, 0).turn(38, 300).ob('nitro', -120, .4).st(140).ob('block', -40, -.5).turn(-52, 340).ob('truck', -60, .5).st(160).ob('boost', -90, -.4);
      b.crest(9, 260).event('tower', 210).st(320).ob('nitro', -60, 0).turn(-46, 260, 16).ob('block', -40, .45).st(100).jump(62, .17, .2, { hero: 1 }).st(120).ob('nitro', -20, .3);
      b.set({ tun: 1 }).turn(34, 320, 9).ob('truck', -120, -.5).st(170).ob('block', -130, .5).ob('block', -40, -.45).turn(-40, 280, 10).set({ tun: 0 }).st(130).ob('boost', -60, 0);
      b.loop(40, 1).st(170).ob('nitro', -40, -.3).turn(62, 340, 26).ob('truck', -50, .45).crest(10, 230).ob('crusher', 60, -.5, { ph: 0 }).st(150).ob('crusher', 20, .5, { ph: 1.5 });
      b.turn(-70, 380, 30).ob('boost', -40, .4).st(120).jump(84, .2, .22, { hero: 1 }).st(140).ob('laser', -20, 0).turn(35, 240).ob('nitro', -60, 0).st(120).ob('truck', 0, 0).turn(-30, 240).st(300).ob('boost', -200, 0);
    }
  },
  {
    id: 'saltline', name: 'Saltline', place: 'Red canyon, noon, dust front', hook: 'Jump a moving freight train. Then drive through the tornado.', diff: 2, purse: 7800, y0: 60, seed: 23, par: [100, 88, 80],
    type: 'canyon', sky: { top: '#3f7fae', mid: '#d9b48c', low: '#f3d9b0', sun: '#fff1d2', dir: [.6, .62, -.5], cloud: '#f2dcc0', cover: .28 }, fog: ['#dcb48a', .00125, .7], light: ['#fff0d6', 2.5, '#c98d63', .85], road: { base: '#7d6552', tint: '#8f6f56', rough: .95, cracks: 1, paint: [.95, .92, .84] }, accent: '#1fd0c2', wall: '#a7532f', sea: null, weather: 'dust', song: 'pulse', key: 38,
    path(b) {
      b.set({ w: 10 }).st(330).ob('boost', -90, .3).turn(-44, 300).st(110).ob('roller', -30, 0).crest(13, 280).ob('nitro', -60, 0).turn(58, 330, 18).ob('block', -60, -.4).st(130);
      b.jump(92, .2, .24, { hero: 1, train: 1 }).st(130).ob('nitro', -20, 0).turn(-66, 380, 24).ob('roller', -60, 0).set({ wall: 0 }).turn(40, 240, 9).ob('boost', -40, 0).turn(-38, 230, 9).set({ wall: 1 }).st(150).ob('hammer', -40, 0);
      b.event('tornado', 200).st(420).ob('nitro', -30, 0).turn(50, 280, 15).climb(24, 260).ob('block', -60, .4).ob('block', -60, -.75).wallride(95, 360).ob('nitro', -150, .2).st(120).crest(15, 260).ob('roller', -20, 0, { ph: 1 });
      b.set({ wall: 0, w: 8 }).turn(-48, 260, 12).ob('boost', -30, 0).st(120).set({ wall: 1, w: 9 }).jump(70, .18, .2).ob('boost', -40, 0).jump(112, .22, .24, { hero: 1 }).st(130).ob('hammer', -30, 0).ob('hammer', 20, 0, { ph: 1.6 });
      b.turn(64, 340, 22).ob('truck', -40, -.4).loop(44, -1).st(160).ob('nitro', -20, 0).climb(-30, 300).turn(-36, 260).st(320).ob('boost', -220, 0);
    }
  },
  {
    id: 'whiteout', name: 'Whiteout', place: 'Alpine glacier, blue hour, blizzard', hook: 'The mountain lets go behind you. Lift off the throttle and it wins.', diff: 3, purse: 10500, y0: 190, seed: 37, par: [96, 84, 75],
    type: 'ice', sky: { top: '#24496b', mid: '#86b3c9', low: '#e7d9d6', sun: '#ffe2cf', dir: [.5, .17, -1], cloud: '#b9cfdb', cover: .6 }, fog: ['#a9c6d4', .0021, .6], light: ['#ffe6d6', 1.7, '#7fb2d6', 1.05], road: { base: '#6d7f8c', tint: '#b9cbd6', rough: .5, wet: .6, cracks: 0, paint: [.85, .25, .16] }, accent: '#ff4a2e', wall: '#5e87a0', sea: null, weather: 'snow', song: 'faultline', key: 41,
    path(b) {
      b.set({ w: 9.5 }).st(320).ob('boost', -90, 0).turn(48, 290).ob('ice', -120, 0, { len: 60 }).climb(-16, 240).ob('nitro', -40, .4).turn(-62, 330, 17).ob('block', -50, -.4).ob('ice', -20, 0, { len: 70 }).st(150).ob('hammer', -10, 0);
      b.cork(280, 1).st(130).ob('nitro', -30, 0).event('avalanche', 0, { len: 1500 }).climb(-34, 340).ob('block', -80, .45).turn(42, 280).ob('ice', -100, 0, { len: 80 }).ob('boost', -10, -.3).crest(12, 230).turn(-50, 300).ob('block', -60, .35).ob('nitro', 0, 0).st(130).ob('block', -10, -.5).turn(36, 240).ob('boost', -40, .3);
      b.jump(102, .2, .26, { hero: 1 }).st(150).ob('nitro', -30, 0).set({ wall: 0 }).turn(54, 300, 12).ob('ice', -90, 0, { len: 50 }).st(80).turn(-54, 300, 12).set({ wall: 1 }).ob('boost', -20, 0).st(120).ob('hammer', -40, 0).ob('hammer', 10, 0, { ph: 1.2 });
      b.wallride(-110, 400).ob('nitro', -200, 0).st(130).climb(-26, 280).ob('roller', -40, 0).turn(60, 320, 18).set({ tun: 1 }).st(120).ob('ice', -100, 0, { len: 90 }).turn(-44, 280, 9).ob('laser', -10, 0).st(100).set({ tun: 0 }).jump(88, .2, .22);
      b.loop(42, 1).st(140).ob('boost', -40, 0).turn(-34, 230).st(320).ob('nitro', -240, 0);
    }
  },
  {
    id: 'caldera', name: 'Caldera', place: 'Active volcano, night, ash fall', hook: 'The summit erupts and every bomb it throws lands on your line.', diff: 4, purse: 14500, y0: 70, seed: 53, par: [94, 82, 72],
    type: 'lava', sky: { top: '#0e0d14', mid: '#2c1a1e', low: '#8f3a1c', sun: '#ff7a34', dir: [.1, .09, -1], cloud: '#2b2224', cover: .78 }, fog: ['#33211f', .0017, .7], light: ['#ffb08a', 1.3, '#6a4a48', .9], road: { base: '#39322f', tint: '#241f1f', rough: .8, cracks: 1, paint: [.95, .72, .2] }, accent: '#ff6a1a', wall: '#4a3a36', sea: 0, weather: 'ash', song: 'siege', key: 40,
    path(b) {
      b.set({ w: 9.5 }).st(320).ob('boost', -80, 0).turn(-50, 300).ob('geyser', -60, .45).st(120).ob('geyser', -30, -.45, { ph: 1.4 }).turn(66, 340, 22).ob('nitro', -40, 0).crest(14, 250).ob('block', -40, .3);
      b.event('erupt', 0).event('meteors', 40, { len: 1500, gap: 105 }).st(260).turn(-40, 270).ob('nitro', -60, .4).jump(96, .21, .24, { hero: 1 }).st(130).turn(52, 300, 16).ob('boost', -40, 0).st(200).ob('geyser', -80, 0).turn(-60, 320, 20).ob('nitro', -40, -.4);
      b.set({ wall: 0, w: 8 }).st(150).ob('hammer', -50, 0).turn(38, 220, 10).ob('geyser', -40, .5).turn(-38, 220, 10).set({ wall: 1, w: 9 }).ob('boost', -10, 0).loop(46, -1).st(130).ob('crusher', -50, .5).ob('crusher', -10, -.5, { ph: 1.4 }).cork(300, -1).st(120).ob('nitro', -40, 0);
      b.jump(80, .19, .2).ob('boost', -30, 0).jump(118, .23, .25, { hero: 1 }).st(120).event('collapse', 0, { len: 900 }).turn(46, 280, 14).ob('block', -40, -.4).climb(22, 240).turn(-58, 310, 18).ob('boost', -40, 0).st(120).ob('sweeper', -10, 0);
      b.wallride(120, 420).ob('nitro', -220, 0).st(150).ob('laser', -60, 0).ob('laser', 0, 0, { ph: 1.1 }).turn(-36, 240).ob('roller', -40, 0).st(320).ob('boost', -240, 0);
    }
  },
  {
    id: 'zeromercy', name: 'Zero Mercy', place: 'Orbital elevator, above the cloud deck', hook: 'No ground. No walls. A space station is falling on you.', diff: 5, purse: 24000, y0: 420, seed: 71, par: [115, 96, 80],
    type: 'sky', sky: { top: '#0b1f3f', mid: '#3f78a8', low: '#ffd9b0', sun: '#fff0d8', dir: [-.7, .3, -.8], cloud: '#ffe9d6', cover: .3 }, fog: ['#c9d3dc', .0009, .35], light: ['#fff1de', 2.5, '#86a9d6', 1], road: { base: '#c9ccd0', tint: '#aeb4bb', rough: .45, cracks: 0, paint: [.9, .2, .1] }, accent: '#ff2f3f', wall: '#e9e6df', sea: 250, weather: 'none', song: 'faultline', key: 43,
    path(b) {
      b.set({ w: 9 }).st(320).ob('boost', -80, 0).cork(260, 1).st(110).ob('nitro', -30, 0).set({ wall: 0 }).turn(46, 270, 14).ob('sweeper', -20, 0).turn(-46, 270, 14).ob('boost', -40, 0).set({ wall: 1 }).st(80);
      b.loop(44, 1).st(110).ob('laser', -30, 0).loop(48, 1).st(130).ob('nitro', -40, 0).jump(120, .22, .25, { hero: 1 }).st(110).event('station', 0).event('collapse', 160, { len: 1300 }).turn(-54, 300, 20).ob('boost', -20, 0).set({ wall: 0, w: 7.5 }).turn(40, 230, 13).ob('nitro', -20, 0);
      b.st(100).ob('hammer', -20, 0).turn(-62, 320, 24).ob('boost', -30, 0).set({ wall: 1, w: 9 }).wallride(130, 430).ob('nitro', -200, .2).st(110).cork(320, -1.0).st(100).ob('crusher', -40, -.5).ob('crusher', 0, .5, { ph: 1.5 }).ob('nitro', 40, 0).st(80);
      b.jump(76, .19, .2).ob('boost', -36, 0).jump(98, .21, .23).ob('boost', -36, 0).jump(136, .24, .27, { hero: 1 }).st(120).ob('nitro', -20, 0).set({ wall: 0, w: 8.5 }).turn(58, 350, 22).ob('sweeper', 20, 0).st(110).turn(-58, 350, 22).ob('laser', 0, 0).set({ wall: 1, w: 9 });
      b.st(110).ob('hammer', -40, 0).ob('hammer', 0, 0, { ph: 1.5 }).ob('boost', 40, 0).st(70).cork(420, 2).st(120).ob('nitro', -40, 0).loop(52, -1).st(120).turn(40, 240, 14).st(320).ob('boost', -240, 0);
    }
  },
];
