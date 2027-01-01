// Title scene: the cafe at night with its rooftop sign.
import * as T from 'three'
import { U } from './gfx.js'
import * as b1 from './cases/b1.js'
const L = { S: [[1, .82], [.72, 1], [.28, 1], [0, .82], [.06, .62], [.5, .5], [.94, .38], [1, .18], [.72, 0], [.28, 0], [0, .18]], M: [[0, 0], [0, 1], [.5, .42], [1, 1], [1, 0]], A: [[0, 0], [.5, 1], [1, 0]], A2: [[.2, .3], [.8, .3]], L: [[0, 1], [0, 0], [.9, 0]], H: [[0, 0], [0, 1]], H2: [[1, 0], [1, 1]], H3: [[0, .36], [1, .36]], U: [[0, 1], [0, .24], [.2, .03], [.5, 0], [.8, .03], [1, .24], [1, 1]], R: [[0, 0], [0, 1], [.62, 1], [.96, .88], [.96, .6], [.62, .47], [0, .47]], R2: [[.5, .47], [1, 0]], O: [[.5, 0], [.15, .06], [0, .3], [0, .7], [.15, .94], [.5, 1], [.85, .94], [1, .7], [1, .3], [.85, .06]] }
const round = new Set(['S', 'O', 'U'])
const P = { S: ['S'], M: ['M'], A: ['A', 'A2'], L: ['L'], H: ['H', 'H2', 'H3'], O: ['O'], U: ['U'], R: ['R', 'R2'] }
export const bulbs = []
export function sign(k, cx, y, z) {
  const W = 1.16, gap = .42, hh = 1.45, words = ['SMALL', 'HOURS']; bulbs.length = 0
  words.forEach((w, r) => { const yy = y + (1 - r) * (hh + .42) + .25, tw = 5 * W + 4 * gap; [...w].forEach((ch, i) => { const x0 = cx - tw / 2 + i * (W + gap)
    for (const s of P[ch]) { const pts = L[s].map(([a, b]) => new T.Vector3(x0 + a * W, yy + b * hh, z)); let path; if (round.has(ch)) path = new T.CatmullRomCurve3(pts, ch === 'O', 'catmullrom', .5); else { path = new T.CurvePath(); for (let j = 1; j < pts.length; j++) path.add(new T.LineCurve3(pts[j - 1], pts[j])) }
      const len = path.getLength(), n = Math.round(len / .05), Q = path.getSpacedPoints(n); for (let j = 1; j < Q.length; j++) { const a = Q[j - 1], b = Q[j], d = a.distanceTo(b), an = Math.atan2(b.y - a.y, b.x - a.x); k.at((a.x + b.x) / 2, (a.y + b.y) / 2, z, 0, q => { q.box(0, -.125, 0, d + .05, .25, .16, { c: '#7d1f26', r: .5, b: 0, no: 1 }); q.box(0, -.15, -.02, d + .05, .3, .14, { c: '#c9973c', m: .5, r: .4, b: 0, no: 1 }) }, 1, 0, an) }
      const m = Math.max(2, Math.round(len / .2)), B = path.getSpacedPoints(m); B.forEach((p, j) => { if (ch === 'O' && j === m) return; bulbs.push([p.x, p.y, z + .11, r * 5 + i]) }) } }) })
  const H = 2 * hh + 1.1; for (const x of [-3.7, -1.9, 0, 1.9, 3.7]) { k.rod([cx + x, y - .4, z - .2], [cx + x, y + H, z - .2], .035, { c: '#39413f', r: .6 }); k.rod([cx + x, y - .4, z - 1.5], [cx + x, y + H * .8, z - .2], .028, { c: '#39413f', r: .6 }) } for (const q of [.12, hh + .47, H - .25]) k.rod([cx - 3.9, y + q, z - .2], [cx + 3.9, y + q, z - .2], .035, { c: '#39413f', r: .6 })
}
export const TITLE = { ...b1, id: 0, mins: [724], state: s => s.setClock(724),
  night(s) {
    s.key.intensity = 150; s.key.color.set('#8fb6c9'); s.bb.max.y += 3.6; const g = new T.SphereGeometry(.052, 8, 6), m = new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), I = new T.InstancedMesh(g, m, bulbs.length), M = new T.Matrix4(), c = new T.Color(); bulbs.forEach((b, i) => { I.setMatrixAt(i, M.makeTranslation(b[0], b[1], b[2])); I.setColorAt(i, c.setRGB(6, 3.6, 1.5)) }); I.frustumCulled = false; s.root.add(I)
    const lit = i => i; let dead = 7; s.tick.push((t) => { for (let i = 0; i < bulbs.length; i++) { const b = bulbs[i], on = t * 9 - b[3] * 1.1, f = on < 0 ? .03 : on < 1.4 ? (Math.sin(on * 60) > .2 ? 1 : .15) : 1, k = b[3] === dead ? (Math.sin(t * 17) * Math.sin(t * 5.3) > -.55 ? 1 : .18) : 1; const v = f * k * (.93 + .07 * Math.sin(t * 8 + i)); I.setColorAt(i, c.setRGB(5 * v + .05, 2.3 * v + .03, .7 * v + .02)) } I.instanceColor.needsUpdate = true })
    const sg = new T.PointLight('#ffb45e', 60, 14, 1.8); sg.position.set(.1, 8.2, 2.2); s.root.add(sg); rain(s, 900)
    s.onSet = () => {}; const o = s.clear.bind(s); s.clear = () => { s.key.color.set('#ffdcae'); s.clear = o; I.dispose(); o() }
  } }
export function rain(s, n = 700, o = {}) {
  const b = s.bb, P = new Float32Array(n * 6), S = new Float32Array(n * 2), X = b.min.x - 3, W = b.max.x - b.min.x + 6; for (let i = 0; i < n; i++) { const x = X + Math.random() * W, z = (o.z0 ?? .3) + Math.random() * (o.zd ?? 5), y = Math.random(); P.set([x, y, z, x, y, z], i * 6); S[i * 2] = 0; S[i * 2 + 1] = 1 }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('e', new T.BufferAttribute(S, 1)); const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.uT, y0: { value: b.min.y - .4 }, h: { value: 13 }, a: { value: o.a ?? .3 } }, vertexShader: 'attribute float e;uniform float t,y0,h;varying float v;void main(){vec3 p=position;float y=fract(p.y-t*(1.1+.3*fract(p.x*7.)));p.y=y0+y*h+e*.34;p.x+=e*.05;v=e;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying float v;uniform float a;void main(){gl_FragColor=vec4(.62,.8,.85,a*(1.-v*.7));}' }); const l = new T.LineSegments(g, m); l.frustumCulled = false; s.root.add(l); return l
}
