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
};
const Bank = {
  sr: 32000,
  /* one seamless loop at a fixed rpm */
  loop(e, rpm, load, seed) {
    const sr = this.sr, cyc = 120 / rpm, k = Math.max(6, Math.round(.75 / cyc)), n = Math.round(k * cyc * sr), P = [new Float32Array(n), new Float32Array(n)], R = rng(seed), out = new Float32Array(n);
    const w = sr * lerp(.0021, .0011, rpm / e.red), cyl = Array.from({ length: e.n }, () => .88 + R() * .24);
    for (let c = 0; c < k; c++) for (let i = 0; i < e.n; i++) { const jit = (R() - .5) * e.rough * .035 * (load ? 1 : 2.2), at = (c + (i + jit) / e.n) / k * n, a = cyl[i] * (1 + (R() - .5) * e.rough * (load ? .9 : 2.4)) * (load ? 1 : .42), p = P[+e.bank[i]], s = Math.floor(at), m = Math.floor(w * 5); for (let j = 0; j < m; j++) { const x = (j - (at - s)) / w; if (x <= 0) continue; const q = ((s + j) % n + n) % n; p[q] += a * (x * Math.exp(1 - x) * (1 - x * .36)) + (load ? a * .16 * (R() * 2 - 1) * Math.exp(-x * .8) : 0); } }
    for (let b = 0; b < 2; b++) { const d = Math.max(8, Math.round(e.len[b] * 2 / 480 * sr)), buf = new Float32Array(d); let l = 0, h = 0, px = 0, i0 = 0; const g = load ? .56 : .66, cut = load ? .52 : .26; for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) { const r = buf[i0]; l += cut * (r - l); const x = P[b][i] - l * g; buf[i0] = x; i0 = (i0 + 1) % d; h = .985 * (h + x - px); px = x; if (pass) out[i] += h * (b ? .92 : 1); } }
    let ns = 0, pk = 0; for (let i = 0; i < n; i++) { ns += .3 * ((R() * 2 - 1) - ns); out[i] = Math.tanh(out[i] * (load ? 1.5 : 1)) + ns * (load ? .07 : .035); pk = Math.max(pk, Math.abs(out[i])); }
    for (let i = 0; i < n; i++) out[i] /= pk; return { d: out, rpm };
  },
  engine(id) { const e = ENGINES[id], pts = [.15, .28, .42, .58, .76, .95]; return { e, loops: pts.map((p, i) => ({ on: this.loop(e, p * e.red, 1, 11 + i), off: this.loop(e, p * e.red, 0, 31 + i) })) }; },
  /* car body impact: mass thump, crumpling sheet metal, ringing panels, glass, then debris on tarmac */
  crash(seed, o) {
    const sr = 44100, n = Math.floor(sr * o.t), d = new Float32Array(n), R = rng(seed), grain = (t, len, f, q, a, sharp = 1) => { const s = Math.floor(t * sr), m = Math.floor(len * sr); let y1 = 0, y2 = 0; const w = TAU * f / sr, r = Math.exp(-w / (2 * q)), c = 2 * r * Math.cos(w), g = (1 - r) * a * 2.2; for (let i = 0; i < m && s + i < n; i++) { const env = Math.min(1, i / 30) * Math.exp(-4.5 * i / m * sharp), x = (R() * 2 - 1) * env, y = x * g + c * y1 - r * r * y2; y2 = y1; y1 = y; d[s + i] += y; } }, ring = (t, f, dec, a) => { const s = Math.floor(t * sr), ph = R() * 6; for (let i = 0; i < dec * 6 * sr && s + i < n; i++) d[s + i] += a * Math.sin(ph + TAU * f * i / sr) * Math.exp(-i / sr / dec) * Math.min(1, i / 20); };
    let lp = 0; for (let i = 0; i < sr * .2 && i < n; i++) { const t = i / sr; lp += .06 * ((R() * 2 - 1) - lp); d[i] += o.body * (Math.sin(TAU * (74 * t - 70 * t * t)) * Math.exp(-t * 19) * .9 + lp * 5 * Math.exp(-t * 24)); }
    for (let i = 0; i < o.crunch; i++) { const t = R() ** 2.1 * o.span; grain(t, .012 + R() * .05, 260 + R() ** 1.7 * 2600, 1.6 + R() * 5, o.metal * 5 * (1 - t / o.span * .72) * (.4 + R())); }
    for (const m of [1, 1.47, 2.09, 2.56, 3.39, 4.08, 5.2]) ring(R() * .025, (190 + R() * 60) * m, .035 + .09 * R() / m, o.metal * .13 / Math.sqrt(m)); if (o.glass) { grain(.015, .16, 5200, .8, o.glass * 4); for (let i = 0; i < 46; i++) { const t = .02 + R() ** 1.6 * (o.t * .75); ring(t, 2600 + R() * 6800, .006 + R() * .022, o.glass * .13 * (1 - t / o.t)); } }
    for (let i = 0; i < o.debris; i++) { const t = .22 + R() * (o.t - .45); grain(t, .03 + R() * .04, 380 + R() * 1500, 3 + R() * 6, .55 * (1 - t / o.t)); if (R() < .4) ring(t, 700 + R() * 1600, .02 + R() * .04, .05); }
    let pk = 0; for (const v of d) pk = Math.max(pk, Math.abs(v)); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] / pk * 1.9) * Math.min(1, (n - i) / 2000); return { d, sr };
  },
  /* continuous textures: rubber squeal, steel on concrete, rain on bodywork */
  tex(kind) {
    const sr = this.sr, n = sr * 2, d = new Float32Array(n + 2400), R = rng(kind.length * 7); if (kind === 'squeal') { let ph = 0, w1 = 0, w2 = 0; for (let i = 0; i < d.length; i++) { w1 += .0025 * ((R() * 2 - 1) - w1); w2 += .1 * ((R() * 2 - 1) - w2); ph += TAU * (820 * (1 + w1 * 2.2)) / sr; const am = .72 + w1 * 6; d[i] = am * (Math.sin(ph) * .5 + Math.sin(ph * 2 + 1) * .3 + Math.sin(ph * 3.02) * .17 + Math.sin(ph * 1.41) * .2) + w2 * 1.1; } }
    if (kind === 'scrape') { const M = [[410, 14], [930, 18], [1730, 22], [2640, 18], [3900, 14]].map(([f, q]) => { const w = TAU * f / sr, r = Math.exp(-w / (2 * q)); return { c: 2 * r * Math.cos(w), r2: r * r, a: 0, b: 0 }; }); let g = 0; for (let i = 0; i < d.length; i++) { if (R() < .012) g = R(); g *= .9992; const x = (R() * 2 - 1) * (.35 + g); let y = x * .5; for (const m of M) { const v = x * .05 + m.c * m.a - m.r2 * m.b; m.b = m.a; m.a = v; y += v; } d[i] = y; } }
    if (kind === 'rain') { let l = 0; for (let i = 0; i < d.length; i++) { l += .45 * ((R() * 2 - 1) - l); d[i] = l * .5; } for (let k = 0; k < 520; k++) { const s = Math.floor(R() * (d.length - 500)), f = 900 + R() * 3200, a = .15 + R() ** 3 * .8; for (let i = 0; i < 420; i++) d[s + i] += a * Math.sin(TAU * f * i / sr) * Math.exp(-i / 55); } }
    const o = new Float32Array(n); let pk = 0; for (let i = 0; i < n; i++) { o[i] = i < 2400 ? d[i] * (i / 2400) + d[n + i] * (1 - i / 2400) : d[i]; pk = Math.max(pk, Math.abs(o[i])); } for (let i = 0; i < n; i++) o[i] /= pk; return { d: o, sr };
  },
  init() { this.big = [1, 2, 3].map(s => this.crash(s, { t: 1.9, span: .55, body: 1.5, crunch: 120, metal: 1, glass: 1, debris: 26 })); this.mid = [4, 5].map(s => this.crash(s, { t: .75, span: .2, body: 1.4, crunch: 34, metal: 1, glass: 0, debris: 4 })); this.tap = [6, 7, 8].map(s => this.crash(s, { t: .26, span: .05, body: 1.6, crunch: 7, metal: .7, glass: 0, debris: 0 })); this.con = [9, 10].map(s => this.crash(s, { t: 1.2, span: .3, body: 1.8, crunch: 44, metal: .35, glass: .12, debris: 30 })); this.squeal = this.tex('squeal'); this.scrapeT = this.tex('scrape'); this.rainT = this.tex('rain'); },
};

/* ---------- music: every style is data, the sequencer in audio.js plays it ---------- */
const STYLES = {
  faultline: { name: 'Fault drums', bpm: 172, prog: [0, 0, -4, -2, 0, 3, -4, -5], kick: 'x.........x.....', snare: '....x.......x..o', hat: 'o.x.o.x.o.x.o.x.', bass: 'x..x..x.x..x.x..', arp: [0, 7, 12, 15, 19, 15, 12, 7], pad: 1, cut: 1 },
  nightline: { name: 'Night drive', bpm: 112, prog: [0, 0, -4, -4, 3, 3, -2, -2], kick: 'x...x...x...x...', snare: '....X.......X...', hat: '..x...x...x...x.', bass: 'xxxxxxxxxxxxxxxx', arp: [0, 12, 7, 12, 15, 12, 7, 12], pad: 1.5, cut: .7 },
  siege: { name: 'Siege', bpm: 140, prog: [0, 1, 0, 1, 0, -2, 1, 0], kick: 'x..x..x...x..x..', snare: '........X.......', hat: 'xoxoxoxoxoxoxoxo', bass: 'x.xx.x.xx.xx.x.x', arp: [0, 1, 0, 7, 0, 8, 7, 1], pad: .8, cut: 1.5 },
  pulse: { name: 'Pulse', bpm: 128, prog: [0, 0, 3, 3, -4, -4, -2, -2], kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...xo', bass: '..x...x...x..xx.', arp: [0, 3, 7, 10, 12, 10, 7, 3], pad: 1, cut: 1 },
  embers: { name: 'Embers', bpm: 88, prog: [0, -4, 3, -2, 0, -4, 5, 3], kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.o.x.o.x.o.x.oo', bass: 'x.....x...x.....', arp: [0, 7, 15, 14, 12, 7, 3, 7], pad: 1.7, cut: .5 },
};
