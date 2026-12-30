'use strict';
/* Car catalogue, upgrades, paint shop and the procedural body builder.
   Bodies are lofted: a cross-section is swept nose to tail, wheel arches are cut by raising the sill line. */
const CARS = [
  { id: 'kestrel', name: 'Kestrel R', make: 'Halden', price: 0, note: 'Light, honest, forgiving. The one you learn on.', st: { v: 84, a: 21, g: 38, n: 1, h: 100 }, look: { paint: '#e8e4da', finish: 'gloss', livery: 'twin', lcol: '#1a1a1a', rim: 0, rcol: '#c9ccd0', glow: '#000000', flame: '#4aa8ff', wing: 1, num: '27', tint: .5 }, b: { L: 4.3, W: 1.9, H: 1.2, hood: .8, tail: .9, cab: [.27, .46, .66, .9], cw: .6, wr: .33, ax: [.185, .80], nose: .5, light: 0 } },
  { id: 'morrow', name: 'Morrow GT', make: 'Aldine', price: 14000, note: 'Long hood, big torque. Wants a straight.', st: { v: 90, a: 23, g: 37, n: 1.05, h: 115 }, look: { paint: '#0f4a3c', finish: 'gloss', livery: 'single', lcol: '#e9dfc4', rim: 1, rcol: '#c8b070', glow: '#000000', flame: '#ffb03a', wing: 0, num: '08', tint: .6 }, b: { L: 4.75, W: 1.97, H: 1.22, hood: .86, tail: .94, cab: [.40, .57, .72, .97], cw: .57, wr: .35, ax: [.17, .80], nose: .58, light: 1 } },
  { id: 'vulk', name: 'Vulk 8', make: 'Brandt', price: 26000, note: 'Heavy armour plate. Hit things first.', st: { v: 91, a: 25, g: 40, n: 1, h: 160 }, look: { paint: '#d5a021', finish: 'matte', livery: 'slash', lcol: '#17181a', rim: 2, rcol: '#22242a', glow: '#000000', flame: '#ff7a2a', wing: 1, num: '88', tint: .8 }, b: { L: 4.7, W: 2.06, H: 1.33, hood: .98, tail: 1.05, cab: [.36, .50, .74, .93], cw: .64, wr: .38, ax: [.18, .80], nose: .72, light: 2 } },
  { id: 'sable', name: 'Sable LM', make: 'Corvane', price: 46000, note: 'Endurance prototype. Corners like it is on rails.', st: { v: 98, a: 27, g: 47, n: 1.1, h: 105 }, look: { paint: '#1d2b52', finish: 'gloss', livery: 'split', lcol: '#e8552d', rim: 3, rcol: '#e6e7ea', glow: '#000000', flame: '#66d0ff', wing: 2, num: '51', tint: .9 }, b: { L: 4.85, W: 2.05, H: 1.08, hood: .62, tail: .78, cab: [.27, .43, .60, .92], cw: .42, wr: .35, ax: [.17, .81], nose: .4, light: 1 } },
  { id: 'oni', name: 'Oni 9', make: 'Kurogane', price: 78000, note: 'Twin turbo wedge with a nitro habit.', st: { v: 103, a: 31, g: 45, n: 1.35, h: 115 }, look: { paint: '#8d1022', finish: 'pearl', livery: 'none', lcol: '#f3efe6', rim: 4, rcol: '#2b2d31', glow: '#ff2a2a', flame: '#ff4fa0', wing: 3, num: '09', tint: .9 }, b: { L: 4.6, W: 2.06, H: 1.1, hood: .66, tail: .9, cab: [.20, .42, .60, .95], cw: .55, wr: .36, ax: [.175, .80], nose: .42, light: 3 } },
  { id: 'zero', name: 'Faultline Zero', make: 'Works team', price: 150000, note: 'Built for one track. It is still barely enough.', st: { v: 111, a: 35, g: 51, n: 1.4, h: 130 }, look: { paint: '#cfd3d6', finish: 'chrome', livery: 'hex', lcol: '#ff3b1f', rim: 4, rcol: '#ff3b1f', glow: '#ff3b1f', flame: '#ffffff', wing: 3, num: '00', tint: 1 }, b: { L: 4.9, W: 2.1, H: 1.04, hood: .56, tail: .82, cab: [.18, .39, .54, .97], cw: .44, wr: .37, ax: [.165, .82], nose: .36, light: 3 } },
];
const UPS = [
  { id: 'engine', name: 'Engine', does: 'Top speed', lv: ['Stock', 'Intake', 'Cams', 'Forged block', 'Race ECU', 'Works V8'] },
  { id: 'turbo', name: 'Turbo and gearbox', does: 'Acceleration', lv: ['Stock', 'Small turbo', 'Short ratios', 'Twin turbo', 'Sequential', 'Anti-lag'] },
  { id: 'tyres', name: 'Tyres and suspension', does: 'Grip and drift control', lv: ['Road', 'Sport', 'Semi-slick', 'Slick', 'Active damping', 'Mag-assist'] },
  { id: 'nitro', name: 'Nitro', does: 'Tank size and burn', lv: ['Single shot', 'Big bottle', 'Dry kit', 'Direct port', 'Twin bottle', 'Afterburner'] },
  { id: 'armor', name: 'Chassis armour', does: 'Survives harder hits', lv: ['Bare', 'Seam weld', 'Roll cage', 'Carbon tub', 'Plate', 'Graphene cell'] },
];
const upCost = (car, l) => Math.round((1100 + CARS.find(c => c.id === car).price * .045) * [1, 1.8, 3, 4.6, 7][l] / 100) * 100;
let carStats; /* set in physics.js */
const FINISH = { gloss: { metalness: .25, roughness: .32, clearcoat: 1, clearcoatRoughness: .03 }, pearl: { metalness: .65, roughness: .3, clearcoat: 1, clearcoatRoughness: .04 }, matte: { metalness: .2, roughness: .62, clearcoat: .08, clearcoatRoughness: .6 }, chrome: { metalness: 1, roughness: .07, clearcoat: 1, clearcoatRoughness: .02 } };
const LIVERIES = ['none', 'single', 'twin', 'split', 'slash', 'digital', 'hex', 'flames'];
const WINGS = ['Clean', 'Ducktail', 'GT wing', 'Swan-neck'];
const RIMS = ['Five spoke', 'Mesh', 'Dish', 'Turbofan', 'Blade'];

const kf = k => t => { let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const [a, u] = k[i], [b, v] = k[i + 1]; const x = clamp((t - a) / (b - a)); const m0 = i ? (v - k[i - 1][1]) / (b - k[i - 1][0]) : (v - u) / (b - a), m1 = i < k.length - 2 ? (k[i + 2][1] - u) / (k[i + 2][0] - a) : (v - u) / (b - a), h = b - a, x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * u + (x3 - 2 * x2 + x) * h * m0 + (-2 * x3 + 3 * x2) * v + (x3 - x2) * h * m1; };

function bodyFns(b) {
  const [aF, aR] = b.ax, W = b.W / 2, sill = .17, fend = b.wr * 2 + .1, fF = Math.max(b.hood * .98, fend), fR = Math.max(b.tail * .98, fend + .05);
  const width = kf([[0, W * .74], [.05, W * .9], [aF, W], [(aF + .5) / 2, W * .955], [.5, W * .93], [(aR + .55) / 2, W * .97], [aR, W * 1.0], [.95, W * .96], [1, W * .9]]);
  const sh = kf([[0, b.nose * .92], [.06, b.nose * 1.06], [aF, fF], [.36, lerp(fF, fR, .3) - .05], [.55, lerp(fF, fR, .6) - .05], [aR, fR], [.95, fR - .03], [1, fR - .09]]);
  const top = kf([[0, b.nose * .95], [.06, b.nose * 1.12], [aF, b.hood * .9], [.34, b.hood * 1.02], [.6, b.tail * .98], [aR, b.tail * 1.02], [.96, b.tail], [1, b.tail - .06]]);
  const zc = t => (t - .5) * b.L, zF = zc(aF), zR = zc(aR), ra = b.wr + .055;
  const ring = t => {
    const w = width(t), s = sh(t), tp = top(t), z = zc(t), bt = sill + .06 * Math.max(0, 1 - t / .05) + .14 * Math.max(0, (t - .9) / .1);
    let ar = 0; for (const c of [zF, zR]) { const d = Math.abs(z - c); if (d < ra) ar = b.wr + Math.sqrt(ra * ra - d * d); } ar = Math.min(ar, s - .045);
    const lo = Math.max(bt, ar), H = s - bt, Y = f => Math.max(lo, bt + f * H);
    return [[0, bt], [w * .56, bt], [w * .565, lo], [w * .965, lo], [w * 1.0, Math.max(lo + .012, bt + .09)], [w * .985, Y(.3)], [w * .945, Y(.52)], [w * .975, Y(.74)], [w * .985, Math.max(lo + .02, bt + .88 * H)], [w * .93, s], [w * .82, s + .012], [w * .62, lerp(s, tp, .7)], [w * .34, tp + .008], [0, tp + .012]];
  };
  /* point on the skin: t nose to tail, k ring index (3..13), side -1/1, off = outward offset */
  const skin = (t, k, side, off = .008) => { const r = ring(t), i = Math.min(12, Math.floor(k)), f = k - i, a = r[i], c = r[i + 1]; const x = lerp(a[0], c[0], f), y = lerp(a[1], c[1], f); let nx = c[1] - a[1], ny = a[0] - c[0]; const l = Math.hypot(nx, ny) || 1; return new V3(side * (x + nx / l * off), y + ny / l * off, zc(t)); };
  return { ring, skin, zc, zF, zR, width, sh, top, ra };
}
function skinPatch(f, t0, t1, k0, k1, side, off = .008, nt = 8, nk = 3, taper = 0) {
  const p = [], idx = []; for (let i = 0; i <= nt; i++) for (let j = 0; j <= nk; j++) { const u = i / nt, v = j / nk; const kk = lerp(k0 + taper * u, k1 - taper * (1 - u) * .3, v); const q = f.skin(lerp(t0, t1, u), kk, side, off); p.push(q.x, q.y, q.z); if (i < nt && j < nk) { const a = i * (nk + 1) + j, b = a + nk + 1; side > 0 ? idx.push(a, a + 1, b, b, a + 1, b + 1) : idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function buildBody(b) {
  const f = bodyFns(b), N = 84, p = [], c = [], uv = [], idx = [], M = 27;
  for (let i = 0; i <= N; i++) { const t = i / N, r = f.ring(t), z = f.zc(t); for (let j = 0; j < M; j++) { const half = j - 13, k = 13 - Math.abs(half), q = r[k], side = half < 0 ? -1 : 1; p.push(q[0] * side, q[1], z); const d = k <= 2 ? .03 : 1; c.push(d, d, d); uv.push(t, j / (M - 1)); if (i < N && j < M - 1) { const a = i * M + j, e = a + M; idx.push(a, e, a + 1, a + 1, e, e + 1); } } }
  /* caps */
  for (const e of [0, 1]) { const base = p.length / 3, r = f.ring(e), z = f.zc(e); for (let j = 0; j < M; j++) { const h = j - 13, k = 13 - Math.abs(h), q = r[k]; p.push(q[0] * (h < 0 ? -1 : 1), q[1], z); c.push(1, 1, 1); uv.push(e, j / (M - 1)); } p.push(0, (r[0][1] + r[13][1]) / 2, z + (e ? .03 : -.07)); c.push(1, 1, 1); uv.push(e, .5); for (let j = 0; j < M - 1; j++) e ? idx.push(base + M, base + j + 1, base + j) : idx.push(base + M, base + j, base + j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return [g, f];
}
function buildCabin(b, f, roofOnly) {
  const [a, r0, r1, e] = b.cab, W = b.W / 2, N = 40, p = [], uv = [], idx = [], M = 13;
  const hgt = kf([[a, f.top(a) - .02], [r0, b.H - .035], [(r0 + r1) / 2, b.H], [r1, b.H - .05], [e, f.top(e) - .01]]);
  const t0 = roofOnly ? r0 - .015 : a, t1 = roofOnly ? lerp(r1, e, .5) : e, off = roofOnly ? .012 : 0;
  for (let i = 0; i <= N; i++) {
    const t = lerp(t0, t1, i / N), y = hgt(t), base = f.sh(t) - .03, k = clamp((y - base) / (b.H - base)), wb = W * lerp(.62, .84, smooth((t - a) / (r0 - a))) * lerp(1, .8, smooth((t - r1) / (e - r1))), wt = Math.min(wb, W * b.cw * lerp(1.25, 1, k)) * (roofOnly ? lerp(1, .82, smooth((t - r1) / (t1 - r1))) : 1);
    const half = roofOnly ? [[wt * 1.0, y - .045], [wt * .93, y - .012], [wt * .7, y + .012], [wt * .36, y + .022], [0, y + .026]] : null;
    const pts = roofOnly ? half : [[wb, Math.min(base, y)], [lerp(wb, wt, .35), lerp(base, y, .38)], [lerp(wb, wt, .72), lerp(base, y, .74)], [wt * .97, lerp(base, y, .93)], [wt * .8, lerp(base, y, .985)], [wt * .4, y + .008], [0, y + .012]];
    const H = pts.length - 1, m = H * 2 + 1; for (let j = 0; j < m; j++) { const h = j - H, q = pts[H - Math.abs(h)]; p.push(q[0] * (h < 0 ? -1 : 1), q[1] + off, f.zc(t)); uv.push(t, lerp(.3, .7, j / (m - 1))); if (i < N && j < m - 1) { const A = i * m + j, E = A + m; idx.push(A, E, A + 1, A + 1, E, E + 1); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (roofOnly) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length).fill(1), 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function rimGeo(style, r, w) {
  const L = [], add = (g, m, k = 1) => L.push({ g, m, c: '#ffffff', k }), q = Math.PI / 2, x = w / 2;
  add(cylG(r * .74, r * .74, w * .9, 28, true), TR(0, 0, 0, 0, 0, q), .35);
  add(new THREE.TorusGeometry(r * .725, r * .035, 8, 32), TR(x - .01, 0, 0, 0, q, 0));
  add(cylG(r * .7, r * .7, .02, 24), TR(-x * .1, 0, 0, 0, 0, q), .05);
  add(cylG(r * .52, r * .52, .025, 24), TR(x * .15, 0, 0, 0, 0, q), .35);
  add(cylG(r * .12, r * .15, .05, 12), TR(x - .03, 0, 0, 0, 0, q));
  const sp = [5, 10, 6, 12, 5][style], wd = [.085, .03, .1, .13, .06][style] * r / .34;
  if (style === 2) add(cylG(r * .72, r * .4, .05, 28, true), TR(x - .05, 0, 0, 0, 0, -q), .8);
  if (style === 3) add(cylG(r * .7, r * .66, .03, 28), TR(x - .02, 0, 0, 0, 0, q), .7);
  for (let i = 0; i < sp; i++) { const a = i / sp * TAU, tw = style === 4 ? .35 : style === 1 ? (i % 2 ? .3 : -.3) : 0; const m = new THREE.Matrix4().makeRotationX(a).multiply(TR(x - (style === 3 ? .005 : .04), r * .4, 0, tw, 0, style === 4 ? .1 : 0)); add(boxG(.03, r * .66, wd), m, style === 3 ? (i % 2 ? .5 : 1) : 1); if (style === 0) add(boxG(.03, r * .66, wd * .4), new THREE.Matrix4().makeRotationX(a + .2).multiply(TR(x - .045, r * .4, 0, .12, 0, 0))); }
  return mergeGeo(L);
}
function tyreGeo(r, w) { const x = w / 2, s = r * .73; const pts = [[s, -x * .92], [r * .9, -x], [r * .975, -x * .84], [r, -x * .6], [r, x * .6], [r * .975, x * .84], [r * .9, x], [s, x * .92]].map(p => new THREE.Vector2(p[0], p[1])); const g = new THREE.LatheGeometry(pts, 36); g.applyMatrix4(TR(0, 0, 0, 0, 0, -Math.PI / 2)); return g; }

function liveryTex(look, plate) {
  return canvasTex(1024, 512, (g, W, H) => {
    g.fillStyle = look.paint; g.fillRect(0, 0, W, H); g.fillStyle = look.lcol; const c = H / 2; const both = fn => { fn(1); g.save(); g.translate(0, H); g.scale(1, -1); fn(-1); g.restore(); };
    switch (look.livery) {
      case 'single': g.fillRect(0, c - 34, W, 68); g.globalAlpha = .6; g.fillRect(0, c - 46, W, 5); g.fillRect(0, c + 41, W, 5); g.globalAlpha = 1; break;
      case 'twin': g.fillRect(0, c - 52, W, 38); g.fillRect(0, c + 14, W, 38); break;
      case 'split': both(() => { g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 190); g.lineTo(620, 150); g.lineTo(380, 95); g.lineTo(0, 60); g.fill(); }); break;
      case 'slash': both(() => { for (let i = 0; i < 4; i++) { g.beginPath(); const x = 470 + i * 95, w = 62 - i * 13; g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w + 190, c); g.lineTo(x + 190, c); g.fill(); } }); break;
      case 'digital': { const r = rng(9); both(() => { for (let i = 0; i < 260; i++) { const x = Math.floor((r() ** .6) * 40) * 26, y = Math.floor(r() * 16) * 16; g.globalAlpha = .35 + r() * .65; g.fillRect(x, y, 26 * (1 + Math.floor(r() * 3)), 16); } }); g.globalAlpha = 1; break; }
      case 'hex': both(() => { for (let i = 0; i < 26; i++) for (let j = 0; j < 9; j++) { const s = 17 * clamp((i - 7) / 16); if (s < 1) continue; g.beginPath(); for (let a = 0; a < 6; a++) g.lineTo(i * 40 + Math.cos(a * Math.PI / 3) * s * 1.2, j * 32 + (i % 2) * 16 + Math.sin(a * Math.PI / 3) * s); g.fill(); } }); break;
      case 'flames': both(() => { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, c); for (let i = 0; i < 7; i++) { const y = c - i * c / 7; g.quadraticCurveTo(300 + (i % 2) * 190, y - 4, 470 + ((i * 53) % 4) * 60, y - 20); g.quadraticCurveTo(260, y - 26, 190 + (i % 3) * 30, y - c / 7); } g.lineTo(0, 0); g.fill(); }); break;
    }
    /* door number, both sides, upright when read from each side */
    const lum = new C3(look.paint).getHSL({}).l > .32; if (look.num) for (const s of [0, 1]) { g.save(); g.translate(520, s ? H - 118 : 118); if (s) g.scale(-1, 1); g.rotate(s ? 0 : Math.PI); g.scale(1, 1); g.fillStyle = lum ? '#16181a' : '#f4f1ea'; g.beginPath(); g.ellipse(0, 0, 52, 40, 0, 0, TAU); g.fill(); g.fillStyle = lum ? '#f4f1ea' : '#16181a'; g.font = '800 62px "Saira Extra Condensed", "Arial Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.scale(s ? 1 : -1, 1); g.scale(-1, 1); g.fillText(look.num, 0, 4); g.restore(); }
  });
}
/* A full car. detail: 1 for the player and garage, 0 for rivals */
function buildCar(id, look, detail = 1) {
  const def = CARS.find(c => c.id === id), b = def.b, root = new THREE.Group(), [bg, f] = buildBody(b), body = new THREE.Group(); root.add(body);
  const fin = FINISH[look.finish] || FINISH.gloss, map = liveryTex(look), phys = detail && GFX.lite !== 1, Mat = phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial, pp = { map, vertexColors: true, envMapIntensity: 1.15, metalness: fin.metalness, roughness: phys ? fin.roughness : fin.roughness * .55 }; if (phys) Object.assign(pp, { clearcoat: fin.clearcoat, clearcoatRoughness: fin.clearcoatRoughness });
  const paint = patch(new Mat(pp), { vp: 'varying float vLy;', v: 'vLy=position.y;', fp: 'varying float vLy;uniform vec4 uDirt;', c: (look.finish === 'pearl' ? 'float pr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.gbr*.8+vec3(.12,.05,.2),pr*.75);' : '') + 'if(uDirt.a>.01){float dn=smoothstep(.62,.12,vLy+(vn(vWp.xz*3.+vLy*9.)-.5)*.3)*uDirt.a;diffuseColor.rgb=mix(diffuseColor.rgb,uDirt.rgb,dn*.8);}' }); paint.userData.u = { uDirt: { value: new THREE.Vector4(.2, .16, .12, 0) } };
  const mk = (g, m, sh = true) => { const x = new THREE.Mesh(g, m); x.castShadow = sh && !!detail || sh; body.add(x); return x; };
  mk(bg, paint); mk(buildCabin(b, f, true), paint);
  mk(buildCabin(b, f, false), stdMat({ color: new C3('#0a0d10').lerp(new C3('#33424a'), 1 - look.tint), metalness: .4, roughness: .05, envMapIntensity: 1.6 }));
  /* dark trim, carbon and aero */
  const D = [], add = (g, m, c = '#0b0c0e') => D.push({ g, m, c }), hz = -b.L / 2, tz = b.L / 2, W = b.W / 2;
  add(boxG(b.W * .92, .022, .34), TR(0, .135, hz + .1)); add(boxG(.02, .11, .34), TR(-W * .9, .18, hz + .12)); add(boxG(.02, .11, .34), TR(W * .9, .18, hz + .12));
  add(boxG(b.W * .5, b.nose * .3, .1), TR(0, .2 + b.nose * .2, hz - .015)); for (const s of [-1, 1]) { add(boxG(b.W * .15, b.nose * .32, .1), TR(s * W * .54, .2 + b.nose * .2, hz + .0, 0, s * -.25)); add(boxG(.05, .055, b.L * .42), TR(s * (W * .955), .17, 0)); }
  for (const s of [-1, 1]) { D.push({ g: skinPatch(f, .60, .70, 5.3, 8.2, s, .006, 6, 3, .4), c: '#08090a' }); D.push({ g: skinPatch(f, .1, .2, 11.7, 12.7, s, .006, 6, 2), c: '#0a0b0c' }); D.push({ g: skinPatch(f, b.ax[0] + .09, b.ax[0] + .15, 4.6, 7.4, s, .006, 5, 3, .5), c: '#08090a' }); D.push({ g: skinPatch(f, .34, .342, 4, 9, s, .005, 1, 6), c: '#000000' }); D.push({ g: skinPatch(f, .575, .577, 4, 9, s, .005, 1, 6), c: '#000000' });
    const mt = lerp(b.cab[0], b.cab[1], .35), mp = f.skin(mt, 9.5, s, 0); add(boxG(.16, .02, .05), TR(mp.x + s * .02, mp.y + .09, mp.z, 0, 0, s * .4)); add(rockGeo(3, 1), TR(mp.x + s * .13, mp.y + .15, mp.z, 0, 0, 0, .11, .065, .07), '#15171a'); }
  const ry = b.tail; add(boxG(b.W * .8, ry * .36, .06), TR(0, ry * .62, tz + .005)); add(boxG(b.W * .74, .2, .3), TR(0, .24, tz - .06, .35)); for (let i = -3; i <= 3; i++) add(boxG(.018, .17, .36), TR(i * b.W * .11, .2, tz - .02, .25));
  for (const s of [-1, 1]) { add(cylG(.055, .062, .16, 14), TR(s * .3, .34, tz + .02, Math.PI / 2), '#8a8d92'); add(cylG(.042, .042, .165, 12), TR(s * .3, .34, tz + .023, Math.PI / 2), '#050505'); }
  const wy = b.tail; if (look.wing === 1) add(boxG(b.W * .8, .025, .24), TR(0, wy + .06, tz - .1, .28)); if (look.wing >= 2) { const hi = look.wing === 2 ? .3 : .36; add(boxG(b.W * .94, .028, .3), TR(0, wy + hi, tz - .06, .12)); add(boxG(b.W * .94, .02, .1), TR(0, wy + hi + .055, tz + .1, .45)); for (const s of [-1, 1]) { add(boxG(.02, .2, .42), TR(s * b.W * .47, wy + hi - .02, tz - .04)); add(look.wing === 2 ? boxG(.03, hi, .1) : boxG(.025, hi + .1, .07), TR(s * .42, wy + hi / 2 + (look.wing === 3 ? .04 : 0), tz - .1 - (look.wing === 3 ? .12 : 0), look.wing === 3 ? .4 : 0)); } }
  mk(mergeGeo(D), stdMat({ vertexColors: true, metalness: .5, roughness: .42 }));
  /* lights */
  const hl = [], tl = [], st = b.light; for (const s of [-1, 1]) {
    if (st === 0) hl.push({ g: skinPatch(f, .035, .12, 9.6, 11.2, s, .012, 6, 2) }); if (st === 1) { hl.push({ g: skinPatch(f, .03, .15, 9.1, 9.9, s, .012, 8, 2) }); hl.push({ g: skinPatch(f, .05, .09, 10.2, 11.2, s, .012, 4, 2) }); } if (st === 2) for (let i = 0; i < 3; i++) hl.push({ g: boxG(.11, .05, .03), m: TR(s * (W * .4 + i * .15), b.nose * .82, hz + .0 + i * .03, 0, s * -.15) }); if (st === 3) { hl.push({ g: skinPatch(f, .03, .19, 9.25, 9.6, s, .012, 8, 1) }); hl.push({ g: skinPatch(f, .02, .055, 7, 9.2, s, .012, 3, 3) }); }
    tl.push({ g: boxG(st === 0 ? .3 : .16, st === 2 ? .12 : .045, .03), m: TR(s * W * .62, ry * .76, tz + .04) }); if (st === 1) for (let i = 0; i < 3; i++) tl.push({ g: boxG(.028, .13, .03), m: TR(s * (W * .5 + i * .07), ry * .66, tz + .04) });
  } if (st !== 0 && st !== 2) tl.push({ g: boxG(b.W * .66, .018, .03), m: TR(0, ry * .77, tz + .04) }); if (st === 2) tl.push({ g: boxG(b.W * .4, .02, .03), m: TR(0, ry * .72, tz + .04) });
  const head = new THREE.MeshBasicMaterial({ color: new C3(2.6, 2.7, 3) }), tail = new THREE.MeshBasicMaterial({ color: new C3(1.4, .04, .02) }); patch(head); patch(tail); mk(mergeGeo(hl), head, false); mk(mergeGeo(tl), tail, false);
  /* wheels */
  const r = b.wr, ww = .3, wheels = [], tm = stdMat({ color: '#101113', roughness: .88 }), tyre = tyreGeo(r, ww), rim = rimGeo(look.rim, r, ww), rm = stdMat({ color: look.rcol, vertexColors: true, metalness: .85, roughness: .28 }), rimL = rim.clone().applyMatrix4(TR(0, 0, 0, 0, Math.PI, 0));
  for (const [s, z, fr] of [[-1, f.zF, 1], [1, f.zF, 1], [-1, f.zR, 0], [1, f.zR, 0]]) { const st = new THREE.Group(), sp = new THREE.Group(); st.position.set(s * (W - ww * .48), r, z); const a = new THREE.Mesh(tyre, tm), c = new THREE.Mesh(s > 0 ? rim : rimL, rm); a.castShadow = true; sp.add(a, c); st.add(sp); root.add(st); wheels.push({ st, sp, fr }); }
  /* under-glow and contact shade */
  const gt = canvasTex(64, 128, (g, w, h) => { const q = g.createRadialGradient(32, 32, 4, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.55, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.scale(1, 2); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(b.W * 1.5, b.L * 1.22), new THREE.MeshBasicMaterial({ map: gt, color: 0, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); sh.rotation.x = -Math.PI / 2; sh.position.y = .03; root.add(sh);
  let glow = null; if (look.glow !== '#000000') { glow = new THREE.Mesh(new THREE.PlaneGeometry(b.W * 2.3, b.L * 1.5), new THREE.MeshBasicMaterial({ map: gt, color: new C3(look.glow).multiplyScalar(1.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = .045; root.add(glow); }
  return { root, body, wheels, head, tail, sh, glow, paint, def, b, r, exh: [new V3(-.3, .34, tz + .1), new V3(.3, .34, tz + .1)], dispose() { disposeTree(root); } };
}
