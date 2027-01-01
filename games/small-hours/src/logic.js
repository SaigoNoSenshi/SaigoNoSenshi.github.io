// The rules of a case, kept free of any drawing so they can be tested on their own.
// How much help a case gives. Each one takes some away.
const RULES = { hints: 3, rings: true, set: true, dots: true, patience: 0, report: 'count', vague: false, strikes: 0 }
export class Case {
  constructor(def, s) {
    this.d = def; this.T = def.times.length; this.r = { ...RULES, ...def.rules }
    this.s = s || { found: [], heard: [], broken: [], rec: Object.fromEntries(Object.keys(def.people).map(p => [p, def.times.map((_, t) => def.given?.[p]?.[t] ?? null)])), slips: 0, hints: 0, runs: 0, night: false, done: false, met: [] }
    for (const k of ['evs', 'pin', 'cross', 'gone']) this.s[k] ||= k === 'evs' ? [] : {}; this.s.fails ||= 0; this.s.visits ||= 0
  }
  line(id) { return this.d.lines.find(l => l.id === id) }
  has(x) { return x.startsWith('break:') ? this.s.broken.includes(x.slice(6)) : x.startsWith('event:') ? this.s.evs.includes(x.slice(6)) : x.startsWith('ev:') ? this.s.found.includes(x.slice(3)) : false }
  ok(l) { return !l.need || [].concat(l.need).every(n => this.has(n)) }
  lines(p) { return this.d.lines.filter(l => (!p || l.by === p) && this.ok(l)) }
  evOn(id) { return this.ok(this.d.evidence[id]) }
  evTotal() { return Object.keys(this.d.evidence).length }
  find(id) { if (this.s.found.includes(id) || !this.d.evidence[id]) return false; this.s.found.push(id); return true }
  // returns {ok, br} when a line and a proof collide
  // some lies need two proofs side by side: the first one stays pinned to the statement
  challenge(line, proof) {
    const b = this.d.breaks.find(b => b.line === line), open = b && !this.s.broken.includes(line), win = () => { this.s.broken.push(line); delete this.s.pin[line]; return { ok: true, br: b } }, P = b?.pair || []
    if (open && b.with?.includes(proof)) return win()
    if (open && P.some(p => p.includes(proof))) { const o = this.s.pin[line]; if (o && o !== proof && P.some(q => q.includes(o) && q.includes(proof))) return win(); this.s.pin[line] = proof; return { ok: false, half: true } }
    if (b?.near?.[proof]) return { ok: false, near: b.near[proof] }; this.s.slips++; const w = this.line(line).by, n = this.s.cross[w] = (this.s.cross[w] || 0) + 1; if (this.r.patience && n >= this.r.patience) { this.s.cross[w] = 0; this.s.gone[w] = this.s.visits + 2; return { ok: false, out: true } } return { ok: false }
  }
  // a suspect who has walked out comes back after you have been to see two other people
  away(p) { const g = (this.s.gone[p] || 0) > this.s.visits; this.s.visits++; return g }
  // things that happen whether you are ready or not
  event() { return (this.d.events || []).find(e => !this.s.evs.includes(e.id) && e.when(this)) || null }
  happen(e) { this.s.evs.push(e.id); for (const g of e.give || []) this.find(g); if (e.wipe && !this.s.night) this.reset() }
  reset() { for (const p in this.s.rec) this.s.rec[p] = this.d.times.map((_, t) => this.d.given?.[p]?.[t] ?? null); this.s.night = false }
  pinned(p, t) { return this.d.given?.[p]?.[t] != null }
  put(p, t, r) { if (this.pinned(p, t) || this.s.night) return false; this.s.rec[p][t] = r; return true }
  accept(id) { const l = this.line(id); let n = 0; for (const c of l.claim || []) for (const t of c.t) if (this.put(c.who, t, c.room)) n++; return n }
  agrees(id) { const l = this.line(id); return (l.claim || []).every(c => c.t.every(t => this.s.rec[c.who][t] === c.room)) }
  at(t) { return Object.fromEntries(Object.keys(this.d.people).map(p => [p, this.s.rec[p][t]])) }
  empty() { let n = 0; for (const p in this.s.rec) n += this.s.rec[p].filter(r => !r).length; return n }
  wrong() { const o = []; for (const p in this.s.rec) this.s.rec[p].forEach((r, t) => { if (r !== this.d.truth[p][t]) o.push([p, t]) }); return o }
  run() { this.s.runs++; const e = this.empty(), w = this.wrong(); if (!w.length) { this.s.night = true; return { ok: true } } this.s.slips++; return { ok: false, empty: e, wrong: w.length } }
  accuse(a) { const k = this.d.accuse, bad = this.fields().filter(x => a[x] !== k[x].answer); if (!bad.length) { this.s.done = true; return { ok: true } } this.s.slips++; this.s.fails++; const thrown = !!this.r.strikes && this.s.fails % this.r.strikes === 0; if (thrown) this.reset(); return { ok: false, bad, thrown } }
  fields() { const k = this.d.accuse; return ['who', 'how', 'why', ...Object.keys(k).filter(x => k[x].opts && !['who', 'how', 'why'].includes(x))] }
  hint() { const h = this.d.hints.find(h => !h.until(this)); return h ? h.say : null }
  grade() { const n = this.s.slips + this.s.hints * 2; return n === 0 ? ['Flawless joinery', 'Not one cut in the wrong place.'] : n <= 3 ? ['Clean work', 'A slip or two, sanded out.'] : n <= 8 ? ['Sound work', 'It holds, and that is what matters.'] : ['Rough work', 'Glue and stubbornness, but it stands.'] }
}
export const V = e => c => c.s.evs.includes(e), B = l => c => c.s.broken.includes(l), E = e => c => c.s.found.includes(e), N = c => c.s.night
