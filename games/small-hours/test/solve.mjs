// Proves each case is fair: one and only one answer, reachable, with nothing left to a guess.
import { Case } from '../src/logic.js'
const D = []; for (let i = 1; i <= 5; i++) D.push((await import(`../src/cases/c${i}.js`)).default)
const rooms = { 1: 'salon bar alley office dressing', 2: 'captain student violeta sala azotea zaguan kitchen', 3: 'booth balcony lobby auditorium backstage', 4: 'bridge cabina cabinb cabinc saloon deck hold sea', 5: 'loft kitchen workshop stairs store yard landing' }
// What the findings establish beyond what anyone admits. Each is a list of places ruled out, with the reason.
const out = {
  1: [['hilario', 2, 'salon bar alley dressing', 'the telephone log: he is on the office line at midnight'], ['arturo', 2, 'bar', 'Ignacio: he had left the stool'], ['arturo', 2, 'alley', 'Ben was there, alone with the ice seller'], ['arturo', 2, 'dressing', 'Celia was there, singing'], ['arturo', 2, 'salon', 'blood on the piano keys: he sat down after the killing']],
  2: [['rivas', 2, 'captain', 'Violeta found his bed empty'], ['rivas', 2, 'azotea', 'Luz was there alone'], ['rivas', 2, 'sala', 'Fidel was there alone with the ledger'], ['rivas', 2, 'student violeta', 'nobody was admitted to either room; he was with Milagros'], ['rivas', 2, 'zaguan', 'Fidel heard her talking to somebody in the kitchen'], ['rivas', 3, 'azotea', 'Luz was there alone'], ['rivas', 3, 'captain sala kitchen violeta', 'boots in the flood while the body was moved'], ['rivas', 3, 'student', 'he knocked at five to two, not before']],
  3: [['leandro', 2, 'lobby auditorium', 'the shadow of a tall person in the last row; he lied about both'], ['leandro', 2, 'booth', 'Alma and Gorio were there'], ['leandro', 2, 'backstage', 'the hat had already left the trunk']],
  4: [], 5: [],
}
let bad = 0; const fail = (...a) => { bad++; console.log('  FAIL', ...a) }
for (const d of D) {
  console.log(`Case ${d.id}: ${d.title}`); const R = rooms[d.id].split(' '), P = Object.keys(d.people), T = d.times.length
  for (const p of P) { if (d.truth[p]?.length !== T) fail('truth length', p); d.truth[p].forEach(r => R.includes(r) || fail('room', r)) }
  for (const l of d.lines) { if (!d.people[l.by]) fail('speaker', l.id); for (const c of l.claim || []) { if (!d.people[c.who] || !R.includes(c.room) || c.t.some(t => t >= T)) fail('claim', l.id, c) } for (const n of [].concat(l.need || [])) { const [k, v] = n.split(':'); if (k === 'break' ? !d.breaks.find(b => b.line === v) : !d.evidence[v]) fail('need', l.id, n) } }
  for (const b of d.breaks) { if (!d.lines.find(l => l.id === b.line)) fail('break line', b.line); for (const w of b.with) if (!d.evidence[w] && !d.lines.find(l => l.id === w)) fail('proof', w); for (const w in b.near || {}) if (!d.evidence[w] && !d.lines.find(l => l.id === w)) fail('near', w); for (const s of b.say) if (!['you', 'tomas'].includes(s.who) && !d.people[s.who]) fail('say', s) }
  for (const s of d.sights) if (!d.evidence[s.gives] || !R.includes(s.room)) fail('sight', s)
  // 1. a player can reach every line and every contradiction, in some order
  const c = new Case(d), truthful = l => (l.claim || []).every(q => q.t.every(t => d.truth[q.who][t] === q.room)); Object.keys(d.evidence).forEach(e => c.find(e)); let go = true
  while (go) { go = false; for (const b of d.breaks) if (!c.s.broken.includes(b.line) && c.ok(c.line(b.line)) && b.with.some(w => d.evidence[w] || (c.ok(c.line(w)) && !c.s.broken.includes(w)))) { const w = b.with.find(w => d.evidence[w] || c.ok(c.line(w))); if (!c.challenge(b.line, w).ok) fail('challenge', b.line); go = true } }
  for (const b of d.breaks) if (!c.s.broken.includes(b.line)) fail('unreachable break', b.line); for (const l of d.lines) if (!c.ok(l)) fail('unreachable line', l.id)
  // 2. every false claim can be exposed; every claim still standing is true
  for (const l of d.lines) if (!truthful(l) && !d.breaks.find(b => b.line === l.id)) fail('a lie nobody can expose', l.id); const standing = d.lines.filter(l => !c.s.broken.includes(l.id)); for (const l of standing) if (!truthful(l)) fail('false but standing', l.id)
  // 3. search every arrangement that agrees with what stands and with the findings: exactly one is left
  const dom = Object.fromEntries(P.map(p => [p, d.times.map((_, t) => new Set(d.given?.[p]?.[t] ? [d.given[p][t]] : R))])); for (const l of standing) for (const q of l.claim || []) for (const t of q.t) for (const r of [...dom[q.who][t]]) if (r !== q.room) dom[q.who][t].delete(r)
  for (const [p, t, rs] of out[d.id]) for (const r of rs.split(' ')) { if (!R.includes(r)) fail('ruled-out room', r); if (d.truth[p][t] === r) fail('the truth is ruled out', p, t); dom[p][t].delete(r) }
  let n = 1, open = []; for (const p of P) dom[p].forEach((s, t) => { n *= s.size; if (s.size !== 1) open.push(`${p}@${d.times[t]}:${[...s]}`); if (!s.has(d.truth[p][t])) fail('truth excluded', p, t) }); if (n !== 1) fail('solutions', n, open.join(' | '))
  // 4. checking, accusing, hints and grading
  for (const l of standing) c.accept(l.id); const deduce = c.wrong().length; for (const p of P) d.truth[p].forEach((r, t) => c.put(p, t, r)); if (!c.run().ok) fail('run'); const k = d.accuse; if (!k.how.opts[k.how.answer] || !k.why.opts[k.why.answer] || !d.people[k.who.answer]) fail('accuse'); let w = 0, ok = 0; for (const who of P) for (const how in k.how.opts) for (const why in k.why.opts) new Case(d, structuredClone(c.s)).accuse({ who, how, why }).ok ? ok++ : w++; if (ok !== 1) fail('answers', ok)
  const h = new Case(d); let seen = 0; for (const x of d.hints) { if (x.say.length !== 3) fail('hint levels'); seen++ } if (h.hint() !== d.hints[0].say) fail('first hint')
  for (const r of d.reveal) { if (!R.includes(r.room) || r.t >= T) fail('reveal', r.text) } for (const e in d.evidence) { const used = d.breaks.some(b => b.with.includes(e)); if (!used) console.log(`  note: "${e}" supports the accusation only`) }
  const txt = JSON.stringify(d); if (/[—–]/.test(txt)) fail('dash in text'); console.log(`  ok: 1 solution, ${d.lines.length} statements, ${d.breaks.length} contradictions, ${Object.keys(d.evidence).length} findings, ${deduce} placements nobody will ever admit to`)
}
process.exit(bad ? 1 : 0)
