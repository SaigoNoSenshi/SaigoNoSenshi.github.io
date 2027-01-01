// Model-maker's kit: every object in the game is cut from these parts.
import * as T from 'three'
const col = {}; export const C = h => col[h] || (col[h] = new T.Color(h))
const M = new T.Matrix4(), v = new T.Vector3(), n = new T.Vector3(), N3 = new T.Matrix3()
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.c2 = []; this.pr = []; this.ao = []; this.ix = []; this.st = [new T.Matrix4()]; this.occ = []; this.track = false }
  get m() { return this.st[this.st.length - 1] }
  at(x, y, z, ry = 0, f, s = 1, rx = 0, rz = 0) { const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), typeof s === 'number' ? new T.Vector3(s, s, s) : new T.Vector3(...s)); this.st.push(new T.Matrix4().multiplyMatrices(this.m, m)); f(this); this.st.pop(); return this }
  put(P, Nn, I, o = {}) {
    const b = this.p.length / 3, c = C(o.c || '#888'), d = C(o.c2 || o.c || '#888'), m = this.m; N3.getNormalMatrix(m)
    for (let i = 0; i < P.length; i += 3) {
      v.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(m); n.set(Nn[i], Nn[i + 1], Nn[i + 2]).applyMatrix3(N3).normalize()
      this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.c2.push(d.r, d.g, d.b); this.pr.push(o.r ?? .62, o.m ?? 0, o.pat ?? 0, o.e ?? 0); this.ao.push(o.ao ?? 1)
    }
    for (const i of I) this.ix.push(b + i)
  }
  geo(g, o) { const P = g.attributes.position.array, Nn = g.attributes.normal.array, I = g.index ? g.index.array : [...Array(P.length / 3).keys()]; this.put(P, Nn, I, o); return this }
  // bevelled box, (x,y,z) is the centre of its underside
  box(x, y, z, w, h, d, o = {}) {
    const b = Math.min(o.b ?? .012, w / 2.01, h / 2.01, d / 2.01), P = [], Nn = [], I = [], X = w / 2, Y = h / 2, Z = d / 2, cy = y + Y
    const k = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], g = o.grid || 0
    for (const a of k) {
      const ax = a[0] ? 0 : a[1] ? 1 : 2, s = a[ax], u = (ax + 1) % 3, w2 = (ax + 2) % 3, H = [X, Y, Z]
      const nu = g ? Math.max(1, Math.ceil(H[u] * 2 / g)) : 1, nw = g ? Math.max(1, Math.ceil(H[w2] * 2 / g)) : 1, B = P.length / 3
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nw; j++) { const q = [0, 0, 0]; q[ax] = s * H[ax]; q[u] = (i / nu * 2 - 1) * (H[u] - b); q[w2] = (j / nw * 2 - 1) * (H[w2] - b); P.push(x + q[0], cy + q[1], z + q[2]); Nn.push(...a) }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) { const e = B + i * (nw + 1) + j, f = e + nw + 1; s > 0 ? I.push(e, f, e + 1, f, f + 1, e + 1) : I.push(e, e + 1, f, f, e + 1, f + 1) }
    }
    if (b > .001) { // chamfers on the twelve edges and eight corners
      const H = [X, Y, Z]
      for (let ax = 0; ax < 3; ax++) { const u = (ax + 1) % 3, w2 = (ax + 2) % 3; for (const s of [1, -1]) for (const t of [1, -1]) { const B = P.length / 3; for (const e of [1, -1]) { const q = [0, 0, 0], q2 = [0, 0, 0], na = [0, 0, 0], nb = [0, 0, 0]; q[ax] = q2[ax] = e * (H[ax] - b); q[u] = s * H[u]; q[w2] = t * (H[w2] - b); q2[u] = s * (H[u] - b); q2[w2] = t * H[w2]; na[u] = s * .9; na[w2] = t * .44; nb[u] = s * .44; nb[w2] = t * .9; P.push(x + q[0], cy + q[1], z + q[2], x + q2[0], cy + q2[1], z + q2[2]); Nn.push(...na, ...nb) } s * t > 0 ? I.push(B, B + 1, B + 2, B + 2, B + 1, B + 3) : I.push(B, B + 2, B + 1, B + 2, B + 3, B + 1) } }
      for (const s of [1, -1]) for (const t of [1, -1]) for (const e of [1, -1]) { const B = P.length / 3, c = [s / 1.732, t / 1.732, e / 1.732]; P.push(x + s * X, cy + t * (Y - b), z + e * (Z - b), x + s * (X - b), cy + t * Y, z + e * (Z - b), x + s * (X - b), cy + t * (Y - b), z + e * Z); Nn.push(...c, ...c, ...c); s * t * e > 0 ? I.push(B, B + 1, B + 2) : I.push(B, B + 2, B + 1) }
    }
    this.put(P, Nn, I, o); if (this.track && !o.no) this.o(x, y, z, w, h, d); return this
  }
  o(x, y, z, w, h, d) { const a = new T.Box3(new T.Vector3(x - w / 2, y, z - d / 2), new T.Vector3(x + w / 2, y + h, z + d / 2)).applyMatrix4(this.m); this.occ.push(a); return this }
  // turned part: profile [[radius, height]...]
  lathe(x, y, z, pr, o = {}) {
    const S = o.s || 18, P = [], Nn = [], I = []
    for (let i = 0; i < pr.length; i++) { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; for (let j = 0; j <= S; j++) { const t = j / S * (o.arc || Math.PI * 2), s = Math.sin(t), c = Math.cos(t); P.push(x + s * pr[i][0], y + pr[i][1], z + c * pr[i][0]); Nn.push(s * nx, ny, c * nx) } }
    for (let i = 0; i < pr.length - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; I.push(a, a + 1, b, a + 1, b + 1, b) }
    this.put(P, Nn, I, o); if (this.track && !o.no) { let r = 0, h = 0; for (const q of pr) { r = Math.max(r, q[0]); h = Math.max(h, q[1]) } this.o(x, y, z, r * 1.7, h, r * 1.7) } return this
  }
  cyl(x, y, z, r, h, o = {}) { const b = Math.min(o.b ?? .008, r * .4, h * .4), r2 = o.r2 ?? r; return this.lathe(x, y, z, [[0, 0], [r - b, 0], [r - b, 0], [r, b], [r, b], [r2, h - b], [r2, h - b], [r2 - b, h], [r2 - b, h], [0, h]], o) }
  ball(x, y, z, r, o = {}) { const g = new T.SphereGeometry(1, o.s || 14, (o.s || 14) * .7 | 0), q = Array.isArray(r) ? r : [r, r, r]; return this.at(x, y, z, 0, k => k.geo(g, o), q) }
  tube(pts, r, o = {}) { const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), !!o.closed, 'catmullrom', o.tn ?? .5), o.seg || pts.length * 5, r, o.s || 7, !!o.closed); return this.geo(g, o) }
  rod(a, b, r, o = {}) { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length(); const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.divideScalar(L)); this.st.push(this.m.clone().multiply(new T.Matrix4().compose(A, q, new T.Vector3(1, 1, 1)))); this.cyl(0, 0, 0, r, L, { s: 8, b: .001, no: 1, ...o }); this.st.pop(); return this }
  shape(s, d, o = {}) { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!o.bv, bevelSize: o.bv || 0, bevelThickness: o.bv || 0, bevelSegments: 2, curveSegments: o.cs || 10 }); return this.geo(g, o) }
  quad(w, h, o = {}) { this.put([-w / 2, -h / 2, 0, w / 2, -h / 2, 0, w / 2, h / 2, 0, -w / 2, h / 2, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 1, 2, 0, 2, 3], o); return this }
  // contact shading from the furniture boxes
  shade(all) {
    const P = this.p, Nn = this.n, O = all || this.occ
    for (let i = 0; i < P.length; i += 3) {
      const nx = Nn[i], ny = Nn[i + 1], nz = Nn[i + 2], x = P[i] + nx * .04, y = P[i + 1] + ny * .04, z = P[i + 2] + nz * .04; let a = 1
      for (const b of O) {
        const A = b.min, B = b.max; if (x < A.x - .5 || x > B.x + .5 || z < A.z - .5 || z > B.z + .5 || y < A.y - .5 || y > B.y + .5) continue
        const cx = Math.min(Math.max(x, A.x), B.x), cy = Math.min(Math.max(y, A.y), B.y), cz = Math.min(Math.max(z, A.z), B.z), dx = cx - x, dy = cy - y, dz = cz - z, d = Math.hypot(dx, dy, dz)
        if (d < 1e-5) { if (ny > .9 || Math.abs(nz) > .9 || Math.abs(nx) > .9) { if (ny > .9 && P[i + 1] < A.y + .06) a *= .5 } continue }
        const mx = (A.x + B.x) / 2 - x, my = (A.y + B.y) / 2 - y, mz = (A.z + B.z) / 2 - z, ml = Math.hypot(mx, my, mz), c = Math.max(0, (mx * nx + my * ny + mz * nz) / ml), e = Math.max(0, 1 - d / .5)
        a *= 1 - .62 * e * e * Math.min(1, c * 1.5) * Math.min(1, (B.y - A.y) * 2.5)
      }
      this.ao[i / 3] *= Math.max(.18, a)
    }
    return this
  }
  build() {
    const g = new T.BufferGeometry(), f = (a, k) => new T.BufferAttribute(new Float32Array(a), k)
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('color', f(this.c, 3)); g.setAttribute('col2', f(this.c2, 3)); g.setAttribute('props', f(this.pr, 4)); g.setAttribute('ao', f(this.ao, 1))
    g.setIndex(this.p.length / 3 > 65535 ? new T.Uint32BufferAttribute(this.ix, 1) : new T.Uint16BufferAttribute(this.ix, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g
  }
}
