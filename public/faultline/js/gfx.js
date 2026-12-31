'use strict';
/* Second-pass graphics: local lights that spill, light shafts, building kit, and road reflections.
   Reflections use a mirror plane that rides with the road under the car, so they hold on banks, loops and
   upside-down road. Anything that curves away from that plane fades out instead of reflecting wrongly. */
const LAMPS = {
  city: { step: 11, x: 1.4, h: 8.9, c: '#ffab62', k: 5.2, r: 25, beam: 1 }, mirror: { step: 13, x: 1.4, h: 8.9, c: '#ffc48a', k: 4, r: 24, beam: 1, post: 1 },
  ice: { step: 17, x: 1.2, h: 7.6, c: '#dcecff', k: 3.6, r: 23, beam: 1, post: 1 }, lava: { step: 17, x: 1.2, h: 7.6, c: '#ff9a55', k: 4.6, r: 24, beam: 1, post: 1 },
  clock: { step: 15, x: .9, h: 7.4, c: '#ffc06a', k: 3.4, r: 23, beam: 1, post: 1 }, deep: { step: 18, x: 0, h: 5.5, c: '#48f0dc', k: 1.2, r: 24 },
  sky: { step: 74, x: 0, h: 9, c: '#ff4653', k: 4, r: 30 }, void: { step: 26, x: 0, h: 8, c: '#a5e6ff', k: 2.6, r: 25 },
};
const _r = Array.from({ length: 8 }, () => new V3()), _cl = new THREE.Vector4(), _pl = new THREE.Plane();

/* window glass with a ray-traced box room behind each pane */
const roomGLSL = (w, h, lit, warm) => `{vec3 n=normalize(cross(dFdx(vWp),dFdy(vWp)));if(abs(n.y)<.5){bool xf=abs(n.x)>.5;float u=xf?vWp.z:vWp.x;vec2 g=vec2(u/${w},vWp.y/${h});vec2 id=floor(g),f=fract(g);float dist=length(vFV),far=smoothstep(170.,420.,dist);
  float pane=step(.1,f.x)*step(f.x,.9)*step(.16,f.y)*step(f.y,.86);float mull=1.-step(abs(f.x-.5),.014)*(1.-far);float sd=h21(id+floor(vWp.xz/90.)*3.7);float on=step(${lit},sd)*(.45+.55*h21(id+7.));vec3 tint=mix(${warm},vec3(.72,.85,1.),step(.87,h21(id+3.)));
  if(far<1.&&pane>.5){vec3 v=normalize(vWp-cameraPosition);vec3 rd=vec3((xf?v.z:v.x)/${w},v.y/${h},max(abs(xf?v.x:v.z),.05)/4.4)+1e-4;vec3 q=vec3(f,0.);float tx=(rd.x>0.?1.-q.x:-q.x)/rd.x,ty=(rd.y>0.?1.-q.y:-q.y)/rd.y,tz=1./rd.z;float t=min(tx,min(ty,tz));vec3 p=q+rd*t;vec3 wc=mix(vec3(.62,.5,.4),vec3(.45,.55,.6),h21(id+11.));vec3 c;
    if(t==tz){c=wc*.75;float a=h21(id+5.);vec2 e=abs(p.xy-vec2(.3+a*.4,.55));c=mix(c,vec3(.1,.16,.2)+a*.25,step(e.x,.12)*step(e.y,.13));c*=1.-.72*step(p.y,.3)*step(abs(p.x-.35-a*.3),.22);}else if(t==ty)c=rd.y>0.?wc*1.05+vec3(2.2)*step(abs(p.x-.5),.18)*step(abs(p.z-.5),.12):vec3(.2,.15,.12);else c=wc*.55;
    c*=1.12-.55*p.z;float cu=h21(id+19.);c=mix(c,wc*.8*tint,step(.62,cu)*step(f.x,.1+(cu-.6)*1.1));c=mix(c,vec3(.7,.66,.58),step(.86,h21(id+23.))*step(.42,f.y));totalEmissiveRadiance+=mix(c*tint*on*1.35,tint*${lit}*.4,far)*mull;diffuseColor.rgb*=mix(.1,.45,far);roughnessFactor=.08;}
  else{totalEmissiveRadiance+=tint*.28*far;float jt=step(.965,fract(g.x*2.))+step(.95,fract(g.y));diffuseColor.rgb*=(.8+.4*vn(vWp.xy*.35+vWp.z*.35))*(1.-.35*min(1.,jt)*(1.-far))*(1.-.35*smoothstep(.55,.9,vn(vec2(u*.9,vWp.y*.05)))*(1.-far));}}else diffuseColor.rgb*=.4;}`;

Object.assign(World.prototype, {
  /* per-camera shader state; called for the main view and again for the mirror view */
  view(cam) {
    const v = cam.matrixWorldInverse; FogU.uFogP.value.y = cam.position.y; FogU.uSunV.value.copy(this.sunDir).transformDirection(v); FogU.uUpV.value.set(0, 1, 0).transformDirection(v);
    if (this.near) this.near.forEach((l, i) => { const q = FogU.uLP.value[i]; if (l) { _r[0].copy(l.P).applyMatrix4(v); q.set(_r[0].x, _r[0].y, _r[0].z, 1 / (l.r * l.r)); } else q.set(0, 0, 0, 1e6); });
  },
  /* choose the lamps that matter: just behind the car to about 250 m ahead, fading at the end of the list */
  pickLights(s, burst) {
    const L = this.lamps, N = GFX.nl, out = this.near = this.near || Array(8).fill(null); let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; if (L[m].s < s - 26) a = m + 1; else b = m; } let k = 0; if (burst && burst.t > 0) out[k++] = burst; for (let i = a; k < N; i++) out[k++] = i < L.length && L[i].s < s + 330 ? L[i] : null; for (; k < 8; k++) out[k] = null;
    const last = out[N - 1] ? out[N - 1].s : s + 330; out.forEach((l, i) => { const c = FogU.uLC.value[i]; if (!l) { c.set(0, 0, 0); return; } const f = l === burst ? l.t : smooth((last - l.s) / 45 + (l.s < s + 20 ? 1 : 0)) * smooth((l.s - s + 30) / 14); c.set(l.c.r, l.c.g, l.c.b).multiplyScalar(f * l.k); FogU.uLW.value[i].set(l.P.x, l.P.y, l.P.z, l.r); });
  },
  addLamp(i, x, y, c, k, r) { const m = this.frameMat(i, x, y); this.lamps.push({ s: i * DS, P: new V3().setFromMatrixPosition(m), c: new C3(c), k, r }); },
  buildLights() {
    const t = this.t, o = LAMPS[this.type], ok = i => !t.gap[i] && !t.tun[i]; const cones = [], posts = [], bulbs = [];
    if (o) for (let i = this.type === 'sky' ? 90 : this.type === 'void' ? 30 : 6, n = 0; i < t.n - 4; i += o.step, n++) { if (!ok(i)) continue; if (o.post || this.type === 'city') { if (Math.abs(t.U[i * 3 + 1]) < .9 && this.type !== 'mirror') continue; } const s = this.type === 'city' ? ((i / 11 | 0) % 2 ? 1 : -1) : n % 2 ? 1 : -1, x = o.x ? s * (t.hw[i] - o.x) : 0; this.addLamp(i, x, o.h, o.c, o.k, o.r); if (o.beam) cones.push({ m: this.frameMat(i, x, o.h - 4.35, 0, 1, 1, 1) }); if (o.post) { posts.push({ m: this.frameMat(i, s * (t.hw[i] + .8), 0, s < 0 ? Math.PI : 0, (o.x + .8) / 2.2, o.h / 8.9, 1) }); bulbs.push({ m: this.frameMat(i, x, o.h) }); } }
    if (posts.length) { const m = this.type === 'clock' ? ['#7a5524', '#b98a3c'] : ['#2a2d33', '#2a2d33']; this.instC(mergeGeo([{ g: cylG(.09, .15, 9, 6), m: TR(0, 4.5, 0), c: m[0] }, { g: boxG(2.5, .12, .16), m: TR(-1.15, 9, 0), c: m[1] }]), stdMat({ vertexColors: true, roughness: .5, metalness: .6 }), posts); this.instC(boxG(1.4, .1, .42), patch(new THREE.MeshBasicMaterial({ color: new C3(o.c).multiplyScalar(5) })), bulbs); }
    for (let i = 3; i < t.n; i += 9) if (t.tun[i] && !t.gap[i]) this.addLamp(i, 0, 6.4, '#ffd9ae', 3.2, 21);
    if (cones.length) { const g = new THREE.CylinderGeometry(.5, 4.6, 8.7, 22, 1, true); this.beamU = { uK: { value: .5 }, uCol: { value: new C3(o.c) } }; this.beams = new THREE.Group(); const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...FogU, ...this.beamU }, vertexShader: 'varying vec3 vN,vV;varying float vH;varying vec3 vWq;void main(){mat4 M=modelViewMatrix*instanceMatrix;vec4 p=M*vec4(position,1.);vN=normalize(mat3(M)*normal);vV=p.xyz;vH=uv.y;vWq=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}', fragmentShader: `varying vec3 vN,vV;varying float vH;varying vec3 vWq;uniform vec3 uCol;uniform float uK,uTime;uniform vec4 uFogP;${GLSL_NOISE}void main(){float e=abs(dot(normalize(vN),normalize(vV)));float d=length(vV);float a=pow(e,1.7)*pow(vH,1.5)*smoothstep(2.,11.,d)*exp(-d*uFogP.x*1.4);a*=.6+.8*vn(vWq.xz*.35+vec2(uTime*.5,vWq.y*.4));gl_FragColor=vec4(uCol*a*uK,1.);}` }); const n0 = this.dyn.length; this.instC(g, m, cones, 0, 500); this.beamDyn = this.dyn.slice(n0); }
    this.lamps.sort((a, b) => a.s - b.s);
  },
  nearest(x, z) { const t = this.t; let d = 1e9, b = 0; for (let i = 0; i < t.n; i += 6) { const e = (t.P[i * 3] - x) ** 2 + (t.P[i * 3 + 2] - z) ** 2; if (e < d) { d = e; b = i; } } return b; },
  /* dress the towers closest to the road: pillars, ledges, balconies, fire escapes, units, signs, tanks */
  kit(towers, maxD) {
    const R = this.R, t = this.t, p = new V3(), s = new V3(), P = { pil: [], led: [], rib: [], bal: [], ac: [], fire: [], shop: [], tank: [], ant: [], red: [] }, signs = Array.from({ length: 8 }, () => []); const FC = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const o of towers) {
      if (o.dd > maxD) continue; p.setFromMatrixPosition(o.m); s.setFromMatrixScale(o.m); const i = this.nearest(p.x, p.z), ry = t.P[i * 3 + 1], y0 = p.y - s.y / 2, y1 = p.y + s.y / 2, a = Math.max(y0, ry - 16), b = Math.min(y1, ry + 58); if (b - a < 8) continue; const c = o.c.clone().multiplyScalar(1.35), dk = o.c.clone().multiplyScalar(.7), dx = t.P[i * 3] - p.x, dz = t.P[i * 3 + 2] - p.z, dl = Math.hypot(dx, dz), W = s.x / 2, D = s.z / 2, H = b - a, my = (a + b) / 2;
      for (const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) P.pil.push({ m: TR(p.x + u * W, my, p.z + v * D, 0, 0, 0, 1.1, H, 1.1), c }); const st = this.type === 'mirror' ? 4.1 : 3.7; for (let y = Math.ceil(a / (st * 4)) * st * 4; y < b; y += st * 4) P.led.push({ m: TR(p.x, y + .1, p.z, 0, 0, 0, s.x + 1.1, .55, s.z + 1.1), c }); if (y1 < ry + 90) { P.led.push({ m: TR(p.x, y1 + .4, p.z, 0, 0, 0, s.x + 1.6, 1.1, s.z + 1.6), c: dk }); if (!o.top) { if (R() < .6) P.tank.push({ m: TR(p.x + (R() - .5) * W, y1 + .9, p.z + (R() - .5) * D, 0, R() * 6, 0, 1 + R() * .5), c: new C3('#6d5342') }); P.ant.push({ m: TR(p.x + (R() - .5) * W, y1, p.z + (R() - .5) * D, 0, 0, 0, 1, 7 + R() * 12, 1), c: dk }); } }
      for (const [nx, nz] of FC) {
        if ((nx * dx + nz * dz) / dl < .3) continue; const ew = nx ? D : W, off = nx ? W : D, yaw = Math.atan2(nx, nz), at = (u, y, out) => [p.x + nx * (off + out) + (nx ? 0 : u), y, p.z + nz * (off + out) + (nx ? u : 0)], put = (L, u, y, out, sc, col) => { const q = at(u, y, out); L.push({ m: TR(q[0], q[1], q[2], 0, yaw, 0, ...(sc || [1])), c: col }); }; const w = this.type === 'mirror' ? 3.3 : 3.1, snap = (v, g) => (Math.floor(v / g) + .5) * g, ub = nx ? p.z : p.x;
        for (let u = -ew + 3; u < ew - 2; u += w * 2) { const q = Math.round((ub + u) / w) * w - ub; if (Math.abs(q) < ew - .6) put(P.rib, q, my, .1, [.42, H, .5], c); }
        const nb = 4 + R() * 7 | 0; for (let k = 0; k < nb; k++) { const u = snap(ub + (R() - .5) * (ew * 2 - 4), w) - ub, y = Math.floor((a + R() * H) / st) * st; if (Math.abs(u) > ew - 1.6 || y < a) continue; if (R() < .55) put(P.bal, u, y + .35, .75, null, c); else put(P.ac, u + .7, y + .42, .38, null, new C3('#8d8f8c').multiplyScalar(.5 + R() * .5)); }
        if (R() < .4 && ew > 5) put(P.fire, snap(ub + (R() - .5) * ew, w) - ub, Math.floor((ry - 3) / st) * st, .8, null, new C3('#3a2e2a')); if (R() < .5) put(P.shop, 0, ry + 1.6 - (ry % st), .3, [ew * 1.7, 3.3, .9], new C3(['#ffcf8f', '#9fe0ff', '#ffd9c0'][R() * 3 | 0]));
        if (R() < .5 && o.dd < 62) { const k = R() * 8 | 0, h = 9 + R() * 7, y = ry + 6 + h / 2 + R() * 9, u = (R() < .5 ? -1 : 1) * (ew - 1.2), q = at(u, y, 1.9); if (y + h / 2 < y1 && y - h / 2 > y0) { signs[k].push({ m: TR(q[0], q[1], q[2], 0, yaw + Math.PI / 2, 0, 3.2, h, 1) }); if (o.dd < 48) this.lamps.push({ s: i * DS, P: new V3(q[0] + nx * 3, ry + 5, q[2] + nz * 3), c: new C3(SIGNS[k][1]), k: 2.6, r: 34 }); } }
      }
    }
    const n0 = this.dyn.length; const M = stdMat({ color: '#ffffff', roughness: .82 }, { d: { n: .45, s: .4, a: .45 }, c: 'diffuseColor.rgb*=.7+.6*vn(vWp.xy*.7+vWp.z*.7);diffuseColor.rgb*=1.-.3*smoothstep(.5,.9,vn(vec2(vWp.x*.9+vWp.z*.9,vWp.y*.07)));' }), B = boxG(1, 1, 1), Z = 420;
    this.instC(B, M, P.pil, 0, Z); this.instC(B, M, P.led, 0, Z); this.instC(B, M, P.rib, 0, Z);
    this.instC(mergeGeo([{ g: boxG(2.7, .16, 1.5) }, { g: boxG(2.7, .08, .08), m: TR(0, 1.05, .7) }, { g: boxG(.08, .08, 1.4), m: TR(1.3, 1.05, 0) }, { g: boxG(.08, .08, 1.4), m: TR(-1.3, 1.05, 0) }, ...Array.from({ length: 8 }, (_, k) => ({ g: boxG(.05, 1, .05), m: TR(-1.3 + k * .371, .55, .7) }))]), M, P.bal, 0, Z);
    this.instC(mergeGeo([{ g: boxG(1.1, .75, .7) }, { g: cylG(.27, .27, .05, 10), m: TR(-.18, 0, .36, Math.PI / 2), k: .2 }, { g: boxG(.06, .5, .7), m: TR(.4, -.55, 0) }]), M, P.ac, 0, Z);
    this.instC(mergeGeo(Array.from({ length: 5 }, (_, k) => [{ g: boxG(3, .1, 1.3), m: TR(0, k * 3.7, 0) }, { g: boxG(3, .06, .06), m: TR(0, k * 3.7 + 1, .64) }, { g: boxG(.06, 1, .06), m: TR(-1.47, k * 3.7 + .5, .64) }, { g: boxG(.06, 1, .06), m: TR(1.47, k * 3.7 + .5, .64) }, ...(k < 4 ? [{ g: boxG(.7, .08, 4.1), m: TR(k % 2 ? .5 : -.5, k * 3.7 + 1.85, .2, Math.PI / 2 - .0, 0, k % 2 ? .62 : -.62) }] : [])]).flat()), stdMat({ color: '#ffffff', metalness: .5, roughness: .6 }), P.fire, 0, Z);
    this.instC(B, patch(new THREE.MeshBasicMaterial({ color: new C3(1.1, 1.1, 1.1) }), { c: '{float u=fract((vWp.x+vWp.z)/2.6);float fr=step(.05,u)*step(u,.95);float it=.35+.65*vn(vec2((vWp.x+vWp.z)*1.3,vWp.y*1.1));diffuseColor.rgb*=fr*it*1.25+.03;}' }), P.shop, 0, Z);
    this.instC(mergeGeo([{ g: cylG(1.5, 1.5, 2.6, 12), m: TR(0, 2.6, 0) }, { g: new THREE.ConeGeometry(1.65, 1, 12), m: TR(0, 4.4, 0), k: .7 }, ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z]) => ({ g: boxG(.16, 1.6, .16), m: TR(x, .6, z), k: .5 }))]), M, P.tank, 0, Z); this.instC(cylG(.05, .12, 1, 5).translate(0, .5, 0), M, P.ant, 0, Z);
    signs.forEach((L, k) => { if (!L.length) return; const tx = canvasTex(128, 512, (g, W, H) => { const [txt, c, bg] = SIGNS[k]; g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = c; g.lineWidth = 7; g.strokeRect(9, 9, W - 18, H - 18); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; const n = txt.length, z = Math.min(86, (H - 60) / n * 1.02); g.font = `800 ${z}px "Saira Extra Condensed","Arial Narrow",sans-serif`; [...txt].forEach((q, j) => g.fillText(q, W / 2, 34 + (j + .5) * (H - 68) / n)); }); this.instC(new THREE.PlaneGeometry(1, 1), patch(new THREE.MeshBasicMaterial({ map: tx, color: new C3(2.3, 2.3, 2.3), side: THREE.DoubleSide })), L, 0, Z); });
    for (let i = n0; i < this.dyn.length; i++) { this.dyn[i].lim = 430; this.dyn[i].kit = 1; }
  },
});
const SIGNS = [['HOTEL', '#ff5a4a', '#2a0d0c'], ['NOODLES', '#ffc24a', '#2b1705'], ['CINEMA', '#ff6fb0', '#2a0a1a'], ['ARCADE', '#5ad8ff', '#07202b'], ['PHARMACY', '#62f0a0', '#06251a'], ['KARAOKE', '#c98bff', '#1b0c2e'], ['TYRES', '#fff0c8', '#2a2620'], ['OPEN LATE', '#ff8b3d', '#2b1206']];

/* Road reflections. The scene is drawn a second time from under the road and fed to the road shader. */
class RoadMirror {
  constructor(g) { this.g = g; this.cam = new THREE.PerspectiveCamera(); this.mat = new THREE.Matrix4(); this.n = 0; this.u = g.world.roadMat.userData.u; this.u.uMirM.value = this.mat; }
  size(w, h) { this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(w, h, { type: App.post.type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.w = w; this.h = h; this.u.uMir.value = this.rt.texture; this.fresh = 0; }
  render(r, cam) {
    const g = this.g, on = GFX.mirror && g.phase !== 'intro' || GFX.mirror && g.phase === 'intro'; this.u.uMirA.value = damp(this.u.uMirA.value, on && this.fresh ? 1 : 0, 6, .016); if (!on || !g.q.mirror) { this.u.uMirA.value = 0; return; }
    const W = Math.max(2, App.post.w * GFX.mirScale | 0), H = Math.max(2, App.post.h * GFX.mirScale | 0); if (W !== this.w || H !== this.h) this.size(W, H); if (this.n++ % GFX.mirEvery) return;
    /* plane: the road frame a little ahead of whatever the camera is looking over */
    const f = g.fm || (g.fm = g.track.frame()); g.track.at(clamp(g.p.s + 9 + g.p.v * .1, 0, g.track.len), f); const P = f.P, N = f.U; const d = _r[1].copy(cam.position).sub(P).dot(N); if (d < .15 || g.p.mode === 'fall') { this.u.uMirA.value *= .8; return; }
    const C = this.cam, e = cam.matrixWorld.elements; C.position.copy(cam.position).addScaledVector(N, -2 * d); const fw = _r[2].set(-e[8], -e[9], -e[10]), up = _r[3].set(e[4], e[5], e[6]); fw.addScaledVector(N, -2 * fw.dot(N)); up.addScaledVector(N, -2 * up.dot(N)); C.up.copy(up); C.lookAt(_r[4].copy(C.position).add(fw)); C.near = cam.near; C.far = cam.far; C.updateMatrixWorld(); C.projectionMatrix.copy(cam.projectionMatrix);
    this.mat.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(C.projectionMatrix).multiply(C.matrixWorldInverse); this.u.uMirP.value.copy(P); this.u.uMirN.value.copy(N);
    /* oblique near plane: nothing below the road surface gets drawn */
    _pl.setFromNormalAndCoplanarPoint(N, _r[5].copy(P).addScaledVector(N, .06)).applyMatrix4(C.matrixWorldInverse); _cl.set(_pl.normal.x, _pl.normal.y, _pl.normal.z, _pl.constant); const m = C.projectionMatrix.elements, q = _r[6]; const qx = (Math.sign(_cl.x) + m[8]) / m[0], qy = (Math.sign(_cl.y) + m[9]) / m[5], qw = (1 + m[10]) / m[14]; _cl.multiplyScalar(2 / (_cl.x * qx + _cl.y * qy - _cl.z + _cl.w * qw)); m[2] = _cl.x; m[6] = _cl.y; m[10] = _cl.z + 1; m[14] = _cl.w; C.projectionMatrixInverse.copy(C.projectionMatrix).invert();
    const hide = [g.skid.mesh, ...(g.line ? [g.line] : []), ...g.world.dyn.filter(o => o.x.visible && (o.kit ? o.c.distanceTo(cam.position) - o.r > 130 : o.c.distanceTo(cam.position) - o.r > ({ deep: 150, clock: 240, city: 420, mirror: 420 }[g.def.type] || 170))).map(o => o.x), ...Object.values(g.wx.p).map(w => w.mesh), ...(g.world.beamDyn || []).map(b => b.x)], was = hide.map(o => o.visible); hide.forEach(o => { o.visible = false; }); const au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; this.u.uMir.value = null; g.world.view(C); r.setRenderTarget(this.rt); r.clear(); r.render(g.scene, C); this.u.uMir.value = this.rt.texture; r.shadowMap.autoUpdate = au; hide.forEach((o, i) => { o.visible = was[i]; }); g.world.view(cam); this.fresh = 1;
  }
  dispose() { this.rt?.dispose(); }
}
