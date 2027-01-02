// The sixteen voices: one for each job and body. A line is fetched when it is spoken.
export class Voice {
  constructor(snd, base) { this.snd = snd; this.base = base; this.C = new Map(); this.turn = {}; }
  async lines() { return this.L ||= await (await fetch(this.base + 'lines.json')).json(); }
  async tag(who) { return (await this.lines())[who]?.tag; }
  // kind: intro, boss, low, ult, done, idle. Returns the words, so that they can be shown
  async say(who, kind, { v = 1, n = null } = {}) { const L = (await this.lines())[who]?.[kind]; if (!L?.length) return null; const k = who + kind, i = n ?? (this.turn[k] = ((this.turn[k] ?? -1) + 1) % L.length), [f, text] = L[i], c = this.snd.ctx, id = this.id = (this.id || 0) + 1; if (!c) return text; try { let b = this.C.get(f); if (!b) { const a = await (await fetch(this.base + f + '.mp3')).arrayBuffer(); b = await new Promise((ok, no) => c.decodeAudioData(a, ok, no)); this.C.set(f, b); } if (id !== this.id || this.snd.mute) return text; this.hush(); const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = 1.5 * v; s.connect(g).connect(c.destination); s.start(); this.now = s; this.until = performance.now() + b.duration * 1000; s.onended = () => { if (this.now === s) this.now = null; }; } catch {} return text; }
  hush() { try { this.now?.stop(); } catch {} this.now = null; }
}
