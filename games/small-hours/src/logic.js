// The rules of a case, kept free of any drawing so they can be tested on their own.
export class Case {
  constructor(def, s) {
    this.d = def; this.T = def.times.length
    this.s = s || { found: [], heard: [], broken: [], rec: Object.fromEntries(Object.keys(def.people).map(p => [p, def.times.map((_, t) => def.given?.[p]?.[t] ?? null)])), slips: 0, hints: 0, runs: 0, night: false, done: false, met: [] }
  }
  line(id) { return this.d.lines.find(l => l.id === id) }
  has(x) { return x.startsWith('break:') ? this.s.broken.includes(x.slice(6)) : x.startsWith('ev:') ? this.s.found.includes(x.slice(3)) : false }
  ok(l) { return !l.need || [].concat(l.need).every(n => this.has(n)) }
  lines(p) { return this.d.lines.filter(l => (!p || l.by === p) && this.ok(l)) }
  evOn(id) { return this.ok(this.d.evidence[id]) }
  evTotal() { return Object.keys(this.d.evidence).length }
  find(id) { if (this.s.found.includes(id) || !this.d.evidence[id]) return false; this.s.found.push(id); return true }
  // returns {ok, br} when a line and a proof collide
  challenge(line, proof) { const b = this.d.breaks.find(b => b.line === line); if (b && !this.s.broken.includes(line) && b.with.includes(proof)) { this.s.broken.push(line); return { ok: true, br: b } } if (b?.near?.[proof]) return { ok: false, near: b.near[proof] }; this.s.slips++; return { ok: false } }
  pinned(p, t) { return this.d.given?.[p]?.[t] != null }
  put(p, t, r) { if (this.pinned(p, t) || this.s.night) return false; this.s.rec[p][t] = r; return true }
  accept(id) { const l = this.line(id); let n = 0; for (const c of l.claim || []) for (const t of c.t) if (this.put(c.who, t, c.room)) n++; return n }
  agrees(id) { const l = this.line(id); return (l.claim || []).every(c => c.t.every(t => this.s.rec[c.who][t] === c.room)) }
  at(t) { return Object.fromEntries(Object.keys(this.d.people).map(p => [p, this.s.rec[p][t]])) }
  empty() { let n = 0; for (const p in this.s.rec) n += this.s.rec[p].filter(r => !r).length; return n }
  wrong() { const o = []; for (const p in this.s.rec) this.s.rec[p].forEach((r, t) => { if (r !== this.d.truth[p][t]) o.push([p, t]) }); return o }
  run() { this.s.runs++; const e = this.empty(), w = this.wrong(); if (!w.length) { this.s.night = true; return { ok: true } } this.s.slips++; return { ok: false, empty: e, wrong: w.length } }
  accuse(a) { const k = this.d.accuse; const bad = ['who', 'how', 'why'].filter(x => a[x] !== k[x].answer); if (!bad.length) { this.s.done = true; return { ok: true } } this.s.slips++; return { ok: false, bad } }
  hint() { const h = this.d.hints.find(h => !h.until(this)); return h ? h.say : null }
  grade() { const n = this.s.slips + this.s.hints * 2; return n === 0 ? ['Flawless joinery', 'Not one cut in the wrong place.'] : n <= 3 ? ['Clean work', 'A slip or two, sanded out.'] : n <= 8 ? ['Sound work', 'It holds, and that is what matters.'] : ['Rough work', 'Glue and stubbornness, but it stands.'] }
}
export const B = l => c => c.s.broken.includes(l), E = e => c => c.s.found.includes(e), N = c => c.s.night
