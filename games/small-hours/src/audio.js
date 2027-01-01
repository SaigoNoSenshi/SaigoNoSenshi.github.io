// Music with overlapping loops, ambience beds and small wooden sounds. Starts on the first touch.
const LOOP = { title: 77.76, song: 0, home: 87.12, ending: 88.92, desk: 38.4, case: 50.56, talk: 28.16, storm: 42.24, sea: 39.68, reveal: 47.36 }, FX = ['place', 'lift', 'tap', 'tick', 'paper', 'pen', 'wrong', 'blow', 'open', 'wind', 'splash', 'thunder', 'enter', 'find', 'solved', 'break', 'hello', 'shutter', 'tear', 'stamp', 'brush']
let X, mG, sG, aG, buf = {}, want = null, cur = null, amb = {}, wantA = {}, v = { m: .7, s: .9 }, lastV = 0
const get = n => buf[n] || (buf[n] = fetch(`audio/${n}.mp3`).then(r => { if (!r.ok) throw Error(n); return r.arrayBuffer() }).then(b => new Promise((y, n2) => X.decodeAudioData(b, y, n2))).catch(e => { delete buf[n]; throw e }))
function start() {
  if (X) { if (X.state !== 'running' && !document.hidden) X.resume().catch(() => {}); return }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch {}
  X = new AC({ latencyHint: 'interactive' }); const c = X.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 3; c.connect(X.destination); mG = X.createGain(); sG = X.createGain(); aG = X.createGain(); for (const g of [mG, sG, aG]) g.connect(c); vol(v.m, v.s); X.resume().catch(() => {})
  FX.forEach(f => get(f).catch(() => {})); const w = want; want = null; if (w) music(w); for (const a in wantA) bed(a, wantA[a])
}
function vol(m, s) { v = { m, s }; if (!X) return; const t = X.currentTime; mG.gain.setTargetAtTime(m * .9, t, .08); sG.gain.setTargetAtTime(s, t, .05); aG.gain.setTargetAtTime(s * .8, t, .1) }
async function music(n) {
  if (want === n) return; want = n; if (!X) return; const old = cur; cur = null; if (old) { clearTimeout(old.tm); old.g.gain.cancelScheduledValues(X.currentTime); old.g.gain.setTargetAtTime(0, X.currentTime, .55); setTimeout(() => old.src.forEach(s => { try { s.stop() } catch {} }), 3500) }
  let b; try { b = await get(n) } catch { return } if (want !== n) return; for (const k in buf) if (LOOP[k] !== undefined && k !== n && k !== 'talk' && k !== 'case') delete buf[k]
  const g = X.createGain(); g.connect(mG); g.gain.setValueAtTime(0, X.currentTime); g.gain.linearRampToValueAtTime(1, X.currentTime + (old ? 1.4 : .3)); const me = cur = { g, src: [], tm: 0 }; let at = X.currentTime + .1
  const go = () => { if (cur !== me) return; const s = X.createBufferSource(); s.buffer = b; s.connect(g); s.start(at); me.src = [...me.src.slice(-1), s]; if (!LOOP[n]) return; at += LOOP[n]; me.tm = setTimeout(go, Math.max(0, (at - X.currentTime - 2) * 1000)) }; go()
}
async function bed(n, l) { wantA[n] = l; if (!X) return; let a = amb[n]; if (!a) { if (!l) return; a = amb[n] = { g: X.createGain() }; a.g.gain.value = 0; a.g.connect(aG); try { const b = await get(n), s = X.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .03; s.loopEnd = b.duration - .05; s.connect(a.g); s.start() } catch { delete amb[n]; return } } a.g.gain.setTargetAtTime(wantA[n], X.currentTime, .8) }
async function play(n, g = 1, r = 1) { if (!X) return; try { const b = await get(n), s = X.createBufferSource(), q = X.createGain(); s.buffer = b; s.playbackRate.value = r * (n === 'place' || n === 'tap' || n === 'lift' ? .94 + Math.random() * .12 : 1); q.gain.value = g; s.connect(q); q.connect(sG); s.start() } catch {} }
// each speaker ticks along at a pitch of their own, like a fingernail on wood
function voice(w) { if (!X || X.currentTime - lastV < .055) return; lastV = X.currentTime; let h = 0; for (const c of w || 'x') h = (h * 31 + c.charCodeAt(0)) % 97; play('tap', .16, .75 + h / 97 * .9) }
// spoken lines: assets/voice/<hash of speaker + text>.mp3, with a 20-per-second loudness track for the lips
import { H } from './words.js'
let lips = null, now = null, vG = null
fetch('voice/lips.json').then(r => r.json()).then(j => { lips = j }).catch(() => { lips = {} })
const clip = (w, t) => { const f = H(w + t); return lips?.[f] ? f : null }, vget = f => { const n = '../voice/' + f; return get(n) }
const duck = on => { if (X) mG.gain.setTargetAtTime(v.m * (on ? .42 : .9), X.currentTime, on ? .12 : .5) }
function hush() { if (now) { const q = now; now = null; try { q.s.stop() } catch {} q.fin() } }
async function speak(w, t) {
  hush(); const f = clip(w, t); if (!f || !X || X.state !== 'running' || v.s < .02) return null; let b; try { b = await Promise.race([vget(f), new Promise((_, n) => setTimeout(n, 2600))]) } catch { return null }
  hush(); const s = X.createBufferSource(); s.buffer = b; if (!vG) { vG = X.createGain(); vG.gain.value = 1.25; vG.connect(sG) } s.connect(vG); const t0 = X.currentTime + .03; s.start(t0); duck(true); let fin; const done = new Promise(r => { fin = r }), h = { s, dur: b.duration, done, get on() { return now === h }, amp: () => { const i = (X.currentTime - t0) * 20, L = lips[f]; return i < 0 || i >= L.length ? 0 : parseInt(L[i | 0], 16) / 15 }, stop: hush }; h.fin = () => { duck(false); fin() }; s.onended = () => { if (now === h) { now = null; h.fin() } }; return now = h
}
export const A = { speak, hush, clip, pre: (w, t) => { const f = clip(w, t); if (f && X) vget(f).catch(() => {}) }, get talking() { return !!now }, start, vol, music, amb: bed, play, voice, hello: () => play('hello', .7), hide: h => { if (X) h ? X.suspend().catch(() => {}) : X.resume().catch(() => {}) }, get state() { return X?.state }, info: () => ({ want, cur: !!cur, buf: Object.keys(buf), beds: Object.keys(amb) }) }
