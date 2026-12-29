'use strict';
/* All sound is synthesised at runtime: engine from looped combustion cycles, effects from shaped noise, music from a step sequencer. */
const Snd = {
  c: null, on: false,
  init() {
    /* Phones only unlock audio on touch release, click or key press, so ui.js calls this on every one of those. */
    this.media(); if (this.c && this.on) { if (this.c.state !== 'running') this.c.resume().catch(() => { }); return; }
    if (this.c) { this.c.close?.().catch?.(() => { }); this.c = null; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; let c; try { c = this.c = new AC(); } catch (e) { return; }
    c.resume().catch(() => { });
    const G = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.comp = c.createDynamicsCompressor(); this.comp.threshold.value = -14; this.comp.ratio.value = 5; this.comp.connect(c.destination);
    this.master = G(1, this.comp); this.sfx = G(Save.d.opt.sfx, this.master); this.mus = G(Save.d.opt.music * .55, this.master); this.world = G(1, this.sfx); this.eng = G(0, this.world);
    const sr = c.sampleRate, noise = c.createBuffer(1, sr * 2, sr), nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1; this.noise = noise;
    const ir = c.createBuffer(2, sr * 2.2, sr); for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); } this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = G(.35, this.master); this.rev.connect(rg); this.send = G(.5, this.rev);
    /* engine cycles: eight uneven firing pulses, one bright (on throttle) and one muffled */
    const cyc = bright => { const n = Math.floor(sr * .16), b = c.createBuffer(1, n, sr), d = b.getChannelData(0), R = rng(bright ? 4 : 5), fire = [0, .118, .262, .372, .5, .626, .749, .884]; for (const f of fire) { const a = .75 + R() * .35, st = Math.floor(f * n), f1 = 95 + R() * 25, f2 = 240 + R() * 60; for (let i = 0; i < n; i++) { const t = i / sr, e = Math.exp(-t * (bright ? 46 : 60)); d[(st + i) % n] += a * e * (Math.sin(TAU * f1 * t) + (bright ? .75 : .2) * Math.sin(TAU * f2 * t + 1) + (bright ? .5 * (R() * 2 - 1) * Math.exp(-t * 150) : 0)); } } let m = 0, av = 0; for (const v of d) av += v / n; for (let i = 0; i < n; i++) { d[i] -= av; m = Math.max(m, Math.abs(d[i])); } for (let i = 0; i < n; i++) d[i] /= m; return b; };
    const ws = c.createWaveShaper(), cv = new Float32Array(257); for (let i = 0; i < 257; i++) { const x = i / 128 - 1; cv[i] = Math.tanh(x * 2.6); } ws.curve = cv; this.elp = c.createBiquadFilter(); this.elp.type = 'lowpass'; this.elp.frequency.value = 900; this.elp.Q.value = .8; ws.connect(this.elp); this.elp.connect(this.eng);
    const loop = (buf, g, to, rate = 1) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; const q = G(g, to); s.connect(q); s.start(); return { s, g: q.gain }; };
    this.e1 = loop(cyc(1), 0, ws); this.e2 = loop(cyc(0), 0, ws); this.e3 = loop(cyc(1), 0, ws);
    const nf = (type, f, q, g) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(this.world); const l = loop(noise, 0, b); return { f: b.frequency, g: l.g }; };
    this.wind = nf('bandpass', 600, .5); this.tyre = nf('bandpass', 1500, 5); this.tyre2 = nf('bandpass', 950, 9); this.nos = nf('bandpass', 420, .7); this.scr = nf('highpass', 2600, 1); this.amb = nf('lowpass', 500, .4); this.rum = nf('lowpass', 90, .8);
    this.tb = c.createOscillator(); this.tb.type = 'sine'; this.tbg = G(0, this.world); this.tb.connect(this.tbg); this.tb.start();
    this.on = true; this.nextT = c.currentTime + .1; this.step = 0;
  },
  /* iPhone: play as media, so the ring/silent switch does not mute the game */
  media() {
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { }
    if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform))) return;
    if (!this.tag) { const n = 4000, b = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => { for (let i = 0; i < s.length; i++) b.setUint8(o + i, s.charCodeAt(i)); }; w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); const a = this.tag = document.createElement('audio'); a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); a.loop = true; a.setAttribute('playsinline', ''); }
    if (this.tag.paused) this.tag.play().catch(() => { });
  },
  status() { return !this.c ? 'Sound has not started yet.' : this.c.state === 'running' ? 'Sound is running. If you hear nothing, raise the media volume and check Bluetooth.' : 'Your browser is still blocking sound. Tap Test sound again.'; },
  test() { this.init(); this.vol(); this.pick(); setTimeout(() => this.boost(), 350); setTimeout(() => this.boom(.6), 900); },
  vol() { if (!this.c) return; this.sfx.gain.value = Save.d.opt.sfx; this.mus.gain.value = Save.d.opt.music * .55; },
  set(p, v, k = .05) { p.setTargetAtTime(v, this.c.currentTime, k); },
  /* continuous vehicle sound */
  drive(o) {
    if (!this.on) return; const r = .42 + o.rpm * 2.05; this.set(this.eng.gain, o.on ? .5 : 0, .08); for (const e of [this.e1, this.e2]) this.set(e.s.playbackRate, r, .025); this.set(this.e3.s.playbackRate, r * .5015, .025);
    this.set(this.e1.g, .12 + o.load * .75); this.set(this.e2.g, .5 - o.load * .25); this.set(this.e3.g, .15 + o.load * .3); this.set(this.elp.frequency, 380 + o.rpm * 2100 + o.load * 2300);
    const v = o.on ? o.v : 0; this.set(this.wind.g, v * v * .3); this.set(this.wind.f, 400 + v * 1300); this.set(this.tyre.g, o.slip * .32); this.set(this.tyre.f, 1250 + o.slip * 500 + Math.random() * 90); this.set(this.tyre2.g, o.slip * .3); this.set(this.nos.g, o.nos ? .75 : 0); this.set(this.nos.f, o.nos ? 700 : 300, .3); this.set(this.scr.g, o.scrape * .5, .02); this.set(this.rum.g, o.rumble); this.set(this.amb.g, o.amb);
    this.set(this.tb.frequency, 2200 + o.rpm * 5200, .12); this.set(this.tbg.gain, o.on ? o.load * o.rpm * .028 : 0, .1);
  },
  quiet() { if (this.on) this.drive({ on: 0, rpm: 0, load: 0, v: 0, slip: 0, nos: 0, scrape: 0, rumble: 0, amb: 0 }); },
  burst({ f = 800, f2 = 100, t = .5, g = .6, type = 'lowpass', q = .7, delay = 0, rev = 0 }) { if (!this.on) return; const c = this.c, n = c.currentTime + delay, s = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.noise; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, n); b.frequency.exponentialRampToValueAtTime(Math.max(20, f2), n + t); a.gain.setValueAtTime(g, n); a.gain.exponentialRampToValueAtTime(.001, n + t); s.connect(b); b.connect(a); a.connect(this.world); if (rev) a.connect(this.send); s.start(n, Math.random()); s.stop(n + t + .05); },
  tone({ f = 440, f2, t = .2, g = .2, type = 'sine', delay = 0, to, rev = 0 }) { if (!this.on) return; const c = this.c, n = c.currentTime + delay, o = c.createOscillator(), a = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + t); a.gain.setValueAtTime(.0001, n); a.gain.linearRampToValueAtTime(g, n + .006); a.gain.exponentialRampToValueAtTime(.0008, n + t); o.connect(a); a.connect(to || this.sfx); if (rev) a.connect(this.send); o.start(n); o.stop(n + t + .05); },
  boom(k = 1) { this.burst({ f: 1800, f2: 45, t: 1.7 * k, g: 1.1 * k, rev: 1 }); this.tone({ f: 95, f2: 26, t: 1.3 * k, g: .9 * k }); this.burst({ f: 5000, f2: 900, t: .16, g: .5 * k, type: 'highpass' }); },
  crash() { this.burst({ f: 3200, f2: 160, t: .7, g: 1, rev: 1 }); this.burst({ f: 6200, f2: 2500, t: .55, g: .45, type: 'highpass', delay: .03 }); this.tone({ f: 130, f2: 40, t: .35, g: .8 }); for (let i = 0; i < 5; i++) this.tone({ f: 900 + Math.random() * 2600, t: .1 + Math.random() * .3, g: .06, type: 'triangle', delay: Math.random() * .4 }); },
  thud(k = 1) { this.tone({ f: 120, f2: 42, t: .2, g: .7 * k }); this.burst({ f: 900, f2: 150, t: .16, g: .4 * k }); },
  shift() { this.burst({ f: 1500, f2: 300, t: .09, g: .3 }); this.burst({ f: 260, f2: 90, t: .13, g: .5 }); },
  bov() { this.burst({ f: 5200, f2: 1700, t: .38, g: .16, type: 'bandpass', q: 1.6 }); },
  whoosh() { this.burst({ f: 500, f2: 3200, t: .3, g: .35, type: 'bandpass', q: 1.2 }); },
  boost() { this.tone({ f: 170, f2: 900, t: .4, g: .18, type: 'sawtooth' }); this.burst({ f: 700, f2: 4200, t: .5, g: .4, type: 'bandpass', q: .8 }); },
  pick() { [784, 1175, 1568].forEach((f, i) => this.tone({ f, t: .16, g: .12, type: 'triangle', delay: i * .05 })); },
  ui(k = 0) { this.tone({ f: [520, 760, 240][k], f2: [620, 1140, 170][k], t: .09, g: .09, type: 'triangle' }); if (k === 1) this.burst({ f: 3000, f2: 800, t: .08, g: .08 }); },
  buy() { this.burst({ f: 2200, f2: 700, t: .18, g: .3, type: 'bandpass', q: 3 }); this.burst({ f: 2600, f2: 900, t: .22, g: .3, type: 'bandpass', q: 3, delay: .2 }); this.tone({ f: 660, t: .3, g: .12, type: 'triangle', delay: .35 }); this.tone({ f: 990, t: .5, g: .12, type: 'triangle', delay: .45 }); },
  beep(hi) { this.tone({ f: hi ? 1046 : 523, t: hi ? .8 : .22, g: .24, type: 'square' }); if (hi) this.tone({ f: 1568, t: .7, g: .1 }); },
  thunder() { this.burst({ f: 700, f2: 40, t: 2.8, g: .55, delay: .4 + Math.random(), rev: 1 }); },
  /* ----- music ----- */
  song: { bpm: 100, key: 43, mode: 'menu', heat: 0 },
  play(mode, bpm, key) { this.song.mode = mode; this.song.bpm = bpm; this.song.key = key; },
  kick(t, g = .9) { const c = this.c, o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(43, t + .11); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(a); a.connect(this.mus); o.start(t); o.stop(t + .26); },
  hat(t, g, len = .04, f = 8200) { const c = this.c, s = c.createBufferSource(), b = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.noise; b.type = 'highpass'; b.frequency.value = f; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(b); b.connect(a); a.connect(this.mus); s.start(t, Math.random()); s.stop(t + len + .02); },
  snare(t, g = .5) { this.hat(t, g, .17, 1500); const c = this.c, o = c.createOscillator(), a = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(150, t + .09); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + .13); o.connect(a); a.connect(this.mus); o.start(t); o.stop(t + .15); },
  bass(t, m, len, g, cut) { const c = this.c, f = 440 * 2 ** ((m - 69) / 12), b = c.createBiquadFilter(), a = c.createGain(); b.type = 'lowpass'; b.Q.value = 5; b.frequency.setValueAtTime(cut, t); b.frequency.exponentialRampToValueAtTime(cut * .35 + 60, t + len); a.gain.setValueAtTime(g, t); a.gain.setValueAtTime(g, t + len * .8); a.gain.linearRampToValueAtTime(.0001, t + len); b.connect(a); a.connect(this.mus); for (const d of [-9, 8]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(b); o.start(t); o.stop(t + len + .02); } },
  pad(t, notes, len, g) { const c = this.c, b = c.createBiquadFilter(), a = c.createGain(); b.type = 'lowpass'; b.frequency.setValueAtTime(500, t); b.frequency.linearRampToValueAtTime(1500, t + len * .5); b.frequency.linearRampToValueAtTime(500, t + len); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + len * .3); a.gain.linearRampToValueAtTime(0, t + len); b.connect(a); a.connect(this.mus); a.connect(this.send); for (const m of notes) for (const d of [-7, 7]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 440 * 2 ** ((m - 69) / 12); o.detune.value = d; o.connect(b); o.start(t); o.stop(t + len + .05); } },
  arp(t, m, g) { const c = this.c, o = c.createOscillator(), a = c.createGain(); o.type = 'square'; o.frequency.value = 440 * 2 ** ((m - 69) / 12); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + .13); o.connect(a); a.connect(this.mus); a.connect(this.send); o.start(t); o.stop(t + .15); },
  tick() {
    if (!this.on || this.c.state !== 'running') return; const c = this.c, S = this.song; if (this.nextT < c.currentTime - .3) this.nextT = c.currentTime + .05;
    while (this.nextT < c.currentTime + .14) {
      const t = this.nextT, d = 60 / S.bpm / 4, i = this.step, q = i % 16, bar = Math.floor(i / 16), k = S.key, root = k + [0, 0, -4, -2, 0, 3, -4, -5][bar % 8], race = S.mode === 'race', h = S.heat;
      if (S.mode !== 'off') {
        if (race) { if (q === 0 || q === 10 || (h > .6 && q === 7)) this.kick(t); if (q === 4 || q === 12) this.snare(t); if (q === 15 && bar % 2) this.snare(t, .2); this.hat(t, q % 4 === 2 ? .16 : .07); if (h > .5) this.hat(t + d / 2, .04);
          const pat = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0][q]; if (pat) this.bass(t, root - 12, d * 1.8, .3, 260 + h * 1500 + 260 * Math.sin(i * .19)); if (q === 0 && bar % 2 === 0) this.pad(t, [root + 12, root + 15, root + 19], d * 32, .045); if (h > .35) this.arp(t, root + 24 + [0, 7, 12, 15, 19, 15, 12, 7][(i * 3) % 8], .03 + h * .035); }
        else { if (q % 4 === 0) this.kick(t, .6); if (q === 4 || q === 12) this.snare(t, .22); if (q % 4 === 2) this.hat(t, .1, .07); if (q % 4 !== 0) this.bass(t, root - 12, d * .85, .2, 330 + 200 * Math.sin(i * .05)); if (q === 0 && bar % 2 === 0) this.pad(t, [root + 12, root + 15, root + 19, root + 22], d * 32, .05); if (bar % 4 > 1 && [0, 3, 6, 10, 12].includes(q)) this.arp(t, root + 24 + [0, 3, 7, 10, 12][i % 5], .045); }
      }
      this.nextT += d; this.step++;
    }
  },
};
