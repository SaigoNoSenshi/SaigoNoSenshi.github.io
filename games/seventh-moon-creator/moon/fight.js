// Our own combat movements on the customised body: blends between recordings, holds a kampilan, leaves a cut of light in the air.
import { THREE, T } from '../js/gfx.js';
import { Driver } from '../js/track/driver.js';
import { Movement, frame } from '../js/track/movement.js';
import { TRACKED } from '../js/track/retarget.js';
import { expand } from '../js/face.js';
export const MOVES = { combo: { name: 'Three cuts', cuts: [[.10, .40], [.52, .92], [1.15, 2.05]] }, heavy: { name: 'Heavy blow', cuts: [[.7, 1.5]] }, upper: { name: 'Rising cut', cuts: [[.1, .5]] }, pound: { name: 'Ground strike', cuts: [[.25, .75]] }, light: { name: 'Quick cuts', cuts: [[.05, .34], [.38, .76], [.85, 1.35]] }, block: { name: 'Guard', cuts: [] } };
const NONE = [0, 0, 0, 0], FIST = TRACKED.map((n, i) => /^r_(thumb|index|middle|ring|pinky)/.test(n) ? i : -1).filter(i => i >= 0);
const ROOT = ['root_rx', 'root_ry', 'root_rz'].map(n => TRACKED.indexOf(n));
// a turn blends the short way round, whatever the three angles say
const PI2 = Math.PI * 2, close = (a, t) => { const near = (v, k) => v + Math.round((t[k] - v) / PI2) * PI2, c = [a, [a[0] + Math.PI, Math.PI - a[1], a[2] + Math.PI]].map(e => e.map(near)), d = c.map(e => e.reduce((s, v, k) => s + Math.abs(v - t[k]), 0)); return d[1] < d[0] - 1e-6 ? c[1] : c[0]; };
const qe = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'ZYX')), turn = (a, b, k) => { const e = new THREE.Euler().setFromQuaternion(qe(...a).slerp(qe(...b), k), 'ZYX'); return [e.x, e.y, e.z]; };
const E = { ready: expand({ browLowerer: .42, lidTightener: .28, lipPressor: .2 }), cut: expand({ browLowerer: .95, lidTightener: .55, noseWrinkler: .35, jawDrop: .22, lipStretcher: .35, upperLipRaiser: .2 }) };
export class Fight {
  constructor(lab, base) {
    this.lab = lab; this.h = lab.human; this.base = base; this.lib = {}; this.on = false; this.cur = null; this.t = 0; this.from = null; this.mixT = 1; this.out = frame(); this.was = frame(); this.face = new Float32Array(72); this.k = 0; this.drv = new Driver(this.h); this.mode = null;
    this.sword = this.forge(); this.sword.visible = false; lab.stage.scene.add(this.sword); this.trail = this.ribbon(); lab.stage.scene.add(this.trail.mesh); this.h.tracker = this;
  }
  async load() { await Promise.all(['ready', ...Object.keys(MOVES)].map(async n => { const r = await fetch(`${this.base}moves/${n}.json`); if (!r.ok) throw Error('moves'); this.lib[n] = new Movement(await r.json()); })); this.ready = true; }
  // a kampilan: long single edge that widens to the point, a hilt that opens like jaws
  forge() {
    const g = new THREE.Group(), steel = new THREE.MeshStandardNodeMaterial({ color: '#c9d3da', roughness: .34, metalness: .72 }), wood = new THREE.MeshStandardNodeMaterial({ color: '#3a2014', roughness: .5, metalness: .05 }), brass = new THREE.MeshStandardNodeMaterial({ color: '#c69a4c', roughness: .34, metalness: 1 }), red = new THREE.MeshStandardNodeMaterial({ color: '#7d1f17', roughness: .85 });
    const p = T.positionLocal; steel.colorNode = T.vec4(T.mix(T.vec3(.50, .57, .62), T.vec3(.86, .90, .92), T.smoothstep(.55, 1.6, p.x.add(T.sin(p.y.mul(.9)).mul(.12)).sub(p.y.mul(.012)))), 1);
    const s = new THREE.Shape(); s.moveTo(-1.35, 9); s.lineTo(1.5, 9); s.bezierCurveTo(1.9, 35, 2.5, 62, 3.5, 79); s.lineTo(1.2, 86.5); s.lineTo(.5, 83.6); s.lineTo(-.6, 85.4); s.lineTo(-1.0, 81); s.bezierCurveTo(-1.1, 60, -1.2, 35, -1.35, 9);
    const b = new THREE.ExtrudeGeometry(s, { depth: .18, bevelEnabled: true, bevelThickness: .2, bevelSize: .34, bevelOffset: -.3, bevelSegments: 2, curveSegments: 18 }); b.translate(0, 0, -.09); const add = (geo, m, f) => { const o = new THREE.Mesh(geo, m); f?.(o); o.castShadow = o.receiveShadow = true; g.add(o); return o; }; add(b, steel);
    const sh = (P, d, r = .25) => { const q = new THREE.Shape(); q.moveTo(...P[0]); for (const v of P.slice(1)) v.length === 2 ? q.lineTo(...v) : q.bezierCurveTo(...v); const e = new THREE.ExtrudeGeometry(q, { depth: d, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3, curveSegments: 12 }); e.translate(0, 0, -d / 2); return e; };
    add(new THREE.CylinderGeometry(1.25, 1.35, 15, 20), wood, o => { o.scale.z = .82; o.position.y = -.5; }); for (const y of [-6, -3.4, -.8, 1.8, 4.4]) add(new THREE.TorusGeometry(1.32, .17, 8, 24), brass, o => { o.rotation.x = Math.PI / 2; o.scale.y = .84; o.position.y = y; });
    add(sh([[-3.4, 7.1], [3.6, 7.1], [4.3, 8.6], [1.9, 9.4], [-1.6, 9.4], [-3.9, 8.4]], 1.5), brass); add(sh([[-1.3, -7.4], [1.3, -7.4], [2.2, -9.4, 4.2, -10.6, 5.2, -14.2], [3.1, -12.6, 1.6, -12.1, .5, -11.3], [-.4, -12.6, -.6, -13.9, -1.9, -15.4], [-2.6, -12.6, -2.2, -9.6, -1.3, -7.4]], 1.3), wood);
    for (const [x, r] of [[-.2, .5], [.45, .42], [1.0, .36]]) add(new THREE.CylinderGeometry(r, r * .3, 9, 7), red, o => { o.position.set(x - 1.4, -18.5, x * .3); o.rotation.z = x * .16; }); g.traverse(o => { o.frustumCulled = false; }); return g;
  }
  // the finished blade takes the place of the plain one
  arm(mesh) { const g = this.sword; for (const c of [...g.children]) { g.remove(c); c.geometry.dispose(); } g.add(mesh); }
  ribbon() {
    const N = 190, pos = new Float32Array(N * 6), al = new Float32Array(N * 2), ix = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); geo.setAttribute('al', new THREE.BufferAttribute(al, 1).setUsage(THREE.DynamicDrawUsage)); const side = new Float32Array(N * 2); for (let i = 0; i < N * 2; i++) side[i] = i % 2; geo.setAttribute('edge', new THREE.BufferAttribute(side, 1)); geo.setIndex(ix);
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }), a = T.attribute('al', 'float').toVarying(), e = T.attribute('edge', 'float').toVarying(); m.colorNode = T.mix(T.vec3(1.0, .30, .09), T.vec3(1.0, .93, .80), e.pow(3)).mul(1.35); m.opacityNode = a.mul(a).mul(e.pow(2.2)).mul(.8); const z = T.vec4(0); m.mrtNode = T.mrt({ skin: z, alb: z, cover: z });
    const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; mesh.visible = false; mesh.castShadow = false; return { mesh, N, P: [], pos, al, geo };
  }
  stance(on) { if (on === this.on || !this.ready) return; this.on = on; if (on) { const h = this.h; if (h.tracker !== this) { h.tracker?.stop?.(); h.tracker = this; h.motion.track = this.drv; h.face.drive = { e: this.drv.f.face, gaze: this.drv.f.gaze, w: 0 }; } this.h.actions.stop?.(); this.h.motion.setMove(null, 0); this.mode = 'play'; this.go('ready'); this.drv.travel = false; this.drv.start(dt => this.next(dt), Infinity); } else { this.cur = null; this.mode = null; this.drv.stop(); } }
  // a finished spin leaves a whole turn in the angles: it is taken out of everything that remembers it at once
  unwind() { const m = this.h.motion, P = ROOT.map(i => m.rig.P[TRACKED[i]]); ROOT.forEach((i, n) => { const k = Math.round(this.out.q[i] / PI2) * PI2; if (!k) return; this.out.q[i] -= k; this.drv.f.q[i] -= k; if (m.shown) m.shown[P[n]] -= k; }); }
  // o: from, to, rate, fade, loop, hold. Only the arena uses them: there a movement that has ended stays where it is until the next one is chosen
  go(n, how = null) { this.o = how; this.over = false; this.unwind(); const o = this.out, w = this.was; if (this.cur) { w.q.set(o.q); w.w.set(o.w); w.air = o.air; this.mixT = 0; } this.cur = n; this.t = how?.from || 0; }
  async more(list) { await Promise.all(list.filter(n => !this.lib[n]).map(async n => { const r = await fetch(`${this.base}moves/${n}.json`); if (!r.ok) throw Error('moves'); this.lib[n] = new Movement(await r.json()); })); }
  play(n) { if (!this.ready) return false; if (!this.on) this.stance(true); this.go(n); return true; }
  // called by Human Lab when its own walking takes over
  stop() { this.stance(false); }
  next(dt) {
    const m = this.lib[this.cur], A = this.o, loop = this.cur === 'ready' || A?.loop; this.t += dt * (A?.rate ?? 1); if (!loop && this.t >= (A?.to ?? m.length - 1 / 30)) { if (A) { this.t = A.to ?? m.length - 1 / 30; this.over = true; } else { this.go('ready'); return this.next(0); } }
    const t = loop ? this.t % m.length : this.t, g = m.at(t), o = this.out; this.mixT = Math.min(1, this.mixT + dt / (A?.fade ?? (this.cur === 'ready' ? .26 : .11))); const u = this.mixT, k = u * u * (3 - 2 * u), W = this.was, L = ROOT.map(i => o.q[i]); for (let i = 0; i < o.q.length; i++) o.q[i] = W.q[i] + (g.q[i] - W.q[i]) * (u < 1 ? k : 1); for (let i = 0; i < o.w.length; i++) o.w[i] = g.w[i]; if (u < 1) { const r = turn(ROOT.map(i => W.q[i]), ROOT.map(i => g.q[i]), k); ROOT.forEach((i, n) => o.q[i] = r[n]); } { const r = close(ROOT.map(i => o.q[i]), L); ROOT.forEach((i, n) => o.q[i] = r[n]); } o.air = u < 1 ? W.air + (g.air - W.air) * k : g.air; o.con = this.loose ? NONE : g.con; if (A && !MOVES[this.cur] && this.cur !== 'ready') { const G = this.grip ||= this.lib.ready.at(0).q.slice(); for (const i of FIST) o.q[i] = G[i]; } o.trip = [0, 0]; o.fw = 0; return o;
  }
  get cutting() { const c = this.cur && MOVES[this.cur]?.cuts; return !!c && c.some(([a, b]) => this.t > a && this.t < b); }
  update(dt) { this.drv.update(dt); const x = this.h.face.extra, cut = this.cutting; this.k += ((this.on ? 1 : 0) - this.k) * (1 - Math.exp(-dt * 8)); this.hot = (this.hot || 0) + ((cut ? 1 : 0) - (this.hot || 0)) * (1 - Math.exp(-dt * 18)); if (this.on || this.k > .01) for (let i = 0; i < 72; i++) x[i] = this.k * (E.ready[i] * (1 - this.hot) + E.cut[i] * this.hot); else if (this.faced) x.fill(0); this.faced = this.k > .01; }
  // after the body has moved: the blade lies in the fist
  follow(dt) {
    const armed = this.on && !MOVES[this.cur]?.bare; this.sword.visible = armed && this.k > .35; const R = this.trail; if (armed) {
      const a = this.h.actions, g = a.palm(), m = this.h.motion, y = new THREE.Vector3(...g.u), x = new THREE.Vector3(...g.f), z = new THREE.Vector3().crossVectors(x, y).normalize(); x.crossVectors(y, z).normalize(); const M = new THREE.Matrix4().makeBasis(x, y, z), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), m.yaw).multiply(new THREE.Quaternion().setFromRotationMatrix(M)); const c = m.toWorld([0, 1, 2].map(i => g.c[i] - g.n[i] * 2.3)); this.sword.position.set(...c); this.sword.quaternion.copy(q); this.sword.updateMatrixWorld();
      const k = this.cutting ? 1 : 0; const tiny = dt < .006 && R.P[0] && (this.acc = (this.acc || 0) + dt) < .010; if (tiny) R.P.shift(); else this.acc = 0; R.P.unshift({ a: new THREE.Vector3(.5, 34, 0).applyMatrix4(this.sword.matrixWorld), b: new THREE.Vector3(2.6, 85, 0).applyMatrix4(this.sword.matrixWorld), k, t: 0 });
    } for (const p of R.P) p.t += dt; while (R.P.length > 20) R.P.pop(); let any = false; const P = R.P, V = this.v ||= [0, 1, 2, 3].map(() => new THREE.Vector3()), cr = (k, i, u, o) => { const g = q => P[Math.min(P.length - 1, Math.max(0, q))][k], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), u2 = u * u, u3 = u2 * u; for (const e of 'xyz') o[e] = .5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u2 + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u3); return o; };
    if (P.length > 1) for (let i = 0; i < R.N; i++) { const x = Math.min(P.length - 1.001, i / 10), n = x | 0, u = x - n, p = P[n], q = P[n + 1], s = Math.max(0, 1 - (p.t + (q.t - p.t) * u) / .17) * (p.k + (q.k - p.k) * u) ** 3; if (s > .01) any = true; const a = cr('a', n, u, V[0]), b = cr('b', n, u, V[1]); R.pos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6); R.al[i * 2] = R.al[i * 2 + 1] = i / 10 <= P.length - 1 ? s : 0; } R.mesh.visible = any || !!this.warm; R.geo.attributes.position.needsUpdate = R.geo.attributes.al.needsUpdate = true;
  }
}
