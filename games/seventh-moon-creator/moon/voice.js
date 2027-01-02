// Twelve heroes, twelve voices. A line is fetched when it is spoken: <hero>-<kind><number>, or <hero>-job-<job> and <hero>-ult-<job>.
import { WHO } from './who.js';
const COUNT = { pick: 2, boss: 1, low: 2, win: 2, idle: 2, cry: 3, pain: 2 };
export class Voice {
  constructor(snd, base) { this.snd = snd; this.base = base; this.C = new Map(); this.turn = {}; this.id = 0; }
  async lines() { return this.L ||= await (await fetch(this.base + 'lines.json')).json(); }
  // whose voice: the hero he started from, as long as he is still the same kind of person; otherwise the one of that body who was born to this job
  who(id, sex, job) { if (WHO[id]?.sex === sex) return id; const S = Object.keys(WHO).filter(k => WHO[k].sex === sex); return S.find(k => WHO[k].job === job) || S[0]; }
  // kind: pick, job, ult, boss, low, win, idle, cry, pain. soft: only if nobody is speaking. Returns the words, so that they can be shown
  async say(who, kind, { job, soft, v = 1, wet = 0 } = {}) {
    const now = performance.now(), busy = this.now && now < this.until; if (soft && busy) return null; const k = who + kind, n = COUNT[kind]; let name = `${who}-${kind}-${job}`; if (n) { const i = this.turn[k] = ((this.turn[k] ?? -1) + 1) % n; name = kind === 'pain' ? `${who}-cry${3 + i}` : `${who}-${kind}${i}`; }
    const id = ++this.id, text = (await this.lines().catch(() => ({})))[name], c = this.snd.ctx; if (!text || !c || this.snd.mute) return text || null;
    try { const b = await this.get(name); if (id !== this.id) return text; this.hush(); const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = 1.5 * v; s.connect(g).connect(c.destination); if (wet && this.snd.wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.snd.wet); } s.start(); this.now = s; this.until = performance.now() + b.duration * 1000; if (b.duration > .9) this.snd.under(true); s.onended = () => { if (this.now === s) { this.now = null; this.snd.under(false); } }; } catch {} return text;
  }
  async get(name) { let b = this.C.get(name); if (!b) { const a = await (await fetch(this.base + name + '.mp3')).arrayBuffer(); b = await new Promise((ok, no) => this.snd.ctx.decodeAudioData(a, ok, no)); if (this.C.size > 40) this.C.delete(this.C.keys().next().value); this.C.set(name, b); } return b; }
  // before a fight: everything that has to come at once
  ready(who, job) { if (!this.snd.ctx) return; for (const n of ['boss0', 'low0', 'low1', 'win0', 'win1', 'cry0', 'cry1', 'cry2', 'cry3', 'cry4', 'ult-' + job]) this.get(`${who}-${n}`).catch(() => {}); }
  hush() { const s = this.now; this.now = null; this.snd.under(false); try { s?.stop(); } catch {} }
}
