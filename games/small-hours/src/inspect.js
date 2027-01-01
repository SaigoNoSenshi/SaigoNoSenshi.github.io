// Picking things up. Each object is handled the way it asks to be: turned, lifted, dusted.
import * as T from 'three'
import { uber } from './gfx.js'
import { Kit } from './kit.js'
import { W, wood } from './furn.js'
const Z0 = 140, clamp = (x, a, b) => Math.min(b, Math.max(a, x))
export class Inspect {
  constructor(st) { this.st = st }
  make(id) { // builds the object as a centred group about one unit across
    const st = this.st, d = st.def.inspect?.[id], e = st.ev[id], g = new T.Group(), inn = new T.Group(); g.add(inn); const o = { g, inn, parts: [], act: { kind: 'turn' } }
    const mesh = k => { const m = new T.Mesh(k.build(), st.mat); m.castShadow = m.receiveShadow = true; return m }
    if (d) { const k = new Kit(); const r = d(k, () => new Kit()); k.shade([]); inn.add(mesh(k)); for (const p of r.parts || []) { const m = mesh(p.k); m.position.set(...(p.at || [0, 0, 0])); inn.add(m); o.parts.push(m) } o.act = r.act; if (r.extra) r.extra(inn, T) } else if (e) { const m = new T.Mesh(e.m.geometry, st.mat); m.userData.keep = 1; m.castShadow = m.receiveShadow = true; inn.add(m) }
    const b = new T.Box3().setFromObject(inn), c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()); inn.position.sub(c); const q = 1 / Math.max(s.x, s.y, s.z, .01); g.scale.setScalar(q); o.k = q; o.flat = s.x < s.z * .35; o.w = Math.hypot(s.x, s.z) * q; o.h = Math.hypot(s.y, s.z * .6) * q; return o
  }
  drop(o) { o.g.traverse(m => { if (m.isMesh && !m.userData.keep) { m.geometry.dispose(); if (m.material !== this.st.mat) { m.material.map?.dispose(); m.material.dispose() } } }); o.g.removeFromParent() }
  open(id, done) {
    const st = this.st; this.id = id; this.done = done; const o = this.o = this.make(id), a = o.act; this.ok = false; this.touched = 0; this.spun = 0; this.hold = 0; this.lift = 0; this.t = 0
    st.aside([2.6, 3.9, Z0 + 3.6], [0, 0, Z0], 120, Z0); o.g.position.set(0, 0, Z0); this.r = { x: a.start?.[0] ?? .35, y: a.start?.[1] ?? (o.flat ? -1.2 : .5) }; this.v = { x: 0, y: 0 }; st.S.add(o.g); Object.assign(st.w, { tx: 0, ty: -.05, tz: Z0, d: this.fit(o), az: 0, el: a.el ?? .3 }); Object.assign(st.o, st.w); st.o.d += .9; st.focus = .9
    const k = new Kit(); k.box(0, -.95, 0, 9, .1, 5, { c: '#27453c', c2: '#1f382f', pat: 10, r: .97, grid: .4 }); for (let i = -12; i < 13; i++) { k.box(i * .36, -.851, 0, .004, .002, 4.9, { c: '#5b7a6c', b: 0, no: 1 }); if (Math.abs(i) < 9) k.box(0, -.851, i * .28, 8.8, .002, .004, { c: '#5b7a6c', b: 0, no: 1 }) } this.mat = new T.Mesh(k.build(), st.mat); this.mat.receiveShadow = true; this.mat.position.z = Z0; st.S.add(this.mat)
    if (a.kind === 'dust') { const q = new Kit(); q.rod([0, .1, 0], [.05, .75, .12], .022, wood('#8a5a30')); q.lathe(0, 0, 0, [[.0, 0], [.07, .03], [.06, .12], [.028, .16]], { c: '#d8c7a4', r: 1, s: 14 }); this.brush = new T.Mesh(q.build(), st.mat); this.brush.castShadow = true; this.brush.position.set(.22, -.18, Z0 + .5); st.S.add(this.brush) }
    st.dirty = 1; st.shadow(); this.pose()
  }
  fit(o) { const c = this.st.G.cam, t = Math.tan(c.fov * Math.PI / 360); return Math.max(o.h / .58 / 2 / t, o.w / .86 / 2 / t / c.aspect) + .35 }
  close() { const st = this.st; if (!this.o) return; this.drop(this.o); this.o = null; st.S.remove(this.mat); this.mat.geometry.dispose(); if (this.brush) { st.S.remove(this.brush); this.brush.geometry.dispose(); this.brush = null } st.unaside() }
  pose() { const o = this.o; o.g.rotation.set(this.r.x, this.r.y, 0); const a = o.act; if (a.kind === 'lift') { const p = o.parts[a.part || 0], k = this.lift, d = a.dir || [0, 1, 0]; p.userData.p0 ||= p.position.clone(); p.position.copy(p.userData.p0).addScaledVector(new T.Vector3(...d), k * a.dist); p.rotation.set((a.rot?.[0] || 0) * k, (a.rot?.[1] || 0) * k, (a.rot?.[2] || 0) * k) } this.st.dirty = 1 }
  move(dx, dy, x, y) {
    const o = this.o; if (!o) return; const a = o.act, st = this.st; this.touched = 1
    if (a.kind === 'dust' && !this.ok) { const r = st.ray(x, y), h = r.intersectObject(a.plane, false)[0]; if (h) { this.brush.position.copy(h.point).add(new T.Vector3(0, .02, .02)); this.brush.rotation.z = clamp(-dx * .05, -.5, .5); if (a.rub(h.uv)) { this.win() } st.dirty = 1; this.scr = 1 } return }
    if (a.kind === 'lift' && !this.ok) { this.lift = clamp(this.lift - dy / (st.G.h * .28), 0, 1); this.r.y += dx * .006; this.pose(); if (this.lift >= .97) this.win(); return }
    this.v.y = dx * .0105; this.v.x = dy * .0095; this.r.y += this.v.y; this.spun += Math.abs(this.v.x) + Math.abs(this.v.y); this.r.x = clamp(this.r.x + this.v.x, -1.6, 1.6); this.pose()
  }
  win() { if (this.ok) return; this.ok = true; this.done?.(this.id) }
  facing() { const n = this.o.act.n; if (!n) return 1; const v = new T.Vector3(...n).applyQuaternion(this.o.g.quaternion), c = this.st.G.cam.position.clone().sub(this.o.g.position).normalize(); return v.dot(c) }
  frame(dt, held) {
    const o = this.o; if (!o) return; this.t += dt; const a = o.act; if (!held && a.kind === 'turn') { this.r.y += this.v.y *= Math.exp(-dt * 4); this.r.x = clamp(this.r.x + (this.v.x *= Math.exp(-dt * 4)), -1.6, 1.6); if (Math.abs(this.v.y) + Math.abs(this.v.x) > .0004) this.pose() }
    if (a.kind === 'turn' && !this.ok) { if (!a.n) { if (this.spun > 1.7) this.win() } else if (this.touched && this.t > .3 && this.facing() > .78) { this.hold += dt; if (this.hold > .28) this.win() } else this.hold = 0 }
    if (a.kind === 'lift' && !this.ok && !held && this.lift > 0) { this.lift = Math.max(0, this.lift - dt * .7); this.pose() }
  }
  // test hook: performs the gesture
  solve() { const a = this.o.act; if (a.kind === 'lift') { this.lift = 1; this.pose() } if (a.kind === 'dust') a.all(); this.win() }
  // a flash photograph for the case file
  snap(id, px = 300) {
    const st = this.st, o = this.make(id), a = o.act, S = new T.Scene(); S.background = new T.Color('#3a3a38'); S.environment = st.S.environment; S.environmentIntensity = a.up && a.n?.[0] === 0 ? .12 : .5; const l = new T.DirectionalLight('#fff', a.up && a.n?.[0] === 0 && Math.abs(a.n[1]) < .05 ? 1.9 : 4.2); l.position.set(.5, 1.1, 2.2); S.add(l, o.g)
    if (a.n) { const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(...a.n).normalize(), new T.Vector3(.12, .42, 1).normalize()); o.g.quaternion.copy(q); if (a.up) { const e = new T.Euler().setFromQuaternion(q, 'YXZ'); e.z = 0; o.g.rotation.copy(e) } } else o.g.rotation.set(a.start?.[0] ?? .35, a.start?.[1] ?? (o.flat ? -1.3 : .45), 0)
    if (a.kind === 'lift') { const p = o.parts[a.part || 0]; p.position.addScaledVector(new T.Vector3(...(a.dir || [0, 1, 0])), a.dist * .75) } if (a.kind === 'dust') a.all()
    const c = new T.PerspectiveCamera(28, 1.25, .1, 20); c.position.set(0, .36, 2.3); c.lookAt(0, 0, 0); const w = px, h = Math.round(px / 1.25), rt = new T.WebGLRenderTarget(w, h, { samples: 4 }), R = st.G.r; R.setRenderTarget(rt); R.render(S, c); const b = new Uint8Array(w * h * 4); R.readRenderTargetPixels(rt, 0, 0, w, h, b); R.setRenderTarget(null); rt.dispose(); this.drop(o)
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'), im = x.createImageData(w, h); let sd = 7; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = ((h - 1 - j) * w + i) * 4, t = (j * w + i) * 4; sd = (sd * 16807) % 2147483647; const u = i / w - .5, v = j / h - .5; let g = Math.pow((b[q] * .34 + b[q + 1] * .5 + b[q + 2] * .16) / 255, .46); g = g * g * (3 - 2 * g) * (1.06 - (u * u + v * v) * 1.1) + (sd / 2147483647 - .5) * .07; im.data[t] = 255 * (g * .93 + .035); im.data[t + 1] = 255 * (g * .885 + .03); im.data[t + 2] = 255 * (g * .80 + .03); im.data[t + 3] = 255 } x.putImageData(im, 0, 0); return cv.toDataURL('image/jpeg', .82)
  }
}
