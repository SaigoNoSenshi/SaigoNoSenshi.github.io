'use strict';
/* Live weather: three phases per race, blended by distance. It changes grip, heat, wind and visibility, not just the view. */
const WX = {
  city: [{ n: 'Clearing', w: .22, p: 'rain', d: .12, fog: .7, cov: .42, li: 1.12 }, { n: 'Drizzle', w: .5, p: 'rain', d: .45, fog: 1, cov: .6, li: 1 }, { n: 'Downpour', w: .92, p: 'rain', d: 1, fog: 1.6, cov: .85, li: .74, wind: .5 }, { n: 'Thunderstorm', w: 1, p: 'rain', d: 1, fog: 1.45, cov: .95, li: .6, wind: 1, bolt: 1 }],
  canyon: [{ n: 'Clear heat', w: 0, p: 'dust', d: .15, fog: .75, cov: .2, li: 1.05 }, { n: 'Dust haze', w: .12, p: 'dust', d: .6, fog: 1.7, cov: .4, li: .85, wind: .6 }, { n: 'Sandstorm', w: .3, p: 'dust', d: 1, fog: 3.1, cov: .8, li: .62, wind: 1.3 }, { n: 'Flash rain', w: .85, p: 'rain', d: .8, fog: 1.7, cov: .85, li: .6, wind: .5, bolt: 1 }],
  ice: [{ n: 'Cold and clear', w: .15, p: 'snow', d: .15, fog: .6, cov: .35, li: 1.1 }, { n: 'Snowfall', w: .45, p: 'snow', d: .7, fog: 1.1, cov: .65, li: .95 }, { n: 'Blizzard', w: .75, p: 'snow', d: 1, fog: 2.3, cov: .95, li: .75, wind: 1.3 }, { n: 'Freezing rain', w: 1, p: 'rain', d: .7, fog: 1.4, cov: .85, li: .75, wind: .3 }],
  lava: [{ n: 'Thin ash', w: .05, p: 'ash', d: .4, fog: .85, cov: .65, li: 1.05 }, { n: 'Heavy ash', w: .3, p: 'ash', d: 1, fog: 1.8, cov: .9, li: .8, wind: .4 }, { n: 'Ember storm', w: .1, p: 'ember', d: 1, fog: 1.2, cov: .8, li: 1, wind: 1.1, bolt: 1 }, { n: 'Black rain', w: .9, p: 'rain', d: .85, fog: 1.6, cov: .95, li: .65, bolt: 1 }],
  sky: [{ n: 'Clear', w: 0, p: 'snow', d: 0, fog: 1, cov: .28, li: 1 }, { n: 'Ice crystals', w: .5, p: 'snow', d: .7, fog: 1.6, cov: .5, li: .92, wind: .4 }, { n: 'Jet stream', w: .1, p: 'snow', d: .3, fog: 1.2, cov: .55, li: 1, wind: 1.7 }, { n: 'Electric storm', w: .8, p: 'rain', d: .8, fog: 2.2, cov: .9, li: .62, wind: .8, bolt: 1 }],
};
const TYRES = { slick: { n: 'Slick', dry: 1.08, wet: .66, t: 'Fastest on dry road, dangerous in rain' }, all: { n: 'All-weather', dry: 1, wet: .87, t: 'Safe in anything' }, rain: { n: 'Rain', dry: .91, wet: 1.03, t: 'Best once the road is soaked' } };
const compoundMu = (k, w, v) => { const c = TYRES[k] || TYRES.all, aq = k === 'slick' ? clamp((w - .6) * 2.5) * clamp((v - 70) / 50) * .16 : 0; return lerp(c.dry, c.wet, smooth(w)) * (1 - aq); };
function makeForecast(type, seed, storm) { const L = WX[type], R = rng(seed), a = R() * 4 | 0; let b = R() * 4 | 0, c = R() * 4 | 0; if (b === a) b = (a + 1 + (R() * 3 | 0)) % 4; if (c === b) c = (b + 1 + (R() * 3 | 0)) % 4; return storm ? [L[2], L[3], L[2]] : [L[a], L[b], L[c]]; }
const Forecast = { k: {}, get(def, mode) { const fixed = mode === 'time', id = def.id + (fixed ? 't' : ''); return this.k[id] || (this.k[id] = makeForecast(def.type, fixed ? def.seed : Math.random() * 1e9 | 0)); }, roll(def) { delete this.k[def.id]; } };

class LiveWeather {
  constructor(g, fc) {
    this.g = g; this.fc = fc; const L = g.track.finish; this.b = [L * .36, L * .68]; this.c = { ...fc[0] }; for (const k of ['wind']) this.c[k] = this.c[k] || 0; this.gust = 0; this.seen = 0; const W = g.world; this.base = { fog: W.def.fog[1], sun: W.sun.intensity, hemi: W.hemi.intensity }; this.p = {}; if (g.q.weather) for (const f of fc) if (!this.p[f.p]) { const w = this.p[f.p] = new Weather(f.p, g.q.weather); w.k0 = 0; g.scene.add(w.mesh); } this.bolt = 0;
  }
  update(dt, cam, cv, dimAll) {
    const g = this.g, s = Math.max(0, g.p.s), F = this.fc, span = 420; const a = smooth((s - this.b[0] + span / 2) / span), b = smooth((s - this.b[1] + span / 2) / span), mix = k => lerp(lerp(F[0][k] || 0, F[1][k] || 0, a), F[2][k] || 0, b), c = this.c; for (const k of ['w', 'd', 'fog', 'cov', 'li', 'wind', 'bolt']) c[k] = mix(k); const ph = b > .5 ? 2 : a > .5 ? 1 : 0; c.n = F[ph].n; if (ph !== this.seen && g.phase === 'race') { this.seen = ph; g.say(F[ph].n, F[ph].w > .6 ? 'Grip is falling' : F[ph].w < .2 ? 'The road is drying' : F[ph].wind > .9 ? 'Crosswind' : '', 1); }
    this.next = ph < 2 ? { n: F[ph + 1].n, m: this.b[ph] - s } : null; const tw = [1 - a, a * (1 - b), b], kd = {}; F.forEach((f, i) => { kd[f.p] = (kd[f.p] || 0) + tw[i] * f.d; }); this.rainAmt = kd.rain || 0; for (const k in this.p) { const w = this.p[k], v = (kd[k] || 0) * dimAll; w.mesh.visible = v > .02; if (w.mesh.visible) { w.mesh.geometry.instanceCount = Math.max(1, g.q.weather * v * (k === 'rain' ? .55 : 1) | 0); w.update(dt, cam, cv, Math.min(1, .45 + v)); } }
    const W = g.world, S = W.sky.material.uniforms; S.cover.value = c.cov; W.sun.intensity = this.base.sun * c.li; W.hemi.intensity = this.base.hemi * lerp(1, c.li, .5); FogU.uFogP.value.x = this.base.fog * c.fog; W.roadMat.userData.u.uWet.value = c.w; W.bolt = c.bolt > .5;
    const T = g.time; this.gust = c.wind * (.35 + .65 * noise2(T * .7, 5)) * (noise2(T * .23, 9) > .5 ? 1 : -1); g.air.wet = c.w; g.air.T = SURF[g.def.id].T - c.w * 6; g.air.rho = Phys.rho(g.air.T);
  }
  /* side force of the gust on the car body, as an acceleration */
  push(m) { const vw = 24 * this.gust; return .5 * this.g.air.rho * 3.4 * vw * Math.abs(vw) / m; }
}
