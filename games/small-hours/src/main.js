import * as T from 'three'
import { Stage } from './stage.js'
import { U } from './gfx.js'
import { load, figure } from './figs.js'
import { Hud } from './hud.js'
import { Inspect } from './inspect.js'
import { Case } from './logic.js'
import { HALF, GONE, VAGUE, ALONE, THROWN, HOLDS } from './words.js'
import { CASES } from './cases/index.js'
import { STORY, CAST } from './story.js'
import { A } from './audio.js'
import { WRONG, NIGHT } from './words.js'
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
  const bar = $('#load b'), st = G.st = new Stage($('#c')); st.hud = new Hud(st); st.insp = new Inspect(st); st.voice = () => G.vo?.on ? [G.vo.amp(), true] : G.sim > 0 ? [.25 + .6 * Math.abs(Math.sin(st.t * 17) * Math.sin(st.t * 7.3)), true] : [0, false]; const fit = () => { st.resize(innerWidth, innerHeight); if (st.hud.ppl) { st.hud.build(); lay() } if (G.mode === 'model' && !st.fp && !st.tk) { insets(); G.room ? st.lookRoom(G.room, { ms: 200 }) : st.goHome(200) } if (G.mode === 'title') titleCam(0) }
  fit(); addEventListener('resize', () => { clearTimeout(G.rz); G.rz = setTimeout(fit, 120) }); opts(); input(); bar.style.transform = 'scaleX(.3)'
  $('#c').addEventListener('webglcontextlost', e => { e.preventDefault(); wipe(); el('<div class="page"><div><div class="mid"><h2>The lamp went out</h2><p style="margin:10px 0 24px;color:var(--dust)">Your device took the graphics away from the game. Your progress is saved.</p><button class="plate" style="width:100%" onclick="location.reload()">Light it again</button></div></div></div>') })
  st.onLand = () => A.play('place', .5)
  await Promise.all([document.fonts.load('18px Goudy'), document.fonts.load('16px Typed')]).catch(() => {}); bar.style.transform = 'scaleX(.55)'
  await Promise.all(['20px Goudy', 'italic 20px Goudy', '20px Typed', '700 20px Typed'].map(f => document.fonts?.load(f).catch(() => {}))); await title(); bar.style.transform = 'scaleX(1)'; loop(); await wait(250); const l = $('#load'); l.style.opacity = 0; setTimeout(() => l.remove(), 600); window.READY = 1
}
let last = 0, acc = 0, n = 0, skip = 0
function loop(ms = 0) {
  if (!G.hold) requestAnimationFrame(loop); const dt = Math.min(.05, (ms - last) / 1000 || .016); if (document.hidden) return; const st = G.st
  const idle = ms - (G.act || 0) > 2500 && !st.an.length && G.mode !== 'cin' && G.mode !== 'title' && !st.tk && G.mode !== 'inspect'; if (idle && (skip = !skip)) return
  const raw = ms - last; last = ms; if (!idle && raw < 200 && raw > 0 && !G.hold) { acc += raw; if (++n === 50) { const a = acc / n; if (a > 27 && st.G.scale > .6) { st.G.scale = Math.max(.6, st.G.scale * .84); st.resize(innerWidth, innerHeight) } acc = n = 0 } }
  st.frame(ms, dt); dots(); if (G.pop) popAt()
}
G.step = (k = 1, dt = .4) => { G.hold = true; for (let i = 0; i < k; i++) { last += dt * 1000; G.st.frame(last, dt) } dots(); if (G.pop) popAt() }
if (G.sv.sv !== 3) { G.sv.shots = {}; G.sv.sv = 3 }
function opts() { const o = G.sv.opt; document.documentElement.style.setProperty('--fs', o.text); A.vol(o.music, o.sound); G.save() }
const fade = async (on) => { let f = $('#fx') || el('<div id="fx"></div>'); ui.append(f); f.getBoundingClientRect(); f.classList.toggle('on', on); await wait(320) }
const wipe = () => { for (const c of [...ui.children]) if (c.id !== 'fx') c.remove(); G.pop = null }
// ------------------------------------------------------------ title
function titleCam(ms) { const s = G.st, p = s.G.cam.aspect < 1; s.ins = { b: 0, t: 0 }; const w = p ? 9.4 : 17, tn = Math.tan(Math.PI / 12); s.fly({ tx: p ? .1 : -2.6, ty: p ? 4.0 : 4.9, tz: 0, el: p ? .03 : .02, az: -.3, d: Math.max(w / 2 / tn / s.G.cam.aspect, 12.5 / 2 / tn) + 2 }, ms); s.focus = p ? .5 : .55 }
const st0 = () => { G.st.hud.to = G.st.hud.on = 0; G.st.hud.slide?.(); A.hush() }
async function title() {
  G.mode = 'title'; G.C = null; const { sign, TITLE } = await import('./title.js'); G.st.sign = sign; await G.st.set(TITLE, []); G.st.sign = null; G.st.doors(0); TITLE.night(G.st); titleCam(0); Object.assign(G.st.o, G.st.w); A.music('title'); A.amb('rain', .5)
  st0(); wipe(); const had = Object.keys(G.sv.cases).length, all = G.sv.n > CASES.length, t = el(`<div id="title"><h1>Small Hours</h1><div class="m"><button class="plate big" data-a="go">${all ? 'The cabinet' : had ? 'Carry on' : 'Come in'}</button><button class="plate" data-a="cases">Cases</button><button class="plate" data-a="set">Settings</button></div></div>`)
  t.onclick = async e => { const a = e.target.closest('button')?.dataset.a; if (!a) return; A.start(); A.play('tap'); if (a === 'set') return settings(); if (a === 'cases' || all) return cabinet(); await fade(true); if (!G.sv.seen.open) { await scene('open'); G.sv.seen.open = 1; G.save() } play(Math.min(G.sv.n, CASES.length)) }
}
function cabinet() {
  const p = el(`<div class="page"><div><h2>The cabinet</h2><p style="color:var(--dust);margin:6px 0 18px">Every model you have built, and the next one.</p><div class="l"></div><button class="tab" style="margin-top:20px" data-a="x">Back</button></div></div>`), l = $('.l', p)
  CASES.forEach((c, i) => { const s = G.sv.cases[c.id], lock = c.id > G.sv.n, g = s?.done ? new Case(c, s).grade()[0] : s ? 'On the bench' : lock ? 'Not yet' : 'Waiting for you'; const b = el(`<button class="tag" ${lock ? 'disabled' : ''}><em>${i + 1}</em><div><b>${lock ? 'A sealed box' : c.title}</b><span>${lock ? 'Finish the case before it' : c.place + '. ' + c.level + '. ' + g}</span></div></button>`, l); b.onclick = async () => { A.play('tap'); if (s?.done) { if (!await ask('Build this model again?', 'Your finished version will be replaced.', 'Build it again')) return; delete G.sv.cases[c.id]; G.save() } await fade(true); p.remove(); play(c.id) } })
  if (G.sv.n > CASES.length) { const b = el('<button class="tag"><em>&nbsp;</em><div><b>The gate</b><span>Read the ending again</span></div></button>', l); b.onclick = async () => { await fade(true); p.remove(); await ending() } }
  $('[data-a=x]', p).onclick = () => { A.play('tap'); p.remove() }
}
const ask = (h, t, yes, no = 'Cancel') => new Promise(r => { const p = el(`<div class="page"><div><div class="mid"><h2>${h}</h2><p style="margin:10px 0 24px;color:var(--dust)">${t}</p><div style="display:grid;gap:10px"><button class="plate" data-y="1">${yes}</button><button class="tab">${no}</button></div></div></div></div>`); p.onclick = e => { const b = e.target.closest('button'); if (!b) return; A.play('tap'); p.remove(); r(!!b.dataset.y) } })
// ------------------------------------------------------------ speech
// A strip of typescript. Recorded lines type themselves out at the speed they are spoken.
async function line(txt, who, raw, o = {}) {
  clearInterval(G.tp); const html = esc(raw), plain = html.replace(/<[^>]+>/g, ''); if (G.fast) { txt.innerHTML = html; return true } txt.innerHTML = `<span></span><i class="u">${plain}</i>`
  const my = G.ln = {}; const h = await A.speak(who, raw); if (G.ln !== my) return false; G.vo = h; const sp = h ? Math.max(18, (h.dur - .25) * 1000 / plain.length * .94) : 24, t0 = performance.now(), a = txt.firstChild, u = txt.lastChild; let k = 0
  return new Promise(res => { my.skip = () => { clearInterval(G.tp); txt.innerHTML = html; G.sim = 0; res(false) }; G.tp = setInterval(() => { const w = Math.min(plain.length, Math.floor((performance.now() - t0) / sp)); if (w > k) { k = w; a.textContent = plain.slice(0, k); u.textContent = plain.slice(k); if (!h) { G.sim = 1; if (k % 3 === 0 && /\w/.test(plain[k - 1] || '')) A.voice(who) } } if (k >= plain.length) { clearInterval(G.tp); txt.innerHTML = html; G.sim = 0; if (h?.on) h.done.then(() => res(true)); else res(!!h) } }, 24) })
}
const quiet = () => { A.hush(); G.ln?.skip?.(); G.ln = null; G.sim = 0 }
function say(list, o = {}) {
  return new Promise(async done => {
    for (const q of list) { if (q.who && q.who !== 'you') await portrait(q.who); A.pre(q.who, q.text) } if (list.some(q => q.who === 'you')) await portrait('remedios')
    const d = el('<div id="say" role="button" tabindex="0" aria-live="polite"><div class="strip"><div></div></div></div>'), b = $('.strip>div', d); let i = -1, full = true, tk = 0
    const next = async () => {
      clearTimeout(tk); if (!full) { full = true; quiet(); $('.strip', d).classList.add('rdy'); return }
      if (++i >= list.length) { quiet(); d.remove(); o.end?.(); return done() }
      const q = list[i], who = q.who, nm = who === 'you' ? 'You' : who && (G.C?.d.people[who]?.name || CAST[who]?.name || ''), pic = who && !(G.st.tk?.p === who) ? por[who === 'you' ? 'remedios' : who] : null
      if (q.fx) effect(q.fx); q.act?.(); if (q.fig && G.st.tk?.p !== q.fig) G.st.talk(q.fig, G.geo[q.fig]); if (G.st.tk && who === G.st.tk.p) G.st.nod(q.mood)
      b.innerHTML = `${pic ? `<img alt="" src="${pic}">` : ''}<div>${nm ? `<h4>${nm}</h4>` : ''}<p class="typed"></p></div>`; $('.strip', d).classList.toggle('pic', !!pic); const s = $('.strip', d); s.classList.remove('rdy'); s.style.animation = 'none'; s.offsetWidth; s.style.animation = ''; full = false; const n = i, v = await line($('p', b), who, q.text); if (n !== i || full && !G.fast) return; full = true; s.classList.add('rdy'); if (v === true && !G.fast && d.isConnected) tk = setTimeout(next, 620)
    }
    d.onclick = () => { A.start(); next() }; d.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); next() } }; d.focus({ preventScroll: true }); next()
  })
}
G.geo = {}
// story scenes: figures at the bench, letters, envelopes
async function scene(id) {
  const s = STORY[id]; if (!s) return; const keep = G.mode; G.mode = 'scene'; st0(); wipe(); await fade(true); for (const q of s) for (const k of [q.fig, q.who]) if (k && k !== 'you') G.geo[k] = await load(k)
  A.music(s.music || 'desk'); A.amb('rain', s.dry ? 0 : .35); let run = []; const flush = async () => { if (run.length) { const r = run; run = []; if (r[0].fig && G.st.tk?.p !== r[0].fig) { await fade(true); G.st.talk(r[0].fig, G.geo[r[0].fig]); G.st.ins = { b: 210, t: 0 } } await fade(false); await say(r) } }
  for (const q of s) { if (q.letter || q.env) { await flush(); await page(q) } else { if (run.length && q.fig && q.fig !== run[0].fig) await flush(); run.push(q) } } await flush(); await fade(true); G.st.untalk(); G.mode = keep
}
const page = q => new Promise(async r => { A.play('paper'); const p = el(q.env ? `<div class="page"><div><div class="mid"><div class="env"><i class="pm"></i><div class="st">BILIBID<br>PRISON<br>${q.env}</div><div class="ad">Srta. Remedios Alcaraz<br>Calle Hidalgo, Quiapo<br>Manila</div></div><p style="text-align:center;margin-bottom:22px;color:var(--chalk)">${esc(q.text)}</p><button class="plate" style="width:100%">${q.btn || 'Put it in the drawer'}</button></div></div></div>` : `<div class="page"><div><div class="letter"><p class="typed">${esc(q.letter)}</p></div><button class="plate" style="margin-top:20px">${q.btn || 'Fold it away'}</button></div></div>`); ui.append($('#fx') || ''); await fade(false); $('button.plate', p).onclick = async () => { A.play('paper'); await fade(true); p.remove(); r() } })
// ------------------------------------------------------------ a case
async function play(n) {
  const d = CASES[n - 1]; G.mode = 'load'; st0(); wipe(); await fade(true); for (const k of Object.keys(por)) if (!['remedios', 'tomas'].includes(k)) delete por[k]
  const first = !G.sv.cases[d.id]; const C = G.C = new Case(d, G.sv.cases[d.id]); G.sv.cases[d.id] = C.s; const ppl = Object.keys(d.people)
  await G.st.set({ ...d.build, mins: d.mins }, ppl); G.st.focus = undefined; for (const p of ppl) await portrait(p); await portrait('remedios'); await portrait('tomas'); await G.st.hud.set(ppl, d.mins); G.st.hud.to = 0
  G.sel = G.room = null; G.t = 0; A.music(d.music || 'case'); for (const a of ['rain', 'sea', 'crickets', 'film']) A.amb(a, d.amb?.[a] ?? (a === 'rain' && !d.amb ? .18 : 0)); G.st.ins = { b: 0, t: 0 }
  if (first) { G.mode = 'brief'; G.st.doors(0); G.st.state(0, true); const h = G.st.home; G.st.fly({ ...h, az: .42, el: .14, d: G.st.fit() * 1.12 }, 0); Object.assign(G.st.o, G.st.w); G.st.ins = { b: 190, t: 0 }; G.st.fly({ az: -.1 }, 16000); const c = el(`<div id="top"><div><h2 class="ttl">${d.title}</h2><p>${d.place}<br>${d.date}</p></div></div>`); await fade(false); await say(d.brief); c.remove(); A.play('open'); G.st.to('doors', 1900, t => G.st.doors(t)); G.st.ins = { b: 0, t: 0 }; G.mode = 'model'; hud(); G.st.goHome(2000); G.save(); await wait(1900) }
  else { G.mode = 'model'; G.st.doors(1); hud(); G.st.goHome(0); Object.assign(G.st.o, G.st.w); await fade(false) }
  coach(); if (C.s.night && !C.s.done) accuse()
}
const pname = p => p === 'you' ? 'You' : G.C.d.people[p].name, rname = r => G.st.def.rooms.find(q => q.id === r).name, dead = t => t >= G.C.d.deadFrom ? [G.C.d.victim] : []
function hud() {
  const C = G.C, d = C.d, h = G.st.hud; wipe(); $('#fx')?.classList.remove('on')
  el(`<div id="top"><div><h2 id="tm"></h2><p id="sub"></p></div><nav><button class="tab hid" id="home">Whole model</button><button class="tab" id="hint">Hint</button><button class="tab" id="menu">Menu</button></nav></div>`)
  const k = el(`<div id="dock">${h.ppl.map(p => `<button class="fig" data-p="${p}"><span class="card"><b>${pname(p)}</b><i></i></span></button>`).join('')}<button id="watch"></button><button id="file"><span></span></button><button id="key"><span></span></button></div>`)
  const W = $('#watch'); let wx = 0, mv = 0; W.onpointerdown = e => { W.setPointerCapture(e.pointerId); wx = e.clientX; mv = 0 }; W.onpointermove = e => { if (!e.buttons) return; const dx = e.clientX - wx; if (Math.abs(dx) > 30) { wx = e.clientX; mv = 1; time(Math.max(0, Math.min(C.T - 1, G.t + Math.sign(dx)))) } }; W.onclick = () => { if (!mv) time((G.t + 1) % C.T); mv = 0 }
  for (const b of k.querySelectorAll('.fig')) { const p = b.dataset.p; let s = null; b.onpointerdown = e => { if (G.mode !== 'model' || G.st.fp) return; s = { x: e.clientX, y: e.clientY }; b.setPointerCapture(e.pointerId) }; b.onpointermove = e => { if (!s) return; if (!s.on && s.y - e.clientY > 16 && !C.pinned(p, G.t) && !C.s.night) { s.on = 1; grab(p) } if (s.on) hover(p, e.clientX, e.clientY) }; b.onpointerup = b.onpointercancel = e => { const q = s; s = null; if (q?.on) { b.dataset.skip = 1; drop(p, e.clientX, e.clientY, e.type === 'pointerup') } }; b.onclick = () => { if (b.dataset.skip) { delete b.dataset.skip; return } A.play('lift', .5); pick(G.sel === p ? null : p) } }
  $('#home').onclick = () => { A.play('tap'); G.room = null; G.st.leave(); G.st.goHome(); sync() }; $('#menu').onclick = menu; $('#hint').onclick = hint; $('#file').onclick = () => { A.play('paper'); findings() }; $('#key').onclick = () => { h.keyV = 9; A.play('wind'); C.s.night ? accuse() : run() }
  h.to = 1; lay(); insets(); put(0); G.st.hud.time(G.t, C.d.times.map((_, i) => Object.values(C.at(i)).every(Boolean)), true); sync()
}
// the page's buttons sit exactly over the objects they belong to
function lay() {
  const k = $('#dock'), h = G.st.hud; if (!k || !h.ppl) return; const S = h.S, box = (e, x, y, w, t) => { const [a, b] = h.px(x, y); Object.assign(e.style, { left: a - w * S / 2 + 'px', top: b - t * S / 2 + 'px', width: w * S + 'px', height: t * S + 'px' }) }; k.style.height = h.hpx + 'px'; const o = innerHeight - h.hpx, B = (e, x, y, w, t) => { box(e, x, y, w, t); e.style.top = parseFloat(e.style.top) - o + 'px' }
  const sp = (h.u - .5) / h.ppl.length; h.ppl.forEach((p, i) => { const e = $(`.fig[data-p=${p}]`, k); B(e, h.figs[p].userData.x, h.top + .68, sp, 2.5); $('.card', e).style.height = .31 * S + 'px' }); B($('#watch'), h.wx, h.cy, h.R * 2.3, h.R * 2.3); B($('#key'), h.kx, h.cy, h.R * 2.3, h.R * 2.3); B($('#file'), 0, h.fy + (h.P - .62) / 2 - .02, h.fw, h.P - .6)
}
function insets() { if (G.mode === 'model') { const h = G.st.hud; G.st.ins = { b: h.hpx - 14, t: innerHeight < 520 ? 20 : 56 } } }
function put(ms) { const pos = G.C.at(G.t); G.st.place(pos, { down: dead(G.t).filter(p => pos[p]), ms: ms === 0 ? 1 : undefined, land: ms !== 0 }); for (const p of G.st.hud.ppl) G.st.hud.figs[p].visible = !pos[p] }
// carrying a figure
function grab(p) { unpop(); const f = G.st.figs[p]; A.play('lift', .6); G.sel = null; G.carry = p; f.visible = true; f.userData.drag = true; f.userData.out = false; G.st.hud.figs[p].visible = false; G.st.an = G.st.an.filter(a => a.id !== 'F' + p); tip('Let go over a room.') }
function hover(p, x, y) { const s = G.st, f = s.figs[p], r = s.ray(x, y - 44), pl = new T.Plane(new T.Vector3(0, 0, 1), -(s.bb.max.z + .5)), v = r.ray.intersectPlane(pl, new T.Vector3()); if (v) { const dx = v.x - f.position.x; f.position.set(v.x, v.y - .9, v.z); f.rotation.set(0, 0, Math.max(-.3, Math.min(.3, -dx * .6))); s.dirty = 1 } }
function drop(p, x, y, ok) { const r = ok && (G.st.pickRoom(x, y - 44) || G.st.pickRoom(x, y)); G.carry = null; if (ok) G.C.put(p, G.t, r || null); put(); sync(); coach() }
function sync() {
  const C = G.C, h = G.st.hud; if (!$('#dock')) return; const c = C.at(G.t), up = s => s[0].toUpperCase() + s.slice(1), fp = !!G.st.fp
  for (const b of document.querySelectorAll('.fig')) { const p = b.dataset.p, r = c[p]; b.classList.toggle('on', G.sel === p); b.setAttribute('aria-pressed', G.sel === p); $('i', b).textContent = r ? rname(r).replace(/^the /, '') : ''; b.classList.toggle('in', !!r); b.classList.toggle('new', C.r.dots && C.lines(p).some(l => !C.s.heard.includes(l.id)) && !C.d.people[p].mute); b.setAttribute('aria-label', `${pname(p)}, ${r ? 'in ' + rname(r) : 'not placed'}`) }
  h.sel = c[G.sel] ? null : G.sel; h.time(G.t, C.d.times.map((_, i) => Object.values(C.at(i)).every(Boolean))); $('#watch').setAttribute('aria-label', `The watch says ${C.d.times[G.t]}. Press to move it on`); $('#file').setAttribute('aria-label', `Case file, ${C.s.found.length} of ${C.evTotal()} findings`); $('#file span').textContent = `${C.s.found.length} of ${C.evTotal()} found`; $('#key').setAttribute('aria-label', C.s.night ? 'Name the killer' : 'Run the night'); $('#key span').textContent = C.s.night ? 'Name the killer' : 'Run the night'
  $('#dock').classList.toggle('full', !!C.s.night || C.d.times.every((_, i) => Object.values(C.at(i)).every(Boolean))); $('#tm').textContent = C.d.times[G.t]; $('#sub').textContent = fp ? `Where ${pname(G.st.fp.p)} stood` : G.room ? up(rname(G.room)) : C.d.place; $('#home').classList.toggle('hid', !G.room || fp); for (const e of ['#hint', '#menu']) $(e).classList.toggle('hid', fp); for (const f of Object.values(G.st.figs)) f.userData.m.userData.u.uSel.value = f.userData.id === G.sel ? 1 : 0
  tip(); G.save()
}
const fresh = () => G.C.lines().filter(l => !G.C.s.heard.includes(l.id))
function time(i) { if (i === G.t || G.mode !== 'model') return; G.act = last; const from = G.st.fp && G.C.s.rec[G.st.fp.p][G.t]; G.t = i; A.play('tick'); unpop(); G.sel = null; put(); G.st.state(i); if (G.st.fp) { if (G.C.s.rec[G.st.fp.p][i] !== from) back(); else { G.st.figs[G.st.fp.p].visible = false; sight() } } sync() }
function pick(p) { if (G.mode !== 'model' || G.st.fp) return; unpop(); G.sel = p; if (p) { const r = G.C.at(G.t)[p]; if (G.room && r && r !== G.room) { G.room = null; G.st.goHome() } pop(p) } sync() }
function tip(t) {
  $('.tip')?.remove(); if (G.mode !== 'model' || G.st.fp || $('.sheet') || $('#say')) return; if (!t && G.sel && !G.C.s.night) { const pin = G.C.pinned(G.sel, G.t), r = G.C.at(G.t)[G.sel]; t = pin ? `That is where ${pname(G.sel)} was found.` : `Tap a room to put ${pname(G.sel)} ${r ? 'somewhere else' : 'there'} at ${G.C.d.times[G.t]}.` } t = t || G.tipq; if (!t) return
  const n = el(`<div class="tip">${esc(t)}</div>`); n.style.bottom = (G.st.hud.hpx + (G.pop?.led ? 56 : 4)) + 'px'
}
// ---- what happens next, whether you are ready or not
async function event(e) {
  const C = G.C, st = G.st; G.mode = 'event'; G.sel = null; unpop(); $('.tip')?.remove(); $('#dock')?.classList.add('hid'); $('#top')?.classList.add('hid'); st.hud.to = 0; if (G.room) { G.room = null; st.goHome(0) } await wait(500)
  for (const q of e.say) for (const k of [q.fig, q.who]) if (k && k !== 'you' && !C.d.people[k]) G.geo[k] = await load(k)
  if (e.say[0].fig) { await fade(true); st.talk(e.say[0].fig, G.geo[e.say[0].fig]) } if (e.music) A.music(e.music); st.ins = { b: 210, t: 0 }; await fade(false); await say(e.say)
  C.happen(e); for (const g of e.give || []) shot(g); G.save(); await fade(true); if (st.tk) st.untalk(); A.music(C.d.music || 'case'); G.mode = 'model'; $('#dock')?.classList.remove('hid'); $('#top')?.classList.remove('hid'); st.hud.to = 1; insets(); put(0); st.flush(); st.goHome(0); Object.assign(st.o, st.w); sync(); await fade(false); for (const g of e.give || []) { fly(g); await wait(350) } coach()
}
const effect = k => { const f = el(`<div id="flash" class="${k}"></div>`); setTimeout(() => f.remove(), 2400); A.play({ fire: 'thunder', crash: 'blow', knock: 'enter', dark: 'thunder' }[k] || 'tear'); G.st.sh = k === 'knock' ? .3 : 1; if (k === 'crash') A.play('break', .8) }
function coach() { if (G.mode === 'model' && !G.st.fp) { const e = G.C.event(); if (e) return void event(e) }  const C = G.C; if (C.d.id !== 1) { G.tipq = null; return tip() } const s = C.s; G.tipq = !s.heard.length ? 'Tap one of the figures on the shelf and question them.' : !s.found.length && !G.room ? 'Tap a room to look inside it.' : !s.found.length ? 'Anything ringed in chalk can be picked up.' : s.found.length && !s.broken.length && s.found.length < 4 ? 'Turn the watch to see another hour.' : null; tip() }
// ---- rings over things not yet examined
function dots() {
  const on = G.mode === 'model' && G.room && !G.st.fp && !$('.sheet') && !$('#say') && !$('.page') && G.sv.opt.marks && G.C.r.rings, D = G.D ||= {}; if (!on) { for (const k in D) { D[k].remove(); delete D[k] } return }
  const b = G.st.room(G.room).b
  for (const [id, e] of Object.entries(G.st.ev)) { const p = e.m.getWorldPosition(new T.Vector3()); p.y += e.cy ?? .1; const l = e.m.position, inr = l.x > b[0] - .1 && l.x < b[0] + b[3] + .1 && l.y > b[1] - .1 && l.y < b[1] + b[4], show = inr && e.m.visible && G.C.evOn(id) && !G.C.s.found.includes(id); if (!show) { D[id]?.remove(); delete D[id]; continue } const s = G.st.scr(p); D[id] ||= el('<i class="dot"></i>'); D[id].style.left = s[0] + 'px'; D[id].style.top = s[1] + 'px' }
}
// ---- the small menu over a figure
function pop(p) { unpop(); const C = G.C, r = C.at(G.t)[p], pin = C.pinned(p, G.t), isDead = dead(G.t).includes(p); const n = el(`<div id="pop">${p === C.d.victim || C.d.people[p].mute ? '' : '<button class="tab" data-a="q">Question</button>'}${!r || isDead ? '' : '<button class="tab" data-a="s">Stand here</button>'}${!r || pin || C.s.night ? '' : '<button class="tab" data-a="r">Take out</button>'}</div>`); if (!n.children.length) { n.remove(); return } G.pop = { p, n, led: !r }; popAt(); n.onclick = e => { const a = e.target.closest('button')?.dataset.a; A.play('tap'); unpop(); if (a === 's') stand(p); if (a === 'q') { G.sel = null; interview(p) } if (a === 'r') { C.put(p, G.t, null); put(); G.sel = null; sync() } } }
function popAt() { const h = G.st.hud, q = G.pop.led ? h.px(h.figs[G.pop.p].userData.x, h.top + 1.95) : G.st.scr(G.st.figs[G.pop.p].position.clone().add(new T.Vector3(0, 1.85, 0))), w = G.pop.n.offsetWidth / 2 + 8; G.pop.n.style.left = Math.min(innerWidth - w, Math.max(w, q[0])) + 'px'; G.pop.n.style.top = Math.max(120, q[1]) + 'px' }
const unpop = () => { G.pop?.n.remove(); G.pop = null }
// ---- stand where they stood
function stand(p) {
  const r = G.C.at(G.t)[p]; if (!r) return; G.sel = null; G.st.flush(); const s = G.C.d.sights.find(s => s.who === p && s.room === r && (s.t === undefined || s.t === G.t)) || G.C.d.sights.find(s => s.who === p && s.room === r)
  A.play('enter'); G.st.enter(p, s?.yaw ?? null, s?.pitch ?? 0, s?.fov ?? 62); G.st.hud.to = 0; $('#dock').classList.add('hid'); fpbar(); sync(); sight()
}
function fpbar() { $('#fpb')?.remove(); const C = G.C, n = el(`<div id="fpb"><button class="tab" data-a="p" aria-label="Earlier">Earlier</button><button class="plate" data-a="x">Step back</button><button class="tab" data-a="n" aria-label="Later">Later</button></div>`); n.onclick = e => { const a = e.target.closest('button')?.dataset.a; if (a === 'x') { A.play('tap'); back() } if (a === 'p') time(Math.max(0, G.t - 1)); if (a === 'n') time(Math.min(C.T - 1, G.t + 1)) } }
function sight() { clearTimeout(G.sg); const f = G.st.fp, r = G.C.at(G.t)[f.p], s = G.C.d.sights.find(s => s.who === f.p && s.room === r && (s.t === undefined || [].concat(s.t).includes(G.t)) && G.C.evOn(s.gives)); if (!s || G.C.s.found.includes(s.gives)) return; if (s.also && Object.entries(s.also).some(([p, q]) => G.C.at(G.t)[p] !== q)) { G.sg = setTimeout(() => G.st.fp === f && sheet('Something is missing', '', `<p style="padding-bottom:14px">${esc(s.miss)}</p>`, { close: () => sync() }), G.fast ? 0 : 1600); return } G.sg = setTimeout(() => { if (G.st.fp === f) { G.st.to('look', 900, t => { f.yaw += (s.yaw - f.yaw) * t * .2; f.pitch += ((s.pitch || 0) - f.pitch) * t * .2 }); look(s.gives) } }, G.fast ? 0 : 2200) }
function back() { clearTimeout(G.sg); if (!G.st.fp) return; const o = G.st.pre; G.st.leave(); Object.assign(G.st.w, o); $('#fpb')?.remove(); G.st.hud.to = 1; $('#dock')?.classList.remove('hid'); $('.sheet')?.remove(); put(); sync(); coach() }
// ---- sheets
function sheet(h, sub, body, o = {}) { $('.sheet')?.remove(); unpop(); $('.tip')?.remove(); const s = el(`<section class="sheet ${o.cls || ''}" role="dialog" aria-label="${h}"><header><div><h3>${h}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button class="x" aria-label="${o.back ? 'Back' : 'Close'}">${o.back ? I.back : I.x}</button></header><div class="scroll">${body}</div></section>`); const close = () => { s.remove(); o.close ? o.close() : sync() }; s.close = close; $('.x', s).onclick = () => { A.play('paper'); close() }; A.play('paper'); return s }
// ---- picking things up
const shot = id => { const k = G.C.d.id + id, S = G.sv.shots ||= {}; if (!S[k] && (G.st.ev[id] || G.st.def.inspect?.[id])) { try { S[k] = G.st.insp.snap(id) } catch (e) { console.warn(e) } } return S[k] || '' }
function view() { const c = $('#c'), v = document.createElement('canvas'), W = 300, Hh = 240; v.width = W; v.height = Hh; G.st.frame(last, 0); const r = Math.min(c.width / W, c.height / Hh), x = v.getContext('2d'); x.filter = 'grayscale(1) sepia(.25) contrast(1.15) brightness(1.15)'; x.drawImage(c, (c.width - W * r) / 2, (c.height - Hh * r) * .42, W * r, Hh * r, 0, 0, W, Hh); return v.toDataURL('image/jpeg', .7) }
const flash = async () => { const f = el('<div id="flash"></div>'); A.play('shutter'); setTimeout(() => f.remove(), 700) }
async function look(id) { // something seen rather than handled
  if (!G.C.find(id)) return; G.sv.shots ||= {}; try { G.sv.shots[G.C.d.id + id] = view() } catch {} flash(); G.save(); await wait(500); await say([{ who: 'you', text: G.C.d.evidence[id].text }]); fly(id); sync() }
function fly(id) { const q = shot(id); if (!q || G.fast) return; const n = el(`<img class="print fly" alt="" src="${q}">`), h = G.st.hud, [x, y] = h.px(0, h.fy + .4); n.getBoundingClientRect(); n.style.transform = `translate(${x - innerWidth / 2}px,${y - innerHeight * .4}px) scale(.16) rotate(14deg)`; n.style.opacity = .2; setTimeout(() => { n.remove(); A.play('paper', .7) }, 620) }
async function examine(id) {
  const C = G.C, e = C.d.evidence[id]; if (!e || !C.evOn(id) || !G.st.ev[id]) return; G.sel = null; unpop(); if (C.s.found.includes(id)) return lookAt(id); const st = G.st; G.mode = 'inspect'; $('.tip')?.remove(); G.st.hud.to = 0; $('#dock').classList.add('hid'); $('#top').classList.add('hid'); A.play('lift'); st.ins = { b: 120, t: 0 }; await fade(true); let out; const end = new Promise(r => { out = r })
  st.insp.open(id, () => out(true)); await fade(false); const tp = st.insp.o.act.tip, n = el(`<div id="ins"><p>${tp || 'Turn it over in your hands.'}</p><button class="tab">Put it back</button></div>`); $('button', n).onclick = () => { A.play('tap'); out(false) }; const ok = await end; n.remove()
  if (ok) { await wait(260); flash(); C.find(id); A.play('find', .6); shot(id); G.save(); st.ins = { b: 200, t: 0 }; await wait(420); await say([{ who: 'you', text: e.text }]) } await fade(true); st.insp.close(); G.mode = 'model'; $('#dock')?.classList.remove('hid'); $('#top')?.classList.remove('hid'); st.hud.to = 1; insets(); if (G.room) st.lookRoom(G.room, { ms: 0 }); Object.assign(st.o, st.w); sync(); await fade(false); if (ok) fly(id); coach()
}
const print = (id, x = '') => `<button class="print" data-x="${id}" style="--r:${((id.length * 37 + id.charCodeAt(0) * 13) % 50 - 25) / 10}deg"><img alt="" draggable="false" src="${shot(id)}"><b>${G.C.d.evidence[id].name}</b>${x}</button>`
function lookAt(id, can) { const C = G.C, e = C.d.evidence[id], l = e ? null : C.line(id); A.play('paper'); const p = el(`<div class="desk"><div class="big">${e ? `<div class="print big"><img alt="" src="${shot(id)}"></div>` : ''}<div class="slipc"><h3>${e ? e.name : C.d.people[l.by].full}</h3><p class="typed">${esc(e ? e.text : l.text)}</p></div><div class="row">${can ? `<button class="plate" data-a="h">Hold it up</button>` : ''}<button class="tab" data-a="x">Put it down</button></div></div></div>`); p.onclick = ev => { const a = ev.target.closest('button')?.dataset.a; if (a === 'h') { p.remove(); hold(id) } else if (a === 'x' || ev.target === p) { A.play('paper'); p.remove() } } }
function findings() { const C = G.C, p = el(`<div class="desk folder"><div><header><h3>${C.d.title}</h3><button class="tab" data-a="x">Close the file</button></header>${C.s.found.length ? `<div class="grid">${C.s.found.map(id => print(id)).join('')}</div>` : '<p class="typed none">Nothing in it yet. Tap a room in the model, then pick up anything ringed in chalk.</p>'}</div></div>`); $('.tip')?.remove(); p.onclick = e => { const b = e.target.closest('button'); if (b?.dataset.a === 'x' || e.target === p) { A.play('paper'); p.remove(); tip() } else if (b?.dataset.x) lookAt(b.dataset.x) } }
// ---- questioning: one statement at a time, and a photograph to hold against it
const wide = () => innerWidth / innerHeight > 1.15, tins = () => wide() ? { b: 0, t: 0, r: Math.min(520, innerWidth * .5) } : { b: Math.round(innerHeight * .47), t: 62 }
const pinned = x => G.C.d.evidence[x] ? `<img alt="${G.C.d.evidence[x].name}" src="${shot(x)}">` : `<b>${pname(G.C.line(x).by)}</b>`
async function interview(p) {
  const C = G.C; if (p === C.d.victim || C.d.people[p].mute) return; if (C.away(p)) { A.play('wrong', .6); G.sel = null; sync(); G.save(); return say([{ who: 'you', text: GONE.replace('NAME', pname(p)) }]) } if (G.st.fp) back(); G.mode = 'talk'; G.st.hud.to = 0; $('#dock').classList.add('hid'); $('#top').classList.add('hid'); $('.tip')?.remove(); unpop(); G.sel = null; for (const f of Object.values(G.st.figs)) f.userData.m.userData.u.uSel.value = 0; G.st.flush(); await fade(true); for (const l of C.lines(p).slice(0, 2)) A.pre(p, l.text); G.st.talk(p); A.music('talk'); G.st.ins = tins(); G.st.nod(C.d.people[p].mood || 'calm'); await fade(false)
  const met = C.s.met.includes(p), hi = C.d.people[p].hi; if (!met) { C.s.met.push(p); if (hi) { G.st.ins = { b: 200, t: 0 }; await say([{ who: p, text: hi }]); G.st.ins = tins() } } const L = C.lines(p), i = L.findIndex(l => !C.s.heard.includes(l.id)); desk(p, Math.max(0, i < 0 ? 0 : i))
}
async function endTalk() { quiet(); $('#iv')?.remove(); await fade(true); G.st.untalk(); G.mode = 'model'; $('#dock')?.classList.remove('hid'); $('#top')?.classList.remove('hid'); G.st.hud.to = 1; A.music(G.C.d.music || 'case'); insets(); put(0); G.st.flush(); sync(); await fade(false); coach() }
function desk(p, i, mute) {
  const C = G.C, L = C.lines(p); i = Math.max(0, Math.min(L.length - 1, i)); const l = L[i], cut = C.s.broken.includes(l.id), ok = l.claim && !cut && C.agrees(l.id), oth = C.lines().filter(q => q.id !== l.id && !C.s.broken.includes(q.id) && C.s.heard.includes(q.id)); G.iv = { p, i, l }; const sc = $('#iv .tray')?.scrollLeft || 0; $('#iv')?.remove()
  const n = el(`<div id="iv" class="${wide() ? 'wide' : ''}"><header><div><h3>${C.d.people[p].full}</h3><p>${C.d.people[p].job}</p></div><button class="tab" data-a="x">Back</button></header><section><div class="strip slip ${cut ? 'cut' : ''}"><div><div><p class="typed"></p></div></div>${!cut && C.s.pin[l.id] ? `<div class="pinned">${pinned(C.s.pin[l.id])}</div>` : ''}</div><nav><button class="tab" data-a="p" ${i ? '' : 'disabled'}>Before</button><span>${i + 1} of ${L.length}</span><button class="tab" data-a="n" ${i < L.length - 1 ? '' : 'disabled'}>Next</button><button class="tab" data-a="r">Again</button>${l.claim && !cut && !C.s.night && C.r.set ? `<button class="tab set" data-a="m" ${ok ? 'disabled' : ''}>${ok ? 'In the model' : 'Set it in the model'}</button>` : ''}</nav><div class="tray">${C.s.found.map(f => print(f)).join('')}${oth.map(q => `<button class="print said" data-x="${q.id}" style="--r:${(q.id.charCodeAt(0) % 5 - 2) * .6}deg"><p class="typed">${esc(q.text)}</p><b>${pname(q.by)}</b></button>`).join('')}${!C.s.found.length && !oth.length ? '<p class="typed none">Nothing to hold against this yet.</p>' : ''}</div></section></div>`)
  const t = $('.typed', n), fresh = !C.s.heard.includes(l.id); if (fresh) C.s.heard.push(l.id); G.save(); $('.tray', n).scrollLeft = sc; if (!wide()) G.st.ins = { b: Math.min(innerHeight * .62, $('section', n).offsetHeight), t: 62 }; G.st.nod(C.d.people[p].mood || 'calm'); if (cut || mute || (!fresh && mute !== 0)) t.innerHTML = esc(l.text); else line(t, p, l.text); if (L[i + 1]) A.pre(p, L[i + 1].text)
  n.onclick = e => { const b = e.target.closest('button'); if (!b || n.dataset.drag) return; const a = b.dataset.a; if (b.dataset.x) { quiet(); return lookAt(b.dataset.x, !cut) } A.play('tap'); if (a === 'x') endTalk(); if (a === 'p') { quiet(); desk(p, i - 1) } if (a === 'n') { quiet(); desk(p, i + 1) } if (a === 'r') { quiet(); line(t, p, l.text) } if (a === 'm') { quiet(); show(p, l.id, i) } }
  if (!cut) carry(n)
}
// lifting a photograph out of the tray, with red thread back to the statement
function carry(n) {
  const tr = $('.tray', n), slip = $('.slip', n); let s = null; tr.onpointerdown = e => { const b = e.target.closest('.print'); if (b) s = { b, x: e.clientX, y: e.clientY, id: e.pointerId } }
  tr.onpointermove = e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.c) { if (Math.abs(dx) > 14 && Math.abs(dx) > -dy) { if (e.pointerType === 'mouse') { tr.scrollLeft -= e.movementX } else s = null; return } if (dy > -12) return; const r = s.b.getBoundingClientRect(); s.c = s.b.cloneNode(true); s.c.classList.add('held'); Object.assign(s.c.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' }); ui.append(s.c); s.b.style.visibility = 'hidden'; s.t = el('<svg id="thr"><path/></svg>'); tr.setPointerCapture(s.id); n.dataset.drag = 1; A.play('paper', .7) }
    const on = e.clientY < tr.getBoundingClientRect().top - 8; s.on = on; slip.classList.toggle('hot', on); s.c.style.transform = `translate(${dx}px,${dy - 30}px) rotate(${Math.max(-9, Math.min(9, dx * .06))}deg) scale(1.12)`; const a = slip.getBoundingClientRect(), x0 = a.left + 22, y0 = a.top + 16, x1 = e.clientX, y1 = e.clientY - 84; $('path', s.t).setAttribute('d', `M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 46} ${x1} ${y1}`) }
  tr.onpointerup = tr.onpointercancel = e => { const q = s; s = null; if (!q?.c) return; setTimeout(() => delete n.dataset.drag, 30); q.c.remove(); q.t.remove(); q.b.style.visibility = ''; slip.classList.remove('hot'); if (q.on && e.type === 'pointerup') hold(q.b.dataset.x) }
}
async function hold(x) {
  const C = G.C, { p, i, l } = G.iv, n = $('#iv'); quiet(); const r = C.challenge(l.id, x); G.save(); n.classList.add('busy')
  if (r.ok) { A.play('tear'); A.play('break', .8); G.st.sh = .6; const a = $('.slip', n); for (const h of ['l', 'r']) { const c = a.cloneNode(true); c.classList.add('half', h); const b = a.getBoundingClientRect(); Object.assign(c.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px' }); ui.append(c); setTimeout(() => c.remove(), 900) } a.style.visibility = 'hidden'; await wait(520) } else A.play('wrong', .7)
  n.remove(); G.st.ins = { b: 200, t: 0 }; if (r.ok) await say(r.br.say); else if (r.half) await say([{ who: 'you', text: HALF }]); else if (r.near) await say([{ who: 'you', text: r.near }]); else { const D = C.d.people[p].deny || ['That does not prove anything.', 'I do not see what one has to do with the other.', 'You will have to do better than that.']; await say([{ who: p, mood: 'sly', text: D[C.s.slips % D.length] }]); if (r.out) { A.play('enter'); await say([{ who: 'you', text: GONE.replace('NAME', pname(p)) }]); return endTalk() } }
  G.st.ins = tins(); const L = C.lines(p), f = L.findIndex(q => !C.s.heard.includes(q.id)); desk(p, r.ok && f >= 0 ? f : i, r.ok ? undefined : true)
}
// a statement set down in the model, hour by hour
async function show(p, id, i) {
  const C = G.C, l = C.line(id); C.accept(id); G.save(); $('#iv').remove(); await fade(true); G.st.untalk(); G.mode = 'cin'; const keep = G.t; G.st.hud.to = 1; insets(); G.st.ins = { b: G.st.hud.hpx - 14, t: 56 }; G.st.goHome(0); Object.assign(G.st.o, G.st.w); const ts = [...new Set(l.claim.flatMap(c => c.t))].sort((a, b) => a - b); G.t = ts[0]; G.st.hud.time(G.t, [], true); G.st.state(G.t); put(0); G.st.flush(); for (const c of l.claim) if (c.t.includes(G.t)) { const f = G.st.figs[c.who]; f.userData.out = true } put(); await fade(false); const h = el(`<div id="top"><div><h2 id="tm">${C.d.times[G.t]}</h2><p>As ${pname(p)} tells it</p></div></div>`)
  for (const t of ts) { if (t !== G.t) { G.t = t; $('#tm', h).textContent = C.d.times[t]; A.play('tick'); G.st.hud.time(t, []); G.st.state(t); put() } await wait(ts.length > 2 ? 620 : 900) } await wait(250); await fade(true); h.remove(); G.t = keep; G.st.state(keep); G.st.hud.to = 0; G.st.hud.on = 0; G.st.hud.slide(); put(0); G.st.flush(); G.mode = 'talk'; G.st.talk(p); G.st.ins = tins(); desk(p, i, true); await fade(false)
}
// ---- checking the whole night
async function run() {
  const C = G.C, e = C.empty(); if (e) { A.play('wrong'); const t = C.d.times.findIndex((_, i) => Object.values(C.at(i)).some(r => !r)), w = Object.entries(C.at(t)).filter(([, r]) => !r).map(([p]) => pname(p)); if (G.room) { G.room = null; G.st.goHome() } time(t); sync(); return tip(`${w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w.at(-1) + ' have' : w[0] + ' has'} no place yet at ${C.d.times[t]}.`) }
  G.mode = 'cin'; G.room = null; G.sel = null; unpop(); $('.tip')?.remove(); $('#top').classList.add('hid'); G.st.goHome(700); const n = el('<div id="cin" class="run"><div class="h"></div><p></p></div>')
  for (let t = 0; t < C.T; t++) { G.t = t; $('.h', n).textContent = C.d.times[t]; put(); G.st.state(t); G.st.hud.time(t, []); G.st.hud.keyV = -3; A.play('tick'); await wait(1050) } const r = C.run(); n.remove(); G.mode = 'model'; $('#top').classList.remove('hid'); insets(); sync(); G.st.goHome(600)
  if (r.ok) { A.play('solved'); await say([{ who: 'you', text: NIGHT.ok }]); accuse() } else { A.play('wrong'); await say([{ who: 'you', text: C.r.report === 'none' ? HOLDS : C.r.report === 'near' ? (r.wrong <= 1 ? NIGHT.near : HOLDS) : r.wrong <= 2 ? NIGHT.near : r.wrong <= 4 ? NIGHT.some : NIGHT.far }]); sync() }
}
function accuse() {
  const C = G.C, k = C.d.accuse, F = C.fields(), a = {}, sus = Object.keys(C.d.people).filter(p => p !== C.d.victim && !C.d.people[p].never); G.st.hud.to = 0; $('#dock')?.classList.add('hid'); $('.tip')?.remove(); let open = 'who'; $('.desk')?.remove(); const w = el('<div class="desk"><div class="warrant"></div></div>'), P = $('.warrant', w), cap = s => s[0].toUpperCase() + s.slice(1), sort = O => Object.keys(O).sort((x, y) => O[x] < O[y] ? -1 : 1)
  const left = C.r.strikes ? C.r.strikes - C.s.fails % C.r.strikes : 0
  const row = f => `<div class="ln"><span>${f === 'who' ? 'Name' : f === 'how' ? `Who ${k.verb || 'killed ' + C.d.people[C.d.victim].full} ${k.how.q}` : cap(k[f].q)}</span><button data-k="${f}" class="${open === f ? 'on' : ''}">${a[f] ? f === 'who' ? C.d.people[a.who].full : k[f].opts[a[f]] : ''}</button></div>${open !== f ? '' : f === 'who' ? `<div class="pk">${sus.map(p => `<button class="print ${a.who === p ? 'on' : ''}" data-o="${p}"><img alt="" src="${por[p]}"><b>${pname(p)}</b></button>`).join('')}</div>` : `<div class="ol">${sort(k[f].opts).map(o => `<button class="typed" data-o="${o}">${cap(k[f].opts[o])}</button>`).join('')}</div>`}`
  const draw = () => { P.innerHTML = `<h3>Warrant of arrest</h3><p class="typed">Court of First Instance, Manila. ${k.date || C.d.date}.</p>${F.map(row).join('')}${left ? `<p class="left">${left === 1 ? 'The judge will look at this once more. If it is wrong, he throws out the model.' : `The judge will look at this ${left === 2 ? 'twice' : 'three times'}.`}</p>` : ''}<div class="row"><button class="plate" data-go="1" ${F.every(f => a[f]) ? '' : 'disabled'}>Sign it</button><button class="tab" data-c="1">Not yet</button></div>` }
  draw(); w.onclick = async e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.k) { A.play('tap'); open = t.dataset.k; draw() } else if (t.dataset.o) { A.play('pen', .6); a[open] = t.dataset.o; open = F.find(q => !a[q]) || null; draw() } else if (t.dataset.c) { A.play('paper'); w.remove(); G.st.hud.to = 1; $('#dock')?.classList.remove('hid'); sync(); coach() } else if (t.dataset.go) { P.insertAdjacentHTML('beforeend', '<i class="stamp">Served</i>'); A.play('stamp'); await wait(900); w.remove(); verdict(a) } }
}
async function verdict(a) {
  const C = G.C, r = C.accuse(a); G.save(); if (!r.ok && C.r.vague) { A.play('wrong'); const by = C.d.alone ? 'you' : 'tomas'; await say([{ who: by, text: r.thrown ? THROWN : by === 'you' ? ALONE : VAGUE }]); if (r.thrown) { effect('tear'); G.t = 0; G.st.hud.to = 1; $('#dock')?.classList.remove('hid'); put(0); G.st.state(0); sync(); return coach() } return accuse() } if (!r.ok) { A.play('wrong'); await say([{ who: 'tomas', text: WRONG[r.bad.includes('who') ? 'who' : r.bad.length > 1 ? 'both' : r.bad[0]] }]); return accuse() }
  await reveal(); await solved()
}
async function reveal() {
  const C = G.C, S = C.d.reveal, s = G.st; G.mode = 'cin'; G.sel = G.room = null; st0(); wipe(); A.music('reveal'); s.ins = { b: 0, t: 0 }; const n = el('<div id="cin" role="button" tabindex="0"><div class="h"></div><p aria-live="polite"></p></div>'); let down = []
  for (const q of S) {
    n.style.visibility = 'hidden'; const pos = { ...Object.fromEntries(Object.keys(C.d.people).map(p => [p, C.d.truth[p][q.t]])), ...(q.pos || {}) }; if (q.down) down = q.down; else if (C.d.truth && q.t >= C.d.deadFrom) down = [C.d.victim]; G.t = q.t; s.state(q.t); s.wear(q.wear); s.place(pos, { glide: 1, ms: 1200, down, land: false }); s.focus = .28; s.lookRoom(q.room, { az: q.az, el: q.el ?? .14, ms: 1700, x: q.x }); s.w.d *= q.z || 1
    await wait(q.fx ? 900 : 700); n.style.visibility = ''; $('.h', n).textContent = C.d.times[q.t]; if (q.fx !== 'blow') line($('p', n), 'you', q.text); else { $('p', n).textContent = ''; setTimeout(() => n.isConnected && line($('p', n), 'you', q.text), G.fast ? 0 : 900) } if (q.fx === 'blow') { A.play('blow'); s.sh = 1.2; U.uFlash.value = 1.4; s.to('fl', 700, t => { U.uFlash.value = 1.4 * (1 - t) }) } else if (q.fx === 'song') A.music('song'); else if (q.fx) { A.play(q.fx); q.do?.(s) }
    const tm = s.w.az; s.to('drift', 9000, t => { if (G.mode === 'cin') s.w.az = tm + t * .12 }); await new Promise(r => { let k = setTimeout(go, G.fast ? 0 : 2600 + q.text.length * 74); function go() { clearTimeout(k); quiet(); n.onclick = n.onkeydown = null; r() } const t0 = performance.now(); n.onclick = n.onkeydown = () => performance.now() - t0 > 500 && go() })
  }
  quiet(); n.remove(); s.wear(); s.focus = undefined; G.mode = 'scene'; s.goHome(1600); s.ins = { b: 190, t: 0 }; await say(C.d.close)
}
async function solved() {
  const C = G.C, [g, gt] = C.grade(), id = C.d.id; G.sv.n = Math.max(G.sv.n, id + 1); G.save(); A.play('solved'); const p = el(`<div class="page"><div><div class="mid"><p style="color:var(--dust)">${C.d.title}</p><div class="stampt" style="margin:6px 0 8px">${g}</div><p>${gt}</p><p style="color:var(--dust);margin:16px 0 26px">${C.s.slips ? `${C.s.slips} false ${C.s.slips > 1 ? 'steps' : 'step'}` : 'No false steps'}, ${C.s.hints ? `${C.s.hints} ${C.s.hints > 1 ? 'hints' : 'hint'}` : 'no hints'}, ${C.s.found.length} of ${C.evTotal()} findings.</p><button class="plate" style="width:100%">${id < CASES.length ? 'Put the model away' : 'Go to the gate'}</button></div></div></div>`)
  await new Promise(r => { $('button', p).onclick = () => { A.play('tap'); r() } }); await fade(true); p.remove(); if (id < CASES.length) { if (!G.sv.seen['after' + id]) { await scene('after' + id); G.sv.seen['after' + id] = 1; G.save() } play(id + 1) } else await ending()
}
async function ending() { await scene('ending'); const p = el(`<div class="page" ><div><div class="mid"><h2>Small Hours</h2><p style="margin:14px 0 26px">${esc(STORY.credits)}</p><button class="plate" style="width:100%">Back to the workbench</button></div></div></div>`); ui.append($('#fx') || ''); await fade(false); $('button', p).onclick = async () => { await fade(true); await title(); await fade(false) } }
// ---- help and menus
async function hint() { const C = G.C, h = C.hint(); if (!h) return; A.play('tap'); const k = (C.s.hk ||= {}), id = h[0], lv = k[id] || 0, mx = C.r.hints || (C.s.fails >= 2 ? 1 : 0); if (!mx) { sheet('There is nobody to ask', '', `<p style="padding-bottom:12px">${C.d.alone || ''}</p>`); return } const s = sheet('A nudge from the lieutenant', '', h.slice(0, lv).map(t => `<p style="padding-bottom:12px">${esc(t)}</p>`).join('') + (lv < mx ? `<button class="plate" style="width:100%;min-height:50px;text-align:center">${['Give me a nudge', 'Say a little more', 'Just tell me'][lv]}</button><p class="muted" style="padding-top:12px">The first nudge is free. After that, hints count toward how clean your work is, and nothing else.${mx < 3 ? ' There is less help in this case than in the last one.' : ''}</p>` : '')); const b = $('.scroll .plate', s); if (b) b.onclick = () => { k[id] = lv + 1; if (lv) C.s.hints++; G.save(); hint() } }
function menu() { A.play('tap'); const s = sheet('Menu', '', `<button class="item" data-a="how"><b>How this works</b></button><button class="item" data-a="set"><b>Settings</b></button><button class="item" data-a="re"><b>Start this case again</b></button><button class="item" data-a="out"><b>Leave the workbench</b><span>Your progress is saved on this device.</span></button>`); s.onclick = async e => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return; A.play('tap'); s.remove(); if (a === 'set') settings(); if (a === 'how') how(); if (a === 'out') { if (G.st.fp) back(); await fade(true); await title(); await fade(false) } if (a === 're' && await ask('Start this case again?', 'The figures go back on the shelf and your findings are cleared.', 'Start again')) { if (G.st.fp) back(); delete G.sv.cases[G.C.d.id]; G.save(); play(G.C.d.id) } } }
function how() { sheet('How this works', '', `${[['Look', 'Tap a room to come closer. Anything ringed in chalk can be picked up: turn it, lift it, dust it.'], ['Question', 'Tap a figure, then Question. They speak, and each thing they say is typed on a slip.'], ['Catch a lie', 'Drag a photograph, or someone else\'s words, up onto the slip it disproves.'], ['Place', 'Drag a figure from the shelf into the room they were in. Turn the watch for the next hour.'], ['Stand here', 'Tap a figure in the model to see the room through their eyes. People are often honest about things they could not have seen.'], ['Two proofs', 'Some lies need two things side by side. The first stays pinned to the slip until you bring the second.'], ['Patience', 'After the first case, suspects walk out if you accuse them badly. Talk to two other people and they will see you again.'], ['Run the night', 'When everyone has a place at every hour, turn the key. If nothing contradicts, you can name the killer.']].map(([a, b]) => `<div class="item"><b>${a}</b><span>${b}</span></div>`).join('')}`) }
function settings() {
  const o = G.sv.opt, s = sheet('Settings', '', `<label class="set">Music<input type="range" min="0" max="1" step=".05" value="${o.music}" data-k="music"></label><label class="set">Sounds<input type="range" min="0" max="1" step=".05" value="${o.sound}" data-k="sound"></label><label class="set">Text size<input type="range" min=".9" max="1.3" step=".05" value="${o.text}" data-k="text"></label><div class="set"><span>Ring things in chalk (first two cases)</span><button class="sw" role="switch" aria-label="Ring things in chalk" aria-checked="${o.marks}"></button></div>${G.mode === 'title' ? '<div class="set"><span>Forget all progress</span><button class="tab">Erase</button></div>' : ''}`, { close: () => G.C && sync() }); s.oninput = e => { const k = e.target.dataset.k; if (k) { o[k] = +e.target.value; opts(); A.start() } }; $('.sw', s).onclick = e => { o.marks = !o.marks; e.target.setAttribute('aria-checked', o.marks); A.play('tap'); opts() }
  const r = $('.scroll .tab', s); if (r) r.onclick = async () => { s.remove(); if (await ask('Forget all progress?', 'Every case goes back in its box. This cannot be undone.', 'Erase it')) { try { localStorage.removeItem(KEY) } catch {} location.reload() } }
}
// ------------------------------------------------------------ touch, mouse, keys
function input() {
  const c = $('#c'), P = new Map(); let d0 = 0, mv = 0, drag = null, sx, sy
  c.onpointerdown = e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); G.act = last; mv = 0; sx = e.clientX; sy = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); mv = 99; drag = null } else if (G.mode === 'model' && !G.st.fp && !G.C.s.night) { const f = G.st.pickFig(sx, sy); drag = f && !G.C.pinned(f, G.t) ? { f } : null } G.st.held = true }
  c.onpointermove = e => {
    const q = P.get(e.pointerId); if (!q) return; G.act = last; const dx = e.clientX - q[0], dy = e.clientY - q[1]; P.set(e.pointerId, [e.clientX, e.clientY]); mv += Math.abs(dx) + Math.abs(dy); if (G.mode === 'inspect' && P.size < 2) { G.st.insp.move(dx, dy, e.clientX, e.clientY); if (G.st.insp.scr) { G.st.insp.scr = 0; if (performance.now() - (G.bs || 0) > 140) { G.bs = performance.now(); A.play('brush', .5) } } return } if (!['model', 'title', 'brief', 'talk'].includes(G.mode)) return
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) G.st.zoom(G.st.fp ? d0 / d : d0 / d); d0 = d; G.st.pan(dx / 2, dy / 2); return }
    if (G.mode === 'talk') { const k = G.st.tk; if (k) { k.f.rotation.y += dx * .008; G.st.dirty = 1 } return } if (G.mode === 'title') { G.st.w.az = Math.max(-.7, Math.min(.7, G.st.w.az - dx * .003)); return }
    if (drag && mv > 9) { if (!drag.on) { drag.on = 1; grab(drag.f); G.st.hud.figs[drag.f].visible = false } hover(drag.f, e.clientX, e.clientY + 10); return }
    if (mv > 6) G.st.orbit(dx, dy)
  }
  const up = e => {
    if (!P.has(e.pointerId)) return; P.delete(e.pointerId); d0 = 0; G.st.held = P.size > 0; if (drag?.on) { const f = drag.f; drag = null; drop(f, e.clientX, e.clientY + 10, e.type === 'pointerup'); return } drag = null
    if (mv < 10 && e.type === 'pointerup') tap(e.clientX, e.clientY)
  }
  c.onpointerup = up; c.onpointercancel = up; c.onwheel = e => { e.preventDefault(); G.act = last; if (G.mode === 'model') G.st.zoom(Math.exp(e.deltaY * .0011)) }; c.addEventListener('wheel', e => e.preventDefault(), { passive: false })
  document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault())
  for (const t of ['click', 'touchend', 'keydown']) addEventListener(t, () => A.start(), { passive: true })
  addEventListener('keydown', e => { if (G.mode !== 'model' || $('.page') || $('.desk')) { if (e.key === 'Escape') $('.sheet .x')?.click(); return } if (e.key === 'ArrowRight') time(Math.min(G.C.T - 1, G.t + 1)); if (e.key === 'ArrowLeft') time(Math.max(0, G.t - 1)); if (e.key === 'Escape') { const s = $('.sheet .x'); s ? s.click() : G.st.fp ? back() : G.room ? $('#home').click() : pick(null) } })
  document.addEventListener('visibilitychange', () => A.hide(document.hidden))
}
function tap(x, y) {
  if (G.mode !== 'model') return; const s = $('.sheet'); if (s) { s.close(); return } if (G.st.fp) return
  if (G.sel && !G.C.s.night) { const r = G.st.pickRoom(x, y), f = G.st.pickFig(x, y); if (f === G.sel) return pick(null); if (r) { const p = G.sel; if (G.C.put(p, G.t, r)) { G.sel = null; unpop(); put(); sync(); coach() } else { A.play('wrong'); G.sel = null; unpop(); sync() } return } unpop(); G.sel = null; sync(); return }
  const ev = G.st.pickEv(x, y, G.room ? 34 : 18, G.room), f = G.st.pickFig(x, y); if (ev && G.C.evOn(ev) && (G.room || !f)) return examine(ev); if (f) { A.play('lift', .5); return pick(G.sel === f ? null : f) }
  const r = G.st.pickRoom(x, y); unpop(); G.sel = null; if (r && r !== G.room) { A.play('tap'); G.room = r; G.st.lookRoom(r); sync(); coach() } else sync()
}
Object.assign(G, { A, play, scene, title, ending, interview, desk, holdUp: hold, time, say, lay, pick, tap, stand, back, run, accuse, verdict, findings, examine, sync, Case, CASES, hud, put, reveal, cabinet, U })
boot().catch(e => { console.error(e); $('#load').innerHTML = `<p>The model would not open.</p><p style="font-size:.9em">${String(e.message || e).slice(0, 140)}</p><button class="tab" onclick="location.reload()">Try again</button>` })
