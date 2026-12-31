'use strict';
/* Vehicle physics in SI units: metres, kilograms, seconds, watts, kelvin.
   Everything here is a closed-form law, evaluated per 10 ms step:
   - drive:     F = min(P/v, mu*N on the driven axle)
   - drag:      F = 1/2 rho CdA v^2, downforce = 1/2 rho ClA v^2, rho from the ideal gas law at the track's air temperature
   - load:      N/m = g*Uy + v^2*k + downforce/m + magnet, so crests go light and loops press you into the seat
   - tyres:     friction circle, sqrt(ax^2 + ay^2) <= mu*N/m, with mu falling off when cold or cooked
   - heat:      C dT/dt = work done by friction - h(v)(T - Tair), Newton's law of cooling, for tyres, brakes and engine
   - impacts:   impulse J = (1+e) vrel m1 m2/(m1+m2); damage comes from the kinetic energy that disappears */
let G0 = 9.81; const SURF = {
  meridian: { T: 19, mu: 1, n: 'Wet asphalt' }, saltline: { T: 41, mu: 1, n: 'Dusty asphalt' }, whiteout: { T: -14, mu: .97, n: 'Studded, packed snow' }, caldera: { T: 58, mu: .98, n: 'Hot basalt' }, zeromercy: { T: 4, mu: 1, n: 'Magnetic deck' },
};
const MASS = { kestrel: 1050, morrow: 1260, vulk: 1480, sable: 950, oni: 1120, zero: 900, pip: 980, tarn: 1180, lode: 1420, dray: 1640, volt: 1380, halo: 760 };
/* wings are real trade-offs: extra downforce area, extra drag area (m^2) */
const AERO = [[0, 0], [.18, .015], [.5, .06], [.62, .065], [.42, .03]];
const Phys = {
  rho: T => 101325 / (287.05 * (T + 273.15)),
  /* tune: four sliders from -1 to 1. Every one of them takes something away. */
  spec(id, up, wing = 0, tune = {}) { const tg = tune.gear || 0, ta = tune.aero || 0, ts = tune.susp || 0;
    const s = CARS.find(c => c.id === id).st, m = MASS[id], P0 = s.a * 26000, eff = .9, rho = 1.2, Crr = .012;
    const cdBase = 2 * (P0 * eff - Crr * m * G0 * s.v) / (rho * s.v ** 3), cd = (cdBase * .96 + AERO[wing][1]) * (1 - .1 * tg) + .03 * ta, cl = 2.55 + (s.g - 38) * .05 + AERO[wing][0] + .55 * ta + (id === 'halo' ? .5 : 0);
    const P = P0 * (1 + .075 * up.engine + .03 * up.turbo) * (1 - .05 * tg), mu = (s.g + up.tyres * 2.2) / 24 * (1 + .025 * ts);
    let v = s.v; for (let i = 0; i < 20; i++) v = Math.cbrt(2 * (P * eff - Crr * m * G0 * v) / (rho * cd));
    return { m, P, eff, cd, cl, mu, Crr, v, a: P / m / 26, g: mu * 24, n: s.n + up.nitro * .16, h: s.h + up.armor * 22, shift: .11 - up.turbo * .016, flat: id === 'volt' ? 1 : .8 + up.turbo * .035, soft: 1 + ts * .35, dk: 1 + (tune.drift || 0) * .3, id, Iz: m * 1.75, brake: 3.1 + up.tyres * .12 };
  },
  /* normal load per kilogram (m/s^2) at the contact patches */
  load(c, f, air) { const v2 = c.v * c.v, df = .5 * air.rho * c.ph.cl * v2 / c.ph.m; c.df = df; return G0 * f.gU + v2 * f.kU + df + (f.mag ? 7 : 0); },
  muT: T => clamp(1 - ((T - 92) / 150) ** 2 * .55, .72, 1),
  heat(c, dt, air, q) {
    const v = c.v, m = c.ph.m, h = c.heat; h.tyre += dt * ((.014 * m * q.N * v + m * q.lat * v * Math.sin(Math.min(1, q.slip)) * .12 + q.spin * 60000) / 30000 - (160 + 4.5 * v + (air.wet || 0) * 170) * (h.tyre - air.T) / 30000);
    h.brake += dt * (m * q.brk * v * .9 / 17000 - (45 + 3.4 * v) * (h.brake - air.T) / 17000);
    h.engine += dt * ((q.P * .24 + 9000) / 52000 - clamp((h.engine - 76) / 24, .15, 1) * (620 + 30 * v) * (h.engine - air.T) / 52000); h.engine = Math.max(h.engine, air.T);
  },
  /* two-body impulse along one axis. returns [dv1, dv2, energy lost in joules] */
  hit(m1, m2, rel, e) { const mr = m1 * m2 / (m1 + m2), J = (1 + e) * mr * rel; return [-J / m1, J / m2, .5 * mr * rel * rel * (1 - e * e)]; },
};
/* damped spring for body heave, pitch and roll */
class Spring { constructor(hz = 1.9, z = .42) { this.w = TAU * hz; this.z = z; this.x = 0; this.v = 0; } step(t, dt) { for (let n = Math.ceil(dt / .008), h = dt / n; n-- > 0;) { this.v += (this.w * this.w * (t - this.x) - 2 * this.z * this.w * this.v) * h; this.x += this.v * h; } return this.x; } }
carStats = (id, up) => { const c = Save.d?.cars[id]; return Phys.spec(id, up, c?.look.wing ?? CARS.find(q => q.id === id).look.wing, c?.tune); };
