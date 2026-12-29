'use strict';
/* Trials: one track, one rule, one goal. Duels: one rival who fights back. Cups: points across rounds. */
const GOALS = { clean: ['Finish without a wreck', g => g.wreck === 0], time: ['Finish in under ', (g, n) => g.t < n], near: ['near misses', (g, n) => g.near >= n], air: ['seconds in a single jump', (g, n) => g.air >= n], take: ['takedowns', (g, n) => g.take >= n], drift: ['seconds of drifting', (g, n) => g.drift >= n], top: ['Reach ', (g, n) => g.top * 3.6 >= n], win: ['Win the race', g => g.pos === 1 && !g.out], jobs: ['contracts in one race', (g, n) => g.jobs >= n], perfect: ['Take no more than six hits', g => g.dmg <= 6], dry: ['Win without touching nitro', g => g.pos === 1 && !g.nos] };
const goalText = (k, n) => k === 'time' ? 'Finish in under ' + mmss(n) : k === 'top' ? 'Reach ' + (Save.d.opt.units === 'mph' ? Math.round(n / 1.609) + ' mph' : n + ' km/h') : n ? n + ' ' + GOALS[k][0] : GOALS[k][0];
const TRIALS = [
  ['First blood', 'meridian', 'race', 0, 'take', 2, 3000], ['Traffic school', 'meridian', 'outrun', 0, 'near', 4, 4000], ['Crosswind', 'saltline', 'race', 'storm', 'clean', 0, 5000], ['Hang time', 'saltline', 'time', 'moon', 'air', 2.8, 5000],
  ['Thin ice', 'whiteout', 'time', 'dry', 'time', 78, 6000], ['Snowdrift', 'whiteout', 'time', 0, 'drift', 6, 6000], ['Eggshell', 'caldera', 'time', 'glass', 'clean', 0, 8000], ['Red line', 'caldera', 'race', 'nitro', 'top', 400, 7000],
  ['Nerve', 'zeromercy', 'time', 0, 'clean', 0, 12000], ['Station keeping', 'zeromercy', 'race', 'nitro', 'win', 0, 12000], ['Hold your breath', 'undertow', 'outrun', 0, 'clean', 0, 9000], ['Riptide', 'undertow', 'race', 'storm', 'near', 2, 9000],
  ['On the beat', 'mainspring', 'time', 0, 'perfect', 0, 10000], ['Overwound', 'mainspring', 'race', 'nitro', 'jobs', 2, 10000], ['Upside', 'overturn', 'time', 0, 'time', 78, 10000], ['Head for heights', 'overturn', 'race', 0, 'dry', 0, 14000],
  ['Weightless', 'horizon', 'time', 'moon', 'air', 2.1, 13000], ['Escape velocity', 'horizon', 'outrun', 'glass', 'clean', 0, 25000],
].map(([n, id, mode, mut, goal, k, pay], i) => ({ i, n, def: TRACKS.find(t => t.id === id), mode, mut: mut ? MUTATORS.find(m => m.id === mut) : null, goal, k, pay }));
const DUELS = [[2, 'meridian', 1.04, 'Quick hands, short temper.', 5000], [1, 'caldera', 1.04, 'Will trade paint before he trades places.', 9000], [0, 'undertow', 1.07, 'Never lifts in a current.', 13000], [3, 'overturn', 1.09, 'Nobody has seen her brake.', 19000], [4, 'horizon', 1.08, 'No first name. No second chances.', 32000]].map(([r, id, sk, t, pay], i) => ({ i, r, sk, t, pay, def: TRACKS.find(q => q.id === id) }));
const CUPS = { cup: { n: 'Faultline Cup', tr: TRACKS.slice(0, 5), pz: [40000, 22000, 12000, 6000, 4000, 2000], t: 'Five rounds against the same five rivals.' }, cup2: { n: 'Abyss Cup', tr: TRACKS.slice(5), pz: [70000, 38000, 20000, 10000, 6000, 3000], t: 'Four rounds through the worlds that break the rules.' } };
Object.assign(Cup, {
  k: 'cup',
  table() { const c = this.c; return ['You', ...RIVALS.map(r => r.n)].map(n => ({ n, me: n === 'You', p: c.pts[n] || 0 })).sort((a, b) => b.p - a.p || (a.me ? -1 : 1)); },
  score(list) { const c = this.c, all = ['You', ...RIVALS.map(r => r.n)], order = [...list.map(l => l.n), ...all.filter(n => !list.some(l => l.n === n))]; order.forEach((n, i) => { c.pts[n] = (c.pts[n] || 0) + (CUP_PTS[i] || 0); }); c.r++; let prize = 0, place = 0; if (c.r >= this.tr.length) { place = this.table().findIndex(r => r.me) + 1; prize = CUPS[this.k].pz[place - 1]; Save.d.cr += prize; if (place === 1) c.won = (c.won || 0) + 1; } return { prize, place }; },
  reset() { Save.d[this.k] = { r: 0, pts: {}, won: this.c.won || 0 }; },
});
Object.defineProperties(Cup, { c: { get() { return Save.d[Cup.k]; } }, tr: { get() { return CUPS[Cup.k].tr; } } });
