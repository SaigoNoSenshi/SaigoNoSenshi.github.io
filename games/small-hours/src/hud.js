// The plinth: a clockwork case the model stands on. Everything you operate is an object on it.
// World units are figure-sized; the whole thing is scaled so the camera's ground plane is in screen pixels.
import * as T from 'three'
import { uber, U } from './gfx.js'
import { Kit } from './kit.js'
import { F, W, wood } from './furn.js'
import { load, figure, turn } from './figs.js'
const brass = { c: '#a97c33', m: .85, r: .34 }, oak = { c: '#5d3a22', c2: '#7d5433', pat: 16, r: .5 }
const FAR = -400 // keeps the plinth away from the rooms' own lighting
export class Hud {
  constructor(st) {
    this.st = st; this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(20, 1, 10, 9000); this.g = new T.Group(); this.scene.add(this.g); this.scene.environment = st.S.environment; this.scene.environmentIntensity = .3
    const k = new T.DirectionalLight('#ffe2b6', 2.5); k.position.set(-.55, 1.1, 1.25); this.scene.add(k); const r = new T.DirectionalLight('#8fb8c4', .7); r.position.set(1, .4, .5); this.scene.add(r)
    this.mat = uber({}); this.figs = {}; this.on = 0; this.to = 0; this.key = 0; this.keyV = 0; this.h = this.m = 0
  }
  clear() { for (const f of Object.values(this.figs)) { f.userData.m.userData.u.uFace.value.dispose(); f.userData.m.dispose() } this.figs = {}; this.g.traverse(o => { if (o.geometry && !o.userData.keep && !o.parent?.userData.k) o.geometry.dispose() }); this.g.clear() }
  async set(ppl, mins) { this.clear(); this.ppl = ppl; this.mins = mins; for (const p of ppl) { const f = figure(p, await load(p)); f.userData.sh.visible = false; f.userData.mesh.castShadow = f.userData.mesh.receiveShadow = false; this.figs[p] = f } this.build() }
  layout() {
    const G = this.st.G, W0 = G.w, H0 = G.h, n = this.ppl?.length || 5; this.w = Math.min(W0, 600); this.short = H0 < 520
    this.S = Math.min(62, this.w / 6.4) * (this.short ? .74 : H0 < 700 ? .88 : 1); this.u = this.w / this.S; this.safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sbpx')) || 0
    this.P = this.short ? 1.35 : 1.62; this.base = this.safe / this.S + .1; this.top = this.base + this.P // panel height, top of shelf
    this.hpx = (this.top + 1.86) * this.S
    const D = 2400; this.cam.fov = Math.atan(H0 / 2 / D) * 360 / Math.PI; this.cam.aspect = W0 / H0; this.cam.position.set(0, FAR + H0 / 2, D); this.cam.lookAt(0, FAR + H0 / 2, 0); this.cam.updateProjectionMatrix()
  }
  build() {
    if (!this.ppl) return; this.layout(); const keep = Object.values(this.figs); for (const o of [...this.g.children]) if (!keep.includes(o)) { this.g.remove(o); o.traverse(q => q.geometry?.dispose()) }
    const u = this.u, wide = this.st.G.w > this.w + 4, X = wide ? u / 2 : u / 2 + .6, b = this.base, t = this.top, k = new Kit(); k.track = true
    k.box(0, -1, -.5, X * 2, t + 1 - .02, .9, { ...oak, b: .05, grid: .4 }); k.box(0, t - .05, -.46, X * 2 + .12, .1, 1.16, { c: '#74492a', c2: '#8f6239', pat: 16, r: .36, b: .035, grid: .3 }); k.box(0, t - .17, -.05, X * 2 + .04, .07, .1, { c: '#472a18', c2: '#5d3a22', pat: 16, r: .4, b: .02, no: 1 })
    // the niche the figures stand in
    k.box(0, t, -.66, X * 2 + .2, 1.84, .06, { c: '#3b1f22', c2: '#2f181b', pat: 10, r: .97, b: 0, grid: .4 }); k.box(0, t + 1.82, -.6, X * 2 + .2, .08, .2, { c: '#74492a', c2: '#8f6239', pat: 16, r: .4, b: .03, grid: .4 })
    // name rail: a brass channel that holds the paper cards
    this.railY = t - .36; k.box(0, t - .53, -.03, u - .24, .022, .045, { ...brass, no: 1, b: .006 }); k.box(0, t - .2, -.03, u - .24, .022, .045, { ...brass, no: 1, b: .006 }); for (const x of [-1, 1]) for (const y of [-.53, -.2]) k.at(x * (u / 2 - .2), t + y + .011, -.0, 0, q => q.lathe(0, 0, 0, [[.035, 0], [.03, .018], [0, .02]], { ...brass, s: 10, no: 1 }), 1, Math.PI / 2)
    const cy = this.cy = b + (this.P - .55) / 2 + .02, R = this.R = Math.min(.56, (this.P - .5) / 2 + .1)
    // left: the watch sits in a turned recess
    const wx = this.wx = -u / 2 + R + .22; k.at(wx, cy, -.05, 0, q => q.lathe(0, 0, 0, [[R + .1, 0], [R + .09, .035], [R + .03, .03], [R + .01, -.04]], { c: '#3a2114', r: .5, s: 40, no: 1 }), 1, Math.PI / 2)
    // right: the winding key in its escutcheon
    const kx = this.kx = u / 2 - R - .22; k.at(kx, cy, -.05, 0, q => q.lathe(0, 0, 0, [[R + .04, 0], [R + .02, .03], [R - .1, .045], [.16, .05], [.14, .02], [0, .02]], { ...brass, s: 36, no: 1 }), 1, Math.PI / 2); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; k.at(kx + Math.cos(a) * (R - .06), cy + Math.sin(a) * (R - .06), 0, 0, q => q.lathe(0, 0, 0, [[.03, 0], [.024, .014], [0, .016]], { ...brass, c: '#7d5a24', s: 8, no: 1 }), 1, Math.PI / 2) }
    // middle: a pigeonhole with the case file standing in it
    const fw = this.fw = Math.max(1.3, u - 4 * R - 1.1), fh = this.P - .62; this.fy = b + .08; k.box(0, this.fy - .06, -.02, fw + .16, .06, .12, { ...oak, c: '#472a18', no: 1 }); for (const x of [-1, 1]) k.box(x * (fw / 2 + .05), this.fy, -.02, .06, fh * .5, .12, { ...oak, c: '#472a18', no: 1 })
    k.shade(); const body = new T.Mesh(k.build(), this.mat); this.g.add(body)
    const fk = new Kit(); fk.at(0, 0, 0, 0, q => { q.box(-.02, 0, -.03, fw - .02, fh + .02, .012, { c: '#b9955c', c2: '#a8834a', pat: 10, r: .95, b: 0 }); for (let i = 0; i < 3; i++) q.at(-.1 + i * .11, .05 + i * .02, -.015 + i * .004, 0, z => z.box(0, 0, 0, fw - .34, fh - .02, .004, { c: ['#e4e0d4', '#d9d5c8', '#ece8dc'][i], b: 0, r: .6 }), 1, 0, .02 - i * .025); q.box(0, -.01, .012, fw, fh - .1, .014, { c: '#c9a468', c2: '#b48e50', pat: 10, r: .95, b: .004 }); q.at(0, (fh - .1) * .5, .03, 0, z => z.quad(fw * .56, .2, { c: '#efe9d8', r: .95 })) }); this.file = new T.Mesh(fk.build(), this.mat); this.file.position.set(0, this.fy, .03); this.file.rotation.x = -.05; this.g.add(this.file)
    // the watch
    const w = this.watch = new T.Group(); w.position.set(wx, cy, 0); this.g.add(w); const wk = new Kit(); wk.at(0, 0, 0, 0, q => { q.lathe(0, 0, 0, [[R * .9, 0], [R, .05], [R, .1], [R * .93, .15], [R * .86, .13], [R * .85, .1]], { ...brass, c: '#b98c42', s: 48, no: 1 }); q.lathe(0, .1, 0, [[R * .86, 0], [0, 0]], { c: '#eee6d0', r: .5, s: 40, no: 1, e: .1 }); for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, l = i % 5 ? .025 : .07; q.at(Math.sin(a) * (R * .8 - l / 2), .102, -Math.cos(a) * (R * .8 - l / 2), -a, z => z.box(0, 0, 0, i % 5 ? .007 : .02, .003, l, { c: '#1d1712', b: 0, no: 1 })) } q.lathe(0, .1, R * .42, [[R * .17, .002], [R * .16, .003], [R * .15, .002]], { c: '#1d1712', s: 20, no: 1 }) }, 1, Math.PI / 2); wk.cyl(0, R + .0, .06, .05, .09, { ...brass, s: 12 }); wk.tube([[-.09, R + .07, .06], [-.1, R + .17, .06], [0, R + .23, .06], [.1, R + .17, .06], [.09, R + .07, .06]], .017, brass); w.add(new T.Mesh(wk.build(), this.mat))
    const hand = (l, wd, z) => { const q = new Kit(); q.box(0, -.06, z, wd, l + .06, .008, { c: '#1a2c4a', r: .25, m: .4, b: .003 }); q.at(0, 0, z, 0, y => y.lathe(0, 0, 0, [[wd * 1.3, 0], [wd * 1.3, .012], [0, .014]], { c: '#1a2c4a', r: .25, m: .4, s: 12 }), 1, Math.PI / 2); const m = new T.Mesh(q.build(), this.mat); w.add(m); return m }; this.hH = hand(R * .46, .036, .125); this.hM = hand(R * .72, .022, .14)
    this.pins = this.mins.map((mi, i) => { const q = new Kit(); q.ball(0, 0, 0, .042, { c: '#b3262b', r: .25, s: 12 }); const m = new T.Mesh(q.build(), uber({})), a = mi / 60 * Math.PI * 2, r = R * .965; m.position.set(Math.sin(a) * r, Math.cos(a) * r, .15); w.add(m); return m })
    // the key
    const kk = new Kit(); kk.at(0, 0, .02, 0, q => q.cyl(0, 0, 0, .05, .2, { ...brass, c: '#c49a50', s: 14 }), 1, Math.PI / 2); for (const s of [-1, 1]) kk.tube([[0, 0, .22], [s * .12, .12, .22], [s * .33, .13, .22], [s * .4, 0, .22], [s * .33, -.13, .22], [s * .12, -.12, .22]], .04, { ...brass, c: '#c49a50', closed: 1, seg: 30, s: 8 }); this.keyM = new T.Mesh(kk.build(), this.mat); this.keyM.position.set(kx, cy, 0); this.keyM.scale.setScalar(R / .56); this.g.add(this.keyM)
    // figures on the shelf
    this.ppl.forEach((p, i) => { const f = this.figs[p], sp = (u - .5) / this.ppl.length; f.userData.x = -u / 2 + .25 + sp * (i + .5); f.position.set(f.userData.x, t + .11, -.34); f.scale.setScalar(.93); if (!f.parent) this.g.add(f) })
    this.place(); this.g.scale.setScalar(this.S); this.slide()
  }
  slide() { this.g.position.set(0, FAR - (1 - this.on) * (this.hpx + 30), 0) }
  // screen position of a point on the plinth
  px(x, y) { return [this.st.G.w / 2 + x * this.S, this.st.G.h - y * this.S] }
  place() { const { px } = this, G = this.st.G; this.areas = { watch: [this.wx, this.cy, this.R + .12], key: [this.kx, this.cy, this.R + .12], file: [0, this.fy + (this.P - .62) / 2, this.fw / 2, (this.P - .62) / 2 + .05] } }
  time(i, full, now) { this.ti = i; const m = this.mins[i]; this.tm = m / 60 * Math.PI * 2; this.th = m / 720 * Math.PI * 2; if (now) { this.m = this.tm; this.h = this.th } this.pins.forEach((p, j) => { const q = p.material.userData.u; p.scale.setScalar(j === i ? 1.5 : 1); q.uGhost.value = 0; p.material.emissive?.setRGB(j === i ? .35 : 0, 0, 0); p.visible = true; p.userData.full = full[j] }) }
  frame(dt, t) {
    if (!this.ppl) return false; const L = 1 - Math.exp(-dt * 11); if (Math.abs(this.on - this.to) > .0005) { this.on += (this.to - this.on) * (this.st.instant ? 1 : L); this.slide() } if (this.on < .004) { this.st.G.fin.uniforms.hudY.value = -1; return false }
    this.m += (this.tm - this.m) * L; this.h += (this.th - this.h) * L; this.hM.rotation.z = -this.m; this.hH.rotation.z = -this.h; this.key += this.keyV * dt; this.keyV *= Math.exp(-dt * 1.3); this.keyM.rotation.z = -this.key
    this.ppl.forEach((p, i) => { const f = this.figs[p], sel = this.sel === p, y = this.top + .11 + (sel ? .14 : 0); f.position.y += (y - f.position.y) * L; f.position.z += ((sel ? -.05 : -.34) - f.position.z) * L; f.rotation.y = Math.sin(t * .5 + i * 1.7) * .1 + f.userData.x * -.045; if (!sel) turn(f, 'head', Math.sin(t * .7 + i * 2.1) * .04, Math.sin(t * .31 + i * 3.3) * .32, 0) })
    this.st.G.fin.uniforms.hudY.value = (this.hpx - 6) * this.on / this.st.G.h; return true
  }
}
