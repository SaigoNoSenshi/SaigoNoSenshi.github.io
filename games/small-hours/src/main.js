import * as T from 'three'
import { Stage } from './stage.js'
import { U } from './gfx.js'
import { load, figure } from './figs.js'
import { Case } from './logic.js'
import { CASES } from './cases/index.js'
import { STORY, CAST } from './story.js'
import { A } from './audio.js'
const $ = (q, r = document) => r.querySelector(q), ui = $('#ui'), wait = ms => new Promise(r => setTimeout(r, G.fast ? 0 : ms)), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*(.+?)\*/g, '<em>$1</em>')
const el = (h, p = ui) => { const d = document.createElement('div'); d.innerHTML = h.trim(); const n = d.firstElementChild; p?.append(n); return n }
const I = { menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>', home: '<svg viewBox="0 0 24 24"><path d="M4 20V9l8-5 8 5v11zM4 14h16M12 9v11"/></svg>', hint: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M8 14c-2-1.500-3-3.200-3-5.500a7 7 0 0 1 14 0c0 2.300-1 4-3 5.500z"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>', back: '<svg viewBox="0 0 24 24"><path d="M14 5l-7 7 7 7"/></svg>' }
const KEY = 'small-hours.v1'
const G = window.G = {
  st: null, sel: null, t: 0, room: null, mode: 'title', fast: false,
  sv: Object.assign({ n: 1, cases: {}, seen: {}, opt: { music: .7, sound: .9, text: 1, marks: true } }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } })()),
  save() { try { localStorage.setItem(KEY, JSON.stringify(G.sv)) } catch {} },
}
// ------------------------------------------------------------ boot
const por = {}
async function portrait(k) { if (!por[k]) por[k] = G.st.portrait(k, await load(k)); return por[k] }
async function boot() {
  const bar = $('#load b'), st = G.st = new Stage($('#c')); const fit = () => { st.resize(innerWidth, innerHeight); if (G.mode === 'model' && !st.fp && !st.tk) { insets(); G.room ? st.lookRoom(G.room, { ms: 200 }) : st.goHome(200) } if (G.mode === 'title') titleCam(0) }
  fit(); addEventListener('resize', () => { clearTimeout(G.rz); G.rz = setTimeout(fit, 120) }); opts(); input(); bar.style.width = '30%'
  $('#c').addEventListener('webglcontextlost', e => { e.preventDefault(); wipe(); el('<div class="page"><div><div class="mid"><h2>The lamp went out</h2><p style="margin:10px 0 24px;color:var(--dim)">Your device took the graphics away from the game. Your progress is saved.</p><button class="btn brass" style="width:100%" onclick="location.reload()">Light it again</button></div></div></div>') })
  st.onLand = () => A.play('place', .5)
  await Promise.all([document.fonts.load('18px Goudy'), document.fonts.load('16px Typed')]).catch(() => {}); bar.style.width = '55%'
  await title(); bar.style.width = '100%'; loop(); await wait(250); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); window.READY = 1
}
let last = 0, acc = 0, n = 0, skip = 0
function loop(ms = 0) {
  if (!G.hold) requestAnimationFrame(loop); const dt = Math.min(.05, (ms - last) / 1000 || .016); if (document.hidden) return; const st = G.st
  const idle = ms - (G.act || 0) > 2500 && !st.an.length && G.mode !== 'cin' && G.mode !== 'title'; if (idle && (skip = !skip)) return
  const raw = ms - last; last = ms; if (!idle && raw < 200 && raw > 0 && !G.hold) { acc += raw; if (++n === 50) { const a = acc / n; if (a > 27 && st.G.scale > .6) { st.G.scale = Math.max(.6, st.G.scale * .84); st.resize(innerWidth, innerHeight) } acc = n = 0 } }
  st.frame(ms, dt); dots(); if (G.pop) popAt()
}
G.step = (k = 1, dt = .4) => { G.hold = true; for (let i = 0; i < k; i++) { last += dt * 1000; G.st.frame(last, dt) } dots(); if (G.pop) popAt() }
function opts() { const o = G.sv.opt; document.documentElement.style.setProperty('--fs', o.text); A.vol(o.music, o.sound); G.save() }
const fade = async (on) => { let f = $('#fx') || el('<div id="fx"></div>'); ui.append(f); f.getBoundingClientRect(); f.classList.toggle('on', on); await wait(320) }
const wipe = () => { for (const c of [...ui.children]) if (c.id !== 'fx') c.remove(); G.pop = null }
// ------------------------------------------------------------ title
function titleCam(ms) { const s = G.st, p = s.G.cam.aspect < 1; s.ins = { b: 0, t: 0 }; const w = p ? 9.4 : 17, tn = Math.tan(Math.PI / 12); s.fly({ tx: p ? .1 : -2.6, ty: p ? 4.0 : 4.9, tz: 0, el: p ? .03 : .02, az: -.3, d: Math.max(w / 2 / tn / s.G.cam.aspect, 12.5 / 2 / tn) + 2 }, ms); s.focus = p ? .5 : .55 }
async function title() {
  G.mode = 'title'; G.C = null; const { sign, TITLE } = await import('./title.js'); G.st.sign = sign; await G.st.set(TITLE, []); G.st.sign = null; G.st.doors(0); TITLE.night(G.st); titleCam(0); Object.assign(G.st.o, G.st.w); A.music('title'); A.amb('rain', .5)
  wipe(); const had = Object.keys(G.sv.cases).length, all = G.sv.n > CASES.length, t = el(`<div id="title"><h1>Small Hours</h1><p>${had ? 'Manila, 1937. The model is where you left it.' : 'Manila, 1937. You build small models of terrible rooms.'}</p><div class="m"><button class="btn brass" data-a="go">${all ? 'Open the cabinet' : had ? 'Continue' : 'Begin'}</button><div class="s"><button class="btn line" data-a="cases">Cases</button><button class="btn line" data-a="set">Settings</button></div></div></div>`)
  t.onclick = async e => { const a = e.target.closest('button')?.dataset.a; if (!a) return; A.start(); A.play('tap'); if (a === 'set') return settings(); if (a === 'cases' || all) return cabinet(); await fade(true); if (!G.sv.seen.open) { await scene('open'); G.sv.seen.open = 1; G.save() } play(Math.min(G.sv.n, CASES.length)) }
}
function cabinet() {
  const p = el(`<div class="page"><div><h2>The cabinet</h2><p style="color:var(--dim);margin:6px 0 18px">Every model you have built, and the next one.</p><div class="l"></div><button class="btn line" style="margin-top:20px" data-a="x">Back</button></div></div>`), l = $('.l', p)
  CASES.forEach((c, i) => { const s = G.sv.cases[c.id], lock = c.id > G.sv.n, g = s?.done ? new Case(c, s).grade()[0] : s ? 'On the bench' : lock ? 'Not yet' : 'Waiting for you'; const b = el(`<button class="tag" ${lock ? 'disabled' : ''}><em>${i + 1}</em><div><b>${lock ? 'A sealed box' : c.title}</b><span>${lock ? 'Finish the case before it' : c.place + '. ' + g}</span></div></button>`, l); b.onclick = async () => { A.play('tap'); if (s?.done) { if (!await ask('Build this model again?', 'Your finished version will be replaced.', 'Build it again')) return; delete G.sv.cases[c.id]; G.save() } await fade(true); p.remove(); play(c.id) } })
  if (G.sv.n > CASES.length) { const b = el('<button class="tag"><em>&nbsp;</em><div><b>The gate</b><span>Read the ending again</span></div></button>', l); b.onclick = async () => { await fade(true); p.remove(); await ending() } }
  $('[data-a=x]', p).onclick = () => { A.play('tap'); p.remove() }
}
const ask = (h, t, yes, no = 'Cancel') => new Promise(r => { const p = el(`<div class="page"><div><div class="mid"><h2>${h}</h2><p style="margin:10px 0 24px;color:var(--dim)">${t}</p><div style="display:grid;gap:10px"><button class="btn brass" data-y="1">${yes}</button><button class="btn line">${no}</button></div></div></div></div>`); p.onclick = e => { const b = e.target.closest('button'); if (!b) return; A.play('tap'); p.remove(); r(!!b.dataset.y) } })
// ------------------------------------------------------------ speech
function say(list, o = {}) {
  return new Promise(async done => {
    for (const q of list) if (q.who && q.who !== 'you') await portrait(q.who); if (list.some(q => q.who === 'you')) await portrait('remedios')
    const d = el('<div id="say" role="button" tabindex="0" aria-live="polite"><div></div><i class="go"></i></div>'), b = $('div', d); let i = -1, tm = 0, full = true, txt
    const next = () => {
      if (!full) { full = true; clearInterval(tm); txt.innerHTML = esc(list[i].text); d.classList.add('rdy'); return }
      if (++i >= list.length) { clearInterval(tm); d.remove(); o.end?.(); return done() }
      const q = list[i], who = q.who, nm = who === 'you' ? 'You' : who && (G.C?.d.people[who]?.name || CAST[who]?.name || ''), pic = who && !(G.st.tk?.p === who) ? por[who === 'you' ? 'remedios' : who] : null
      q.act?.(); if (q.fig && G.st.tk?.p !== q.fig) { G.st.talk(q.fig, G.geo[q.fig]) } if (G.st.tk && who === G.st.tk.p) G.st.nod(q.mood)
      b.innerHTML = `${pic ? `<img alt="" src="${pic}">` : ''}<div class="${pic ? '' : 'plain'}">${nm ? `<h4>${nm}</h4>` : ''}<p></p></div>`; txt = $('p', b); d.classList.remove('rdy')
      if (G.fast) { full = true; txt.innerHTML = esc(q.text); d.classList.add('rdy'); return }
      full = false; const raw = esc(q.text); let k = 0; const plain = raw.replace(/<[^>]+>/g, ''); txt.innerHTML = `<span></span><i class="u">${plain}</i>`; const a = txt.firstChild, u = txt.lastChild
      clearInterval(tm); let t0 = performance.now(); tm = setInterval(() => { const want = Math.floor((performance.now() - t0) / 21); if (want > k) { k = Math.min(plain.length, want); a.textContent = plain.slice(0, k); u.textContent = plain.slice(k); if (k % 3 === 0 && /\w/.test(plain[k - 1] || '')) A.voice(who) } if (k >= plain.length) { clearInterval(tm); full = true; txt.innerHTML = raw; d.classList.add('rdy') } }, 21)
    }
    d.onclick = () => { A.start(); next() }; d.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); next() } }; d.focus({ preventScroll: true }); next()
  })
}
G.geo = {}
// story scenes: figures at the bench, letters, envelopes
async function scene(id) {
  const s = STORY[id]; if (!s) return; const keep = G.mode; G.mode = 'scene'; wipe(); await fade(true); for (const q of s) for (const k of [q.fig, q.who]) if (k && k !== 'you') G.geo[k] = await load(k)
  A.music(s.music || 'desk'); A.amb('rain', s.dry ? 0 : .35); let run = []; const flush = async () => { if (run.length) { const r = run; run = []; if (r[0].fig && G.st.tk?.p !== r[0].fig) { await fade(true); G.st.talk(r[0].fig, G.geo[r[0].fig]); G.st.ins = { b: 200, t: 0 } } await fade(false); await say(r) } }
  for (const q of s) { if (q.letter || q.env) { await flush(); await page(q) } else { if (run.length && q.fig && q.fig !== run[0].fig) await flush(); run.push(q) } } await flush(); await fade(true); G.st.untalk(); G.mode = keep
}
const page = q => new Promise(async r => { A.play('paper'); const p = el(q.env ? `<div class="page"><div><div class="mid"><div class="env"><i class="pm"></i><div class="st">BILIBID<br>PRISON<br>${q.env}</div><div class="ad">Srta. Remedios Alcaraz<br>Calle Hidalgo, Quiapo<br>Manila</div></div><p style="text-align:center;margin-bottom:22px;color:var(--capiz)">${esc(q.text)}</p><button class="btn brass" style="width:100%">${q.btn || 'Put it in the drawer'}</button></div></div></div>` : `<div class="page"><div><div class="letter"><p class="typed">${esc(q.letter)}</p></div><button class="btn brass" style="margin-top:20px">${q.btn || 'Fold it away'}</button></div></div>`); ui.append($('#fx') || ''); await fade(false); $('button.btn', p).onclick = async () => { A.play('paper'); await fade(true); p.remove(); r() } })
// ------------------------------------------------------------ a case
async function play(n) {
  const d = CASES[n - 1]; G.mode = 'load'; wipe(); await fade(true); for (const k of Object.keys(por)) if (!['remedios', 'tomas'].includes(k)) delete por[k]
  const first = !G.sv.cases[d.id]; const C = G.C = new Case(d, G.sv.cases[d.id]); G.sv.cases[d.id] = C.s; const ppl = Object.keys(d.people)
  await G.st.set({ ...d.build, mins: d.mins }, ppl); G.st.focus = undefined; for (const p of ppl) await portrait(p); await portrait('remedios'); await portrait('tomas')
  G.sel = G.room = null; G.t = 0; A.music(d.music || 'case'); for (const a of ['rain', 'sea', 'crickets', 'film']) A.amb(a, d.amb?.[a] ?? (a === 'rain' && !d.amb ? .18 : 0)); G.st.ins = { b: 0, t: 0 }
  if (first) { G.mode = 'brief'; G.st.doors(0); G.st.state(0, true); const h = G.st.home; G.st.fly({ ...h, az: .42, el: .14, d: G.st.fit() * 1.12 }, 0); Object.assign(G.st.o, G.st.w); G.st.ins = { b: 190, t: 0 }; G.st.fly({ az: -.1 }, 16000); const c = el(`<div id="top"><div><h2 style="font-size:1.7em">${d.title}</h2><p>${d.place}<br>${d.date}</p></div></div>`); await fade(false); await say(d.brief); c.remove(); A.play('open'); G.st.to('doors', 1900, t => G.st.doors(t)); G.st.ins = { b: 0, t: 0 }; G.mode = 'model'; hud(); G.st.goHome(2000); G.save(); await wait(1900) }
  else { G.mode = 'model'; G.st.doors(1); hud(); G.st.goHome(0); Object.assign(G.st.o, G.st.w); await fade(false) }
  coach(); if (C.s.night && !C.s.done) accuse()
}
const pname = p => p === 'you' ? 'You' : G.C.d.people[p].name, rname = r => G.st.def.rooms.find(q => q.id === r).name, dead = t => t >= G.C.d.deadFrom ? [G.C.d.victim] : []
function hud() {
  const C = G.C, d = C.d; wipe(); const f = $('#fx'); f?.classList.remove('on')
  el(`<div id="top"><div><h2>${d.title}</h2><p id="sub"></p></div><nav><button class="ic hid" id="home" aria-label="See the whole model">${I.home}</button><button class="ic" id="hint" aria-label="Ask for a hint">${I.hint}</button><button class="ic" id="menu" aria-label="Menu">${I.menu}</button></nav></div>`)
  const k = el(`<div id="dock"><div id="chips"></div><div id="rail" style="--n:${C.T}" role="tablist" aria-label="Time of night"></div><div id="acts"><button class="btn line" id="aq">Question</button><button class="btn line" id="af">Findings</button><button class="btn brass" id="ar">Run the night</button></div></div>`)
  Object.keys(d.people).forEach(p => { const b = el(`<button class="chip" data-p="${p}"><img alt="" src="${por[p]}"><b>${pname(p)}</b><span></span></button>`, $('#chips')); b.onclick = () => { A.play('tap'); pick(G.sel === p ? null : p) } })
  d.times.forEach((t, i) => { const b = el(`<button role="tab" data-t="${i}">${t}</button>`, $('#rail')); b.onclick = () => time(i) }); const rail = $('#rail'); rail.onpointermove = e => { if (e.buttons && e.pointerType !== 'mouse' || e.buttons === 1) { const r = rail.getBoundingClientRect(); time(Math.max(0, Math.min(C.T - 1, Math.floor((e.clientX - r.left) / r.width * C.T)))) } }
  $('#home').onclick = () => { A.play('tap'); G.room = null; G.st.leave(); G.st.goHome(); sync() }; $('#menu').onclick = menu; $('#hint').onclick = hint; $('#aq').onclick = () => { A.play('tap'); people() }; $('#af').onclick = () => { A.play('tap'); findings() }; $('#ar').onclick = () => C.s.night ? accuse() : run()
  insets(); put(0); sync()
}
function insets() { const d = $('#dock'); if (d && G.mode === 'model') { const wide = innerWidth > innerHeight * 1.4 && innerHeight < 560; G.st.ins = { b: d.offsetHeight - 22, t: wide ? 30 : 62 } } }
function put(ms) { const pos = G.C.at(G.t); G.st.place(pos, { down: dead(G.t).filter(p => pos[p]), ms: ms === 0 ? 1 : undefined, land: ms !== 0 }); }
function sync() {
  const C = G.C; if (!$('#dock')) return; const c = C.at(G.t)
  for (const b of document.querySelectorAll('.chip')) { const p = b.dataset.p, r = c[p]; b.classList.toggle('on', G.sel === p); b.classList.toggle('no', !r); b.setAttribute('aria-pressed', G.sel === p); $('span', b).textContent = r ? rname(r).replace(/^the /, '') : 'where?'; $('img', b).classList.toggle('dead', dead(G.t).includes(p)) }
  for (const b of document.querySelectorAll('#rail button')) { const i = +b.dataset.t; b.classList.toggle('on', i === G.t); b.setAttribute('aria-selected', i === G.t); b.classList.toggle('full', Object.values(C.at(i)).every(Boolean)) }
  $('#af').innerHTML = `Findings <small>${C.s.found.length}/${C.evTotal()}</small>`; const nw = fresh().length; $('#aq').innerHTML = `Question${nw ? ` <small>${nw}</small>` : ''}`; $('#aq').setAttribute('aria-label', nw ? `Question, ${nw} new statements` : 'Question'); $('#ar').textContent = C.s.night ? 'Name the killer' : 'Run the night'
  $('#sub').textContent = G.st.fp ? '' : G.room ? rname(G.room)[0].toUpperCase() + rname(G.room).slice(1) + ', ' + C.d.times[G.t] : C.d.place; $('#home').classList.toggle('hid', !G.room || !!G.st.fp); for (const f of Object.values(G.st.figs)) f.userData.m.userData.u.uSel.value = f.userData.id === G.sel ? 1 : 0
  if (!G.st.fp) G.st.tray(!G.room); tip(); G.save()
}
const fresh = () => G.C.lines().filter(l => !G.C.s.heard.includes(l.id))
function time(i) { if (i === G.t || G.mode !== 'model') return; G.act = last; const from = G.st.fp && G.C.s.rec[G.st.fp.p][G.t]; G.t = i; A.play('tick'); unpop(); put(); G.st.state(i); if (G.st.fp) { if (G.C.s.rec[G.st.fp.p][i] !== from) back(); else { G.st.figs[G.st.fp.p].visible = false; fpbar(); sight() } } sync() }
function pick(p) { if (G.mode !== 'model' || G.st.fp) return; unpop(); G.sel = p; if (p) { const r = G.C.at(G.t)[p]; if (G.room && r !== G.room) { G.room = null; G.st.goHome() } if (r) pop(p) } sync() }
function tip(t) {
  $('.tip')?.remove(); if (G.mode !== 'model' || G.st.fp || $('.sheet') || $('#say')) return; if (!t && G.sel && !G.C.s.night) { const pin = G.C.pinned(G.sel, G.t), r = G.C.at(G.t)[G.sel]; t = pin ? `That is where ${pname(G.sel)} was found.` : `Tap a room to put ${pname(G.sel)} ${r ? 'somewhere else' : 'there'} at ${G.C.d.times[G.t]}.` } t = t || G.tipq; if (!t) return
  const n = el(`<div class="tip">${esc(t)}</div>`); n.style.bottom = ($('#dock').offsetHeight + 2) + 'px'
}
function coach() { const C = G.C; if (C.d.id !== 1) { G.tipq = null; return tip() } const s = C.s; G.tipq = !s.heard.length ? 'Start by questioning somebody.' : !s.found.length && !G.room ? 'Tap a room to look inside it.' : !s.found.length ? 'The brass rings are things worth a closer look.' : s.found.length && !s.broken.length && s.found.length < 4 ? 'Drag to turn the model. Pinch to come closer.' : null; tip() }
// ---- rings over things not yet examined
function dots() {
  const on = G.mode === 'model' && G.room && !G.st.fp && !$('.sheet') && !$('#say') && !$('.page') && G.sv.opt.marks, D = G.D ||= {}; if (!on) { for (const k in D) { D[k].remove(); delete D[k] } return }
  const b = G.st.room(G.room).b
  for (const [id, e] of Object.entries(G.st.ev)) { const p = e.m.getWorldPosition(new T.Vector3()); p.y += e.cy ?? .1; const l = e.m.position, inr = l.x > b[0] - .1 && l.x < b[0] + b[3] + .1 && l.y > b[1] - .1 && l.y < b[1] + b[4], show = inr && e.m.visible && G.C.evOn(id) && !G.C.s.found.includes(id); if (!show) { D[id]?.remove(); delete D[id]; continue } const s = G.st.scr(p); D[id] ||= el('<i class="dot"></i>'); D[id].style.left = s[0] + 'px'; D[id].style.top = s[1] + 'px' }
}
// ---- the small menu over a figure
function pop(p) { unpop(); const C = G.C, pin = C.pinned(p, G.t), isDead = dead(G.t).includes(p); const n = el(`<div id="pop">${isDead ? '' : '<button class="btn" data-a="s">Stand here</button>'}${p === C.d.victim || C.d.people[p].mute ? '' : '<button class="btn" data-a="q">Question</button>'}${pin || C.s.night ? '' : '<button class="btn" data-a="r">Take out</button>'}</div>`); if (!n.children.length) { n.remove(); return } G.pop = { p, n }; popAt(); n.onclick = e => { const a = e.target.closest('button')?.dataset.a; A.play('tap'); unpop(); if (a === 's') stand(p); if (a === 'q') { G.sel = null; interview(p) } if (a === 'r') { C.put(p, G.t, null); put(); G.sel = null; sync() } } }
function popAt() { const q = G.st.scr(G.st.figs[G.pop.p].position.clone().add(new T.Vector3(0, 1.85, 0))), w = G.pop.n.offsetWidth / 2 + 8; G.pop.n.style.left = Math.min(innerWidth - w, Math.max(w, q[0])) + 'px'; G.pop.n.style.top = Math.max(120, q[1]) + 'px' }
const unpop = () => { G.pop?.n.remove(); G.pop = null }
// ---- stand where they stood
function stand(p) {
  const r = G.C.at(G.t)[p]; if (!r) return; G.sel = null; G.st.flush(); const s = G.C.d.sights.find(s => s.who === p && s.room === r && (s.t === undefined || s.t === G.t)) || G.C.d.sights.find(s => s.who === p && s.room === r)
  A.play('enter'); G.st.enter(p, s?.yaw ?? null, s?.pitch ?? 0, s?.fov ?? 62); $('#acts').classList.add('hid'); $('#chips').classList.add('hid'); sync(); fpbar(); sight()
}
function fpbar() { $('#fpb')?.remove(); const p = G.st.fp.p, n = el(`<div id="fpb"><div style="display:flex;gap:14px;align-items:center;justify-content:space-between"><p style="font-size:1.02em">Where ${pname(p)} stood at ${G.C.d.times[G.t]}</p><button class="btn brass">Step back</button></div></div>`, $('#dock')); $('button', n).onclick = () => { A.play('tap'); back() } }
function sight() { clearTimeout(G.sg); const f = G.st.fp, r = G.C.at(G.t)[f.p], s = G.C.d.sights.find(s => s.who === f.p && s.room === r && (s.t === undefined || [].concat(s.t).includes(G.t)) && G.C.evOn(s.gives)); if (!s || G.C.s.found.includes(s.gives)) return; if (s.also && Object.entries(s.also).some(([p, q]) => G.C.at(G.t)[p] !== q)) { G.sg = setTimeout(() => G.st.fp === f && sheet('Something is missing', '', `<p style="padding-bottom:14px">${esc(s.miss)}</p>`, { close: () => sync() }), G.fast ? 0 : 1600); return } G.sg = setTimeout(() => { if (G.st.fp === f) { G.st.to('look', 900, t => { f.yaw += (s.yaw - f.yaw) * t * .2; f.pitch += ((s.pitch || 0) - f.pitch) * t * .2 }); discover(s.gives) } }, G.fast ? 0 : 2200) }
function back() { clearTimeout(G.sg); if (!G.st.fp) return; const o = G.st.pre; G.st.leave(); Object.assign(G.st.w, o); $('#fpb')?.remove(); $('#acts')?.classList.remove('hid'); $('#chips')?.classList.remove('hid'); $('.sheet')?.remove(); put(); sync() }
// ---- sheets
function sheet(h, sub, body, o = {}) { $('.sheet')?.remove(); unpop(); $('.tip')?.remove(); const s = el(`<section class="sheet ${o.cls || ''}" role="dialog" aria-label="${h}"><header><div><h3>${h}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" aria-label="${o.back ? 'Back' : 'Close'}">${o.back ? I.back : I.x}</button></header><div class="scroll">${body}</div></section>`); const close = () => { s.remove(); o.close ? o.close() : sync() }; s.close = close; $('.x', s).onclick = () => { A.play('paper'); close() }; A.play('paper'); return s }
function examine(id) { G.sel = null; const e = G.C.d.evidence[id]; if (!e || !G.C.evOn(id)) return; if (G.st.ev[id]) { G.st.lookEv(id); G.st.ins = wide() ? { b: 0, t: 0, r: Math.min(460, innerWidth * .52) } : { b: 250, t: 40 } } discover(id) }
function discover(id) { const nw = G.C.find(id), e = G.C.d.evidence[id]; if (nw) A.play('find'); const s = sheet(e.name, '', `<p>${esc(e.text)}</p>`, { cls: 'card', close: () => { insets(); if (!G.st.fp) { if (G.room) G.st.lookRoom(G.room); else G.st.goHome() } sync(); coach() } }); s.style.setProperty('--mh', '46%'); G.save(); return s }
function findings() {
  const C = G.C, s = sheet('Findings', `${C.s.found.length} of ${C.evTotal()}`, C.s.found.length ? C.s.found.map(id => `<div class="item"><b>${C.d.evidence[id].name}</b><span>${esc(C.d.evidence[id].text)}</span></div>`).join('') : '<p class="muted" style="padding-bottom:12px">Nothing yet. Tap a room in the model, then tap anything that looks out of place.</p>')
}
function people() {
  const C = G.C, s = sheet('Who do you want to question?', '', Object.entries(C.d.people).filter(([p, q]) => p !== C.d.victim && !q.mute).map(([p, q]) => { const n = C.lines(p).filter(l => !C.s.heard.includes(l.id)).length; return `<button class="item p" data-p="${p}"><img alt="" src="${por[p]}"><div><b>${q.full}</b><span>${q.job}${n ? `. ${C.s.met.includes(p) ? 'Something new to say' : 'Not questioned yet'}` : ''}</span></div></button>` }).join(''))
  s.onclick = e => { const p = e.target.closest('[data-p]')?.dataset.p; if (p) { A.play('tap'); s.remove(); interview(p) } }
}
// ---- interview
const wide = () => innerWidth >= 900 || innerWidth / innerHeight > 1.3, tins = () => wide() ? { b: 0, t: 0, r: Math.min(460, innerWidth * .52) } : { b: Math.round(innerHeight * .5), t: 0 }
async function interview(p) {
  const C = G.C; if (p === C.d.victim || C.d.people[p].mute) return; if (G.st.fp) back(); G.mode = 'talk'; $('#dock').classList.add('hid'); $('#top').classList.add('hid'); $('.tip')?.remove(); unpop(); G.sel = null; G.st.flush(); G.st.talk(p); A.music('talk'); A.hello(p); G.st.ins = tins(); if (!C.s.met.includes(p)) C.s.met.push(p); G.st.nod(C.d.people[p].mood || 'calm'); stmts(p)
}
function endTalk() { G.st.untalk(); G.mode = 'model'; $('#dock')?.classList.remove('hid'); $('#top')?.classList.remove('hid'); A.music(G.C.d.music || 'case'); insets(); put(0); G.st.flush(); sync(); coach() }
function stmts(p, openId) {
  const C = G.C, L = C.lines(p), nw = C.s.heard.some(h => C.line(h)?.by === p) ? L.filter(l => !C.s.heard.includes(l.id)).map(l => l.id) : [], s = sheet(C.d.people[p].full, C.d.people[p].job, '', { close: endTalk }); s.style.setProperty('--mh', '54%'); const b = $('.scroll', s); 
  const draw = open => { b.innerHTML = L.map(l => { const cut = C.s.broken.includes(l.id), ok = l.claim && !cut && C.agrees(l.id); return `<div class="stmt ${cut ? 'cut' : ''} ${nw.includes(l.id) ? 'new' : ''}"><button data-l="${l.id}" style="width:100%" aria-expanded="${open === l.id}"><span class="typed">${esc(l.text)}</span>${ok ? '<span class="ok">The model agrees with this</span>' : ''}</button>${open === l.id && !cut ? `<div class="row">${l.claim ? `<button class="sbtn" data-a="see">Show me</button>${C.s.night ? '' : `<button class="sbtn f" data-a="take" ${ok ? 'disabled' : ''}>Place as told</button>`}` : ''}<button class="sbtn r" data-a="no">Challenge</button></div>` : ''}</div>` }).join('') + (C.s.heard.length < 3 ? '<p class="sub">Tap a sentence to place it in the model, or to challenge it.</p>' : '') }
  draw(openId); for (const l of L) if (!C.s.heard.includes(l.id)) C.s.heard.push(l.id); G.save()
  b.onclick = e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.l) { A.play('tap'); openId = openId === t.dataset.l ? null : t.dataset.l; G.st.nod(C.d.people[p].mood || 'calm'); draw(openId); const o = $('[aria-expanded=true]', b); o?.parentElement.scrollIntoView({ block: 'nearest' }); return } const a = t.dataset.a; if (a === 'take') { C.accept(openId); A.play('place', .8); G.save(); draw(openId) } if (a === 'see') { A.play('tap'); show(p, openId) } if (a === 'no') { A.play('tap'); challenge(p, openId) } }
}
// the statement acted out in the model, as pale ghosts
async function show(p, id) {
  const C = G.C, l = C.line(id); $('.sheet')?.remove(); G.st.untalk(); G.mode = 'ghost'; G.st.ins = { b: 150, t: 30 }; G.st.goHome(0); Object.assign(G.st.o, G.st.w); const who = [...new Set(l.claim.map(c => c.who))], ts = [...new Set(l.claim.flatMap(c => c.t))].sort(); const n = el(`<div id="say"><div><div class="plain"><h4></h4><p class="typed" style="color:#cfc8f2;font-size:1em">${esc(l.text)}</p></div></div><i class="go"></i></div>`); n.classList.add('rdy'); let i = 0
  const g = v => who.forEach(w => { G.st.figs[w].userData.m.userData.u.uGhost.value = v }), step = () => { const t = ts[i], pos = { ...C.at(t) }; for (const c of l.claim) if (c.t.includes(t)) pos[c.who] = c.room; G.st.place(pos, { down: dead(t).filter(q => pos[q]) }); G.st.state(t); A.play('tick'); $('h4', n).textContent = `${C.d.times[t]}, as ${pname(p)} tells it` }
  g(1); step(); const end = () => { clearInterval(tm); g(0); n.remove(); G.mode = 'talk'; G.st.state(G.t); put(0); G.st.flush(); G.st.talk(p); G.st.ins = tins(); stmts(p, id) }, adv = () => { if (++i < ts.length) step(); else end() }, tm = setInterval(adv, 1900); n.onclick = end
}
function challenge(p, id) {
  const C = G.C, l = C.line(id), oth = C.lines().filter(q => q.id !== id && !C.s.broken.includes(q.id) && C.s.heard.includes(q.id)); const s = sheet('What proves it wrong?', '', `<p class="typed" style="padding-bottom:6px">${esc(l.text)}</p>${C.s.found.length ? '<p class="sub">Your findings</p>' : ''}${C.s.found.map(f => `<button class="item" data-x="${f}"><b>${C.d.evidence[f].name}</b><span>${esc(C.d.evidence[f].text)}</span></button>`).join('')}${oth.length ? '<p class="sub">What has been said</p>' : ''}${oth.map(q => `<button class="item" data-x="${q.id}"><b>${pname(q.by)}</b><span class="typed">${esc(q.text)}</span></button>`).join('')}${!oth.length && !C.s.found.length ? '<p class="sub">You have nothing to put against it yet. Look through the rooms, or hear somebody else first.</p>' : ''}`, { back: 1, close: () => stmts(p, id) }); s.style.setProperty('--mh', '62%')
  s.onclick = async e => { const x = e.target.closest('[data-x]')?.dataset.x; if (!x) return; s.remove(); const r = C.challenge(id, x); G.save(); if (r.ok) { A.play('break'); G.st.sh = .5; G.st.ins = { b: 200, t: 0 }; await say(r.br.say); A.play('pen') } else if (r.near) { await say([{ who: 'you', text: r.near }]) } else { A.play('wrong'); G.st.ins = { b: 200, t: 0 }; const D = C.d.people[p].deny || ['That does not prove anything.', 'I do not see what one has to do with the other.', 'You will have to do better than that.']; await say([{ who: p, mood: 'sly', text: D[C.s.slips % D.length] }]) } G.st.ins = tins(); G.st.nod('calm'); stmts(p, r.ok ? null : id) }
}
// ---- checking the whole night
async function run() {
  const C = G.C, e = C.empty(); if (e) { A.play('wrong'); const t = C.d.times.findIndex((_, i) => Object.values(C.at(i)).some(r => !r)), w = Object.entries(C.at(t)).filter(([, r]) => !r).map(([p]) => pname(p)); if (G.room) { G.room = null; G.st.goHome() } time(t); sync(); return tip(`${w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w.at(-1) + ' have' : w[0] + ' has'} no place yet at ${C.d.times[t]}.`) }
  G.mode = 'cin'; G.room = null; G.sel = null; unpop(); $('.tip')?.remove(); $('#dock').classList.add('hid'); G.st.ins = { b: 60, t: 60 }; G.st.goHome(700); const n = el('<div id="cin"><div class="h"></div><p></p></div>'); A.play('wind')
  for (let t = 0; t < C.T; t++) { G.t = t; $('.h', n).textContent = C.d.times[t]; put(); G.st.state(t); A.play('tick'); await wait(1050) } const r = C.run(); n.remove(); G.mode = 'model'; $('#dock').classList.remove('hid'); insets(); sync(); G.st.goHome(600)
  if (r.ok) { A.play('solved'); await say([{ who: 'you', text: 'It holds. Everybody is where they have to be, and every lie has somewhere to fall.' }]); accuse() } else { A.play('wrong'); await say([{ who: 'you', text: r.wrong <= 2 ? 'Almost. One or two of these figures are somewhere they could not have been.' : r.wrong <= 4 ? 'No. Three or four of these places are wrong. Somebody\'s word is still standing in for the truth.' : 'This is their story, not the night. Too much of it cannot be true.' }]); sync() }
}
function accuse() {
  const C = G.C, k = C.d.accuse, a = { who: null, how: null, why: null }, lab = { who: () => a.who ? C.d.people[a.who].full : 'Who', how: () => a.how ? k.how.opts[a.how] : 'what', why: () => a.why ? k.why.opts[a.why] : 'why' }; const sus = Object.keys(C.d.people).filter(p => p !== C.d.victim && !C.d.people[p].never)
  const draw = () => { const s = sheet('Name the killer', '', `<p class="acc"><button data-k="who" class="${a.who ? '' : 'un'}">${lab.who()}</button> ${k.verb || 'killed ' + C.d.people[C.d.victim].full} ${k.how.q} <button data-k="how" class="${a.how ? '' : 'un'}">${lab.how()}</button>, ${k.why.q} <button data-k="why" class="${a.why ? '' : 'un'}">${lab.why()}</button>.</p><button class="sbtn f" style="width:100%;min-height:50px;text-align:center" data-go="1" ${a.who && a.how && a.why ? '' : 'disabled'}>Tell the lieutenant</button>`); s.onclick = e => { const t = e.target.closest('button'); if (t?.dataset.k) { A.play('tap'); choose(t.dataset.k) } else if (t?.dataset.go) { s.remove(); verdict(a) } } }
  const choose = q => { const O = q === 'who' ? Object.fromEntries(sus.map(p => [p, C.d.people[p].full])) : k[q].opts, ks = Object.keys(O).sort((x, y) => O[x] < O[y] ? -1 : 1); const s = sheet({ who: 'Who did it?', how: 'With what?', why: 'Why?' }[q], '', ks.map(o => q === 'who' ? `<button class="item p" data-o="${o}"><img alt="" src="${por[o]}"><b>${O[o]}</b></button>` : `<button class="item" data-o="${o}"><b>${O[o][0].toUpperCase() + O[o].slice(1)}</b></button>`).join(''), { back: 1, close: draw }); s.onclick = e => { const o = e.target.closest('[data-o]')?.dataset.o; if (o) { A.play('tap'); a[q] = o; draw() } } }
  draw()
}
async function verdict(a) {
  const C = G.C, r = C.accuse(a); G.save(); if (!r.ok) { A.play('wrong'); await say([{ who: 'tomas', text: r.bad.includes('who') ? `${C.d.people[a.who].full}? Look at where your own model puts ${C.d.people[a.who].fem ? 'her' : 'him'} when ${C.d.people[C.d.victim].name} died. I will not hang somebody on that.` : r.bad.length > 1 ? 'You have the right person. But the judge will ask me how and why, and those two answers will not survive him.' : r.bad[0] === 'how' ? 'The person and the reason, yes. Not the weapon. Look at it again.' : 'The person and the weapon, yes. But that is not the reason. Look at it again.' }]); return accuse() }
  await reveal(); await solved()
}
async function reveal() {
  const C = G.C, S = C.d.reveal, s = G.st; G.mode = 'cin'; G.sel = G.room = null; wipe(); A.music('reveal'); s.ins = { b: 0, t: 0 }; const n = el('<div id="cin" role="button" tabindex="0"><div class="h"></div><p aria-live="polite"></p></div>'); let down = []
  for (const q of S) {
    n.style.visibility = 'hidden'; const pos = { ...Object.fromEntries(Object.keys(C.d.people).map(p => [p, C.d.truth[p][q.t]])), ...(q.pos || {}) }; if (q.down) down = q.down; else if (C.d.truth && q.t >= C.d.deadFrom) down = [C.d.victim]; G.t = q.t; s.state(q.t); s.wear(q.wear); s.place(pos, { glide: 1, ms: 1200, down, land: false }); s.focus = .28; s.lookRoom(q.room, { az: q.az, el: q.el ?? .14, ms: 1700, x: q.x }); s.w.d *= q.z || 1
    await wait(q.fx ? 900 : 700); n.style.visibility = ''; $('.h', n).textContent = C.d.times[q.t]; $('p', n).innerHTML = esc(q.text); if (q.fx === 'blow') { A.play('blow'); s.sh = 1.2; U.uFlash.value = 1.4; s.to('fl', 700, t => { U.uFlash.value = 1.4 * (1 - t) }) } else if (q.fx === 'song') A.music('song'); else if (q.fx) { A.play(q.fx); q.do?.(s) }
    const tm = s.w.az; s.to('drift', 9000, t => { if (G.mode === 'cin') s.w.az = tm + t * .12 }); await new Promise(r => { const k = setTimeout(go, G.fast ? 0 : 2600 + q.text.length * 52); function go() { clearTimeout(k); n.onclick = n.onkeydown = null; r() } const t0 = performance.now(); n.onclick = n.onkeydown = () => performance.now() - t0 > 500 && go() })
  }
  n.remove(); s.wear(); s.focus = undefined; G.mode = 'scene'; s.goHome(1600); s.ins = { b: 190, t: 0 }; await say(C.d.close)
}
async function solved() {
  const C = G.C, [g, gt] = C.grade(), id = C.d.id; G.sv.n = Math.max(G.sv.n, id + 1); G.save(); A.play('solved'); const p = el(`<div class="page"><div><div class="mid"><p style="color:var(--dim)">${C.d.title}</p><div class="stampt" style="margin:6px 0 8px">${g}</div><p>${gt}</p><p style="color:var(--dim);margin:16px 0 26px">${C.s.slips ? `${C.s.slips} false ${C.s.slips > 1 ? 'steps' : 'step'}` : 'No false steps'}, ${C.s.hints ? `${C.s.hints} ${C.s.hints > 1 ? 'hints' : 'hint'}` : 'no hints'}, ${C.s.found.length} of ${C.evTotal()} findings.</p><button class="btn brass" style="width:100%">${id < CASES.length ? 'Put the model away' : 'Go to the gate'}</button></div></div></div>`)
  await new Promise(r => { $('button', p).onclick = () => { A.play('tap'); r() } }); await fade(true); p.remove(); if (id < CASES.length) { if (!G.sv.seen['after' + id]) { await scene('after' + id); G.sv.seen['after' + id] = 1; G.save() } play(id + 1) } else await ending()
}
async function ending() { await scene('ending'); const p = el(`<div class="page" style="background:#0b1517"><div><div class="mid"><h2>Small Hours</h2><p style="margin:14px 0 26px">${esc(STORY.credits)}</p><button class="btn brass" style="width:100%">Back to the workbench</button></div></div></div>`); ui.append($('#fx') || ''); await fade(false); $('button', p).onclick = async () => { await fade(true); await title(); await fade(false) } }
// ---- help and menus
async function hint() { const C = G.C, h = C.hint(); if (!h) return; A.play('tap'); const k = (C.s.hk ||= {}), id = h[0], lv = k[id] || 0; const s = sheet('A nudge from the lieutenant', '', h.slice(0, lv).map(t => `<p style="padding-bottom:12px">${esc(t)}</p>`).join('') + (lv < h.length ? `<button class="sbtn f" style="width:100%;min-height:50px;text-align:center">${['Give me a nudge', 'Say a little more', 'Just tell me'][lv]}</button><p class="sub">The first nudge is free. After that, hints count toward how clean your work is, and nothing else.</p>` : '')); const b = $('.sbtn', s); if (b) b.onclick = () => { k[id] = lv + 1; if (lv) C.s.hints++; G.save(); hint() } }
function menu() { A.play('tap'); const s = sheet('Menu', '', `<button class="item" data-a="how"><b>How this works</b></button><button class="item" data-a="set"><b>Settings</b></button><button class="item" data-a="re"><b>Start this case again</b></button><button class="item" data-a="out"><b>Leave the workbench</b><span>Your progress is saved on this device.</span></button>`); s.onclick = async e => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; A.play('tap'); s.remove(); if (a === 'set') settings(); if (a === 'how') how(); if (a === 'out') { if (G.st.fp) back(); await fade(true); await title(); await fade(false) } if (a === 're' && await ask('Start this case again?', 'The figures go back in the tray and your findings are cleared.', 'Start again')) { if (G.st.fp) back(); delete G.sv.cases[G.C.d.id]; G.save(); play(G.C.d.id) } } }
function how() { sheet('How this works', '', `${[['Question', 'Hear what each person says. Tap a sentence to place it in the model, or to challenge it with something that proves it false.'], ['Look', 'Tap a room to come closer. Tap anything with a brass ring to examine it.'], ['Place', 'Tap a person below, then a room, to say where they were at that time. You can also drag a figure to another room.'], ['Stand here', 'Tap a figure in the model to see the room through their eyes. People are often honest about things they could not have seen.'], ['Run the night', 'When everyone has a place at every time, run it. If nothing contradicts, you can name the killer.']].map(([a, b]) => `<div class="item"><b>${a}</b><span>${b}</span></div>`).join('')}`) }
function settings() {
  const o = G.sv.opt, s = sheet('Settings', '', `<label class="set">Music<input type="range" min="0" max="1" step=".05" value="${o.music}" data-k="music"></label><label class="set">Sounds<input type="range" min="0" max="1" step=".05" value="${o.sound}" data-k="sound"></label><label class="set">Text size<input type="range" min=".9" max="1.3" step=".05" value="${o.text}" data-k="text"></label><div class="set"><span>Ring the things worth examining</span><button class="sw" role="switch" aria-label="Ring the things worth examining" aria-checked="${o.marks}"></button></div>${G.mode === 'title' ? '<div class="set"><span>Forget all progress</span><button class="sbtn r">Erase</button></div>' : ''}`, { close: () => G.C && sync() }); s.oninput = e => { const k = e.target.dataset.k; if (k) { o[k] = +e.target.value; opts(); A.start() } }; $('.sw', s).onclick = e => { o.marks = !o.marks; e.target.setAttribute('aria-checked', o.marks); A.play('tap'); opts() }
  const r = $('.sbtn.r', s); if (r) r.onclick = async () => { s.remove(); if (await ask('Forget all progress?', 'Every case goes back in its box. This cannot be undone.', 'Erase it')) { try { localStorage.removeItem(KEY) } catch {} location.reload() } }
}
// ------------------------------------------------------------ touch, mouse, keys
function input() {
  const c = $('#c'), P = new Map(); let d0 = 0, mv = 0, drag = null, sx, sy
  c.onpointerdown = e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); G.act = last; mv = 0; sx = e.clientX; sy = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); mv = 99; drag = null } else if (G.mode === 'model' && !G.st.fp && !G.C.s.night) { const f = G.st.pickFig(sx, sy); drag = f && !G.C.pinned(f, G.t) ? { f } : null } }
  c.onpointermove = e => {
    const q = P.get(e.pointerId); if (!q) return; G.act = last; const dx = e.clientX - q[0], dy = e.clientY - q[1]; P.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (!['model', 'title', 'brief', 'talk', 'ghost'].includes(G.mode)) return
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) G.st.zoom(G.st.fp ? d0 / d : d0 / d); d0 = d; G.st.pan(dx / 2, dy / 2); return }
    if (G.mode === 'talk') { const k = G.st.tk; if (k) { k.f.rotation.y += dx * .008; G.st.dirty = 1 } return } if (G.mode === 'title') { G.st.w.az = Math.max(-.7, Math.min(.7, G.st.w.az - dx * .003)); return }
    if (drag && mv > 9) { unpop(); const s = G.st, f = s.figs[drag.f]; if (!drag.on) { drag.on = 1; A.play('lift', .6); G.sel = drag.f; sync(); tip('Let go over a room.') } const r = s.ray(e.clientX, e.clientY - 34), pl = new T.Plane(new T.Vector3(0, 0, 1), -(s.bb.max.z + .5)), v = r.ray.intersectPlane(pl, new T.Vector3()); if (v) { s.an = s.an.filter(a => a.id !== 'F' + drag.f); f.position.set(v.x, v.y - .9, v.z); f.rotation.set(0, 0, dx * .01); s.dirty = 1 } return }
    if (mv > 6) G.st.orbit(dx, dy)
  }
  const up = e => {
    if (!P.has(e.pointerId)) return; P.delete(e.pointerId); d0 = 0; if (drag?.on) { const f = drag.f, r = G.st.pickRoom(e.clientX, e.clientY - 34) || G.st.pickRoom(e.clientX, e.clientY); drag = null; G.sel = null; if (e.type === 'pointerup') G.C.put(f, G.t, r); put(); sync(); coach(); return } drag = null
    if (mv < 10 && e.type === 'pointerup') tap(e.clientX, e.clientY)
  }
  c.onpointerup = up; c.onpointercancel = up; c.onwheel = e => { e.preventDefault(); G.act = last; if (G.mode === 'model') G.st.zoom(Math.exp(e.deltaY * .0011)) }; c.addEventListener('wheel', e => e.preventDefault(), { passive: false })
  document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault())
  for (const t of ['click', 'touchend', 'keydown']) addEventListener(t, () => A.start(), { passive: true })
  addEventListener('keydown', e => { if (G.mode !== 'model' || $('.page')) { if (e.key === 'Escape') $('.sheet .x')?.click(); return } if (e.key === 'ArrowRight') time(Math.min(G.C.T - 1, G.t + 1)); if (e.key === 'ArrowLeft') time(Math.max(0, G.t - 1)); if (e.key === 'Escape') { const s = $('.sheet .x'); s ? s.click() : G.st.fp ? back() : G.room ? $('#home').click() : pick(null) } })
  document.addEventListener('visibilitychange', () => A.hide(document.hidden))
}
function tap(x, y) {
  if (G.mode !== 'model') return; const s = $('.sheet'); if (s) { s.close(); return } if (G.st.fp) return
  if (G.sel && !G.C.s.night) { const r = G.st.pickRoom(x, y), f = G.st.pickFig(x, y); if (f === G.sel) return pick(null); if (r) { const p = G.sel; if (G.C.put(p, G.t, r)) { G.sel = null; unpop(); put(); sync(); coach() } else { A.play('wrong'); G.sel = null; unpop(); sync() } return } unpop(); G.sel = null; sync(); return }
  const ev = G.st.pickEv(x, y, G.room ? 34 : 18, G.room), f = G.st.pickFig(x, y); if (ev && G.C.evOn(ev) && (G.room || !f)) return examine(ev); if (f) { A.play('lift', .5); return pick(f) }
  const r = G.st.pickRoom(x, y); unpop(); G.sel = null; if (r && r !== G.room) { A.play('tap'); G.room = r; G.st.lookRoom(r); sync(); coach() } else sync()
}
Object.assign(G, { A, play, scene, title, ending, interview, stmts, time, pick, tap, stand, back, run, accuse, verdict, findings, examine, sync, Case, CASES, hud, put, reveal, cabinet, U })
boot().catch(e => { console.error(e); $('#load').innerHTML = `<p>The model would not open.</p><p style="font-size:.9em">${String(e.message || e).slice(0, 140)}</p><button class="btn line" onclick="location.reload()">Try again</button>` })
