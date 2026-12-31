'use strict';
/* Offline synthesis. Each engine is simulated: cylinders fire in their real order, pulses travel down
   two exhaust pipes and reflect, and the result is captured at several rpm like a studio recording. */
const ENGINES = {
  kestrel: { n: 6, red: 8200, bank: '010101', len: [1.05, 1.12], rough: .1, turbo: .15, name: 'Flat six' },
  morrow: { n: 8, red: 7000, bank: '01101001', len: [1.55, 1.75], rough: .2, turbo: 0, name: 'Cross-plane V8' },
  vulk: { n: 8, red: 6600, bank: '01100101', len: [1.8, 2.05], rough: .26, turbo: .5, name: 'Supercharged V8' },
  sable: { n: 10, red: 9000, bank: '0101010101', len: [.95, .98], rough: .08, turbo: 0, name: 'V10' },
  oni: { n: 6, red: 7800, bank: '010101', len: [1.3, 1.36], rough: .14, turbo: 1, name: 'Twin-turbo V6' },
  zero: { n: 12, red: 9600, bank: '010101010101', len: [.86, .88], rough: .06, turbo: .2, name: 'V12' },
  pip: { n: 4, red: 7600, bank: '0110', len: [1.2, 1.26], rough: .16, turbo: .8, name: 'Turbo four' },
  tarn: { n: 4, red: 7400, bank: '0101', len: [1.15, 1.75], rough: .24, turbo: 1, name: 'Boxer turbo four' },
  lode: { n: 8, red: 7600, bank: '01010101', len: [1.2, 1.24], rough: .1, turbo: .6, name: 'Twin-turbo V8' },
  dray: { n: 8, red: 6400, bank: '01101001', len: [2.1, 2.3], rough: .32, turbo: 0, name: 'Off-road V8' },
  volt: { n: 6, red: 15000, bank: '010101', ev: 1, turbo: .1, name: 'Four electric motors' },
  halo: { n: 6, red: 12500, bank: '010101', len: [.7, .72], rough: .05, turbo: .5, name: 'Hybrid V6' },
};
const Bank = {
  sr: 32000,
  /* one seamless loop at a fixed rpm */
  loop(e, rpm, load, seed) {
    if (e.ev) { /* motor whine: gear mesh and inverter tones, whole cycles so the loop is seamless */ const sr = this.sr, n = Math.round(sr * .8), out = new Float32Array(n), R = rng(seed), base = rpm / 60; let pk = 0, ns = 0; const H = [[2, .5], [3.02, .34], [6, .5], [9.1, .3], [12, .34], [18.2, .16], [24, .1]].map(([m, a]) => [Math.round(base * m * n / sr) / n * TAU, a * (load ? 1 : .55), R() * 6]); for (let i = 0; i < n; i++) { let v = 0; for (const [w, a, p] of H) if (w < 2.6) v += a * Math.sin(w * i + p + .25 * Math.sin(H[0][0] * i)); ns += .2 * ((R() * 2 - 1) - ns); out[i] = Math.tanh(v * (load ? 1.3 : .9)) + ns * .1 * (1 - Math.abs(2 * i / n - 1) ** 8); pk = Math.max(pk, Math.abs(out[i])); } for (let i = 0; i < n; i++) out[i] /= pk; return { d: out, rpm }; }
    const sr = this.sr, cyc = 120 / rpm, k = Math.max(6, Math.round(.75 / cyc)), n = Math.round(k * cyc * sr), P = [new Float32Array(n), new Float32Array(n)], R = rng(seed), out = new Float32Array(n);
    const w = sr * lerp(.0021, .0011, rpm / e.red), cyl = Array.from({ length: e.n }, () => .88 + R() * .24);
    for (let c = 0; c < k; c++) for (let i = 0; i < e.n; i++) { const jit = (R() - .5) * e.rough * .035 * (load ? 1 : 2.2), at = (c + (i + jit) / e.n) / k * n, a = cyl[i] * (1 + (R() - .5) * e.rough * (load ? .9 : 2.4)) * (load ? 1 : .42), p = P[+e.bank[i]], s = Math.floor(at), m = Math.floor(w * 5); for (let j = 0; j < m; j++) { const x = (j - (at - s)) / w; if (x <= 0) continue; const q = ((s + j) % n + n) % n; p[q] += a * (x * Math.exp(1 - x) * (1 - x * .36)) + (load ? a * .16 * (R() * 2 - 1) * Math.exp(-x * .8) : 0); } }
    for (let b = 0; b < 2; b++) { const d = Math.max(8, Math.round(e.len[b] * 2 / 480 * sr)), buf = new Float32Array(d); let l = 0, h = 0, px = 0, i0 = 0; const g = load ? .56 : .66, cut = load ? .52 : .26; for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) { const r = buf[i0]; l += cut * (r - l); const x = P[b][i] - l * g; buf[i0] = x; i0 = (i0 + 1) % d; h = .985 * (h + x - px); px = x; if (pass) out[i] += h * (b ? .92 : 1); } }
    let ns = 0, pk = 0; for (let i = 0; i < n; i++) { ns += .3 * ((R() * 2 - 1) - ns); out[i] = Math.tanh(out[i] * (load ? 1.5 : 1)) + ns * (load ? .07 : .035); pk = Math.max(pk, Math.abs(out[i])); }
    for (let i = 0; i < n; i++) out[i] /= pk; return { d: out, rpm };
  },
  engine(id) { const e = ENGINES[id], pts = [.15, .28, .42, .58, .76, .95]; return { e, loops: pts.map((p, i) => ({ on: this.loop(e, p * e.red, 1, 11 + i), off: this.loop(e, p * e.red, 0, 31 + i) })) }; },
  /* Impacts are built from separate events you can pick out by ear, not one block of noise:
     slam (mass), bang (a panel buckling, ringing in its plate modes), glass, scrape, wobble (a hubcap settling). */
  impact(seed, sec, score) {
    const sr = 32000, n = Math.floor(sr * sec), d = new Float32Array(n), R = rng(seed), T = {
      slam(t, a, f = 62) { const s = t * sr | 0; let l = 0, m = 0; for (let i = 0; i < sr * .35 && s + i < n; i++) { const x = i / sr, w = R() * 2 - 1; l += .035 * (w - l); m += .16 * (w - m); d[s + i] += a * (Math.sin(TAU * (f * x + 34 * (1 - Math.exp(-x * 30)) / 30)) * Math.exp(-x * 13) + l * 3.4 * Math.exp(-x * 16) + m * 1.5 * Math.exp(-x * 60)); } },
      bang(t, a, f, dec = .11, rough = .6) { const s = t * sr | 0, L = Math.min(n - s, sr * dec * 6 | 0), y = new Float32Array(Math.max(0, L)); [1, 1.59, 2.14, 2.3, 2.92, 3.5, 4.06, 5.13, 6.2].forEach((r, k) => { const w = TAU * f * r * (1 + (R() - .5) * .06) / sr, dc = dec / (1 + k * .3), q = Math.exp(-1 / (sr * dc)), c = 2 * q * Math.cos(w), q2 = q * q, m = Math.min(L, sr * dc * 6 | 0), g = 1 / (1 + k * .42), ph = R() * 6; let y1 = Math.sin(ph - w) / q * g, y2 = Math.sin(ph - 2 * w) / q2 * g; for (let i = 0; i < m; i++) { const v = c * y1 - q2 * y2; y2 = y1; y1 = v; y[i] += v; } }); let g = 0; for (let i = 0; i < L; i++) { if (i < sr * .5) g += .09 * ((R() * 2 - 1) - g); d[s + i] += a * .3 * Math.min(1, i / 12) * y[i] * (1 + rough * g * 6 * Math.exp(-i / sr * 9)); } },
      crunch(t, len, a) { const s = t * sr | 0; let e = 0, l = 0, h = 0; for (let i = 0; i < len * sr && s + i < n; i++) { if (R() < 95 / sr) e = .4 + R() * .6; e *= .9962; l += .17 * ((R() * 2 - 1) - l); h += .03 * (l - h); d[s + i] += a * e * (l - h) * 1.9 * (1 - i / (len * sr)); } },
      glass(t, a, m = 55, spread = 1.1) { const s = t * sr | 0; let l = 0; for (let i = 0; i < sr * .13 && s + i < n; i++) { const w = R() * 2 - 1; l += .4 * (w - l); d[s + i] += a * .5 * (w - l) * Math.exp(-i / sr * 32); } for (let k = 0; k < m; k++) { const u = t + .015 + R() ** 2.1 * spread, q = u * sr | 0, f = 2300 + R() * 4700, dc = .02 + R() * .07, g = a * .13 * (.3 + R()) * (1 - (u - t) / (spread * 1.25)), f2 = f * (1.4 + R() * .5); for (let i = 0; i < dc * 5 * sr && q + i < n; i++) { const x = i / sr; d[q + i] += g * Math.min(1, i / 15) * (Math.sin(TAU * f * x) + .5 * Math.sin(TAU * f2 * x)) * Math.exp(-x / dc); } } },
      scrape(t, len, a) { const s = t * sr | 0, M = [[340, 10], [760, 13], [1450, 14], [2300, 12]].map(([f, q]) => { const r = Math.exp(-TAU * f / sr / (2 * q)); return { c: 2 * r * Math.cos(TAU * f / sr), r2: r * r, a: 0, b: 0 }; }); const o = new Float32Array(len * sr | 0); let g = 0, pk = 1e-6; for (let i = 0; i < o.length; i++) { g += .0012 * (R() * 2 - 1 - g); const x = (R() * 2 - 1) * (.6 + Math.abs(g) * 26), u = i / (len * sr); let y = 0; for (const m of M) { const v = x * .06 + m.c * m.a - m.r2 * m.b; m.b = m.a; m.a = v; y += v; } o[i] = y * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** .7 * (1 - u * .5); pk = Math.max(pk, Math.abs(o[i])); } for (let i = 0; i < o.length && s + i < n; i++) d[s + i] += o[i] / pk * a; },
      wobble(t, len, a) { let u = t, gap = .19, g = a; while (u < t + len && gap > .016) { T.bang(u, g, 930 + R() * 60, .05, .1); u += gap; gap *= .84; g *= .93; } },
      chirp(t, a, f = 760) { const s = t * sr | 0; let l = 0, ph = 0; for (let i = 0; i < sr * .13 && s + i < n; i++) { const x = i / sr; l += .05 * ((R() * 2 - 1) - l); ph += TAU * f * (1 - x * 1.6 + l * .5) / sr; d[s + i] += a * (Math.sin(ph) * .5 + Math.sin(ph * 2) * .25 + l * 1.4) * Math.sin(Math.PI * i / (sr * .13)); } },
    };
    score(T, R); let pk = 0; for (const v of d) pk = Math.max(pk, Math.abs(v)); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] / pk * 1.35) / .874 * Math.min(1, (n - i) / 3000); return { d, sr };
  },
  /* continuous textures: rubber squeal, steel on concrete, rain on bodywork */
  tex(kind) {
    const sr = this.sr, n = sr * (kind === 'rain' ? 6 : 2), d = new Float32Array(n + 2400), R = rng(kind.length * 7); if (kind === 'squeal') { let ph = 0, w1 = 0, w2 = 0; for (let i = 0; i < d.length; i++) { w1 += .0025 * ((R() * 2 - 1) - w1); w2 += .1 * ((R() * 2 - 1) - w2); ph += TAU * (820 * (1 + w1 * 2.2)) / sr; const am = .72 + w1 * 6; d[i] = am * (Math.sin(ph) * .5 + Math.sin(ph * 2 + 1) * .3 + Math.sin(ph * 3.02) * .17 + Math.sin(ph * 1.41) * .2) + w2 * 1.1; } }
    if (kind === 'scrape') { const M = [[410, 14], [930, 18], [1730, 22], [2640, 18], [3900, 14]].map(([f, q]) => { const w = TAU * f / sr, r = Math.exp(-w / (2 * q)); return { c: 2 * r * Math.cos(w), r2: r * r, a: 0, b: 0 }; }); let g = 0; for (let i = 0; i < d.length; i++) { if (R() < .012) g = R(); g *= .9992; const x = (R() * 2 - 1) * (.35 + g); let y = x * .5; for (const m of M) { const v = x * .05 + m.c * m.a - m.r2 * m.b; m.b = m.a; m.a = v; y += v; } d[i] = y; } }
    /* rain heard from inside a moving car: a soft, dark wash that swells slowly, with a few muffled drops on the roof */
    if (kind === 'rain') { let a = 0, b = 0, c = 0, sw = 0; for (let i = 0; i < d.length; i++) { const w = R() * 2 - 1; a += .2 * (w - a); b += .2 * (a - b); c += .02 * (w - c); sw += .00012 * ((R() * 2 - 1) - sw); d[i] = (b * 1.1 + c * 1.5) * (1 + clamp(sw * 40, -.3, .3)); } for (let k = 0; k < n / sr * 22; k++) { const s = Math.floor(R() * (d.length - 1400)), f = 190 + R() * 380, g = .025 + R() ** 2 * .06; for (let i = 0; i < 1300; i++) d[s + i] += g * Math.min(1, i / 60) * Math.sin(TAU * f * i / sr) * Math.exp(-i / 260); } }
    const o = new Float32Array(n); let pk = 0; for (let i = 0; i < n; i++) { o[i] = i < 2400 ? d[i] * (i / 2400) + d[n + i] * (1 - i / 2400) : d[i]; pk = Math.max(pk, Math.abs(o[i])); } for (let i = 0; i < n; i++) o[i] /= pk; return { d: o, sr };
  },
  init() {
    /* wreck: slam, panels folding, glass, then the car sliding and a hubcap spinning down */
    this.big = [1, 2].map(k => this.impact(k, 3.4, (T, R) => { T.slam(0, 1.5); T.bang(0, 1.25, 205 + R() * 30, .15); T.crunch(.01, .75, 1.1); [.07, .135, .22, .34, .5].forEach((t, i) => { T.bang(t + R() * .015, .95 - i * .13, 150 + R() * 260, .1 + R() * .06, .8); if (i % 2) T.slam(t, .5 - i * .07, 80); }); T.glass(.09, .85); T.scrape(.72, 1.4, .42); T.bang(.98, .55, 240, .09); T.slam(.98, .5, 76); T.bang(1.5, .4, 330, .08); T.wobble(1.95, 1.3, .55); }));
    this.mid = [3, 4, 5].map(k => this.impact(k, .95, (T, R) => { T.slam(0, 1.1, 78); T.bang(0, 1.1, 230 + R() * 90, .1); T.crunch(.005, .28, .9); T.bang(.06 + R() * .02, .6, 320 + R() * 160, .08); T.bang(.15, .3, 460, .06); }));
    this.tap = [6, 7, 8].map(k => this.impact(k, .32, (T, R) => { T.slam(0, .8, 95); T.bang(0, .6, 190 + R() * 80, .035, .3); T.crunch(0, .07, .5); }));
    this.con = [9, 10].map(k => this.impact(k, 1.5, (T, R) => { T.slam(0, 1.7, 58); T.crunch(0, .5, 1.5); T.bang(.01, .75, 170 + R() * 50, .08); T.bang(.09, .45, 280, .07); T.scrape(.12, .7, .4); for (let i = 0; i < 9; i++) T.slam(.3 + R() * .95, .1 + R() * .14, 150 + R() * 160); }));
    /* the shell hitting the ground while it tumbles */
    this.bounce = [11, 12, 13].map(k => this.impact(k, .9, (T, R) => { T.slam(0, 1.2, 66); T.bang(0, .9, 160 + R() * 120, .12, .7); T.crunch(.01, .22, .8); T.bang(.11, .35, 390 + R() * 200, .07); if (k === 12) T.glass(.04, .35, 18, .5); }));
    /* landing: front axle, then rear, dampers hitting their stops, tyres chirping as they spin back up */
    this.landS = [14, 15].map(k => this.impact(k, .8, (T, R) => { T.slam(0, 1.1, 88); T.bang(.004, .5, 128, .06, .2); T.chirp(.012, .5, 820); T.slam(.085, 1.3, 74); T.bang(.09, .6, 112, .075, .2); T.chirp(.098, .5, 700); for (let i = 0; i < 6; i++) T.bang(.16 + R() * .3, .1 * (1 - i * .1), 420 + R() * 500, .025, .2); }));
    this.squeal = this.tex('squeal'); this.scrapeT = this.tex('scrape'); this.rainT = this.tex('rain');
  },
};

/* ---------- music: every style is data, the sequencer in audio.js plays it ---------- */
const STYLES = {
  faultline: { name: 'Fault drums', bpm: 172, prog: [0, 0, -4, -2, 0, 3, -4, -5], kick: 'x.........x.....', snare: '....x.......x..o', hat: 'o.x.o.x.o.x.o.x.', bass: 'x..x..x.x..x.x..', arp: [0, 7, 12, 15, 19, 15, 12, 7], pad: 1, cut: 1 },
  nightline: { name: 'Night drive', bpm: 112, prog: [0, 0, -4, -4, 3, 3, -2, -2], kick: 'x...x...x...x...', snare: '....X.......X...', hat: '..x...x...x...x.', bass: 'xxxxxxxxxxxxxxxx', arp: [0, 12, 7, 12, 15, 12, 7, 12], pad: 1.5, cut: .7 },
  siege: { name: 'Siege', bpm: 140, prog: [0, 1, 0, 1, 0, -2, 1, 0], kick: 'x..x..x...x..x..', snare: '........X.......', hat: 'xoxoxoxoxoxoxoxo', bass: 'x.xx.x.xx.xx.x.x', arp: [0, 1, 0, 7, 0, 8, 7, 1], pad: .8, cut: 1.5 },
  pulse: { name: 'Pulse', bpm: 128, prog: [0, 0, 3, 3, -4, -4, -2, -2], kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...xo', bass: '..x...x...x..xx.', arp: [0, 3, 7, 10, 12, 10, 7, 3], pad: 1, cut: 1 },
  deep: { name: 'Deep', bpm: 118, prog: [0, 0, -5, -5, -4, -4, -2, -7], kick: 'x.....x...x.....', snare: '....x.......x.o.', hat: '..o...x...o...x.', bass: 'x.....x.x.......', arp: [0, 7, 14, 12, 19, 14, 12, 7], pad: 1.9, cut: .55 },
  clockwork: { name: 'Clockwork', bpm: 120, prog: [0, 0, 1, 1, -4, -4, -5, -5], kick: 'x...x...x...x.x.', snare: '........X......o', hat: 'x.x.x.x.x.x.x.x.', bass: 'x.x..x.xx.x..x.x', arp: [0, 3, 7, 11, 12, 11, 7, 3], pad: .8, cut: 1.1 },
  horizon: { name: 'Horizon', bpm: 150, prog: [0, 0, -4, -4, -7, -7, -2, 1], kick: 'x.....x.x.......', snare: '........X.....o.', hat: 'x.oxx.oxx.oxx.ox', bass: 'xxx.xxx.xxx.xxx.', arp: [0, 12, 19, 24, 19, 12, 7, 12], pad: 2, cut: 1.2 },
  embers: { name: 'Embers', bpm: 88, prog: [0, -4, 3, -2, 0, -4, 5, 3], kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.o.x.o.x.o.x.oo', bass: 'x.....x...x.....', arp: [0, 7, 15, 14, 12, 7, 3, 7], pad: 1.7, cut: .5 },
};
