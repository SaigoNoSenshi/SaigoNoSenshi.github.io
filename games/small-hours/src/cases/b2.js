// Case two: Casa Milagros, a boarding house in Quiapo, on the night of a storm.
import { paper, grey, G } from '../paper.js'
import * as T from 'three'
import { F, W, wall, trim, capiz, wood } from '../furn.js'
import { rain } from '../title.js'
const H = 2.65, D = 3.2, Y1 = H + .14, Y2 = Y1 * 2, X = -3.5
export const rooms = [
  { id: 'captain', name: 'the captain\'s room', b: [X, Y2, -D, 2.28, H, D], light: '#ffbd78', int: 2.1, lamp: [1.1, 2, 1.5], spots: [[1.5, 2.3, -.2], [1.75, 1.5, -.4], [.9, 2.8, .2]] },
  { id: 'student', name: 'Fidel\'s room', b: [X + 2.35, Y2, -D, 2.28, H, D], light: '#ffc98a', int: 2.1, lamp: [1.2, 1.9, 1.3], spots: [[1.45, 2.2, -.2], [.9, 2.75, .2], [1.8, 1.5, -.5]] },
  { id: 'violeta', name: 'Violeta\'s room', b: [X + 4.7, Y2, -D, 2.3, H, D], light: '#ffb8a0', int: 2.1, lamp: [1.1, 1.9, 1.4], spots: [[1.5, 2.2, -.2], [.9, 2.7, .2], [1.8, 1.5, -.4]] },
  { id: 'sala', name: 'the sala', b: [X, Y1, -D, 3.9, H, D], light: '#ffc07a', int: 2.4, lamp: [2, 2.0, 1.6], spots: [[2.5, 2.3, -.1], [1.1, 2.6, .3], [3.2, 2.7, -.4], [3.1, 1.4, -.3]], own: { milagros: [1.72, 1.02, .1], fidel: [2.35, 1.7, -2.6] } },
  { id: 'azotea', name: 'the azotea', b: [X + 3.97, Y1, -D, 3.03, H, D], light: '#7fb0c4', int: 1.25, lamp: [1.6, 2.3, 2.2], spots: [[1.2, 1.9, -1.2], [2.1, 2.5, -.3], [1.5, 2.8, .2]] },
  { id: 'zaguan', name: 'the zaguan', b: [X, 0, -D, 3.9, H, D], light: '#ffb774', int: 1.9, lamp: [2.1, 2.2, 1.9], spots: [[1.5, 2.2, .1], [2.5, 2.7, -.2], [1.0, 2.8, .3]], own: { milagros: [2.55, 1.75, .25] } },
  { id: 'kitchen', name: 'the kitchen', b: [X + 3.97, 0, -D, 3.03, H, D], light: '#ffab68', int: 2.2, lamp: [1.5, 2, 1.6], spots: [[1.9, 2.3, -.2], [1.0, 2.5, .4], [2.5, 2.7, -.3], [.8, 1.5, .5]] },
]
const E2 = { c: '#3f2416', c2: '#5d3721', pat: 16, r: .5 }
export function build(s, K) {
  const k = K.core, room = (id, c, c2, o = {}) => s.shell(id, { floor: { c: '#6d4426', c2: '#8d5c36', pat: 1, r: .4 }, wall: { c, c2, pat: 5, r: .7 }, edge: E2, ceil: '#5d452e', ...o })
  room('captain', '#5f7468', '#71877a', { extL: 1, backH: [[X + .75, .8, .9, 2.0]], frontH: [[X + 1.1, 1.2, .8, 2.1]], rH: [[-.6, .75, 0, 1.95]] })
  room('student', '#a98d5d', '#bba070', { l: false, backH: [[X + 2.35 + 1.5, .8, .9, 2.0]], frontH: [[X + 3.5, 1.2, .8, 2.1]], rH: [[-.6, .75, 0, 1.95]] })
  room('violeta', '#9c6d7c', '#b08391', { l: false, extR: 1, backH: [[X + 4.7 + 1.5, .8, .9, 2.0]], frontH: [[X + 5.85, 1.2, .8, 2.1]] })
  room('sala', '#3f6b66', '#4d7c75', { extL: 1, floor: { c: '#5a2f1a', c2: '#7c4828', pat: 1, r: .22 }, dado: { h: .8, c: '#4a2816', c2: '#63381f', pat: 5, r: .4 }, rH: [[-1.55, 1.5, .85, 2.1, 1]], frontH: [[X + 1.95, 2.4, .8, 2.1]], backH: [[X + .8, .9, .85, 2.1]] })
  s.shell('azotea', { floor: { c: '#9c5138', c2: '#b5694a', pat: 3, r: .4 }, edge: E2, back: false, l: false, r: false, noFront: 1, ceil: '#4a3a2a' })
  s.shell('zaguan', { floor: { c: '#7d8178', c2: '#5d625b', pat: 7, r: .5 }, wall: { c: '#a79c86', c2: '#837863', pat: 7 }, edge: E2, extL: 1, rH: [[-.95, .95, 0, 2.05]], frontH: [[X + 1.95, 2.0, 0, 2.3]], ceil: '#4a3a2a' })
  s.shell('kitchen', { floor: { c: '#7b4a33', c2: '#a8714e', pat: 3, r: .6 }, wall: { c: '#b6a88a', c2: '#8f8165', pat: 10 }, edge: E2, l: false, extR: 1, backH: [[X + 6.1, .9, 1.0, 1.9]], frontH: [[X + 5.5, 1.3, .9, 2.0]], ceil: '#4a3a2a' })
  const at = (x, y, z, r, f, sc) => k.at(x, y, z, r, f, sc)
  // bedrooms
  for (const x of [X + .75, X + 3.85, X + 6.2]) capiz(k, x, Y2 + .9, -D - .03, .8, 1.1, .12)
  at(X + .62, Y2, -1.95, 0, q => { F.bed(q, '#d9dccf', '#7a3a34', .9) }); at(X + 1.95, Y2, -2.85, 0, q => F.cabinet(q, .6, 1.5, .4)); at(X + 1.5, Y2 + 1.55, -3.16, 0, q => { F.pic(q, .36, .46, '#b9a06a', '#4a4a3a', '#2c1a12') }); at(X + 2.05, Y2 + 1.9, -3.12, 1.2, q => q.rod([0, -.25, 0], [0, .3, 0], .012, { c: W.steel, m: .9, r: .3 })); at(X + 1.4, Y2, -1.3, 0, q => F.rug(q, 1.1, .8, '#4a5a4a', '#b9a070')); at(X + 1.15, Y2 + H, -1.6, 0, q => F.bulb(q, .35))
  at(X + 2.95, Y2, -1.95, 0, q => F.bed(q, '#e1e0d4', '#44618a', .9)); at(X + 4.05, Y2, -2.8, 0, q => { F.table(q, .95, .5, .74); q.at(-.28, .74, .0, .1, z => F.book(z, '#37466b')); q.at(-.26, .78, .02, .4, z => F.book(z, '#7a2b2b')); q.at(.1, .745, .06, 0, z => F.book(z, '#2f5146', 1)); q.at(.36, .74, -.1, 0, z => F.candle(z, .1)) }); at(X + 4.0, Y2, -2.2, Math.PI - .2, q => F.chair(q)); at(X + 4.45, Y2 + 1.35, -3.05, 0, q => F.shelf(q, .5, .6, .2, 2)); at(X + 3.5, Y2 + H, -1.7, 0, q => F.bulb(q, .35))
  at(X + 5.32, Y2, -1.95, 0, q => { F.bed(q, '#f0e4e0', '#a8566a', .9); F.net(q, .9) }); at(X + 6.55, Y2, -2.85, 0, q => { F.table(q, .7, .45, .74, wood('#caa98a')); q.at(0, .74, 0, 0, z => F.lampT(z, '#c06a7a'), .9); q.at(-.22, .745, .1, .3, z => F.book(z, '#8a2b4a')) }); at(X + 6.05, Y2, -1.15, 0, q => F.rug(q, 1.1, .8, '#a8566a', '#ecd3b0')); at(X + 6.6, Y2, -2.0, -1.2, q => F.chair(q)); at(X + 6.0, Y2 + H, -1.7, 0, q => F.pend(q, .3, '#f2c0b0', .15))
  // sala
  capiz(k, X + .8, Y1 + .85, -D - .03, .9, 1.25, .15)
  at(X + 1.75, Y1, -1.7, 0, q => { F.desk(q) }); at(X + 1.75, Y1, -2.3, 0, q => F.chair(q)); at(X + 3.1, Y1, -2.85, 0, q => F.cabinet(q, 1.1, 1.8, .42)); at(X + 2.2, Y1 + 1.85, -3.16, 0, q => F.pic(q, .5, .62, '#7f8f72', '#5a3a2a')); at(X + .55, Y1, -.75, .9, q => { F.chair(q, wood('#3a1c10')) }); at(X + 1.9, Y1, -.9, 0, q => F.rug(q, 2.2, 1.1, '#6a2f2a', '#c99a5a')); at(X + .35, Y1, -2.85, 0, q => F.plant(q, 1.25, '#4f7d8a')); at(X + 2.0, Y1 + H, -1.5, 0, q => F.pend(q, .45, '#ffd08a', .22)); at(X + 1.28, Y1 + .785, -1.75, 0, q => F.lampT(q, '#2f6a58'))
  // the shutter between the sala and the azotea, closed against the rain
  const cx = X + 3.935; for (const z of [-1.93, -1.17]) { k.box(cx, Y1 + .85, z, .03, 1.25, .72, { c: '#fff', c2: '#3f2416', pat: 6, e: 0, b: .003, no: 1 }); s.glow = 1 } k.box(cx, Y1 + .85, -1.55, .05, 1.25, .05, { ...E2, no: 1 })
  trim(k, 'z', cx, [-1.55, 1.5, .85, 2.1], Y1)
  // azotea: posts, balustrade, washing line, jars, the roofs beyond
  at(X + 5.5, Y1, -3.1, 0, q => F.rail(q, 3.0, .85, E2)); K.right.at(X + 6.96, Y1, -1.6, Math.PI / 2, q => F.rail(q, 3.1, .85, E2)); for (const x of [X + 4.1, X + 5.5, X + 6.93]) k.box(x, Y1, -3.12, .1, H, .1, { ...E2, no: 1 }); K.right.box(X + 6.93, Y1, -.06, .1, H, .1, { ...E2, no: 1 })
  at(X + 6.4, Y1, -2.6, 0, q => F.jar(q, .62)); at(X + 6.55, Y1, -1.9, 0, q => F.jar(q, .45, '#4f7d8a')); at(X + 4.4, Y1, -2.75, 0, q => F.plant(q, 1.0)); k.rod([X + 4.2, Y1 + 2.1, -2.3], [X + 6.9, Y1 + 2.05, -2.0], .007, { c: '#cfc7ae' }); [['#dfe2da', .7], ['#a8c0c4', 1.4], ['#e6d9c0', 2.0]].forEach(([c, x]) => at(X + 4.2 + x, Y1 + 1.35, -2.25 + x * .1, .1, q => q.box(0, 0, 0, .5, .72, .02, { c, pat: 13, r: .95, no: 1 }))); at(X + 5.0, Y1, -.55, .4, q => F.bucket(q))
  // zaguan: stairs, carriage lamp, flagstones
  at(X + .62, .0, -2.05, Math.PI, q => 0); for (let i = 0; i < 9; i++) k.box(X + .5 + i * .3, 0, -2.75, .32, .16 + i * .285, .8, { c: '#5a3320', c2: '#7a4a2c', pat: 16, r: .45, b: .01, no: i % 2 }); at(X + 1.7, .2, -2.32, 0, q => { for (let i = 0; i < 9; i++) q.lathe(-1.2 + i * .3, i * .285, 0, [[.016, 0], [.024, .3], [.014, .8]], { ...E2, s: 7, no: 1 }); q.rod([-1.3, .74, 0], [1.3, 3.2, 0], .028, E2) })
  at(X + .35, 0, -.7, 0, q => F.crate(q, .55, .4, .45)); at(X + 3.45, 0, -2.3, 0, q => F.barrel(q, .7)); at(X + 3.5, 0, -.5, 0, q => F.plant(q, 1.2, '#6a6f6b')); at(X + 2.1, H, -1.3, 0, q => { q.rod([0, 0, 0], [0, -.35, 0], .008, { c: W.iron }); q.box(0, -.68, 0, .2, .3, .2, { c: '#ffcf8a', e: 1.1, no: 1 }); q.box(0, -.4, 0, .26, .05, .26, { c: W.iron, no: 1 }); q.box(0, -.72, 0, .24, .04, .24, { c: W.iron, no: 1 }) })
  // kitchen
  at(X + 6.2, 0, -2.85, 0, q => F.stove(q)); at(X + 4.55, 0, -2.85, 0, q => F.shelf(q, .9, 1.9, .3, 4, wood('#6b4429'), 'pots')); at(X + 5.6, 0, -1.55, 0, q => F.table(q, 1.15, .7, .74, wood('#8a6238'))); at(X + 5.35, .74, -1.6, 0, q => q.lathe(0, 0, 0, [[0, 0], [.1, 0], [.17, .09], [.15, .09], [.09, .02], [0, .02]], { c: '#dfe3dc', r: .3, no: 1 })); at(X + 6.65, 0, -1.3, 0, q => F.jar(q, .7)); at(X + 5.3, H, -1.6, 0, q => F.bulb(q, .4)); capiz(k, X + 6.1, 1.0, -D - .03, .9, .9, .1); at(X + 4.35, 0, -1.9, 0, q => F.stool(q, '#6b4429'), .75)
  // clues
  s.clock(X + 2.25, Y1 + 2.18, -3.12, 0, .22).stop = 80
  s.evd('electric', X + 2.25, Y1 + 2.18, -3.1, q => q.box(0, -.3, 0, .012, .1, .012, { c: '#222' }), { d: 1.7, el: .05, cy: 0 })
  s.evd('ledger', X + 2.05, Y1 + .79, -1.6, q => q.at(0, 0, 0, -.15, z => F.book(z, '#3a1f2a', 1)), { d: 1.5, el: .65 })
  s.evd('iron', X + 4.72, 1.455, -2.83, q => q.at(0, 0, 0, 1.2, z => F.iron(z)), { d: 1.6, el: .1, cy: .08 })
  s.evd('candles', X + 5.0, 0, -.75, q => { q.at(0, 0, 0, .5, z => z.box(0, 0, 0, .2, .07, .3, { c: '#a8402f', r: .8 })); for (let i = 0; i < 7; i++) q.at(.22 + (i % 3) * .09, .014, -.1 + i * .06, i * 1.3, z => z.rod([0, 0, 0], [.17, 0, 0], .012, { c: '#f2e9d0' })) }, { d: 1.9 })
  s.evd('letter', X + 5.9, .84, -2.68, q => q.at(0, .02, 0, .3, z => { F.paper(z, .15, .1, '#d9c9a0'); z.box(.06, .0, .03, .05, .006, .06, { c: '#1a1512', no: 1 }) }, 1, .25), { d: 1.3, el: .5 })
  s.evd('lamp', X + 2.0, 0, -.85, q => F.oil(q, 0), { d: 1.5, el: .25, cy: .15 })
  s.evd('slippers', X + 3.05, 0, -.6, q => { for (const x of [-.07, .07]) q.at(x, 0, 0, x * 2, z => { z.ball(0, .012, 0, [.045, .012, .11], { c: '#7a3a4a', r: .8 }); z.ball(0, .035, .05, [.045, .025, .055], { c: '#c8a13a', r: .6 }) }) }, { d: 1.4, cy: .03 })
  s.evd('boots', X + 1.3, Y2, -2.72, q => F.boots(q), { d: 1.5, el: .25, cy: .15 })
  s.flood = s.pool(X + 1.95, .17, -D / 2, 3.88, D - .02, 0, { a: .7 })
  // facade
  const f = (x, y, w, h, d, o, z = .08) => s.facade(x, y, z, w, h, d, { b: 0, no: 1, ...o }), st = { c: '#8b8471', c2: '#6d6654', pat: 7, r: .95 }, wd = { c: '#4f6a5c', c2: '#3f574b', pat: 5, r: .7 }, tr = { c: '#d9cba4', r: .6 }, m = X + 3.5, R = X + 7
  for (const [a, b] of [[X - .1, X + .95], [X + 2.95, m], [m, X + 4.85], [X + 6.15, R + .1]]) f((a + b) / 2, 0, b - a, H + .1, .14, st); f(X + 1.95, 2.3, 2, .45, .14, st); f(X + 5.5, 0, 1.3, .9, .14, st); f(X + 5.5, 2, 1.3, .75, .14, st); f(X + 5.5, .9, 1.3, 1.1, .04, { c: '#ffb870', c2: '#2c1a12', pat: 6, e: .5 }); for (const x of [X + 1.44, X + 2.46]) f(x, 0, 1.0, 2.3, .08, { c: '#4a2816', c2: '#63381f', pat: 5, r: .5 })
  for (const [y, hh] of [[Y1, H], [Y2, H]]) { for (const [a, b] of [[X - .2, m], [m, R + .2]]) { const c = (a + b) / 2; f(c, y, b - a, .78, .12, wd, .14); f(c, y + 2.12, b - a, hh - 2.0, .12, wd, .14); f(c, y + .78, b - a, 1.34, .04, { c: '#ffbf80', c2: '#3f2416', pat: 6, e: .55 }, .12); f(c, y + .76, b - a, .06, .2, tr, .16); f(c, y + 2.1, b - a, .06, .2, tr, .16); f(c, y - .05, b - a, .1, .24, tr, .14) } for (const x of [X - .1, X + 1.15, X + 2.3, X + 4.7, X + 5.9, R + .1]) f(x, y, .1, hh + .1, .16, { c: '#3f2416', r: .5 }, .16) }
  const tp = K.top, ty = Y2 + H + .05, rs = new T.Shape(); rs.moveTo(-D / 2 - .7, 0); rs.lineTo(.1 - D * .12, 1.35); rs.lineTo(D / 2 + .7, 0); tp.at(X - .5, ty, -D / 2, Math.PI / 2, q => q.at(0, 0, 0, 0, z => z.shape(rs, 8, { c: '#8a3a2a', c2: '#5d2a20', pat: 18, r: .8 })))
  s.drops = rain(s, 800, { a: .28 })
}
export function state(s, i) { const dark = i >= 2; s.setClock(s.def.mins[i]); s.light(dark ? { captain: .05, student: .32, violeta: .05, sala: .035, zaguan: .1, kitchen: .34, azotea: .8 } : { captain: 1, student: 1, violeta: 1, sala: 1, zaguan: 1, kitchen: 1, azotea: 1 }); s.flood.visible = dark; s.key.intensity = dark ? 215 : 430 }

export const inspect = {
  grey: grey('Your landlady has written to', 'the Constabulary about', 'Captain Rivas.', 'They have answered her.'),
  will: paper([['Last Will and Testament', 110, 46, G, '#3a2016', 'center'], ['Milagros Ayala', 160, 30, G, '#3a2016', 'center'], ['I leave this house and all that', 260], ['is in it to Luz Magno,', 304], ['my daughter,', 348], ['whom I have treated as a servant', 392], ['because I was ashamed.', 436], ['M. Ayala', 590, 52, 'italic ' + G, '#22204a', 'left', 330, -.06], ['3 May 1933', 690, 26]]),
}
