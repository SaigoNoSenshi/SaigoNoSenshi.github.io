// The workbench: lights, the model under construction, its figures, the camera and the view from inside.
import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { Gfx, U, MAXR, uber } from './gfx.js'
import { Kit, C } from './kit.js'
import { F, W, wall, trim, wood } from './furn.js'
import { load, figure, joints, turn } from './figs.js'
import { Actor } from './act.js'
const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2, lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x))
export class Stage {
  constructor(canvas) {
    this.G = new Gfx(canvas); const S = this.S = new T.Scene(); S.background = new T.Color('#0b1517')
    S.environment = new T.PMREMGenerator(this.G.r).fromScene(new RoomEnvironment(), .04).texture; S.environmentIntensity = .2
    const k = this.key = new T.SpotLight('#ffdcae', 900, 0, .46, .75, 2); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -.0004; k.shadow.normalBias = .03; k.shadow.camera.near = 4; k.shadow.camera.far = 40; S.add(k, k.target)
    this.rim = new T.DirectionalLight('#6fa9bd', .9); this.rim.position.set(-6, 7, -7); S.add(this.rim)
    this.mat = uber({}); this.root = new T.Group(); S.add(this.root)
    this.tg = new T.Vector3(); this.o = { az: -.35, el: .2, d: 16, tx: 0, ty: 3, tz: 0 }; this.w = { ...this.o }; this.fp = null; this.figs = {}; this.an = []; this.t = 0; this.ins = { b: 0, t: 0 }; this.lastShadow = 0; this.q = { k: 1 }
    this.bench(); this.free = true; U.uAmb.value.set('#16262c')
  }
  bench() {
    const k = new Kit(), g = this.benchG = new T.Group(); k.box(0, -.06, 0, 6, .06, 3.4, { c: '#4a2a1a', c2: '#6b4026', pat: 1, r: .45, b: .02, grid: .4 })
    k.at(-1.55, 0, -.5, .5, q => { for (let i = 0; i < 5; i++) q.at(i * .09 - .2, .02, (i % 2) * .05, 1.5 + i * .06, z => { z.rod([0, 0, -.1], [0, 0, .06], .016, { ...wood('#a8743c'), b: .004, s: 10 }); z.rod([0, 0, .06], [0, 0, .2], .006, { c: W.steel, m: .9, r: .3 }) }) })
    for (const [x, z, c] of [[1.35, -.75, '#2f6f6a'], [1.5, -.6, '#a8323a'], [1.62, -.8, '#d2a13a'], [1.42, -.95, '#e6dfcf']]) { k.cyl(x, 0, z, .055, .085, { c: '#cfd4cf', r: .25, s: 16 }); k.cyl(x, .08, z, .047, .008, { c, r: .3, s: 16, no: 1 }) }
    k.lathe(1.75, 0, -.35, [[0, 0], [.07, 0], [.08, .17], [.07, .17], [.06, .02]], { c: '#4f7d8a', r: .3, s: 16 }); for (let i = 0; i < 6; i++) k.rod([1.75, .03, -.35], [1.75 + Math.sin(i * 1.1) * .07, .34 + .03 * (i % 3), -.35 + Math.cos(i * 1.1) * .07], .006, { c: ['#b98a45', '#7a2b2b', '#2f5146'][i % 3] })
    k.at(-1.5, 0, .55, .3, q => { q.box(0, 0, 0, .36, .012, .26, { c: '#2f5a50', r: .9 }); q.rod([-.14, .018, .05], [.16, .018, -.04], .005, { c: W.brass, m: .8 }) })
    k.shade(); const m = new T.Mesh(k.build(), this.mat); m.receiveShadow = true; g.add(m); g.scale.setScalar(5.2); g.position.y = -.42; this.S.add(g)
    // the workshop window behind, rain running down the glass
    const sh = this.win = new T.ShaderMaterial({ depthWrite: false, toneMapped: false, uniforms: { t: U.uT, fl: U.uFlash }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float t,fl;float h(float n){return fract(sin(n)*43758.5);}
void main(){vec2 p=v;vec2 g=fract(p*vec2(4.,3.));float mull=step(.035,g.x)*step(g.x,.965)*step(.03,g.y)*step(g.y,.97);vec3 c=mix(vec3(.018,.05,.06),vec3(.05,.13,.15),p.y);
for(int i=0;i<7;i++){float f=float(i);vec2 q=vec2(h(f*3.1),h(f*7.7)*.55+.08);float d=length((p-q)*vec2(1.9,1.));c+=mix(vec3(1.,.55,.2),vec3(.5,.8,.8),h(f))*.09*smoothstep(.09+.05*h(f+2.),0.,d);}
for(int i=0;i<3;i++){float s=26.+float(i)*17.;float id=floor(p.x*s);float y=fract(p.y*1.3+t*(.22+.5*h(id+float(i)*9.))+h(id));c+=vec3(.05,.09,.1)*smoothstep(.86,1.,y)*step(.62,h(id*1.7));}
c+=fl*vec3(.5,.65,.8);c*=mull;float e=smoothstep(0.,.06,v.x)*smoothstep(1.,.94,v.x)*smoothstep(0.,.06,v.y)*smoothstep(1.,.94,v.y);gl_FragColor=vec4(c*e+vec3(.006,.011,.012),1.);}` })
const w = this.winM = new T.Group(), wk = new Kit(), pl = { c: '#6b4a30', c2: '#54371f', pat: 5, r: .9 }; w.scale.setScalar(5.2); this.S.add(w)
    wk.box(-1.1, -2.2, -.12, 6.6, 4.6, .1, { ...pl, grid: .5, b: 0 }); wk.box(4.35, -2.2, -.12, .7, 4.6, .1, { ...pl, b: 0 }); wk.box(3.1, -2.2, -.12, 1.85, 1.7, .1, { ...pl, b: 0 }); wk.box(3.1, 1.6, -.12, 1.85, .8, .1, { ...pl, b: 0 }); for (const x of [2.18, 4.02]) wk.box(x, -.55, 0, .09, 2.2, .1, wood('#3a2416')); for (const y of [-.58, 1.58]) wk.box(3.1, y, 0, 1.95, .09, .14, wood('#3a2416'))
    for (const [y, x0, n] of [[.25, -3.1, 9], [-.75, -2.9, 8]]) { wk.box(x0 + n * .17, y, .1, n * .36, .04, .28, wood('#4a2c1a')); for (let i = 0; i < n; i++) { const h = .2 + ((i * 7) % 5) * .035, c = ['#3f6f86', '#c9b48a', '#8a3a3a', '#4f7a5a', '#dfd6c0', '#7a5a8a'][(i * 5 + (y > 0 ? 1 : 3)) % 6]; if (i % 4 === 3) { wk.ball(x0 + i * .34, y + .17, .1, [.085, .11, .09], { c: '#c09068', r: .6 }); wk.cyl(x0 + i * .34, y + .04, .1, .04, .05, { c: '#c09068' }) } else { wk.lathe(x0 + i * .34, y + .04, .1, [[0, 0], [.07, 0], [.06, .03], [.05, h * .6], [.07, h], [.03, h + .05]], { c, r: .7, s: 12 }); wk.ball(x0 + i * .34, y + h + .12, .1, .042, { c: '#b98a62', s: 9 }); wk.at(x0 + i * .34, y + h + .13, .06, 0, q => q.lathe(0, 0, 0, [[.055, 0], [.072, .006]], { c: '#c9a040', m: .6, r: .4, s: 16 }), 1, Math.PI / 2) } } }
    for (let i = 0; i < 6; i++) { const x = .45 + i * .24; wk.rod([x, 1.15, .02], [x, .95 - (i % 3) * .08, .02], .022, wood('#9a6a3a')); wk.rod([x, .95 - (i % 3) * .08, .02], [x, .6 - (i % 3) * .1, .02], .009, { c: W.steel, m: .85, r: .35 }) } wk.box(1.05, 1.17, .02, 1.6, .05, .05, wood('#3a2416')); wk.at(1.1, -.1, .02, .0, q => { const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(1, .09); sh.lineTo(1, .15); sh.lineTo(0, .3); q.shape(sh, .01, { c: W.steel, m: .8, r: .4 }); q.box(-.1, .02, 0, .22, .28, .05, wood('#7a4a28')) }, 1, 0, -.12); wk.box(-.05, .3, .01, .42, .6, .012, { c: '#e2d9c0', c2: '#8a3a3a', pat: 15, r: .95 }); wk.box(-.05, .74, .02, .42, .17, .012, { c: '#a8402f', r: .9 })
    const wm = new T.Mesh(wk.build(), this.mat); wm.receiveShadow = true; w.add(wm); const pn = new T.Mesh(new T.PlaneGeometry(1.86, 2.2), sh); pn.position.set(3.1, .5, -.06); w.add(pn); w.position.set(0, 9, -12); this.lampW = new T.PointLight('#ffb870', 130, 26, 1.7); this.lampW.position.set(-5, 15, -6); this.S.add(this.lampW)
  }
  clear() { this.an = []; for (const f of Object.values(this.figs)) { this.S.remove(f); f.userData.m.dispose(); f.userData.m.userData.u.uFace.value.dispose() } this.figs = {}; this.root.traverse(o => { o.geometry?.dispose(); o.dispose?.() }); this.root.clear(); this.mirror = null; this.ev = {}; this.def = null; this.fp = null; U.uInv.value.identity(); this.root.rotation.set(0, 0, 0) }
  // def: {rooms, build(s), size:[w,h,d], ...}
  async set(def, people) {
    await joints(); this.clear(); this.def = def; const s = this, K = this.K = { core: new Kit(), L: new Kit(), R: new Kit(), left: new Kit(), right: new Kit(), fp: new Kit(), top: new Kit() }; for (const k of Object.values(K)) k.track = true; K.L.track = K.R.track = K.fp.track = K.top.track = K.left.track = K.right.track = false
    this.sw = {}; this.ev = {}; this.hands = []; this.tick = []; this.bb = new T.Box3(); this.glass = []
    for (let i = 0; i < MAXR; i++) { U.uRmin.value[i].set(99, 99, 99); U.uRmax.value[i].set(99, 99, 99); U.uRcol.value[i].setRGB(0, 0, 0) }
    def.rooms.forEach((r, i) => { r.i = i; const [x, y, z, w, h, d] = r.b; U.uRmin.value[i].set(x, y, z); U.uRmax.value[i].set(x + w, y + h, z + d); const l = r.lamp || [w / 2, h - .6, d / 2]; U.uRlamp.value[i].set(x + l[0], y + l[1], z + l[2]); r.col = C(r.light || '#ffc98a').clone().multiplyScalar(r.int ?? 2.6); U.uRcol.value[i].copy(r.col); this.bb.union(new T.Box3(new T.Vector3(x, y, z), new T.Vector3(x + w, y + h, z + d))) })
    def.build(this, K)
    const occ = K.core.occ; const mesh = (k, g = this.root) => { if (!k.p.length) return null; k.shade(occ); const m = new T.Mesh(k.build(), this.mat); m.castShadow = m.receiveShadow = true; g.add(m); return m }
    this.m = {}; for (const a of ['core', 'left', 'right', 'fp', 'top']) this.m[a] = mesh(K[a]); if (this.m.fp) this.m.fp.castShadow = false
    const b = this.bb, mid = this.mid = (b.min.x + b.max.x) / 2
    for (const a of ['L', 'R']) { const g = new T.Group(); const px = a === 'L' ? b.min.x - .1 : b.max.x + .1; const m = mesh(K[a], g); if (m) m.position.x = -px; g.position.x = px; this.root.add(g); this.m[a] = g }
    for (const [id, e] of Object.entries(this.ev)) { const m = new T.Mesh(e.k.build(), this.evm(id)); m.castShadow = m.receiveShadow = true; m.position.set(e.p[0], e.p[1], e.p[2]); m.rotation.y = e.ry || 0; this.root.add(m); e.m = m; if (e.hide) m.visible = false }
    this.open = 1; this.doors(1)
    this.ppl = people; this.slot = {}; await joints(); await Promise.all(people.map(async (p, i) => { const f = figure(p, await load(p)); this.figs[p] = f; f.userData.id = p; f.userData.i = i; f.visible = false; f.userData.out = true; f.rotation.y = 0; this.S.add(f) }))
    const c = b.getCenter(new T.Vector3()), R = this.R = b.getSize(new T.Vector3()).length() / 2
    this.key.position.set(c.x - 5.5, c.y + 10.5, 15.5); this.key.target.position.copy(c); this.key.intensity = 430 * (def.key ?? 1); this.home = { tx: c.x, ty: c.y - .1, tz: c.z * .3, el: .17, az: -.28 }
    this.benchG.position.set(mid, b.min.y - .42, .5); this.winM.position.set(mid + 1, b.min.y + 8.2, -11.5); this.lampW.position.set(mid - 6, b.min.y + 14, -5); this.shadow()
    this.sv0 = undefined; this.state(0, true)
  }
  evm(id) { const m = uber({}); m.userData.u.uTint.value.set('#ffd27a'); return m }
  // ---- helpers for building definitions
  light(o) { this.def.rooms.forEach((r, i) => { const v = o[r.id]; if (v === undefined) return; this.to('L' + i, 500, t => { const c = typeof v === 'number' ? r.col.clone().multiplyScalar(v) : v; U.uRcol.value[i].lerp(c, t) }) }) }
  evd(id, x, y, z, fn, o = {}) { const k = new Kit(); fn(k); this.ev[id] = { k, p: [x, y, z], ...o } }
  room(id) { return this.def.rooms.find(r => r.id === id) }
  // a pane of water that can be shown or hidden
  pool(x, y, z, w, d, h = 0, o = {}) { const m = new T.Mesh(h ? new T.BoxGeometry(w, h, d) : new T.PlaneGeometry(w, d, 1, 1).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: !h, uniforms: { t: U.uT, a: { value: o.a ?? .72 }, c: { value: C(o.c || '#123c40').clone() }, g: { value: o.g ?? 1 }, fg: { value: o.fog ?? 0 } }, vertexShader: 'varying vec3 w,n,e;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normal;e=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec3 w,n,e;uniform float t,a,g,fg;uniform vec3 c;void main(){vec2 p=w.xz*3.;float s=sin(p.x*1.3+t*.9+sin(p.y*1.7+t*.5))+sin(p.y*2.1-t*.8+sin(p.x*.9));vec3 N=normalize(n+vec3(cos(p.x*1.3+t*.9+s),0.,cos(p.y*2.1-t*.8+s))*.09*n.y);vec3 V=normalize(e);float f=pow(1.-max(dot(N,V),0.),3.);vec3 H=normalize(V+normalize(vec3(-.4,.8,.5)));float sp=pow(max(dot(N,H),0.),90.);gl_FragColor=vec4(c*(.55+.2*s*.5)+vec3(.35,.5,.52)*f*.5*g+vec3(1.,.8,.5)*sp*.7*mix(1.,.25,fg),a+f*.25);if(fg>0.){float d=smoothstep(10.,46.,length(e));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.0105,.028,.034),d);}}` })); m.position.set(x, y + h / 2, z); this.root.add(m); return m }
  // one room's shell: floor, back and side walls with their openings
  shell(id, o) {
    const r = this.room(id), [x, y, z, w, h, d] = r.b, k = this.K.core, t = .07, e = o.edge || { c: '#4a2416', c2: '#6b3a22', pat: 16, r: .5 }
    k.box(x + w / 2, y - .16, z + d / 2, w + .14, .14, d + .1, { ...e, b: .01, no: 1 }); k.box(x + w / 2, y - .012, z + d / 2, w, .012, d, { b: 0, grid: .17, no: 1, r: .5, ...o.floor })
    const sides = [['x', z - t / 2, x - t / 2, x + w + t / 2, 'back'], ['z', x - t / 2, z, z + d, 'l'], ['z', x + w + t / 2, z, z + d, 'r']]
    for (const [ax, at, a, b, n] of sides) { if (o[n] === false) continue; const H = o[n + 'H'] || [], kk = n === 'l' && o.extL ? this.K.left : n === 'r' && o.extR ? this.K.right : k; wall(kk, ax, at, a, b, y, h, H, { r: .85, ...o.wall, ...(o[n + 'W'] || {}) }, t); for (const q of H) if (!q[4]) trim(kk, ax, at, q, y, o.trim || undefined, t + .06); if (o.dado) { const dd = o.dado, s = n === 'l' ? 1 : -1; wall(kk, ax, at + (ax === 'x' ? 1 : s) * (t / 2 + .008), ax === 'x' ? a + t : a, ax === 'x' ? b - t : b, y, dd.h, H.map(q => [q[0], q[1] + .1, Math.max(0, q[2] - .05), Math.max(q[3], dd.h)]), dd, .022); wall(kk, ax, at + (ax === 'x' ? 1 : s) * (t / 2 + .014), ax === 'x' ? a + t : a, ax === 'x' ? b - t : b, y + dd.h, .035, H.filter(q => q[3] > dd.h).map(q => [q[0], q[1] + .1, 0, .035]), { ...e, pat: 16 }, .045) } }
    this.K.fp.box(x + w / 2, y + h - .07, z + d / 2, w, .02, d, { c: o.ceil || '#8c8470', c2: '#6b6454', pat: 5, b: 0, grid: .3, no: 1, r: .9 })
    if (!o.noFront) { const H = o.frontH || []; wall(this.K.fp, 'x', z + d + t / 2, x - t, x + w + t, y, h, H, { r: .85, ...o.wall }, t); for (const q of H) trim(this.K.fp, 'x', z + d + t / 2, q, y, undefined, t + .06) }
  }
  facade(x, y, z, w, h, d, o) { (x < (this.bb.min.x + this.bb.max.x) / 2 ? this.K.L : this.K.R).box(x, y, z, w, h, d, o) }
  clock(x, y, z, ry, r = .32, on = 1) { this.K.core.at(x, y, z, ry, q => F.clock(q, r)); const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; const mk = (l, w) => { const k = new Kit(); k.box(0, -.02, .045, w, l, .008, { c: '#120d0a', b: .002, no: 1 }); const m = new T.Mesh(k.build(), this.mat); g.add(m); return m }; const o = { h: mk(r * .5, .028), m: mk(r * .76, .018), on }; this.root.add(g); this.hands.push(o); return o }
  setClock(mins) { for (const c of this.hands) { const m = c.stop !== undefined ? Math.min(c.stop, mins) : mins; c.m.rotation.z = -m / 60 * Math.PI * 2; c.h.rotation.z = -m / 720 * Math.PI * 2 } }
  mirrorAt(x, y, z, ry, w, h) { this.mir = { x, y, z, ry, w, h } }
  // ---- figures
  trayPos(p) { const n = this.ppl.length, i = this.ppl.indexOf(p), b = this.bb; return new T.Vector3((b.min.x + b.max.x) / 2 + (i - (n - 1) / 2) * Math.min(1.05, (b.max.x - b.min.x) / n), b.min.y - .36, b.max.z + 1.15) }
  spot(room, p, all) { // spreads the people sharing a room across its marks
    const r = this.room(room), S = r.spots, own = r.own?.[p]; if (own) return own; const used = new Set(all.filter(q => r.own?.[q]).map(() => -1)); const free = all.filter(q => !r.own?.[q]); return S[free.indexOf(p) % S.length] }
  world(room, s) { const r = this.room(room); return new T.Vector3(r.b[0] + s[0], r.b[1] + .066 + (s[3] || 0), r.b[2] + s[1]).applyMatrix4(this.root.matrixWorld) }
place(pos, opt = {}) { // pos: {person: roomId|null}
    const by = {}; for (const [p, r] of Object.entries(pos)) if (r) (by[r] = by[r] || []).push(p); this.pos = { ...pos }
    for (const p of this.ppl) { const f = this.figs[p], r = pos[p]; if (!r) { this.an = this.an.filter(a => a.id !== 'F' + p); f.visible = false; f.userData.out = true; this.dirty = 1; continue } const s = this.spot(r, p, by[r]), to = this.world(r, s); if (f.userData.out && !f.userData.drag) { f.position.copy(to); f.position.y += opt.ms === 1 ? 0 : 1.1; f.position.z += opt.ms === 1 ? 0 : .5; f.rotation.set(0, s[2] || 0, 0) } f.userData.out = f.userData.drag = false; f.visible = !(this.fp?.p === p); this.move(p, to, s[2] || 0, opt.down?.includes(p), this.room(r).float ? { ...opt, float: { [p]: this.room(r).float } } : opt) }
  }
  move(p, to, ry, down, opt = {}) {
    const f = this.figs[p], a = f.position.clone(), r0 = f.rotation.y, z0 = f.rotation.x, zt = down ? -Math.PI / 2 : 0; if (f.userData.down !== down) { f.userData.down = down; f.userData.face(down ? 'dead' : 'calm') } const L = a.distanceTo(to), T2 = to.clone(); if (down) { T2.y += opt.float?.[p] ?? .2; T2.z += .7 } f.userData.sh.visible = !down
    if (L < .01 && Math.abs(r0 - ry) < .01 && Math.abs(z0 - zt) < .01) return
    const d = opt.ms ?? 380 + Math.min(500, L * 60), arc = opt.glide ? 0 : Math.min(1.1, .25 + L * .14), i = f.userData.i
    this.to('F' + p, d, t => { const e = ease(t); f.position.lerpVectors(a, T2, e); f.position.y += Math.sin(Math.PI * e) * arc * (down ? .2 : 1); f.position.z += opt.glide ? 0 : Math.sin(Math.PI * e) * Math.min(1.6, L * .5) * (L > 1 ? 1 : 0); f.rotation.y = lerp(r0, ry, e); f.rotation.x = lerp(z0, zt, down ? ease(Math.min(1, t * 1.5)) : e); f.rotation.z = Math.sin(t * Math.PI * 3) * .05 * (1 - t); this.dirty = 1 }, opt.glide ? 0 : i * 45, () => { opt.land !== false && L > .05 && this.onLand?.(p) })
  }
  to(id, ms, fn, delay = 0, done) { this.an = this.an.filter(a => a.id !== id); this.an.push({ id, t0: this.now + delay, ms: this.instant ? 0 : ms, fn, done }) }
  state(i, now) { this.ti = i; if (this.def.state) this.def.state(this, i); this.dirty = 1; if (now) this.flush() }
  flush() { const a = this.an; this.an = []; for (const q of a) { q.fn(1); q.done?.() } this.shadow() }
  shadow() { this.G.r.shadowMap.needsUpdate = true }
  doors(v) { this.open = v; const a = ease(clamp(v, 0, 1)) * 2.05; if (this.m.L) { this.m.L.rotation.y = -a; this.m.R.rotation.y = a; this.m.L.visible = this.m.R.visible = v < .999 } if (this.m.top) { this.m.top.position.y = ease(clamp(v * 1.3, 0, 1)) * 7; this.m.top.visible = v < .8 } this.dirty = 1 }
  // ---- camera
  fit(o = {}) { // distance that frames the whole model in the free part of the screen
    const b = this.bb, w = b.max.x - b.min.x + 1.0, h = b.max.y - b.min.y + 1.1, G = this.G, vis = (G.h - this.ins.b - this.ins.t) / G.h, tn = Math.tan(G.cam.fov * Math.PI / 360); return Math.max(h / 2 / tn / vis, w / 2 / tn / G.cam.aspect) + (b.max.z - b.min.z) * .5 }
  goHome(ms = 900) { const t = !this.placing ? 1 : 1; this.fly({ ...this.home, ty: this.home.ty, d: this.fit({ tray: 1 }) }, ms); this.free = true }
  fly(to, ms = 900) { const a = { ...this.w }; this.an = this.an.filter(q => q.id !== 'cam'); this.to('cam', ms, t => { const e = ease(t); for (const k in to) this.w[k] = lerp(a[k], to[k], e); if (ms === 0 || t === 1) Object.assign(this.o, {}) }) }
  lookRoom(id, o = {}) { const r = this.room(id), [x, y, z, w, h, d] = r.b, c = new T.Vector3(x + w / 2, y + h * .46, z + d * .5).applyMatrix4(this.root.matrixWorld), tn = Math.tan(this.G.cam.fov * Math.PI / 360), vis = (this.G.h - this.ins.b - this.ins.t) / this.G.h; this.fly({ tx: c.x, ty: c.y, tz: c.z, d: Math.max(h * .62 / tn / vis, w * .6 / tn / this.G.cam.aspect) + d * .5, az: o.az ?? clamp((c.x - this.mid) * -.07, -.3, .3), el: o.el ?? .2, ...o.x }, o.ms ?? 1000) }
  lookEv(id, ms = 1000) { const e = this.ev[id], p = e.m.getWorldPosition(new T.Vector3()); this.fly({ tx: p.x, ty: p.y + (e.cy || .1), tz: p.z, d: (e.d || 2.3) * (this.G.cam.aspect < 1 ? 1.25 : 1), az: e.az ?? .15, el: e.el ?? .42 }, ms) }
  wear(w) { if (this.hat) { this.hat.removeFromParent(); this.hat = null; for (const e of Object.values(this.ev)) if (!e.hide) e.m.visible = true } if (!w) return; const [p, ev, y] = w, e = this.ev[ev], m = this.hat = new T.Mesh(e.m.geometry, e.m.material); m.castShadow = true; m.position.set(0, y, -.02); this.figs[p].add(m); e.m.visible = false; this.dirty = 1 }
  // ---- stand where they stood
  enter(p, yaw, pitch = 0, fov = 62) {
    const f = this.figs[p], eye = (f.userData.eye) * 1; this.pre = { ...this.w }; const pos = f.position.clone(); pos.y += eye - .066; this.fp = { p, pos, yaw: yaw ?? f.rotation.y, pitch, fov, k: 0 }; f.visible = false
    if (this.m.fp) this.m.fp.visible = true; this.doors(.9995); this.m.L.visible = this.m.R.visible = false; U.uFP.value = 1; this.G.cam.near = .03; this.setMirror(true); this.def.onEnter?.(this, this.fp); this.to('fp', 1100, t => { this.fp && (this.fp.k = ease(t)) }); this.shadow()
  }
  leave() { if (!this.fp) return; this.figs[this.fp.p].visible = true; this.def.onLeave?.(this); this.fp = null; U.uFP.value = 0; this.G.cam.near = .1; this.G.cam.fov = 30; this.G.cam.updateProjectionMatrix(); this.setMirror(false); this.doors(1); this.shadow() }
  setMirror(on) { if (!this.mir) return; const { x, y, z, ry, w, h } = this.mir; if (on && !this.mirror) { const s = Math.min(innerWidth * 2, 1600); const m = this.mirror = new Reflector(new T.PlaneGeometry(w, h), { textureWidth: s, textureHeight: s * h / w | 0, clipBias: .003, color: '#c9d2cc', multisample: 4 }); m.position.set(x, y, z); m.rotation.y = ry; this.root.add(m) } if (this.mirror) this.mirror.visible = on }
  // ---- the interview corner: one figure, one lamp
aside(key, tgt, pow, z) { const k = this.as = { w: { ...this.w }, k: [this.key.position.clone(), this.key.target.position.clone(), this.key.intensity, this.key.color.clone()], win: this.winM.position.clone(), bv: this.benchG.visible, wv: this.winM.visible, lw: this.lampW.position.clone(), bg: this.S.background.clone() }; this.root.visible = this.benchG.visible = false; for (const q of Object.values(this.figs)) q.visible = false; this.winM.visible = true; this.key.position.set(...key); this.key.target.position.set(...tgt); this.key.intensity = pow; this.key.color.set('#ffdcae'); this.winM.position.set(1.5, 2.4, z - 9); this.lampW.position.set(-4, 7, z - 4.5); this.an = this.an.filter(a => a.id !== 'cam'); return k }
  unaside() { const k = this.as; if (!k) return; this.as = null; this.root.visible = true; this.benchG.visible = k.bv; this.winM.visible = k.wv; for (const p of this.ppl || []) this.figs[p].visible = !!this.pos?.[p]; this.key.position.copy(k.k[0]); this.key.target.position.copy(k.k[1]); this.key.intensity = k.k[2]; this.key.color.copy(k.k[3]); this.winM.position.copy(k.win); this.lampW.position.copy(k.lw); this.S.background.copy(k.bg); this.focus = undefined; Object.assign(this.w, k.w); Object.assign(this.o, k.w); this.shadow() }
  talk(p, g) {
    if (this.tk) this.untalk(); let f = this.figs[p], own = !!f; if (!f) { f = figure(p, g); f.userData.id = p; this.S.add(f) } const Z = 70
    this.tk = { p, f, own, pos: f.position.clone(), rot: f.rotation.clone(), sh: f.userData.sh.visible, a: new Actor(f) }; this.aside([2.9, 4.3, Z + 4.4], [0, 1.25, Z], 120, Z)
    this.an = this.an.filter(a => a.id !== 'F' + p); f.visible = true; f.position.set(0, 0, Z); f.rotation.set(0, .2, 0); const y = f.userData.eye - .2; Object.assign(this.w, { tx: 0, ty: y - .16, tz: Z, d: this.G.cam.aspect < 1 ? 4.1 : 3.4, az: -.12, el: .02 }); Object.assign(this.o, this.w); this.o.d += .8; this.focus = .62; this.rim.intensity = 1.9; this.dirty = 1; this.shadow()
  }
  untalk() { const k = this.tk; if (!k) return; this.tk = null; for (const s of ['uL', 'uR', 'fL', 'fR', 'head']) turn(k.f, s, 0, 0, 0); k.f.userData.m.userData.u.uJaw.value = 0; if (k.own) { k.f.position.copy(k.pos); k.f.rotation.copy(k.rot); k.f.userData.sh.visible = k.sh; k.f.userData.face(k.f.userData.down ? 'dead' : 'calm') } else { this.S.remove(k.f); k.f.userData.m.dispose() } this.rim.intensity = .9; this.unaside() }
nod(mood) { const k = this.tk; if (!k) return; k.f.userData.face(mood || 'calm'); k.a.mood(mood || 'calm') }
  // ---- picking
  ray(x, y) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x / this.G.w * 2 - 1, 1 - y / this.G.h * 2), this.G.cam); return r }
  scr(v) { const q = v.clone().project(this.G.cam); return [(q.x + 1) / 2 * this.G.w, (1 - q.y) / 2 * this.G.h, q.z] }
  pickFig(x, y) { const r = this.ray(x, y), L = Object.values(this.figs).filter(f => f.visible); const h = r.intersectObjects(L.map(f => f.userData.mesh), false)[0]; if (h) return h.object.parent.userData.id; let best = null, bd = 30; for (const f of L) { const s = this.scr(f.position.clone().add(new T.Vector3(0, .9, 0))), d = Math.hypot(s[0] - x, (s[1] - y) * .6); if (d < bd) { bd = d; best = f.userData.id } } return bd < 16 ? best : null }
  pickEv(x, y, lim = 30, room) { const rb = room && this.room(room).b; let best = null, bd = lim; const cp = this.G.cam.position, core = this.m.core, r = new T.Raycaster(); for (const [id, e] of Object.entries(this.ev)) { if (!e.m.visible) continue; const l = e.m.position; if (rb && !(l.x > rb[0] - .1 && l.x < rb[0] + rb[3] + .1 && l.y > rb[1] - .1 && l.y < rb[1] + rb[4])) continue; const p = e.m.getWorldPosition(new T.Vector3()); p.y += e.cy ?? .1; const s = this.scr(p); if (s[2] > 1) continue; const d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { const dir = p.clone().sub(cp), L = dir.length(); r.set(cp, dir.normalize()); r.far = L - .45; if (room || !r.intersectObject(core, false).length) { bd = d; best = id } } } return best }
  pickRoom(x, y) { const r = this.ray(x, y).ray.clone().applyMatrix4(this.root.matrixWorld.clone().invert()); let best = null, bd = 1e9; const v = new T.Vector3(); for (const q of this.def.rooms) { const [a, b, c, w, h, d] = q.b; if (r.intersectBox(new T.Box3(new T.Vector3(a, b, c), new T.Vector3(a + w, b + h, c + d)), v)) { const l = v.distanceTo(r.origin); if (l < bd) { bd = l; best = q.id } } } return best }
  portrait(k, g) { // small painted portrait for the interface
    const f = figure(k, g), s = new T.Scene(); s.environment = this.S.environment; s.environmentIntensity = .5; s.background = new T.Color('#22393a'); const l = new T.DirectionalLight('#ffe0b8', 3.2); l.position.set(1.5, 2, 2.4); const b = new T.DirectionalLight('#7ab0c0', 1.6); b.position.set(-2, 1, -1); s.add(f, l, b); f.rotation.y = .28; const c = new T.PerspectiveCamera(20, 1, .1, 9); const ey = f.userData.eye - .02; c.position.set(0, ey - .03, 1.55); c.lookAt(0, ey - .09, 0)
    const N = 192, rt = new T.WebGLRenderTarget(N, N, { samples: 4 }), R = this.G.r; const a = U.uAmb.value.clone(); U.uAmb.value.set('#2a3f44'); R.setRenderTarget(rt); R.render(s, c); const px = new Uint8Array(N * N * 4); R.readRenderTargetPixels(rt, 0, 0, N, N, px); R.setRenderTarget(null); rt.dispose(); U.uAmb.value.copy(a); f.userData.m.dispose()
    const cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = ((N - 1 - j) * N + i) * 4, o = (j * N + i) * 4; for (let n = 0; n < 3; n++) im.data[o + n] = 255 * Math.pow(Math.min(1, px[q + n] / 255 * 1.15), 1 / 2.2); im.data[o + 3] = 255 } x.putImageData(im, 0, 0); return cv.toDataURL('image/jpeg', .85)
  }
  resize(w, h) { this.G.resize(w, h) }
  get now() { return this._n || 0 }
  frame(ms, dt) {
    this._n = ms; this.t += dt; U.uT.value = this.t
    for (const a of this.an.slice()) { if (ms < a.t0) continue; const t = a.ms ? clamp((ms - a.t0) / a.ms, 0, 1) : 1; a.fn(t); if (t >= 1) { this.an = this.an.filter(q => q !== a); a.done?.() } }
    for (const f of this.tick || []) f(this.t, dt); if (this.tk) { const q = this.voice?.() ?? [0, false]; this.tk.a.frame(dt, q[0], q[1]); this.dirty = 1 } this.insp?.frame(dt, this.held)
    for (const f of Object.values(this.figs)) { const u = f.userData; u.bl = (u.bl ?? Math.random() * 5) - dt; const near = this.tk?.f === f || this.fp; if (near && u.mood && !u.mood.startsWith('dead')) { const mo = u.mood.slice(0, -1); if (u.bl < 0) { u.face(mo, 1); if (u.bl < -.12) { u.bl = 2.5 + Math.random() * 4; u.face(mo, 0) } } } else if (u.bl < 0) u.bl = 3 }
    const c = this.G.cam, o = this.o, w = this.w, L = this.instant ? 1 : 1 - Math.exp(-dt * 9); for (const k in w) o[k] = lerp(o[k], w[k], L)
    const fi = this.G.fin.uniforms.foc.value
    if (this.fp) {
      const f = this.fp, e = f.k; const cp = Math.cos(f.pitch), dir = new T.Vector3(Math.sin(f.yaw) * cp, Math.sin(f.pitch), Math.cos(f.yaw) * cp); const A = this.orb(this.pre); c.position.lerpVectors(A.p, f.pos, e); const la = A.t.clone().lerp(f.pos.clone().add(dir.multiplyScalar(2)), e); c.lookAt(la); c.fov = lerp(30, f.fov * (this.G.cam.aspect < 1 ? 1.12 : 1), e); c.clearViewOffset(); c.updateProjectionMatrix(); fi.set(.5, .5, .62, 1); if (this.m.fp) this.m.fp.visible = e > .55; this.hideWalls(0)
    } else {
      if (this.m?.fp) this.m.fp.visible = false
      const q = this.orb(o); c.position.copy(q.p); c.lookAt(q.t); const off = (this.ins.b - this.ins.t) / 2, ox = (this.ins.r || 0) / 2; if (off || ox) c.setViewOffset(this.G.w, this.G.h, ox, off, this.G.w, this.G.h); else if (c.view) c.clearViewOffset(); if (this.sh) { c.position.x += Math.sin(this.t * 31) * this.sh * .05; c.position.y += Math.cos(this.t * 37) * this.sh * .05; this.sh = Math.max(0, this.sh - dt * 1.6) }
      fi.set(.5 - ox / this.G.w, .5 + off / this.G.h, this.focus ?? (this.G.cam.aspect < 1 ? .44 : .5), 1); this.hideWalls(o.az)
    }
    if (this.dirty && ms - this.lastShadow > (this.G.touch ? 50 : 24)) { this.shadow(); this.lastShadow = ms; this.dirty = this.an.length ? 1 : 0 }
    const hud = this.hud?.frame(dt, this.t); this.G.render(this.S, this.t, hud ? this.hud : null)
  }
  hideWalls(az) { if (this.m?.left) this.m.left.visible = this.fp || az > -.5; if (this.m?.right) this.m.right.visible = this.fp || az < .5 }
  orb(o) { const t = new T.Vector3(o.tx, o.ty, o.tz); return { t, p: new T.Vector3(t.x + Math.sin(o.az) * Math.cos(o.el) * o.d, t.y + Math.sin(o.el) * o.d, t.z + Math.cos(o.az) * Math.cos(o.el) * o.d) } }
  orbit(dx, dy) { if (this.fp) { this.fp.yaw += dx * .0042; this.fp.pitch = clamp(this.fp.pitch + dy * .0036, -1.1, 1.1); return } this.an = this.an.filter(a => a.id !== 'cam'); this.w.az = clamp(this.w.az - dx * .0062, -1.05, 1.05); this.w.el = clamp(this.w.el + dy * .005, -.04, 1.1) }
  zoom(f) { if (this.fp) { this.fp.fov = clamp(this.fp.fov * f, 22, 78); return } this.an = this.an.filter(a => a.id !== 'cam'); this.w.d = clamp(this.w.d * f, 2.2, this.fit({ tray: 1 }) * 1.25) }
  pan(dx, dy) { if (this.fp) return; const s = this.w.d * .0012, b = this.bb; this.w.tx = clamp(this.w.tx - dx * s * Math.cos(this.w.az), b.min.x, b.max.x); this.w.ty = clamp(this.w.ty + dy * s, b.min.y, b.max.y) }
}
