// Renderer, lights, environment, post chain (screen-space subsurface diffusion + film tone mapping),
// GPU skinning node and the custom skin / hair lighting models. Units are centimetres.
import * as THREE from 'three/webgpu';
import * as T from 'three/tsl';
import { HairLayer } from './hair/fibre.js';
import { HairVolume } from './hair/volume.js';
const { Fn, vec2, vec3, vec4, float, uniform, attribute, texture, uv, ivec2, int, textureLoad, normalLocal, positionLocal, mix, smoothstep, clamp,
  normalView, positionView, positionViewDirection, positionWorld, cameraViewMatrix, screenUV, mrt, output, pass, property, max, min, dot, normalize, exp, pow, abs, sin, cos, cross, reflect } = T;

export const pSkin = property('vec4', 'hlSkin'), pAlb = property('vec4', 'hlAlb');

// ---------------------------------------------------------------- skinning
export class BoneTexture {
  constructor(n = 128) {
    this.data = new Float32Array(n * 12); this.tex = new THREE.DataTexture(this.data, 3, n, THREE.RGBAFormat, THREE.FloatType);
    this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.generateMipmaps = false; this.tex.needsUpdate = true;
  }
  set(b) { this.data.set(b.subarray ? b.subarray(0, this.data.length) : b); this.tex.needsUpdate = true; }
}
export function skinNode(boneTex, offset = null) {
  return Fn(() => {
    const si = attribute('si', 'uvec4').toVar(), sw = attribute('sw', 'vec4').toVar();
    const row = r => {
      const f = c => textureLoad(boneTex.tex, ivec2(int(r), int(si[c]))).mul(sw[c]);
      return f('x').add(f('y')).add(f('z')).add(f('w')).toVar();
    };
    const a = row(0), b = row(1), c = row(2), n = normalLocal.toVar(), p = (offset ? positionLocal.add(offset.isLift ? n.mul(offset.node) : offset) : positionLocal).toVar();
    normalLocal.assign(normalize(vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n))));
    const P = vec4(p, 1); return vec3(dot(a, P), dot(b, P), dot(c, P));
  })();
}
// ---------------------------------------------------------------- lighting models
// Skin: diffuse goes to its own buffer (blurred later per colour channel); two GGX lobes for the oil layer.
export class SkinLighting extends THREE.PhysicalLightingModel {
  constructor(o) { super(); this.o = o; }
  direct({ lightDirection, lightColor, reflectedLight }) {
    const r = T.roughness, nl = dot(normalView, lightDirection), irr = nl.clamp().mul(lightColor).toVar();
    // slight wrap in red where the surface is thin
    reflectedLight.directDiffuse.addAssign(irr.mul(T.diffuseColor.rgb).mul(1 / Math.PI));
    // The shine of skin: a wide lobe from its relief and a narrower one from the film of oil. Neither is a mirror, unless there is gloss or
    // varnish on it, and a lamp is no point either: its size widens both
    const f0 = vec3(.028), wide = q => q.mul(q).mul(q).mul(q).add(.006).pow(.25), l1 = T.BRDF_GGX({ lightDirection, f0, f90: float(1), roughness: wide(r.mul(1.12).min(1)) }), l2 = T.BRDF_GGX({ lightDirection, f0, f90: float(1), roughness: wide(r.mul(.66).max(r.min(.25))) });
    reflectedLight.directSpecular.addAssign(irr.mul(mix(l1, l2, .32)).mul(this.o.spec));
  }
  finish({ context }) {
    const { reflectedLight, outgoingLight } = context, d = this.o.extra ? reflectedLight.directDiffuse.add(reflectedLight.indirectDiffuse).add(this.o.extra) : reflectedLight.directDiffuse.add(reflectedLight.indirectDiffuse);
    const a = T.diffuseColor.rgb.max(.002).sqrt();
    const c = this.o.cloth, spec = reflectedLight.directSpecular.add(reflectedLight.indirectSpecular.mul(this.o.cavity).mul(.78));
    if (!c) { pSkin.assign(vec4(d.div(a).max(0).min(6), positionView.z.negate())); pAlb.assign(vec4(a, 1)); outgoingLight.assign(spec.max(0).min(8)); return; }
    // fitted clothes share the skin's mesh but must not glow like skin: they skip the blur
    const k = c.step(.5).oneMinus(); pSkin.assign(vec4(d.div(a).max(0).min(6).mul(k.oneMinus()), positionView.z.negate())); pAlb.assign(vec4(mix(a, vec3(1), k), 1)); outgoingLight.assign(spec.add(d.mul(k)).max(0).min(8));
  }
}
export class SkinMaterial extends THREE.MeshPhysicalNodeMaterial {
  constructor(o) { super(); this.hl = o; this.mrtNode = mrt({ skin: pSkin, alb: pAlb }); this.specularIntensity = .7; }
  setupLightingModel() { return new SkinLighting(this.hl); }
}
// Shadows of a light with a real size (percentage-closer soft shadows, Fernando 2005): first the distance to what is in the way, then a
// blur that grows with it. A lash throws a crisp line, a chin a soft one. The turning pattern of taps leaves a fine grain, which the skin
// diffusion and the weave of the cloth swallow. area: tangent of the light's half angle, seen from the subject
const RANGE = 850, disc = (n, k) => { const r = Math.sqrt((k + .5) / n), f = k * 2.39996; return [Math.cos(f) * r, Math.sin(f) * r, r]; };
// name: which lamp. What hair takes away from its light comes from the cloud, not from the map: it is soft, and thin hair lets more through
const areaShadow = (stage, name, look, soft) => Fn(({ depthTexture, shadowCoord }) => {
  depthTexture.compareFunction = null; depthTexture.minFilter = depthTexture.magFilter = THREE.NearestFilter;
  const turn = T.interleavedGradientNoise(T.screenCoordinate.xy).mul(6.2832).toVar(), c = cos(turn).toVar(), s = sin(turn).toVar(), uvcm = float(.5).div(stage.uHalf).toVar(), z = shadowCoord.z.mul(RANGE).toVar(), at = ([x, y], r) => texture(depthTexture, shadowCoord.xy.add(vec2(c.mul(x).sub(s.mul(y)), s.mul(x).add(c.mul(y))).mul(r).mul(uvcm))).r.mul(RANGE);
  const area = stage.area[name], R = area.mul(14).clamp(.7, 3.2).toVar(), sum = float(0).toVar(), n = float(0).toVar();
  for (let k = 0; k < look; k++) { const t = disc(look, k), d = at(t, R).toVar(), hit = T.step(d, z.sub(float(.12).add(R.mul(t[2] * .55)))); sum.addAssign(d.mul(hit)); n.addAssign(hit); }
  // where the search meets nothing the point can still lie close behind an edge: a small sharp test decides, or single bright grains stay in the shade
  const some = n.greaterThan(0), pen = some.select(z.sub(sum.div(n.max(1))).mul(area).mul(1.6).clamp(.10, 5), float(.12)).toVar(), near = some.select(float(.08), float(.20)).toVar(), lit = float(0).toVar();
  for (let k = 0; k < soft; k++) { const t = disc(soft, k); lit.addAssign(T.step(z.sub(near.add(pen.mul(t[2] * .5))), at(t, pen))); }
  return lit.div(soft).mul(pow(stage.cloud.through(positionWorld, name), float(.8)));
});
// ---------------------------------------------------------------- stage
// key and rim: position, strength, colour, size of the light; env: the room it stands in; paper: colour of the page
export const LIGHTS = {
  studio: { key: [[-190, 330, 300], 2.35, '#fff3e6', .105], rim: [[210, 330, -230], 1.5, '#eaf1ff', .08], env: 'studio', envI: .82, paper: '#f7f7f7', shade: .42, exp: 1.0 },
  window: { key: [[-420, 170, 150], 3.1, '#f6f8ff', .20], rim: [[260, 240, -200], .7, '#ffeedd', .10], env: 'window', envI: .62, paper: '#f3f2ef', shade: .42, exp: 1.02 },
  daylight: { key: [[210, 360, 190], 4.1, '#fff1dc', .03], rim: [[-220, 200, -200], .9, '#c4dbff', .10], env: 'day', envI: .92, paper: '#f1f5f8', shade: .5, exp: .86 },
  golden: { key: [[330, 130, 70], 4.4, '#ffbd80', .04], rim: [[-250, 210, -200], 1.5, '#ffc793', .10], env: 'golden', envI: .98, paper: '#f8efe4', shade: .42, exp: 1.0 },
  // Seventh Moon: a soft warm key, a cold edge from the moon behind, a little ember from below
  moon: { key: [[-170, 250, 330], 2.75, '#ffe6cf', .15], rim: [[190, 260, -250], 3.3, '#8fbcff', .07], env: 'moon', envI: .8, paper: '#0b1420', shade: .8, exp: 1.14 },
  night: { key: [[-190, 250, 170], 3.0, '#a8c2ff', .08], rim: [[160, 190, -190], 3.6, '#ff9a57', .05], env: 'night', envI: .85, paper: '#171b23', shade: .75, exp: 1.3 },
};
// what stands around the person: a dome (above, level, below) and boxes of light: width, height, place, colour, strength
const ROOMS = {
  // a white room: large soft boxes, and a floor that throws light back up under the chin
  studio: { dome: ['#c9ccd0', '#a9abae', '#b5b1ab'], box: [[20, 26, [-22, 18, 19], '#fff6ec', 5.2], [12, 26, [27, 8, 10], '#eaf1ff', 1.9], [34, 14, [0, 32, 2], '#ffffff', 2.6], [6, 26, [20, 12, -24], '#eef4ff', 5.5], [5, 20, [-24, 8, -20], '#ffffff', 1.8]] },
  window: { dome: ['#8b8e93', '#77797c', '#8a857d'], box: [...[2, 15].flatMap(y => [-1, 11].map(z => [10.5, 11.5, [-31, y, z], '#f2f7ff', 10])), [16, 26, [30, 6, 6], '#fff3e4', .85]] },
  day: { dome: ['#6fa2e2', '#d9e6f0', '#a39c8f'], box: [[9, 9, [22, 34, 20], '#fff1d6', 18], [40, 14, [-20, 18, 26], '#ffffff', 1.5]] },
  golden: { dome: ['#6f8fc4', '#ffcf9a', '#a8927c'], box: [[12, 9, [30, 8, -16], '#ffb469', 20], [30, 24, [-22, 14, 22], '#c3d4ff', 1.3]] },
  moon: { dome: ['#16263c', '#1d3142', '#120f12'], box: [[18, 24, [-18, 16, 24], '#ffe9d6', 2.7], [8, 30, [-28, 8, -12], '#7fb2ff', 7], [7, 26, [27, 10, -10], '#9cc6ff', 6], [14, 6, [8, -12, 22], '#ff8a4a', 1.5], [20, 10, [4, 30, 4], '#c9dcff', 2] ] },
  night: { dome: ['#0f1829', '#1f2b40', '#101116'], box: [[10, 14, [-24, 18, 18], '#a9c4ff', 6], [5, 9, [22, 12, -20], '#ff9a50', 14], [3, 3, [12, 8, 26], '#ffc58a', 9]] },
};
const domeAt = (d, y, o) => o.copy(d[1]).lerp(y > 0 ? d[0] : d[2], Math.min(1, Math.abs(y) * 2.2));
function envScene(kind) {
  const s = new THREE.Scene(), R = ROOMS[kind], d = R.dome.map(c => new THREE.Color(c)); for (const [w, h, p, c, i] of R.box) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); s.add(m); }
  const g = new THREE.SphereGeometry(50, 32, 24), n = g.attributes.position, col = new Float32Array(n.count * 3), o = new THREE.Color(); for (let i = 0; i < n.count; i++) { domeAt(d, n.getY(i) / 50, o); col.set([o.r, o.g, o.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))); return s;
}
// the same room as nine numbers per colour (spherical harmonics, radiance): enough for everything as fine as hair, and cheap at every point of it
export function roomSH(kind) {
  const R = ROOMS[kind], d = R.dome.map(c => new THREE.Color(c)), out = Array.from({ length: 9 }, () => new THREE.Vector3()), o = new THREE.Color(), up = new THREE.Vector3(0, 1, 0), N = 6000;
  const box = R.box.map(([w, h, p, c, i]) => { const n = new THREE.Vector3(...p).normalize(), x = new THREE.Vector3().crossVectors(up, n).normalize(), y = new THREE.Vector3().crossVectors(n, x); return { D: new THREE.Vector3(...p).length(), n, x, y, w: w / 2, h: h / 2, c: new THREE.Color(c).multiplyScalar(i) }; });
  for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963, x = Math.cos(a) * r, z = Math.sin(a) * r; domeAt(d, y, o); let near = 50; for (const b of box) { const q = x * b.n.x + y * b.n.y + z * b.n.z; if (q <= 0) continue; const t = b.D / q; if (t < near && Math.abs(t * (x * b.x.x + y * b.x.y + z * b.x.z)) < b.w && Math.abs(t * (x * b.y.x + y * b.y.y + z * b.y.z)) < b.h) { near = t; o.copy(b.c); } }
    [.282095, .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)].forEach((k, j) => { k *= 4 * Math.PI / N; out[j].x += o.r * k; out[j].y += o.g * k; out[j].z += o.b * k; }); }
  return out;
}
// Film: a toe that keeps some light in the shadows, a long shoulder, and colours that pale as they get bright, as they do on a negative
const film = Fn(([c0]) => { const c = c0.max(0).toVar(), l = dot(c, vec3(.2126, .7152, .0722)).toVar(), f = x => x.mul(x.mul(1.72).add(.115)).div(x.mul(x.mul(1.66).add(.70)).add(.155)), whole = c.mul(f(l).div(l.max(1e-4))), each = f(c), m = mix(whole, each, .72), g = dot(m, vec3(.2126, .7152, .0722)); return mix(m, vec3(g), smoothstep(.72, 1.1, g).mul(.35)).clamp(0, 1); });
export class Stage {
  constructor(canvas, opt = {}) {
    this.canvas = canvas; this.opt = opt;
    this.renderer = new THREE.WebGPURenderer({ canvas, antialias: false, forceWebGL: !!opt.webgl, powerPreference: 'high-performance' });
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(26, 1, 8, 2500);
    this.clay = uniform(0); this.moon = { at: uniform(new THREE.Vector2(.5, .36)), r: uniform(.34), bite: uniform(.42), on: uniform(0), t: uniform(0), blood: uniform(0) };
  }
  async init() {
    const r = this.renderer; await r.init();
    this.backend = r.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
    this.uKeyD = uniform(new THREE.Vector3()); this.uKeyC = uniform(new THREE.Color()); this.uRimD = uniform(new THREE.Vector3()); this.uRimC = uniform(new THREE.Color()); this.cloud = new HairVolume(this);
    const key = this.key = new THREE.DirectionalLight(0xffffff, 3), rim = this.rim = new THREE.DirectionalLight(0xffffff, 2);
    this.uHalf = uniform(110); this.area = { key: uniform(.1), rim: uniform(.1) };
    for (const l of [key, rim]) { l.castShadow = true; const c = l.shadow.camera; c.left = c.bottom = -110; c.right = c.top = 110; c.near = 50; c.far = 50 + RANGE; l.shadow.bias = 0; l.shadow.normalBias = .10; this.scene.add(l, l.target); }
    const F = this.opt.fast; key.shadow.filterNode = areaShadow(this, 'key', F ? 5 : 10, F ? 8 : 16); rim.shadow.filterNode = areaShadow(this, 'rim', F ? 3 : 6, F ? 5 : 9); key.shadow.mapSize.setScalar(F ? 1024 : 2048); rim.shadow.mapSize.setScalar(F ? 512 : 1024);
    // light directions for transmission (unshadowed), in world space
    this.page = uniform(new THREE.Color()); this.shade = uniform(.5); this.scene.background = null; r.setClearColor(0x000000, 0);
    this.pmrem = new THREE.PMREMGenerator(r); this.envs = {}; this.sky = T.uniformArray(Array.from({ length: 9 }, () => new THREE.Vector3()), 'vec3'); this.skies = {};
    this.reach = uniform(13); this.exposure = uniform(1); this.sssOn = uniform(1); this.sss = uniform(1);
    this.hair = new HairLayer(this); this.uCam = uniform(new THREE.Matrix4()); this.post(); this.light('studio');
  }
  light(name) {
    const L = LIGHTS[name] || LIGHTS.studio; this.lightName = name;
    const set = (l, d) => { l.position.set(...d[0]); l.intensity = d[1]; l.color.set(d[2]); };
    set(this.key, L.key); set(this.rim, L.rim);
    this.uKeyD.value.copy(this.key.position).normalize(); this.uRimD.value.copy(this.rim.position).normalize();
    this.uKeyC.value.copy(this.key.color).multiplyScalar(L.key[1]); this.uRimC.value.copy(this.rim.color).multiplyScalar(L.rim[1]);
    this.envs[L.env] ||= this.pmrem.fromScene(envScene(L.env), .02).texture;
    { const sh = this.skies[L.env] ||= roomSH(L.env); this.sky.array.forEach((v, i) => v.copy(sh[i]).multiplyScalar(L.envI)); } this.scene.environment = this.envs[L.env]; this.scene.environmentIntensity = L.envI;
    this.area.key.value = L.key[3]; this.area.rim.value = L.rim[3]; this.page.value.set(L.paper); this.shade.value = L.shade; this.exposure.value = L.exp; if (this.moon) this.moon.on.value = name === 'moon' ? 1 : 0;
  }
  // keep the shadow frustum tight around the subject
  focus(x, y, z, half) {
    this.uHalf.value = half; this.reach.value = half < 60 ? 5.5 : 13;
    for (const l of [this.key, this.rim]) { const d = l === this.key ? this.uKeyD.value : this.uRimD.value; l.target.position.set(x, y, z); l.position.copy(d).multiplyScalar(420).add(l.target.position); const c = l.shadow.camera; if (c.right !== half) { c.left = c.bottom = -half; c.right = c.top = half; c.updateProjectionMatrix(); } }
  }
  post() {
    const r = this.renderer, sp = this.pass = pass(this.scene, this.camera, { samples: this.opt.fast ? 0 : 4 }), proj = this.uProj = uniform(1), asp = this.uAsp = uniform(1), shift = this.uShift = uniform(new THREE.Vector2());
    // Highlights are squeezed before the four samples of a pixel are averaged and opened again afterwards, so that bright edges stay smooth.
    // skin.a carries the distance of everything opaque; alb.a says how much of the pixel is skin; cover how much is covered at all (the alpha
    // of hair is spent on its own coverage, and glass and shadows blend without covering)
    const squeeze = c => c.div(max(c.r, max(c.g, c.b)).add(1)), open = c => c.div(max(c.r, max(c.g, c.b)).oneMinus().max(.02));
    sp.setMRT(mrt({ output: vec4(squeeze(output.rgb.max(0).min(24)), output.a), skin: vec4(0, 0, 0, positionView.z.negate()), alb: vec4(0), cover: vec4(1) })); { const M = sp.getMRT(); for (const k of ['skin', 'alb']) M.setBlendMode(k, new THREE.BlendMode(THREE.MaterialBlending)); } // Seventh Moon: what one can see through adds to these layers in place of wiping them out. Not to cover: it has no alpha, and WebGPU refuses that
    const tO = sp.getTextureNode('output'), tS = sp.getTextureNode('skin'), tA = sp.getTextureNode('alb'), tC = sp.getTextureNode('cover'); for (const [k, f] of [['alb', THREE.RGBAFormat], ['cover', THREE.RedFormat]]) { const x = sp.getTexture(k); x.type = THREE.UnsignedByteType; x.format = f; }
    const at0 = (t, q) => t.sample(q).level(0), covered = q => max(at0(tO, q).a, at0(tC, q).r).min(1); // light that is added on top adds to the alpha as well
    // light that enters skin comes out again a little further on: a sum of Gaussians, red travels furthest (cm)
    this.jitK = uniform(.9); const fast = this.opt.fast, K = fast ? 5 : 9, E = 1.7, X = .62, wd = [.165, .092, .06];
    const blur = (src, dir, first) => Fn(() => {
      const c = at0(src, screenUV).toVar(), a = at0(tA, screenUV).a.toVar(), k = a.max(.02), cov = o => covered(o).max(.02);
      const z = (first ? c.a.div(cov(screenUV)) : c.a).toVar(), sum = (first ? c.rgb.div(k) : c.rgb).toVar(), w = vec3(1).toVar();
      const jit = T.interleavedGradientNoise(T.screenCoordinate.xy.add(first ? 0 : 31)).sub(.5).toVar();
      const st = dir.mul(proj.div(z.max(1)).mul(this.sss).mul(this.sssOn)).toVar();
      // Seventh Moon: only where there is skin. It is a small part of the picture, and this is the dearest thing in it
      T.If(a.greaterThan(.004), () => { for (let i = 1; i <= K; i++) for (const s of [-1, 1]) {
        const m = X * (i / K) ** E, t = m * s, q = screenUV.add(st.mul(float(t).add(jit.mul(this.jitK).mul(1 * (m - X * ((i - 1) / K) ** E))))), o = at0(src, q).toVar(), oa = at0(tA, q).a.toVar(), ok = oa.max(.02), oz = first ? o.a.div(cov(q)) : o.a;
        const dd = (m - X * ((i - 1) / K) ** E) / (X * (1 / K) ** E);          // sample spacing relative to the first ring
        const g = vec3(...wd.map(v => (.72 * Math.exp(-t * t / (2 * v * v)) + .28 * Math.exp(-t * t / (2 * (v * .33) ** 2))) * dd)).mul(oa).mul(exp(abs(oz.sub(z)).mul(-1.6)));
        sum.addAssign((first ? o.rgb.div(ok) : o.rgb).mul(g)); w.addAssign(g);
      } });
      return vec4(sum.div(w).mul(T.step(.004, a)), z);
    })();
    const half = { type: THREE.HalfFloatType }, h = T.rtt(blur(tS, vec2(float(1).div(asp), 0), true), null, null, half), v = T.rtt(blur(h, vec2(0, 1), false), null, null, half);
    // contact shade: how much of the space right in front of a surface is taken (scalable ambient obscurance), at half the resolution
    const zAt = q => { const o = covered(q).toVar(); return at0(tS, q).a.div(o.max(.02)).add(T.step(o, .3).mul(5000)); }, eye = (q, z) => vec3(q.x.mul(2).sub(1).add(shift.x).mul(asp), q.y.oneMinus().mul(2).sub(1).add(shift.y), 0).mul(z).div(proj.mul(2)).add(vec3(0, 0, z.negate())); // shift: the person stands beside the panel, not in the middle of the picture
    this.shadeK = uniform(1); this.pain = uniform(0); const AN = fast ? 6 : 11;
    const ao = Fn(() => {
      const q = screenUV, z = zAt(q).toVar(), P = eye(q, z).toVar(), px = vec2(1).div(T.screenSize), dx = vec2(px.x, 0), dy = vec2(0, px.y), side = d => { const a = eye(q.add(d), zAt(q.add(d))).sub(P).toVar(), b = P.sub(eye(q.sub(d), zAt(q.sub(d)))).toVar(); return T.select(a.z.abs().lessThan(b.z.abs()), a, b); };
      const n = normalize(cross(side(dx), side(dy).negate())).toVar(), turn = T.interleavedGradientNoise(T.screenCoordinate.xy).mul(6.2832).toVar(), rad = this.reach.mul(proj).div(z).toVar(), sum = float(0).toVar();
      for (let i = 0; i < AN; i++) { const t = (i + .5) / AN, f = turn.add(i * 2.39996 * 1.7), o = q.add(vec2(cos(f).div(asp), sin(f)).mul(rad).mul(t)), d = eye(o, zAt(o)).sub(P).toVar(), l = dot(d, d).toVar(), k = float(1).sub(l.div(this.reach.mul(this.reach))).max(0); sum.addAssign(k.mul(k).mul(k).mul(dot(d, n).sub(z.mul(.0009).add(.05)).max(0)).div(l.sqrt().mul(.5).add(.35)).mul(l.sqrt().max(.6).reciprocal())); }
      // and the hair above it keeps some of the room's light away
      const w = this.uCam.mul(vec4(P.add(n.mul(.5)), 1)).xyz, shut = this.cloud.through(w).z; return vec4(float(1).sub(sum.mul(2.6 / AN * 1.9)).clamp(0, 1).mul(mix(float(1), shut, .75)), z, 0, 1); })();
    const aoT = T.rtt(ao, null, null, half); aoT._resolutionScale = .5;
    const calm = Fn(() => { const q = screenUV, c = aoT.sample(q).toVar(), px = vec2(1).div(T.screenSize), s = c.x.toVar(), w = float(1).toVar(); for (let x = -2; x <= 1; x++) for (let y = -2; y <= 1; y++) { const o = aoT.sample(q.add(vec2(x + .5, y + .5).mul(px))).toVar(), g = exp(abs(o.y.sub(c.y)).mul(-1.1)); s.addAssign(o.x.mul(g)); w.addAssign(g); } return vec4(s.div(w), c.y, 0, 1); })();
    const aoB = T.rtt(calm, null, null, half); aoB._resolutionScale = .5;
    // Seventh Moon: the sky is soft, so it is drawn at half the size; a little grain on top keeps it free of bands
    const skyT = T.rtt(Fn(() => vec4(this.sky2(), 1))(), null, null, half); skyT._resolutionScale = fast ? .5 : 1; const sky = () => { const c = skyT.sample(screenUV).rgb.toVar(); return c.add(c.max(0).sqrt().mul(.007).add(.0001).mul(T.interleavedGradientNoise(T.screenCoordinate.xy).sub(.5)).mul(this.moon.on)).max(0); };
    const out = Fn(() => {
      const al = tA.sample(screenUV).toVar(), o = tO.sample(screenUV).toVar(), a = covered(screenUV).toVar(), k = a.max(.004), c = open(o.rgb.div(k)).add(v.sample(screenUV).rgb.mul(al.rgb).div(k)).toVar();
      // where skin shades skin, the shade is warm: light goes round inside before it comes back
      const s = mix(float(1), aoB.sample(screenUV).x, this.shadeK.mul(.85)).toVar(), sk = al.a.div(k).clamp(); c.mulAssign(mix(vec3(s), vec3(pow(s, float(.72)), s, pow(s, float(1.06))), sk)); c.mulAssign(this.exposure);
      // hair over it. Along the outline of the skin a pixel is only partly skin; what shines through there is the hair behind it, not the page
      const hair = this.hair.node, h = hair.sample(screenUV).toVar(), px = vec2(1.5).div(T.screenSize), u = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => hair.sample(screenUV.add(vec2(x, y).mul(px)))).reduce((p, q) => p.add(q)).toVar(), uk = u.a.mul(.5).min(1).toVar(), under = u.rgb.div(u.a.max(.01)).mul(this.exposure).mul(uk), rest = a.oneMinus();
      const all = h.a.add(h.a.oneMinus().mul(a.add(rest.mul(uk)))).toVar(); c.assign(h.rgb.mul(this.exposure).add(h.a.oneMinus().mul(c.mul(a).add(under.mul(rest)))).div(all.max(.004)));
      // Seventh Moon: pain and low health redden the edge. Done here and not by the page: a browser paints a see-through sheet over the whole screen anew for every change
      const red = smoothstep(.36, .86, vec2(screenUV.x.sub(.5), screenUV.y.sub(.5)).length()).mul(this.pain); return vec4(mix(mix(sky(), film(c), all), vec3(.20, .010, .005), red.mul(.8)), 1);
    })();
    this.pipe = new THREE.RenderPipeline(r); this.pipe.outputNode = fast ? this.smooth(out) : out;
  }
  // Seventh Moon: edges smoothed in the finished picture (after Lottes' FXAA, short form) in place of four samples a pixel
  smooth(out) {
    const t = T.rtt(out, null, null, { type: THREE.HalfFloatType }); return Fn(() => {
      const q = screenUV, p = vec2(1).div(T.screenSize).toVar(), L = c => dot(c.sqrt(), vec3(.299, .587, .114)), g = (x, y) => t.sample(q.add(vec2(x, y).mul(p))).rgb, m = g(0, 0).toVar(), lm = L(m).toVar(), a = L(g(-.5, -.5)).toVar(), b = L(g(.5, -.5)).toVar(), c = L(g(-.5, .5)).toVar(), d = L(g(.5, .5)).toVar();
      const lo = T.min(lm, T.min(T.min(a, b), T.min(c, d))).toVar(), hi = max(lm, max(max(a, b), max(c, d))).toVar(), dir = vec2(c.add(d).sub(a.add(b)), a.add(c).sub(b.add(d))).toVar(), k = T.min(abs(dir.x), abs(dir.y)).add(a.add(b).add(c).add(d).mul(.03).max(.008)).reciprocal(); dir.assign(dir.mul(k).clamp(-8, 8).mul(p));
      const s = f => t.sample(q.add(dir.mul(f))).rgb, A = s(-1 / 6).add(s(1 / 6)).mul(.5).toVar(), B = A.mul(.5).add(s(-.5).add(s(.5)).mul(.25)).toVar(), lB = L(B);
      return vec4(T.select(hi.sub(lo).lessThan(hi.mul(.10).max(.02)), m, T.select(lB.lessThan(lo).or(lB.greaterThan(hi)), A, B)), 1); })();
  }
  // Seventh Moon: the page behind the person. For every light but ours it is plain paper; ours has the last moon, with the bite already in it, and mist above the water
  sky2() {
    const M = this.moon, q = screenUV, asp = this.uAsp, tall = T.min(asp, 1.0);
    const d = vec2(q.x.sub(M.at.x).mul(asp), q.y.sub(M.at.y)).toVar(), r = d.length().toVar(), R = M.r, px = float(1.5).div(T.screenSize.y), disc = smoothstep(R.add(px), R.sub(px), r);
    const b = vec2(d.x.sub(R.mul(M.bite).mul(1.25)), d.y.add(R.mul(M.bite).mul(.62))).length(), eaten = smoothstep(R.mul(.97).add(px.mul(6)), R.mul(.97).sub(px.mul(6)), b);
    const n = p => { const i = T.floor(p), f = T.fract(p), u = f.mul(f).mul(f.mul(-2).add(3)), h = v => T.fract(sin(dot(v, vec2(127.1, 311.7))).mul(43758.5)); return mix(mix(h(i), h(i.add(vec2(1, 0))), u.x), mix(h(i.add(vec2(0, 1))), h(i.add(vec2(1, 1))), u.x), u.y); }, fb = p => n(p).mul(.5).add(n(p.mul(2.1).add(7)).mul(.28)).add(n(p.mul(4.3).add(3)).mul(.15)).add(n(p.mul(9.1)).mul(.07));
    const mare = fb(d.div(R).mul(2.3).add(4.2)), face = mix(vec3(.47, .50, .50), vec3(.86, .84, .76), smoothstep(.34, .62, mare)).mul(float(1).sub(r.div(R).clamp(0, 1).pow(6).mul(.35))).mul(mix(vec3(1), vec3(1.5, .25, .12), M.blood));
    const rimlit = smoothstep(R.mul(.085), 0, abs(b.sub(R.mul(.955)))).pow(1.6).mul(.9), dark = mix(vec3(.035, .07, .10), vec3(.55, .20, .09), rimlit);
    const halo = exp(r.sub(R).max(0).mul(-5.5)).mul(.30), up = q.y, base = mix(vec3(.030, .060, .088), vec3(.050, .105, .125), smoothstep(.1, .95, up)).mul(mix(vec3(1), vec3(1.5, .62, .55), M.blood)).add(mix(vec3(.42, .52, .54), vec3(1.1, .16, .06), M.blood).mul(halo).mul(M.blood.mul(.5).add(.42)));
    const mist = fb(vec2(q.x.mul(asp).mul(2.6).add(M.t.mul(.02)), q.y.mul(7).sub(M.t.mul(.006)))).mul(smoothstep(.42, .95, up)).mul(.13), g = float(0);
    const moon = mix(base, mix(face.mul(.74), dark, eaten), disc).add(vec3(.5, .72, .78).mul(mist)).mul(float(1).sub(vec2(q.x.sub(.5), q.y.sub(.5)).length().pow(2).mul(.55))).add(g);
    return mix(this.page, moon.max(0).pow(2.05), M.on);
  }
  resize(w, h, dpr) { this.renderer.setPixelRatio(dpr); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.uAsp.value = w / h; }
  render() { this.uProj.value = .5 / Math.tan(this.camera.fov * Math.PI / 360); this.uCam.value.copy(this.camera.matrixWorld); this.uShift.value.fromArray(this.camera.projectionMatrix.elements, 8); if (this.cloud.due) { this.cloud.draw(...this.cloud.due); this.cloud.due = null; } this.hair.draw(); this.pipe.render(); }
}
export { THREE, T };
