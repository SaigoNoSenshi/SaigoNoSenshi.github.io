// Progress lives in this browser only.
import { QUESTS, RANKS, MISSIONS } from './data.js?v=2';
const KEY = 'downdraft.v1';
const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
const DEF = () => ({ cr: 1200, xp: 0, jets: ['swift'], jet: 'swift', liv: 'bare', ups: { engine: 0, frame: 0, gun: 0, rack: 0, seeker: 0, weather: 0 }, specs: ['still'], spec: 'still', done: {}, logs: [], q: [], qi: 0, daily: '', chase: 0, rush: 0, seen: 0, set: { diff: 1, sfx: .8, music: .55, style: 'drive', quality: 'auto', invert: false, assist: true, autofire: touch, shake: 1, buzz: true, fps: false, open: false, sens: 1, map: true, guide: 'near', calls: true, cine: true } });
export const S = DEF();
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) { const d = DEF(); Object.assign(S, o); S.set = { ...d.set, ...o.set }; S.ups = { ...d.ups, ...o.ups }; delete S.set.tier; } } catch { }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }
export function wipe() { const s = S.set; Object.assign(S, DEF()); S.set = s; quests(); save(); }
export function quests() { while (S.q.length < 3) { let i, g = 0; do { i = (S.qi * 7 + 3 + g++) % QUESTS.length; } while (S.q.some(q => q.i === i) && g < 20); S.qi++; S.q.push({ i, p: 0 }); } }
quests();
export const rank = () => { let r = 0; RANKS.forEach((q, i) => { if (S.xp >= q[0]) r = i; }); return { i: r, name: RANKS[r][1], next: RANKS[r + 1], from: RANKS[r][0] }; };
export const open = i => S.set.open || i === 0 || !!S.done[MISSIONS[i - 1].id];
export const bosses = () => MISSIONS.filter(m => m.kind === 'boss' && S.done[m.id]).length;
export const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const val = (id, g, win) => { const s = g.st, k = s.kinds; return { dart: k.dart, kite: k.kite, bomber: k.bomber, ground: k.ground, near: s.near, knife: s.knife, conduit: s.conduit, low: Math.floor(s.low), deflect: s.deflect, shake: s.loop, boss: s.boss, rings: s.rings, box: s.box, multi: s.multi, clean: win && !s.lost ? 1 : 0 }[id] || 0; };
export function medal(o, g) { const s = g.st, [k, n] = o; return { hull: g.J.hull / g.J.max * 100 >= n && !s.lost, box: s.box, rings: s.rings >= n, knife: s.knife >= n, loop: s.loop >= n, nerve: s.near >= n, escort: g.tern && g.tern.hp >= n, kills: s.kills >= n, noloss: !s.lost, time: g.time >= n, roll: s.deflect >= n }[k] ? 1 : 0; }
export const medalText = ([k, n]) => ({ hull: `Finish with ${n}% hull, no aircraft lost`, box: 'Find the flight recorder', rings: `Fly ${n} rings`, knife: `Fly ${n} gap${n > 1 ? 's' : ''} on edge`, loop: `Loop ${n > 1 ? n + ' hunters' : 'a hunter'} off your tail`, nerve: `${n} near misses`, escort: `Tern above ${n}%`, kills: `${n} kills`, noloss: 'Lose no aircraft', time: `${n} seconds to spare`, roll: `Roll away ${n} shots` }[k]);
export function settle(g, ms, win) { // pay, medals, contracts, rank
  const D = g.D, out = { pay: 0, lines: [], medals: [], quests: [], up: null }, was = rank().i; const add = (t, n) => { n = Math.round(n / 10) * 10; if (n > 0) { out.pay += n; out.lines.push([t, n]); } }; const earn = Math.pow(Math.max(0, g.score), .65); add('Flying', earn * 2.4 * D.pay); if (win) add('Mission', (ms.kind === 'boss' ? 2200 : 1100) * D.pay * (ms.id === 'daily' ? 2 : 1));
  if (win && ms.opt && ms.th !== undefined) { const old = S.done[ms.id]?.m || [0, 0, 0], now = [1, ...ms.opt.map(o => medal(o, g))]; out.medals = now; const m = now.map((v, i) => v || old[i] ? 1 : 0), fresh = m.reduce((a, v, i) => a + (v && !old[i] ? 1 : 0), 0); add('New marks', fresh * 500); S.done[ms.id] = { m, best: Math.max(S.done[ms.id]?.best || 0, g.score), d: Math.max(S.done[ms.id]?.d ?? 0, g.o.diff) }; } if (g.st.box && ms.th !== undefined) { const i = MISSIONS.findIndex(m => m.id === ms.id); if (!S.logs.includes(i)) S.logs.push(i); }
  if (ms.kind === 'chase') { const km = g.s / 1000; out.record = km > S.chase; S.chase = Math.max(S.chase, km); add('Distance', km * 45 * D.pay); } if (ms.id === 'daily') S.daily = today();
  for (const q of S.q) { const [id, t, n, r] = QUESTS[q.i], v = id === 'chase' ? (ms.kind === 'chase' ? g.s / 1000 : 0) : val(id, g, win), p0 = q.p; q.p = Math.min(n, id === 'chase' ? Math.max(q.p, Math.floor(v)) : q.p + v); if (q.p >= n) { q.done = 1; add('Contract', r); } out.quests.push([t.replace('{n}', n), p0, q.p, n]); } S.q = S.q.filter(q => !q.done); quests();
  S.cr += out.pay; S.xp += Math.round(earn * 1.5 * D.pay + (win ? 400 : 60)); if (rank().i > was) out.up = rank().name; save(); return out; }
