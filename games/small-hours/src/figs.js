// The carved cast: loads the sculpted meshes and paints their faces.
import * as T from 'three'
import { uber } from './gfx.js'
import { C } from './kit.js'
import { cloth } from './cloth.js'
export const LOOK = {
  hilario: { skin: '#a06b45', hair: '#1b1a1a', top: '#e4e0d4', bot: '#d9d4c6', acc: '#8b1f2b', light: '#f4f1e8', mo: 'thick' },
  celia: { skin: '#c08a60', hair: '#17110f', top: '#0f6b66', bot: '#0d5f5c', acc: '#d8a83e', light: '#f6ead8', lips: '#b3152a', fem: 1, shadow: '#3f8f88' },
  arturo: { skin: '#9a6641', hair: '#141212', top: '#23252e', bot: '#1f2129', acc: '#101114', light: '#eceae2', mo: 'thin' },
  ben: { skin: '#855433', hair: '#191412', top: '#e9e4d4', bot: '#2c2f36', acc: '#4a2a1c', light: '#f2efe6' },
  ignacio: { skin: '#a97650', hair: '#6d675f', top: '#7b7a5e', bot: '#6d6c53', acc: '#3c2f20', light: '#ebe5d2', mo: 'grey' },
  milagros: { skin: '#9c6a46', hair: '#77716b', top: '#54405f', bot: '#3a2c47', acc: '#c8b48a', light: '#e9dfc6', fem: 1 },
  rivas: { skin: '#96623e', hair: '#8c8881', top: '#b39a68', bot: '#a48b5b', acc: '#3a2415', light: '#d9a93e', mo: 'white' },
  fidel: { skin: '#a8744c', hair: '#15110f', top: '#d9dcd6', bot: '#6a5a44', acc: '#2b2622', light: '#f0ece0' },
  luz: { skin: '#8e5a38', hair: '#120e0d', top: '#c9743a', bot: '#a63d3a', acc: '#e7dcc0', light: '#f1e7d2', fem: 1 },
  violeta: { skin: '#b98660', hair: '#3a2018', top: '#8d6aa0', bot: '#7c5a90', acc: '#d9c27a', light: '#f0e6da', fem: 1, lips: '#a3233a', shadow: '#6a5a8a' },
  arnaiz: { skin: '#a26d48', hair: '#201c1b', top: '#5b3a30', bot: '#54352c', acc: '#c9a24a', hat: '#4a2d25', light: '#efe8d8', mo: 'thick' },
  leandro: { skin: '#a5714a', hair: '#1b1512', top: '#8fa3a0', bot: '#3b3a3f', acc: '#5d3a22', light: '#e9e4d6', mo: 'stub' },
  alma: { skin: '#c8956b', hair: '#140f0e', top: '#d98d9c', bot: '#cf7f90', acc: '#e0bb62', light: '#f5dfe0', fem: 1, lips: '#b81d33', shadow: '#8a5a7a' },
  gorio: { skin: '#85522f', hair: '#15110f', top: '#3f5d78', bot: '#33485c', acc: '#22303d', hat: '#3a4650', light: '#c9a24a', mo: 'stub' },
  perla: { skin: '#a06d47', hair: '#16100f', top: '#a3262e', bot: '#8f2028', acc: '#d9b04a', light: '#f4ead4', fem: 1, lips: '#a8343a' },
  julian: { skin: '#a8764f', hair: '#4b4641', top: '#eadfc2', bot: '#23252b', acc: '#c7b27e', light: '#e5c46a', mo: 'thick' },
  ramon: { skin: '#b07e56', hair: '#14110f', top: '#5a6f86', bot: '#516478', acc: '#22272e', light: '#edeae0', mo: 'thin' },
  beatriz: { skin: '#c9986f', hair: '#1a1210', top: '#c7a13c', bot: '#b9922f', acc: '#5d2f6a', light: '#f5ecd6', fem: 1, lips: '#9d2034', shadow: '#7a6a3a' },
  lucas: { skin: '#8a5836', hair: '#16110f', top: '#e9e9e4', bot: '#e1e1dc', acc: '#1f2a44', hat: '#eceae4', light: '#d8ac44', mo: 'stub' },
  pilar: { skin: '#a8754f', hair: '#222', top: '#e6e2d8', bot: '#ded9cd', acc: '#6b4a2a', hat: '#2c3550', light: '#f4f1ea', fem: 1 },
  mariano: { skin: '#8e5b38', hair: '#4a4540', top: '#9a8a66', bot: '#5a5040', acc: '#3a281a', light: '#d8caa4', mo: 'grey' },
  isidro: { skin: '#87542f', hair: '#14100e', top: '#4f7a5a', bot: '#4b4436', acc: '#7a2a24', hat: '#cfae68', light: '#d8caa4' },
  severo: { skin: '#b4835c', hair: '#1a1614', top: '#ece3ca', bot: '#1d1f26', acc: '#cdbb8c', light: '#d6ad4a', mo: 'thin' },
  charing: { skin: '#935f3c', hair: '#5d5750', top: '#3f6f86', bot: '#7a3a4a', acc: '#dfd3b4', light: '#eee4cc', fem: 1 },
  remy: { skin: '#a06c46', hair: '#14100e', top: '#e4d9c0', bot: '#e0d4ba', acc: '#b3302c', light: '#f2ead8', fem: 1 },
  santo: { skin: '#b98a62', hair: '#3a2416', top: '#2f6a4c', bot: '#6a3f24', acc: '#c9a040', hat: '#c9a25a', light: '#e2bd55', mo: 'thick' },
  remedios: { skin: '#a06c46', hair: '#14100e', top: '#5f7f78', bot: '#56746e', acc: '#3a2a1e', light: '#efe6d2', fem: 1 },
  tomas: { skin: '#93603c', hair: '#15110f', top: '#8a8a66', bot: '#7d7d5b', acc: '#3a2415', light: '#d6ac46', mo: 'thin' },
  severo2: { skin: '#b08058', hair: '#b9b4aa', top: '#ece3ca', bot: '#1d1f26', acc: '#cdbb8c', light: '#d6ad4a', mo: 'white' },
  isidro2: { skin: '#83522f', hair: '#9a958c', top: '#b9b3a2', bot: '#a49e8d', acc: '#5a5346', light: '#d8caa4' },
}
const TALL = {hilario: 1.012, celia: 0.964, arturo: 1.036, ben: 1.0, ignacio: 0.976, milagros: 0.94, rivas: 1.024, fidel: 1.012, luz: 0.904, violeta: 0.964, arnaiz: 1.0, leandro: 1.12, alma: 0.904, gorio: 0.988, perla: 0.952, julian: 1.024, ramon: 1.024, beatriz: 0.976, lucas: 1.06, pilar: 0.952, mariano: 1.0, isidro: 1.036, severo: 1.024, charing: 0.904, remy: 0.663, santo: 1.072, remedios: 0.952, tomas: 1.048, severo2: 1.012, isidro2: 1.018}
const cache = {}, SHOE = C('#1d1310')
export const load = async (k, base = '') => cache[k] || (cache[k] = fetch(`${base}figs/${k}.bin`).then(r => { if (!r.ok) throw Error('figure ' + k); return r.arrayBuffer() }).then(b => geo(k, b)))
function geo(k, b) {
  const d = new DataView(b), nv = d.getUint32(0, true), ni = d.getUint32(4, true), q = new Uint16Array(b, 8, nv * 3), ix = new Uint16Array(b, 8 + nv * 6, ni), o = 8 + nv * 6 + ni * 2, nn = new Int8Array(b, o, nv * 3), mh = new Uint8Array(b, o + nv * 3, nv), cu = new Int8Array(b, o + nv * 4, nv), L = LOOK[k]
  const A = (n) => new Float32Array(nv * n), p = A(3), n = A(3), c = A(3), c2 = A(3), pr = A(4), ao = A(1), rig = A(4), sm = (a, z, x) => { x = Math.min(1, Math.max(0, (x - a) / (z - a))); return x * x * (3 - 2 * x) }
  const cols = [L.skin, L.top, L.bot, L.acc, L.hat || L.acc, L.light, '#3a2116'].map(C), hair = C(L.hair), rg = [.6, .78, .8, .6, .72, .74, .42]
  for (let i = 0; i < nv; i++) {
    const m = mh[i] >> 3, bn = mh[i] & 7, h = bn === 1, cc = h && m === 1 ? hair : m === 3 && !h && !L.fem && nv && q[i * 3 + 1] / 65535 * 2.2 - .1 < .13 ? SHOE : cols[m]
    for (let j = 0; j < 3; j++) { p[i * 3 + j] = q[i * 3 + j] / 65535 * 2.2 - .6; n[i * 3 + j] = nn[i * 3 + j] / 127 } p[i * 3 + 1] += .5
    c[i * 3] = cc.r; c[i * 3 + 1] = cc.g; c[i * 3 + 2] = cc.b; c2[i * 3] = cu[i] / 127; c2[i * 3 + 1] = m / 8; c2[i * 3 + 2] = h ? 1 : 0
    pr[i * 4] = h && m === 1 ? .5 : rg[m]; pr[i * 4 + 2] = m === 6 ? 16 : 19; pr[i * 4 + 3] = h && m === 0 ? 1 : bn === 0 && (m === 1 || m === 2 || m === 5 && !L.fem && q[i * 3 + 1] / 65535 * 2.2 - .1 > 1.24) ? 2 : 0
    const y = p[i * 3 + 1], x = p[i * 3], z = p[i * 3 + 2], yl = y - 1.475; ao[i] = Math.min(1, .55 + .45 * Math.min(1, Math.max(0, y + .05) * 2.2)) * (y > .2 ? 1 - .4 * Math.min(1, Math.max(0, -n[i * 3 + 1] - .3) * 1.6) : 1) * (!h && y > 1.2 && y < 1.34 && Math.hypot(x, z) < .1 ? .7 : 1)
    if (h) { rig[i * 4 + 2] = sm(-.24, -.14, yl); if (m === 0) rig[i * 4 + 3] = sm(-.0785, -.0815, yl) * sm(-.03, .05, z) * sm(-.25, -.17, yl) } else if (bn > 1) { rig[i * 4] = bn % 2 ? 1 : -1; rig[i * 4 + 1] = bn > 3 ? 1 : 0 }
  }
  const g = new T.BufferGeometry(); for (const [a, b2, s] of [['position', p, 3], ['normal', n, 3], ['color', c, 3], ['col2', c2, 3], ['props', pr, 4], ['ao', ao, 1], ['rig', rig, 4]]) g.setAttribute(a, new T.BufferAttribute(b2, s))
  g.setIndex(new T.BufferAttribute(ix, 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g
}
// Face canvas covers 0.30 x 0.30 around the skull centre, which sits 0.18 above its lower edge.
export function paint(cv, k, mood = 'calm', blink = 0) {
  const L = LOOK[k], g = cv.getContext('2d'), S = 512; if (!cv.dressed) { cv.dressed = 1; cloth(g, k, L) } g.save(); g.beginPath(); g.rect(0, 0, S, S); g.clip(); g.clearRect(0, 0, S, S)
  const X = x => (x + .15) / .3 * S, Y = y => S - (y + .18) / .3 * S, k1 = S / .3
  const blob = (x, y, r, c, a) => { const q = g.createRadialGradient(X(x), Y(y), 0, X(x), Y(y), r * k1); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(0, 0, S, S); g.globalAlpha = 1 }
  const line = (pts, w, c, a = 1) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w * k1; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(X(pts[0][0]), Y(pts[0][1])); for (let i = 1; i < pts.length - 1; i++) { const a2 = pts[i], b = pts[i + 1], e = i === pts.length - 2; g.quadraticCurveTo(X(a2[0]), Y(a2[1]), e ? X(b[0]) : X((a2[0] + b[0]) / 2), e ? Y(b[1]) : Y((a2[1] + b[1]) / 2)) } if (pts.length === 2) g.lineTo(X(pts[1][0]), Y(pts[1][1])); g.stroke(); g.globalAlpha = 1 }
  for (const s of [-1, 1]) { blob(s * .068, -.04, .034, '#b8402c', L.fem ? .5 : .3); blob(s * .046, .012, .032, L.shadow || '#3a1a10', L.fem ? .6 : .32) }
  blob(0, -.035, .02, '#a5402a', .3)
  const M = { calm: [.002, 0, .0006, .95], worry: [.008, -.004, -.003, 1.08], anger: [-.01, .004, -.002, .82], sly: [-.002, .004, .004, .72], sad: [.01, -.006, -.005, .86], shock: [.01, .008, -.002, 1.3], dead: [0, 0, -.002, 0] }[mood] || [0, 0, 0, 1]
  const open = M[3] * (1 - blink)
  for (const s of [-1, 1]) {
    const cx = s * .046, cy = .009, w = .021, hh = .0125 * open
    if (open > .15) {
      g.beginPath(); g.moveTo(X(cx - w), Y(cy - .001)); g.quadraticCurveTo(X(cx), Y(cy + hh * 1.75), X(cx + w), Y(cy + .001)); g.quadraticCurveTo(X(cx), Y(cy - hh * 1.35), X(cx - w), Y(cy - .001)); g.fillStyle = '#efe6d6'; g.fill(); g.save(); g.clip()
      const ix = cx + (mood === 'sly' ? .005 : 0), iy = cy + (mood === 'sad' ? -.002 : .0005); g.fillStyle = '#2a140b'; g.beginPath(); g.arc(X(ix), Y(iy), .0098 * k1, 0, 7); g.fill(); g.fillStyle = '#5b2f17'; g.beginPath(); g.arc(X(ix), Y(iy - .002), .0062 * k1, 0, 7); g.fill(); g.fillStyle = '#080504'; g.beginPath(); g.arc(X(ix), Y(iy), .0048 * k1, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(X(ix - .0035), Y(iy + .004), .0021 * k1, 0, 7); g.fill(); g.restore()
    }
    const ly = open > .15 ? cy + hh * .88 : cy - .004; line([[cx - s * w * 1.02, cy], [cx, ly + (open > .15 ? hh * .1 : -.003)], [cx + s * w * (L.fem ? 1.3 : 1.05), cy + (L.fem ? .006 : .001)]], L.fem ? .0052 : .0036, '#150c08')
    if (open > .15) line([[cx - w * .8, cy - hh * .5], [cx, cy - hh * .85], [cx + w * .8, cy - hh * .5]], .0013, '#4a2415', .7)
    const by = .047 + M[1] * .4; line([[s * .02, by + M[0]], [s * .046, by + .0115], [s * .079, by - .004 - M[0] * .5]], L.fem ? .0042 : (L.brow || .0078), L.hair === '#e9e6df' ? '#c9c4ba' : L.hair, .95)
  }
  const lc = L.lips || '#8a3d2c', my = -.079, cv2 = M[2]
  if (L.fem) { g.fillStyle = lc; g.beginPath(); g.moveTo(X(-.03), Y(my + cv2)); g.quadraticCurveTo(X(-.012), Y(my + .016), X(0), Y(my + .009)); g.quadraticCurveTo(X(.012), Y(my + .016), X(.03), Y(my + cv2)); g.quadraticCurveTo(X(0), Y(my - .024), X(-.03), Y(my + cv2)); g.globalAlpha = L.lips ? .95 : .6; g.fill(); g.globalAlpha = 1 } else { blob(0, my - .006, .024, lc, .55) }
  line([[-.029, my + cv2], [0, my - .001 - cv2 * .3], [.029, my + cv2 * (mood === 'sly' ? 2.4 : 1)]], .0026, '#2a0f0a', .85)
  { const y0 = -.0765, y1 = -.0825; g.save(); g.beginPath(); g.ellipse(X(0), Y((y0 + y1) / 2), .0285 * k1, .0042 * k1, 0, 0, 7); g.clip(); g.fillStyle = '#1c0806'; g.fillRect(0, 0, S, S); g.fillStyle = '#e4d8c0'; g.fillRect(X(-.018), Y(y0 + .0012), .036 * k1, .0016 * k1); g.fillStyle = '#7a2a26'; g.fillRect(X(-.013), Y(y1 + .0016), .026 * k1, .002 * k1); g.restore() }
  const mc = { thick: L.hair, thin: '#141010', grey: '#77716a', white: '#d8d4ca' }[L.mo]
  if (L.mo === 'thin') for (const s of [-1, 1]) line([[s * .004, -.057], [s * .018, -.058], [s * .034, -.067]], .0036, mc)
  else if (mc) for (const s of [-1, 1]) { line([[s * .003, -.055], [s * .02, -.056], [s * .04, -.071]], .0115, mc, .96); line([[s * .02, -.057], [s * .04, -.072], [s * .047, -.07]], .005, mc) }
  if (L.mo === 'stub') { blob(0, -.1, .07, '#2a201c', .3) }
  if (L.tear) line([[.052, -.008], [.055, -.03], [.053, -.045]], .002, '#dfeef2', .8); g.restore()
}
let JT = null
export const joints = async () => JT || (JT = await (await fetch('figs/joints.json')).json())
const Z = new T.Quaternion(), E = new T.Euler()
function rigUp(k, m) { const j = JT[k] || {}, u = m.userData.u;[2, 3, 4, 5].forEach((b, i) => j[b] && u.uJ.value[i].set(...j[b])) }
// turn a joint: 'uL' 'uR' upper arms, 'fL' 'fR' forearms, 'head'
export const SLOT = { uL: 0, uR: 1, fL: 2, fR: 3, head: 4 }
export function turn(o, slot, x, y, z) { Z.setFromEuler(E.set(x, y, z, 'YXZ')); o.userData.m.userData.u.uQ.value[SLOT[slot]].copy(Z) }
const SH = { g: null }
export function figure(k, g) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4
  const m = uber({ face: tx, env: .5 }), mesh = new T.Mesh(g, m); rigUp(k, m, mesh); mesh.castShadow = true; mesh.receiveShadow = true
  const o = new T.Group(); o.add(mesh); mesh.scale.setScalar(TALL[k]); o.userData = { k, mesh, m, mood: null, eye: 1.55 * TALL[k] }
  if (!SH.g) { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 8, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.75)'); r.addColorStop(.6, 'rgba(0,0,0,.35)'); r.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64); SH.g = new T.PlaneGeometry(1.05, 1.05).rotateX(-Math.PI / 2); SH.m = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }) }
  const s = new T.Mesh(SH.g, SH.m); s.position.y = -.058; s.renderOrder = 1; o.add(s); o.userData.sh = s
  o.userData.face = (mood, blink = 0) => { const id = mood + (blink > .5 ? 1 : 0); if (o.userData.mood === id) return; o.userData.mood = id; paint(cv, k, mood, blink > .5 ? 1 : 0); tx.needsUpdate = true }
  o.userData.face('calm'); return o
}
